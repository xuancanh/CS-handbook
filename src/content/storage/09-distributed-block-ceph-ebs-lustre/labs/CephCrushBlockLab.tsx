import { useMemo, useState } from 'react';
import { AlertTriangle, Cpu, GitBranch, HardDrive, Plus, RotateCcw, Server } from 'lucide-react';
import { CustomLab } from '@/primitives';

type FailureDomain = 'rack' | 'host' | 'flat';

interface OsdNode {
  id: number;
  host: string;
  rack: string;
  weight: number; // e.g. 1.0 or 2.0
  up: boolean;
}

const INITIAL_OSDS: OsdNode[] = [
  { id: 0, host: 'h1', rack: 'Rack A', weight: 1.0, up: true },
  { id: 1, host: 'h1', rack: 'Rack A', weight: 1.0, up: true },
  { id: 2, host: 'h2', rack: 'Rack A', weight: 1.0, up: true },
  { id: 3, host: 'h2', rack: 'Rack A', weight: 1.0, up: true },
  { id: 4, host: 'h3', rack: 'Rack B', weight: 1.0, up: true },
  { id: 5, host: 'h3', rack: 'Rack B', weight: 1.0, up: true },
  { id: 6, host: 'h4', rack: 'Rack B', weight: 1.0, up: true },
  { id: 7, host: 'h4', rack: 'Rack B', weight: 1.0, up: true },
  { id: 8, host: 'h5', rack: 'Rack C', weight: 1.0, up: true },
  { id: 9, host: 'h5', rack: 'Rack C', weight: 1.0, up: true },
  { id: 10, host: 'h6', rack: 'Rack C', weight: 1.0, up: true },
  { id: 11, host: 'h6', rack: 'Rack C', weight: 1.0, up: true },
];

function crushHash(a: number, b: number, c: number): number {
  let h = (a * 0x9e3779b1) ^ (b * 0x85ebca6b) ^ (c * 0xc2b2ae35);
  h ^= h >>> 15;
  h = Math.imul(h, 0x2c1b3c6d);
  h ^= h >>> 12;
  h = Math.imul(h, 0x297a2d39);
  h ^= h >>> 15;
  return (h >>> 0) / 0xffffffff;
}

/**
 * Straw2-style deterministic weighted highest-draw selection:
 * Score = ln(hash) / weight (closer to 0 = higher priority, proportional to weight).
 */
function straw2Pick<T extends { weight: number }>(
  items: T[],
  keyFn: (t: T) => number,
  pgId: number,
  round: number
): T | null {
  let best: T | null = null;
  let bestDraw = -Infinity;
  for (const item of items) {
    if (item.weight <= 0) continue;
    const u = Math.max(1e-9, crushHash(pgId + 17, keyFn(item), round + 31));
    const draw = Math.log(u) / item.weight;
    if (draw > bestDraw) {
      bestDraw = draw;
      best = item;
    }
  }
  return best;
}

function computePlacement(
  osds: OsdNode[],
  domain: FailureDomain,
  pgCount: number,
  rf = 3
): number[][] {
  const live = osds.filter((o) => o.up && o.weight > 0);
  const results: number[][] = [];

  for (let pg = 0; pg < pgCount; pg++) {
    if (domain === 'flat') {
      // Naive hash(pg) % N — illustrates catastrophic reshuffle when N changes!
      if (live.length === 0) {
        results.push([]);
        continue;
      }
      const chosen: number[] = [];
      const start = Math.floor(crushHash(pg, 7, 13) * live.length) % live.length;
      for (let k = 0; k < Math.min(rf, live.length); k++) {
        chosen.push(live[(start + k) % live.length].id);
      }
      results.push(chosen);
      continue;
    }

    if (domain === 'host') {
      const hostsMap = new Map<string, OsdNode[]>();
      for (const o of live) {
        const arr = hostsMap.get(o.host) ?? [];
        arr.push(o);
        hostsMap.set(o.host, arr);
      }
      const hostEntries = Array.from(hostsMap.entries()).map(([host, list], idx) => ({
        host,
        idx,
        list,
        weight: list.reduce((s, x) => s + x.weight, 0),
      }));
      const picked: number[] = [];
      const usedHosts = new Set<string>();
      for (let r = 0; r < rf; r++) {
        const avail = hostEntries.filter((h) => !usedHosts.has(h.host));
        const h = straw2Pick(avail, (x) => x.idx + 100, pg, r);
        if (!h) break;
        usedHosts.add(h.host);
        const o = straw2Pick(h.list, (x) => x.id + 500, pg, r);
        if (o) picked.push(o.id);
      }
      results.push(picked);
      continue;
    }

    // Rack domain: pick RF distinct racks -> 1 host in rack -> 1 OSD in host
    const rackMap = new Map<string, OsdNode[]>();
    for (const o of live) {
      const arr = rackMap.get(o.rack) ?? [];
      arr.push(o);
      rackMap.set(o.rack, arr);
    }
    const rackEntries = Array.from(rackMap.entries()).map(([rack, list], idx) => ({
      rack,
      idx,
      list,
      weight: list.reduce((s, x) => s + x.weight, 0),
    }));
    const picked: number[] = [];
    const usedRacks = new Set<string>();
    for (let r = 0; r < rf; r++) {
      const availRacks = rackEntries.filter((rk) => !usedRacks.has(rk.rack));
      const rk = straw2Pick(availRacks, (x) => x.idx + 200, pg, r);
      if (!rk) break;
      usedRacks.add(rk.rack);

      const hostMap = new Map<string, OsdNode[]>();
      for (const o of rk.list) {
        const arr = hostMap.get(o.host) ?? [];
        arr.push(o);
        hostMap.set(o.host, arr);
      }
      const hostList = Array.from(hostMap.entries()).map(([host, list], idx) => ({
        host,
        idx,
        list,
        weight: list.reduce((s, x) => s + x.weight, 0),
      }));
      const h = straw2Pick(hostList, (x) => x.idx + 300, pg, r);
      if (!h) continue;
      const o = straw2Pick(h.list, (x) => x.id + 500, pg, r);
      if (o) picked.push(o.id);
    }
    results.push(picked);
  }
  return results;
}

const PG_COUNT = 24;

export function CephCrushBlockLab() {
  const [domain, setDomain] = useState<FailureDomain>('rack');
  const [osds, setOsds] = useState<OsdNode[]>(INITIAL_OSDS);
  const [selectedPg, setSelectedPg] = useState<number>(0);

  const baselinePlacement = useMemo(
    () => computePlacement(INITIAL_OSDS, domain, PG_COUNT, 3),
    [domain]
  );
  const currentPlacement = useMemo(
    () => computePlacement(osds, domain, PG_COUNT, 3),
    [osds, domain]
  );

  // Measure moved replicas vs baseline
  let totalReplicaSlots = 0;
  let movedReplicaSlots = 0;
  let rackViolations = 0;

  currentPlacement.forEach((acting, pgIdx) => {
    const base = baselinePlacement[pgIdx] ?? [];
    for (let i = 0; i < 3; i++) {
      totalReplicaSlots++;
      if (acting[i] !== base[i]) movedReplicaSlots++;
    }
    const racks = new Set(
      acting.map((id) => osds.find((o) => o.id === id)?.rack).filter(Boolean)
    );
    if (acting.length === 3 && racks.size < 3) {
      rackViolations++;
    }
  });

  const movedPct = Math.round((movedReplicaSlots / Math.max(1, totalReplicaSlots)) * 100);

  const osdLoad = useMemo(() => {
    const counts = new Map<number, number>();
    osds.forEach((o) => counts.set(o.id, 0));
    currentPlacement.forEach((acting) => {
      acting.forEach((id) => counts.set(id, (counts.get(id) ?? 0) + 1));
    });
    return counts;
  }, [osds, currentPlacement]);

  const toggleOsd = (id: number) => {
    setOsds((prev) => prev.map((o) => (o.id === id ? { ...o, up: !o.up } : o)));
  };

  const doubleRackAWeight = () => {
    setOsds((prev) =>
      prev.map((o) => (o.rack === 'Rack A' ? { ...o, weight: o.weight === 1.0 ? 2.0 : 1.0 } : o))
    );
  };

  const addRackD = () => {
    setOsds((prev) => {
      if (prev.some((o) => o.rack === 'Rack D')) {
        return prev.filter((o) => o.rack !== 'Rack D');
      }
      return [
        ...prev,
        { id: 12, host: 'h7', rack: 'Rack D', weight: 1.0, up: true },
        { id: 13, host: 'h7', rack: 'Rack D', weight: 1.0, up: true },
      ];
    });
  };

  const racks = Array.from(new Set(osds.map((o) => o.rack)));
  const selectedActing = currentPlacement[selectedPg] ?? [];
  const selectedDegraded = selectedActing.length < 3;

  return (
    <CustomLab
      title="Ceph CRUSH Topology-Aware PG Placement & Rebalance Simulator"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${domain === 'rack' ? 'primary' : ''}`}
            onClick={() => setDomain('rack')}
          >
            <GitBranch size={13} /> CRUSH: Rack Domain
          </button>
          <button
            type="button"
            className={`step-btn ${domain === 'host' ? 'primary' : ''}`}
            onClick={() => setDomain('host')}
          >
            <Server size={13} /> CRUSH: Host Domain
          </button>
          <button
            type="button"
            className={`step-btn ${domain === 'flat' ? 'primary' : ''}`}
            onClick={() => setDomain('flat')}
          >
            <AlertTriangle size={13} /> Naive hash % N
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setOsds(INITIAL_OSDS);
              setDomain('rack');
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div
          className={`lab-banner ${
            rackViolations > 0 || movedPct > 45
              ? 'lab-banner--danger'
              : movedPct > 0
              ? 'lab-banner--warn'
              : 'lab-banner--ok'
          }`}
        >
          <span style={{ fontSize: '0.83rem' }}>
            {domain === 'flat'
              ? `Naive hash(pg) % N: ${movedPct}% of replica slots reshuffled on cluster change, and ${rackViolations}/${PG_COUNT} PGs place multiple replicas in the SAME rack!`
              : domain === 'host'
              ? `Host failure domain: ${rackViolations}/${PG_COUNT} PGs violate rack isolation (two replicas inside the same rack!). Moved slots vs baseline: ${movedPct}%.`
              : `CRUSH Straw2 (Rack failure domain): 0 rack-diversity violations! Replicas moved vs baseline: ${movedPct}% (minimal O(ΔW/W) movement).`}
          </span>
          <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700 }}>
            Moved={movedPct}% · Rack Violations={rackViolations}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn" onClick={() => toggleOsd(2)}>
            Toggle osd.2 ({osds.find((o) => o.id === 2)?.up ? 'UP → Kill Disk' : 'DOWN → Recover'})
          </button>
          <button type="button" className="step-btn" onClick={doubleRackAWeight}>
            Toggle Rack A Weight (1.0 ↔ 2.0 TB)
          </button>
          <button type="button" className="step-btn primary" onClick={addRackD}>
            <Plus size={13} /> {osds.some((o) => o.rack === 'Rack D') ? 'Remove Rack D' : 'Expand: Add Rack D (2 OSDs)'}
          </button>
        </div>

        <div className="lab-grid-2">
          <div className="panel-box">
            <div className="panel-box-title">
              <HardDrive size={13} style={{ display: 'inline', marginRight: 4 }} />
              Cluster CRUSH Hierarchy (Click any OSD to fail/recover)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(4, racks.length)}, minmax(0, 1fr))`, gap: '0.45rem' }}>
              {racks.map((rack) => {
                const rackOsds = osds.filter((o) => o.rack === rack);
                return (
                  <div
                    key={rack}
                    style={{
                      padding: '0.45rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--bg-subtle)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.35rem',
                    }}
                  >
                    <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--accent)' }}>{rack}</div>
                    {rackOsds.map((o) => {
                      const inActing = selectedActing.includes(o.id);
                      const isPrimary = selectedActing[0] === o.id;
                      const load = osdLoad.get(o.id) ?? 0;
                      return (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => toggleOsd(o.id)}
                          style={{
                            textAlign: 'left',
                            padding: '0.28rem 0.4rem',
                            borderRadius: 4,
                            border: `1.5px solid ${
                              !o.up
                                ? 'var(--danger)'
                                : isPrimary
                                ? 'var(--ok)'
                                : inActing
                                ? 'var(--purple)'
                                : 'var(--border)'
                            }`,
                            background: !o.up
                              ? 'var(--danger-soft)'
                              : isPrimary
                              ? 'var(--ok-soft)'
                              : inActing
                              ? 'var(--purple-soft)'
                              : 'var(--bg-elevated)',
                            fontSize: '0.68rem',
                            fontFamily: 'var(--font-mono)',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                            <span>
                              osd.{o.id} {isPrimary ? '★' : inActing ? '•' : ''}
                            </span>
                            <span>{o.up ? `${o.weight.toFixed(1)}T` : 'DOWN'}</span>
                          </div>
                          <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>
                            {o.host} · {load} PGs
                          </div>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">
              <Cpu size={13} style={{ display: 'inline', marginRight: 4 }} />
              Placement Groups (PG 0..23) — Click a PG to Inspect Acting Set
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: '0.32rem', marginBottom: '0.65rem' }}>
              {currentPlacement.map((acting, idx) => {
                const base = baselinePlacement[idx] ?? [];
                const changed = acting.some((id, i) => id !== base[i]) || acting.length !== 3;
                const selected = idx === selectedPg;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPg(idx)}
                    style={{
                      padding: '0.3rem 0.2rem',
                      borderRadius: 4,
                      border: `1.5px solid ${
                        selected ? 'var(--accent)' : changed ? 'var(--warn)' : 'var(--border)'
                      }`,
                      background: selected
                        ? 'var(--accent-soft)'
                        : changed
                        ? 'var(--warn-soft)'
                        : 'var(--bg-subtle)',
                      fontSize: '0.68rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: selected ? 700 : 500,
                      color: 'var(--text)',
                    }}
                  >
                    pg.{idx.toString(16)}
                  </button>
                );
              })}
            </div>

            <div className="kv-list" style={{ fontSize: '0.76rem' }}>
              <div className="kv-row">
                <span>Selected PG</span>
                <strong className="mono">1.{selectedPg.toString(16)} (hash mod 24)</strong>
              </div>
              <div className="kv-row">
                <span>Acting Set [Primary, Rep1, Rep2]</span>
                <strong className="mono">[{selectedActing.map((id) => `osd.${id}`).join(', ')}]</strong>
              </div>
              <div className="kv-row">
                <span>Distinct Racks Covered</span>
                <strong className="mono">
                  {
                    new Set(
                      selectedActing.map((id) => osds.find((o) => o.id === id)?.rack).filter(Boolean)
                    ).size
                  }{' '}
                  / 3
                </strong>
              </div>
              <div className="kv-row">
                <span>RADOS Peering State</span>
                <strong className="mono" style={{ color: selectedDegraded ? 'var(--danger)' : 'var(--ok)' }}>
                  {selectedDegraded ? 'active+undersized+degraded' : 'active+clean'}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
