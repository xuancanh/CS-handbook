import { useMemo, useState } from 'react';
import { RotateCcw, Eye, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

const PRESETS = [
  { label: 'Low-Contrast Gray (Fail)', fg: '#9ca3af', bg: '#ffffff', targetPx: 20, focusPx: 0 },
  { label: 'WCAG AA Body (Pass)', fg: '#1e40af', bg: '#f8fafc', targetPx: 32, focusPx: 2 },
  { label: 'High-Contrast AAA Dark', fg: '#f4f4f5', bg: '#09090b', targetPx: 44, focusPx: 3 },
];

export function PourWcagContrastFocusLab() {
  const { reducedMotion } = useSlidePlayback();
  const [fg, setFg] = useState<string>('#9ca3af');
  const [bg, setBg] = useState<string>('#ffffff');
  const [fontSizePx, setFontSizePx] = useState<number>(16);
  const [targetPx, setTargetPx] = useState<number>(20);
  const [focusPx, setFocusPx] = useState<number>(0);
  const [colorOnlyStatus, setColorOnlyStatus] = useState<boolean>(true);
  const [respectMotion, setRespectMotion] = useState<boolean>(false);

  const metrics = useMemo(() => {
    const lFg = relativeLuminance(fg);
    const lBg = relativeLuminance(bg);
    const ratio = contrastRatio(fg, bg);
    const isLarge = fontSizePx >= 24;
    const passAA = isLarge ? ratio >= 3.0 : ratio >= 4.5;
    const passAAA = isLarge ? ratio >= 4.5 : ratio >= 7.0;
    const passTarget22 = targetPx >= 24; // WCAG 2.2 SC 2.5.8 AA minimum
    const passTarget44 = targetPx >= 44; // WCAG 2.2 SC 2.5.5 AAA enhanced
    const passFocus22 = focusPx >= 2; // WCAG 2.2 SC 2.4.13 visible outline
    const passColor = !colorOnlyStatus; // SC 1.4.1 Use of Color
    return { lFg, lBg, ratio, isLarge, passAA, passAAA, passTarget22, passTarget44, passFocus22, passColor };
  }, [fg, bg, fontSizePx, targetPx, focusPx, colorOnlyStatus]);

  const applyAllPassing = () => {
    setFg('#1d4ed8');
    setBg('#ffffff');
    setTargetPx(44);
    setFocusPx(3);
    setColorOnlyStatus(false);
    setRespectMotion(true);
  };

  const reset = () => {
    setFg('#9ca3af');
    setBg('#ffffff');
    setFontSizePx(16);
    setTargetPx(20);
    setFocusPx(0);
    setColorOnlyStatus(true);
    setRespectMotion(false);
  };

  const badge = (ok: boolean, text: string) => (
    <span
      className="mono"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        fontSize: '0.72rem',
        fontWeight: 700,
        padding: '0.15rem 0.45rem',
        borderRadius: 'var(--radius-full)',
        color: ok ? 'var(--ok)' : 'var(--danger)',
        background: ok ? 'var(--ok-soft)' : 'var(--danger-soft)',
        border: `1px solid ${ok ? 'var(--ok-border)' : 'var(--danger-border)'}`,
      }}
    >
      {ok ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
      {text}
    </span>
  );

  const transition = reducedMotion ? 'none' : 'all 180ms ease';

  return (
    <CustomLab
      title="POUR & WCAG 2.2 Contrast, Target Size & Focus Auditor"
      badge="Interactive Lab"
      actions={
        <>
          <button type="button" className="step-btn" onClick={applyAllPassing}>
            <Sparkles size={13} /> Fix All to AA/AAA
          </button>
          <button type="button" className="step-btn" onClick={reset}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div className="step-pills">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="step-btn"
            onClick={() => {
              setFg(p.fg);
              setBg(p.bg);
              setTargetPx(p.targetPx);
              setFocusPx(p.focusPx);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Controls (SC 1.4.3, 2.5.8, 2.4.13, 1.4.1, 2.3.3)
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem', marginBottom: '0.6rem' }}>
            <label style={{ fontSize: '0.78rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.35rem 0.5rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-xs)' }}>
              <span>Text FG</span>
              <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} />
            </label>
            <label style={{ fontSize: '0.78rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.35rem 0.5rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-xs)' }}>
              <span>Surface BG</span>
              <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} />
            </label>
          </div>

          <label style={{ display: 'block', fontSize: '0.79rem', marginBottom: '0.45rem' }}>
            Font Size: <strong className="mono">{fontSizePx} px</strong> ({metrics.isLarge ? 'Large ≥24 px' : 'Normal text'})
            <input type="range" min={12} max={32} value={fontSizePx} onChange={(e) => setFontSizePx(Number(e.target.value))} style={{ width: '100%' }} />
          </label>

          <label style={{ display: 'block', fontSize: '0.79rem', marginBottom: '0.45rem' }}>
            Interactive Target Size (SC 2.5.8 / 2.5.5): <strong className="mono">{targetPx} × {targetPx} CSS px</strong>
            <input type="range" min={14} max={56} value={targetPx} onChange={(e) => setTargetPx(Number(e.target.value))} style={{ width: '100%' }} />
          </label>

          <label style={{ display: 'block', fontSize: '0.79rem', marginBottom: '0.55rem' }}>
            Keyboard Focus Ring Width (SC 2.4.13): <strong className="mono">{focusPx} px</strong>
            <input type="range" min={0} max={5} value={focusPx} onChange={(e) => setFocusPx(Number(e.target.value))} style={{ width: '100%' }} />
          </label>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.4rem' }}>
            <button
              type="button"
              className={`step-btn ${!colorOnlyStatus ? 'active' : 'danger-active'}`}
              onClick={() => setColorOnlyStatus((v) => !v)}
            >
              {colorOnlyStatus ? 'Color-only Error' : 'Icon + Text Error'}
            </button>
            <button
              type="button"
              className={`step-btn ${respectMotion ? 'active' : ''}`}
              onClick={() => setRespectMotion((v) => !v)}
            >
              Reduced Motion: {respectMotion ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Live Specimen &amp; Luminance Audit
          </div>
          <div
            style={{
              background: bg,
              color: fg,
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              padding: '0.9rem',
              transition,
            }}
          >
            <div style={{ fontSize: fontSizePx, fontWeight: 600, lineHeight: 1.35 }}>
              Submit accessibility report
            </div>
            <div style={{ fontSize: '0.76rem', marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: 5 }}>
              {colorOnlyStatus ? (
                <span style={{ color: '#dc2626', fontWeight: 600 }}>● Required field missing</span>
              ) : (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
                  <XCircle size={13} /> Error: Email is required
                </span>
              )}
            </div>
            <div style={{ marginTop: '0.7rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button
                type="button"
                style={{
                  minWidth: targetPx,
                  height: targetPx,
                  padding: '0 0.65rem',
                  borderRadius: 'var(--radius-xs)',
                  background: fg,
                  color: bg,
                  border: 'none',
                  outline: focusPx > 0 ? `${focusPx}px solid var(--accent)` : 'none',
                  outlineOffset: 2,
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition,
                }}
              >
                OK
              </button>
              <span className="mono" style={{ fontSize: '0.72rem', opacity: 0.9 }}>
                L_fg={metrics.lFg.toFixed(3)} · L_bg={metrics.lBg.toFixed(3)}
              </span>
            </div>
          </div>

          <div style={{ marginTop: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.82rem' }}>
              <Eye size={14} /> Contrast Ratio:
            </div>
            <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: metrics.passAA ? 'var(--ok)' : 'var(--danger)' }}>
              {metrics.ratio.toFixed(2)} : 1
            </div>
          </div>

          <div style={{ marginTop: '0.55rem', display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {badge(metrics.passAA, `AA Contrast (${metrics.isLarge ? '≥3:1' : '≥4.5:1'})`)}
            {badge(metrics.passAAA, `AAA (${metrics.isLarge ? '≥4.5:1' : '≥7:1'})`)}
            {badge(metrics.passTarget22, '2.5.8 Target ≥24px')}
            {badge(metrics.passTarget44, '2.5.5 Target ≥44px')}
            {badge(metrics.passFocus22, '2.4.13 Focus ≥2px')}
            {badge(metrics.passColor, '1.4.1 Non-Color Cue')}
            {badge(respectMotion, '2.3.3 Reduced Motion')}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
