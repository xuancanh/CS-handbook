import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Activity, AlertTriangle, CheckCircle2, Radio, ShieldAlert } from 'lucide-react';
import { CustomLab, MathFormula } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LineCodeMode = 'nrz' | 'manchester' | '64b66b' | 'pam4';
type ChannelMode = 'passband_qam' | 'baseband_pam';

interface BandwidthPreset {
  id: string;
  label: string;
  context: string;
  hz: number;
  defaultChannelMode: ChannelMode;
}

interface SnrPreset {
  id: string;
  db: number;
  label: string;
  context: string;
}

interface ModulationPreset {
  m: number;
  pamLabel: string;
  qamLabel: string;
  bitsPerSym: number;
}

// Bit pattern chosen intentionally: contains a 5-zero run (bits 2..6) that exposes
// NRZ clock drift AND forms all 4 Gray-coded PAM4 pairs: 11, 00, 00, 01, 10.
const SAMPLE_BITS = [1, 1, 0, 0, 0, 0, 0, 1, 1, 0] as const;
// Scrambled payload preview for 64B/66B (after 2-bit '01' sync header)
const SCRAMBLED_PREVIEW = [0, 1, 1, 0, 1, 0, 1, 1, 0, 1] as const;

const LINE_CODE_META: Record<
  LineCodeMode,
  {
    label: string;
    shortLabel: string;
    efficiency: string;
    clocking: string;
    margin: string;
    standard: string;
    summary: string;
    tone: 'danger' | 'warn' | 'ok' | 'accent';
  }
> = {
  nrz: {
    label: 'NRZ (Non-Return-to-Zero)',
    shortLabel: 'NRZ',
    efficiency: '100% (1 bit / sym)',
    clocking: 'None — drifts on long 0000 runs',
    margin: 'Full 2V eye height (0 dB ref)',
    standard: 'Raw uncoded baseline',
    summary:
      'Long runs of 0s (bits 3–7) hold a flat DC voltage with zero edges: AC-coupled links suffer baseline wander and the receiver PLL loses bit synchronization.',
    tone: 'danger',
  },
  manchester: {
    label: 'Manchester Encoding',
    shortLabel: 'Manchester',
    efficiency: '50% (2 transitions / bit)',
    clocking: 'Self-clocking every bit',
    margin: 'Full 2V eye, 2× bandwidth cost',
    standard: '10BASE-T Ethernet (10 Mbps)',
    summary:
      'Guarantees a mid-bit voltage transition on every single bit (0: High→Low, 1: Low→High). Zero clock drift and zero DC bias, but doubles required channel bandwidth.',
    tone: 'warn',
  },
  '64b66b': {
    label: '64B/66B Scrambled Block',
    shortLabel: '64B/66B',
    efficiency: '96.97% (64 / 66 · 3.03% overhead)',
    clocking: '2-bit sync (01/10) + x⁵⁸+x³⁹+1 scrambler',
    margin: 'Full NRZ eye, deterministic sync',
    standard: '10GbE / 25GbE / 100GbE (IEEE 802.3ae)',
    summary:
      'Replaces wasteful 8B/10B (80%) and Manchester (50%) with a self-synchronizing scrambler that breaks up 0000 runs plus a 2-bit 01/10 sync header every 66 bits.',
    tone: 'ok',
  },
  pam4: {
    label: 'PAM4 (4-Level Pulse Amplitude)',
    shortLabel: 'PAM4',
    efficiency: '2 bits / symbol (2× bitrate @ same Baud)',
    clocking: '64B/66B + 256B/257B + mandatory RS-FEC',
    margin: '1/3 eye height (−9.54 dB SNR penalty!)',
    standard: '400G / 800G Ethernet & PCIe 6.0',
    summary:
      'Packs 4 Gray-coded voltage levels (00 = −3, 01 = −1, 11 = +1, 10 = +3) per symbol, doubling throughput at ~53 GBaud—but shrinks each eye to 1/3 height (−9.54 dB).',
    tone: 'accent',
  },
};

const BANDWIDTH_PRESETS: BandwidthPreset[] = [
  { id: '20m', label: '20 MHz', context: 'Wi-Fi', hz: 20e6, defaultChannelMode: 'passband_qam' },
  { id: '100m', label: '100 MHz', context: '5G Sub-6', hz: 100e6, defaultChannelMode: 'passband_qam' },
  { id: '400m', label: '400 MHz', context: '5G mmWave', hz: 400e6, defaultChannelMode: 'passband_qam' },
  { id: '50g', label: '50 GHz', context: 'SerDes/Optic', hz: 50e9, defaultChannelMode: 'baseband_pam' },
];

const SNR_PRESETS: SnrPreset[] = [
  { id: '10', db: 10, label: '10 dB', context: 'Noisy Edge' },
  { id: '20', db: 20, label: '20 dB', context: 'Typical' },
  { id: '30', db: 30, label: '30 dB', context: 'Clean Fiber/Lab' },
];

const MODULATION_PRESETS: ModulationPreset[] = [
  { m: 2, pamLabel: 'M=2 (NRZ)', qamLabel: 'M=2 (BPSK)', bitsPerSym: 1 },
  { m: 4, pamLabel: 'M=4 (PAM4)', qamLabel: 'M=4 (QPSK)', bitsPerSym: 2 },
  { m: 8, pamLabel: 'M=8 (8-PAM)', qamLabel: 'M=8 (8-PSK)', bitsPerSym: 3 },
  { m: 16, pamLabel: 'M=16 (16-PAM)', qamLabel: 'M=16 (16-QAM)', bitsPerSym: 4 },
  { m: 64, pamLabel: 'M=64 (64-PAM)', qamLabel: 'M=64 (64-QAM)', bitsPerSym: 6 },
];

function formatBps(bps: number): string {
  if (bps >= 1e12) return `${(bps / 1e12).toFixed(2)} Tbps`;
  if (bps >= 1e9) return `${(bps / 1e9).toFixed(2)} Gbps`;
  if (bps >= 1e6) return `${(bps / 1e6).toFixed(2)} Mbps`;
  return `${(bps / 1e3).toFixed(1)} kbps`;
}

function buildStepPath(pts: Array<{ x: number; y: number }>): string {
  if (pts.length === 0) return '';
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    if (curr.y !== prev.y) {
      d += ` L ${curr.x.toFixed(1)} ${prev.y.toFixed(1)} L ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
    } else {
      d += ` L ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
    }
  }
  return d;
}

export function ShannonModulationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [lineMode, setLineMode] = useState<LineCodeMode>('nrz');
  const [bwId, setBwId] = useState<string>('20m');
  const [channelMode, setChannelMode] = useState<ChannelMode>('passband_qam');
  const [snrDb, setSnrDb] = useState<number>(20);
  const [modM, setModM] = useState<number>(4);

  const rootRef = useRef<HTMLDivElement>(null);

  const bwPreset = BANDWIDTH_PRESETS.find((b) => b.id === bwId) ?? BANDWIDTH_PRESETS[0];
  const modPreset = MODULATION_PRESETS.find((m) => m.m === modM) ?? MODULATION_PRESETS[1];
  const codeMeta = LINE_CODE_META[lineMode];

  const handleSelectBw = (preset: BandwidthPreset) => {
    setBwId(preset.id);
    setChannelMode(preset.defaultChannelMode);
  };

  const calc = useMemo(() => {
    const snrLinear = Math.pow(10, snrDb / 10);
    const spectralEff = Math.log2(1 + snrLinear); // bits/s/Hz
    const shannonBps = bwPreset.hz * spectralEff;
    const nyquistFactor = channelMode === 'baseband_pam' ? 2 : 1; // Baseband PAM: 2B*log2(M); RF Passband QAM: B*log2(M)
    const nyquistBps = nyquistFactor * bwPreset.hz * modPreset.bitsPerSym;
    const utilizationRatio = nyquistBps / shannonBps;

    const status: 'ok' | 'warn' | 'danger' =
      utilizationRatio > 1.0 ? 'danger' : utilizationRatio > 0.7 ? 'warn' : 'ok';

    const maxSafeBitsPerSym = Math.floor(spectralEff / nyquistFactor);
    const maxSafeM = Math.pow(2, Math.max(1, maxSafeBitsPerSym));

    return {
      snrLinear,
      spectralEff,
      shannonBps,
      nyquistFactor,
      nyquistBps,
      utilizationRatio,
      status,
      maxSafeM,
    };
  }, [bwPreset, channelMode, snrDb, modPreset]);

  const waveformData = useMemo(() => {
    const startX = lineMode === 'pam4' ? 28 : 34;
    const width = lineMode === 'pam4' ? 210 : 300;
    const yHigh = 34;
    const yMid = 66;
    const yLow = 98;

    if (lineMode === 'nrz') {
      const bitW = width / SAMPLE_BITS.length;
      const pts: Array<{ x: number; y: number }> = [];
      SAMPLE_BITS.forEach((b, idx) => {
        const x0 = startX + idx * bitW;
        const x1 = x0 + bitW;
        const y = b === 1 ? yHigh : yLow;
        pts.push({ x: x0, y }, { x: x1, y });
      });
      return {
        path: buildStepPath(pts),
        bitWidth: bitW,
        startX,
        yHigh,
        yLow,
        yMid,
        pamSymbols: [] as Array<{ pair: string; levelLabel: string; y: number; x0: number; x1: number }>,
      };
    }

    if (lineMode === 'manchester') {
      const bitW = width / SAMPLE_BITS.length;
      const pts: Array<{ x: number; y: number }> = [];
      SAMPLE_BITS.forEach((b, idx) => {
        const x0 = startX + idx * bitW;
        const xm = x0 + bitW / 2;
        const x1 = x0 + bitW;
        // IEEE 802.3: 0 = High->Low, 1 = Low->High
        const firstY = b === 0 ? yHigh : yLow;
        const secondY = b === 0 ? yLow : yHigh;
        pts.push({ x: x0, y: firstY }, { x: xm, y: firstY }, { x: xm, y: secondY }, { x: x1, y: secondY });
      });
      return {
        path: buildStepPath(pts),
        bitWidth: bitW,
        startX,
        yHigh,
        yLow,
        yMid,
        pamSymbols: [],
      };
    }

    if (lineMode === '64b66b') {
      // First 2 slots = '01' Sync Header (bitW each), next 8 slots = scrambled data bits
      const bitW = width / SCRAMBLED_PREVIEW.length;
      const pts: Array<{ x: number; y: number }> = [];
      SCRAMBLED_PREVIEW.forEach((b, idx) => {
        const x0 = startX + idx * bitW;
        const x1 = x0 + bitW;
        const y = b === 1 ? yHigh : yLow;
        pts.push({ x: x0, y }, { x: x1, y });
      });
      return {
        path: buildStepPath(pts),
        bitWidth: bitW,
        startX,
        yHigh,
        yLow,
        yMid,
        pamSymbols: [],
      };
    }

    // PAM4: 5 symbols (2 bits each), 4 voltage levels
    const symCount = 5;
    const symW = width / symCount;
    const levelMap: Record<string, { y: number; label: string }> = {
      '10': { y: 30, label: '+3V' },
      '11': { y: 54, label: '+1V' },
      '01': { y: 78, label: '−1V' },
      '00': { y: 102, label: '−3V' },
    };
    const pts: Array<{ x: number; y: number }> = [];
    const pamSymbols: Array<{ pair: string; levelLabel: string; y: number; x0: number; x1: number }> = [];
    for (let i = 0; i < symCount; i++) {
      const pair = `${SAMPLE_BITS[i * 2]}${SAMPLE_BITS[i * 2 + 1]}`;
      const info = levelMap[pair] ?? levelMap['00'];
      const x0 = startX + i * symW;
      const x1 = x0 + symW;
      pts.push({ x: x0, y: info.y }, { x: x1, y: info.y });
      pamSymbols.push({ pair, levelLabel: info.label, y: info.y, x0, x1 });
    }
    return {
      path: buildStepPath(pts),
      bitWidth: symW,
      startX,
      yHigh,
      yLow,
      yMid,
      pamSymbols,
    };
  }, [lineMode]);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || reducedMotion) return;

      const wave = root.querySelector<SVGPathElement>('.lab-waveform-path');
      if (wave) {
        const len = wave.getTotalLength();
        gsap.fromTo(
          wave,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 0.42, ease: 'power2.out', clearProps: 'strokeDasharray,strokeDashoffset' }
        );
      }

      const meters = root.querySelectorAll<HTMLElement>('.capacity-bar-fill');
      if (meters.length > 0) {
        gsap.fromTo(
          meters,
          { scaleX: 0.72, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.28, ease: 'power2.out' }
        );
      }
    },
    { scope: rootRef, dependencies: [lineMode, bwId, channelMode, snrDb, modM, reducedMotion] }
  );

  const strokeColor =
    lineMode === 'nrz'
      ? 'var(--danger)'
      : lineMode === 'manchester'
      ? 'var(--warn)'
      : lineMode === '64b66b'
      ? 'var(--ok)'
      : 'var(--accent)';

  const maxBarBps = Math.max(calc.shannonBps, calc.nyquistBps, 1);
  const shannonPct = Math.min(100, (calc.shannonBps / maxBarBps) * 100);
  const nyquistPct = Math.min(100, (calc.nyquistBps / maxBarBps) * 100);

  return (
    <CustomLab
      title="Layer 1 Signal, Line Coding & Shannon–Hartley Capacity Lab"
      badge={`${codeMeta.shortLabel} · ${bwPreset.label} @ ${snrDb} dB`}
    >
      <div ref={rootRef} className="lab-grid-2" style={{ gap: '0.85rem', alignItems: 'stretch' }}>
        {/* PANEL A: Line Coding & Modulation */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
            <div className="panel-box-title" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Activity size={13} style={{ color: 'var(--accent)' }} />
              <span>Panel A · Line Coding &amp; Eye Margin</span>
            </div>
            <div className="step-pills">
              {(['nrz', 'manchester', '64b66b', 'pam4'] as LineCodeMode[]).map((modeKey) => (
                <button
                  key={modeKey}
                  type="button"
                  className={`step-pill ${lineMode === modeKey ? 'active' : ''}`}
                  onClick={() => setLineMode(modeKey)}
                >
                  {LINE_CODE_META[modeKey].shortLabel}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Waveform + PAM4 Eye Diagram SVG */}
          <div
            style={{
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-subtle)',
              padding: '0.35rem 0.45rem',
            }}
          >
            <svg
              viewBox="0 0 360 124"
              style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 145 }}
              role="img"
              aria-label={`Line coding waveform for ${codeMeta.label}`}
            >
              {/* NRZ Zero-Run Hazard Highlight */}
              {lineMode === 'nrz' && (
                <g>
                  <rect
                    x={waveformData.startX + 2 * waveformData.bitWidth}
                    y={18}
                    width={5 * waveformData.bitWidth}
                    height={92}
                    rx={4}
                    fill="var(--danger-soft)"
                    stroke="var(--danger-border)"
                    strokeDasharray="3 2"
                  />
                  <text
                    x={waveformData.startX + 4.5 * waveformData.bitWidth}
                    y={58}
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="700"
                    fill="var(--danger)"
                  >
                    00000 → No Edges!
                  </text>
                  <text
                    x={waveformData.startX + 4.5 * waveformData.bitWidth}
                    y={70}
                    textAnchor="middle"
                    fontSize="7.6"
                    fill="var(--danger)"
                  >
                    PLL Clock Drift
                  </text>
                </g>
              )}

              {/* 64B/66B Sync Header Highlight */}
              {lineMode === '64b66b' && (
                <g>
                  <rect
                    x={waveformData.startX}
                    y={18}
                    width={2 * waveformData.bitWidth}
                    height={92}
                    rx={4}
                    fill="var(--accent-soft)"
                    stroke="var(--accent-border)"
                  />
                  <text
                    x={waveformData.startX + waveformData.bitWidth}
                    y={117}
                    textAnchor="middle"
                    fontSize="7.5"
                    fontWeight="700"
                    className="mono"
                    fill="var(--accent)"
                  >
                    01 Sync (2b)
                  </text>
                  <text
                    x={waveformData.startX + 6 * waveformData.bitWidth}
                    y={117}
                    textAnchor="middle"
                    fontSize="7.5"
                    className="mono"
                    fill="var(--ok)"
                  >
                    First 8 of 64 Scrambled Bits (x⁵⁸+x³⁹+1)
                  </text>
                </g>
              )}

              {/* Baseline Grid & Bit Boundaries */}
              {lineMode !== 'pam4' ? (
                <>
                  <line x1={34} y1={66} x2={334} y2={66} stroke="var(--border-strong)" strokeDasharray="3 3" />
                  <text x={28} y={37} textAnchor="end" fontSize="8" className="mono" fill="var(--text-muted)">
                    +V
                  </text>
                  <text x={28} y={69} textAnchor="end" fontSize="8" className="mono" fill="var(--text-faint)">
                    0
                  </text>
                  <text x={28} y={101} textAnchor="end" fontSize="8" className="mono" fill="var(--text-muted)">
                    −V
                  </text>
                  {(lineMode === '64b66b' ? SCRAMBLED_PREVIEW : SAMPLE_BITS).map((bit, i) => {
                    const cx = waveformData.startX + (i + 0.5) * waveformData.bitWidth;
                    return (
                      <g key={i}>
                        <line
                          x1={waveformData.startX + i * waveformData.bitWidth}
                          y1={20}
                          x2={waveformData.startX + i * waveformData.bitWidth}
                          y2={106}
                          stroke="var(--border)"
                          strokeWidth="0.8"
                        />
                        <text
                          x={cx}
                          y={13}
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="700"
                          className="mono"
                          fill={lineMode === '64b66b' && i < 2 ? 'var(--accent)' : 'var(--text)'}
                        >
                          {bit}
                        </text>
                        {lineMode === 'manchester' && (
                          <circle
                            cx={cx}
                            cy={66}
                            r={2.5}
                            fill="var(--ok)"
                          />
                        )}
                      </g>
                    );
                  })}
                  {lineMode === 'manchester' && (
                    <text x={184} y={117} textAnchor="middle" fontSize="7.6" fontWeight="650" fill="var(--ok)">
                      Green dots = guaranteed mid-bit clock edge every bit (2× transitions)
                    </text>
                  )}
                </>
              ) : (
                <>
                  {/* PAM4 4-level guide lines */}
                  {[
                    { y: 30, lbl: '+3' },
                    { y: 54, lbl: '+1' },
                    { y: 78, lbl: '−1' },
                    { y: 102, lbl: '−3' },
                  ].map((lvl) => (
                    <g key={lvl.lbl}>
                      <line x1={28} y1={lvl.y} x2={238} y2={lvl.y} stroke="var(--border)" strokeDasharray="2 3" />
                      <text x={24} y={lvl.y + 3} textAnchor="end" fontSize="7.5" className="mono" fill="var(--text-muted)">
                        {lvl.lbl}
                      </text>
                    </g>
                  ))}
                  {waveformData.pamSymbols.map((sym, i) => (
                    <g key={i}>
                      <line x1={sym.x0} y1={20} x2={sym.x0} y2={108} stroke="var(--border)" strokeWidth="0.8" />
                      <text
                        x={(sym.x0 + sym.x1) / 2}
                        y={13}
                        textAnchor="middle"
                        fontSize="8.3"
                        fontWeight="700"
                        className="mono"
                        fill="var(--accent)"
                      >
                        {sym.pair}
                      </text>
                    </g>
                  ))}
                  <text x={133} y={118} textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
                    Gray-coded 2-bit symbols (5 Baud → 10 bits)
                  </text>

                  {/* Mini Eye-Height Comparison on Right */}
                  <rect x={248} y={10} width={104} height={106} rx={6} fill="var(--bg-elevated)" stroke="var(--border)" />
                  <text x={300} y={22} textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--text)">
                    Eye Height Penalty
                  </text>
                  {/* NRZ 1 big eye */}
                  <path d="M 256 32 Q 272 58 256 84 M 288 32 Q 272 58 288 84" fill="none" stroke="var(--ok)" strokeWidth="1.4" />
                  <ellipse cx={272} cy={58} rx={10} ry={22} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
                  <text x={272} y={96} textAnchor="middle" fontSize="7.2" fontWeight="650" fill="var(--ok)">
                    NRZ: 1×
                  </text>

                  {/* PAM4 3 small eyes */}
                  {[40, 58, 76].map((cy) => (
                    <ellipse
                      key={cy}
                      cx={326}
                      cy={cy}
                      rx={11}
                      ry={6.5}
                      fill="var(--danger-soft)"
                      stroke="var(--danger)"
                      strokeWidth="1.2"
                    />
                  ))}
                  <text x={326} y={96} textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--danger)">
                    PAM4: 1/3
                  </text>
                  <text x={300} y={109} textAnchor="middle" fontSize="7.2" fontWeight="700" className="mono" fill="var(--danger)">
                    −9.54 dB margin
                  </text>
                </>
              )}

              {/* Waveform Trace */}
              <path
                className="lab-waveform-path"
                d={waveformData.path}
                fill="none"
                stroke={strokeColor}
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Code Metrics */}
          <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.24rem' }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Coding Efficiency:</span>
              <span className="mono" style={{ fontWeight: 700, color: strokeColor }}>
                {codeMeta.efficiency}
              </span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Clock Recovery:</span>
              <span style={{ fontWeight: 600, color: 'var(--text)' }}>{codeMeta.clocking}</span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Noise Margin / Use:</span>
              <span style={{ color: 'var(--text-secondary)' }}>{codeMeta.standard}</span>
            </div>
          </div>

          <div
            className={`lab-banner ${
              codeMeta.tone === 'danger'
                ? 'lab-banner--danger'
                : codeMeta.tone === 'warn'
                ? 'lab-banner--warn'
                : codeMeta.tone === 'ok'
                ? 'lab-banner--ok'
                : ''
            }`}
            style={{ fontSize: '0.77rem', padding: '0.45rem 0.65rem', marginTop: 'auto' }}
          >
            <span>{codeMeta.summary}</span>
          </div>
        </div>

        {/* PANEL B: Nyquist vs. Shannon-Hartley Calculator */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <div className="panel-box-title" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Radio size={13} style={{ color: 'var(--purple)' }} />
            <span>Panel B · Nyquist vs. Shannon–Hartley Capacity</span>
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.42rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.76rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                Bandwidth (B):
              </span>
              <div className="step-pills">
                {BANDWIDTH_PRESETS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    className={`step-pill ${bwId === b.id ? 'active' : ''}`}
                    onClick={() => handleSelectBw(b)}
                  >
                    {b.label} <span style={{ opacity: 0.72, fontSize: '0.68rem' }}>({b.context})</span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.76rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                Channel Mode:
              </span>
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${channelMode === 'passband_qam' ? 'active' : ''}`}
                  onClick={() => setChannelMode('passband_qam')}
                >
                  RF Passband QAM (B·log₂M)
                </button>
                <button
                  type="button"
                  className={`step-pill ${channelMode === 'baseband_pam' ? 'active' : ''}`}
                  onClick={() => setChannelMode('baseband_pam')}
                >
                  Baseband PAM (2B·log₂M)
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.76rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                Signal-to-Noise (SNR):
              </span>
              <div className="step-pills">
                {SNR_PRESETS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`step-pill ${snrDb === s.db ? 'active' : ''}`}
                    onClick={() => setSnrDb(s.db)}
                  >
                    {s.label} <span style={{ opacity: 0.72, fontSize: '0.68rem' }}>({s.context})</span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.76rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                Modulation (M):
              </span>
              <div className="step-pills">
                {MODULATION_PRESETS.map((m) => (
                  <button
                    key={m.m}
                    type="button"
                    className={`step-pill ${modM === m.m ? 'active' : ''}`}
                    onClick={() => setModM(m.m)}
                  >
                    {channelMode === 'baseband_pam' ? m.pamLabel : m.qamLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Formula Readout */}
          <div
            style={{
              padding: '0.48rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-code)',
              border: '1px solid var(--border)',
              fontSize: '0.78rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.2rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.3rem' }}>
              <MathFormula tex={`C = B\\log_2(1 + \\text{SNR})`} />
              <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                1 + {calc.snrLinear.toFixed(0)} → {calc.spectralEff.toFixed(2)} b/s/Hz
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.3rem' }}>
              <MathFormula
                tex={
                  calc.nyquistFactor === 2
                    ? `R_{\\text{Nyq}} = 2B\\log_2(${modPreset.m})`
                    : `R_{\\text{QAM}} = B\\log_2(${modPreset.m})`
                }
              />
              <span className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>
                {calc.nyquistFactor === 2 ? `2 × ${modPreset.bitsPerSym}` : `1 × ${modPreset.bitsPerSym}`} ={' '}
                {(calc.nyquistFactor * modPreset.bitsPerSym).toFixed(0)} b/s/Hz
              </span>
            </div>
          </div>

          {/* Visual Capacity Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.18rem' }}>
                <span style={{ fontWeight: 650, color: 'var(--accent)' }}>Shannon Capacity Limit (C)</span>
                <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                  {formatBps(calc.shannonBps)}
                </span>
              </div>
              <div className="metric-track">
                <div
                  className="metric-fill capacity-bar-fill"
                  style={{ width: `${shannonPct}%`, background: 'var(--accent)' }}
                />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.18rem' }}>
                <span
                  style={{
                    fontWeight: 650,
                    color:
                      calc.status === 'danger'
                        ? 'var(--danger)'
                        : calc.status === 'warn'
                        ? 'var(--warn)'
                        : 'var(--ok)',
                  }}
                >
                  Target {channelMode === 'baseband_pam' ? 'PAM' : 'QAM'} Rate ({channelMode === 'baseband_pam' ? modPreset.pamLabel : modPreset.qamLabel})
                </span>
                <span
                  className="mono"
                  style={{
                    fontWeight: 700,
                    color:
                      calc.status === 'danger'
                        ? 'var(--danger)'
                        : calc.status === 'warn'
                        ? 'var(--warn)'
                        : 'var(--ok)',
                  }}
                >
                  {formatBps(calc.nyquistBps)} ({(calc.utilizationRatio * 100).toFixed(0)}% of C)
                </span>
              </div>
              <div className="metric-track">
                <div
                  className="metric-fill capacity-bar-fill"
                  style={{
                    width: `${nyquistPct}%`,
                    background:
                      calc.status === 'danger'
                        ? 'var(--danger)'
                        : calc.status === 'warn'
                        ? 'var(--warn)'
                        : 'var(--ok)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Verdict Banner */}
          <div
            className={`lab-banner ${
              calc.status === 'danger'
                ? 'lab-banner--danger'
                : calc.status === 'warn'
                ? 'lab-banner--warn'
                : 'lab-banner--ok'
            }`}
            style={{ fontSize: '0.77rem', padding: '0.45rem 0.65rem', marginTop: 'auto' }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
              {calc.status === 'danger' ? (
                <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 1 }} />
              ) : calc.status === 'warn' ? (
                <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 1 }} />
              ) : (
                <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 1 }} />
              )}
              <div>
                {calc.status === 'danger' ? (
                  <>
                    <strong>Exceeds Shannon Limit!</strong> At {snrDb} dB SNR, no code can push{' '}
                    <span className="mono">{formatBps(calc.nyquistBps)}</span> cleanly through{' '}
                    {bwPreset.label} (max {formatBps(calc.shannonBps)}). Step down to{' '}
                    <strong>M ≤ {calc.maxSafeM}</strong> or add SNR/bandwidth.
                  </>
                ) : calc.status === 'warn' ? (
                  <>
                    <strong>Near Shannon Wall ({(calc.utilizationRatio * 100).toFixed(0)}% of C):</strong>{' '}
                    Noise will flip raw symbols frequently. Channel requires strong{' '}
                    <strong>Layer 1 FEC (RS-FEC / LDPC)</strong> to operate reliably.
                  </>
                ) : (
                  <>
                    <strong>Below Shannon Limit ({(calc.utilizationRatio * 100).toFixed(0)}% of C):</strong>{' '}
                    Healthy SNR headroom! Modulating at M = {modPreset.m} leaves{' '}
                    <span className="mono">{formatBps(calc.shannonBps - calc.nyquistBps)}</span>{' '}
                    capacity margin.
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
