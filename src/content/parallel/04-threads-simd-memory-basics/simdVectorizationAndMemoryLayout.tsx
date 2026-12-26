import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { ThreadsSimdFalseSharingLab } from './labs/ThreadsSimdFalseSharingLab';

function SimdWidthComparisonSvg() {
  const rows = [
    {
      label: 'Scalar (32b)',
      sub: '1 × float',
      bits: 32,
      lanes: 1,
      tone: 'var(--text-muted)',
      bg: 'var(--bg-subtle)',
      bd: 'var(--border-strong)',
    },
    {
      label: 'SSE / NEON (128b)',
      sub: '4 × float (xmm/v)',
      bits: 128,
      lanes: 4,
      tone: 'var(--teal)',
      bg: 'var(--teal-soft)',
      bd: 'var(--teal)',
    },
    {
      label: 'AVX2 (256b)',
      sub: '8 × float (ymm)',
      bits: 256,
      lanes: 8,
      tone: 'var(--accent)',
      bg: 'var(--accent-soft)',
      bd: 'var(--accent)',
    },
    {
      label: 'AVX-512 (512b)',
      sub: '16 × float (zmm)',
      bits: 512,
      lanes: 16,
      tone: 'var(--ok)',
      bg: 'var(--ok-soft)',
      bd: 'var(--ok)',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Vector register lane widths comparing Scalar 32-bit, SSE and ARM NEON 128-bit, AVX2 256-bit, and AVX-512 512-bit packing 1, 4, 8, and 16 floats"
    >
      <rect x="14" y="8" width="792" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Single Instruction, Multiple Data (SIMD) Register Widths — 32-Bit IEEE-754 Float Lanes per Instruction
      </text>

      {rows.map((r, rIdx) => {
        const y = 44 + rIdx * 36;
        const laneW = 36;
        return (
          <g key={r.label}>
            <text x="28" y={y + 15} fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill={r.tone}>
              {r.label}
            </text>
            <text x="28" y={y + 27} fontSize="8.8" fill="var(--text-muted)">
              {r.sub}
            </text>

            {Array.from({ length: r.lanes }, (_, lIdx) => {
              const lx = 176 + lIdx * (laneW + 3);
              return (
                <g key={lIdx}>
                  <rect x={lx} y={y + 2} width={laneW} height="24" rx="4" fill={r.bg} stroke={r.bd} strokeWidth="1.3" />
                  <text
                    x={lx + laneW / 2}
                    y={y + 18}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    f{lIdx}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function PredicationMaskingSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of scalar branch misprediction versus SIMD vector predication using bitmask and blend/masking"
    >
      {/* Left: Branch Misprediction */}
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. Scalar Branching (Unpredictable Data → Pipeline Flush)
      </text>
      <text x="28" y="48" fontSize="9.8" fill="var(--text-muted)">
        if (a[i] &gt; 0) y[i] = sqrt(a[i]); — random signs defeat branch predictor
      </text>

      <rect x="28" y="64" width="166" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="111" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        cmp + jle branch
      </text>
      <text x="111" y="99" textAnchor="middle" fontSize="9" fill="var(--danger)">
        50% mispredict rate!
      </text>

      <rect x="212" y="64" width="172" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="298" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ~15–20 Cycle Flush
      </text>
      <text x="298" y="99" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1 element / iteration
      </text>

      <rect x="28" y="122" width="356" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="206" y="143" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text)">
        CPU speculative pipeline discards 60+ in-flight micro-ops per miss
      </text>
      <text x="206" y="162" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        Compiler also blocked from vectorizing conditional stores!
      </text>

      {/* Right: SIMD Predication */}
      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. SIMD Predication / Masking (Branchless 8-Wide Execution)
      </text>
      <text x="434" y="48" fontSize="9.8" fill="var(--text-muted)">
        vcmpps builds lane bitmask → compute &amp; blend/zero-mask in lockstep
      </text>

      {/* 8-bit mask visual */}
      {['T', 'F', 'T', 'T', 'F', 'F', 'T', 'F'].map((m, idx) => {
        const mx = 436 + idx * 44;
        const active = m === 'T';
        return (
          <g key={idx}>
            <rect
              x={mx}
              y="64"
              width="38"
              height="42"
              rx="5"
              fill={active ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={active ? 'var(--ok)' : 'var(--border)'}
              strokeWidth={active ? 1.6 : 1}
            />
            <text x={mx + 19} y="81" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              L{idx}
            </text>
            <text
              x={mx + 19}
              y="98"
              textAnchor="middle"
              fontSize="10.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={active ? 'var(--ok)' : 'var(--text-faint)'}
            >
              {active ? '1 (✓)' : '0 (✗)'}
            </text>
          </g>
        );
      })}

      <rect x="436" y="122" width="354" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="143" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Zero branch mispredictions! Constant-time branchless throughput
      </text>
      <text x="613" y="162" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        AVX2: vblendvps (compute all) | AVX-512: opmask k1 suppresses faults
      </text>
    </svg>
  );
}

function AosVsSoaDiagramSvg() {
  const fields = ['x', 'y', 'z', 'vx'];
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Array-of-Structures AoS interleaved layout requiring gather versus Structure-of-Arrays SoA contiguous layout enabling unit-stride SIMD loads"
    >
      {/* Left: AoS */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--warn)">
        A. Array-of-Structures (AoS) — Interleaved Fields
      </text>
      <text x="28" y="48" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        struct Particle &#123; float x, y, z, vx; &#125; p[N];
      </text>

      {[0, 1, 2, 3].map((pIdx) => {
        const y = 60 + pIdx * 24;
        return (
          <g key={pIdx}>
            <text x="28" y={y + 14} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              p[{pIdx}]
            </text>
            {fields.map((f, fIdx) => {
              const bx = 66 + fIdx * 78;
              const isX = f === 'x';
              return (
                <g key={f}>
                  <rect
                    x={bx}
                    y={y}
                    width="72"
                    height="19"
                    rx="4"
                    fill={isX ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                    stroke={isX ? 'var(--accent)' : 'var(--border)'}
                  />
                  <text
                    x={bx + 36}
                    y={y + 13}
                    textAnchor="middle"
                    fontSize="9.4"
                    fontWeight={isX ? 700 : 500}
                    fontFamily="var(--font-mono)"
                    fill={isX ? 'var(--accent)' : 'var(--text-faint)'}
                  >
                    {f}{pIdx}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
      <text x="207" y="178" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Need x0..x3 → stride-16B vgatherdps + 75% wasted cache bandwidth!
      </text>

      {/* Right: SoA */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Structure-of-Arrays (SoA) — Contiguous SIMD Arrays
      </text>
      <text x="434" y="48" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        struct Particles &#123; float *x, *y, *z, *vx; &#125;;
      </text>

      {fields.map((f, rowIdx) => {
        const y = 60 + rowIdx * 24;
        const isHot = f === 'x' || f === 'vx';
        return (
          <g key={f}>
            <text
              x="434"
              y={y + 14}
              fontSize="9.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={f === 'x' ? 'var(--accent)' : f === 'vx' ? 'var(--teal)' : 'var(--text-muted)'}
            >
              {f}[]
            </text>
            {[0, 1, 2, 3].map((pIdx) => {
              const bx = 472 + pIdx * 78;
              return (
                <g key={pIdx}>
                  <rect
                    x={bx}
                    y={y}
                    width="72"
                    height="19"
                    rx="4"
                    fill={
                      f === 'x'
                        ? 'var(--accent-soft)'
                        : f === 'vx'
                        ? 'var(--teal-soft)'
                        : 'var(--bg-subtle)'
                    }
                    stroke={
                      f === 'x'
                        ? 'var(--accent)'
                        : f === 'vx'
                        ? 'var(--teal)'
                        : 'var(--border)'
                    }
                  />
                  <text
                    x={bx + 36}
                    y={y + 13}
                    textAnchor="middle"
                    fontSize="9.4"
                    fontWeight={isHot ? 700 : 500}
                    fontFamily="var(--font-mono)"
                    fill={isHot ? 'var(--text)' : 'var(--text-faint)'}
                  >
                    {f}{pIdx}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
      <text x="613" y="178" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        One unit-stride vmovaps loads x[0..7] at 100% cache-line density!
      </text>
    </svg>
  );
}

export const simdVectorizationAndMemoryLayoutTopic: Topic = {
  id: 'simd-vectorization-memory-layout',
  number: '1.2',
  title: 'CPU Vectorization (SIMD) & Cache-Line Memory Layout',
  summary:
    'Pack scalars into 128/256/512-bit SIMD lanes across SSE, AVX2, AVX-512, and ARM NEON/SVE, replace unpredictable branches with predication masks, align Structure-of-Arrays (SoA) memory, and remove compiler auto-vectorization blockers.',
  status: 'ready',
  sections: [
    {
      id: 'simd-lanes-and-predication',
      number: '1.2.1',
      title: 'SIMD Register Geometry, Peak FLOPs & Branch Predication',
      depth: 'mechanism',
      summary:
        'Compute single-core peak Floating-Point Operations Per Second (FLOP/s) across SSE, AVX2, AVX-512, and ARM NEON/SVE vector lanes, and compare SIMD masking/predication against scalar branch misprediction.',
      terms: [
        'SIMD Lanes (SSE / AVX2 / AVX-512 / NEON)',
        'Fused Multiply-Add (FMA)',
        'Predication & Opmask Registers',
      ],
      slides: [
        {
          id: 'simd-vector-lanes',
          title: 'Vector Register Geometry: Streaming SIMD Extensions (SSE), AVX2, AVX-512 & ARM NEON / Scalable Vector Extension (SVE)',
          subtitle:
            'Scaling single-core Floating-Point Operations Per Second (FLOP/s) via 128-, 256-, and 512-bit Advanced Vector Extensions 2 (AVX2) Fused Multiply-Add (FMA) lanes',
          tag: 'Mechanism · Vector Lanes',
          fragments: 2,
          takeaway:
            'SIMD packs 4, 8, or 16 IEEE-754 32-bit floats into a single hardware register, multiplying peak single-core FLOP/s by up to 16× with dual FMA ports.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SimdWidthComparisonSvg />
              <BitField
                title="Inside One 256-Bit AVX2 Register (ymm0) — 8 × 32-Bit IEEE-754 Float Lanes"
                wordWidthLabel="256-bit AVX2 YMM"
                defaultSelectedId="lane0"
                segments={[
                  {
                    id: 'lane7',
                    bits: '255:224',
                    name: 'Lane 7',
                    value: 'f[7]',
                    tone: 'accent',
                    description: 'Uppermost 32-bit IEEE-754 float lane executed in lockstep with Lanes 0..6.',
                    hardwareEffect: 'Upper 128b lane of ymm0; requires vzeroupper when transitioning back to legacy 128b SSE.',
                  },
                  {
                    id: 'lane6',
                    bits: '223:192',
                    name: 'Lane 6',
                    value: 'f[6]',
                    tone: 'accent',
                    description: '32-bit float lane 6.',
                  },
                  {
                    id: 'lane5',
                    bits: '191:160',
                    name: 'Lane 5',
                    value: 'f[5]',
                    tone: 'accent',
                    description: '32-bit float lane 5.',
                  },
                  {
                    id: 'lane4',
                    bits: '159:128',
                    name: 'Lane 4',
                    value: 'f[4]',
                    tone: 'accent',
                    description: '32-bit float lane 4.',
                  },
                  {
                    id: 'lane3',
                    bits: '127:96',
                    name: 'Lane 3',
                    value: 'f[3]',
                    tone: 'teal',
                    description: 'Lower 128-bit sub-register (aliased as xmm0) lane 3.',
                  },
                  {
                    id: 'lane2',
                    bits: '95:64',
                    name: 'Lane 2',
                    value: 'f[2]',
                    tone: 'teal',
                    description: '32-bit float lane 2.',
                  },
                  {
                    id: 'lane1',
                    bits: '63:32',
                    name: 'Lane 1',
                    value: 'f[1]',
                    tone: 'teal',
                    description: '32-bit float lane 1.',
                  },
                  {
                    id: 'lane0',
                    bits: '31:0',
                    name: 'Lane 0',
                    value: 'f[0]',
                    tone: 'ok',
                    description: 'Lowest 32-bit float lane; scalar SSE instructions touch only bits [31:0].',
                    hardwareEffect: 'One vfmadd213ps executes 8 multiplies + 8 adds (16 FLOPs) across all 8 lanes in 1 cycle throughput.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Worked Peak FLOP/s Calculation</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On a 3.0 GHz core with two 256-bit AVX2 FMA execution ports:{' '}
                      <MathFormula tex="2\text{ ports} \times 8\text{ lanes} \times 2\text{ ops (mul+add)} \times 3.0\text{ GHz} = 96\text{ GFLOP/s}" />{' '}
                      per core—versus only <strong>6 GFLOP/s</strong> for scalar FP32!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Cross-Platform Vector ISAs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      x86 evolved from 128-bit Streaming SIMD Extensions (SSE) → 256-bit AVX2 → 512-bit AVX-512.
                      ARM64 provides 128-bit <strong>NEON</strong> everywhere and Vector-Length Agnostic Scalable Vector
                      Extension (<strong>SVE</strong>, 128–2048b) on Graviton3/4 &amp; HPC chips.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that SIMD width depends on <strong>element bit-width</strong>: a 256-bit <code>ymm</code>{' '}
                register holds <MathFormula tex="32 \times \text{int8}" />, <MathFormula tex="16 \times \text{fp16}" />,{' '}
                <MathFormula tex="8 \times \text{float}" />, or <MathFormula tex="4 \times \text{double}" />. Quantizing
                inference weights from FP32 to INT8 quadruples SIMD throughput per cycle!
              </p>
              <Callout kind="invariant" title="Single Instruction Fetch, Zero Extra Control Overhead">
                Unlike MIMD cores, adding SIMD lanes duplicates only the Arithmetic Logic Unit (ALU) datapaths—not the
                instruction decoder, branch predictor, or reorder buffer—making SIMD far more energy-efficient per FLOP.
              </Callout>
            </>
          ),
          terms: ['SIMD Lanes (SSE / AVX2 / AVX-512 / NEON)', 'Fused Multiply-Add (FMA)'],
          references: [
            {
              label: 'Intel Intrinsics Guide & Architectures Optimization Reference Manual',
              authors: 'Intel Corporation',
              venue: 'Developer Reference',
              year: 2024,
            },
            {
              label: 'ARM Architecture Reference Manual for A-Profile (NEON & SVE)',
              authors: 'Arm Limited',
              venue: 'Architecture Specification',
              year: 2024,
            },
          ],
        },
        {
          id: 'predication-masking-vs-branching',
          title: 'Control Flow in SIMD: Masking & Predication vs. Branch Divergence',
          subtitle:
            'How vector Arithmetic Logic Units (ALUs) execute conditional code without scalar branches—and where it differs from GPU Single Instruction, Multiple Thread (SIMT)',
          tag: 'Mechanism · Predicated Execution',
          fragments: 2,
          takeaway:
            'SIMD handles per-lane branches via bitmask predication and blending: it eliminates costly ~15-cycle branch mispredictions when masks are mixed, at the cost of computing masked-off lanes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PredicationMaskingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Predication Break-Even Math</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If a scalar branch mispredicts 50% of the time (~15–20 cycle pipeline flush per element), SIMD
                      predication wins dramatically even if both branches are computed and blended with{' '}
                      <code>vblendvps</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. AVX-512 Opmasks vs. GPU SIMT Warps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      AVX-512 and ARM SVE add dedicated predicate/opmask registers (<code>k1–k7</code>, <code>p0–p15</code>)
                      that suppress memory faults on inactive lanes. Graphics Processing Unit (GPU) SIMT warps take this
                      further in hardware by tracking per-thread active masks across arbitrary loops.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Predication is <strong>not</strong> free when one branch is nearly never taken (e.g., 99.9% predictable
                error handling) or performs an expensive/faulting operation like a function call or division by zero.
                In AVX2 (which lacks fault-suppressing opmask loads for arbitrary conditionals), you must guard
                denormal/zero divisors with a blend before dividing.
              </p>
              <Callout kind="pitfall" title="Data-Dependent Loop Exits Break Vectorization">
                A loop with an early <code>break</code> (<code>if (a[i] == target) break;</code>) cannot trivially run
                8 lanes ahead without speculative loads across page boundaries—unless using SIMD string/scan idioms that
                process full aligned 32B/64B chunks safely (e.g. <code>memchr</code> / <code>simdjson</code>).
              </Callout>
            </>
          ),
          terms: ['Predication & Opmask Registers'],
          references: [
            {
              label: 'Optimizing Software in C++: Vectorization & Branchless Idioms',
              authors: 'Fog, A.',
              venue: 'Technical University of Denmark Optimization Manuals',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-simd-predication-flops',
          title: 'Diagnostic Check: Vector Lane Throughput & Predicated Control Flow',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            '256-bit AVX2 packs 8 FP32 floats per register (16 FLOPs per FMA); unpredictable 50/50 branches favor SIMD masking over scalar branching.',
          visual: (
            <CheckQuestion
              scenario="A 4.0 GHz core has two 256-bit AVX2 Fused Multiply-Add (FMA) ports and executes a hot loop: for (int i = 0; i < N; i++) { y[i] = (x[i] > 0.0f) ? (x[i] * a + b) : 0.0f; } where x[i] alternates sign unpredictably."
              prompt="What is this single core’s theoretical peak FP32 FLOP/s, and why should the loop use SIMD predication instead of a scalar branch?"
              options={[
                {
                  id: 'a',
                  label: '32 GFLOP/s; scalar branching avoids computing the zero case',
                  detail: 'Underestimates both AVX2 lane count and dual FMA ports, and ignores 15-cycle mispredict flushes.',
                },
                {
                  id: 'b',
                  label: '64 GFLOP/s; AVX2 automatically skips lanes where x[i] <= 0 without a mask',
                  detail: 'AVX2 does not dynamically skip lanes; it computes values and selects lanes via vblendvps.',
                },
                {
                  id: 'c',
                  label: '256 GFLOP/s; SIMD turns 256 bits into 256 independent FP32 lanes',
                  detail: '256 bits holds 256 / 32 = 8 FP32 floats, not 256 floats.',
                },
                {
                  id: 'd',
                  label: '128 GFLOP/s; branchless vcmpps + vblendvps eliminates ~15-cycle mispredictions while running 8 floats/op',
                  detail: '2 ports × 8 lanes × 2 ops (FMA) × 4.0 GHz = 128 GFLOP/s; masking removes branch flushes.',
                },
              ]}
              correctId="d"
              explanation="Each 256-bit ymm register holds 8 × 32-bit floats. With 2 FMA ports (2 FLOPs per lane per cycle) at 4.0 GHz: 2 × 8 × 2 × 4.0 = 128 GFLOP/s. Because x[i] > 0.0f is unpredictable, scalar branching suffers ~15–20 cycle pipeline flushes on ~50% of elements, whereas vcmpps + vfmadd213ps + vblendvps runs completely branchless at 8 elements per step."
            />
          ),
          notes: (
            <p>
              Always compute peak core FLOP/s from four numbers: <code>ports × (register_bits / element_bits) × FMA(2) × frequency</code>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'memory-layout-blockers-and-lab',
      number: '1.2.2',
      title: 'AoS vs. SoA Layout, Compiler Blockers, 2024–2026 SOTA & Lab',
      depth: 'internals',
      summary:
        'Contrast Array-of-Structures (AoS) gather penalties against Structure-of-Arrays (SoA) and AoSoA cache-line efficiency, fix the three compiler auto-vectorization blockers, review 2024–2026 SOTA vector hardware, and experiment in ThreadsSimdFalseSharingLab.',
      terms: [
        'AoS vs. SoA vs. AoSoA',
        'Pointer Aliasing (restrict)',
        'Loop-Carried Dependency',
        'IEEE-754 Non-Associativity',
        'AVX-512 Downclocking & SVE2/SME',
      ],
      slides: [
        {
          id: 'aos-vs-soa-gather',
          title: 'Memory Layout: Array-of-Structures (AoS) vs. Structure-of-Arrays (SoA)',
          subtitle:
            'Why strided AoS loads waste Dynamic Random-Access Memory (DRAM) bandwidth and force vgatherdps, while SoA and Array-of-Structures-of-Arrays (AoSoA) unlock unit-stride SIMD',
          tag: 'Internals · Memory Layout',
          fragments: 2,
          takeaway:
            'AoS scatters identical fields across cache lines (forcing gather micro-ops and wasted bandwidth); SoA packs identical fields contiguously for unit-stride loads, and AoSoA restores multi-field locality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AosVsSoaDiagramSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The AoS Gather &amp; Bandwidth Penalty</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If each <code>Particle</code> struct is 32 bytes and your kernel only reads <code>x</code> and{' '}
                      <code>vx</code> (8 bytes total), AoS drags <strong>4× too many bytes</strong> from DRAM into L1D
                      and replaces 1-cycle <code>vmovaps</code> with multi-cycle <code>vgatherdps</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Hybrid AoSoA (Array-of-Structures-of-Arrays)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Pure SoA with 20 fields can trigger 20 separate TLB/prefetch streams.{' '}
                      <strong>AoSoA</strong> tiles arrays into SIMD-width blocks (e.g.,{' '}
                      <code>struct &#123; float x[8], y[8], z[8], vx[8]; &#125;</code>)—achieving 100% unit-stride
                      AVX2 loads <em>and</em> keeping all fields of 8 particles adjacent in one L1/L2 footprint!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Data-Oriented Design (used heavily in game engines, DuckDB columnar execution, Apache Arrow,
                and physics solvers) is fundamentally about matching memory layout to 64-byte cache lines and 32/64-byte
                SIMD loads.
              </p>
              <Callout kind="production" title="Columnar Databases = SoA at Scale">
                Why are analytical engines like DuckDB and ClickHouse 10×–50× faster than row-oriented OLTP engines on
                aggregations? Because row-oriented storage is <strong>AoS</strong> on disk/RAM, whereas columnar storage
                is <strong>SoA</strong>—enabling tight SIMD vectorized scans over single columns at full memory bandwidth.
              </Callout>
            </>
          ),
          terms: ['AoS vs. SoA vs. AoSoA'],
          references: [
            {
              label: 'ispc: A SPMD Compiler for High-Performance CPU Execution',
              authors: 'Pharr, M. & Mark, W. R.',
              venue: 'Innovative Parallel Computing (InPar)',
              year: 2012,
            },
            {
              label: 'What Every Programmer Should Know About Memory',
              authors: 'Drepper, U.',
              venue: 'Red Hat, Inc. Technical Paper',
              year: 2007,
            },
          ],
        },
        {
          id: 'autovec-blockers',
          title: 'Compiler Auto-Vectorization Blockers: Aliasing, Dependencies & Floating-Point (FP) Math',
          subtitle:
            'Diagnosing why LLVM/GCC Intermediate Representation (IR) drops loops back to scalar—and fixing them with restrict and Open Multi-Processing (OpenMP) reductions',
          tag: 'Internals · Compiler Vectorizer',
          fragments: 2,
          takeaway:
            'Compilers conservatively abort auto-vectorization when pointers might alias, iterations carry a dependency, or strict IEEE-754 floating-point non-associativity forbids reordered reductions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Three Classic Auto-Vectorization Blockers & Their Fixes in C"
                filename="vec_blockers.c"
                language="c"
                code={`// Blocker 1: Pointer Aliasing (could out overlap in?)
void scale_fix(float * restrict out, const float * restrict in, int n) {
    for (int i = 0; i < n; i++) out[i] = in[i] * 2.5f;
}

// Blocker 2: Loop-Carried Dependency (a[i] reads a[i-1] -> strictly serial!)
void serial_rec(float *a, int n) {
    for (int i = 1; i < n; i++) a[i] = a[i - 1] * 0.9f + 1.0f;
}

// Blocker 3: IEEE-754 FP Non-Associativity: (a+b)+c != a+(b+c)
float sum_vec(const float * restrict x, int n) {
    float s = 0.0f;
    #pragma omp simd reduction(+:s)
    for (int i = 0; i < n; i++) s += x[i]; // permits 8 partial ymm lanes!
    return s;
}`}
                steps={[
                  {
                    title: 'Blocker 1: Pointer Aliasing → use restrict',
                    lines: [1, 2, 3, 4],
                    tag: 'Aliasing',
                    explanation:
                      'Without restrict, if out == in + 1, writing out[0] changes in[1] before iteration 1! The compiler either emits a runtime overlap check + scalar fallback or refuses to vectorize. restrict promises disjoint buffers.',
                  },
                  {
                    title: 'Blocker 2: Loop-Carried Dependence (Distance 1)',
                    lines: [6, 7, 8, 9],
                    tag: 'True Recurrence',
                    explanation:
                      'Because iteration i reads a[i-1] written by iteration i-1, SIMD lanes 0..7 cannot execute together. Fix by reformulating as a parallel prefix scan or unrolling across independent outer batches.',
                  },
                  {
                    title: 'Blocker 3: IEEE-754 Non-Associativity in Reductions',
                    lines: [11, 12, 13, 14, 15, 16, 17],
                    tag: 'FP Reassociation',
                    explanation:
                      'IEEE-754 float addition is NOT associative due to rounding! Under default -O2, compilers cannot split s += x[i] into 8 partial vector accumulators unless you pass -ffast-math, #pragma omp simd reduction, or manually accumulate in 8 lanes.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Always Inspect Compiler Remarks</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Compile with <code>clang -O3 -Rpass=loop-vectorize -Rpass-missed=loop-vectorize</code> or{' '}
                      <code>gcc -O3 -fopt-info-vec-missed</code> to see the exact line and reason the vectorizer bailed.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Alignment &amp; Tail-Loop Handling
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When <code>N</code> is not a multiple of 8, compilers emit a scalar epilogue loop for the last{' '}
                      <code>N % 8</code> items—or in AVX-512/SVE, execute the tail in a single masked vector pass!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Rust, mutable borrow exclusivity (<code>&amp;mut [f32]</code> vs. <code>&amp;[f32]</code>) encodes{' '}
                <code>noalias</code> (the LLVM equivalent of C99 <code>restrict</code>) directly in the type system,
                allowing LLVM to vectorize slice loops aggressively without runtime pointer-overlap checks.
              </p>
              <Callout kind="pitfall" title="Avoid Global -ffast-math in Financial/NaN-Sensitive Code">
                While <code>-ffast-math</code> enables FP reduction vectorization, it also disables <code>NaN</code>/<code>Inf</code>{' '}
                checks globally across the compilation unit. Prefer scoped <code>#pragma omp simd reduction</code>,{' '}
                <code>#pragma clang loop vectorize(enable)</code>, or explicit 8-lane accumulators.
              </Callout>
            </>
          ),
          terms: ['Pointer Aliasing (restrict)', 'Loop-Carried Dependency', 'IEEE-754 Non-Associativity'],
          references: [
            {
              label: 'What Every Computer Scientist Should Know About Floating-Point Arithmetic',
              authors: 'Goldberg, D.',
              venue: 'ACM Computing Surveys, 23(1), pp. 5–48',
              year: 1991,
            },
            {
              label: 'LLVM Auto-Vectorization in LLVM (Loop Vectorizer & SLP)',
              authors: 'LLVM Project',
              venue: 'LLVM Compiler Infrastructure Documentation',
              year: 2025,
            },
          ],
        },
        {
          id: 'sota-simd-production',
          title: '2024–2026 SOTA & Staff Trade-Offs: AVX-512 Throttling, SVE2 / SME & Portable SIMD',
          subtitle:
            'Evaluating Instructions Per Cycle (IPC) vs. frequency, Vector-Length Agnostic (VLA) Scalable Vector Extension 2 (SVE2) / Scalable Matrix Extension (SME), and Performance Monitoring Unit (PMU) CLI auditing',
          tag: 'SOTA · 2024–2026 Hardware & Libraries',
          fragments: 2,
          takeaway:
            'Modern Zen 4/5 and Granite Rapids largely eliminated legacy AVX-512 clock cliffs, while Google Highway, C++26 std::simd, and ARM SVE2/SME replace brittle per-ISA intrinsics.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Representative Throughput Impact of Layout & Vector Width (Particle Update, 8M Elements)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Scalar FP32 (AoS)',
                    sublabel: '1 float/op + 25% cache-line density',
                    value: 1.0,
                    displayValue: '1.0× (Baseline)',
                    tone: 'danger',
                  },
                  {
                    label: 'AVX2 vgatherdps (AoS)',
                    sublabel: '8-wide FMA stalled on strided L1D gather',
                    value: 1.8,
                    displayValue: '1.8×',
                    tone: 'warn',
                  },
                  {
                    label: 'AVX2 Unit-Stride (SoA)',
                    sublabel: 'vmovaps + vfmadd213ps (100% cache density)',
                    value: 7.4,
                    displayValue: '7.4×',
                    tone: 'accent',
                  },
                  {
                    label: 'AVX-512 Unit-Stride (SoA)',
                    sublabel: '16-wide ZMM (Zen 4/5 & Sapphire/Granite Rapids)',
                    value: 12.6,
                    displayValue: '12.6×',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative relative scaling on memory-resident working sets; DRAM-bound loops hit memory bandwidth ceilings earlier."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. AVX-512 Downclocking: Then vs. 2024–2026</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On 2017 Skylake-SP servers, heavy 512-bit ZMM instructions dropped all-core turbo by 15–25%,
                      slowing co-located scalar RPC threads. By 2024–2026, AMD Zen 4/5 (double-pumped 256b on Zen 4,
                      full 512b datapath on Zen 5) and Intel Emerald/Granite Rapids largely removed severe AVX-512
                      frequency cliffs—yet Staff engineers still benchmark whole-node{' '}
                      <code>IPC × Clock</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Vector-Length Agnostic (VLA) &amp; Portable SIMD
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      ARM <strong>SVE2</strong> and <strong>SME</strong> (e.g., Apple M4 SME, AWS Graviton4) execute the
                      exact same binary across 128b, 256b, or 512b hardware widths. In user code,{' '}
                      <strong>Google Highway</strong>, Rust <code>std::simd</code>, and C++26{' '}
                      <code>std::simd</code> abstract ISA dispatch cleanly, verified via{' '}
                      <code>perf stat -e fp_arith_inst_retired.256b_packed_single</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Staff-Level Production CLI Playbook:</strong>
              </p>
              <ul>
                <li>
                  Check ISA support: <code>lscpu | grep -E &quot;avx2|avx512|sve&quot;</code> (Linux) or{' '}
                  <code>sysctl hw.optional.arm</code> (macOS).
                </li>
                <li>
                  Verify emitted vector instructions in compiled binaries:{' '}
                  <code>objdump -d ./binary | grep -E &quot;vfmadd|zmm|ymm&quot; | head</code>.
                </li>
                <li>
                  Measure actual Data-Level Parallelism (DLP) via Intel PMU counters:{' '}
                  <code>
                    perf stat -e fp_arith_inst_retired.scalar_single,fp_arith_inst_retired.256b_packed_single ./app
                  </code>
                  —if <code>scalar_single</code> dominates, your hot loop failed to vectorize!
                </li>
              </ul>
            </>
          ),
          terms: ['AVX-512 Downclocking & SVE2/SME'],
          references: [
            {
              label: 'Parsing Gigabytes of JSON per Second (simdjson)',
              authors: 'Langdale, G. & Lemire, D.',
              venue: 'The VLDB Journal, 28(6), pp. 941–960',
              year: 2019,
            },
            {
              label: 'Software Optimization Guide for AMD Family 19h / 1Ah (Zen 4 & Zen 5)',
              authors: 'AMD Corporation',
              venue: 'AMD Developer Documentation',
              year: 2024,
            },
          ],
        },
        {
          id: 'lab-threads-simd-false-sharing',
          title: 'Interactive Lab: Cache-Line False Sharing (MESI) & AoS vs. SoA AVX2',
          subtitle:
            'Predict → Observe → Explain (POE) across 64-byte MESI invalidation ping-pong, alignas(64) isolation, AoS gather, and SoA 8-wide FMA',
          tag: 'Interactive Lab · Step-0 POE',
          fragments: 0,
          takeaway:
            'Always inspect the 64-byte cache-line boundary: False Sharing bounces ownership across cores (~0.25×), alignas(64) locks local M ownership (~1.98×), and SoA packs 16 floats per line for full 8-wide AVX2 FMA.',
          visual: <ThreadsSimdFalseSharingLab />,
          notes: (
            <>
              <p>
                Step through all four presets in <strong>Predict → Observe → Explain (POE)</strong> order:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (False Sharing):</strong> Watch Core 0 and Core 1 bounce the exact same 64-byte line
                  via Read-For-Ownership (RFO) even though <code>c[0]</code> and <code>c[1]</code> are distinct
                  8-byte slots.
                </li>
                <li>
                  <strong>Preset 2 (alignas(64)):</strong> See both cores retain <code>Modified (M)</code> locally in
                  L1D for ~1.98× parallel speedup.
                </li>
                <li>
                  <strong>Preset 3 (AoS Gather):</strong> Count how four 64-byte cache lines (256B) must be fetched to
                  feed just 64B of useful <code>x</code> and <code>vx</code> values into <code>vgatherdps</code>.
                </li>
                <li>
                  <strong>Preset 4 (SoA 8-Wide FMA):</strong> Observe unit-stride <code>vmovaps</code> +{' '}
                  <code>vfmadd213ps</code> delivering 16 FLOPs per instruction at 100% cache-line density.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-soa-false-sharing',
          title: 'Diagnostic Check: Cache-Line Sizing, False Sharing & SoA Vector Throughput',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.2',
          fragments: 0,
          takeaway:
            'Combining alignas(64) worker isolation with SoA contiguous arrays eliminates both cross-core MESI RFO ping-pong and intra-core AoS gather bandwidth waste.',
          visual: (
            <CheckQuestion
              scenario="A 4-core telemetry engine updates 4M particles across 4 worker threads. Each Particle is a 64-byte AoS struct (only 8 bytes of x and vx are used in the hot loop), and all 4 workers write per-thread throughput stats into uint64_t stats[4] packed into 32 contiguous bytes."
              prompt="Which pair of fixes addresses BOTH the cross-core coherence cliff and the intra-core vector memory bottleneck?"
              options={[
                {
                  id: 'a',
                  label: 'Pad stats[tid] with alignas(64) (or thread-local counters) AND convert Particle to Structure-of-Arrays (SoA) with restrict',
                  detail: 'Stops MESI False Sharing across the 4 cores and replaces strided gathers/12.5% cache density with unit-stride AVX2 loads at 100% density.',
                },
                {
                  id: 'b',
                  label: 'Wrap stats[tid]++ in a global pthread_mutex and keep 64-byte AoS structs',
                  detail: 'A global mutex serializes all 4 threads, and 64-byte AoS leaves 87.5% of every cache line unused.',
                },
                {
                  id: 'c',
                  label: 'Add -ffast-math only; the compiler will automatically pad stats[4] to 256 bytes',
                  detail: '-ffast-math relaxes FP rounding rules and never alters struct/array memory layouts for False Sharing.',
                },
                {
                  id: 'd',
                  label: 'Switch uint64_t stats[4] to atomic_uint32_t[4] so all 4 counters fit in 16 bytes',
                  detail: 'Packing counters tighter keeps them on the exact same 64-byte cache line, preserving False Sharing.',
                },
              ]}
              correctId="a"
              explanation="stats[4] occupies 32 bytes inside a single 64-byte cache line, forcing cross-core MESI RFO ping-pong among all 4 workers; alignas(64) (or thread-local accumulation) eliminates this coherence cliff. Meanwhile, reading 8 bytes out of each 64-byte AoS Particle wastes 87.5% of DRAM/L1D bandwidth and prevents unit-stride loads; converting to SoA with restrict unlocks 100% cache-line density and 8-wide AVX2 FMA execution."
            />
          ),
          notes: (
            <p>
              Notice how thread-level scaling (removing False Sharing across cores) and instruction-level vectorization
              (removing AoS gather stalls inside each core) multiply together: fixing only one leaves 4×–8× performance
              on the table.
            </p>
          ),
        },
      ],
    },
  ],
};
