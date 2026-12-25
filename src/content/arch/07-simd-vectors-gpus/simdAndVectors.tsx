import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function SimdLanesSvg() {
  return (
    <svg
      viewBox="0 0 820 272"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of SISD scalar execution versus AVX2 256-bit and AVX-512 512-bit SIMD execution amortizing fetch and decode"
    >
      {/* Left: Scalar SISD */}
      <rect x="14" y="12" width="236" height="222" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="132" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Scalar SISD (1–2 FLOPs / instr)
      </text>
      <rect x="34" y="48" width="196" height="30" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="132" y="67" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        1× Fetch / Decode / Rename
      </text>
      <line x1="132" y1="78" x2="132" y2="102" stroke="var(--border-strong)" strokeWidth="1.6" />
      <rect x="64" y="104" width="136" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="132" y="126" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a[0] * b[0] + c[0]
      </text>
      <text x="132" y="164" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        16 floats = 16 loop iterations
      </text>
      <text x="132" y="182" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        16× Front-end + ROB pressure
      </text>
      <text x="132" y="212" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Control energy &gt;&gt; ALU energy
      </text>

      {/* Right: Packed SIMD (AVX-512: 16 x FP32) */}
      <rect x="272" y="12" width="534" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="539" y="34" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        Packed SIMD — AVX-512 ZMM (512-bit = 16 × 32-bit FP32 Lanes)
      </text>
      <rect x="306" y="46" width="466" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="539" y="65" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1× Fused Multiply-Add (FMA: a*b+c) → 16 lanes × 2 FLOPs = 32 FLOPs / 1 µop!
      </text>

      {/* Predicate mask bar */}
      <rect x="292" y="86" width="494" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="539" y="101" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Predicate Mask k1: [1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0] — Per-lane enable (0 = merge/skip)
      </text>

      {/* 16 SIMD Lanes */}
      {Array.from({ length: 16 }).map((_, i) => {
        const x = 292 + i * 31;
        const active = i < 12;
        return (
          <g key={i}>
            <rect
              x={x}
              y={120}
              width={27}
              height={54}
              rx={4}
              fill={active ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={active ? 'var(--ok)' : 'var(--border)'}
            />
            <text
              x={x + 13.5}
              y={138}
              textAnchor="middle"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
              fill={active ? 'var(--ok)' : 'var(--text-faint)'}
              fontWeight="700"
            >
              L{i}
            </text>
            <text
              x={x + 13.5}
              y={154}
              textAnchor="middle"
              fontSize="8"
              fontFamily="var(--font-mono)"
              fill={active ? 'var(--text)' : 'var(--text-faint)'}
            >
              {active ? 'FMA' : 'off'}
            </text>
            <text
              x={x + 13.5}
              y={168}
              textAnchor="middle"
              fontSize="7.5"
              fontFamily="var(--font-mono)"
              fill="var(--text-muted)"
            >
              32b
            </text>
          </g>
        );
      })}

      {/* Width annotations */}
      <line x1="292" y1="188" x2="412" y2="188" stroke="var(--teal)" strokeWidth="2.5" />
      <text x="352" y="203" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        128b: SSE / NEON (4×FP32)
      </text>

      <line x1="292" y1="212" x2="536" y2="212" stroke="var(--purple)" strokeWidth="2.5" />
      <text x="414" y="226" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        256b: AVX2 (8×FP32)
      </text>

      <line x1="544" y1="212" x2="785" y2="212" stroke="var(--accent)" strokeWidth="2.5" />
      <text x="665" y="226" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        512b: AVX-512 (16×FP32)
      </text>

      {/* Compact inline glossary strip */}
      <rect x="14" y="242" width="792" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="257.5" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        FP32 = 32-bit float · INT8 = 8-bit int · FMA = 1 multiply + 1 add (2 FLOPs/lane) · vfmadd231ps zmm0&#123;k1&#125;, zmm1, zmm2 = masked AVX-512 FMA
      </text>
    </svg>
  );
}

function SimdjsonPipelineSvg() {
  const chars = ['a', '"', 'b', ',', 'c', '"', 'd', ','];
  const quotes = [0, 1, 0, 0, 0, 1, 0, 0];
  const inStr = [0, 1, 1, 1, 1, 0, 0, 0];
  const structs = [0, 0, 0, 1, 0, 0, 0, 1];
  const real = [0, 0, 0, 0, 0, 0, 0, 1];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <svg
        viewBox="0 0 820 184"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label="simdjson Stage 1 branchless SIMD pipeline transforming 64-byte UTF-8 chunks into structural bitmasks and token indices"
      >
        <defs>
          <marker id="arrSimd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Step 1: 64B input chunk */}
        <rect x="14" y="14" width="166" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
        <text x="97" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
          1. Load 64 B Chunk
        </text>
        <rect x="26" y="44" width="142" height="40" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
        <text x="97" y="61" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
          &#123;"px":104.2,
        </text>
        <text x="97" y="76" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
          "sz":500&#125;...
        </text>
        <text x="97" y="106" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
          2 × 256b AVX2 loads
        </text>
        <text x="97" y="121" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
          (or 1 × 512b ZMM)
        </text>
        <text x="97" y="142" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          0 branches / byte!
        </text>

        <line x1="180" y1="85" x2="212" y2="85" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arrSimd)" />

        {/* Step 2: Classify + Bitmask */}
        <rect x="216" y="14" width="186" height="142" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="309" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
          2. Classify → Bitmask
        </text>
        <text x="309" y="54" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
          vpshufb (16B nibble LUT)
        </text>
        <text x="309" y="69" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
          vpmovmskb (1 bit / byte)
        </text>
        <rect x="228" y="80" width="162" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
        <text x="309" y="94.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
          quotes: 64-bit mask
        </text>
        <rect x="228" y="107" width="162" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
        <text x="309" y="121.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
          struct: 64-bit mask
        </text>
        <text x="309" y="145" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
          UTF-8 validated in parallel
        </text>

        <line x1="402" y1="85" x2="434" y2="85" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arrSimd)" />

        {/* Step 3: Prefix XOR via PCLMULQDQ */}
        <rect x="438" y="14" width="182" height="142" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
        <text x="529" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
          3. Prefix-XOR Strings
        </text>
        <text x="529" y="55" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
          pclmulqdq(quotes, ~0ULL)
        </text>
        <text x="529" y="75" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
          GF(2) carryless multiply
        </text>
        <text x="529" y="90" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
          (XOR shifts, 0 carries) → 1 op!
        </text>
        <rect x="452" y="102" width="154" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
        <text x="529" y="117.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
          real = struct &amp; ~in_str
        </text>
        <text x="529" y="144" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
          Strips &#123; : , inside quotes
        </text>

        <line x1="620" y1="85" x2="652" y2="85" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arrSimd)" />

        {/* Step 4: TZCNT Index Extraction */}
        <rect x="656" y="14" width="150" height="142" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="731" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
          4. Extract Tape
        </text>
        <text x="731" y="58" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
          idx = tzcnt(bits);
        </text>
        <text x="731" y="75" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
          bits &amp;= bits - 1;
        </text>
        <text x="731" y="100" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
          Compact array of token
        </text>
        <text x="731" y="114" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
          byte offsets (structural tape)
        </text>
        <text x="731" y="142" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          &gt; 2.5–3.0 GB/s / core!
        </text>

        <text x="410" y="175" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
          Langdale &amp; Lemire (VLDB 2019): Replaces unpredictable per-byte branches (~15% mispredicts!) with branchless bit-parallel SIMD.
        </text>
      </svg>

      {/* Concrete 8-bit Worked Bitmask Example */}
      <div className="panel-box" style={{ padding: '0.6rem 0.75rem', borderLeft: '3px solid var(--purple)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.45rem' }}>
          <div className="panel-box-title" style={{ margin: 0 }}>
            Worked 8-Byte Trace: How GF(2) Carryless Multiply (<code>clmul(quotes, 0xFF)</code>) Computes Prefix-XOR
          </div>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            Left-to-right by byte index i = 0..7 (bit i = byte i)
          </span>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(170px, 1.45fr) repeat(8, minmax(0, 1fr)) minmax(150px, 1.35fr)',
            gap: '0.24rem',
            alignItems: 'center',
            fontSize: '0.75rem',
          }}
        >
          <div className="mono" style={{ fontWeight: 700, color: 'var(--text-muted)' }}>Input slice (i = 0..7)</div>
          {chars.map((ch, idx) => (
            <div
              key={`c-${idx}`}
              className="mono"
              style={{
                textAlign: 'center',
                padding: '0.18rem 0',
                borderRadius: '4px',
                background: ch === '"' ? 'var(--accent-soft)' : ch === ',' ? 'var(--warn-soft)' : 'var(--bg-subtle)',
                border: `1px solid ${ch === '"' ? 'var(--accent)' : ch === ',' ? 'var(--warn)' : 'var(--border)'}`,
                fontWeight: 700,
              }}
            >
              {ch}
            </div>
          ))}
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', paddingLeft: '0.35rem' }}>Comma at i=3 is inside quotes!</div>

          <div className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>quotes (01000100)</div>
          {quotes.map((b, idx) => (
            <div key={`q-${idx}`} className="mono" style={{ textAlign: 'center', fontWeight: b ? 700 : 400, color: b ? 'var(--accent)' : 'var(--text-faint)' }}>
              {b}
            </div>
          ))}
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', paddingLeft: '0.35rem' }}>1 at opening (1) &amp; closing (5)</div>

          <div className="mono" style={{ color: 'var(--purple)', fontWeight: 700 }}>in_str = clmul(q, 0xFF)</div>
          {inStr.map((b, idx) => (
            <div
              key={`s-${idx}`}
              className="mono"
              style={{
                textAlign: 'center',
                borderRadius: '3px',
                background: b ? 'var(--purple-soft)' : 'transparent',
                color: b ? 'var(--purple)' : 'var(--text-faint)',
                fontWeight: b ? 700 : 400,
              }}
            >
              {b}
            </div>
          ))}
          <div style={{ fontSize: '0.72rem', color: 'var(--purple)', paddingLeft: '0.35rem' }}>01111000 = prefix XOR!</div>

          <div className="mono" style={{ color: 'var(--warn)', fontWeight: 600 }}>struct (commas)</div>
          {structs.map((b, idx) => (
            <div key={`st-${idx}`} className="mono" style={{ textAlign: 'center', fontWeight: b ? 700 : 400, color: b ? 'var(--warn)' : 'var(--text-faint)' }}>
              {b}
            </div>
          ))}
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', paddingLeft: '0.35rem' }}>00010001 (i=3 and i=7)</div>

          <div className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>real = struct &amp; ~in_str</div>
          {real.map((b, idx) => (
            <div
              key={`r-${idx}`}
              className="mono"
              style={{
                textAlign: 'center',
                borderRadius: '3px',
                background: b ? 'var(--ok-soft)' : 'transparent',
                border: b ? '1px solid var(--ok)' : '1px solid transparent',
                color: b ? 'var(--ok)' : 'var(--text-faint)',
                fontWeight: b ? 800 : 400,
              }}
            >
              {b}
            </div>
          ))}
          <div style={{ fontSize: '0.72rem', color: 'var(--ok)', fontWeight: 700, paddingLeft: '0.35rem' }}>
            Only i=7 survives → tzcnt=7!
          </div>
        </div>
      </div>
    </div>
  );
}

const AUTOVEC_CODE = `// 1. SILENT FAILURE: Pointer aliasing prevents auto-vectorization
void saxpy_aliased(size_t n, float a, const float *x, float *y) {
  for (size_t i = 0; i < n; i++) y[i] += a * x[i]; // Might x overlap y?
}

// 2. FIX: 'restrict' promises disjoint pointers -> -O3 emits AVX2/NEON FMAs
void saxpy_fast(size_t n, float a, const float *restrict x, float *restrict y) {
  for (size_t i = 0; i < n; i++) y[i] += a * x[i]; // 8x/16x SIMD vector loop!
}

// 3. BLOCKED: Loop-carried dependency (lane i needs result of lane i-1)
void prefix_sum(size_t n, float *y, const float *restrict x) {
  for (size_t i = 1; i < n; i++) y[i] = y[i - 1] + x[i]; // Serial chain!
}

// 4. REDUCTION: IEEE FP add is NOT associative: (a+b)+c != a+(b+c)
float sum_array(size_t n, const float *restrict x) {
  float acc = 0.0f; // Needs -ffast-math or manual 8-lane intrinsics + hadd
  for (size_t i = 0; i < n; i++) acc += x[i];
  return acc;
}`;

const RVV_CODE = `# RISC-V Vector Extension (RVV 1.0): Vector-Length-Agnostic SAXPY (y[i] = a*x[i] + y[i])
# void saxpy(size_t n, float a, const float *x, float *y)
# VLMAX = LMUL * (VLEN / SEW) — same binary runs on 128b, 256b, 512b, or 2048b silicon!
saxpy_rvv:
    beqz    a0, .done              # if (n == 0) return
.loop:
    vsetvli t0, a0, e32, m4, ta, ma # Ask HW: how many 32b floats (e32) fit in 4 regs (m4)? -> t0 (vl)
    vle32.v v4, (a2)               # Load vl floats from x[] (tail-agnostic auto-masked!)
    vle32.v v8, (a3)               # Load vl floats from y[]
    vfmacc.vf v8, fa0, v4          # y[0..vl-1] += a * x[0..vl-1] (fused FMA)
    vse32.v v8, (a3)               # Store vl floats back to y[]
    sub     a0, a0, t0             # n -= vl
    sh2add  a2, t0, a2             # x += (vl << 2) bytes (vl * 4 B per FP32)
    sh2add  a3, t0, a3             # y += (vl << 2) bytes
    bnez    a0, .loop              # No scalar cleanup epilogue needed!
.done:
    ret`;

export const simdAndVectorsTopic: Topic = {
  id: 'simd-and-vectors',
  number: '7.1',
  title: 'SIMD & Vector-Length-Agnostic ISAs',
  summary:
    'From Flynn’s taxonomy and fixed-width packed SIMD (SSE/AVX2/AVX-512/NEON) to Vector-Length-Agnostic ISAs (ARM SVE/SVE2 & RISC-V RVV), AVX-512 frequency downclocking physics, and production branchless vectorization (simdjson, columnar DBs, HFT).',
  status: 'ready',
  sections: [
    {
      id: 'simd-and-vla-isas',
      number: '7.1.1',
      title: 'Packed SIMD, Compiler Auto-Vectorization & VLA ISAs',
      depth: 'mechanism',
      summary:
        'How SIMD amortizes front-end fetch/decode energy across 4–16+ lanes, how compilers auto-vectorize (and silently fail due to aliasing or loop-carried dependencies), and why ARM SVE and RISC-V RVV abandon fixed register widths.',
      prerequisites: [
        'Chapters 2–4 (Pipelining, Branch Prediction, Superscalar Out-of-Order)',
        'Chapter 5 (64-Byte Cache Lines & Spatial Locality)',
      ],
      terms: [
        'Flynn’s taxonomy',
        'SIMD',
        'FMA',
        'AVX2',
        'AVX-512',
        'ARM NEON',
        'auto-vectorization',
        'pointer aliasing',
        'restrict',
        'horizontal reduction',
        'ARM SVE',
        'RISC-V RVV',
        'Vector-Length-Agnostic',
        'predicate mask',
      ],
      slides: [
        {
          id: 'flynn-and-packed-simd',
          title: 'Flynn’s Taxonomy & Packed SIMD Execution',
          subtitle:
            'When Instruction-Level Parallelism (ILP) hits the superscalar wall, Data-Level Parallelism (DLP) widens the datapath instead of duplicating control logic.',
          tag: 'DLP Architecture',
          takeaway:
            'A single AVX-512 FMA instruction executes 16 fused multiply-adds (32 FLOPs) through one fetch, decode, and ROB entry — cutting control energy per op by >10×.',
          visual: <SimdLanesSvg />,
          terms: ['Flynn’s taxonomy', 'SISD', 'SIMD', 'MIMD', 'FMA', 'FP32', 'INT8', 'SSE', 'AVX2', 'AVX-512', 'ARM NEON', 'predicate mask'],
          notes: (
            <>
              <p>
                In 1972, Michael Flynn classified computer architectures by the multiplicity of instruction and
                data streams: <strong>SISD</strong> (single-core scalar), <strong>SIMD</strong> (one instruction
                applied across a vector of data elements), <strong>MISD</strong> (rare, e.g., fault-tolerant
                lockstep redundancy), and <strong>MIMD</strong> (multi-core CPUs from Chapter 6).
              </p>
              <p>
                In Chapter 4, we saw that scaling a superscalar out-of-order core wider than 6–8 instructions
                per cycle runs into quadratic hardware overhead: issue-queue wakeup/select networks, register
                renaming tables, and reorder buffers burn far more energy than the ALUs themselves.{' '}
                <strong>SIMD breaks that wall</strong> by keeping a single instruction stream while executing the
                same operation across 4, 8, or 16 parallel arithmetic lanes. Two core primitives appear across
                every modern SIMD ISA:
              </p>
              <ul>
                <li>
                  <strong>Fused Multiply-Add (FMA):</strong> Computes <code>a * b + c</code> in one hardware
                  pipeline with a single rounding step — counting as <strong>2 FLOPs per lane</strong> (so 16{' '}
                  <strong>FP32</strong> [32-bit IEEE float] lanes deliver <strong>32 FLOPs</strong> per instruction!).
                </li>
                <li>
                  <strong>Lane Predication (Merge/Zero Masking):</strong> Dedicated mask registers (e.g., AVX-512{' '}
                  <code>k0–k7</code>) hold 1 enable bit per lane. In <code>vfmadd231ps zmm0&#123;k1&#125;, zmm1, zmm2</code>,
                  lanes with <code>k1[i] = 1</code> execute FMA while disabled lanes (<code>0</code>) either
                  preserve their prior value (<em>merge-masking</em>) or write 0 (<em>zero-masking</em>) —
                  handling array tails and conditionals with zero branches!
                </li>
                <li>
                  <strong>Packed SIMD Widths:</strong> <strong>SSE / ARM NEON (128-bit)</strong> holds 4 × FP32
                  or 16 × <strong>INT8</strong> (8-bit integer); <strong>AVX2 (256-bit)</strong> holds 8 × FP32
                  in 16 <code>YMM</code> registers; <strong>AVX-512 (512-bit)</strong> holds 16 × FP32 in 32{' '}
                  <code>ZMM</code> registers.
                </li>
              </ul>
              <Callout kind="invariant" title="SIMD Amortizes Front-End & Cache-Line Overhead">
                Because a single 512-bit AVX-512 load equals one <strong>64-byte L1 cache line</strong> (Chapter
                5), aligned vector loads consume an entire cache line in one micro-op while executing 16 fused
                multiply-adds (32 FLOPs) per cycle per FMA port.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Some Computer Organizations and Their Effectiveness',
              authors: 'Michael J. Flynn',
              venue: 'IEEE Transactions on Computers',
              year: 1972,
            },
          ],
        },
        {
          id: 'auto-vectorization-and-intrinsics',
          title: 'How Software Gets SIMD: Auto-Vectorization, Aliasing & Intrinsics',
          subtitle:
            'Writing plain C/C++/Rust loops rarely guarantees SIMD — compilers silently fall back to scalar code whenever aliasing, dependencies, or FP rounding rules block legality.',
          tag: 'Compiler Bridge',
          takeaway:
            'Auto-vectorization (-O3) breaks silently on pointer aliasing, loop-carried dependencies, early exits, and strict FP reductions — inspect compiler remarks or drop to explicit SIMD intrinsics.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Why Compilers Auto-Vectorize — and the 4 Ways They Silently Bail Out"
                filename="autovec_pitfalls.c"
                language="c"
                code={AUTOVEC_CODE}
                steps={[
                  {
                    title: '1. Pointer Aliasing Silently Kills Vectorization',
                    lines: [1, 2, 3, 4],
                    tag: 'Aliasing Hazard',
                    explanation:
                      'Without proof that x and y do not overlap (e.g., y == x + 1), executing 8 lanes at once could read stale values that an earlier scalar iteration would have overwritten. The compiler either stays scalar or emits bloated runtime overlap checks.',
                  },
                  {
                    title: '2. restrict Unlocks Clean -O3 Auto-Vectorization',
                    lines: [6, 7, 8, 9],
                    tag: 'Zero-Cost Fix',
                    explanation:
                      'C restrict (C++ __restrict__, or Rust &mut [f32] borrow rules!) mathematically guarantees disjoint memory ranges. The compiler immediately emits packed AVX2/AVX-512/NEON FMAs with zero runtime alias checks.',
                  },
                  {
                    title: '3. Loop-Carried Dependencies & Early-Exit Branches',
                    lines: [11, 12, 13, 14],
                    tag: 'Data Hazard',
                    explanation:
                      'When iteration i reads the output of iteration i-1 (recurrences, prefix sums) or contains an early break/return, lanes cannot execute simultaneously without algorithmic rewrites (e.g., parallel Blelloch scan or branchless bitmasks).',
                  },
                  {
                    title: '4. Horizontal Reductions & IEEE-754 Non-Associativity',
                    lines: [16, 17, 18, 19, 20, 21],
                    tag: 'FP Semantics',
                    explanation:
                      'Summing an array into 1 scalar requires collapsing 8/16 vector lanes horizontally via shuffle/add trees. Because floating-point addition is non-associative, strict compilers refuse to reorder lanes unless given -ffast-math or explicit multi-accumulator intrinsics.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                  <div className="panel-box-title">The 3-Tier SIMD Adoption Ladder</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>1. Auto-Vectorization (<code>-O3</code>):</strong> Add <code>restrict</code> + simple unit-stride loops.{' '}
                    <strong>2. Portable SIMD libs:</strong> Google Highway / Rust <code>std::simd</code>.{' '}
                    <strong>3. Raw Intrinsics:</strong> <code>_mm256_fmadd_ps()</code> when compilers miss bit-level tricks (like <code>simdjson</code>).
                  </div>
                </div>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)' }}>
                  <div className="panel-box-title">Verify — Never Guess! (Compiler Diagnostics)</div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Clang: -O3 -Rpass=loop-vectorize -Rpass-missed=loop-vectorize
                    <br />
                    GCC:   -O3 -fopt-info-vec-optimized -fopt-info-vec-missed
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['auto-vectorization', 'pointer aliasing', 'restrict', 'loop-carried dependency', 'horizontal reduction', 'SIMD intrinsics'],
          notes: (
            <>
              <p>
                A classic Staff-level shock: an engineer writes a clean loop expecting 8× AVX2 speedup, ships it
                with <code>-O3</code>, and never notices the compiler emitted 100% scalar code. Compilers must
                prove <strong>as-if equivalence</strong> to scalar execution before vectorizing — and four
                hazards routinely break that proof:
              </p>
              <ol>
                <li>
                  <strong>Pointer Aliasing:</strong> In C/C++, two <code>float*</code> arguments can point to
                  overlapping memory. Adding <code>restrict</code> (or using Rust slices, whose borrow checker
                  forbids mutable aliasing by construction) proves independence.
                </li>
                <li>
                  <strong>Loop-Carried Dependencies:</strong> Any recurrence where iteration <code>i</code> reads
                  iteration <code>i - 1</code> (e.g., running sums, IIR filters) serializes lanes.
                </li>
                <li>
                  <strong>Early-Exit &amp; Unpredictable Branches:</strong> A loop with <code>if (cond) break;</code>{' '}
                  prevents fixed-width SIMD loads from speculatively reading past the end of an array (risking a
                  page fault!).
                </li>
                <li>
                  <strong>Horizontal Lane Reductions:</strong> Vertical SIMD ops (<code>c[i] = a[i] + b[i]</code>)
                  are trivial, whereas horizontal reductions (summing all elements into one <code>float</code>)
                  require accumulating into 4–8 parallel vector lanes inside the loop and running a logarithmic{' '}
                  <code>vextractf128</code> + <code>vhaddps</code> shuffle tree at loop exit. Because IEEE-754
                  rounding depends on addition order, compilers refuse unless you pass <code>-ffast-math</code>{' '}
                  or write the multi-accumulator pattern explicitly with intrinsics (e.g.,{' '}
                  <code>_mm256_fmadd_ps</code>) or portable wrappers like Google Highway.
                </li>
              </ol>
              <Callout kind="production" title="Production Profiling Toolkit: Compiler Vectorization Remarks">
                Never assume <code>-O3</code> vectorized your hot loop! Pass{' '}
                <code>-Rpass=loop-vectorize -Rpass-missed=loop-vectorize</code> (Clang) or{' '}
                <code>-fopt-info-vec-missed</code> (GCC) in CI benchmarks, and inspect disassembly via{' '}
                <code>objdump -d</code> or Compiler Explorer (Godbolt) to verify <code>vfmadd*</code> /{' '}
                <code>fmla</code> instructions actually appear in the inner loop.
              </Callout>
            </>
          ),
        },
        {
          id: 'fixed-simd-vs-vla',
          title: 'Fixed-Width Packed SIMD vs. Vector-Length-Agnostic ISAs (ARM SVE & RISC-V RVV)',
          subtitle:
            'Fixed-width SIMD forces an ISA explosion every generation (MMX → SSE → AVX → AVX-512); VLA ISAs compile one binary that scales from 128-bit to 2048-bit silicon.',
          tag: 'ISA Design',
          fragments: 1,
          takeaway:
            'VLA strip-mining (VLMAX = LMUL × VLEN / SEW) eliminates ISA opcode bloat, fat binaries, and scalar cleanup tail loops.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title">Fixed-Width Packed SIMD (x86 AVX / ARM NEON)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>Vector width is <strong>hardcoded in every opcode</strong> (128b vs 256b vs 512b).</li>
                      <li>Widening silicon forces recompilation &amp; <strong>CPUID dispatch</strong> (<em>fat binaries</em> shipping separate SSE/AVX2/AVX-512 code paths checked at startup).</li>
                      <li>Loop remainder (<code>n % VL</code>) requires messy scalar cleanup loops unless masked.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title">Vector-Length-Agnostic (ARM SVE/SVE2 &amp; RISC-V RVV)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>Hardware exposes physical vector width <code>VLEN</code> dynamically: <code>VLMAX = LMUL × (VLEN / SEW)</code>.</li>
                      <li><strong>Single compiled binary</strong> automatically runs 4× wider on a 512b supercomputer (Fujitsu A64FX) than a 128b phone!</li>
                      <li>Native predication (SVE <code>whilelt</code> mask / RVV <code>vsetvli</code>) handles arbitrary tails cleanly.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <CodeWalkthrough
                title="RISC-V RVV 1.0 Strip-Mining Loop for SAXPY (y[i] = a·x[i] + y[i])"
                filename="saxpy_rvv.s"
                language="nasm"
                code={RVV_CODE}
                steps={[
                  {
                    title: 'Dynamic Hardware Strip-Mining (vsetvli & VLMAX)',
                    lines: [7],
                    tag: 'VLA Core',
                    explanation:
                      'vsetvli asks the CPU: "I have a0 remaining 32-bit elements (SEW=e32) and want to group 4 registers (LMUL=m4). How many fit in VLMAX = LMUL × (VLEN / SEW)?" Hardware returns min(a0, VLMAX) into t0 (vl). Flags ta (tail-agnostic) & ma (mask-agnostic) tell HW it need not preserve inactive tail elements, preventing false rename dependencies.',
                  },
                  {
                    title: 'Predicated Vector Loads & Fused Multiply-Add',
                    lines: [8, 9, 10, 11],
                    tag: 'Tail-Safe',
                    explanation:
                      'All vector loads, FMA arithmetic (vfmacc.vf), and stores operate ONLY on active elements [0..vl-1]. On the final partial iteration when n < VLMAX, hardware automatically masks off inactive tail lanes without risking out-of-bounds page faults!',
                  },
                  {
                    title: 'Pointer Bump via sh2add — Zero Scalar Epilogue',
                    lines: [12, 13, 14, 15],
                    tag: 'Zero Epilogue',
                    explanation:
                      'sh2add computes (vl << 2) + ptr — advancing x and y by vl × 4 bytes (4 B per FP32) using the runtime hardware vl instead of a hardcoded constant. When a0 reaches 0, the loop exits with zero scalar cleanup code.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['ARM SVE', 'SVE2', 'RISC-V RVV', 'vsetvli', 'VLMAX', 'whilelt', 'LMUL', 'SAXPY', 'strip-mining', 'predication', 'LDFF1'],
          notes: (
            <>
              <p>
                Cray supercomputers pioneered vector-length registers in the 1970s; modern{' '}
                <strong>ARM SVE / SVE2</strong> (used in Fujitsu A64FX, AWS Graviton3/4, NVIDIA Grace) and{' '}
                <strong>RISC-V Vector Extension (RVV 1.0)</strong> bring that insight to commodity CPUs. The
                example above implements <strong>SAXPY</strong> (<em>Single-Precision A·X Plus Y</em>,{' '}
                <code>y[i] = a*x[i] + y[i]</code>), the canonical linear-algebra vector kernel.
              </p>
              <MathFormula
                display
                tex="\text{VLMAX} = \text{LMUL} \times \frac{\text{VLEN}}{\text{SEW}}"
              />
              <p>
                Here <code>VLEN</code> is the CPU’s physical vector register width in bits (e.g., 128, 256, or 512),{' '}
                <code>SEW</code> is the Selected Element Width (<code>e32</code> = 32 bits), and{' '}
                <code>LMUL</code> (<code>m4</code> = 4) groups multiple architectural vector registers into one
                logical vector so software amortizes loop overhead and hides memory latency without enlarging
                the physical register file. The <code>ta, ma</code> (<em>tail-agnostic, mask-agnostic</em>) flags
                tell out-of-order hardware that inactive tail/masked lanes can be overwritten freely, eliminating
                false read-after-write dependencies on old register contents.
              </p>
              <p>
                On ARM SVE, the equivalent strip-mining instruction is <code>whilelt p0.s, x_idx, x_n</code>{' '}
                (<em>&ldquo;while less-than&rdquo;</em>), which sets predicate mask register <code>p0</code> bits
                to 1 for every lane where <code>idx + lane &lt; n</code>. SVE also introduces{' '}
                <strong>First-Faulting Loads (<code>LDFF1</code>)</strong>: if lane 0 is valid but higher lanes
                cross onto an unmapped 4 KiB memory page, hardware suppresses the page fault and simply zeroes
                the upper predicate bits — allowing speculative vectorized loops like <code>strlen()</code> to
                scan safely right up to a page boundary without triggering <code>SIGSEGV</code>!
              </p>
            </>
          ),
          references: [
            {
              label: 'The ARM Scalable Vector Extension',
              authors: 'Nigel Stephens, Stuart Biles, Matthias Boettcher, Jacob Eapen, Mbou Eyole, Giacomo Gabrielli, Matt Horsnell, Grigorios Magklis, Alejandro Martinez, Nathanael Premillieu, Alastair Reid, Alejandro Rico, Paul Walker',
              venue: 'IEEE Micro',
              year: 2017,
            },
            {
              label: 'RISC-V "V" Vector Extension Specification v1.0',
              authors: 'RISC-V International',
              year: 2021,
            },
          ],
        },
        {
          id: 'autovec-simd-check',
          title: 'Retrieval Check: Compiler Auto-Vectorization & Pointer Aliasing',
          subtitle: 'Diagnose why an -O3 C/C++ loop stays scalar and how to unlock 8×/16× packed SIMD FMAs.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You compile void saxpy(size_t n, float a, const float *x, float *y) { for (size_t i = 0; i < n; i++) y[i] += a * x[i]; } with clang -O3 -march=native, yet -Rpass-missed=loop-vectorize reports that the compiler emitted a fallback scalar path or runtime overlap guard."
              prompt="What is the primary legality hazard blocking unconditional SIMD vectorization, and what is the idiomatic zero-cost fix?"
              options={[
                {
                  id: 'a',
                  label: 'The loop has a loop-carried recurrence between y[i] and y[i - 1]',
                  detail: 'Each index i reads x[i] and updates y[i] independently if x and y do not overlap',
                },
                {
                  id: 'b',
                  label: 'Potential pointer aliasing (x and y might overlap in memory); annotate parameters with restrict (or use Rust &mut slices)',
                  detail: 'Proves disjoint memory ranges so -O3 emits unconditional packed AVX2/AVX-512/NEON FMA instructions',
                },
                {
                  id: 'c',
                  label: 'Fused Multiply-Add (FMA) cannot operate on 32-bit floats (FP32)',
                  detail: 'FP32 FMA (2 FLOPs/lane) is the canonical workload for SSE/AVX2/AVX-512/NEON',
                },
                {
                  id: 'd',
                  label: 'Horizontal lane reduction non-associativity prevents parallel updates to y[i]',
                  detail: 'SAXPY is a vertical elementwise operation — each lane writes its own y[i] with no horizontal sum',
                },
              ]}
              correctId="b"
              explanation="In C/C++, raw float* pointers can legally alias (e.g., y == x + 1), which would create a hidden loop-carried dependency if 8 or 16 iterations executed in parallel! Adding restrict (C) / __restrict__ (C++) — or relying on Rust’s borrow checker (&[f32] vs &mut [f32]) — mathematically guarantees disjoint buffers and lets -O3 emit clean vector FMAs."
            />
          ),
          terms: ['auto-vectorization', 'pointer aliasing', 'restrict', 'FMA', '-Rpass-missed=loop-vectorize'],
          notes: (
            <p>
              Always verify auto-vectorization in CI with <code>-Rpass=loop-vectorize -Rpass-missed=loop-vectorize</code>{' '}
              (Clang) or <code>-fopt-info-vec-missed</code> (GCC). Once aliasing is cleared, the remaining blockers to
              watch for are genuine loop-carried dependencies (<code>y[i] = y[i-1] + x[i]</code>), early-exit{' '}
              <code>break</code> statements, and strict IEEE-754 floating-point horizontal reductions.
            </p>
          ),
        },
      ],
    },
    {
      id: 'simd-pitfalls-and-bit-parallel',
      number: '7.1.2',
      title: 'SIMD Microarchitectural Pitfalls & Bit-Parallel Systems (simdjson)',
      depth: 'internals',
      summary:
        'Why AVX-512 current spikes trigger turbo license downclocking and HFT tail jitter, why SoA crushes AoS for cache-line bandwidth, and how simdjson uses GF(2) carryless multiplication to parse JSON at >2.5 GB/s per core.',
      prerequisites: [
        'Section 7.1.1 (Packed SIMD & Auto-Vectorization)',
        'Chapter 3 (Branch Misprediction Penalties)',
        'Chapter 5 (64-Byte Cache Lines & Spatial Locality)',
      ],
      terms: [
        'AVX-512 downclocking',
        'PCU',
        'turbo license',
        'APERF/MPERF',
        'SoA vs AoS',
        'vgatherdps',
        'simdjson',
        'vpshufb',
        'pclmulqdq',
        'carryless multiply',
        'tzcnt',
      ],
      slides: [
        {
          id: 'avx512-downclocking-and-layout',
          title: 'Microarchitectural Pitfalls: AVX-512 Downclocking & AoS vs. SoA Layout',
          subtitle:
            'Wider registers are not free: sudden 512-bit current spikes trigger turbo throttling on Intel servers, while strided AoS structs destroy SIMD memory efficiency.',
          tag: 'Production Pitfalls',
          takeaway:
            'Sporadic AVX-512 ops can downclock an entire core by 20–30% via PCU turbo licenses (and add HFT tail jitter), while AoS structs waste 75% of cache bandwidth on scattered gathers — use SoA for SIMD.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Intel Skylake-SP Turbo Frequency License Levels (All-Core Boost Example)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'L0: Scalar / SSE / Light AVX2',
                    sublabel: 'Baseline all-core turbo (no vector throttle)',
                    value: 3.1,
                    displayValue: '3.1 GHz (100%)',
                    tone: 'ok',
                  },
                  {
                    label: 'L1: Heavy AVX2 / Light AVX-512',
                    sublabel: '256b FP FMA or 512b integer/bitwise ops',
                    value: 2.7,
                    displayValue: '2.7 GHz (−13%)',
                    tone: 'warn',
                  },
                  {
                    label: 'L2: Heavy AVX-512 (512b FMA)',
                    sublabel: 'Power Control Unit (PCU) drops clock to guard against voltage droop',
                    value: 2.2,
                    displayValue: '2.2 GHz (−29%)',
                    tone: 'danger',
                  },
                ]}
                footnote="Skylake-SP Xeon Gold illustrative behavior. Ice Lake / Sapphire Rapids narrowed the L0→L2 penalty; AMD Zen 4 splits 512b ops across 2 cycles on 256b pipes ('double-pumped') with minimal clock drop, while Zen 5 uses native 512b pipes."
              />

              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)' }}>
                  <div className="panel-box-title">Array of Structs (AoS) — SIMD Hostile</div>
                  <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    struct Particle &#123; float x, y, z, mass; &#125; p[N];
                    <br />
                    Memory: [x₀ y₀ z₀ m₀ | x₁ y₁ z₁ m₁ | ...]
                  </div>
                  <p style={{ margin: '0.3rem 0 0', fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                    Loading 16 <code>x</code> values touches 4 cache lines via slow scattered gather (<code>vgatherdps</code>) —
                    wasting 75% of cache bandwidth on unused <code>y, z, m</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)' }}>
                  <div className="panel-box-title">Struct of Arrays (SoA) — SIMD Native</div>
                  <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    struct Particles &#123; float x[N], y[N], z[N], mass[N]; &#125;;
                    <br />
                    Memory: [x₀ x₁ x₂ ... x₁₅] (exact 64 B line!)
                  </div>
                  <p style={{ margin: '0.3rem 0 0', fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                    One unit-stride aligned vector load (<code>vmovaps</code>) pulls 16 <code>x</code> values at
                    100% L1 bandwidth — the physical foundation of columnar DBs (Parquet, DuckDB, ClickHouse).
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['AVX-512 downclocking', 'PCU', 'turbo license', 'voltage droop', 'double-pumped 256b', 'APERF/MPERF', 'AoS', 'SoA', 'vgatherdps', 'vmovaps'],
          notes: (
            <>
              <p>
                A famous Staff-level performance trap occurred when engineers enabled <code>-mavx512f</code>{' '}
                globally on Intel Skylake-SP servers and watched <strong>overall throughput drop</strong>! Why?
              </p>
              <p>
                Executing a heavy 512-bit FMA instruction creates an instantaneous current spike (
                <MathFormula tex="di/dt" /> — rapid change in current per nanosecond across package inductance{' '}
                <MathFormula tex="V = L \cdot di/dt" />). That spike causes a brief{' '}
                <strong>voltage droop</strong> (a transient supply voltage sag that could violate transistor
                timing if not buffered by an extra voltage <strong>guardband</strong>). To keep silicon stable,
                Intel’s on-die <strong>Power Control Unit (PCU)</strong> drops the core to a lower frequency{' '}
                <strong>AVX-512 license level (L2)</strong> and holds it there for a{' '}
                <strong>hysteresis window (~1–2 ms cooldown)</strong>. If a service executes only sporadic
                512-bit <code>memcpy</code> or hash ops amidst mostly scalar business logic, it pays a 20–30%
                clock-speed tax on <em>all</em> scalar code for virtually zero vector gain!
              </p>
              <Callout kind="pitfall" title="HFT Tail-Latency Jitter & Kubernetes Noisy Neighbors">
                <strong>High-Frequency Trading (HFT):</strong> Sudden PCU license transitions (L0 → L2) pause
                the clock briefly and cause microsecond tail-latency jitter on order-book ticks — which is why
                many HFT engines either restrict builds to AVX2 (<code>-mno-avx512f</code>) or execute periodic
                dummy AVX-512 &ldquo;warmup&rdquo; instructions to keep the core pinned at a deterministic clock!{' '}
                <strong>Cloud / Kubernetes Multi-Tenancy:</strong> On older Xeon servers (Skylake-SP / Cascade
                Lake) where cores shared clock domains, one pod running heavy AVX-512 ML inference silently
                downclocked co-scheduled neighbor pods on the same socket. Newer Intel Ice Lake / Sapphire Rapids
                moved to per-core frequency scaling, while AMD Zen 4 avoids the cliff by{' '}
                <strong>double-pumping</strong> 512-bit ops (splitting each op into two consecutive cycles on
                256-bit execution pipes; Zen 5 widened to full native 512-bit pipes).
              </Callout>
              <Callout kind="production" title="Production Profiling Toolkit: Measuring Hidden Downclocking">
                Clock throttling is invisible to wall-clock IPC alone. Use Linux <code>perf stat</code> to check
                retired vector instructions (<code>fp_arith_inst_retired.512b_packed_single</code>), turbo
                license residency (<code>core_power.lvl2_turbo_license</code>), and hardware frequency MSRs{' '}
                <strong><code>APERF / MPERF</code></strong>: <code>APERF</code> ticks at the core’s{' '}
                <em>actual</em> effective clock while <code>MPERF</code> ticks at nominal base frequency, so{' '}
                <code>effective_GHz = base_GHz × (ΔAPERF / ΔMPERF)</code> exposes downclocking immediately.
              </Callout>
            </>
          ),
        },
        {
          id: 'production-vectorization-simdjson',
          title: 'Production Vectorization: simdjson, Columnar Scans & HFT Pricing',
          subtitle:
            'SIMD is not just for floating-point matrix math — branchless bit-parallel SIMD turns byte-by-byte parsing and analytics into memory-bandwidth-speed pipelines.',
          tag: 'Systems Engineering',
          takeaway:
            'Replacing data-dependent branches with SIMD bitmasks + GF(2) carryless multiply eliminates branch mispredicts (Ch 3) and unlocks >2.5 GB/s per core JSON parsing.',
          visual: <SimdjsonPipelineSvg />,
          terms: ['simdjson', 'vpshufb', 'vpmovmskb', 'pclmulqdq', 'GF(2) carryless multiply', 'tzcnt', 'structural tape', 'columnar scan'],
          notes: (
            <>
              <p>
                Traditional recursive-descent JSON parsers inspect 1 byte per loop iteration inside a giant{' '}
                <code>switch (c)</code>. Because real JSON mixes strings, numbers, escapes, and punctuation
                unpredictably, the CPU’s branch predictor (Chapter 3) mispredicts ~15% of branches (~15–20 cycle
                flush each), capping scalar parsers around ~150–400 MB/s per core.
              </p>
              <p>
                <strong><code>simdjson</code> (Langdale &amp; Lemire, VLDB 2019)</strong> rewrites lexing as a
                4-stage <strong>branchless bit-parallel SIMD</strong> pipeline over 64-byte chunks:
              </p>
              <ol>
                <li>
                  <strong>Nibble-LUT Classification (<code>vpshufb</code> + <code>vpmovmskb</code>):</strong>{' '}
                  <code>vpshufb</code> uses a 16-byte SIMD register as a hardware 16-entry lookup table indexed
                  in parallel by the low 4-bit and high 4-bit nibbles of every byte — classifying quotes,
                  whitespace, and structural characters (<code>&#123;&#125;[]:,</code>) across 32 bytes in a few
                  cycles. <code>vpmovmskb</code> then packs the high bit of each classified byte into a compact
                  64-bit scalar integer bitmask (1 bit per input byte).
                </li>
                <li>
                  <strong>Prefix-XOR via GF(2) Carryless Multiply (<code>pclmulqdq</code>):</strong> Knowing
                  which bytes lie <em>inside</em> quotes looks serial because every unescaped <code>&quot;</code>{' '}
                  toggles state. A <strong>GF(2) carryless multiply</strong> works just like binary long
                  multiplication except partial products are <em>XORed without carries</em>. Multiplying{' '}
                  <code>quotes</code> by all-1s (<code>0xFFFFFFFFFFFFFFFF</code>, or <code>0xFF</code> in our
                  8-byte worked example above) XORs every shifted copy of <code>quotes</code> together —
                  producing the exact 64-bit prefix-XOR <code>in_str</code> mask in a{' '}
                  <strong>single hardware instruction</strong>! Masking <code>real = struct &amp; ~in_str</code>{' '}
                  instantly drops commas/braces hidden inside quoted strings (like index 3 in{' '}
                  <code>a&quot;b,c&quot;d,</code>).
                </li>
                <li>
                  <strong>Sparse Index Extraction (<code>tzcnt</code> + <code>bits &amp;= bits - 1</code>):</strong>{' '}
                  <code>tzcnt</code> (<em>trailing zero count</em>) returns the byte offset of the lowest set 1
                  bit in 1 cycle, and <code>bits &amp;= bits - 1</code> clears that lowest set bit. Writing those
                  offsets produces a dense <strong>structural tape</strong> (flat array of token positions) at{' '}
                  <strong>2.5–3+ GB/s per core</strong>.
                </li>
              </ol>
              <Callout kind="production" title="Where Else SIMD Dominates Production Systems">
                <strong>Columnar OLAP engines (DuckDB, ClickHouse, Apache Arrow/Velox):</strong> Store columns in
                contiguous SoA buffers and evaluate SQL filters (<code>WHERE price &gt; 100 AND qty &lt; 50</code>)
                on 1,024-row vectors using SIMD comparisons + bitmask compression — eliminating tuple-at-a-time
                virtual call overhead. <strong>Quantitative finance / HFT:</strong> Vectorizes Black-Scholes
                option pricing and Monte Carlo paths across 8–16 strikes per cycle in AVX2/AVX-512 with deterministic
                tail latency.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Parsing Gigabytes of JSON per Second',
              authors: 'Geoff Langdale and Daniel Lemire',
              venue: 'The VLDB Journal',
              year: 2019,
            },
          ],
        },
        {
          id: 'simd-vla-check',
          title: 'Retrieval Check: Fixed-Width SIMD vs. VLA ISAs & Downclocking',
          subtitle: 'Verify your understanding of Vector-Length-Agnostic binaries and SIMD microarchitectural hazards.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You compile a high-throughput bioinformatics alignment binary once for cloud deployment across diverse ARMv9 servers (some with 128-bit vector units, others with 256-bit or 512-bit vector units) and want zero scalar epilogue loops."
              prompt="Which architectural feature enables a SINGLE compiled binary to automatically utilize the full physical vector width on every server without recompiling or CPUID runtime dispatch?"
              options={[
                {
                  id: 'a',
                  label: 'Fixed-width AVX-512 ZMM registers with manual loop unrolling',
                  detail: 'Hardcodes 512-bit vector width directly into x86-64 AVX-512 instruction opcodes',
                },
                {
                  id: 'b',
                  label: 'Vector-Length-Agnostic (VLA) strip-mining + hardware predication (ARM SVE/SVE2 or RISC-V RVV)',
                  detail: 'Queries hardware vector length at runtime (whilelt / vsetvli) and masks tail lanes natively',
                },
                {
                  id: 'c',
                  label: 'Superscalar out-of-order register renaming across scalar registers',
                  detail: 'Extracts ILP rather than scaling vector register width',
                },
                {
                  id: 'd',
                  label: 'Converting Struct-of-Arrays (SoA) data into Array-of-Structs (AoS)',
                  detail: 'AoS degrades SIMD spatial locality and forces strided gathers',
                },
              ]}
              correctId="b"
              explanation="Vector-Length-Agnostic ISAs (ARM SVE/SVE2 and RISC-V RVV) decouple the instruction encoding from the physical hardware vector register width (128b..2048b). Hardware instructions like whilelt (SVE) or vsetvli (RVV) set the active predicate mask and loop stride dynamically per machine, eliminating both ISA opcode proliferation and scalar tail epilogues."
            />
          ),
          terms: ['ARM SVE', 'RISC-V RVV', 'VLA', 'predication', 'strip-mining'],
          notes: (
            <p>
              Also remember the x86-64 corollary from Slide 7.1.2.1: when optimizing server microservices on
              older Intel Xeon generations (Skylake-SP/Cascade Lake), selectively using AVX-512 for tiny sporadic
              routines can hurt aggregate QPS due to L2 frequency throttling — profile IPC <em>and</em> effective
              core frequency (<code>ΔAPERF / ΔMPERF</code>) before enabling <code>-mavx512f</code> globally.
            </p>
          ),
        },
      ],
    },
  ],
};
