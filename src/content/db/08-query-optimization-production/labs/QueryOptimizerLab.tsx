import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Database,
  GitFork,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type CorrelationMode = 'independent' | 'correlated';

interface PlanNodeSpec {
  id: string;
  op: string;
  detail: string;
  estRows: number;
  actRows: number;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'teal';
}

interface SimulationResult {
  // Cardinalities
  estOrdersRows: number;
  actOrdersRows: number;
  misestimateFactor: number;
  // Plan structure
  joinOp: 'Nested Loop Join' | 'Hash Join';
  ordersScanOp: 'Index Scan' | 'Seq Scan';
  ordersScanDetail: string;
  customersScanOp: 'Index Scan' | 'Seq Scan';
  customersScanDetail: string;
  // Costs (PostgreSQL-style cost units)
  estScanCost: number;
  estJoinCost: number;
  estTotalCost: number;
  actScanCost: number;
  actJoinCost: number;
  actTotalCost: number;
  // Latency (ms)
  estLatencyMs: number;
  actLatencyMs: number;
  slowdownRatio: number;
  // Diagnostics
  severity: 'ok' | 'warn' | 'danger';
  headline: string;
  diagnosis: string;
  formulaText: string;
  nodes: {
    root: PlanNodeSpec;
    left: PlanNodeSpec;
    right: PlanNodeSpec;
  };
}

const ORDERS_ROWS = 10_000_000;
const ORDERS_PAGES = 125_000; // 80 rows/page
const CUSTOMERS_ROWS = 200_000;
const CUSTOMERS_PAGES = 2_500;

function simulatePlan(
  hasStatusIndex: boolean,
  correlation: CorrelationMode,
  hasExtendedStats: boolean
): SimulationResult {
  // P(status='OPEN') = 0.01 (100k rows), P(region='US') = 0.01 (100k rows).
  // Independent: 0.01 * 0.01 = 0.0001 => 1,000 rows.
  // Correlated (every OPEN order is in US): P(OPEN ∧ US) = 0.01 <= min(0.01, 0.01) => 100,000 rows.
  const actOrdersRows = correlation === 'independent' ? 1_000 : 100_000;

  // Without CREATE STATISTICS, single-column stats assume independence: 0.01 * 0.01 = 0.0001 => 1,000 rows.
  // With CREATE STATISTICS (+ ANALYZE), multivariate MCV/dependency stats capture true joint selectivity.
  const estOrdersRows =
    correlation === 'correlated' && hasExtendedStats ? 100_000 : 1_000;

  const misestimateFactor = Math.max(
    Math.round(actOrdersRows / estOrdersRows),
    Math.round(estOrdersRows / actOrdersRows)
  );

  // Planner decision is purely a function of estOrdersRows and hasStatusIndex.
  const chooseHashJoin = estOrdersRows >= 10_000;

  let joinOp: 'Nested Loop Join' | 'Hash Join';
  let ordersScanOp: 'Index Scan' | 'Seq Scan';
  let ordersScanDetail: string;
  let customersScanOp: 'Index Scan' | 'Seq Scan';
  let customersScanDetail: string;

  let estScanCost: number;
  let estJoinCost: number;
  let actScanCost: number;
  let actJoinCost: number;
  let estLatencyMs: number;
  let actLatencyMs: number;

  if (!chooseHashJoin) {
    // Optimizer thinks only 1,000 rows come out of orders => picks Nested Loop into customers(id) PK index!
    joinOp = 'Nested Loop Join';
    customersScanOp = 'Index Scan';
    customersScanDetail = 'customers_pkey (id = o.cust_id)';

    if (hasStatusIndex) {
      // Deterministic planner: identical single-column stats emit the exact same plan
      // whether data is truly Independent or Correlated Skew (without CREATE STATISTICS).
      ordersScanOp = 'Index Scan';
      ordersScanDetail = 'orders_status_idx → Filter(region=US)';

      // Index Scan scans ~1% (100k) status='OPEN' entries; Nested Loop expects 1,000 PK probes
      estScanCost = 82_500;
      estJoinCost = 8_400; // 1,000 * ~8.4 cost units per PK Index Scan probe
      estLatencyMs = 52;

      if (correlation === 'independent') {
        actScanCost = 82_500;
        actJoinCost = 8_400;
        actLatencyMs = 52;
      } else {
        // 100,000 random Index Nested Loop probes into customers_pkey!
        actScanCost = 82_500;
        actJoinCost = 840_000;
        actLatencyMs = 1_480;
      }
    } else {
      // No index on orders(status) => Seq Scan on orders, but STILL Nested Loop into customers(id) because est=1,000!
      ordersScanOp = 'Seq Scan';
      ordersScanDetail = 'orders (Filter: status=OPEN ∧ region=US)';

      estScanCost = ORDERS_PAGES * 1.0 + ORDERS_ROWS * 0.01; // 225,000
      estJoinCost = 8_400;
      estLatencyMs = 185;

      if (correlation === 'independent') {
        actScanCost = 225_000;
        actJoinCost = 8_400;
        actLatencyMs = 185;
      } else {
        // Seq Scan completes linearly, but 100,000 Nested Loop probes into customers_pkey explode!
        actScanCost = 225_000;
        actJoinCost = 840_000;
        actLatencyMs = 1_610;
      }
    }
  } else {
    // Optimizer knows 100,000 rows survive orders (smaller than 200k customers!) => Hash Join builds on 100k orders!
    joinOp = 'Hash Join';
    customersScanOp = 'Seq Scan';
    customersScanDetail = 'Probe w/ customers (200k rows)';

    if (hasStatusIndex) {
      ordersScanOp = 'Index Scan';
      ordersScanDetail = 'orders_status_idx (1% → Build 100k Hash)';
      estScanCost = 82_500 + CUSTOMERS_PAGES * 1.0 + 2_000; // 87,000
      estJoinCost = 6_200; // Build hash on 100k orders + 200k O(1) probes
      estLatencyMs = 64;
    } else {
      ordersScanOp = 'Seq Scan';
      ordersScanDetail = 'orders (125k pg → Build 100k Hash)';
      estScanCost = ORDERS_PAGES * 1.0 + ORDERS_ROWS * 0.01 + CUSTOMERS_PAGES * 1.0 + 2_000; // 229,500
      estJoinCost = 6_200;
      estLatencyMs = 195;
    }
    actScanCost = estScanCost;
    actJoinCost = estJoinCost;
    actLatencyMs = estLatencyMs;
  }

  const estTotalCost = Math.round(estScanCost + estJoinCost);
  const actTotalCost = Math.round(actScanCost + actJoinCost);
  const slowdownRatio = Math.max(1, Math.round(actLatencyMs / estLatencyMs));

  let severity: 'ok' | 'warn' | 'danger' = 'ok';
  let headline = '';
  let diagnosis = '';

  if (correlation === 'independent') {
    severity = 'ok';
    headline = hasStatusIndex
      ? 'Accurate Estimate (1×) — Selective Index + Cheap Nested Loop'
      : 'Accurate Estimate (1×) — Seq Scan + Cheap Nested Loop';
    diagnosis = hasStatusIndex
      ? 'True selectivity matches independence (0.01 × 0.01 = 0.0001 ⇒ 1,000 rows). Probing customers_pkey 1,000 times finishes in 52 ms.'
      : 'Without an index on orders(status), Postgres scans orders sequentially (185 ms), then runs just 1,000 fast PK probes into customers.';
  } else if (!hasExtendedStats) {
    severity = 'danger';
    headline = hasStatusIndex
      ? `CATASTROPHIC 100× MISESTIMATE — ${slowdownRatio}× Runtime Explosion!`
      : `100× MISESTIMATE — Nested Loop Thrashing (${slowdownRatio}× Slower!)`;
    diagnosis = hasStatusIndex
      ? 'Optimizer assumes independence (est=1,000) and picks Index Nested Loop. At runtime, 100,000 rows force 100k B+Tree probes into customers_pkey (1,480 ms vs. 64 ms Hash Join!).'
      : 'Even with Seq Scan on orders, believing only 1,000 rows match tricks the planner into Index Nested Loop (100,000 PK probes into customers = 1,610 ms vs. 195 ms Hash Join).';
  } else {
    severity = 'ok';
    headline = 'Fixed by CREATE STATISTICS — Planner Switches to Hash Join!';
    diagnosis = hasStatusIndex
      ? 'Multivariate MCV/dependency stats reveal 100,000 surviving rows (smaller than 200k customers). Planner abandons Nested Loop, builds a Hash Table on 100k orders, and probes with customers in 64 ms (23× faster!).'
      : 'Multivariate stats reveal 100,000 surviving rows. Planner switches to Hash Join (building on 100k filtered orders, probing 200k customers) — cutting runtime from 1,610 ms to 195 ms!';
  }

  const formulaText =
    correlation === 'correlated' && hasExtendedStats
      ? 'P(status=OPEN ∧ region=US) = 0.01 (pg_statistic_ext MCV) ⇒ Est = 100,000'
      : correlation === 'independent' && hasExtendedStats
      ? 'P(status=OPEN ∧ region=US) = 0.0001 (verified by MCV/Dep) ⇒ Est = 1,000'
      : 'P(status=OPEN) × P(region=US) = 0.01 × 0.01 = 0.0001 (indep.) ⇒ Est = 1,000';

  const rootTone: PlanNodeSpec['tone'] =
    severity === 'danger' ? 'danger' : joinOp === 'Hash Join' ? 'teal' : 'ok';
  const leftTone: PlanNodeSpec['tone'] =
    severity === 'danger' && hasStatusIndex
      ? 'danger'
      : ordersScanOp === 'Seq Scan'
      ? 'accent'
      : 'ok';
  const rightTone: PlanNodeSpec['tone'] =
    severity === 'danger' ? 'danger' : customersScanOp === 'Seq Scan' ? 'teal' : 'accent';

  return {
    estOrdersRows,
    actOrdersRows,
    misestimateFactor,
    joinOp,
    ordersScanOp,
    ordersScanDetail,
    customersScanOp,
    customersScanDetail,
    estScanCost: Math.round(estScanCost),
    estJoinCost: Math.round(estJoinCost),
    estTotalCost,
    actScanCost: Math.round(actScanCost),
    actJoinCost: Math.round(actJoinCost),
    actTotalCost,
    estLatencyMs,
    actLatencyMs,
    slowdownRatio,
    severity,
    headline,
    diagnosis,
    formulaText,
    nodes: {
      root: {
        id: 'root',
        op: joinOp,
        detail:
          joinOp === 'Hash Join'
            ? 'Hash Cond: o.cust_id = c.id'
            : `loops=${actOrdersRows.toLocaleString()} inner probes`,
        estRows: estOrdersRows,
        actRows: actOrdersRows,
        tone: rootTone,
      },
      left: {
        id: 'left',
        op: ordersScanOp,
        detail: ordersScanDetail,
        estRows: estOrdersRows,
        actRows: actOrdersRows,
        tone: leftTone,
      },
      right: {
        id: 'right',
        op: customersScanOp,
        detail: customersScanDetail,
        estRows: joinOp === 'Hash Join' ? CUSTOMERS_ROWS : 1,
        actRows: joinOp === 'Hash Join' ? CUSTOMERS_ROWS : 1,
        tone: rightTone,
      },
    },
  };
}

function toneColors(tone: PlanNodeSpec['tone']): {
  fill: string;
  stroke: string;
  text: string;
} {
  switch (tone) {
    case 'ok':
      return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
    case 'warn':
      return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    case 'danger':
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    case 'teal':
      return { fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal)' };
    default:
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
  }
}

export function QueryOptimizerLab() {
  const { reducedMotion } = useSlidePlayback();
  const [hasStatusIndex, setHasStatusIndex] = useState(true);
  const [correlation, setCorrelation] = useState<CorrelationMode>('correlated');
  const [hasExtendedStats, setHasExtendedStats] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const sim = useMemo(
    () => simulatePlan(hasStatusIndex, correlation, hasExtendedStats),
    [hasStatusIndex, correlation, hasExtendedStats]
  );

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;

      const nodes = containerRef.current.querySelectorAll('.opt-plan-node');
      gsap.fromTo(
        nodes,
        { scale: 0.96, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 0.26, stagger: 0.05, ease: 'power2.out' }
      );

      if (sim.severity === 'danger') {
        const banner = containerRef.current.querySelector('.opt-status-banner');
        if (banner) {
          gsap.fromTo(
            banner,
            { x: -6 },
            { x: 0, duration: 0.34, ease: 'elastic.out(1.2, 0.35)' }
          );
        }
      }
    },
    { scope: containerRef, dependencies: [hasStatusIndex, correlation, hasExtendedStats, reducedMotion] }
  );

  const applyPreset = (preset: 'healthy' | 'catastrophe' | 'fixed') => {
    if (preset === 'healthy') {
      setHasStatusIndex(true);
      setCorrelation('independent');
      setHasExtendedStats(false);
    } else if (preset === 'catastrophe') {
      setHasStatusIndex(true);
      setCorrelation('correlated');
      setHasExtendedStats(false);
    } else {
      setHasStatusIndex(true);
      setCorrelation('correlated');
      setHasExtendedStats(true);
    }
  };

  const rootC = toneColors(sim.nodes.root.tone);
  const leftC = toneColors(sim.nodes.left.tone);
  const rightC = toneColors(sim.nodes.right.tone);

  const maxLatencyScale = 1_650;
  const estLatPct = Math.max(3, Math.min(100, (sim.estLatencyMs / maxLatencyScale) * 100));
  const actLatPct = Math.max(3, Math.min(100, (sim.actLatencyMs / maxLatencyScale) * 100));

  return (
    <CustomLab
      title="Query Planner & Cardinality Misestimate Simulator"
      badge="Interactive Cost Model"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${
              correlation === 'independent' && hasStatusIndex ? 'active' : ''
            }`}
            onClick={() => applyPreset('healthy')}
          >
            1. Independent
          </button>
          <button
            type="button"
            className={`step-btn ${
              correlation === 'correlated' && !hasExtendedStats && hasStatusIndex
                ? 'danger-active'
                : ''
            }`}
            onClick={() => applyPreset('catastrophe')}
          >
            2. 100× Blowup
          </button>
          <button
            type="button"
            className={`step-btn ${
              correlation === 'correlated' && hasExtendedStats ? 'active' : ''
            }`}
            onClick={() => applyPreset('fixed')}
          >
            <Sparkles size={13} /> 3. Fix w/ Stats
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => applyPreset('catastrophe')}
            title="Reset simulator"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Target SQL + Schema Strip */}
        <div
          className="mono"
          style={{
            padding: '0.48rem 0.75rem',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-code)',
            border: '1px solid var(--border)',
            fontSize: '0.76rem',
            color: 'var(--text)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
          <span>
            <strong style={{ color: 'var(--accent)' }}>SELECT</strong> *{' '}
            <strong style={{ color: 'var(--accent)' }}>FROM</strong> orders o{' '}
            <strong style={{ color: 'var(--accent)' }}>JOIN</strong> customers c{' '}
            <strong style={{ color: 'var(--accent)' }}>ON</strong> o.cust_id = c.id{' '}
            <strong style={{ color: 'var(--accent)' }}>WHERE</strong> o.status = &apos;OPEN&apos;{' '}
            <strong style={{ color: 'var(--accent)' }}>AND</strong> o.region = &apos;US&apos;;
          </span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.71rem' }}>
            |orders|=10,000,000 (125k pg) · |customers|=200,000 (PK idx)
          </span>
        </div>

        {/* 3 Interactive Toggles */}
        <div className="lab-grid-3">
          <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
            <div className="panel-box-title" style={{ marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Database size={12} /> Index on orders(status)
            </div>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button
                type="button"
                className={`step-btn ${hasStatusIndex ? 'active' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => setHasStatusIndex(true)}
              >
                ON (B+Tree)
              </button>
              <button
                type="button"
                className={`step-btn ${!hasStatusIndex ? 'active' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => setHasStatusIndex(false)}
              >
                OFF (Heap)
              </button>
            </div>
          </div>

          <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
            <div className="panel-box-title" style={{ marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <GitFork size={12} /> Column Correlation
            </div>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button
                type="button"
                className={`step-btn ${correlation === 'independent' ? 'active' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => setCorrelation('independent')}
              >
                Independent
              </button>
              <button
                type="button"
                className={`step-btn ${correlation === 'correlated' ? 'danger-active' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => setCorrelation('correlated')}
              >
                Correlated Skew!
              </button>
            </div>
          </div>

          <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
            <div className="panel-box-title" style={{ marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <BarChart3 size={12} /> CREATE STATISTICS
            </div>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button
                type="button"
                className={`step-btn ${!hasExtendedStats ? 'active' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => setHasExtendedStats(false)}
              >
                OFF (1-Col)
              </button>
              <button
                type="button"
                className={`step-btn ${hasExtendedStats ? 'active' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => setHasExtendedStats(true)}
              >
                ON (MCV/Dep)
              </button>
            </div>
          </div>
        </div>

        {/* Main 2-column stage: Left = Physical Plan Tree SVG, Right = Cardinality, Cost & Latency */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.3fr) minmax(260px, 1fr)',
            gap: '0.75rem',
            alignItems: 'stretch',
          }}
        >
          {/* Physical Plan Tree SVG */}
          <div className="panel-box" style={{ padding: '0.65rem 0.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
              <span className="panel-box-title" style={{ margin: 0 }}>
                Chosen Physical Plan Tree
              </span>
              <span className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                {sim.formulaText}
              </span>
            </div>

            <svg
              viewBox="0 0 540 218"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label={`Physical query plan using ${sim.joinOp} over ${sim.ordersScanOp} on orders and ${sim.customersScanOp} on customers`}
            >
              {/* Connecting edges */}
              <line
                x1="210"
                y1="72"
                x2="132"
                y2="130"
                stroke={sim.severity === 'danger' ? 'var(--danger)' : 'var(--border-strong)'}
                strokeWidth={sim.severity === 'danger' ? '2.4' : '1.8'}
              />
              <line
                x1="330"
                y1="72"
                x2="408"
                y2="130"
                stroke={sim.severity === 'danger' ? 'var(--danger)' : 'var(--border-strong)'}
                strokeWidth={sim.severity === 'danger' ? '2.4' : '1.8'}
              />

              {/* Edge flow annotation */}
              <rect
                x="42"
                y="88"
                width="176"
                height="24"
                rx="12"
                fill={sim.severity === 'danger' ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
                stroke={sim.severity === 'danger' ? 'var(--danger)' : 'var(--border-strong)'}
              />
              <text
                x="130"
                y="104"
                textAnchor="middle"
                fontSize="8.6"
                fontWeight="700"
                fill={sim.severity === 'danger' ? 'var(--danger)' : 'var(--text)'}
                className="mono"
              >
                Est {sim.estOrdersRows.toLocaleString()} → Act {sim.actOrdersRows.toLocaleString()}
              </text>

              <rect
                x="332"
                y="88"
                width="164"
                height="24"
                rx="12"
                fill="var(--bg-subtle)"
                stroke="var(--border-strong)"
              />
              <text
                x="414"
                y="104"
                textAnchor="middle"
                fontSize="8.6"
                fontWeight="650"
                fill="var(--text-secondary)"
                className="mono"
              >
                {sim.joinOp === 'Hash Join'
                  ? 'Probe w/ customers'
                  : `Probe ×${sim.actOrdersRows.toLocaleString()}`}
              </text>

              {/* Root Join Node */}
              <g className="opt-plan-node">
                <rect
                  x="130"
                  y="10"
                  width="280"
                  height="62"
                  rx="8"
                  fill={rootC.fill}
                  stroke={rootC.stroke}
                  strokeWidth="1.8"
                />
                <text
                  x="270"
                  y="31"
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="750"
                  fill={rootC.text}
                >
                  {sim.nodes.root.op}
                </text>
                <text
                  x="270"
                  y="47"
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="var(--text-secondary)"
                  className="mono"
                >
                  {sim.nodes.root.detail}
                </text>
                <text
                  x="270"
                  y="62"
                  textAnchor="middle"
                  fontSize="9.2"
                  fontWeight="650"
                  fill="var(--text)"
                  className="mono"
                >
                  est_cost={sim.estTotalCost.toLocaleString()} · act_cost={sim.actTotalCost.toLocaleString()}
                </text>
              </g>

              {/* Left Child: Orders Scan */}
              <g className="opt-plan-node">
                <rect
                  x="12"
                  y="130"
                  width="244"
                  height="78"
                  rx="8"
                  fill={leftC.fill}
                  stroke={leftC.stroke}
                  strokeWidth="1.6"
                />
                <text
                  x="134"
                  y="151"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="750"
                  fill={leftC.text}
                >
                  {sim.nodes.left.op} on orders
                </text>
                <text
                  x="134"
                  y="168"
                  textAnchor="middle"
                  fontSize="8.1"
                  fill="var(--text-secondary)"
                  className="mono"
                >
                  {sim.nodes.left.detail}
                </text>
                <text
                  x="134"
                  y="186"
                  textAnchor="middle"
                  fontSize="9.1"
                  fontWeight="700"
                  fill={sim.misestimateFactor > 1 ? 'var(--danger)' : 'var(--ok)'}
                  className="mono"
                >
                  rows: est={sim.estOrdersRows.toLocaleString()} vs act={sim.actOrdersRows.toLocaleString()}
                </text>
                <text
                  x="134"
                  y="200"
                  textAnchor="middle"
                  fontSize="8.4"
                  fill="var(--text-muted)"
                >
                  {sim.ordersScanOp === 'Seq Scan'
                    ? 'Sequential 125k page stream'
                    : 'B+Tree scan on 1% status=OPEN rows'}
                </text>
              </g>

              {/* Right Child: Customers Scan */}
              <g className="opt-plan-node">
                <rect
                  x="284"
                  y="130"
                  width="244"
                  height="78"
                  rx="8"
                  fill={rightC.fill}
                  stroke={rightC.stroke}
                  strokeWidth="1.6"
                />
                <text
                  x="406"
                  y="151"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="750"
                  fill={rightC.text}
                >
                  {sim.joinOp === 'Hash Join' ? 'Seq Scan' : 'Index Scan'} on customers
                </text>
                <text
                  x="406"
                  y="168"
                  textAnchor="middle"
                  fontSize="8.9"
                  fill="var(--text-secondary)"
                  className="mono"
                >
                  {sim.nodes.right.detail}
                </text>
                <text
                  x="406"
                  y="186"
                  textAnchor="middle"
                  fontSize="8.3"
                  fill="var(--text)"
                  className="mono"
                >
                  {sim.joinOp === 'Hash Join'
                    ? 'loops=1 · 2,500 sequential pages'
                    : `loops=${sim.actOrdersRows.toLocaleString()} · 3–4 B+Tree pages/loop`}
                </text>
                <text
                  x="406"
                  y="200"
                  textAnchor="middle"
                  fontSize="8.4"
                  fill="var(--text-muted)"
                >
                  {sim.joinOp === 'Hash Join'
                    ? 'O(1) probes into 100k-order hash table'
                    : 'Cheap for 1k loops; lethal at 100k!'}
                </text>
              </g>
            </svg>
          </div>

          {/* Right Panel: Compact Telemetry, Cost Breakdown & Latency Comparison */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: 0 }}>
            {/* Combined Cardinality & Cost Breakdown Box */}
            <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
              <div className="panel-box-title" style={{ marginBottom: '0.28rem' }}>
                Cardinality &amp; Cost (Optimizer vs. Runtime)
              </div>
              <div className="kv-list" style={{ fontSize: '0.77rem' }}>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Orders Rows (est / act)</span>
                  <span className="mono" style={{ fontWeight: 700 }}>
                    {sim.estOrdersRows.toLocaleString()} /{' '}
                    <span style={{ color: sim.misestimateFactor > 1 ? 'var(--danger)' : 'var(--ok)' }}>
                      {sim.actOrdersRows.toLocaleString()}
                    </span>
                  </span>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>q-error (max(est/act, act/est))</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: sim.misestimateFactor > 1 ? 'var(--danger)' : 'var(--ok)',
                    }}
                  >
                    {sim.misestimateFactor.toLocaleString()}×{' '}
                    {sim.misestimateFactor > 1 ? 'UNDERESTIMATE' : '(exact)'}
                  </span>
                </div>
                <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.22rem', marginTop: '0.1rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Scan Cost (est / act)</span>
                  <span className="mono">
                    {sim.estScanCost.toLocaleString()} /{' '}
                    <strong style={{ color: sim.actScanCost > sim.estScanCost * 2 ? 'var(--danger)' : 'var(--text)' }}>
                      {sim.actScanCost.toLocaleString()}
                    </strong>
                  </span>
                </div>
                <div className="kv-row">
                  <span style={{ color: 'var(--text-muted)' }}>Join Cost (est / act)</span>
                  <span className="mono">
                    {sim.estJoinCost.toLocaleString()} /{' '}
                    <strong style={{ color: sim.actJoinCost > sim.estJoinCost * 2 ? 'var(--danger)' : 'var(--text)' }}>
                      {sim.actJoinCost.toLocaleString()}
                    </strong>
                  </span>
                </div>
                <div className="kv-row" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.2rem' }}>
                  <span style={{ fontWeight: 650 }}>Total Cost (est / act)</span>
                  <span className="mono" style={{ fontWeight: 700 }}>
                    {sim.estTotalCost.toLocaleString()} /{' '}
                    <span style={{ color: sim.severity === 'danger' ? 'var(--danger)' : 'var(--ok)' }}>
                      {sim.actTotalCost.toLocaleString()}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Simulated Execution Latency Bars */}
            <div className="panel-box" style={{ padding: '0.52rem 0.72rem', flex: 1 }}>
              <div className="panel-box-title" style={{ marginBottom: '0.32rem' }}>
                Simulated Execution Latency
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.38rem' }}>
                <div>
                  <div className="kv-row" style={{ fontSize: '0.75rem', marginBottom: '0.14rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Planner Expected</span>
                    <span className="mono" style={{ fontWeight: 700 }}>
                      {sim.estLatencyMs} ms
                    </span>
                  </div>
                  <div className="metric-track" style={{ height: 12 }}>
                    <div
                      className="metric-fill"
                      style={{ width: `${estLatPct}%`, background: 'var(--accent)' }}
                    />
                  </div>
                </div>
                <div>
                  <div className="kv-row" style={{ fontSize: '0.75rem', marginBottom: '0.14rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Actual Runtime</span>
                    <span
                      className="mono"
                      style={{
                        fontWeight: 700,
                        color: sim.severity === 'danger' ? 'var(--danger)' : 'var(--ok)',
                      }}
                    >
                      {sim.actLatencyMs.toLocaleString()} ms
                      {sim.slowdownRatio > 1 ? ` (${sim.slowdownRatio}× blowup!)` : ''}
                    </span>
                  </div>
                  <div className="metric-track" style={{ height: 12 }}>
                    <div
                      className="metric-fill"
                      style={{
                        width: `${actLatPct}%`,
                        background: sim.severity === 'danger' ? 'var(--danger)' : 'var(--ok)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Diagnostic Status Banner */}
        <div
          className={`opt-status-banner lab-banner ${
            sim.severity === 'danger' ? 'lab-banner--danger' : 'lab-banner--ok'
          }`}
          style={{ padding: '0.5rem 0.8rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {sim.severity === 'danger' ? (
              <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.82rem', lineHeight: 1.45 }}>
              <strong>{sim.headline}:</strong> {sim.diagnosis}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
