import { useMemo, useState } from 'react';
import { Palette, Eye, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type ThemeMode = 'light' | 'dark' | 'high-contrast';
type BrandKey = 'cobalt' | 'emerald' | 'violet' | 'amber';
type VisionMode = 'normal' | 'deuteranopia' | 'protanopia' | 'tritanopia';

const BRAND_PRIMITIVES: Record<BrandKey, { name: string; p500: string; p600: string; p700: string; p300: string; p50: string }> = {
  cobalt: { name: 'Cobalt', p500: '#3b82f6', p600: '#2563eb', p700: '#1d4ed8', p300: '#93c5fd', p50: '#eff6ff' },
  emerald: { name: 'Emerald', p500: '#10b981', p600: '#059669', p700: '#047857', p300: '#6ee7b7', p50: '#ecfdf5' },
  violet: { name: 'Violet', p500: '#8b5cf6', p600: '#7c3aed', p700: '#6d28d9', p300: '#c4b5fd', p50: '#f5f3ff' },
  amber: { name: 'Amber', p500: '#f59e0b', p600: '#d97706', p700: '#b45309', p300: '#fcd34d', p50: '#fffbeb' },
};

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return '#' + [clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, '0')).join('');
}

function srgbToLinear(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function wcagContrast(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/** Approximate linear-matrix simulation for color vision deficiency preview. */
function simulateVision(hex: string, mode: VisionMode): string {
  if (mode === 'normal') return hex;
  const [r, g, b] = hexToRgb(hex);
  if (mode === 'deuteranopia') {
    return rgbToHex(0.625 * r + 0.375 * g, 0.7 * r + 0.3 * g, 0.3 * g + 0.7 * b);
  }
  if (mode === 'protanopia') {
    return rgbToHex(0.567 * r + 0.433 * g, 0.558 * r + 0.442 * g, 0.242 * g + 0.758 * b);
  }
  return rgbToHex(0.95 * r + 0.05 * g, 0.433 * g + 0.567 * b, 0.475 * g + 0.525 * b);
}

/** Simplified APCA-style polarity-aware perceived lightness contrast estimate (Lc). */
function approxApcaLc(fg: string, bg: string): number {
  const yTxt = relativeLuminance(fg);
  const yBg = relativeLuminance(bg);
  if (yBg > yTxt) {
    return (Math.pow(yBg, 0.56) - Math.pow(yTxt, 0.57)) * 1.14 * 100;
  }
  return (Math.pow(yBg, 0.65) - Math.pow(yTxt, 0.62)) * 1.14 * 100;
}

export function DesignTokenHierarchyLab() {
  useSlidePlayback();

  const [theme, setTheme] = useState<ThemeMode>('light');
  const [brand, setBrand] = useState<BrandKey>('cobalt');
  const [vision, setVision] = useState<VisionMode>('normal');
  const [customFg, setCustomFg] = useState('#1d4ed8');
  const [useCustom, setUseCustom] = useState(false);

  const tokens = useMemo(() => {
    const bp = BRAND_PRIMITIVES[brand];
    const surfaceBg = theme === 'light' ? '#ffffff' : theme === 'dark' ? '#111114' : '#000000';
    const textPrimary = theme === 'light' ? '#18181b' : theme === 'dark' ? '#f4f4f5' : '#ffffff';
    const actionFill = useCustom
      ? customFg
      : theme === 'light'
        ? bp.p700
        : theme === 'dark'
          ? bp.p300
          : bp.p300;
    const actionText = theme === 'light' ? '#ffffff' : '#09090b';
    const accentLabel = theme === 'light' ? bp.p700 : bp.p300;

    return {
      primitive: {
        bg: theme === 'light' ? 'neutral.0' : theme === 'dark' ? 'neutral.950' : 'neutral.1000',
        fill: useCustom ? `custom(${customFg})` : theme === 'light' ? `${brand}.700` : `${brand}.300`,
        fgOnFill: theme === 'light' ? 'neutral.0' : 'neutral.950',
      },
      values: { surfaceBg, textPrimary, actionFill, actionText, accentLabel },
    };
  }, [theme, brand, customFg, useCustom]);

  const btnRatio = wcagContrast(tokens.values.actionText, tokens.values.actionFill);
  const bodyRatio = wcagContrast(tokens.values.textPrimary, tokens.values.surfaceBg);
  const apcaLc = approxApcaLc(tokens.values.actionText, tokens.values.actionFill);

  const visSurface = simulateVision(tokens.values.surfaceBg, vision);
  const visFill = simulateVision(tokens.values.actionFill, vision);
  const visText = simulateVision(tokens.values.actionText, vision);
  const visPrimary = simulateVision(tokens.values.textPrimary, vision);

  const dtcgJson = `{
  "color": {
    "brand": { "${brand}": { "700": { "$value": "${BRAND_PRIMITIVES[brand].p700}", "$type": "color" } } },
    "semantic": {
      "surface": { "default": { "$value": "{color.${tokens.primitive.bg}}" } },
      "action": { "primary": { "$value": "{color.${tokens.primitive.fill}}" } }
    },
    "component": {
      "button": { "primary-bg": { "$value": "{color.semantic.action.primary}" } }
    }
  }
}`;

  const reset = () => {
    setTheme('light');
    setBrand('cobalt');
    setVision('normal');
    setUseCustom(false);
    setCustomFg('#1d4ed8');
  };

  return (
    <CustomLab
      title="3-Tier Design Token Compiler & Contrast Ergonomics Lab"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={reset}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12, alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 4 }}>
          {(['light', 'dark', 'high-contrast'] as ThemeMode[]).map((t) => (
            <button key={t} type="button" className={`step-pill ${theme === t ? 'active' : ''}`} onClick={() => setTheme(t)}>
              {t === 'high-contrast' ? 'High Contrast' : t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {(Object.keys(BRAND_PRIMITIVES) as BrandKey[]).map((b) => (
            <button
              key={b}
              type="button"
              className={`step-btn ${brand === b && !useCustom ? 'primary' : ''}`}
              onClick={() => {
                setBrand(b);
                setUseCustom(false);
              }}
            >
              {BRAND_PRIMITIVES[b].name}
            </button>
          ))}
        </div>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.76rem', color: 'var(--text-muted)' }}>
          <Palette size={13} /> Custom fill:
          <input
            type="color"
            value={customFg}
            onChange={(e) => {
              setCustomFg(e.target.value);
              setUseCustom(true);
            }}
            style={{ width: 26, height: 22, padding: 0, border: 'none', background: 'transparent', cursor: 'pointer' }}
          />
        </label>
      </div>

      <div className="lab-grid-2" style={{ gap: '1rem', alignItems: 'start' }}>
        {/* Left: Alias Chain + DTCG */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">Live Resolution Chain: Primitive → Semantic → Component</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.78rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '88px minmax(0, 1fr)', gap: 8, alignItems: 'center' }}>
              <span style={{ fontWeight: 700, color: 'var(--purple)' }}>1. Primitive</span>
              <code style={{ padding: '4px 8px', borderRadius: 5, background: 'var(--bg-code)', border: '1px solid var(--border)' }}>
                {tokens.primitive.fill} → {tokens.values.actionFill}
              </code>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '88px minmax(0, 1fr)', gap: 8, alignItems: 'center' }}>
              <span style={{ fontWeight: 700, color: 'var(--accent)' }}>2. Semantic</span>
              <code style={{ padding: '4px 8px', borderRadius: 5, background: 'var(--bg-code)', border: '1px solid var(--border)' }}>
                --color-action-primary → {tokens.primitive.fill}
              </code>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '88px minmax(0, 1fr)', gap: 8, alignItems: 'center' }}>
              <span style={{ fontWeight: 700, color: 'var(--ok)' }}>3. Component</span>
              <code style={{ padding: '4px 8px', borderRadius: 5, background: 'var(--bg-code)', border: '1px solid var(--border)' }}>
                --btn-primary-bg → --color-action-primary
              </code>
            </div>
          </div>

          <pre
            style={{
              marginTop: 12,
              padding: 10,
              borderRadius: 6,
              background: 'var(--bg-code)',
              border: '1px solid var(--border)',
              fontSize: '0.71rem',
              lineHeight: 1.45,
              overflowX: 'auto',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {dtcgJson}
          </pre>
        </div>

        {/* Right: Preview + Contrast Metrics */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Eye size={13} /> Component Preview & Color Vision
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 10 }}>
            {(['normal', 'deuteranopia', 'protanopia', 'tritanopia'] as VisionMode[]).map((v) => (
              <button key={v} type="button" className={`step-pill ${vision === v ? 'active' : ''}`} onClick={() => setVision(v)}>
                {v[0].toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>

          <div
            style={{
              padding: 16,
              borderRadius: 10,
              background: visSurface,
              border: theme === 'high-contrast' ? '2px solid #ffffff' : '1px solid var(--border)',
              color: visPrimary,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Publish Design Token Release v2.4</div>
            <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>
              Changing one semantic alias updates web CSS, iOS SwiftUI, and Android Compose in sync.
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <span
                style={{
                  padding: '7px 14px',
                  borderRadius: 6,
                  background: visFill,
                  color: visText,
                  fontWeight: 700,
                  fontSize: '0.82rem',
                }}
              >
                Approve &amp; Ship
              </span>
              <span style={{ fontSize: '0.75rem', padding: '4px 8px', borderRadius: 999, border: `1px solid ${simulateVision('#047857', vision)}`, color: simulateVision('#047857', vision) }}>
                ✓ Status: Validated
              </span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, marginTop: 12 }}>
            <div style={{ padding: 8, borderRadius: 6, background: btnRatio >= 4.5 ? 'var(--ok-soft)' : 'var(--danger-soft)', border: `1px solid ${btnRatio >= 4.5 ? 'var(--ok-border)' : 'var(--danger-border)'}` }}>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Button WCAG</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: btnRatio >= 4.5 ? 'var(--ok)' : 'var(--danger)' }}>
                {btnRatio.toFixed(2)}:1
              </div>
              <div style={{ fontSize: '0.68rem', fontWeight: 650 }}>
                {btnRatio >= 7 ? 'AAA Pass' : btnRatio >= 4.5 ? 'AA Pass' : btnRatio >= 3 ? 'Large Only' : 'FAIL'}
              </div>
            </div>

            <div style={{ padding: 8, borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Body WCAG</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--text)' }}>
                {bodyRatio.toFixed(2)}:1
              </div>
              <div style={{ fontSize: '0.68rem', fontWeight: 650, color: 'var(--ok)' }}>AAA Pass</div>
            </div>

            <div style={{ padding: 8, borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>APCA Lc (approx)</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--text)' }}>
                {Math.abs(apcaLc).toFixed(0)}
              </div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>
                {apcaLc < 0 ? 'Light on Dark' : 'Dark on Light'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
