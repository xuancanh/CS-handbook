import { useState } from 'react';
import { CustomLab, MathFormula } from '@/primitives';

export function CopyVsRemapLab() {
  const [sizeKiB, setSizeKiB] = useState(16);
  const [bandwidthGBs, setBandwidthGBs] = useState(25); // Effective single-core memcpy GB/s
  const [shootdownUs, setShootdownUs] = useState(2.5); // Fixed cross-core TLB shootdown IPI or DMA completion overhead in µs
  const [pteSetupNs, setPteSetupNs] = useState(45); // Per-page PTE mutation / page-pinning cost in ns

  const applyPreset = (preset: 'page_flip' | 'msg_zerocopy' | 'many_core' | 'mem_bound') => {
    if (preset === 'page_flip') {
      setSizeKiB(16);
      setBandwidthGBs(25);
      setShootdownUs(2.5);
      setPteSetupNs(45);
    } else if (preset === 'msg_zerocopy') {
      setSizeKiB(16);
      setBandwidthGBs(25);
      setShootdownUs(0.3);
      setPteSetupNs(40);
    } else if (preset === 'many_core') {
      setSizeKiB(64);
      setBandwidthGBs(25);
      setShootdownUs(6.0);
      setPteSetupNs(60);
    } else {
      setSizeKiB(32);
      setBandwidthGBs(12);
      setShootdownUs(2.5);
      setPteSetupNs(50);
    }
  };

  const sizeBytes = sizeKiB * 1024;
  const pages = Math.max(1, Math.ceil(sizeBytes / 4096));

  // Copy latency in microseconds: bytes / (GB/s * 1e9) * 1e6 = bytes / (GB/s * 1000)
  const copyUs = sizeBytes / (bandwidthGBs * 1000);
  // Remap latency in microseconds: fixed shootdown/completion overhead + per-page PTE/pin cost
  const remapUs = shootdownUs + (pages * pteSetupNs) / 1000;

  // Crossover size in bytes where copyUs == remapUs:
  // B / (BW * 1000) = shootdownUs + (B / 4096) * (pteSetupNs / 1000)
  // B * (1 / (BW * 1000) - pteSetupNs / 4_096_000) = shootdownUs
  const copySlopeUsPerByte = 1 / (bandwidthGBs * 1000);
  const remapSlopeUsPerByte = pteSetupNs / 4_096_000;
  const hasCrossover = copySlopeUsPerByte > remapSlopeUsPerByte;
  const crossoverKiB = hasCrossover
    ? shootdownUs / (copySlopeUsPerByte - remapSlopeUsPerByte) / 1024
    : Infinity;

  const winner = copyUs <= remapUs ? 'copy' : 'remap';

  // Build SVG points for 4 KiB .. 256 KiB
  const maxX = 256;
  const maxY = Math.max(
    (maxX * 1024) / (bandwidthGBs * 1000),
    shootdownUs + ((maxX * 1024) / 4096) * (pteSetupNs / 1000),
    6
  );

  const w = 520;
  const h = 190;
  const padL = 48;
  const padR = 18;
  const padT = 16;
  const padB = 32;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const xOf = (kib: number) => padL + (kib / maxX) * plotW;
  const yOf = (us: number) => padT + plotH - (Math.min(us, maxY) / maxY) * plotH;

  const copyLine = `M ${xOf(0)} ${yOf(0)} L ${xOf(maxX)} ${yOf((maxX * 1024) / (bandwidthGBs * 1000))}`;
  const remapLine = `M ${xOf(0)} ${yOf(shootdownUs)} L ${xOf(maxX)} ${yOf(
    shootdownUs + ((maxX * 1024) / 4096) * (pteSetupNs / 1000)
  )}`;

  return (
    <CustomLab
      title="Zero-Copy Page Remap vs. Memory Copy Crossover"
      badge="Interactive Cost Model"
    >
      {/* Scenario Presets */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>
          Presets:
        </span>
        <button type="button" className="step-btn" onClick={() => applyPreset('page_flip')}>
          Cross-Domain Page Flip (~84 KiB)
        </button>
        <button type="button" className="step-btn" onClick={() => applyPreset('msg_zerocopy')}>
          MSG_ZEROCOPY NIC Pin (~10 KiB, no IPI)
        </button>
        <button type="button" className="step-btn" onClick={() => applyPreset('many_core')}>
          64-Core Shootdown (6 µs IPI)
        </button>
        <button type="button" className="step-btn" onClick={() => applyPreset('mem_bound')}>
          Cold DRAM Copy (12 GB/s)
        </button>
      </div>

      {/* 4 Clean Parameter Sliders */}
      <div className="lab-grid-4">
        <label className="slider-control">
          <span>
            Payload size: <strong className="mono">{sizeKiB} KiB</strong> ({pages} × 4 KiB)
          </span>
          <input
            type="range"
            min={1}
            max={256}
            step={1}
            value={sizeKiB}
            onChange={(e) => setSizeKiB(Number(e.target.value))}
          />
        </label>

        <label className="slider-control">
          <span>
            Copy bandwidth: <strong className="mono">{bandwidthGBs} GB/s</strong>
          </span>
          <input
            type="range"
            min={8}
            max={60}
            step={1}
            value={bandwidthGBs}
            onChange={(e) => setBandwidthGBs(Number(e.target.value))}
          />
        </label>

        <label className="slider-control">
          <span>
            Fixed IPI / sync: <strong className="mono">{shootdownUs.toFixed(1)} µs</strong>
          </span>
          <input
            type="range"
            min={0.1}
            max={8}
            step={0.1}
            value={shootdownUs}
            onChange={(e) => setShootdownUs(Number(e.target.value))}
          />
        </label>

        <label className="slider-control">
          <span>
            Per-page PTE/pin: <strong className="mono">{pteSetupNs} ns</strong>
          </span>
          <input
            type="range"
            min={20}
            max={300}
            step={5}
            value={pteSetupNs}
            onChange={(e) => setPteSetupNs(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="lab-grid-2" style={{ alignItems: 'center' }}>
        <svg
          viewBox={`0 0 ${w} ${h}`}
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Copy vs Remap latency curve"
        >
          {/* Axes */}
          <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="var(--border-strong)" />
          <line
            x1={padL}
            y1={padT + plotH}
            x2={padL + plotW}
            y2={padT + plotH}
            stroke="var(--border-strong)"
          />

          {/* Grid labels */}
          {[0, 64, 128, 192, 256].map((k) => (
            <g key={k}>
              <line
                x1={xOf(k)}
                y1={padT + plotH}
                x2={xOf(k)}
                y2={padT + plotH + 4}
                stroke="var(--border-strong)"
              />
              <text
                x={xOf(k)}
                y={h - 10}
                textAnchor="middle"
                fontSize="10"
                fill="var(--text-muted)"
                fontFamily="var(--font-mono)"
              >
                {k}K
              </text>
            </g>
          ))}
          <text
            x={padL - 8}
            y={padT + 8}
            textAnchor="end"
            fontSize="10"
            fill="var(--text-muted)"
            fontFamily="var(--font-mono)"
          >
            {maxY.toFixed(1)}µs
          </text>
          <text
            x={padL - 8}
            y={padT + plotH}
            textAnchor="end"
            fontSize="10"
            fill="var(--text-muted)"
            fontFamily="var(--font-mono)"
          >
            0
          </text>

          {/* Lines */}
          <path d={copyLine} fill="none" stroke="var(--accent)" strokeWidth={2.5} />
          <path d={remapLine} fill="none" stroke="var(--purple)" strokeWidth={2.5} strokeDasharray="6 3" />

          {/* Current size vertical marker */}
          <line
            x1={xOf(sizeKiB)}
            y1={padT}
            x2={xOf(sizeKiB)}
            y2={padT + plotH}
            stroke="var(--text-faint)"
            strokeDasharray="3 3"
          />
          <circle cx={xOf(sizeKiB)} cy={yOf(copyUs)} r={4.5} fill="var(--accent)" />
          <circle cx={xOf(sizeKiB)} cy={yOf(remapUs)} r={4.5} fill="var(--purple)" />

          {/* Crossover marker */}
          {Number.isFinite(crossoverKiB) && crossoverKiB <= maxX && (
            <g>
              <circle
                cx={xOf(crossoverKiB)}
                cy={yOf((crossoverKiB * 1024) / (bandwidthGBs * 1000))}
                r={5.5}
                fill="var(--warn)"
                stroke="var(--bg-elevated)"
                strokeWidth={1.5}
              />
            </g>
          )}
        </svg>

        <div className="panel-box">
          <div className="panel-box-title">Latency Comparison at {sizeKiB} KiB</div>
          <div className="kv-list">
            <div className="kv-row">
              <span style={{ color: 'var(--accent)', fontWeight: 600 }}>● Direct Copy (memcpy)</span>
              <strong className="mono">{copyUs.toFixed(2)} µs</strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--purple)', fontWeight: 600 }}>-- Zero-Copy Remap / Pin</span>
              <strong className="mono">{remapUs.toFixed(2)} µs</strong>
            </div>
            <div className="kv-row" style={{ paddingTop: '0.35rem', borderTop: '1px solid var(--border)' }}>
              <span>Crossover point</span>
              <strong className="mono">
                {Number.isFinite(crossoverKiB) ? `~${Math.round(crossoverKiB)} KiB` : 'Copy always wins'}
              </strong>
            </div>
            <div style={{ marginTop: '0.35rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
              Faster path here:{' '}
              <strong style={{ color: winner === 'copy' ? 'var(--accent)' : 'var(--purple)' }}>
                {winner === 'copy' ? 'Direct Copy (memcpy)' : 'Zero-Copy Remap / Pin'}
              </strong>
              {shootdownUs <= 0.5 && (
                <span style={{ color: 'var(--text-muted)' }}>
                  {' '}— low fixed cost models NIC DMA pinning (no TLB shootdown IPI).
                </span>
              )}
            </div>
          </div>
          <div style={{ marginTop: '0.55rem', fontSize: '0.78rem' }}>
            <MathFormula tex="T_{\text{copy}}(B) = \frac{B}{\text{BW}}, \quad T_{\text{remap}}(B) = T_{\text{fixed}} + \left\lceil \frac{B}{4096} \right\rceil t_{\text{page}}" />
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
