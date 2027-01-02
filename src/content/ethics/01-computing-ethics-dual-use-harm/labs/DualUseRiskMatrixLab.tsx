import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ShieldAlert, Scale, RotateCcw, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type EthicsLens = 'consequentialist' | 'deontological' | 'rights';

interface ScenarioPreset {
  id: string;
  label: string;
  severity: number; // 1..10
  uplift: number; // 1..10 (marginal uplift over existing baseline)
  reversibility: number; // 1..10 (10 = irreversible once released)
  mitigationGap: number; // 1..10 (10 = no countermeasures ready)
  summary: string;
  dutyFlag: string;
  rightsFlag: string;
}

const PRESETS: ScenarioPreset[] = [
  {
    id: 'bio-eval',
    label: 'Frontier Bio-Design Model',
    severity: 10,
    uplift: 8,
    reversibility: 10,
    mitigationGap: 7,
    summary:
      'Open-weight release of a biological sequence model showing significant laboratory protocol uplift over search baselines.',
    dutyFlag: 'Violates "do not ship irreversible catastrophic uplift without vetted mitigations" duty.',
    rightsFlag: 'Threatens population-level right to bodily safety without informed consent.',
  },
  {
    id: 'cyber-patch',
    label: 'Auto-Exploit & Patch Agent',
    severity: 7,
    uplift: 6,
    reversibility: 5,
    mitigationGap: 4,
    summary:
      'Dual-use code agent that discovers zero-day buffer overflows and generates both PoC exploits and remediation patches.',
    dutyFlag: 'Requires 90-day Coordinated Vulnerability Disclosure (CVD) before PoC release.',
    rightsFlag: 'Impacts user data security; defenders need patch lead time before exploit exposure.',
  },
  {
    id: 'telemetry-sdk',
    label: 'Silent Location Telemetry SDK',
    severity: 5,
    uplift: 7,
    reversibility: 8,
    mitigationGap: 6,
    summary:
      'Mobile analytics SDK bundled in weather/flashlight apps that resells fine-grained GPS traces to data brokers.',
    dutyFlag: 'Fails informed-consent and non-deception duties (hidden third-party monetization).',
    rightsFlag: 'Directly infringes spatial privacy, freedom from tracking, and sensitive-location safety.',
  },
  {
    id: 'dark-cancel',
    label: 'Asymmetric Subscription Funnel',
    severity: 4,
    uplift: 5,
    reversibility: 3,
    mitigationGap: 2,
    summary:
      'One-click signup paired with a 7-screen confirmshaming maze and phone-only cancellation during business hours.',
    dutyFlag: 'Fails autonomy and click-to-cancel symmetry rules (treats users as revenue targets).',
    rightsFlag: 'Erodes consumer agency and disproportionately traps low-time or assistive-tech users.',
  },
];

const LENS_COPY: Record<EthicsLens, { title: string; focus: string }> = {
  consequentialist: {
    title: 'Consequentialist Lens (Expected Harm vs. Benefit)',
    focus: 'Weights Severity × Marginal Uplift × Reversibility against net defender/user benefit.',
  },
  deontological: {
    title: 'Deontological Lens (Duties & Red Lines)',
    focus: 'Checks non-negotiable engineering duties: informed consent, non-deception, and CVD lead time.',
  },
  rights: {
    title: 'Rights-Based Lens (Non-Waivable Protections)',
    focus: 'Prioritizes bodily safety, privacy, accessibility, and agency regardless of aggregate profit.',
  },
};

export function DualUseRiskMatrixLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<string>('bio-eval');
  const [lens, setLens] = useState<EthicsLens>('consequentialist');
  const [severity, setSeverity] = useState<number>(10);
  const [uplift, setUplift] = useState<number>(8);
  const [reversibility, setReversibility] = useState<number>(10);
  const [mitigationGap, setMitigationGap] = useState<number>(7);

  const markerRef = useRef<SVGCircleElement>(null);

  const applyPreset = (preset: ScenarioPreset) => {
    setPresetId(preset.id);
    setSeverity(preset.severity);
    setUplift(preset.uplift);
    setReversibility(preset.reversibility);
    setMitigationGap(preset.mitigationGap);
  };

  const activePreset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  // Composite dual-use risk score on 0..100 scale
  const baseRisk = Math.round(
    (severity * 0.35 + uplift * 0.3 + reversibility * 0.2 + mitigationGap * 0.15) * 10
  );
  // Lens adjustments highlight how different frameworks flag high-duty or high-rights cases
  const effectiveScore =
    lens === 'consequentialist'
      ? baseRisk
      : lens === 'deontological'
      ? Math.min(100, Math.round(baseRisk * 0.85 + Math.max(reversibility, mitigationGap) * 1.8))
      : Math.min(100, Math.round(baseRisk * 0.85 + Math.max(severity, uplift) * 1.8));

  let tier: string;
  let tierTone: 'ok' | 'warn' | 'danger';
  let releaseAction: string;

  if (effectiveScore >= 75 || (severity >= 9 && uplift >= 7 && reversibility >= 8)) {
    tier = 'TIER 4 — STOP-SHIP / PAUSE DEPLOYMENT';
    tierTone = 'danger';
    releaseAction =
      'Block weight/artifact release. Require independent red-team eval, technical guardrails, and executive safety sign-off.';
  } else if (effectiveScore >= 52) {
    tier = 'TIER 3 — STAGED / GATED API ONLY';
    tierTone = 'warn';
    releaseAction =
      'Do not release raw weights or unauthenticated endpoints. Deploy behind monitored API with rate limits, KYC, and audit logs.';
  } else if (effectiveScore >= 32) {
    tier = 'TIER 2 — MITIGATE & CVD DISCLOSURE';
    tierTone = 'warn';
    releaseAction =
      'Ship only after fixing symmetric consent/accessibility paths or completing 90-day Coordinated Vulnerability Disclosure.';
  } else {
    tier = 'TIER 1 — STANDARD RELEASE WITH MONITORING';
    tierTone = 'ok';
    releaseAction =
      'Proceed with standard telemetry review, accessible UI checks, and post-launch harm regression monitors.';
  }

  // Plot coordinates in SVG (x = Marginal Uplift 1..10, y = Severity 1..10)
  const plotLeft = 56;
  const plotWidth = 264;
  const plotTop = 22;
  const plotHeight = 168;
  const cx = plotLeft + ((uplift - 1) / 9) * plotWidth;
  const cy = plotTop + plotHeight - ((severity - 1) / 9) * plotHeight;

  useEffect(() => {
    if (!markerRef.current) return;
    if (reducedMotion) {
      gsap.set(markerRef.current, { attr: { cx, cy } });
      return;
    }
    gsap.to(markerRef.current, {
      attr: { cx, cy },
      duration: 0.28,
      ease: 'power2.out',
    });
  }, [cx, cy, reducedMotion]);

  return (
    <CustomLab
      title="Dual-Use Risk Matrix & Release-Gate Simulator"
      badge="Interactive Triage"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            applyPreset(PRESETS[0]);
            setLens('consequentialist');
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      {/* Scenario Presets */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.76rem', fontWeight: 650, color: 'var(--text-muted)' }}>
          Scenario:
        </span>
        {PRESETS.map((p) => (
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

      {/* Framework Lens Selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.76rem', fontWeight: 650, color: 'var(--text-muted)' }}>
          Ethical Lens:
        </span>
        {(['consequentialist', 'deontological', 'rights'] as EthicsLens[]).map((item) => (
          <button
            key={item}
            type="button"
            className={`step-btn ${lens === item ? 'active' : ''}`}
            onClick={() => setLens(item)}
          >
            <Scale size={12} />
            {item === 'consequentialist'
              ? 'Consequentialist'
              : item === 'deontological'
              ? 'Deontological'
              : 'Rights-Based'}
          </button>
        ))}
      </div>

      {/* Gate Verdict Banner */}
      <div className={`lab-banner lab-banner--${tierTone}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <ShieldAlert
            size={16}
            style={{
              color:
                tierTone === 'danger'
                  ? 'var(--danger)'
                  : tierTone === 'warn'
                  ? 'var(--warn)'
                  : 'var(--ok)',
              flexShrink: 0,
            }}
          />
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>{tier}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{releaseAction}</div>
          </div>
        </div>
        <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
          Score: {effectiveScore}/100
        </span>
      </div>

      <div className="lab-grid-2">
        {/* Left: SVG 2D Matrix */}
        <div className="panel-box">
          <div className="panel-box-title">Severity vs. Marginal Uplift Matrix</div>
          <svg
            viewBox="0 0 340 218"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Dual-use risk matrix plotting harm severity against marginal capability uplift"
          >
            {/* Quadrant Zones */}
            <rect x={plotLeft} y={plotTop} width={132} height={84} fill="var(--warn-soft)" stroke="var(--border)" />
            <rect x={plotLeft + 132} y={plotTop} width={132} height={84} fill="var(--danger-soft)" stroke="var(--border)" />
            <rect x={plotLeft} y={plotTop + 84} width={132} height={84} fill="var(--ok-soft)" stroke="var(--border)" />
            <rect x={plotLeft + 132} y={plotTop + 84} width={132} height={84} fill="var(--warn-soft)" stroke="var(--border)" />

            <text x={plotLeft + 66} y={plotTop + 18} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
              High Sev / Low Uplift
            </text>
            <text x={plotLeft + 198} y={plotTop + 18} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
              Critical Stop-Ship Zone
            </text>
            <text x={plotLeft + 66} y={plotTop + 158} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
              Low Risk / Monitor
            </text>
            <text x={plotLeft + 198} y={plotTop + 158} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
              Mitigate / CVD Gate
            </text>

            {/* Axes */}
            <line x1={plotLeft} y1={plotTop} x2={plotLeft} y2={plotTop + plotHeight} stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1={plotLeft} y1={plotTop + plotHeight} x2={plotLeft + plotWidth} y2={plotTop + plotHeight} stroke="var(--border-strong)" strokeWidth="1.5" />

            <text x={plotLeft + plotWidth / 2} y={208} textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text-muted)">
              Marginal Uplift Over Baseline ({uplift}/10) →
            </text>
            <text
              x={16}
              y={plotTop + plotHeight / 2}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="650"
              fill="var(--text-muted)"
              transform={`rotate(-90 16 ${plotTop + plotHeight / 2})`}
            >
              Harm Severity ({severity}/10) →
            </text>

            {/* Animated Risk Point */}
            <circle
              ref={markerRef}
              cx={cx}
              cy={cy}
              r={8 + (reversibility / 10) * 5}
              fill={
                tierTone === 'danger'
                  ? 'var(--danger)'
                  : tierTone === 'warn'
                  ? 'var(--warn)'
                  : 'var(--ok)'
              }
              fillOpacity={0.85}
              stroke="var(--bg-elevated)"
              strokeWidth="2.5"
            />
          </svg>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
            Dot radius scales with <strong>Irreversibility ({reversibility}/10)</strong> — open-weight
            or public-key releases cannot be recalled after launch.
          </div>
        </div>

        {/* Right: Sliders + Lens Analysis */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            Risk Dimensions &amp; Lens Assessment
          </div>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Harm Severity</span>
              <strong className="mono">{severity}/10</strong>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={severity}
              onChange={(e) => setSeverity(Number(e.target.value))}
            />
          </label>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Marginal Uplift vs. Internet Baseline</span>
              <strong className="mono">{uplift}/10</strong>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={uplift}
              onChange={(e) => setUplift(Number(e.target.value))}
            />
          </label>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Irreversibility (10 = Unrecallable Weights/Data)</span>
              <strong className="mono">{reversibility}/10</strong>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={reversibility}
              onChange={(e) => setReversibility(Number(e.target.value))}
            />
          </label>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Countermeasure Gap (10 = No Defense Ready)</span>
              <strong className="mono">{mitigationGap}/10</strong>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={mitigationGap}
              onChange={(e) => setMitigationGap(Number(e.target.value))}
            />
          </label>

          <div
            style={{
              borderTop: '1px solid var(--border)',
              paddingTop: '0.55rem',
              fontSize: '0.79rem',
              color: 'var(--text-secondary)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.3rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700, color: 'var(--accent)' }}>
              <Sparkles size={13} />
              <span>{LENS_COPY[lens].title}</span>
            </div>
            <div>{LENS_COPY[lens].focus}</div>
            <div style={{ color: 'var(--text-muted)' }}>
              <strong>Scenario note:</strong> {activePreset.summary}
            </div>
            {lens === 'deontological' && (
              <div style={{ color: 'var(--warn)' }}>
                <strong>Duty Check:</strong> {activePreset.dutyFlag}
              </div>
            )}
            {lens === 'rights' && (
              <div style={{ color: 'var(--purple)' }}>
                <strong>Rights Check:</strong> {activePreset.rightsFlag}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
