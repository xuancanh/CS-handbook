import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AlertTriangle, CheckCircle2, Cpu, Gauge, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'pll' | 'pwm' | 'sar';

const PLLP_OPTIONS = [2, 4, 6, 8] as const;
const APB_OPTIONS = [1, 2, 4, 8, 16] as const;

function calcFlashWs(sysclkMhz: number): { ws: number; outOfSpec: boolean } {
  if (sysclkMhz <= 30) return { ws: 0, outOfSpec: false };
  if (sysclkMhz <= 60) return { ws: 1, outOfSpec: false };
  if (sysclkMhz <= 90) return { ws: 2, outOfSpec: false };
  if (sysclkMhz <= 120) return { ws: 3, outOfSpec: false };
  if (sysclkMhz <= 150) return { ws: 4, outOfSpec: false };
  if (sysclkMhz <= 168) return { ws: 5, outOfSpec: false };
  return { ws: 5, outOfSpec: true };
}

function formatNs(ns: number): string {
  if (ns >= 1000) return `${(ns / 1000).toFixed(2)} μs`;
  return `${ns.toFixed(0)} ns`;
}

function PllClockDesignerTab() {
  const [hse, setHse] = useState(8);
  const [pllm, setPllm] = useState(8);
  const [plln, setPlln] = useState(336);
  const [pllp, setPllp] = useState<number>(2);
  const [apb1Div, setApb1Div] = useState<number>(4);
  const [apb2Div, setApb2Div] = useState<number>(2);
  const [vCore, setVCore] = useState<1.2 | 1.35>(1.35);

  const metrics = useMemo(() => {
    const vcoIn = hse / pllm;
    const vcoOut = vcoIn * plln;
    const sysclk = vcoOut / pllp;
    const apb1 = sysclk / apb1Div;
    const apb2 = sysclk / apb2Div;
    const timApb1 = apb1Div === 1 ? apb1 : apb1 * 2;
    const timApb2 = apb2Div === 1 ? apb2 : apb2 * 2;
    const maxSysForV = vCore === 1.35 ? 168 : 120;
    const flash = calcFlashWs(sysclk);

    const vcoInOk = vcoIn >= 1.0 && vcoIn <= 2.0;
    const vcoOutOk = vcoOut >= 100 && vcoOut <= 432;
    const sysclkOk = sysclk <= maxSysForV && sysclk <= 168;
    const apb1Ok = apb1 <= 42;
    const apb2Ok = apb2 <= 84;

    const warnings: string[] = [];
    if (!vcoInOk) warnings.push(`VCO_in (${vcoIn.toFixed(2)} MHz) outside 1.0–2.0 MHz phase-detector spec.`);
    if (!vcoOutOk) warnings.push(`VCO_out (${vcoOut.toFixed(1)} MHz) outside 100–432 MHz oscillator range.`);
    if (!sysclkOk) warnings.push(`SYSCLK (${sysclk.toFixed(1)} MHz) exceeds ${maxSysForV} MHz limit at V_core = ${vCore.toFixed(2)} V.`);
    if (!apb1Ok) warnings.push(`APB1 (${apb1.toFixed(1)} MHz) exceeds 42 MHz peripheral bus limit.`);
    if (!apb2Ok) warnings.push(`APB2 (${apb2.toFixed(1)} MHz) exceeds 84 MHz peripheral bus limit.`);

    // Dynamic power proportional to V^2 * f, normalized against 1.35 V @ 168 MHz
    const refPower = 1.35 * 1.35 * 168;
    const relPowerPct = (vCore * vCore * sysclk) / refPower * 100;
    const lowVRefPct = (1.2 * 1.2) / (1.35 * 1.35);

    return {
      vcoIn,
      vcoOut,
      sysclk,
      apb1,
      apb2,
      timApb1,
      timApb2,
      maxSysForV,
      flash,
      vcoInOk,
      vcoOutOk,
      sysclkOk,
      apb1Ok,
      apb2Ok,
      warnings,
      relPowerPct,
      lowVRefPct,
    };
  }, [hse, pllm, plln, pllp, apb1Div, apb2Div, vCore]);

  const applyPreset = (preset: 'nominal' | 'lowpower' | 'bad') => {
    if (preset === 'nominal') {
      setHse(8); setPllm(8); setPlln(336); setPllp(2); setApb1Div(4); setApb2Div(2); setVCore(1.35);
    } else if (preset === 'lowpower') {
      setHse(8); setPllm(8); setPlln(168); setPllp(2); setApb1Div(2); setApb2Div(1); setVCore(1.2);
    } else {
      setHse(16); setPllm(4); setPlln(380); setPllp(2); setApb1Div(2); setApb2Div(1); setVCore(1.2);
    }
  };

  const nodeColor = (ok: boolean) => ({
    fill: ok ? 'var(--ok-soft)' : 'var(--danger-soft)',
    stroke: ok ? 'var(--ok)' : 'var(--danger)',
    text: ok ? 'var(--ok)' : 'var(--danger)',
  });

  const vcoInCol = nodeColor(metrics.vcoInOk);
  const vcoOutCol = nodeColor(metrics.vcoOutOk);
  const sysCol = nodeColor(metrics.sysclkOk);
  const apb1Col = nodeColor(metrics.apb1Ok);
  const apb2Col = nodeColor(metrics.apb2Ok);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
      <div className={`lab-banner ${metrics.warnings.length === 0 ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
          {metrics.warnings.length === 0 ? (
            <>
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
              <span>
                <strong>Clock tree in spec.</strong> Flash requires <strong>{metrics.flash.ws} wait states</strong> at {metrics.sysclk.toFixed(1)} MHz.
              </span>
            </>
          ) : (
            <>
              <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
              <span>
                <strong>{metrics.warnings.length} spec violation{metrics.warnings.length > 1 ? 's' : ''}:</strong>{' '}
                {metrics.warnings[0]}
              </span>
            </>
          )}
        </div>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn" onClick={() => applyPreset('nominal')}>168 MHz Max</button>
          <button type="button" className="step-btn" onClick={() => applyPreset('lowpower')}>84 MHz Low-V</button>
          <button type="button" className="step-btn" onClick={() => applyPreset('bad')}>Trigger Violation</button>
        </div>
      </div>

      {/* Live SVG Clock Tree */}
      <div className="panel-box" style={{ padding: '0.7rem' }}>
        <svg viewBox="0 0 820 205" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Interactive PLL Clock Tree">
          <defs>
            <marker id="pll-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
            </marker>
          </defs>

          {/* Connecting lines */}
          <line x1="112" y1="100" x2="146" y2="100" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#pll-arr)" />
          <line x1="252" y1="100" x2="286" y2="100" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#pll-arr)" />
          <line x1="400" y1="100" x2="434" y2="100" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#pll-arr)" />
          {/* SYSCLK fan-out to APB1 and APB2 */}
          <path d="M 556 100 L 580 100 L 580 54 L 602 54" fill="none" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#pll-arr)" />
          <path d="M 556 100 L 580 100 L 580 146 L 602 146" fill="none" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#pll-arr)" />

          {/* HSE */}
          <rect x="12" y="68" width="100" height="64" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="62" y="91" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">HSE XTAL</text>
          <text x="62" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">{hse.toFixed(0)} MHz</text>
          <text x="62" y="124" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">4–25 MHz</text>

          {/* /M -> VCO_in */}
          <rect x="148" y="62" width="104" height="76" rx="8" fill={vcoInCol.fill} stroke={vcoInCol.stroke} strokeWidth="1.5" />
          <text x="200" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">÷M ({pllm})</text>
          <text x="200" y="103" textAnchor="middle" fontSize="12" fontWeight="700" fill={vcoInCol.text}>{metrics.vcoIn.toFixed(2)} MHz</text>
          <text x="200" y="119" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">VCO_in</text>
          <text x="200" y="131" textAnchor="middle" fontSize="9" fill="var(--text-muted)">1–2 MHz</text>

          {/* xN -> VCO_out */}
          <rect x="288" y="62" width="112" height="76" rx="8" fill={vcoOutCol.fill} stroke={vcoOutCol.stroke} strokeWidth="1.5" />
          <text x="344" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">VCO ×N ({plln})</text>
          <text x="344" y="103" textAnchor="middle" fontSize="12" fontWeight="700" fill={vcoOutCol.text}>{metrics.vcoOut.toFixed(1)} MHz</text>
          <text x="344" y="119" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">VCO_out</text>
          <text x="344" y="131" textAnchor="middle" fontSize="9" fill="var(--text-muted)">100–432 MHz</text>

          {/* /P -> SYSCLK */}
          <rect x="436" y="56" width="120" height="88" rx="8" fill={sysCol.fill} stroke={sysCol.stroke} strokeWidth="1.8" />
          <text x="496" y="78" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">÷P ({pllp}) → SYS</text>
          <text x="496" y="100" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={sysCol.text}>{metrics.sysclk.toFixed(1)} MHz</text>
          <text x="496" y="117" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">max {metrics.maxSysForV} MHz</text>
          <text x="496" y="133" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
            Flash: {metrics.flash.outOfSpec ? '>5 WS!' : `${metrics.flash.ws} WS`}
          </text>

          {/* APB2 */}
          <rect x="604" y="16" width="202" height="76" rx="8" fill={apb2Col.fill} stroke={apb2Col.stroke} strokeWidth="1.5" />
          <text x="705" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">APB2 ÷{apb2Div} (max 84 MHz)</text>
          <text x="705" y="56" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={apb2Col.text}>{metrics.apb2.toFixed(1)} MHz</text>
          <text x="705" y="74" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
            TIM2_clk {apb2Div === 1 ? '(×1)' : '(×2)'}: {metrics.timApb2.toFixed(1)} MHz
          </text>

          {/* APB1 */}
          <rect x="604" y="108" width="202" height="76" rx="8" fill={apb1Col.fill} stroke={apb1Col.stroke} strokeWidth="1.5" />
          <text x="705" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">APB1 ÷{apb1Div} (max 42 MHz)</text>
          <text x="705" y="148" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={apb1Col.text}>{metrics.apb1.toFixed(1)} MHz</text>
          <text x="705" y="166" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
            TIM1_clk {apb1Div === 1 ? '(×1)' : '(×2)'}: {metrics.timApb1.toFixed(1)} MHz
          </text>
        </svg>
      </div>

      {/* Controls + Power Bar */}
      <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div className="panel-box-title">PLL Dividers &amp; Crystal</div>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>HSE Crystal Frequency</span>
              <strong className="mono">{hse} MHz</strong>
            </div>
            <input type="range" min={4} max={25} step={1} value={hse} onChange={(e) => setHse(Number(e.target.value))} />
          </label>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>PLLM Input Divider (2–25)</span>
              <strong className="mono">÷{pllm}</strong>
            </div>
            <input type="range" min={2} max={25} step={1} value={pllm} onChange={(e) => setPllm(Number(e.target.value))} />
          </label>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>PLLN VCO Multiplier (50–432)</span>
              <strong className="mono">×{plln}</strong>
            </div>
            <input type="range" min={50} max={432} step={1} value={plln} onChange={(e) => setPlln(Number(e.target.value))} />
          </label>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem' }}>PLLP Main Divider</span>
            <div style={{ display: 'flex', gap: '0.3rem' }}>
              {PLLP_OPTIONS.map((p) => (
                <button key={p} type="button" className={`step-pill ${pllp === p ? 'active' : ''}`} onClick={() => setPllp(p)}>
                  ÷{p}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="panel-box-title">Buses, Core Voltage &amp; Power</div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem' }}>APB1 Prescaler (≤42 MHz)</span>
            <div style={{ display: 'flex', gap: '0.25rem' }}>
              {APB_OPTIONS.map((d) => (
                <button key={d} type="button" className={`step-pill ${apb1Div === d ? 'active' : ''}`} onClick={() => setApb1Div(d)}>
                  ÷{d}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem' }}>APB2 Prescaler (≤84 MHz)</span>
            <div style={{ display: 'flex', gap: '0.25rem' }}>
              {APB_OPTIONS.map((d) => (
                <button key={d} type="button" className={`step-pill ${apb2Div === d ? 'active' : ''}`} onClick={() => setApb2Div(d)}>
                  ÷{d}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem' }}>Supply V_core (DVFS)</span>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button type="button" className={`step-pill ${vCore === 1.2 ? 'active' : ''}`} onClick={() => setVCore(1.2)}>
                1.20 V (≤120 MHz)
              </button>
              <button type="button" className={`step-pill ${vCore === 1.35 ? 'active' : ''}`} onClick={() => setVCore(1.35)}>
                1.35 V (≤168 MHz)
              </button>
            </div>
          </div>

          <div style={{ marginTop: '0.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              <span>Relative Dynamic Power (P ∝ V²·f)</span>
              <strong className="mono">{metrics.relPowerPct.toFixed(1)}%</strong>
            </div>
            <div className="metric-track" style={{ height: '20px' }}>
              <div
                className="metric-fill"
                style={{
                  width: `${Math.min(100, metrics.relPowerPct)}%`,
                  background: metrics.sysclkOk ? (metrics.relPowerPct > 75 ? 'var(--warn)' : 'var(--ok)') : 'var(--danger)',
                }}
              />
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              100% = 168 MHz @ 1.35 V. Dropping V_core from 1.35 V → 1.20 V cuts power by{' '}
              <strong>{((1 - metrics.lowVRefPct) * 100).toFixed(1)}%</strong> at the same frequency!
            </div>
          </div>
        </div>
      </div>

      {metrics.warnings.length > 1 && (
        <div className="panel-box" style={{ background: 'var(--danger-soft)', borderColor: 'var(--danger-border)' }}>
          <div className="panel-box-title" style={{ color: 'var(--danger)' }}>All Active Violations</div>
          <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.82rem', color: 'var(--text)' }}>
            {metrics.warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function DeadTimePwmTab() {
  const { reducedMotion } = useSlidePlayback();
  const [dutyPct, setDutyPct] = useState(50);
  const [freqKhz, setFreqKhz] = useState(20);
  const [deadTimeNs, setDeadTimeNs] = useState(250);
  const [tOffNs, setTOffNs] = useState(150);
  const bannerRef = useRef<HTMLDivElement>(null);

  const periodNs = 1_000_000 / freqKhz;
  const isShootThrough = deadTimeNs < tOffNs;
  const overlapNs = Math.max(0, tOffNs - deadTimeNs);
  const marginNs = deadTimeNs - tOffNs;
  const effectiveLossPct = Math.min(100, (2 * deadTimeNs / periodNs) * 100);

  useGSAP(
    () => {
      if (!bannerRef.current) return;
      gsap.killTweensOf(bannerRef.current);
      if (isShootThrough && !reducedMotion) {
        gsap.fromTo(
          bannerRef.current,
          { opacity: 1 },
          { opacity: 0.72, duration: 0.45, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
      } else {
        gsap.set(bannerRef.current, { opacity: 1 });
      }
    },
    { dependencies: [isShootThrough, reducedMotion] }
  );

  // Full period SVG coordinates
  const fullX0 = 64;
  const fullW = 730;
  const highFrac = dutyPct / 100;
  const dtFrac = Math.min(0.14, Math.max(0.012, deadTimeNs / periodNs)); // keep visible at 10-50kHz
  const fallX = fullX0 + fullW * highFrac;
  const riseLowX = Math.min(fullX0 + fullW, fallX + fullW * dtFrac);
  const startHighX = Math.min(fallX, fullX0 + fullW * dtFrac);

  // Zoomed transition window: 0 to 1000 ns
  const zoomMaxNs = 1000;
  const zX0 = 64;
  const zW = 730;
  const tCmdNs = 160; // falling command for CH1
  const zScale = (ns: number) => zX0 + (Math.min(zoomMaxNs, Math.max(0, ns)) / zoomMaxNs) * zW;
  const zCmdX = zScale(tCmdNs);
  const zCh1OffX = zScale(tCmdNs + tOffNs); // physical FET turn-off completes
  const zCh1nOnX = zScale(tCmdNs + deadTimeNs); // low-side commanded ON

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
      <div
        ref={bannerRef}
        className={`lab-banner ${isShootThrough ? 'lab-banner--danger' : 'lab-banner--ok'}`}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
          {isShootThrough ? (
            <>
              <AlertTriangle size={18} style={{ color: 'var(--danger)', flexShrink: 0 }} />
              <span style={{ color: 'var(--danger)' }}>
                <strong>SHOOT-THROUGH SHORT!</strong> Overlap = <span className="mono">{overlapNs.toFixed(0)} ns</span> — Q1 and Q2 conduct simultaneously from V_BUS to GND!
              </span>
            </>
          ) : (
            <>
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0 }} />
              <span>
                <strong>Safe dead-time margin: +{marginNs.toFixed(0)} ns.</strong> High-side Q1 turns off completely before low-side Q2 turns on.
              </span>
            </>
          )}
        </div>
        <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          T_sw = {formatNs(periodNs)} · DT loss = {effectiveLossPct.toFixed(2)}%
        </span>
      </div>

      {/* Dual-Trace Full Period + Zoomed Edge SVG */}
      <div className="panel-box" style={{ padding: '0.7rem' }}>
        <svg viewBox="0 0 820 270" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Complementary PWM dual-trace waveform with dead-time gap">
          {/* Section 1: Full Period */}
          <text x="64" y="18" fontSize="11" fontWeight="700" fill="var(--text)">
            Full PWM Period ({freqKhz} kHz · {formatNs(periodNs)}) — Duty {dutyPct}%
          </text>

          {/* Grid baseline CH1 & CH1N */}
          <line x1={fullX0} y1="62" x2={fullX0 + fullW} y2="62" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1={fullX0} y1="108" x2={fullX0 + fullW} y2="108" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Shaded dead-time gaps */}
          <rect x={fullX0} y="28" width={startHighX - fullX0} height="86" fill={isShootThrough ? 'var(--danger-soft)' : 'var(--teal-soft)'} opacity="0.85" />
          <rect x={fallX} y="28" width={Math.max(2, riseLowX - fallX)} height="86" fill={isShootThrough ? 'var(--danger-soft)' : 'var(--teal-soft)'} opacity="0.85" />

          {/* Labels */}
          <text x="54" y="50" textAnchor="end" fontSize="11" fontWeight="700" fill="var(--accent)">CH1</text>
          <text x="54" y="61" textAnchor="end" fontSize="9" fill="var(--text-muted)">High</text>
          <text x="54" y="96" textAnchor="end" fontSize="11" fontWeight="700" fill="var(--purple)">CH1N</text>
          <text x="54" y="107" textAnchor="end" fontSize="9" fill="var(--text-muted)">Low</text>

          {/* CH1 waveform */}
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            points={`${fullX0},62 ${startHighX},62 ${startHighX},34 ${fallX},34 ${fallX},62 ${fullX0 + fullW},62`}
          />

          {/* CH1N waveform */}
          <polyline
            fill="none"
            stroke="var(--purple)"
            strokeWidth="2.5"
            points={`${fullX0},108 ${riseLowX},108 ${riseLowX},80 ${fullX0 + fullW},80 ${fullX0 + fullW},108`}
          />

          {/* Divider */}
          <line x1="16" y1="128" x2="804" y2="128" stroke="var(--border)" strokeWidth="1" />

          {/* Section 2: Zoomed Transition (0 - 1000 ns) */}
          <text x="64" y="148" fontSize="11" fontWeight="700" fill="var(--text)">
            Zoomed Falling Edge (0–1000 ns window) — Physical Q1 Turn-Off vs. Commanded Dead-Time
          </text>

          {/* Overlap or Safe Dead-Time Zone */}
          {isShootThrough ? (
            <rect
              x={zCh1nOnX}
              y="160"
              width={Math.max(4, zCh1OffX - zCh1nOnX)}
              height="84"
              fill="var(--danger-soft)"
              stroke="var(--danger)"
              strokeWidth="1.5"
              strokeDasharray="4 2"
            />
          ) : (
            <rect
              x={zCh1OffX}
              y="160"
              width={Math.max(2, zCh1nOnX - zCh1OffX)}
              height="84"
              fill="var(--ok-soft)"
              stroke="var(--ok)"
              strokeWidth="1"
            />
          )}

          {/* Command marker */}
          <line x1={zCmdX} y1="158" x2={zCmdX} y2="246" stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="3 3" />
          <text x={zCmdX} y="259" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">t=0 cmd</text>
          <text x={zCh1OffX} y="259" textAnchor="middle" fontSize="9.5" fill="var(--accent)">Q1 off ({tOffNs} ns)</text>
          <text x={zCh1nOnX} y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isShootThrough ? 'var(--danger)' : 'var(--purple)'}>
            CH1N on ({deadTimeNs} ns)
          </text>

          {/* Trace labels */}
          <text x="54" y="185" textAnchor="end" fontSize="11" fontWeight="700" fill="var(--accent)">Q1</text>
          <text x="54" y="232" textAnchor="end" fontSize="11" fontWeight="700" fill="var(--purple)">Q2</text>

          {/* Q1 physical current (ramps off over tOffNs) */}
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            points={`${zX0},168 ${zCmdX},168 ${zCh1OffX},198 ${zX0 + zW},198`}
          />

          {/* Q2 gate/conduction */}
          <polyline
            fill="none"
            stroke={isShootThrough ? 'var(--danger)' : 'var(--purple)'}
            strokeWidth="2.5"
            points={`${zX0},240 ${zCh1nOnX},240 ${zCh1nOnX},210 ${zX0 + zW},210`}
          />

          {/* Status badge inside zoomed region */}
          <rect
            x="612"
            y="162"
            width="180"
            height="26"
            rx="5"
            fill={isShootThrough ? 'var(--danger-soft)' : 'var(--ok-soft)'}
            stroke={isShootThrough ? 'var(--danger)' : 'var(--ok)'}
            strokeWidth="1"
          />
          <text
            x="702"
            y="179"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill={isShootThrough ? 'var(--danger)' : 'var(--ok)'}
          >
            {isShootThrough ? `OVERLAP: ${overlapNs.toFixed(0)} ns SHORT` : `SAFE GAP: ${marginNs.toFixed(0)} ns`}
          </text>
        </svg>
      </div>

      {/* Controls */}
      <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div className="panel-box-title">Modulation Controls</div>
          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Duty Cycle</span>
              <strong className="mono">{dutyPct}%</strong>
            </div>
            <input type="range" min={5} max={95} step={1} value={dutyPct} onChange={(e) => setDutyPct(Number(e.target.value))} />
          </label>
          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Switching Frequency (f_sw)</span>
              <strong className="mono">{freqKhz} kHz</strong>
            </div>
            <input type="range" min={10} max={50} step={1} value={freqKhz} onChange={(e) => setFreqKhz(Number(e.target.value))} />
          </label>
        </div>

        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div className="panel-box-title">Dead-Time &amp; Power Stage</div>
          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Inserted Dead-Time (t_dead)</span>
              <strong className="mono" style={{ color: isShootThrough ? 'var(--danger)' : 'var(--ok)' }}>{deadTimeNs} ns</strong>
            </div>
            <input type="range" min={0} max={600} step={10} value={deadTimeNs} onChange={(e) => setDeadTimeNs(Number(e.target.value))} />
          </label>
          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>MOSFET Turn-Off Time (t_off)</span>
              <strong className="mono">{tOffNs} ns</strong>
            </div>
            <input type="range" min={50} max={400} step={10} value={tOffNs} onChange={(e) => setTOffNs(Number(e.target.value))} />
          </label>
          <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
            <button type="button" className="step-btn" onClick={() => { setTOffNs(150); setDeadTimeNs(80); }}>Force Short (80 ns)</button>
            <button type="button" className="step-btn" onClick={() => { setTOffNs(150); setDeadTimeNs(250); }}>Safe (250 ns)</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SarAdcTab() {
  const [vIn, setVIn] = useState(2.05);
  const [rSrcK, setRSrcK] = useState(10);
  const [tsCycles, setTsCycles] = useState(13.5);

  const vRef = 3.3;
  const fAdcHz = 14e6;
  const rSwK = 1.0;
  const cShPf = 5.0;
  const nBits = 8;
  const levels = 1 << nBits;
  const lsbV = vRef / levels;

  const sim = useMemo(() => {
    const rTotalOhm = (rSrcK + rSwK) * 1000;
    const cShF = cShPf * 1e-12;
    const tauS = rTotalOhm * cShF;
    const tSampleS = tsCycles / fAdcHz;
    const ratio = tSampleS / tauS;
    const vCap = vIn * (1 - Math.exp(-ratio));
    const droopV = vIn - vCap;
    const droopLsb = droopV / lsbV;
    const settledOk = droopV <= 0.5 * lsbV;

    // 8-bit SAR binary search against settled vCap
    const steps: Array<{
      bit: number;
      weightV: number;
      trialCode: number;
      vTrial: number;
      keep: boolean;
      codeAfter: number;
    }> = [];
    let code = 0;
    for (let bit = nBits - 1; bit >= 0; bit--) {
      const trialCode = code | (1 << bit);
      const vTrial = (trialCode / levels) * vRef;
      const keep = vCap >= vTrial;
      if (keep) code = trialCode;
      steps.push({
        bit,
        weightV: ((1 << bit) / levels) * vRef,
        trialCode,
        vTrial,
        keep,
        codeAfter: code,
      });
    }

    const idealCode = Math.min(levels - 1, Math.floor((vIn / vRef) * levels));
    const quantErrMv = (vCap - (code / levels) * vRef) * 1000;
    const reqTau8 = (nBits + 1) * Math.LN2;
    const reqTau12 = 13 * Math.LN2;

    return {
      tauNs: tauS * 1e9,
      tSampleNs: tSampleS * 1e9,
      ratio,
      vCap,
      droopV,
      droopLsb,
      settledOk,
      steps,
      actualCode: code,
      idealCode,
      quantErrMv,
      reqTau8,
      reqTau12,
    };
  }, [vIn, rSrcK, tsCycles, lsbV, levels]);

  // RC plot coordinates
  const px0 = 46;
  const py0 = 18;
  const pw = 354;
  const ph = 158;
  const xMap = (frac: number) => px0 + frac * pw;
  const yMap = (v: number) => py0 + ph - (Math.min(vRef, Math.max(0, v)) / vRef) * ph;

  const curvePoints = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 50; i++) {
      const f = i / 50;
      const v = vIn * (1 - Math.exp(-f * sim.ratio));
      pts.push(`${xMap(f).toFixed(1)},${yMap(v).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [vIn, sim.ratio]);

  const bandTop = yMap(Math.min(vRef, vIn + 0.5 * lsbV));
  const bandBot = yMap(Math.max(0, vIn - 0.5 * lsbV));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
      <div className={`lab-banner ${sim.settledOk ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
          {sim.settledOk ? (
            <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
          ) : (
            <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0 }} />
          )}
          <span>
            {sim.settledOk ? (
              <><strong>Settled within 0.5 LSB!</strong> t_s / τ = {sim.ratio.toFixed(2)} (8-bit needs ≥ {sim.reqTau8.toFixed(2)} τ).</>
            ) : (
              <><strong>Under-sampled droop!</strong> C_sh missed V_in by <strong>{(sim.droopV * 1000).toFixed(1)} mV ({sim.droopLsb.toFixed(1)} LSB)</strong>. Increase t_s or lower R_src.</>
            )}
          </span>
        </div>
        <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          Actual: {sim.actualCode} (0x{sim.actualCode.toString(16).toUpperCase().padStart(2, '0')}) · Ideal: {sim.idealCode}
        </span>
      </div>

      {/* Controls */}
      <div className="lab-grid-3">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Input V_in</span>
              <strong className="mono">{vIn.toFixed(2)} V</strong>
            </div>
            <input type="range" min={0} max={3.3} step={0.01} value={vIn} onChange={(e) => setVIn(Number(e.target.value))} />
          </label>
          <div style={{ display: 'flex', gap: '0.25rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
            {[0.65, 1.65, 2.05, 3.1].map((v) => (
              <button key={v} type="button" className={`step-pill ${Math.abs(vIn - v) < 0.005 ? 'active' : ''}`} onClick={() => setVIn(v)}>
                {v.toFixed(2)} V
              </button>
            ))}
          </div>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Source R_src</span>
              <strong className="mono">{rSrcK.toFixed(1)} kΩ</strong>
            </div>
            <input type="range" min={0.1} max={100} step={0.1} value={rSrcK} onChange={(e) => setRSrcK(Number(e.target.value))} />
          </label>
          <div style={{ display: 'flex', gap: '0.25rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
            {[1, 10, 50, 100].map((r) => (
              <button key={r} type="button" className={`step-pill ${Math.abs(rSrcK - r) < 0.05 ? 'active' : ''}`} onClick={() => setRSrcK(r)}>
                {r} kΩ
              </button>
            ))}
          </div>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Sample t_s @ 14 MHz</span>
              <strong className="mono">{tsCycles.toFixed(1)} cyc ({formatNs(sim.tSampleNs)})</strong>
            </div>
            <input type="range" min={1.5} max={112} step={0.5} value={tsCycles} onChange={(e) => setTsCycles(Number(e.target.value))} />
          </label>
          <div style={{ display: 'flex', gap: '0.25rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
            {[1.5, 13.5, 28.5, 55.5, 112].map((c) => (
              <button key={c} type="button" className={`step-pill ${Math.abs(tsCycles - c) < 0.1 ? 'active' : ''}`} onClick={() => setTsCycles(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Side-by-side: RC Curve SVG + 8-bit SAR Step Bar */}
      <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        <div className="panel-box" style={{ minWidth: 0, padding: '0.75rem' }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            (a) RC Charging on C_sh = 5 pF, R_sw = 1 kΩ (τ = {formatNs(sim.tauNs)})
          </div>
          <svg viewBox="0 0 420 210" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="RC capacitor charging curve vs input voltage">
            {/* Plot frame */}
            <rect x={px0} y={py0} width={pw} height={ph} fill="var(--bg-subtle)" stroke="var(--border)" />

            {/* 0.5 LSB target band */}
            <rect x={px0} y={bandTop} width={pw} height={Math.max(4, bandBot - bandTop)} fill="var(--ok-soft)" opacity="0.95" />

            {/* Target V_in line */}
            <line x1={px0} y1={yMap(vIn)} x2={px0 + pw} y2={yMap(vIn)} stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="5 3" />

            {/* Y axis ticks */}
            {[0, 1.65, 3.3].map((v) => (
              <g key={v}>
                <line x1={px0 - 4} y1={yMap(v)} x2={px0} y2={yMap(v)} stroke="var(--text-muted)" />
                <text x={px0 - 8} y={yMap(v) + 4} textAnchor="end" fontSize="9.5" fill="var(--text-muted)">{v.toFixed(2)}V</text>
              </g>
            ))}

            {/* X axis labels */}
            <text x={px0} y={py0 + ph + 16} fontSize="9.5" fill="var(--text-muted)">0</text>
            <text x={px0 + pw / 2} y={py0 + ph + 16} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
              t_s / 2 ({formatNs(sim.tSampleNs / 2)})
            </text>
            <text x={px0 + pw} y={py0 + ph + 16} textAnchor="end" fontSize="9.5" fill="var(--text-muted)">
              t_s ({formatNs(sim.tSampleNs)})
            </text>

            {/* RC curve */}
            <polyline fill="none" stroke={sim.settledOk ? 'var(--accent)' : 'var(--danger)'} strokeWidth="2.6" points={curvePoints} />

            {/* Endpoint dot */}
            <circle cx={xMap(1)} cy={yMap(sim.vCap)} r="5" fill={sim.settledOk ? 'var(--ok)' : 'var(--danger)'} stroke="var(--bg-elevated)" strokeWidth="1.5" />

            {/* Legend */}
            <text x={px0 + 8} y={py0 + 14} fontSize="9.5" fill="var(--text)">
              V_cap(t_s) = {sim.vCap.toFixed(3)} V · Droop = {(sim.droopV * 1000).toFixed(1)} mV
            </text>
            <text x={px0 + 8} y={py0 + 28} fontSize="9" fill="var(--text-muted)">
              Green band = V_in ± 0.5 LSB (±{(0.5 * lsbV * 1000).toFixed(1)} mV @ 8-bit)
            </text>
          </svg>
        </div>

        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            (b) 8-Bit SAR Binary Search (LSB = {(lsbV * 1000).toFixed(2)} mV)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.35rem' }}>
            {sim.steps.map((s) => (
              <div
                key={s.bit}
                style={{
                  border: `1px solid ${s.keep ? 'var(--ok-border)' : 'var(--border)'}`,
                  background: s.keep ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                  borderRadius: '6px',
                  padding: '0.35rem 0.45rem',
                  fontSize: '0.73rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.12rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span className="mono">b{s.bit}</span>
                  <span className="mono" style={{ color: s.keep ? 'var(--ok)' : 'var(--text-muted)' }}>
                    {s.keep ? '1' : '0'}
                  </span>
                </div>
                <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                  try {s.vTrial.toFixed(3)}V
                </div>
                <div style={{ fontSize: '0.66rem', color: s.keep ? 'var(--ok)' : 'var(--text-faint)' }}>
                  {s.keep ? 'V_cap ≥ V_dac' : 'drop bit'}
                </div>
              </div>
            ))}
          </div>

          <div className="kv-list" style={{ marginTop: '0.2rem', fontSize: '0.79rem', borderTop: '1px solid var(--border)', paddingTop: '0.45rem' }}>
            <div className="kv-row">
              <span>Settled V_cap vs. V_in</span>
              <span className="mono"><strong>{sim.vCap.toFixed(3)} V</strong> / {vIn.toFixed(3)} V</span>
            </div>
            <div className="kv-row">
              <span>Quantization residual (V_cap − DAC)</span>
              <span className="mono">+{sim.quantErrMv.toFixed(2)} mV</span>
            </div>
            <div className="kv-row">
              <span>Output code (binary)</span>
              <span className="mono" style={{ color: sim.actualCode === sim.idealCode ? 'var(--ok)' : 'var(--danger)' }}>
                <strong>0b{sim.actualCode.toString(2).padStart(8, '0')}</strong> ({sim.actualCode}) vs ideal {sim.idealCode}
              </span>
            </div>
            <div className="kv-row">
              <span>12-bit settling target (0.5 LSB)</span>
              <span className="mono">≥ {sim.reqTau12.toFixed(2)} τ ({formatNs(sim.reqTau12 * sim.tauNs)})</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PllPwmSarAdcLab() {
  const [tab, setTab] = useState<LabTab>('pll');

  return (
    <CustomLab
      title="PLL Clock Tree, Dead-Time PWM & SAR ADC Lab"
      badge="Interactive Lab"
      actions={
        <div className="step-pills">
          <button
            type="button"
            className={`step-pill ${tab === 'pll' ? 'active' : ''}`}
            onClick={() => setTab('pll')}
          >
            <Cpu size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} />
            1. PLL Clock Tree
          </button>
          <button
            type="button"
            className={`step-pill ${tab === 'pwm' ? 'active' : ''}`}
            onClick={() => setTab('pwm')}
          >
            <Zap size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} />
            2. Dead-Time PWM
          </button>
          <button
            type="button"
            className={`step-pill ${tab === 'sar' ? 'active' : ''}`}
            onClick={() => setTab('sar')}
          >
            <Gauge size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} />
            3. SAR ADC Settling
          </button>
        </div>
      }
    >
      {tab === 'pll' && <PllClockDesignerTab />}
      {tab === 'pwm' && <DeadTimePwmTab />}
      {tab === 'sar' && <SarAdcTab />}
    </CustomLab>
  );
}
