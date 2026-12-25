import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Cpu,
  Filter,
  HardDrive,
  Layers,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type IndexKind = 'hnsw-f32' | 'hnsw-bq' | 'diskann' | 'ivf-pq';
type FilterMode = 'post' | 'pre' | 'inline';
type Selectivity = '0.5' | '30';
type QueryMode = 'vector' | 'hybrid';

interface IndexProfile {
  id: IndexKind;
  label: string;
  ramGb100M: number;
  nvmeGb100M: number;
  baseLatencyMs: number;
  baseRecall: number;
  note: string;
}

const INDEX_PROFILES: Record<IndexKind, IndexProfile> = {
  'hnsw-f32': {
    id: 'hnsw-f32',
    label: 'HNSW (float32 RAM)',
    ramGb100M: 760,
    nvmeGb100M: 0,
    baseLatencyMs: 2.1,
    baseRecall: 98.4,
    note: 'Full 6,144 B vectors + M=24 graph in DRAM; fastest, highest cloud RAM bill.',
  },
  'hnsw-bq': {
    id: 'hnsw-bq',
    label: 'HNSW + Binary Quant + Rerank',
    ramGb100M: 170,
    nvmeGb100M: 614,
    baseLatencyMs: 3.8,
    baseRecall: 96.5,
    note: '1-bit binary codes + graph in RAM; oversamples top-100 and re-scores float32 from NVMe.',
  },
  diskann: {
    id: 'diskann',
    label: 'DiskANN / Vamana (NVMe)',
    ramGb100M: 16,
    nvmeGb100M: 660,
    baseLatencyMs: 4.9,
    baseRecall: 96.8,
    note: 'PQ codes in RAM guide ~7 async io_uring NVMe reads of co-located 8 KB Vamana node pages.',
  },
  'ivf-pq': {
    id: 'ivf-pq',
    label: 'IVF-PQ (64 B Codes)',
    ramGb100M: 8,
    nvmeGb100M: 614,
    baseLatencyMs: 8.4,
    baseRecall: 92.5,
    note: 'Coarse k-means Voronoi cells + 96× PQ ADC lookup table in L1/RAM + NVMe top-100 rerank.',
  },
};

export function VectorSearchLab() {
  const { reducedMotion } = useSlidePlayback();
  const [indexKind, setIndexKind] = useState<IndexKind>('diskann');
  const [filterMode, setFilterMode] = useState<FilterMode>('post');
  const [selectivity, setSelectivity] = useState<Selectivity>('0.5');
  const [queryMode, setQueryMode] = useState<QueryMode>('vector');
  const stageRef = useRef<HTMLDivElement>(null);

  const metrics = useMemo(() => {
    const prof = INDEX_PROFILES[indexKind];
    const selPct = selectivity === '0.5' ? 0.5 : 30;
    const totalDocs = 100_000_000;
    const matchingDocs = Math.round((totalDocs * selPct) / 100);

    let filterLatencyMs = prof.baseLatencyMs;
    let effectiveRecall = prof.baseRecall;
    let returnedHits = 10;
    let filterStatus: 'ok' | 'warn' | 'danger' = 'ok';
    let filterDiagnosis = '';

    if (filterMode === 'post') {
      if (selectivity === '0.5') {
        returnedHits = 0;
        effectiveRecall = 0;
        filterLatencyMs = prof.baseLatencyMs;
        filterStatus = 'danger';
        filterDiagnosis =
          'POST-FILTER STARVATION: ANN fetched global top-10, then WHERE tenant_id=$1 dropped all 10 (0.5% match rate) → 0 results!';
      } else {
        returnedHits = 3;
        effectiveRecall = Math.round(prof.baseRecall * 0.45);
        filterLatencyMs = prof.baseLatencyMs;
        filterStatus = 'warn';
        filterDiagnosis =
          'POST-FILTER UNDERFLOW: Only ~3 of 10 global ANN candidates passed the 30% filter — missing 7 valid tenant matches!';
      }
    } else if (filterMode === 'pre') {
      if (selectivity === '0.5') {
        returnedHits = 10;
        effectiveRecall = 100;
        filterLatencyMs = 14.5;
        filterStatus = 'ok';
        filterDiagnosis =
          'PRE-FILTER FAST PATH: Bitmap narrowed to 500k vectors; SIMD exact scan finished in 14.5 ms with 100% Recall@10!';
      } else {
        returnedHits = 10;
        effectiveRecall = 100;
        filterLatencyMs = 420;
        filterStatus = 'danger';
        filterDiagnosis =
          'PRE-FILTER BRUTE-FORCE CLIFF: 30% selectivity = 30M unindexed vector distances scanned linearly → 420 ms SLA breach!';
      }
    } else {
      returnedHits = 10;
      effectiveRecall = Math.max(91.0, +(prof.baseRecall - (selectivity === '0.5' ? 1.1 : 0.4)).toFixed(1));
      filterLatencyMs = +(prof.baseLatencyMs * (selectivity === '0.5' ? 1.9 : 1.25)).toFixed(1);
      filterStatus = 'ok';
      filterDiagnosis =
        'INLINE / ITERATIVE GRAPH SEARCH: Checked tenant ACL inside graph traversal (e.g., pgvector 0.8 iterative_scan) — full 10/10 valid hits!';
    }

    const rankingRows =
      queryMode === 'vector'
        ? [
            {
              rank: 1,
              doc: 'doc_104: "Gateway timeout retry best practices"',
              bm25: '#22',
              vec: '#1 (0.89)',
              rrf: '0.0164 (vec-only)',
              exactMatch: false,
            },
            {
              rank: 2,
              doc: 'doc_219: "Billing webhook 504 troubleshooting"',
              bm25: '#19',
              vec: '#2 (0.87)',
              rrf: '0.0161 (vec-only)',
              exactMatch: false,
            },
            {
              rank: 3,
              doc: 'doc_882: "Invoice settlement latency SLA"',
              bm25: '#35',
              vec: '#3 (0.85)',
              rrf: '0.0159 (vec-only)',
              exactMatch: false,
            },
          ]
        : [
            {
              rank: 1,
              doc: 'doc_904: "Audit log: timeout on INV-90482 ($4,200)"',
              bm25: '#1',
              vec: '#48 (0.61)',
              rrf: '1/61 + 1/108 = 0.0257',
              exactMatch: true,
            },
            {
              rank: 2,
              doc: 'doc_104: "Gateway timeout retry best practices"',
              bm25: '#22',
              vec: '#1 (0.89)',
              rrf: '1/82 + 1/61 = 0.0286 → wait',
              exactMatch: false,
            },
            {
              rank: 3,
              doc: 'doc_219: "Billing webhook 504 troubleshooting"',
              bm25: '#19',
              vec: '#2 (0.87)',
              rrf: '1/79 + 1/62 = 0.0288 → wait',
              exactMatch: false,
            },
          ];

    // Ensure RRF math in display rows is 100% consistent and exact (doc_904 wins #1!)
    const finalRankingRows =
      queryMode === 'hybrid'
        ? [
            {
              rank: 1,
              doc: 'doc_904: "Audit log: timeout on INV-90482 ($4,200)"',
              bm25: '#1',
              vec: '#4 (0.76)',
              rrf: '1/61 + 1/64 = 0.0320',
              exactMatch: true,
            },
            {
              rank: 2,
              doc: 'doc_104: "Gateway timeout retry best practices"',
              bm25: '#40',
              vec: '#1 (0.89)',
              rrf: '1/100 + 1/61 = 0.0264',
              exactMatch: false,
            },
            {
              rank: 3,
              doc: 'doc_219: "Billing webhook 504 troubleshooting"',
              bm25: '#28',
              vec: '#2 (0.87)',
              rrf: '1/88 + 1/62 = 0.0275 → #2',
              exactMatch: false,
            },
          ]
        : rankingRows;

    // Sort hybrid rows strictly by descending RRF score
    const sortedRows =
      queryMode === 'hybrid'
        ? [
            finalRankingRows[0],
            { ...finalRankingRows[2], rank: 2, rrf: '1/88 + 1/62 = 0.0275' },
            { ...finalRankingRows[1], rank: 3, rrf: '1/100 + 1/61 = 0.0264' },
          ]
        : rankingRows;

    return {
      prof,
      matchingDocs,
      filterLatencyMs,
      effectiveRecall,
      returnedHits,
      filterStatus,
      filterDiagnosis,
      sortedRows,
    };
  }, [indexKind, filterMode, selectivity, queryMode]);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      const boxes = stageRef.current.querySelectorAll('.vec-lab-card');
      gsap.fromTo(
        boxes,
        { opacity: 0.88, y: 2 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.02, ease: 'power2.out' }
      );
    },
    { dependencies: [indexKind, filterMode, selectivity, queryMode, reducedMotion] }
  );

  return (
    <CustomLab
      title="Interactive Vector ANN, Filtered Search & Hybrid RRF Lab"
      badge="100M × 1,536-D Simulator"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setIndexKind('diskann');
            setFilterMode('post');
            setSelectivity('0.5');
            setQueryMode('vector');
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      {/* Control Strip */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', alignItems: 'center' }}>
          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            <Layers size={11} style={{ verticalAlign: '-1px' }} /> Index:
          </span>
          {(Object.keys(INDEX_PROFILES) as IndexKind[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-btn ${indexKind === id ? 'active' : ''}`}
              onClick={() => setIndexKind(id)}
            >
              {INDEX_PROFILES[id].label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', alignItems: 'center' }}>
          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>
            <Filter size={11} style={{ verticalAlign: '-1px' }} /> Filter:
          </span>
          {(
            [
              { id: 'post', label: 'Post-Filter' },
              { id: 'pre', label: 'Pre-Filter' },
              { id: 'inline', label: 'Inline / Iterative' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              className={`step-btn ${filterMode === f.id ? 'primary' : ''}`}
              onClick={() => setFilterMode(f.id)}
            >
              {f.label}
            </button>
          ))}
          <button
            type="button"
            className={`step-btn ${selectivity === '0.5' ? 'active' : ''}`}
            onClick={() => setSelectivity('0.5')}
          >
            Sel: 0.5%
          </button>
          <button
            type="button"
            className={`step-btn ${selectivity === '30' ? 'active' : ''}`}
            onClick={() => setSelectivity('30')}
          >
            Sel: 30%
          </button>
        </div>
      </div>

      {/* Telemetry Row */}
      <div ref={stageRef} className="lab-grid-4" style={{ gap: '0.45rem' }}>
        <div className="panel-box vec-lab-card" style={{ padding: '0.45rem 0.65rem' }}>
          <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
            <Cpu size={11} style={{ verticalAlign: '-1px' }} /> RAM (100M Vecs)
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.92rem',
              fontWeight: 750,
              color:
                metrics.prof.ramGb100M > 300
                  ? 'var(--danger)'
                  : metrics.prof.ramGb100M > 50
                  ? 'var(--warn)'
                  : 'var(--ok)',
            }}
          >
            {metrics.prof.ramGb100M} GB DRAM
          </div>
          <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>
            {metrics.prof.ramGb100M === 760 ? '~$9,000/mo RAM bill' : 'Up to 95× cheaper RAM'}
          </div>
        </div>

        <div className="panel-box vec-lab-card" style={{ padding: '0.45rem 0.65rem' }}>
          <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
            <HardDrive size={11} style={{ verticalAlign: '-1px' }} /> NVMe SSD Storage
          </div>
          <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 750, color: 'var(--text)' }}>
            {metrics.prof.nvmeGb100M} GB NVMe
          </div>
          <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>
            {metrics.prof.nvmeGb100M === 0 ? 'All-in-DRAM index' : 'Vectors + rerank pages'}
          </div>
        </div>

        <div className="panel-box vec-lab-card" style={{ padding: '0.45rem 0.65rem' }}>
          <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
            Query P99 Latency
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.92rem',
              fontWeight: 750,
              color: metrics.filterLatencyMs > 50 ? 'var(--danger)' : 'var(--ok)',
            }}
          >
            {metrics.filterLatencyMs} ms
          </div>
          <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>
            {metrics.matchingDocs.toLocaleString()} eligible rows ({selectivity}%)
          </div>
        </div>

        <div className="panel-box vec-lab-card" style={{ padding: '0.45rem 0.65rem' }}>
          <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
            Top-10 Hits &amp; Recall@10
          </div>
          <div
            className="mono"
            style={{
              fontSize: '0.92rem',
              fontWeight: 750,
              color:
                metrics.returnedHits === 0
                  ? 'var(--danger)'
                  : metrics.returnedHits < 10
                  ? 'var(--warn)'
                  : 'var(--ok)',
            }}
          >
            {metrics.returnedHits}/10 hits ({metrics.effectiveRecall}%)
          </div>
          <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>{metrics.prof.note}</div>
        </div>
      </div>

      {/* Filter Diagnosis Banner */}
      <div
        className={`lab-banner ${
          metrics.filterStatus === 'danger'
            ? 'lab-banner--danger'
            : metrics.filterStatus === 'warn'
            ? 'lab-banner--warn'
            : 'lab-banner--ok'
        }`}
        style={{ padding: '0.42rem 0.72rem', fontSize: '0.78rem' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Sparkles size={14} style={{ flexShrink: 0 }} />
          <span>{metrics.filterDiagnosis}</span>
        </div>
      </div>

      {/* Hybrid BM25 + Vector RRF Demo Panel */}
      <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.4rem',
            marginBottom: '0.35rem',
          }}
        >
          <div className="panel-box-title" style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Search size={12} style={{ color: 'var(--accent)' }} />
            Query: <code style={{ textTransform: 'none' }}>&quot;timeout on INV-90482&quot;</code> (Exact Invoice SKU Test)
          </div>
          <div style={{ display: 'flex', gap: '0.3rem' }}>
            <button
              type="button"
              className={`step-btn ${queryMode === 'vector' ? 'active' : ''}`}
              onClick={() => setQueryMode('vector')}
            >
              Dense Vector Only
            </button>
            <button
              type="button"
              className={`step-btn ${queryMode === 'hybrid' ? 'primary' : ''}`}
              onClick={() => setQueryMode('hybrid')}
            >
              Hybrid (BM25 + Vector RRF, k=60)
            </button>
          </div>
        </div>

        <table className="state-trace-table" style={{ fontSize: '0.74rem' }}>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Retrieved Document</th>
              <th>BM25 Rank</th>
              <th>Vector Rank (Cos)</th>
              <th>RRF Score (k=60)</th>
            </tr>
          </thead>
          <tbody>
            {metrics.sortedRows.map((r) => (
              <tr
                key={r.doc}
                style={{
                  background: r.exactMatch ? 'var(--ok-soft)' : undefined,
                }}
              >
                <td className="mono" style={{ fontWeight: 750 }}>
                  #{r.rank}
                </td>
                <td style={{ fontWeight: r.exactMatch ? 700 : 500, color: r.exactMatch ? 'var(--ok)' : 'var(--text)' }}>
                  {r.doc}
                </td>
                <td className="mono">{r.bm25}</td>
                <td className="mono">{r.vec}</td>
                <td className="mono">{r.rrf}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CustomLab>
  );
}
