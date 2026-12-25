import { useState } from 'react';
import { CustomLab, MathFormula } from '@/primitives';

export function TlbReachLab() {
  const [stlbEntries, setStlbEntries] = useState(1536);
  const [pageSizeKind, setPageSizeKind] = useState<'4k' | '2m' | '1g'>('4k');
  const [missRatePct, setMissRatePct] = useState(2.0);
  const [dramNs, setDramNs] = useState(80);

  const pageBytes =
    pageSizeKind === '4k' ? 4096 : pageSizeKind === '2m' ? 2 * 1024 * 1024 : 1024 * 1024 * 1024;
  const walkLevels = pageSizeKind === '4k' ? 4 : pageSizeKind === '2m' ? 3 : 2;
  const tlbReachBytes = stlbEntries * pageBytes;

  const formatSize = (bytes: number) => {
    if (bytes >= 1024 ** 4) return `${(bytes / 1024 ** 4).toFixed(2)} TiB`;
    if (bytes >= 1024 ** 3) return `${(bytes / 1024 ** 3).toFixed(2)} GiB`;
    return `${(bytes / 1024 ** 2).toFixed(1)} MiB`;
  };

  // Effective access time model (assuming L1 hit = 1ns for TLB lookup, and worst-case uncached page walk = walkLevels * dramNs)
  const hitRate = 1 - missRatePct / 100;
  const missRate = missRatePct / 100;
  const tlbHitNs = 1;
  // Total memory access time (data access + translation cost)
  const uncachedWalkPenalty = walkLevels * dramNs;
  const eatNoWalkCache = hitRate * (tlbHitNs + dramNs) + missRate * (tlbHitNs + uncachedWalkPenalty + dramNs);
  const eatWithPwc = hitRate * (tlbHitNs + dramNs) + missRate * (tlbHitNs + dramNs * 1.3 + dramNs); // PWC caches PML4/PDPT/PD
  const overheadPct = ((eatNoWalkCache - dramNs) / dramNs) * 100;

  return (
    <CustomLab title="TLB Reach & Effective Access Time (EAT) Explorer" badge="Interactive Calculator">
      <div className="step-pills">
        {(
          [
            ['4k', '4 KiB Standard Pages (4 levels)'],
            ['2m', '2 MiB Huge Pages (3 levels)'],
            ['1g', '1 GiB Huge Pages (2 levels)'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`step-pill ${pageSizeKind === id ? 'active' : ''}`}
            onClick={() => setPageSizeKind(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="lab-grid-3">
        <label className="slider-control">
          <span>
            L2 STLB entries: <strong className="mono">{stlbEntries}</strong>
          </span>
          <input
            type="range"
            min={64}
            max={4096}
            step={64}
            value={stlbEntries}
            onChange={(e) => setStlbEntries(Number(e.target.value))}
          />
        </label>

        <label className="slider-control">
          <span>
            TLB miss rate: <strong className="mono">{missRatePct.toFixed(1)}%</strong>
          </span>
          <input
            type="range"
            min={0}
            max={20}
            step={0.5}
            value={missRatePct}
            onChange={(e) => setMissRatePct(Number(e.target.value))}
          />
        </label>

        <label className="slider-control">
          <span>
            DRAM access latency: <strong className="mono">{dramNs} ns</strong>
          </span>
          <input
            type="range"
            min={40}
            max={140}
            step={5}
            value={dramNs}
            onChange={(e) => setDramNs(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box">
          <div className="panel-box-title">TLB Reach</div>
          <div className="mono" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent)' }}>
            {formatSize(tlbReachBytes)}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Max hot working set covered without TLB capacity misses ({stlbEntries} ×{' '}
            {pageSizeKind.toUpperCase()}). Note: modern 128 GiB–1 TiB databases exceed 4 KiB TLB reach by
            10,000×!
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-box-title">Effective Access Time (EAT · DRAM-Bound Workload)</div>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
            Average time per access (L3 miss → DRAM; for L1-cached data, a walk costs ~100× a 1 ns hit).
          </div>
          <div className="kv-list">
            <div className="kv-row">
              <span>Worst-case EAT (cold page walk)</span>
              <strong className="mono" style={{ color: overheadPct > 15 ? 'var(--danger)' : 'var(--text)' }}>
                {eatNoWalkCache.toFixed(1)} ns (+{overheadPct.toFixed(1)}%)
              </strong>
            </div>
            <div className="kv-row">
              <span>Realistic EAT (PWC caches PML4/PDPT/PD)</span>
              <strong className="mono" style={{ color: 'var(--ok)' }}>
                {eatWithPwc.toFixed(1)} ns
              </strong>
            </div>
            <div style={{ marginTop: '0.35rem', fontSize: '0.78rem' }}>
              <MathFormula
                tex={`\\text{EAT} = t_{\\text{TLB}} + t_{\\text{mem}} + m \\cdot (${walkLevels} \\cdot t_{\\text{mem}})`}
              />
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
