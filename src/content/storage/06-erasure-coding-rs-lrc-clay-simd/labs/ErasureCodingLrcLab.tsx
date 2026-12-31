import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Cpu, Network, RotateCcw, ShieldAlert } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type SchemeId = 'rep3' | 'rs10_4' | 'rs6_3' | 'lrc12_2_2' | 'clay14_10';

interface SchemeSpec {
  id: SchemeId;
  name: string;
  k: number;
  localParity: number;
  globalParity: number;
  total: number;
  minFailuresTolerated: number;
  repairReads: number; // number of chunks/sub-chunk equivalents read per 1-chunk loss
  repairHelperNodes: number;
  subPacketNote: string;
  isaThroughputGbs: number;
}

const SCHEMES: Record<SchemeId, SchemeSpec> = {
  rep3: {
    id: 'rep3',
    name: '3x Replication',
    k: 1,
    localParity: 0,
    globalParity: 2,
    total: 3,
    minFailuresTolerated: 2,
    repairReads: 1,
    repairHelperNodes: 1,
    subPacketNote: '1x chunk read (simple copy), but 200% storage tax',
    isaThroughputGbs: 28.0,
  },
  rs10_4: {
    id: 'rs10_4',
    name: 'RS(10, 4) MDS',
    k: 10,
    localParity: 0,
    globalParity: 4,
    total: 14,
    minFailuresTolerated: 4,
    repairReads: 10,
    repairHelperNodes: 10,
    subPacketNote: '10x full chunks read over network for any 1-node loss',
    isaThroughputGbs: 11.8,
  },
  rs6_3: {
    id: 'rs6_3',
    name: 'RS(6, 3) MDS',
    k: 6,
    localParity: 0,
    globalParity: 3,
    total: 9,
    minFailuresTolerated: 3,
    repairReads: 6,
    repairHelperNodes: 6,
    subPacketNote: '6x full chunks read for 1-node repair; 1.50x storage overhead',
    isaThroughputGbs: 14.4,
  },
  lrc12_2_2: {
    id: 'lrc12_2_2',
    name: 'Azure LRC(12, 2, 2)',
    k: 12,
    localParity: 2,
    globalParity: 2,
    total: 16,
    minFailuresTolerated: 3,
    repairReads: 6,
    repairHelperNodes: 6,
    subPacketNote: 'Reads only 1 local group (6 chunks) instead of 12! 1.33x overhead',
    isaThroughputGbs: 13.5,
  },
  clay14_10: {
    id: 'clay14_10',
    name: 'Clay(14, 10, d=13) MSR',
    k: 10,
    localParity: 0,
    globalParity: 4,
    total: 14,
    minFailuresTolerated: 4,
    repairReads: 3.25, // d / (d - k + 1) = 13 / 4 = 3.25x chunk size across 13 helpers!
    repairHelperNodes: 13,
    subPacketNote: 'Reads 1/4 of each of 13 helpers = 3.25x chunk bytes (exact MSR bound!)',
    isaThroughputGbs: 8.6,
  },
};

export function ErasureCodingLrcLab() {
  const { reducedMotion } = useSlidePlayback();
  const rootRef = useRef<HTMLDivElement>(null);

  const [schemeId, setSchemeId] = useState<SchemeId>('lrc12_2_2');
  const [rawPb, setRawPb] = useState<number>(100);
  const [objSize, setObjSize] = useState<'64K' | '64M'>('64M');
  const [erasedIndices, setErasedIndices] = useState<number[]>([2]);

  const spec = SCHEMES[schemeId];

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-ec-node="erased"]',
        { scale: 0.96, boxShadow: '0 0 0 2px var(--danger)' },
        { scale: 1, boxShadow: '0 0 0 0px transparent', duration: 0.35, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [erasedIndices, schemeId, reducedMotion]);

  const handleSelectScheme = (next: SchemeId) => {
    setSchemeId(next);
    setErasedIndices([0]);
  };

  const toggleChunk = (idx: number) => {
    setErasedIndices((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
  };

  // Compute which chunks are data, local parity, global parity, and which are helper reads
  const chunks = useMemo(() => {
    const arr: { idx: number; label: string; kind: 'data' | 'local' | 'global'; group?: number }[] = [];
    for (let i = 0; i < spec.k; i++) {
      arr.push({
        idx: i,
        label: `D${i}`,
        kind: 'data',
        group: spec.localParity > 0 ? (i < spec.k / 2 ? 0 : 1) : undefined,
      });
    }
    for (let i = 0; i < spec.localParity; i++) {
      arr.push({ idx: spec.k + i, label: `L${i}`, kind: 'local', group: i });
    }
    for (let i = 0; i < spec.globalParity; i++) {
      arr.push({ idx: spec.k + spec.localParity + i, label: `P${i}`, kind: 'global' });
    }
    return arr;
  }, [spec]);

  const analysis = useMemo(() => {
    const overheadFactor = spec.total / spec.k;
    const physicalPb = rawPb * overheadFactor;
    const numErased = erasedIndices.length;

    // Determine repairability
    let recoverable = true;
    let repairNote = '';
    const helperSet = new Set<number>();

    if (numErased === 0) {
      repairNote = 'Click any chunk card above to inject a disk/rack erasure and inspect the repair traffic.';
    } else if (numErased > spec.globalParity + spec.localParity) {
      recoverable = false;
      repairNote = `${numErased} erasures exceed total parity chunks (${spec.localParity + spec.globalParity}). Data is unrecoverable!`;
    } else if (schemeId === 'lrc12_2_2') {
      // LRC(12,2,2) guarantees all <=3 erasures; 4 erasures fail if all 4 hit one local group + no global coverage, etc.
      if (numErased === 1) {
        const lost = chunks[erasedIndices[0]];
        if (lost && lost.group !== undefined) {
          chunks.forEach((c) => {
            if (c.idx !== lost.idx && c.group === lost.group) helperSet.add(c.idx);
          });
          repairNote = `Single loss (${lost.label}) repaired locally inside Group ${lost.group} by reading ONLY 6 chunks (50% of RS(12,4) traffic)!`;
        } else {
          // Global parity lost -> needs k data chunks or 11? Actually P0/P1 depends on all 12 data chunks
          chunks.forEach((c) => {
            if (c.kind === 'data') helperSet.add(c.idx);
          });
          repairNote = `Global parity (${lost?.label}) lost: reconstructs from ${spec.k} data chunks.`;
        }
      } else if (numErased <= 3) {
        chunks.forEach((c) => {
          if (!erasedIndices.includes(c.idx)) helperSet.add(c.idx);
        });
        repairNote = `${numErased} simultaneous erasures: LRC recovers using local + global syndromes (guaranteed for all <= 3 erasures).`;
      } else {
        // 4 erasures in LRC(12,2,2): recoverable ONLY if erasures span both groups or include parities cleanly (non-MDS)
        const group0Hits = erasedIndices.filter((i) => chunks[i]?.group === 0).length;
        const group1Hits = erasedIndices.filter((i) => chunks[i]?.group === 1).length;
        const globalHits = erasedIndices.filter((i) => chunks[i]?.kind === 'global').length;
        if ((group0Hits === 4 && globalHits === 0) || (group1Hits === 4 && globalHits === 0)) {
          recoverable = false;
          repairNote = `4 erasures inside a single local group hit LRC(12,2,2)'s non-MDS corner case (1 local + 2 global = only 3 equations for 4 unknowns)!`;
        } else {
          chunks.forEach((c) => {
            if (!erasedIndices.includes(c.idx)) helperSet.add(c.idx);
          });
          repairNote = `4 erasures across separate failure domains: recoverable via combined local + global parity equations.`;
        }
      }
    } else if (schemeId === 'rep3') {
      const survivor = chunks.find((c) => !erasedIndices.includes(c.idx));
      if (survivor) helperSet.add(survivor.idx);
      repairNote = `${numErased} replica(s) lost: single surviving replica streams 1.0x object copy.`;
    } else {
      // MDS codes (RS or Clay)
      if (numErased > spec.globalParity) {
        recoverable = false;
        repairNote = `${numErased} erasures exceed MDS tolerance m=${spec.globalParity}. Unrecoverable!`;
      } else {
        let needed = schemeId === 'clay14_10' && numErased === 1 ? 13 : spec.k;
        for (const c of chunks) {
          if (!erasedIndices.includes(c.idx) && helperSet.size < needed) {
            helperSet.add(c.idx);
          }
        }
        repairNote =
          schemeId === 'clay14_10' && numErased === 1
            ? `Clay(14,10,d=13) reads 1/4 sub-chunks from ${helperSet.size} helper nodes -> only 3.25x repair bandwidth (67.5% less than RS(10,4))!${
                objSize === '64K' ? ' Warning: 64 KiB objects suffer high sub-packetization IOPS fragmentation!' : ''
              }`
            : `MDS repair reads ${helperSet.size} surviving chunks (${spec.k}x chunk traffic for RS).`;
      }
    }

    const singleRepairBandwidthPct = (spec.repairReads / 10) * 100;
    const savedPbVs3x = Math.round(rawPb * 3 - physicalPb);

    return {
      overheadFactor,
      physicalPb,
      savedPbVs3x,
      recoverable,
      repairNote,
      helperSet,
      singleRepairBandwidthPct,
    };
  }, [spec, rawPb, erasedIndices, schemeId, chunks, objSize]);

  return (
    <CustomLab
      title="Erasure Coding Overhead, Repair Bandwidth & SIMD Analyzer"
      badge="RS vs LRC vs Clay"
      actions={
        <div className="prim-controls">
          <button type="button" className="step-btn" onClick={() => setErasedIndices([0])}>
            <RotateCcw size={13} /> Reset Faults
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="prim-controls">
            {(Object.values(SCHEMES) as SchemeSpec[]).map((s) => (
              <button
                key={s.id}
                type="button"
                className={`step-btn ${schemeId === s.id ? 'primary' : ''}`}
                onClick={() => handleSelectScheme(s.id)}
              >
                {s.name}
              </button>
            ))}
          </div>

          <div className="prim-controls">
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Dataset:</span>
            {[10, 100, 1000].map((pb) => (
              <button
                key={pb}
                type="button"
                className={`step-btn ${rawPb === pb ? 'active' : ''}`}
                onClick={() => setRawPb(pb)}
              >
                {pb >= 1000 ? '1 EB' : `${pb} PB`}
              </button>
            ))}
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Obj:</span>
            {(['64K', '64M'] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                className={`step-btn ${objSize === sz ? 'active' : ''}`}
                onClick={() => setObjSize(sz)}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        <div className="panel-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
            <div className="panel-box-title" style={{ margin: 0 }}>
              Stripe Layout ({spec.total} Chunks) — Click Any Chunk to Inject / Clear Erasure
            </div>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              {spec.subPacketNote}
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${Math.min(spec.total, 8)}, minmax(0, 1fr))`,
              gap: '0.4rem',
            }}
          >
            {chunks.map((c) => {
              const isErased = erasedIndices.includes(c.idx);
              const isHelper = analysis.helperSet.has(c.idx);
              const baseColor =
                c.kind === 'data' ? 'var(--accent)' : c.kind === 'local' ? 'var(--teal)' : 'var(--purple)';
              return (
                <button
                  key={c.idx}
                  type="button"
                  data-ec-node={isErased ? 'erased' : 'ok'}
                  onClick={() => toggleChunk(c.idx)}
                  style={{
                    padding: '0.45rem 0.3rem',
                    borderRadius: 6,
                    cursor: 'pointer',
                    border: `1.5px solid ${
                      isErased ? 'var(--danger)' : isHelper ? 'var(--warn)' : baseColor
                    }`,
                    background: isErased
                      ? 'var(--danger-soft)'
                      : isHelper
                      ? 'var(--warn-soft)'
                      : 'var(--bg-elevated)',
                    textAlign: 'center',
                    minWidth: 0,
                  }}
                >
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: isErased ? 'var(--danger)' : isHelper ? 'var(--warn)' : baseColor,
                    }}
                  >
                    {c.label}
                  </div>
                  <div className="mono" style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>
                    {isErased
                      ? 'ERASED'
                      : isHelper
                      ? schemeId === 'clay14_10' && erasedIndices.length === 1
                        ? 'READ 1/4'
                        : 'READ'
                      : c.group !== undefined
                      ? `Grp ${c.group}`
                      : 'Idle'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '0.6rem',
          }}
        >
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Storage Factor</div>
            <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: analysis.overheadFactor > 2 ? 'var(--danger)' : 'var(--ok)' }}>
              {analysis.overheadFactor.toFixed(2)}×
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              {analysis.physicalPb.toFixed(0)} PB raw needed ({analysis.savedPbVs3x} PB saved vs 3x)
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">1-Node Repair Read</div>
            <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: spec.repairReads >= 10 ? 'var(--danger)' : 'var(--teal)' }}>
              {spec.repairReads}× chunk
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Touches {spec.repairHelperNodes} helper nodes
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Guaranteed Faults</div>
            <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
              {spec.minFailuresTolerated} failures
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              {schemeId === 'lrc12_2_2' ? 'Non-MDS (3 always, most 4)' : 'MDS optimal'}
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">ISA-L AVX-512 Encode</div>
            <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent)' }}>
              {spec.isaThroughputGbs.toFixed(1)} GB/s
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Single-core PSHUFB LUT
            </div>
          </div>
        </div>

        <div
          className={`lab-banner ${
            !analysis.recoverable
              ? 'lab-banner--danger'
              : erasedIndices.length > 0
              ? 'lab-banner--ok'
              : ''
          }`}
          style={{ margin: 0 }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.82rem' }}>
            {!analysis.recoverable ? (
              <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : schemeId === 'clay14_10' ? (
              <Cpu size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <Network size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div>
              <strong>Repair Trace ({erasedIndices.length} erased):</strong> {analysis.repairNote}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
