import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';
import { RooflineLab } from './labs/RooflineLab';

function ArithmeticIntensityIntuitionSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Memory-Bound Vector Add at 0.083 FLOP per byte starving ALUs versus Compute-Bound Matrix Multiply reusing each loaded element N times"
    >
      <defs>
        <marker id="aiArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="aiArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Formula Pill */}
      <rect x="14" y="10" width="792" height="34" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="410" y="31.5" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Arithmetic Intensity (AI)  =  Useful Math Ops (FLOPs)  ÷  Bytes Moved to/from Memory
      </text>

      {/* Left: Memory-Bound Vector Add */}
      <rect x="14" y="54" width="386" height="200" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="207" y="76" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        Memory-Bound: Vector Add (FP32 = 4 B/float)
      </text>
      <text x="207" y="92" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        c[i] = a[i] + b[i]  (touch each element ONCE)
      </text>

      {/* Dataflow boxes */}
      <rect x="26" y="104" width="96" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="74" y="122" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Load a[i], b[i]</text>
      <text x="74" y="138" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">4 B + 4 B = 8 B</text>

      <line x1="122" y1="126" x2="148" y2="126" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#aiArrowDanger)" />

      <rect x="150" y="104" width="114" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="207" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">1 ADD (+)</text>
      <text x="207" y="138" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Only 1 FLOP!</text>

      <line x1="264" y1="126" x2="290" y2="126" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#aiArrowDanger)" />

      <rect x="292" y="104" width="96" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="340" y="122" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Store c[i]</text>
      <text x="340" y="138" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">+ 4 B = 12 B</text>

      {/* AI Callout */}
      <rect x="26" y="158" width="362" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="207" y="176" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        AI = 1 FLOP / 12 Bytes = 0.083 FLOP/byte
      </text>

      {/* Utilization Bars */}
      <text x="28" y="206" fontSize="9" fontWeight="700" fill="var(--danger)">Memory Bus:</text>
      <rect x="108" y="196" width="278" height="13" rx="3" fill="var(--danger)" />
      <text x="247" y="206" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">100% SATURATED (Bottleneck)</text>

      <text x="28" y="227" fontSize="9" fontWeight="700" fill="var(--text-muted)">ALU Compute:</text>
      <rect x="108" y="217" width="278" height="13" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="108" y="217" width="10" height="13" rx="2" fill="var(--warn)" />
      <text x="252" y="227" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">~99% IDLE — Starving for Data!</text>

      <text x="207" y="246" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Zero reuse: doubling GPU FLOP/s yields 0% speedup!
      </text>

      {/* Right: Compute-Bound Matrix Multiply */}
      <rect x="420" y="54" width="386" height="200" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="613" y="76" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        Compute-Bound: Matrix Multiply C = A × B (N × N, FP32)
      </text>
      <text x="613" y="92" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        C[i,j] += A[i,k] * B[k,j]  (reuse every element N×!)
      </text>

      {/* Dataflow boxes */}
      <rect x="432" y="104" width="112" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="488" y="122" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Load A, B once</text>
      <text x="488" y="138" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">O(N²) = 12N² B</text>

      <line x1="544" y1="126" x2="574" y2="126" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#aiArrowOk)" />

      <rect x="576" y="104" width="218" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="685" y="122" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Reuse Each Elem N Times!
      </text>
      <text x="685" y="138" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        N mults + N adds → 2N³ FLOPs
      </text>

      {/* AI Callout */}
      <rect x="432" y="158" width="362" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="613" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        AI = 2N³ / 12N² = N / 6  (N=1024 → 171 FLOP/B!)
      </text>

      {/* Utilization Bars */}
      <text x="434" y="206" fontSize="9" fontWeight="700" fill="var(--text-muted)">Memory Bus:</text>
      <rect x="514" y="196" width="278" height="13" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="514" y="196" width="76" height="13" rx="3" fill="var(--accent)" />
      <text x="666" y="206" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="var(--text-secondary)">Amortized by N× Reuse</text>

      <text x="434" y="227" fontSize="9" fontWeight="700" fill="var(--ok)">ALU Compute:</text>
      <rect x="514" y="217" width="278" height="13" rx="3" fill="var(--ok)" />
      <text x="653" y="227" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">100% SATURATED (Peak FLOP/s!)</text>

      <text x="613" y="246" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        &gt;2,000× higher AI than Vector Add → unleashes Tensor Cores!
      </text>
    </svg>
  );
}

function AiNumberFormatsSvg() {
  const formats = [
    {
      name: 'FP32 (Baseline)',
      bits: '32-bit',
      s: 1,
      e: 8,
      m: 23,
      range: '~10^±38',
      area: '1.0× (24² = 576)',
      tone: 'var(--text-muted)',
      note: 'Accumulators & master weights',
    },
    {
      name: 'FP16 (IEEE Half)',
      bits: '16-bit',
      s: 1,
      e: 5,
      m: 10,
      range: 'max 65,504 (narrow!)',
      area: '0.21× (11² = 121)',
      tone: 'var(--warn)',
      note: 'Needs loss scaling in training',
    },
    {
      name: 'BF16 (Brain Float)',
      bits: '16-bit',
      s: 1,
      e: 8,
      m: 7,
      range: '~10^±38 (FP32 range!)',
      area: '0.11× (8² = 64)',
      tone: 'var(--ok)',
      note: 'Drop-in AI training standard',
    },
    {
      name: 'FP8 (E4M3 / E5M2)',
      bits: '8-bit',
      s: 1,
      e: 4,
      m: 3,
      range: 'max 448 (per-tensor scale)',
      area: '0.03× (4² = 16)',
      tone: 'var(--accent)',
      note: '2× Tensor throughput vs BF16',
    },
    {
      name: 'INT4 (Quantized)',
      bits: '4-bit',
      s: 1,
      e: 0,
      m: 3,
      range: '−8..+7 (+ group scale)',
      area: '4× less HBM vs FP16',
      tone: 'var(--purple)',
      note: 'LLM decode weight compression',
    },
  ];

  const barX = 236;
  const bitW = 8.6;

  return (
    <svg
      viewBox="0 0 820 282"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Bit layout comparison of FP32, FP16, BF16, FP8, and INT4 showing sign, exponent, mantissa widths and O(M squared) multiplier area scaling"
    >
      {/* Header Legend */}
      <rect x="14" y="8" width="792" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <rect x="28" y="16" width="12" height="12" rx="2" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="45" y="26" fontSize="9.5" fontWeight="700" fill="var(--danger)">Sign (1b)</text>
      <rect x="114" y="16" width="12" height="12" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="131" y="26" fontSize="9.5" fontWeight="700" fill="var(--accent)">Exponent (Dynamic Range)</text>
      <rect x="294" y="16" width="12" height="12" rx="2" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="311" y="26" fontSize="9.5" fontWeight="700" fill="var(--ok)">Mantissa M (Precision · Mult Area ∝ (M+1)²)</text>
      <text x="794" y="26" textAnchor="end" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Range &amp; Relative Mult Area
      </text>

      {formats.map((f, idx) => {
        const y = 46 + idx * 41;
        const sW = f.s * bitW;
        const eW = f.e * bitW;
        const mW = f.m * bitW;
        return (
          <g key={f.name}>
            <rect x="14" y={y} width="792" height="35" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="24" y={y + 15} fontSize="10.2" fontWeight="700" fill={f.tone}>
              {f.name}
            </text>
            <text x="24" y={y + 28} fontSize="8.5" fill="var(--text-muted)">
              {f.bits} · {f.note}
            </text>

            {/* Sign */}
            <rect x={barX} y={y + 7} width={sW} height="21" rx="2" fill="var(--danger-soft)" stroke="var(--danger)" />
            <text x={barX + sW / 2} y={y + 21} textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--danger)">S</text>

            {/* Exponent */}
            {f.e > 0 && (
              <>
                <rect x={barX + sW + 2} y={y + 7} width={eW} height="21" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
                <text x={barX + sW + 2 + eW / 2} y={y + 21} textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {f.e}b Exp
                </text>
              </>
            )}

            {/* Mantissa / Value bits */}
            <rect
              x={barX + sW + (f.e > 0 ? eW + 4 : 2)}
              y={y + 7}
              width={mW}
              height="21"
              rx="2"
              fill={f.e > 0 ? 'var(--ok-soft)' : 'var(--purple-soft)'}
              stroke={f.e > 0 ? 'var(--ok)' : 'var(--purple)'}
            />
            <text
              x={barX + sW + (f.e > 0 ? eW + 4 : 2) + mW / 2}
              y={y + 21}
              textAnchor="middle"
              fontSize="7.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={f.e > 0 ? 'var(--ok)' : 'var(--purple)'}
            >
              {f.e > 0 ? `${f.m}b M` : '3b'}
            </text>

            {/* Right metrics */}
            <text x="532" y={y + 15} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {f.range}
            </text>
            <text x="532" y={y + 28} fontSize="8.6" fontFamily="var(--font-mono)" fill={f.tone}>
              Area: {f.area}
            </text>
          </g>
        );
      })}

      {/* Bottom Mixed-Precision Principle */}
      <rect x="14" y="253" width="792" height="23" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="410" y="268" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Mixed-Precision Rule: Multiply in BF16 / FP16 / FP8 (tiny O(M²) area) → Accumulate partial sums in FP32 (zero sum drift)
      </text>
    </svg>
  );
}

function SystolicArraySvg() {
  const rows = [0, 1];
  const cols = [0, 1];
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Weight-stationary 2x2 systolic array streaming skewed activations horizontally and accumulating partial sums vertically"
    >
      <defs>
        <marker id="arrSysA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="arrSysP" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Unified Buffer (Skewed Activations) */}
      <rect x="14" y="24" width="186" height="150" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="107" y="44" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Unified Buffer (SRAM)
      </text>
      <text x="107" y="59" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Skewed by 1 cycle / row
      </text>
      <text x="188" y="88" textAnchor="end" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        t=0: a[0,0] → t=1: a[1,0]
      </text>
      <line x1="200" y1="84" x2="254" y2="84" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrSysA)" />

      <text x="188" y="138" textAnchor="end" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        t=1: a[0,1] → t=2: a[1,1]
      </text>
      <line x1="200" y1="134" x2="254" y2="134" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrSysA)" />

      {/* Center: 2x2 Systolic MAC Grid */}
      <rect x="256" y="12" width="276" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="394" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        2×2 Weight-Stationary MXU (C = A × W)
      </text>

      {cols.map((c) => {
        const cx = 326 + c * 134;
        return (
          <g key={`top-${c}`}>
            <text x={cx} y="47" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
              psum = 0
            </text>
            <line x1={cx} y1="51" x2={cx} y2="66" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#arrSysP)" />
          </g>
        );
      })}

      {rows.map((r) =>
        cols.map((c) => {
          const x = 278 + c * 134;
          const y = 68 + r * 50;
          return (
            <g key={`pe-${r}-${c}`}>
              <rect
                x={x}
                y={y}
                width={96}
                height={32}
                rx={5}
                fill="var(--purple-soft)"
                stroke="var(--purple)"
                strokeWidth="1.4"
              />
              <text
                x={x + 48}
                y={y + 14}
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--purple)"
              >
                PE({r},{c}): W{r}{c}
              </text>
              <text
                x={x + 48}
                y={y + 26}
                textAnchor="middle"
                fontSize="8"
                fontFamily="var(--font-mono)"
                fill="var(--text-secondary)"
              >
                p += a · W{r}{c}
              </text>
              {c < 1 && (
                <line
                  x1={x + 96}
                  y1={y + 16}
                  x2={x + 132}
                  y2={y + 16}
                  stroke="var(--accent)"
                  strokeWidth="1.6"
                  markerEnd="url(#arrSysA)"
                />
              )}
              {r < 1 && (
                <line
                  x1={x + 48}
                  y1={y + 32}
                  x2={x + 48}
                  y2={y + 49}
                  stroke="var(--ok)"
                  strokeWidth="1.6"
                  markerEnd="url(#arrSysP)"
                />
              )}
            </g>
          );
        })
      )}

      {cols.map((c) => {
        const cx = 326 + c * 134;
        return (
          <g key={`bot-${c}`}>
            <line x1={cx} y1="150" x2={cx} y2="165" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#arrSysP)" />
            <text x={cx} y="179" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              Acc[{c}]: c[0,{c}], c[1,{c}]
            </text>
          </g>
        );
      })}

      {/* Right: Key Properties */}
      <rect x="548" y="12" width="258" height="174" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="677" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Why Google TPU Scales to 128×128+
      </text>
      <text x="562" y="56" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        1. Zero Register-File Crossbar
      </text>
      <text x="562" y="71" fontSize="8.8" fill="var(--text-secondary)">
        PEs pass activations &amp; partial sums (psums)
      </text>
      <text x="562" y="84" fontSize="8.8" fill="var(--text-secondary)">
        only to nearest-neighbor wires (~0.1 pJ/hop).
      </text>

      <text x="562" y="108" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        2. O(N) Reuse per Perimeter Byte
      </text>
      <text x="562" y="123" fontSize="8.8" fill="var(--text-secondary)">
        TPU v1 (256×256 = 65,536 MACs) reuses
      </text>
      <text x="562" y="136" fontSize="8.8" fill="var(--text-secondary)">
        every edge-loaded byte 256×! (TPU v2–v5p
      </text>
      <text x="562" y="149" fontSize="8.8" fill="var(--text-secondary)">
        use dual/quad 128×128 BF16 MXUs.)
      </text>
      <text x="562" y="171" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        MAC = Mult-Accum · PE = Processing Elem
      </text>
    </svg>
  );
}

function TensorCorePipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="NVIDIA Hopper H100 Tensor Core async dataflow from HBM3 via TMA into SM Shared Memory, executed by 4-warp WGMMA instructions into FP32 accumulators"
    >
      <defs>
        <marker id="tcArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Stage 1: HBM3 */}
      <rect x="14" y="20" width="136" height="142" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="82" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. Off-Chip HBM3
      </text>
      <text x="82" y="64" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        80 GB · 3.35 TB/s
      </text>
      <text x="82" y="88" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Full matrices A, B
      </text>
      <text x="82" y="103" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        stored in FP16 /
      </text>
      <text x="82" y="118" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        BF16 / FP8
      </text>
      <text x="82" y="146" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        SXM5 700W socket
      </text>

      <line x1="150" y1="91" x2="178" y2="91" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tcArr)" />

      {/* Stage 2: Async TMA */}
      <rect x="180" y="20" width="172" height="142" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="266" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. Async TMA Engine
      </text>
      <text x="266" y="60" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Tensor Memory Accelerator
      </text>
      <rect x="192" y="72" width="148" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="266" y="90" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Hardware Async 2D DMA
      </text>
      <text x="266" y="105" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        1 thread triggers entire tile copy!
      </text>
      <text x="266" y="138" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Zero warp ALU address math;
      </text>
      <text x="266" y="151" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        overlaps next tile with compute
      </text>

      <line x1="352" y1="91" x2="380" y2="91" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tcArr)" />

      {/* Stage 3: SMEM + WGMMA Tensor Core */}
      <rect x="382" y="20" width="248" height="142" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="506" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. SM Shared Memory → WGMMA
      </text>
      <text x="506" y="60" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        4 Warps (128 threads) = 1 Warp Group
      </text>
      <rect x="396" y="70" width="220" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="506" y="88" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        wgmma.mma_async.m64n256k16
      </text>
      <text x="506" y="106" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Streams B tile straight from SMEM (saves regs!)
      </text>
      <text x="506" y="138" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        4 Tensor Cores / SM × 132 SMs = 528 total
      </text>
      <text x="506" y="152" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        989 TF/s FP16 · 1,979 TF/s FP8 (dense)
      </text>

      <line x1="630" y1="91" x2="658" y2="91" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tcArr)" />

      {/* Stage 4: FP32 Accumulators */}
      <rect x="660" y="20" width="146" height="142" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="733" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        4. FP32 Accum
      </text>
      <text x="733" y="66" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        D = A × B + C
      </text>
      <text x="733" y="90" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Low-bit multiply
      </text>
      <text x="733" y="105" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        (FP16/BF16/FP8)
      </text>
      <text x="733" y="120" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--purple)">
        + FP32 accumulate
      </text>
      <text x="733" y="146" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Prevents sum drift
      </text>

      {/* Bottom Generation Strip */}
      <rect x="14" y="178" width="792" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="196" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        NVIDIA Tensor Core Evolution (Embedding Compact Matrix Engines Inside Every Programmable SM)
      </text>
      <text x="410" y="213" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Volta (2017): 4×4 FP16 MMA → Ampere (2020): BF16/TF32 + 2:4 Sparsity → Hopper (2022): FP8 + WGMMA + TMA → Blackwell (2024): FP4/FP6
      </text>
      <text x="410" y="228" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Trade-off vs. TPU: Smaller per-SM arrays stay flexible for irregular kernels (attention, MoE, sparse graphs) while matching TPU peak density on GEMM.
      </text>
    </svg>
  );
}

function FlashAttentionSramSvg() {
  return (
    <svg
      viewBox="0 0 820 255"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Standard Attention materializing N by N matrices in slow HBM versus FlashAttention tiling fused Softmax inside fast on-chip SRAM"
    >
      {/* Left: Standard Attention */}
      <rect x="14" y="14" width="384" height="226" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        Standard Attention: HBM-Bound O(N²) Traffic
      </text>

      {/* Slow HBM box */}
      <rect x="30" y="50" width="352" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="206" y="70" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Off-Chip HBM3 (80 GB · ~3.35 TB/s — SLOW)
      </text>
      <text x="206" y="88" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Q, K, V  ⇄  Write/Read S (N×N)  ⇄  Write/Read P (N×N)  →  O
      </text>

      {/* 3 separate kernel round-trips */}
      <rect x="36" y="124" width="104" height="46" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="88" y="143" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        1. S = QKᵀ
      </text>
      <text x="88" y="159" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Write N×N → HBM
      </text>

      <rect x="154" y="124" width="104" height="46" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="143" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        2. P = softmax(S)
      </text>
      <text x="206" y="159" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Read &amp; Write N×N
      </text>

      <rect x="272" y="124" width="104" height="46" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="324" y="143" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        3. O = PV
      </text>
      <text x="324" y="159" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Read N×N ← HBM
      </text>

      <text x="206" y="198" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Softmax AI ≈ 0.5 FLOP/B → Tensor Cores sit 98% IDLE!
      </text>
      <text x="206" y="218" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        At N=32K tokens, S &amp; P alone consume gigabytes of HBM traffic.
      </text>

      {/* Right: FlashAttention */}
      <rect x="422" y="14" width="384" height="226" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        FlashAttention (Dao et al., NeurIPS 2022): SRAM Tiled
      </text>

      <rect x="438" y="50" width="352" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="614" y="72" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        HBM3: Stream small blocks Qᵢ, Kⱼ, Vⱼ once → Write Oᵢ once
      </text>

      {/* Fast on-chip SRAM fused kernel */}
      <rect x="438" y="100" width="352" height="86" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="614" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        On-Chip SM SRAM (~20 MB total · ~19+ TB/s — FAST!)
      </text>
      <text x="614" y="140" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Sᵢⱼ = Qᵢ Kⱼᵀ  (stays in registers / SMEM!)
      </text>
      <text x="614" y="157" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        2. Online Softmax Rescale (running max mᵢ &amp; sum ℓᵢ)
      </text>
      <text x="614" y="174" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Accumulate Oᵢ += P̃ᵢⱼ Vⱼ  (S &amp; P NEVER touch HBM!)
      </text>

      <text x="614" y="206" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Exact Math · O(N) Memory · 3–5× Faster Wall-Clock!
      </text>
      <text x="614" y="224" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Raises Arithmetic Intensity above the Roofline ridge into Compute-Bound!
      </text>
    </svg>
  );
}

export const tensorCoresAndRooflineTopic: Topic = {
  id: 'tensor-cores-and-roofline',
  number: '7.3',
  title: 'Tensor Cores, Systolic Arrays & the Roofline Model',
  summary:
    'Why dense matrix multiplication dominates AI hardware, how Google TPU systolic arrays and NVIDIA Tensor Cores achieve O(N) operand reuse, Williams et al.’s Roofline Model, LLM decode vs. prefill bottlenecks, and FlashAttention SRAM tiling.',
  status: 'ready',
  sections: [
    {
      id: 'tensor-cores-and-systolic-arrays',
      number: '7.3.1',
      title: 'Matrix Multiplication Dominance, Systolic Arrays & Tensor Cores',
      depth: 'mechanism',
      summary:
        'Why GEMM scales arithmetic intensity as O(N), how Google’s TPU weight-stationary systolic array eliminates register-file energy bottlenecks, and how NVIDIA Tensor Cores execute mixed-precision MMA instructions.',
      prerequisites: [
        'Topics 7.1–7.2 (SIMD Lanes & GPU SM Microarchitecture)',
        'Chapter 5 (DRAM & HBM Bandwidth Limits)',
      ],
      terms: [
        'memory-bound',
        'compute-bound',
        'Arithmetic Intensity',
        'GEMM',
        'Systolic Array',
        'Google TPU',
        'weight-stationary',
        'MAC',
        'Tensor Core',
        'MMA',
        'WGMMA',
        'BF16',
        'FP8',
      ],
      slides: [
        {
          id: 'compute-vs-memory-bound-arithmetic-intensity',
          title: 'Compute-Bound vs. Memory-Bound: What Is Arithmetic Intensity?',
          subtitle:
            'Before optimizing any CPU or GPU kernel, measure how many math operations you squeeze out of every byte fetched from memory.',
          tag: 'Core Intuition',
          takeaway:
            'Arithmetic Intensity (FLOPs ÷ Bytes moved) separates memory-starved kernels like Vector Add (0.083 FLOP/byte) from compute-saturating kernels like Matrix Multiply (reusing each loaded value N times).',
          visual: <ArithmeticIntensityIntuitionSvg />,
          terms: ['Arithmetic Intensity', 'memory-bound', 'compute-bound', 'Vector Add', 'Matrix Multiply', 'data reuse'],
          notes: (
            <>
              <p>
                Modern processors can compute far faster than memory can feed them. To predict whether a kernel
                is limited by math hardware (<strong>compute-bound</strong>) or by memory transfers (
                <strong>memory-bound</strong>), computer architects compute a single ratio called{' '}
                <strong>Arithmetic Intensity (AI)</strong>:
              </p>
              <MathFormula
                display
                tex="\text{Arithmetic Intensity (AI)} = \frac{\text{Total Floating-Point Operations (FLOPs)}}{\text{Total Bytes Transferred to/from Memory}}"
              />
              <p>
                Compare two everyday array kernels running on 32-bit floats (4 bytes each):
              </p>
              <ul>
                <li>
                  <strong>Vector Add (<code>c[i] = a[i] + b[i]</code>) — Starves the ALUs:</strong> For every
                  index <code>i</code>, the processor reads <code>a[i]</code> (4 B), reads <code>b[i]</code>{' '}
                  (4 B), performs <strong>1 floating-point add</strong> (1 FLOP), and writes <code>c[i]</code>{' '}
                  (4 B). That is <strong>12 bytes moved for 1 FLOP</strong> →{' '}
                  <MathFormula tex="\text{AI} = \frac{1}{12} \approx 0.083\text{ FLOP/byte}" />. Even on a fast
                  1 TB/s memory bus, Vector Add tops out at just <code>83 GFLOP/s</code> — leaving over{' '}
                  <strong>99%</strong> of a modern GPU’s ALUs completely idle!
                </li>
                <li>
                  <strong>Matrix Multiply (<code>C = A × B</code>, <MathFormula tex="N \times N" />) — Feeds the
                  ALUs:</strong> Every element <code>A[i,k]</code> loaded from memory is multiplied against an
                  entire row of <code>B</code> (<strong>reused <MathFormula tex="N" /> times</strong>), and every{' '}
                  <code>B[k,j]</code> is reused across <MathFormula tex="N" /> outputs. Moving{' '}
                  <MathFormula tex="3N^2 \times 4 = 12N^2" /> bytes unlocks <MathFormula tex="2N^3" /> FLOPs →{' '}
                  <MathFormula tex="\text{AI} = \frac{N}{6}\text{ FLOP/byte}" />. At{' '}
                  <MathFormula tex="N = 1024" />, AI jumps to <strong>171 FLOP/byte</strong> — over{' '}
                  <strong>2,000×</strong> higher than Vector Add!
                </li>
              </ul>
              <Callout kind="invariant" title="Why This Single Metric Guides Every Optimization">
                If a kernel is <strong>memory-bound</strong> (low AI), buying faster ALUs or unrolling math does
                nothing — you must move <em>fewer bytes</em> (kernel fusion, cache/SRAM tiling, quantization).
                Only once data reuse pushes a kernel into the <strong>compute-bound</strong> regime (high AI) do
                dedicated matrix engines like Tensor Cores and Systolic Arrays shine!
              </Callout>
            </>
          ),
        },
        {
          id: 'why-gemm-dominates-ai',
          title: 'Why GEMM, SRAM Tiling & Hong–Kung’s Ω(N³/√M) Lower Bound Rule AI Silicon',
          subtitle:
            'Moving 2 bytes from off-chip HBM burns ~100× more energy than multiplying them — and Hong & Kung (1981) proved SRAM tiling achieves the information-theoretic I/O optimum.',
          tag: 'Worked Derivation',
          takeaway:
            'Off-chip HBM fetches burn ~100× more energy than FP16 MACs — Hong & Kung (1981) proved any MatMul algorithm needs Ω(N³/√M) slow-memory I/O, which B×B SRAM tiling (B = Θ(√M)) matches exactly.',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <Derivation
                  title="Energy Physics, SRAM Tiling & Hong–Kung Red-Blue Pebble Game Lower Bound"
                  steps={[
                    {
                      label: 'Post-Dennard energy wall (Horowitz, ISSCC 2014)',
                      tex: 'E_{\\text{FP16 MAC}} \\approx 0.4\\text{–}1\\text{ pJ} \\quad\\ll\\quad E_{\\text{HBM fetch (2 B)}} \\approx 50\\text{–}200\\text{ pJ}',
                      note: 'Data movement dominates chip power by ~100×. Hardware MUST reuse every fetched byte dozens to hundreds of times on-chip.',
                    },
                    {
                      label: 'Dense FP16 GEMM (C = A × B, N × N matrices, 2 B per element)',
                      tex: '\\text{AI}_{\\text{GEMM, FP16}}(N) = \\frac{2N^3\\text{ FLOPs}}{3N^2 \\times 2\\text{ B}} = \\frac{N}{3}\\text{ FLOP/byte} = O(N)',
                      note: 'Halving element width from FP32 (N/6) to FP16 (N/3) doubles AI! At N = 4096, ideal FP16 AI ≈ 1,365 FLOP/byte.',
                    },
                    {
                      label: 'Real matrices exceed SRAM → tile into (B_M × B_K) × (B_K × B_N) FP16 blocks',
                      tex: '\\text{AI}_{\\text{tile, FP16}} = \\frac{2 B_M B_N B_K\\text{ FLOPs}}{2\\text{ B}\\cdot(B_M B_K + B_K B_N)} = \\frac{B_M B_N}{B_M + B_N}\\text{ FLOP/byte}',
                      note: 'Specifically assumes 2-byte FP16/BF16 so the factor of 2 in 2 FLOPs/MAC cancels 2 B/elem, and the inner dimension B_K cancels!',
                    },
                    {
                      label: 'Hong & Kung (STOC 1981) Red-Blue Pebble Game Lower Bound for SRAM Capacity M',
                      tex: 'Q_{\\text{I/O}} = \\Omega\\!\\left(\\frac{N^3}{\\sqrt{M}}\\right) \\implies \\text{Max AI} = O(\\sqrt{M}) \\quad\\text{at optimal tile } B = \\Theta(\\sqrt{M/3})',
                      note: 'No loop reordering or schedule can transfer fewer than Ω(N³/√M) words between slow HBM (blue pebbles) and fast M-word SRAM (red pebbles); square SRAM tiles achieve this bound tightly!',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)', padding: '0.5rem 0.75rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--purple)' }}>Why SRAM Size <MathFormula tex="M" /> Dictates Chip Area:</strong>{' '}
                  At <MathFormula tex="B_M = B_N = 128" />, <MathFormula tex="\text{AI}_{\text{tile}} = 64" /> FLOP/B; doubling tile edge to{' '}
                  <MathFormula tex="256" /> (<MathFormula tex="4\times" /> SRAM <MathFormula tex="M" />) doubles <MathFormula tex="\text{AI}_{\text{tile}} = 128" /> FLOP/B, directly reflecting the{' '}
                  <MathFormula tex="\sqrt{M}" /> Red-Blue Pebble scaling law.
                </div>
              </Fragment>
            </div>
          ),
          terms: ['GEMM', 'im2col', '2N^3 FLOPs', 'O(N) reuse', 'SRAM tiling', 'Red-Blue Pebble Game', 'Hong & Kung Ω(N^3/√M)', 'data movement energy'],
          notes: (
            <>
              <p>
                In 2014, Mark Horowitz quantified the defining energy law of modern silicon: an FP16
                multiply-add in advanced CMOS burns roughly <strong>~0.4–1 pJ</strong>, whereas fetching two
                bytes from off-chip DRAM/HBM burns <strong>~50–200 pJ</strong> — over two orders of magnitude
                more energy!
              </p>
              <p>
                Unlike Vector Add (constant <MathFormula tex="O(1)" /> reuse: <code>0.083 FLOP/B</code> in FP32,{' '}
                <code>0.17 FLOP/B</code> in FP16), deep learning workloads — Transformer linear projections,
                MLPs, and even 2D CNN convolutions lowered via <strong><code>im2col</code></strong> (<em>image-to-column</em>,
                which rearranges sliding image patches into matrix columns so convolutions execute as dense
                matrix multiplies) — cast &gt;90% of their math as <strong>General Matrix-Matrix Multiplication
                (GEMM)</strong>.
              </p>
              <Callout kind="research" title="Hong &amp; Kung (STOC 1981): Why SRAM Tiling Is Provably I/O-Optimal">
                In their classic <strong>Red-Blue Pebble Game</strong>, Jia-Wei Hong and H. T. Kung modeled fast
                on-chip SRAM as <MathFormula tex="M" /> <em>red pebbles</em> and slow off-chip HBM/DRAM as unlimited{' '}
                <em>blue pebbles</em>. By Loomis–Whitney geometric projection bounds on the <MathFormula tex="N^3" />{' '}
                multiply-add DAG, between any two checkpoints using <MathFormula tex="M" /> red pebbles a schedule can
                retire at most <MathFormula tex="O(M^{3/2})" /> FLOPs per <MathFormula tex="M" /> slow-memory transfers —
                proving a strict lower bound of <MathFormula tex="Q_{\text{I/O}} = \Omega(N^3 / \sqrt{M})" /> words!
                Partitioning matrices into <MathFormula tex="B \times B" /> tiles with <MathFormula tex="3B^2 \le M" />{' '}
                hits <MathFormula tex="\Theta(N^3/\sqrt{M})" /> I/O up to constants, explaining why every GPU, TPU, and
                CUTLASS kernel relies on hierarchical register/SMEM tiling.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Computing’s Energy Problem (and What We Can Do About It)',
              authors: 'Mark Horowitz',
              venue: 'IEEE ISSCC',
              year: 2014,
            },
            {
              label: 'I/O Complexity: The Red-Blue Pebble Game',
              authors: 'Jia-Wei Hong and H. T. Kung',
              venue: 'ACM STOC',
              year: 1981,
            },
          ],
        },
        {
          id: 'ai-number-formats-and-area',
          title: 'Number Formats for AI: FP32, FP16, BF16, FP8 & O(M²) Multiplier Area',
          subtitle:
            'Why AI silicon abandoned 32-bit multipliers for BF16/FP8 multiply + FP32 accumulate — and why INT4 quantization unlocks 4× faster LLM decoding.',
          tag: 'Numeric Representation',
          takeaway:
            'Multiplier area scales quadratically with mantissa bits O(M²): BF16 keeps FP32’s exact 8-bit exponent (no gradient overflow!) while shrinking mantissa 23→7 bits for ~9× smaller multipliers.',
          visual: <AiNumberFormatsSvg />,
          terms: ['FP32', 'FP16', 'BF16', 'FP8', 'INT4', 'mixed precision', 'mantissa O(M^2)', 'loss scaling'],
          notes: (
            <>
              <p>
                Every floating-point number is encoded as{' '}
                <MathFormula tex="(-1)^S \times (1.\text{Mantissa}) \times 2^{\text{Exponent} - \text{bias}}" />.
                The <strong>exponent width</strong> controls <em>dynamic range</em> (largest/smallest
                representable numbers), while the <strong>mantissa width <MathFormula tex="M" /></strong>{' '}
                controls <em>precision</em> (significant digits).
              </p>
              <ul>
                <li>
                  <strong>Why Multiplier Area Scales as <MathFormula tex="O(M^2)" />:</strong> A hardware
                  floating-point multiplier computes the integer product of two <MathFormula tex="(M+1)" />-bit
                  significands (including the implicit leading 1). Binary array/Wallace-tree multiplier gates
                  and energy scale quadratically as <MathFormula tex="(M+1)^2" />: shrinking from{' '}
                  <strong>FP32</strong> (<MathFormula tex="24^2 = 576" />) to <strong>BF16</strong> (
                  <MathFormula tex="8^2 = 64" />) cuts multiplier silicon area by <strong>~9×</strong>!
                </li>
                <li>
                  <strong>Why BF16 Beat FP16 for Deep Learning Training:</strong> IEEE <strong>FP16</strong>{' '}
                  only has 5 exponent bits (max value <code>65,504</code>, min normal{' '}
                  <code>6.1 × 10⁻⁵</code>), so training gradients frequently overflow to <code>Inf</code> or
                  underflow to <code>0</code> unless engineers add fragile <em>dynamic loss scaling</em>.{' '}
                  <strong>BF16 (Brain Float 16)</strong> keeps FP32’s exact 8-bit exponent (range{' '}
                  <code>~10^±38</code>) and simply truncates the lower 16 mantissa bits — making conversion
                  between FP32 and BF16 a trivial bit-shift!
                </li>
                <li>
                  <strong>Mixed-Precision Accumulation &amp; Inference Quantization:</strong> Tensor Cores and
                  TPUs multiply inputs in low precision (<strong>BF16 / FP16 / FP8</strong>) for maximum density,
                  but accumulate partial sums in <strong>FP32</strong> so thousands of tiny dot-product terms
                  never vanish into rounding noise. For memory-bound LLM inference, <strong>INT4</strong>{' '}
                  (4-bit group-quantized weights) shrinks HBM weight reads by <strong>4× vs. FP16</strong>!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'systolic-arrays-and-tensor-cores',
          title: 'Google TPU Weight-Stationary Systolic Arrays & 2×2 Cycle Trace',
          subtitle:
            'Eliminating per-instruction register-file energy by wiring thousands of Multiply-Accumulate (MAC) units into a rhythmic 2D mesh.',
          tag: 'Systolic Architecture',
          takeaway:
            'Skewing input rows by 1 cycle per row lets activations and partial sums meet at the exact Processing Element (PE) every clock tick — zero intermediate register-file reads or writes.',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <SystolicArraySvg />
              </Fragment>
              <Fragment index={1}>
                <StateTrace
                  title="Worked 4-Cycle Trace: 2×2 Matrix Multiply C = A × W (Weight-Stationary MXU)"
                  columns={['Hardware Unit', 'Active Computation / Output', 'Change']}
                  steps={[
                    {
                      label: 't = 0 (Row 0 enters)',
                      summary: 'a[0,0] enters PE(0,0) from the Unified Buffer; Row 1 is skewed by 1 cycle so PE(1,0) waits.',
                      state: {
                        'PE(0,0) [holds W00]': 'p00 = 0 + a[0,0]·W00 (passes a[0,0] → right, p00 ↓ down)',
                        'PE(0,1) [holds W01]': 'idle (waiting for a[0,0] hop)',
                        'PE(1,0) [holds W10]': 'idle (skewed 1 cycle)',
                        'PE(1,1) [holds W11]': 'idle',
                        'Outputs Acc[0], Acc[1]': '— , —',
                      },
                    },
                    {
                      label: 't = 1 (First dot product completes!)',
                      summary: 'a[0,1] arrives at PE(1,0) on the exact tick p00 arrives from above → c[0,0] finishes!',
                      status: 'ok',
                      state: {
                        'PE(0,0) [holds W00]': 'p10 = 0 + a[1,0]·W00 (next row enters!)',
                        'PE(0,1) [holds W01]': 'p01 = 0 + a[0,0]·W01 (got a[0,0] from PE(0,0)!)',
                        'PE(1,0) [holds W10]': 'p00 + a[0,1]·W10 = a[0,0]W00 + a[0,1]W10 = c[0,0]!',
                        'PE(1,1) [holds W11]': 'idle (waiting for a[0,1] & p01)',
                        'Outputs Acc[0], Acc[1]': 'Acc[0] ← c[0,0] ✓ , —',
                      },
                    },
                    {
                      label: 't = 2 (Full wavefront active)',
                      summary: 'Skewed inputs meet partial sums at BOTH bottom PEs: c[1,0] and c[0,1] emerge simultaneously!',
                      status: 'ok',
                      state: {
                        'PE(0,0) [holds W00]': 'drain / next batch',
                        'PE(0,1) [holds W01]': 'p11 = 0 + a[1,0]·W01 (passes p11 ↓ down)',
                        'PE(1,0) [holds W10]': 'p10 + a[1,1]·W10 = a[1,0]W00 + a[1,1]W10 = c[1,0]!',
                        'PE(1,1) [holds W11]': 'p01 + a[0,1]·W11 = a[0,0]W01 + a[0,1]W11 = c[0,1]!',
                        'Outputs Acc[0], Acc[1]': 'Acc[0] ← c[1,0] ✓ , Acc[1] ← c[0,1] ✓',
                      },
                    },
                    {
                      label: 't = 3 (Final output drains)',
                      summary: 'a[1,1] hops right from PE(1,0) and meets p11 from PE(0,1) → final element c[1,1] completes!',
                      status: 'ok',
                      state: {
                        'PE(0,0) [holds W00]': 'drain / next batch',
                        'PE(0,1) [holds W01]': 'drain / next batch',
                        'PE(1,0) [holds W10]': 'drain / next batch',
                        'PE(1,1) [holds W11]': 'p11 + a[1,1]·W11 = a[1,0]W01 + a[1,1]W11 = c[1,1]!',
                        'Outputs Acc[0], Acc[1]': 'done , Acc[1] ← c[1,1] ✓',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          terms: ['Systolic Array', 'Google TPU', 'MXU', 'MAC', 'Processing Element (PE)', 'partial sums (psums)', 'Unified Buffer', 'weight-stationary'],
          notes: (
            <>
              <p>
                Even on a GPU SM with 128 FP32 CUDA cores, executing 128 FMAs per cycle requires reading{' '}
                <strong>3 operands + writing 1 result = 4 register-file accesses per FMA</strong> (512 × 32-bit
                reads/writes per cycle per SM!). Scaling to tens of thousands of multipliers makes a central
                register-file SRAM crossbar consume more power and die area than the multipliers themselves.
              </p>
              <p>
                Google’s <strong>TPU v1 (Jouppi et al., ISCA 2017)</strong> solved this with a{' '}
                <strong>weight-stationary systolic Matrix Multiply Unit (MXU)</strong> (originally 256×256 =
                65,536 <strong>MAC</strong> [Multiply-Accumulate] <strong>Processing Elements [PEs]</strong>;
                TPU v2/v3/v4/v5p use dual or quad 128×128 BF16 MXUs for higher utilization on smaller shapes):
              </p>
              <ul>
                <li>
                  Weights are pre-loaded and held stationary inside each PE.
                </li>
                <li>
                  Activations stream left-to-right from the on-chip <strong>Unified Buffer</strong> (SRAM),
                  skewed by 1 cycle per row so diagonal wavefronts line up.
                </li>
                <li>
                  <strong>Partial sums (psums)</strong> flow top-to-bottom from PE to PE into 32-bit accumulators
                  at the bottom edge. Zero intermediate products ever touch a register file — every byte loaded
                  at the perimeter is reused <strong>128–256 times</strong>!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'In-Datacenter Performance Analysis of a Tensor Processing Unit',
              authors: 'Norman P. Jouppi, Cliff Young, Nishant Patil, David Patterson, et al.',
              venue: 'ISCA',
              year: 2017,
            },
          ],
        },
        {
          id: 'nvidia-tensor-cores-wgmma-tma',
          title: 'NVIDIA Tensor Cores: MMA, WGMMA & Async TMA',
          subtitle:
            'Instead of one monolithic systolic array, NVIDIA embeds compact programmable matrix engines directly inside every SM and feeds them via asynchronous hardware DMA.',
          tag: 'GPU Matrix Engines',
          takeaway:
            'Hopper’s TMA (async hardware DMA) + WGMMA (4-warp asynchronous matrix instructions reading directly from SMEM) overlap HBM fetches with 989 TFLOP/s FP16 / 1,979 TFLOP/s FP8 Tensor Core compute.',
          visual: <TensorCorePipelineSvg />,
          terms: ['Tensor Core', 'MMA', 'WGMMA', 'm64n256k16', 'TMA', 'SXM5', 'FP32 accumulate'],
          notes: (
            <>
              <p>
                While a Google TPU dedicates massive die area to monolithic 128×128 systolic MXUs, NVIDIA keeps
                GPUs general-purpose by embedding <strong>4 compact Tensor Cores inside every SM</strong> (132
                SMs × 4 = 528 Tensor Cores on an H100 <strong>SXM5</strong> — the 700 W datacenter mezzanine
                socket form factor offering higher power and NVLink bandwidth than PCIe cards).
              </p>
              <ul>
                <li>
                  <strong>MMA → WGMMA (Warp-Group Matrix Multiply-Accumulate):</strong> Early Volta/Ampere Tensor
                  Cores executed <strong>MMA</strong> instructions cooperatively across 1 warp (32 threads),
                  requiring all matrix tiles to live in precious SM registers. Hopper introduced{' '}
                  <strong><code>WGMMA</code></strong> spanning a <strong>4-warp group (128 threads)</strong>{' '}
                  — e.g., <code>m64n256k16</code> multiplies a <code>64×16</code> tile by a <code>16×256</code>{' '}
                  tile — reading operand <code>B</code> directly out of Shared Memory (SMEM) asynchronously while
                  accumulating into <strong>FP32</strong> registers!
                </li>
                <li>
                  <strong>Tensor Memory Accelerator (TMA):</strong> On older GPUs, threads burned instruction
                  issue slots computing 2D address bounds and issuing vector loads from HBM to SMEM. Hopper’s{' '}
                  <strong>TMA</strong> is a dedicated hardware async copy engine: a <em>single</em> thread fires
                  one descriptor and hardware streams entire multidimensional tiles from HBM3 into SMEM in the
                  background while Tensor Cores compute the previous tile!
                </li>
                <li>
                  <strong>Dense Peak Throughput (H100 SXM5):</strong> <strong>989 TFLOP/s</strong> dense FP16/BF16
                  and <strong>1,979 TFLOP/s</strong> dense FP8 (2× higher with 2:4 structured sparsity).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'NVIDIA H100 Tensor Core GPU Architecture Whitepaper',
              authors: 'NVIDIA Corporation',
              year: 2022,
            },
          ],
        },
        {
          id: 'gemm-tensor-core-check',
          title: 'Retrieval Check: AI Number Formats & Matrix Tiling',
          subtitle: 'Verify why BF16 dominates AI training silicon and how SRAM tile size sets Arithmetic Intensity.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You are designing a new AI training accelerator and choosing the matrix multiplier’s input precision. You need FP32-like dynamic range to avoid gradient overflow/underflow without fragile loss scaling, while maximizing MAC density per mm²."
              prompt="Which numeric format + accumulation strategy achieves this, and why?"
              options={[
                {
                  id: 'a',
                  label: 'IEEE FP16 (5-bit exponent, 10-bit mantissa) inputs with FP16 accumulation',
                  detail: '5-bit exponent caps values at 65,504 (frequent overflow) and FP16 accumulation loses small gradient updates',
                },
                {
                  id: 'b',
                  label: 'BF16 (8-bit exponent, 7-bit mantissa) inputs with FP32 accumulation',
                  detail: 'Matches FP32’s exact ~10^±38 dynamic range while cutting O(M²) multiplier area ~9× vs. FP32 (8² vs. 24²)',
                },
                {
                  id: 'c',
                  label: 'Pure FP32 (8-bit exponent, 23-bit mantissa) multiply and accumulate',
                  detail: 'Burns ~9× larger multiplier silicon area and 2× higher HBM traffic than BF16',
                },
                {
                  id: 'd',
                  label: 'INT4 weights and INT4 accumulation during backpropagation',
                  detail: 'INT4 excels for memory-bound inference decode weights, not high-dynamic-range training gradients',
                },
              ]}
              correctId="b"
              explanation="Multiplier silicon area scales quadratically with significand width O((M+1)²). BF16 keeps FP32’s exact 8-bit exponent (preserving ~10^±38 dynamic range so training converges without loss scaling) while trimming mantissa from 23 bits to 7 bits — shrinking multiplier area from 24² = 576 down to 8² = 64 (~9× smaller!), while FP32 accumulation prevents rounding drift across long dot products."
            />
          ),
          terms: ['BF16', 'FP16', 'FP32 accumulate', 'O(M^2) multiplier area', 'dynamic range'],
          notes: (
            <p>
              Quick mental check on GEMM SRAM tiling too: for an FP16/BF16 square tile{' '}
              <MathFormula tex="B_M = B_N = 128" />,{' '}
              <MathFormula tex="\text{AI}_{\text{tile}} = \frac{128 \times 128}{128 + 128} = 64\text{ FLOP/byte}" />.
              Doubling tile width to <code>256×256</code> doubles Arithmetic Intensity to <code>128 FLOP/byte</code>{' '}
              (provided the larger tile still fits inside SM Shared Memory!).
            </p>
          ),
        },
      ],
    },
    {
      id: 'roofline-and-flashattention',
      number: '7.3.2',
      title: 'The Roofline Model, LLM Decode vs. Prefill & FlashAttention SRAM Tiling',
      depth: 'sota',
      summary:
        'Applying Williams et al.’s Roofline Model to diagnose why batch=1 LLM autoregressive decoding sits below 1% of Tensor Core peak while prefill saturates compute — and how FlashAttention fuses Attention inside SM SRAM.',
      prerequisites: [
        'Section 7.3.1 (GEMM Reuse, Systolic Arrays & Tensor Cores)',
        'Section 7.2.2 (GPU Shared Memory & HBM Bandwidth)',
      ],
      terms: [
        'Roofline Model',
        'Arithmetic Intensity',
        'ridge point',
        'memory-bandwidth bound',
        'compute bound',
        'LLM decode',
        'LLM prefill',
        'KV cache',
        'FlashAttention',
        'online softmax',
        'IO-aware',
      ],
      slides: [
        {
          id: 'roofline-model-derivation',
          title: 'The Roofline Model & Why LLM Decode vs. Prefill Live in Opposite Regimes',
          subtitle:
            'Two hardware numbers — Peak FLOP/s and Peak HBM Bandwidth — determine the exact performance ceiling of every kernel.',
          tag: 'Worked Derivation',
          takeaway:
            'Batch=1 LLM decode is a memory-bound GEMV (~1 FLOP/B vs. H100’s 295 FLOP/B ridge), whereas prefill (B ≥ 512) is compute-bound GEMM — Splitwise (ISCA 2024) disaggregates them onto specialized GPU pools.',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <Derivation
                  title="Williams et al. (CACM 2009) Roofline Bound Applied to LLM Inference on H100 SXM5 (80 GB)"
                  steps={[
                    {
                      label: 'Define Arithmetic Intensity (AI) and the Roofline Performance Ceiling',
                      tex: '\\text{AI} = \\frac{\\text{FLOPs}}{\\text{Bytes from HBM}}, \\qquad P_{\\text{max}}(\\text{AI}) = \\min\\!\\big(P_{\\text{peak}},\\; \\text{AI} \\times \\text{BW}_{\\text{HBM}}\\big)',
                      note: 'If AI < Ridge Point, performance scales linearly with HBM bandwidth. If AI ≥ Ridge Point, performance hits the flat Peak Compute roof.',
                    },
                    {
                      label: 'Compute the H100 SXM5 Ridge Point (989 TFLOP/s FP16, 3.35 TB/s HBM3)',
                      tex: '\\text{AI}^*_{\\text{H100}} = \\frac{989 \\times 10^{12}\\text{ FLOP/s}}{3.35 \\times 10^{12}\\text{ B/s}} \\approx 295.2\\text{ FLOP/byte}',
                      note: 'Every single byte fetched from HBM3 must drive ~295 FP16 FLOPs just to keep H100’s Tensor Cores fed!',
                    },
                    {
                      label: 'LLM Autoregressive Decode (batch = 1, Matrix-Vector Multiply = GEMV)',
                      tex: '\\text{AI}_{\\text{decode}(b=1)} = \\frac{2 \\cdot d_{\\text{in}} d_{\\text{out}}}{2\\text{ B} \\cdot d_{\\text{in}} d_{\\text{out}}} \\approx 1.0\\text{ FLOP/byte} \\ll 295.2',
                      note: 'On 1× 80 GB H100 serving a 30B FP16 model (~60 GB weights + KV cache), emitting 1 token streams all 60 GB from HBM for ~60 GFLOPs (0.34% of Peak!) → latency floor ≈ 60 GB / 3.35 TB/s ≈ 18 ms/token. (A 70B FP16 model [~140 GB] requires 2× H100 Tensor Parallelism [6.7 TB/s → ~21 ms/tok] or INT4 quantization [~35 GB] to fit on 1× H100!)',
                    },
                    {
                      label: 'LLM Prefill / Batched Training (B = 512 tokens × W = GEMM) + KV-Cache Traffic',
                      tex: '\\text{AI}_{\\text{prefill}(B=512)} \\approx B = 512 > 295.2, \\qquad \\text{Bytes}_{\\text{KV/step}} = 2 L n_{\\text{kv}} d_h \\cdot S \\cdot B \\cdot b',
                      note: 'Reusing weights across B = 512 prompt tokens flips Prefill into Compute-Bound Tensor Core saturation; during long-context decode (large S or B), reading the cached Keys & Values (KV cache) from HBM adds a second bandwidth bottleneck!',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)', padding: '0.5rem 0.75rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--ok)' }}>Systems Extension — Splitwise (Patel et al., ISCA 2024):</strong>{' '}
                  Colocating Prefill and Decode on the same GPU causes Prefill’s compute bursts to spike Decode tail latency (TPOT). Splitwise{' '}
                  <strong>disaggregates</strong> Prefill onto high-FLOP machines (H100 SXM) and streams only the layer-by-layer KV cache over NVLink/InfiniBand RDMA to HBM-optimized Decode machines (A100/H100 NVL or L40S), eliminating phase interference!
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Roofline Model', 'ridge point', '295 FLOP/byte', 'LLM decode GEMV', 'LLM prefill GEMM', 'KV cache', 'Splitwise disaggregation', 'MFU'],
          notes: (
            <>
              <p>
                This four-line derivation is arguably the single most important systems insight in modern AI
                infrastructure. Both <strong>LLM Prefill</strong> (processing the user’s entire prompt in
                parallel) and <strong>LLM Autoregressive Decode</strong> (generating output tokens one at a time)
                multiply by the <em>exact same</em> model weights — yet they sit on opposite sides of the Roofline:
              </p>
              <ul>
                <li>
                  <strong>Decode (<code>batch = 1</code>) is General Matrix-Vector Multiply (GEMV):</strong>{' '}
                  Reading a 2-byte FP16 weight performs only 2 FLOPs (1 multiply + 1 add) →{' '}
                  <MathFormula tex="\text{AI} \approx 1\text{ FLOP/byte}" />. Doubling GPU Peak FLOP/s gives{' '}
                  <strong>zero</strong> speedup! Production serving engines accelerate decode via: (1){' '}
                  <strong>Weight quantization</strong> (FP16 → INT4/FP8 cuts weight HBM bytes 2–4×), (2){' '}
                  <strong>Continuous batching</strong> (dynamically inserting new requests into free batch slots
                  so weight matrices are amortized across <MathFormula tex="B" /> concurrent users), and (3){' '}
                  <strong>Speculative decoding</strong> (a tiny draft model proposes <MathFormula tex="k" />{' '}
                  tokens that the large model verifies in one parallel, higher-AI forward pass).
                </li>
                <li>
                  <strong>The KV-Cache Second Bottleneck:</strong> To avoid recomputing attention over all prior
                  prompt tokens at every decode step, Transformers store every layer’s past Key and Value vectors
                  in HBM as the <strong>KV Cache</strong> (size{' '}
                  <MathFormula tex="2 \cdot L \cdot n_{\text{kv}} \cdot d_h \cdot S \cdot B \cdot b" /> bytes for{' '}
                  <MathFormula tex="L" /> layers, <MathFormula tex="n_{\text{kv}}" /> KV heads, head dim{' '}
                  <MathFormula tex="d_h" />, sequence length <MathFormula tex="S" />, batch <MathFormula tex="B" />,
                  and <MathFormula tex="b" /> bytes/elem). At long contexts (32K–128K tokens) or large{' '}
                  <MathFormula tex="B" />, streaming the KV cache from HBM every token rivals or exceeds reading
                  the model weights!
                </li>
                <li>
                  <strong>Prefill / Large-Batch Training is GEMM:</strong> Processing{' '}
                  <MathFormula tex="B \ge 512" /> tokens pushes AI past 295 FLOP/byte, maximizing{' '}
                  <strong>MFU (Model FLOPs Utilization</strong> = achieved FLOP/s ÷ peak hardware FLOP/s).
                </li>
                <li>
                  <strong>Prefill/Decode Disaggregation (Splitwise, Patel et al., ISCA 2024):</strong> Because
                  compute-heavy Prefill steps interrupt latency-sensitive Decode steps in shared continuous batchers,
                  production clusters (DistServe, Splitwise, Dynamo) decouple Prefill GPUs (sized for TTFT / Tensor Core FLOP/s)
                  from Decode GPUs (sized for TPOT / HBM bandwidth &amp; capacity) and pipeline KV-cache transfers
                  asynchronously across fast interconnects.
                </li>
              </ul>
              <Callout kind="production" title="Worked LLaMA-3 70B HBM Sizing, AllReduce Math &amp; Nsight Roofline">
                <strong>Apply-Tomorrow Cluster Sizing (LLaMA-3 70B GQA, FP16):</strong> Weights consume{' '}
                <code>70.6B × 2 B ≈ 141 GB</code> (exceeds 1× 80 GB H100; requires ≥2× H100 Tensor Parallelism). With
                Grouped-Query Attention (<code>L=80</code> layers, <code>n_kv=8</code> KV heads, <code>d_h=128</code>),
                each cached token uses <code>2 × 80 × 8 × 128 × 2 B = 320 KiB/tok</code>; at <code>S=8,192</code>{' '}
                context and <code>B=32</code> concurrent users, the KV cache alone demands{' '}
                <code>320 KiB × 8,192 × 32 = 80 GiB</code>! Under Tensor Parallelism, each layer also incurs Ring{' '}
                AllReduce communication latency{' '}
                <MathFormula tex="T_{\text{Ring}} = 2\frac{N-1}{N}\frac{M}{\text{BW}} + 2(N-1)\alpha" /> (validated
                with <code>NCCL_DEBUG=INFO</code> and <code>nvidia-smi topo -m</code>).{' '}
                <strong>Kernel Profiling:</strong> Run <code>ncu --set full</code> to plot your kernel onto the hardware
                Roofline, and check <code>nsys</code> plus <code>dcgmi dmon</code> if PCIe copies (~64 GB/s) or launch
                gaps dominate.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Roofline: An Insightful Visual Performance Model for Multicore Architectures',
              authors: 'Samuel Williams, Andrew Waterman, and David Patterson',
              venue: 'Communications of the ACM (CACM)',
              year: 2009,
            },
            {
              label: 'Splitwise: Efficient Generative LLM Inference Using Phase Splitting',
              authors: 'Pratyush Patel, Esha Choukse, Chaojie Zhang, Aashaka Shah, Íñigo Goiri, Saeed Maleki, and Ricardo Bianchini',
              venue: 'ISCA',
              year: 2024,
            },
          ],
        },
        {
          id: 'interactive-roofline-lab',
          title: 'Interactive Hardware Roofline Explorer',
          subtitle:
            'Compare Server CPU AVX-512, NVIDIA H100 SXM5 FP16 Tensor Cores, and Apple M3 Max — drag Arithmetic Intensity across real workloads to see the bottleneck flip.',
          tag: 'Flagship Interactive Lab',
          takeaway:
            'As hardware peak FLOP/s outpaces DRAM/HBM bandwidth, the ridge point shifts right (13 → 36 → 295 FLOP/byte), making more kernels memory-bandwidth bound.',
          visual: <RooflineLab />,
          terms: ['Roofline plot', 'H100 SXM5', 'Apple M3 Max', 'AVX-512', 'ridge point', 'memory-bound', 'compute-bound'],
          notes: (
            <>
              <p>Try these three experiments in the interactive Roofline plotter above:</p>
              <ol>
                <li>
                  <strong>Compare Ridge Points across silicon:</strong> Switch between{' '}
                  <em>Server CPU AVX-512</em> (<code>AI* = 13.3</code>), <em>Apple M3 Max</em> (
                  <code>AI* = 35.5</code>), and <em>NVIDIA H100 SXM FP16</em> (<code>AI* = 295.2</code>). Notice
                  the historical hardware trend: compute FLOP/s grew ~250× from CPU to H100 while memory
                  bandwidth grew only ~11× — pushing the ridge point dramatically to the right!
                </li>
                <li>
                  <strong>Observe <code>Batched GEMM b=64 (AI = 64)</code>:</strong> On the Server CPU and Apple
                  M3 Max, <code>AI = 64</code> is comfortably <strong>Compute-Bound</strong> (100% peak FLOP/s).
                  Switch to <em>NVIDIA H100 SXM</em>: the exact same kernel drops to{' '}
                  <strong>Memory-Bandwidth Bound</strong> at just ~21.7% of Peak Tensor Core FLOP/s!
                </li>
                <li>
                  <strong>Inspect <code>LLM Decode GEMV b=1 (AI = 1.0)</code> on H100:</strong> You achieve only{' '}
                  <strong>3.35 TFLOP/s (0.3% of peak)</strong> while saturating 100% of HBM3 bandwidth —
                  explaining why local Apple M3 Max (400 GB/s unified memory) feels surprisingly fast for
                  single-user quantized LLM decode compared to its modest 14.2 TFLOP/s compute spec!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'flashattention-sram-tiling',
          title: 'IO-Aware AI Systems: FlashAttention SRAM Tiling (Dao et al., NeurIPS 2022)',
          subtitle:
            'Standard Transformer attention wastes cycles shuttling massive N×N matrices to slow HBM — FlashAttention fuses QKᵀ, online Softmax, and PV inside fast on-chip SRAM.',
          tag: 'State of the Art',
          takeaway:
            'FlashAttention performs slightly MORE FLOPs (recomputing tiles during backprop) yet runs 3–5× faster because online softmax rescaling eliminates O(N²) HBM round-trips.',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.75rem', borderLeft: '3px solid var(--accent)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--accent)' }}>Transformer Attention Primer:</strong>{' '}
                      <code>Q</code> (Queries), <code>K</code> (Keys), <code>V</code> (Values) are{' '}
                      <strong className="mono">N × d</strong> matrices (<code>N</code> = sequence length in tokens, <code>d</code> = head dim, e.g. 128).
                    </span>
                    <span className="mono" style={{ fontSize: '0.77rem', color: 'var(--text)' }}>
                      <MathFormula tex="O = \text{softmax}(QK^\top / \sqrt{d})\,V" />
                    </span>
                  </div>

                  <FlashAttentionSramSvg />
                </div>
              </Fragment>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Online Softmax Step 1: Update Running Stats</div>
                    <div style={{ fontSize: '0.78rem' }}>
                      <MathFormula tex="m_{\text{new}} = \max(m_{\text{old}},\, \text{rowmax}(S_{ij})), \quad \ell_{\text{new}} = e^{m_{\text{old}} - m_{\text{new}}}\ell_{\text{old}} + \sum e^{S_{ij} - m_{\text{new}}}" />
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>Online Softmax Step 2: Exact Output Rescale</div>
                    <div style={{ fontSize: '0.78rem' }}>
                      <MathFormula tex="O_{\text{new}} = \frac{\ell_{\text{old}}}{\ell_{\text{new}}} e^{m_{\text{old}} - m_{\text{new}}} O_{\text{old}} + \frac{1}{\ell_{\text{new}}} e^{S_{ij} - m_{\text{new}}} V_j" />
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['FlashAttention', 'Q K V', 'IO-aware', 'SRAM tiling', 'online softmax', 'backward recomputation', 'kernel fusion', 'HBM traffic'],
          notes: (
            <>
              <p>
                In a Transformer attention head, each token produces a Query, Key, and Value vector of width{' '}
                <MathFormula tex="d" /> (typically 64–128), forming matrices{' '}
                <MathFormula tex="Q, K, V \in \mathbb{R}^{N \times d}" /> across <MathFormula tex="N" /> tokens.
                Standard PyTorch attention computes{' '}
                <MathFormula tex="\text{Attention}(Q,K,V) = \text{softmax}\!\left(\frac{QK^\top}{\sqrt{d}}\right)V" />{' '}
                as three separate GPU kernels: (1) GEMM writes <MathFormula tex="S = QK^\top \in \mathbb{R}^{N\times N}" />{' '}
                to HBM, (2) elementwise <code>softmax</code> reads <MathFormula tex="S" /> from HBM and writes{' '}
                <MathFormula tex="P \in \mathbb{R}^{N\times N}" /> back to HBM, and (3) GEMM reads{' '}
                <MathFormula tex="P" /> from HBM to compute <MathFormula tex="O = PV" />.
              </p>
              <p>
                On the Roofline model, step (2) — <code>softmax</code> — has tiny Arithmetic Intensity (
                <MathFormula tex="\text{AI} \approx 0.5\text{–}1\text{ FLOP/B}" />) over <MathFormula tex="O(N^2)" />{' '}
                bytes, turning long-context Transformers completely <strong>HBM-bandwidth bound</strong> while
                H100’s 989 TFLOP/s Tensor Cores sit idle!
              </p>
              <p>
                <strong>FlashAttention (Dao et al., NeurIPS 2022)</strong> exploits the huge bandwidth gap between
                off-chip HBM (~3.35 TB/s) and on-chip SM Shared Memory SRAM (~19+ TB/s aggregate):
              </p>
              <ol>
                <li>
                  <strong>SRAM Tiling + Exact Online Softmax:</strong> Softmax normally requires a global row
                  maximum <MathFormula tex="m" /> and exponential sum <MathFormula tex="\ell" /> across all{' '}
                  <MathFormula tex="N" /> keys. By tracking running per-row <MathFormula tex="(m_{\text{old}}, \ell_{\text{old}})" />{' '}
                  in registers and multiplying the prior partial output <MathFormula tex="O_{\text{old}}" /> by the
                  exact correction factor <MathFormula tex="e^{m_{\text{old}} - m_{\text{new}}}" /> whenever a new{' '}
                  <MathFormula tex="(K_j, V_j)" /> tile raises the max, FlashAttention produces{' '}
                  <strong>bit-for-bit exact</strong> attention without ever writing <MathFormula tex="S" /> or{' '}
                  <MathFormula tex="P" /> to HBM!
                </li>
                <li>
                  <strong>Why Backward Recomputation Does MORE FLOPs Yet Runs Faster:</strong> Standard training
                  saves the giant <MathFormula tex="N \times N" /> attention matrix <MathFormula tex="P" /> in HBM
                  for backpropagation. FlashAttention stores only the tiny <MathFormula tex="O(N)" /> row stats{' '}
                  <MathFormula tex="(O, m, \ell)" /> and <em>recomputes</em> <MathFormula tex="S_{ij}, P_{ij}" />{' '}
                  on the fly inside fast SM SRAM during backprop. Because attention is deeply HBM-bound, trading
                  cheap abundant Tensor Core FLOPs to eliminate <MathFormula tex="O(N^2)" /> HBM reads/writes
                  cuts IO complexity from <MathFormula tex="\Theta(Nd + N^2)" /> to{' '}
                  <MathFormula tex="\Theta(N^2 d^2 / M)" /> (where <MathFormula tex="M" /> is SM SRAM size) and
                  speeds up training 3–5×!
                </li>
              </ol>
              <Callout kind="research" title="FlashAttention-2 & FlashAttention-3 (Hopper Warp-Specialization)">
                <strong>FlashAttention-2 (Dao, ICLR 2024)</strong> improved warp-level work partitioning to
                reduce non-matmul FLOPs and reach ~70% of A100 peak FLOP/s; <strong>FlashAttention-3 (Shah et al.,
                NeurIPS 2024)</strong> uses H100’s <strong>warp-specialization</strong> — dedicating producer
                warps solely to async TMA HBM→SMEM tile copies while consumer warps run <code>WGMMA</code> and
                softmax exponentiation concurrently — plus FP8 block quantization.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness',
              authors: 'Tri Dao, Daniel Y. Fu, Stefano Ermon, Atri Rudra, and Christopher Ré',
              venue: 'NeurIPS',
              year: 2022,
            },
            {
              label: 'FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning',
              authors: 'Tri Dao',
              venue: 'ICLR',
              year: 2024,
            },
            {
              label: 'FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-precision',
              authors: 'Jay Shah, Ganesh Bikshandi, Ying Zhang, Vijay Thakkar, Pradeep Ramani, and Tri Dao',
              venue: 'NeurIPS',
              year: 2024,
            },
          ],
        },
        {
          id: 'roofline-llm-check',
          title: 'Retrieval Check: Optimizing a Memory-Bound LLM Decode Kernel',
          subtitle: 'Use the Roofline model to distinguish engineering wins from wasted compute upgrades.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You are serving a 30B-parameter FP16 LLM (~60 GB weights, fitting inside one 80 GB H100 SXM5) at batch size 1 (interactive single-user decode, AI ≈ 1.0 FLOP/byte; H100 Peak = 989 TFLOP/s, HBM3 = 3.35 TB/s, Ridge Point = 295 FLOP/byte)."
              prompt="Which optimization directly increases single-user decode tokens/second on this hardware?"
              options={[
                {
                  id: 'a',
                  label: 'Upgrading to a hypothetical GPU with 2× higher Peak Tensor Core FLOP/s (1,978 TFLOP/s) but identical 3.35 TB/s HBM3 bandwidth',
                  detail: 'Raises the flat compute roof while leaving the sloped bandwidth ceiling unchanged',
                },
                {
                  id: 'b',
                  label: 'Quantizing model weights from FP16 (2 B/param) to INT4 (0.5 B/param), cutting HBM weight bytes read per token by 4×',
                  detail: 'Quadruples Arithmetic Intensity (1 → 4 FLOP/byte) and shrinks per-token HBM read from ~60 GB to ~15 GB',
                },
                {
                  id: 'c',
                  label: 'Unrolling inner scalar loops inside the CUDA kernel to reduce instruction fetch overhead',
                  detail: 'Instruction fetch is not the bottleneck when warps are stalled waiting on HBM3 reads',
                },
                {
                  id: 'd',
                  label: 'Materializing intermediate attention matrices S and P in HBM to avoid recomputation',
                  detail: 'Increases HBM traffic and worsens the memory-bandwidth bottleneck',
                },
              ]}
              correctId="b"
              explanation="At AI = 1.0 FLOP/byte (far below the 295 FLOP/byte ridge point), batch=1 LLM decode is 100% HBM-bandwidth bound — Tensor Cores are >99% idle, so doubling peak FLOP/s (A) yields zero speedup! Quantizing weights from FP16 to INT4 cuts the per-token HBM weight transfer from ~60 GB to ~15 GB, directly increasing attainable tokens/sec by up to ~4× (limited only by dequantization overhead and KV-cache HBM traffic)."
            />
          ),
          terms: ['Roofline Model', 'HBM-bandwidth bound', 'INT4 quantization', 'KV cache', 'LLM decode', 'ridge point'],
          notes: (
            <p>
              Always locate your kernel on the Roofline <em>before</em> optimizing: if{' '}
              <MathFormula tex="\text{AI} < \text{AI}^*" />, optimize <strong>bytes moved</strong> (quantization,
              kernel fusion like FlashAttention, SRAM tiling, continuous batching); only once{' '}
              <MathFormula tex="\text{AI} \ge \text{AI}^*" /> will compute-side optimizations (Tensor Core
              occupancy, FP8 WGMMA, instruction scheduling) move the needle!
            </p>
          ),
        },
      ],
    },
  ],
};
