import { useMemo, useState } from 'react';
import { Eye, Filter, Keyboard, RotateCcw, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'brushing' | 'a11y';
type JoinMode = 'keyed' | 'index';

interface ServicePoint {
  id: string;
  service: 'API' | 'Auth' | 'Search' | 'Billing';
  rps: number; // x-axis: 10..100
  p99Ms: number; // y-axis: 15..220
}

const DATASET: ServicePoint[] = [
  { id: 'svc-01', service: 'API', rps: 14, p99Ms: 32 },
  { id: 'svc-02', service: 'API', rps: 22, p99Ms: 44 },
  { id: 'svc-03', service: 'API', rps: 38, p99Ms: 58 },
  { id: 'svc-04', service: 'API', rps: 62, p99Ms: 88 },
  { id: 'svc-05', service: 'API', rps: 84, p99Ms: 118 },
  { id: 'svc-06', service: 'Auth', rps: 18, p99Ms: 28 },
  { id: 'svc-07', service: 'Auth', rps: 31, p99Ms: 42 },
  { id: 'svc-08', service: 'Auth', rps: 49, p99Ms: 74 },
  { id: 'svc-09', service: 'Auth', rps: 71, p99Ms: 105 },
  { id: 'svc-10', service: 'Auth', rps: 92, p99Ms: 146 },
  { id: 'svc-11', service: 'Search', rps: 26, p99Ms: 92 },
  { id: 'svc-12', service: 'Search', rps: 44, p99Ms: 128 },
  { id: 'svc-13', service: 'Search', rps: 57, p99Ms: 154 },
  { id: 'svc-14', service: 'Search', rps: 78, p99Ms: 188 },
  { id: 'svc-15', service: 'Search', rps: 95, p99Ms: 208 },
  { id: 'svc-16', service: 'Billing', rps: 12, p99Ms: 48 },
  { id: 'svc-17', service: 'Billing', rps: 35, p99Ms: 78 },
  { id: 'svc-18', service: 'Billing', rps: 53, p99Ms: 112 },
  { id: 'svc-19', service: 'Billing', rps: 68, p99Ms: 162 },
  { id: 'svc-20', service: 'Billing', rps: 89, p99Ms: 196 },
];

const SERVICES: ServicePoint['service'][] = ['API', 'Auth', 'Search', 'Billing'];

const SERVICE_COLOR: Record<ServicePoint['service'], string> = {
  API: 'var(--accent)',
  Auth: 'var(--ok)',
  Search: 'var(--warn)',
  Billing: 'var(--purple)',
};

// Relative luminance per WCAG 2.x specification
function srgbToLinear(c8: number): number {
  const s = c8 / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function contrastRatio(hex1: string, hex2: string): number {
  const [r1, g1, b1] = hexToRgb(hex1);
  const [r2, g2, b2] = hexToRgb(hex2);
  const L1 = 0.2126 * srgbToLinear(r1) + 0.7152 * srgbToLinear(g1) + 0.0722 * srgbToLinear(b1);
  const L2 = 0.2126 * srgbToLinear(r2) + 0.7152 * srgbToLinear(g2) + 0.0722 * srgbToLinear(b2);
  const hi = Math.max(L1, L2);
  const lo = Math.min(L1, L2);
  return (hi + 0.05) / (lo + 0.05);
}

interface PalettePreset {
  id: string;
  label: string;
  bg: string;
  barFill: string;
  labelColor: string;
  redundantEncoding: boolean;
  focusRing: boolean;
}

const PALETTE_PRESETS: PalettePreset[] = [
  {
    id: 'failing-pastel',
    label: 'Low-Contrast Pastel (Fails 1.4.11)',
    bg: '#ffffff',
    barFill: '#cbd5e1',
    labelColor: '#94a3b8',
    redundantEncoding: false,
    focusRing: false,
  },
  {
    id: 'wcag-aa',
    label: 'WCAG AA+ Accessible Chart',
    bg: '#ffffff',
    barFill: '#1d4ed8',
    labelColor: '#18181b',
    redundantEncoding: true,
    focusRing: true,
  },
  {
    id: 'dark-aa',
    label: 'Dark Mode High-Contrast',
    bg: '#111114',
    barFill: '#60a5fa',
    labelColor: '#f4f4f5',
    redundantEncoding: true,
    focusRing: true,
  },
];

const A11Y_SERIES = [
  { name: 'Cache Hit', value: 78, patternId: 'pat-diag' },
  { name: 'Origin Read', value: 46, patternId: 'pat-dots' },
  { name: 'Cold Miss', value: 24, patternId: 'pat-cross' },
  { name: 'Timeout', value: 11, patternId: 'pat-solid' },
];

export function LinkedBrushingVegaA11yLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('brushing');

  // Linked Brushing & Declarative Signal state
  const [rpsMin, setRpsMin] = useState(20);
  const [rpsMax, setRpsMax] = useState(75);
  const [joinMode, setJoinMode] = useState<JoinMode>('keyed');
  const [sortAsc, setSortAsc] = useState(false);

  // Accessibility Auditor state
  const [presetId, setPresetId] = useState<string>('wcag-aa');
  const [customBarHex, setCustomBarHex] = useState<string>('#1d4ed8');
  const [redundantEncoding, setRedundantEncoding] = useState<boolean>(true);
  const [focusRing, setFocusRing] = useState<boolean>(true);
  const [focusedBarIdx, setFocusedBarIdx] = useState<number>(0);

  const activePreset = useMemo(
    () => PALETTE_PRESETS.find((p) => p.id === presetId) ?? PALETTE_PRESETS[1],
    [presetId]
  );

  const applyPreset = (p: PalettePreset) => {
    setPresetId(p.id);
    setCustomBarHex(p.barFill);
    setRedundantEncoding(p.redundantEncoding);
    setFocusRing(p.focusRing);
  };

  const brushedIds = useMemo(() => {
    const lo = Math.min(rpsMin, rpsMax);
    const hi = Math.max(rpsMin, rpsMax);
    return new Set(
      DATASET.filter((d) => d.rps >= lo && d.rps <= hi).map((d) => d.id)
    );
  }, [rpsMin, rpsMax]);

  const serviceSummary = useMemo(() => {
    const rows = SERVICES.map((svc) => {
      const all = DATASET.filter((d) => d.service === svc);
      const selected = all.filter((d) => brushedIds.has(d.id));
      const avgP99 =
        selected.length > 0
          ? Math.round(selected.reduce((acc, s) => acc + s.p99Ms, 0) / selected.length)
          : 0;
      return {
        service: svc,
        totalCount: all.length,
        selectedCount: selected.length,
        avgP99,
      };
    });
    if (sortAsc) {
      return [...rows].sort((a, b) => a.selectedCount - b.selectedCount || a.avgP99 - b.avgP99);
    }
    return rows;
  }, [brushedIds, sortAsc]);

  const nonTextRatio = useMemo(
    () => contrastRatio(customBarHex, activePreset.bg),
    [customBarHex, activePreset.bg]
  );
  const textRatio = useMemo(
    () => contrastRatio(activePreset.labelColor, activePreset.bg),
    [activePreset.labelColor, activePreset.bg]
  );

  const transitionCss = reducedMotion ? 'none' : 'all 0.22s ease';

  const handleReset = () => {
    setRpsMin(20);
    setRpsMax(75);
    setJoinMode('keyed');
    setSortAsc(false);
    applyPreset(PALETTE_PRESETS[1]);
    setFocusedBarIdx(0);
  };

  const activeBar = A11Y_SERIES[focusedBarIdx] ?? A11Y_SERIES[0];

  return (
    <CustomLab
      title="Interactive Lab: Linked Brushing, Signals & WCAG Chart A11y"
      badge="Live Simulator"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'brushing' ? 'active' : ''}`}
            onClick={() => setMode('brushing')}
          >
            <Filter size={13} /> Linked Brushing &amp; D3/Vega
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'a11y' ? 'active' : ''}`}
            onClick={() => setMode('a11y')}
          >
            <Eye size={13} /> WCAG Contrast &amp; Keyboard
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {mode === 'brushing' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-banner">
            <span style={{ fontSize: '0.82rem' }}>
              Adjust the <strong>1D Brush Interval</strong> on Request Rate (RPS). Both the Scatter
              Plot and the Service Breakdown bars update from one shared reactive selection signal:{' '}
              <strong className="mono">
                {brushedIds.size} / {DATASET.length} points selected
              </strong>
              .
            </span>
          </div>

          <div className="lab-grid-2">
            {/* Left: Brush controls + Scatter Plot */}
            <div className="panel-box">
              <div className="panel-box-title">View A: Scatter Plot (Brush X = RPS)</div>
              <div className="lab-grid-2" style={{ marginBottom: '0.6rem' }}>
                <label className="slider-control">
                  <span>
                    Brush Min RPS: <strong className="mono">{Math.min(rpsMin, rpsMax)}</strong>
                  </span>
                  <input
                    type="range"
                    min={10}
                    max={95}
                    step={1}
                    value={rpsMin}
                    onChange={(e) => setRpsMin(Number(e.target.value))}
                  />
                </label>
                <label className="slider-control">
                  <span>
                    Brush Max RPS: <strong className="mono">{Math.max(rpsMin, rpsMax)}</strong>
                  </span>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    step={1}
                    value={rpsMax}
                    onChange={(e) => setRpsMax(Number(e.target.value))}
                  />
                </label>
              </div>

              <svg
                viewBox="0 0 380 205"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Scatter plot of request rate versus p99 latency with an active rectangular brush overlay"
              >
                {/* Plot frame */}
                <rect
                  x="40"
                  y="14"
                  width="320"
                  height="156"
                  rx="4"
                  fill="var(--bg-subtle)"
                  stroke="var(--border)"
                />
                {/* Active brush window */}
                {(() => {
                  const lo = Math.min(rpsMin, rpsMax);
                  const hi = Math.max(rpsMin, rpsMax);
                  const bx = 40 + ((lo - 5) / 100) * 320;
                  const bw = Math.max(4, ((hi - lo) / 100) * 320);
                  return (
                    <rect
                      x={bx}
                      y="14"
                      width={bw}
                      height="156"
                      fill="var(--accent-soft)"
                      stroke="var(--accent)"
                      strokeWidth="1.4"
                      strokeDasharray="4 2"
                      style={{ transition: transitionCss }}
                    />
                  );
                })()}
                {/* Points */}
                {DATASET.map((pt) => {
                  const cx = 40 + ((pt.rps - 5) / 100) * 320;
                  const cy = 170 - (pt.p99Ms / 230) * 156;
                  const active = brushedIds.has(pt.id);
                  return (
                    <circle
                      key={pt.id}
                      cx={cx}
                      cy={cy}
                      r={active ? 5.5 : 3.8}
                      fill={active ? SERVICE_COLOR[pt.service] : 'var(--border-strong)'}
                      opacity={active ? 0.95 : 0.45}
                      stroke={active ? 'var(--bg-elevated)' : 'none'}
                      strokeWidth="1.2"
                      style={{ transition: transitionCss }}
                    />
                  );
                })}
                {/* Axes labels */}
                <text x="200" y="192" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                  Request Rate (RPS: 5 to 105)
                </text>
                <text
                  x="15"
                  y="92"
                  textAnchor="middle"
                  fontSize="10"
                  fill="var(--text-muted)"
                  transform="rotate(-90 15 92)"
                >
                  P99 Latency (ms)
                </text>
              </svg>
            </div>

            {/* Right: Cross-filtered Histogram + Object Constancy */}
            <div className="panel-box">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.55rem',
                  flexWrap: 'wrap',
                }}
              >
                <div className="panel-box-title" style={{ margin: 0 }}>
                  View B: Cross-Filtered Service Summary
                </div>
                <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`step-btn ${sortAsc ? 'active' : ''}`}
                    onClick={() => setSortAsc((s) => !s)}
                  >
                    {sortAsc ? 'Sorted Asc' : 'Natural Order'}
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${joinMode === 'keyed' ? 'active' : 'danger-active'}`}
                    onClick={() => setJoinMode((m) => (m === 'keyed' ? 'index' : 'keyed'))}
                  >
                    Join: {joinMode === 'keyed' ? 'd => d.service' : 'index i (Bug!)'}
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {serviceSummary.map((row, idx) => {
                  const pct = (row.selectedCount / row.totalCount) * 100;
                  const keyAttr = joinMode === 'keyed' ? row.service : `slot-${idx}`;
                  return (
                    <div
                      key={keyAttr}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '74px 1fr 96px',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                        {row.service}
                      </span>
                      <div className="metric-track">
                        <div
                          className="metric-fill"
                          style={{
                            width: `${pct}%`,
                            background: SERVICE_COLOR[row.service],
                            transition: transitionCss,
                          }}
                        />
                      </div>
                      <span className="mono" style={{ fontSize: '0.75rem', textAlign: 'right' }}>
                        {row.selectedCount}/{row.totalCount} ({row.avgP99}ms)
                      </span>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: '0.8rem',
                  padding: '0.55rem 0.7rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-code)',
                  border: '1px solid var(--border)',
                  fontSize: '0.75rem',
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: '0.25rem', color: 'var(--accent)' }}>
                  <Sparkles size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  Live Reactive Signal Payload
                </div>
                <div className="mono" style={{ color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  {`brush_signal = { rps: [${Math.min(rpsMin, rpsMax)}, ${Math.max(rpsMin, rpsMax)}] }`}
                  <br />
                  {`filter_count = ${brushedIds.size} | join_key = "${joinMode === 'keyed' ? 'd => d.service' : 'array_index (breaks object constancy on sort!)'}"`}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-banner">
            <span style={{ fontSize: '0.82rem' }}>
              Test <strong>WCAG 1.4.11 Non-Text Contrast (3:1+)</strong>,{' '}
              <strong>Redundant Pattern Encoding</strong>, and{' '}
              <strong>Keyboard Roving Tabindex</strong>. Click a bar or use{' '}
              <kbd className="kbd-hint">&larr;</kbd> / <kbd className="kbd-hint">&rarr;</kbd> arrow
              keys on the chart!
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {PALETTE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`step-pill ${presetId === p.id ? 'active' : ''}`}
                onClick={() => applyPreset(p)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="lab-grid-2">
            {/* Left: Interactive Accessible SVG Chart */}
            <div className="panel-box">
              <div className="panel-box-title">Keyboard-Navigable Bar Chart</div>
              <svg
                viewBox="0 0 380 190"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  background: activePreset.bg,
                  borderRadius: '6px',
                  border: '1px solid var(--border)',
                }}
                role="region"
                aria-roledescription="interactive bar chart"
                aria-label="Request outcomes by cache status. Use left and right arrow keys to inspect bars."
              >
                <defs>
                  <pattern id="pat-diag" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="8" stroke={activePreset.bg} strokeWidth="2.2" strokeOpacity="0.45" />
                  </pattern>
                  <pattern id="pat-dots" width="7" height="7" patternUnits="userSpaceOnUse">
                    <circle cx="3.5" cy="3.5" r="1.4" fill={activePreset.bg} fillOpacity="0.55" />
                  </pattern>
                  <pattern id="pat-cross" width="8" height="8" patternUnits="userSpaceOnUse">
                    <path d="M0 0 L8 8 M8 0 L0 8" stroke={activePreset.bg} strokeWidth="1.4" strokeOpacity="0.5" />
                  </pattern>
                  <pattern id="pat-solid" width="8" height="8" patternUnits="userSpaceOnUse" />
                </defs>

                {A11Y_SERIES.map((item, idx) => {
                  const x = 36 + idx * 84;
                  const barH = (item.value / 90) * 120;
                  const y = 148 - barH;
                  const isFocused = idx === focusedBarIdx;
                  return (
                    <g
                      key={item.name}
                      tabIndex={isFocused ? 0 : -1}
                      role="graphics-symbol"
                      aria-roledescription="bar"
                      aria-label={`${item.name}: ${item.value} percent`}
                      onClick={() => setFocusedBarIdx(idx)}
                      onFocus={() => setFocusedBarIdx(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') {
                          e.preventDefault();
                          setFocusedBarIdx((idx + 1) % A11Y_SERIES.length);
                        } else if (e.key === 'ArrowLeft') {
                          e.preventDefault();
                          setFocusedBarIdx((idx - 1 + A11Y_SERIES.length) % A11Y_SERIES.length);
                        }
                      }}
                      style={{ cursor: 'pointer', outline: 'none' }}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={54}
                        height={barH}
                        rx="4"
                        fill={customBarHex}
                        style={{ transition: transitionCss }}
                      />
                      {redundantEncoding && (
                        <rect
                          x={x}
                          y={y}
                          width={54}
                          height={barH}
                          rx="4"
                          fill={`url(#${item.patternId})`}
                        />
                      )}
                      {focusRing && isFocused && (
                        <rect
                          x={x - 4}
                          y={y - 4}
                          width={62}
                          height={barH + 8}
                          rx="6"
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="2.5"
                        />
                      )}
                      <text
                        x={x + 27}
                        y={y - 6}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="700"
                        fill={activePreset.labelColor}
                      >
                        {item.value}%
                      </text>
                      <text
                        x={x + 27}
                        y={168}
                        textAnchor="middle"
                        fontSize="9.5"
                        fill={activePreset.labelColor}
                      >
                        {item.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right: Contrast & ARIA Metrics */}
            <div className="panel-box">
              <div className="panel-box-title">WCAG Audit &amp; Screen-Reader Output</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <label style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span>Bar Fill Hex:</span>
                    <input
                      type="color"
                      value={customBarHex}
                      onChange={(e) => setCustomBarHex(e.target.value)}
                    />
                    <span className="mono">{customBarHex}</span>
                  </label>
                  <button
                    type="button"
                    className={`step-btn ${redundantEncoding ? 'active' : ''}`}
                    onClick={() => setRedundantEncoding((v) => !v)}
                  >
                    Patterns: {redundantEncoding ? 'ON' : 'OFF'}
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${focusRing ? 'active' : ''}`}
                    onClick={() => setFocusRing((v) => !v)}
                  >
                    Focus Ring: {focusRing ? 'ON' : 'OFF'}
                  </button>
                </div>

                <div className="kv-list">
                  <div className="kv-row">
                    <span>Bar vs. Canvas Contrast (WCAG 1.4.11 &ge; 3.0:1)</span>
                    <strong
                      className="mono"
                      style={{ color: nonTextRatio >= 3 ? 'var(--ok)' : 'var(--danger)' }}
                    >
                      {nonTextRatio.toFixed(2)}:1 {nonTextRatio >= 3 ? 'PASS' : 'FAIL'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Label vs. Canvas Contrast (WCAG 1.4.3 &ge; 4.5:1)</span>
                    <strong
                      className="mono"
                      style={{ color: textRatio >= 4.5 ? 'var(--ok)' : 'var(--danger)' }}
                    >
                      {textRatio.toFixed(2)}:1 {textRatio >= 4.5 ? 'PASS' : 'FAIL'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Color-Blindness Safety (Non-color channel)</span>
                    <strong style={{ color: redundantEncoding ? 'var(--ok)' : 'var(--warn)' }}>
                      {redundantEncoding ? 'Pattern + Direct Label' : 'Color-Only Risk'}
                    </strong>
                  </div>
                </div>

                <div
                  style={{
                    padding: '0.55rem 0.7rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    border: '1px solid var(--border)',
                    fontSize: '0.77rem',
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: '0.2rem', color: 'var(--teal)' }}>
                    <Keyboard size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    Live Screen-Reader Announcement (ARIA)
                  </div>
                  <div className="mono" style={{ color: 'var(--text-secondary)' }}>
                    role=&quot;graphics-symbol&quot; aria-roledescription=&quot;bar&quot;
                    <br />
                    &rarr; &ldquo;{activeBar.name}: {activeBar.value} percent (item {focusedBarIdx + 1}{' '}
                    of {A11Y_SERIES.length})&rdquo;
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
