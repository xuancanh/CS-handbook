import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { OverflowFloatControlLab } from './labs/OverflowFloatControlLab';

function EndiannessBytesSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="How the 32-bit hex integer 0x12345678 maps into four memory bytes under Little-Endian versus Big-Endian order"
    >
      <rect x="20" y="14" width="740" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="390" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        32-bit Register Value: 0x12345678 (4 bytes = 32 bits)
      </text>
      <text x="390" y="49" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        MSB (most significant byte) = 0x12   ·   LSB (least significant byte) = 0x78
      </text>

      {/* Little-Endian */}
      <rect x="20" y="76" width="356" height="122" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="198" y="98" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Little-Endian (x86-64, ARM64 default)
      </text>
      <text x="198" y="114" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Least significant byte goes at lowest address
      </text>
      {[
        { addr: '0x100', val: '0x78', note: 'LSB' },
        { addr: '0x101', val: '0x56', note: '' },
        { addr: '0x102', val: '0x34', note: '' },
        { addr: '0x103', val: '0x12', note: 'MSB' },
      ].map((b, i) => (
        <g key={b.addr} transform={`translate(${40 + i * 82}, 126)`}>
          <rect x="0" y="0" width="72" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.3" />
          <text x="36" y="16" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">{b.addr}</text>
          <text x="36" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">{b.val}</text>
          <text x="36" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">{b.note}</text>
        </g>
      ))}

      {/* Big-Endian */}
      <rect x="404" y="76" width="356" height="122" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="582" y="98" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Big-Endian (Network byte order / RFCs)
      </text>
      <text x="582" y="114" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Most significant byte goes at lowest address
      </text>
      {[
        { addr: '0x100', val: '0x12', note: 'MSB' },
        { addr: '0x101', val: '0x34', note: '' },
        { addr: '0x102', val: '0x56', note: '' },
        { addr: '0x103', val: '0x78', note: 'LSB' },
      ].map((b, i) => (
        <g key={b.addr} transform={`translate(${424 + i * 82}, 126)`}>
          <rect x="0" y="0" width="72" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.3" />
          <text x="36" y="16" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">{b.addr}</text>
          <text x="36" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">{b.val}</text>
          <text x="36" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">{b.note}</text>
        </g>
      ))}
    </svg>
  );
}

function FloatNumberLineSvg() {
  return (
    <svg
      viewBox="0 0 780 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Floating-point representable numbers are densely packed near zero and grow exponentially farther apart as magnitude doubles"
    >
      <text x="390" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        IEEE 754 Spacing Doubles Every Power of 2 (Non-Uniform Number Line)
      </text>
      <line x1="40" y1="88" x2="740" y2="88" stroke="var(--border-strong)" strokeWidth="2.5" />

      {/* Dense ticks between 1 and 2 */}
      {Array.from({ length: 16 }).map((_, i) => (
        <line key={`a${i}`} x1={70 + i * 10} y1={77} x2={70 + i * 10} y2={99} stroke="var(--ok)" strokeWidth="1.5" />
      ))}
      <text x="145" y="64" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">gap = 1×ULP</text>
      <text x="70" y="118" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">1.0</text>
      <text x="230" y="118" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">2.0</text>

      {/* Medium ticks between 2 and 4 */}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`b${i}`} x1={230 + i * 24} y1={74} x2={230 + i * 24} y2={102} stroke="var(--accent)" strokeWidth="1.8" />
      ))}
      <text x="326" y="64" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">gap = 2×ULP</text>
      <text x="422" y="118" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">4.0</text>

      {/* Wide ticks between 4 and 8 */}
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={`c${i}`} x1={422 + i * 66} y1={71} x2={422 + i * 66} y2={105} stroke="var(--warn)" strokeWidth="2.1" />
      ))}
      <text x="554" y="64" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">gap = 4×ULP</text>
      <text x="686" y="118" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">8.0</text>

      <rect x="40" y="136" width="700" height="36" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="390" y="158" textAnchor="middle" fontSize="10.4" fontWeight="650" fill="var(--danger)">
        In binary64, spacing reaches 1.0 at 2^52 and 2.0 at 2^53 — beyond 2^53, odd integers cannot even be represented!
      </text>
    </svg>
  );
}

export const bitsIntsFloatsTopic: Topic = {
  id: 'bits-ints-floats',
  number: '1.1',
  title: 'Bits, Bytes, Integers & IEEE 754 Floats',
  summary:
    'How raw bits encode signed and unsigned integers, why signed overflow behaves differently from two’s-complement wraparound, and why 0.1 + 0.2 fails exact equality in binary floating point.',
  status: 'ready',
  sections: [
    {
      id: 'bits-bytes-int-repr',
      number: '1.1.1',
      title: 'Bits, Bytes & Integer Representation',
      depth: 'concept',
      summary: 'A bit is a binary switch; types tell hardware and compilers how to interpret a sequence of bytes.',
      terms: ['bit', 'byte', 'word', 'two’s complement', 'endianness', 'MSB', 'LSB'],
      slides: [
        {
          id: 'pf-1-1-1-primer',
          title: 'Memory Stores Only Bits — Types Give Them Meaning',
          subtitle: 'The same 8 bits (11111111) mean 255 as uint8, -1 as int8, or invalid UTF-8 as text.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Bits have no intrinsic meaning; the type system and CPU instruction choose the interpretation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <p className="panel-box-title">Core Vocabulary (Zero-Lookup Primer)</p>
                  <div className="kv-list">
                    <div className="kv-row"><span><strong>Bit</strong></span><span>One binary digit: 0 or 1</span></div>
                    <div className="kv-row"><span><strong>Byte</strong></span><span>8 bits (256 patterns: 0x00–0xFF)</span></div>
                    <div className="kv-row"><span><strong>MSB / LSB</strong></span><span>Most / Least Significant Bit (or Byte)</span></div>
                    <div className="kv-row"><span><strong>Endianness</strong></span><span>Byte ordering in RAM for multi-byte values</span></div>
                  </div>
                </div>
                <Fragment index={1}>
                  <div className="panel-box">
                    <p className="panel-box-title">Same Byte, Four Meanings</p>
                    <div className="kv-list">
                      <div className="kv-row"><span className="mono">1111_1111 (0xFF)</span><strong>255 (uint8)</strong></div>
                      <div className="kv-row"><span className="mono">1111_1111 (0xFF)</span><strong>−1 (int8)</strong></div>
                      <div className="kv-row"><span className="mono">1111_1111 (0xFF)</span><strong>true (C non-zero bool)</strong></div>
                      <div className="kv-row"><span className="mono">1111_1111 (0xFF)</span><strong>Illegal UTF-8 byte</strong></div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <Callout kind="invariant" title="Foundational Mental Model">
                  Every value in a program — integer, float, boolean, pointer, emoji, or function — is physically stored as a finite bit vector of fixed width W. A <strong>type</strong> is the contract saying which bit patterns are valid and which operations preserve meaning.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              When beginners hit strange bugs like <code>-1 &gt; 1</code> evaluating to true in C, the mystery vanishes once you realize the CPU stores <em>no type tags</em> inside ordinary integer registers. The exact same voltage pattern <code>11111111</code> becomes <code>255</code> or <code>-1</code> depending solely on whether the compiler emits an unsigned or signed instruction. Notice how byte width fixes the total number of representable patterns at <code>2^W</code>: 256 values for 8 bits, ~4.29 billion for 32 bits, and ~1.84×10<sup>19</sup> for 64 bits.
            </p>
          ),
        },
        {
          id: 'pf-1-1-1-endianness',
          title: 'Multi-Byte Values & Byte Order (Endianness)',
          subtitle: 'Reading a 32-bit integer from RAM differs between x86-64 CPUs and network packet headers.',
          tag: 'Visual Diagram',
          takeaway: 'Always convert explicitly at I/O boundaries (big-endian on the wire, native order in registers).',
          visual: <EndiannessBytesSvg />,
          notes: (
            <p>
              Walk through the diagram left to right. Inside a CPU register, <code>0x12345678</code> is a single 32-bit value whose most significant byte is <code>0x12</code> and least significant byte is <code>0x78</code>. When stored in byte-addressed RAM starting at address <code>0x100</code>, hardware must pick an order. <strong>Little-endian</strong> (left box: x86-64, ARM64 default) places the <em>little end</em> (<code>0x78</code>) at the lowest address <code>0x100</code> — convenient because casting an 8-byte integer address down to 4 bytes keeps reading from the same pointer. <strong>Big-endian</strong> (right box: TCP/IP, PNG, many file formats) puts <code>0x12</code> first, matching how humans write numbers left to right. Mixing the two silently turns port <code>80</code> (<code>0x0050</code>) into port <code>20480</code> (<code>0x5000</code>).
            </p>
          ),
        },
        {
          id: 'pf-1-1-1-worked',
          title: 'Worked Example: Encoding −42 in 8-Bit Two’s Complement',
          subtitle: 'Why modern hardware uses two’s complement instead of sign-magnitude: one zero and unified addition.',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'To negate x in two’s complement: invert every bit and add 1 — subtraction reuses the adder circuit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Negating +42 to −42 in 8 Bits (Step-by-Step)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Write +42 in binary',
                    tex: '+42 = 32 + 8 + 2 = (0010\\,1010)_2',
                    note: 'Positive numbers look identical to unsigned binary with MSB = 0.',
                  },
                  {
                    label: '2. Invert every bit (one’s complement)',
                    tex: '\\sim(0010\\,1010)_2 = (1101\\,0101)_2',
                    note: 'Every 0 flips to 1 and every 1 flips to 0.',
                  },
                  {
                    label: '3. Add 1',
                    tex: '(1101\\,0101)_2 + 1 = (1101\\,0110)_2',
                    note: 'Check weight: -128 + 64 + 16 + 4 + 2 = -42!',
                  },
                  {
                    label: '4. Verify +42 + (−42) = 0',
                    tex: '(0010\\,1010)_2 + (1101\\,0110)_2 = (1\\,0000\\,0000)_2 \\equiv 0 \\pmod{256}',
                    note: 'The 9th carry bit is discarded; the 8-bit sum is cleanly 0.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Asymmetric Range Trap">
                  8-bit two’s complement spans <strong>[−128, +127]</strong>, not [−127, +127]. Because <code>−(−128) = +128</code> does not fit in <code>int8</code>, taking <code>abs(INT_MIN)</code> overflows in C/C++ (UB) and panics in Rust debug builds.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Step through the derivation carefully. In two’s complement, the top bit carries weight <strong>−2<sup>W−1</sup></strong> (here <code>−128</code>) while all lower bits keep positive powers of two. That single design choice buys two massive hardware wins: there is only <strong>one representation of zero</strong> (<code>00000000</code>), and the ALU uses the exact same binary adder for both signed and unsigned addition. The only quirk is asymmetry: <code>INT8_MIN</code> is <code>−128</code>, whose negation has no 8-bit representation.
            </p>
          ),
        },
        {
          id: 'pf-1-1-1-check',
          title: 'Quick Check: Two’s Complement & Byte Patterns',
          subtitle: 'Verify your mental model before moving to overflow semantics.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="An 8-bit register holds 1000_0000 (0x80). What values does it represent as uint8 vs. int8 (two’s complement)?"
              options={[
                { id: 'a', label: 'uint8 = 128, int8 = −0' },
                { id: 'b', label: 'uint8 = 128, int8 = −128' },
                { id: 'c', label: 'uint8 = 127, int8 = −127' },
                { id: 'd', label: 'uint8 = 256, int8 = −128' },
              ]}
              correctId="b"
              explanation="In 8-bit unsigned binary, bit 7 has weight +128. In two’s complement, bit 7 has weight −128 and there is no negative zero, so 1000_0000 is the unique minimum signed value INT8_MIN = −128."
            />
          ),
          notes: (
            <p>
              Remember: two’s complement never wastes a bit pattern on <code>−0</code>. That extra pattern becomes the minimum representable value <code>−2^(W−1)</code>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'integer-overflow-ub',
      number: '1.1.2',
      title: 'Integer Overflow: Signed UB vs. Two’s-Complement Wrap',
      depth: 'mechanism',
      summary: 'Why overflowing an unsigned integer wraps predictably, while overflowing a signed integer in C/C++ lets the compiler delete your safety checks.',
      terms: ['overflow', 'wraparound', 'undefined behavior', 'saturating', 'checked arithmetic'],
      slides: [
        {
          id: 'pf-1-1-2-motivation',
          title: 'The Four Ways Languages Handle Integer Overflow',
          subtitle: 'When a + b falls outside [MIN, MAX], hardware wraps — languages disagree on what that means.',
          tag: 'Comparison',
          fragments: 1,
          takeaway: 'Never assume signed overflow wraps everywhere: check your language’s specification and build flags.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Evaluating 127 + 1 on an 8-bit Signed Integer Across Semantics"
                columns={['Semantic Mode', 'Result / Action', 'Status']}
                steps={[
                  {
                    label: 'Wrap (mod 2^8)',
                    summary: 'Go, Java, JS TypedArrays, Rust wrapping_add, C/C++ unsigned',
                    status: 'normal',
                    state: {
                      Input: '127 (0x7F) + 1',
                      Output: '-128 (0x80)',
                      Contract: 'Well-defined modular wrap',
                    },
                  },
                  {
                    label: 'Trap / Panic',
                    summary: 'Rust debug mode, Swift default arithmetic, Python OverflowError on fixed buffers',
                    status: 'ok',
                    state: {
                      Input: '127 (0x7F) + 1',
                      Output: 'Runtime trap / panic',
                      Contract: 'Stops silent corruption immediately',
                    },
                  },
                  {
                    label: 'Saturating',
                    summary: 'DSP audio, image pixels, Rust saturating_add',
                    status: 'ok',
                    state: {
                      Input: '127 (0x7F) + 1',
                      Output: '127 (clamped at MAX)',
                      Contract: 'Never wraps positive volume to silence',
                    },
                  },
                  {
                    label: 'Undefined Behavior',
                    summary: 'C and C++ signed integers (int, int32_t, int64_t)',
                    status: 'fault',
                    state: {
                      Input: '127 (0x7F) + 1',
                      Output: 'Compiler assumes impossible!',
                      Contract: 'Can delete bounds checks completely',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Real-World CVE Class: Allocation Size Wrap">
                  Suppose an image parser computes <code>malloc(width * height * 4)</code> in 32-bit unsigned arithmetic. With <code>width = 65536, height = 16385</code>, the product wraps to <code>4096</code> bytes — succeeding allocation — before a loop writes gigabytes past the buffer!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Step through all four pills. Notice that <strong>wrapping</strong> is only safe when you explicitly want modular arithmetic (hash functions, ring-buffer counters, cryptography). For business quantities, counts, or memory sizes, wrapping turns a huge positive request into a tiny allocation or negative balance. <strong>Saturating</strong> arithmetic clamps at <code>MAX</code> or <code>MIN</code> — ideal for pixels or audio samples so loud sound stays loud instead of flipping to negative. <strong>Trapping/checked</strong> arithmetic catches bugs during tests and fails loudly in production.
            </p>
          ),
        },
        {
          id: 'pf-1-1-2-code',
          title: 'How C’s Signed Overflow UB Deletes Your Security Check',
          subtitle: 'Optimizers assume signed overflow never happens — and fold x + 1 < x directly to false.',
          tag: 'Code Walkthrough',
          takeaway: 'Write overflow checks BEFORE doing the arithmetic, or use explicit checked intrinsics.',
          visual: (
            <CodeWalkthrough
              title="Broken Post-Overflow Check vs. Safe Pre-Check (C)"
              filename="overflow_check.c"
              language="c"
              code={`#include <limits.h>
#include <stdbool.h>

// BUG: If x == INT_MAX, (x + 1) is signed UB!
// GCC/Clang -O2 assumes x + 1 > x is ALWAYS true.
bool bad_would_overflow(int x) {
    return (x + 1) < x;   // Compiled to: return false;
}

// SAFE: Never performs overflowing arithmetic.
bool safe_would_overflow_add(int a, int b) {
    if (b > 0 && a > INT_MAX - b) return true;
    if (b < 0 && a < INT_MIN - b) return true;
    return false;
}`}
              steps={[
                {
                  title: 'Why the naive check looks right',
                  lines: [6, 7],
                  explanation: 'On two’s-complement hardware, INT_MAX + 1 wraps to INT_MIN, which is less than INT_MAX. You expect this check to return true.',
                  tag: 'Intuition',
                },
                {
                  title: 'Why -O2 erases it',
                  lines: [4, 5, 7],
                  explanation: 'Because signed overflow is UB in the C standard, the optimizer deduces: “In every valid program, x + 1 > x.” It replaces the whole function with mov eax, 0; ret.',
                  tag: 'Optimizer',
                },
                {
                  title: 'Algebraically safe pre-check',
                  lines: [11, 12, 13, 14],
                  explanation: 'Subtracting b from INT_MAX when b > 0 cannot overflow! Better yet, C23 provides <stdckdint.h> ckd_add(&out, a, b), and Rust provides a.checked_add(b).',
                  tag: 'Fix',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This is one of the most famous traps in systems programming. Compilers do not try to be malicious — they exploit UB promises to optimize loop bounds (e.g., assuming <code>for (int i = 0; i &lt;= n; i++)</code> terminates when <code>i</code> fits in a 64-bit register). When you write <code>(x + 1) &lt; x</code> to detect overflow, the optimizer eliminates your guard silently under <code>-O2</code>. Always check <em>before</em> adding, or use compiler/language checked helpers.
            </p>
          ),
        },
        {
          id: 'pf-1-1-2-check',
          title: 'Quick Check: Unsigned vs. Signed Addition',
          subtitle: 'Check your understanding of the C standard vs. Rust semantics.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="Which expression is guaranteed to return the same wrapped result without undefined behavior in standard C?"
              options={[
                { id: 'a', label: 'int x = INT_MAX; return x + 1;' },
                { id: 'b', label: 'int x = INT_MIN; return -x;' },
                { id: 'c', label: 'uint32_t x = UINT32_MAX; return x + 1;' },
                { id: 'd', label: 'int x = INT_MAX; return (x + 1) < x;' },
              ]}
              correctId="c"
              explanation="In standard C, unsigned integer overflow is strictly defined as modulo 2^W arithmetic, so UINT32_MAX + 1u is guaranteed to equal 0. All three signed options invoke undefined behavior."
            />
          ),
          notes: (
            <p>
              Keep this rule pinned mentally: in C/C++, <em>unsigned</em> wraps deterministically, while <em>signed</em> overflow is undefined behavior. In modern Rust, use explicit method names (<code>checked_add</code>, <code>wrapping_add</code>, <code>saturating_add</code>) so every reader knows your exact intent.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ieee-754-floats',
      number: '1.1.3',
      title: 'IEEE 754 Floating Point & Why 0.1 + 0.2 != 0.3',
      depth: 'internals',
      summary: 'Exact layout of binary64 floats, why base-10 fractions repeat in base 2, ULP spacing, and special values NaN, ±Inf, and −0.0.',
      terms: ['IEEE 754', 'mantissa', 'significand', 'exponent bias', 'ULP', 'subnormal', 'NaN'],
      slides: [
        {
          id: 'pf-1-1-3-bitfield',
          title: 'Inside a 64-Bit IEEE 754 Float (binary64)',
          subtitle: 'Scientific notation in base 2: (−1)^s × (1.fraction) × 2^(exponent − 1023).',
          tag: 'Interactive BitField',
          takeaway: 'Every normal float stores 53 bits of precision (52 stored + 1 implicit leading bit) across ~300 orders of magnitude.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BitField
                title="IEEE 754 binary64 (JS number / C double / Python float / Rust f64)"
                wordWidthLabel="64-bit float"
                defaultSelectedId="frac"
                segments={[
                  {
                    id: 'sign',
                    bits: '63',
                    name: 'Sign',
                    value: '0',
                    widthWeight: 1,
                    tone: 'danger',
                    description: '0 means positive, 1 means negative. Even zero has a sign bit (+0.0 vs −0.0).',
                    hardwareEffect: 'Negating a float only flips bit 63.',
                  },
                  {
                    id: 'exp',
                    bits: '62:52',
                    name: 'Exponent (11 bits)',
                    value: 'bias 1023',
                    widthWeight: 2.6,
                    tone: 'warn',
                    description: 'Stored unsigned [0..2047] minus bias 1023 gives powers 2^−1022..2^+1023. All-0 = zero/subnormal; all-1 = ±Inf/NaN.',
                    hardwareEffect: 'Biased encoding lets hardware compare positive floats using integer comparison.',
                  },
                  {
                    id: 'frac',
                    bits: '51:0',
                    name: 'Fraction / Significand (52 bits)',
                    value: '1.xxx…',
                    widthWeight: 6.4,
                    tone: 'accent',
                    description: 'Stores the fractional bits after the binary point. Normal numbers assume an implicit leading 1, yielding 53 bits (~15–17 decimal digits).',
                    hardwareEffect: 'Rounding occurs at bit 53 (round-to-nearest-even by default).',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <p className="panel-box-title">Formula (Normal Numbers)</p>
                  <MathFormula tex="x = (-1)^s \cdot \left(1 + \sum_{k=1}^{52} b_{52-k}\,2^{-k}\right) \cdot 2^{E - 1023}" display />
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <p className="panel-box-title">Variable Key</p>
                  <div className="kv-list">
                    <div className="kv-row"><span><code>s</code></span><span>Sign bit (0 or 1)</span></div>
                    <div className="kv-row"><span><code>E</code></span><span>Unsigned 11-bit exponent (1..2046)</span></div>
                    <div className="kv-row"><span><code>b_i</code></span><span>Stored fraction bits (0 or 1)</span></div>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of a float as base-2 scientific notation: just like <code>1.25 × 10^3</code> keeps a fixed number of significant digits while sliding the decimal point, IEEE 754 keeps <strong>53 binary digits</strong> of precision while sliding the binary point with an 11-bit exponent. Because the exponent is biased by <code>+1023</code>, positive floats sort in the exact same order as unsigned 64-bit integers — a brilliant hardware shortcut. Click each bit segment above to inspect its exact special-value rules.
            </p>
          ),
        },
        {
          id: 'pf-1-1-3-worked',
          title: 'Worked Example: Why 0.1 + 0.2 Equals 0.30000000000000004',
          subtitle: 'Just as 1/3 repeats forever in base 10 (0.3333…), 1/10 repeats forever in base 2.',
          tag: 'Worked Example',
          takeaway: 'Never store money in floats — store integer minor units (cents/satoshis) or arbitrary-precision decimals.',
          visual: (
            <Derivation
              title="Exact Binary Expansion & Rounding of 0.1 + 0.2"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Convert 0.1 to base 2 by doubling',
                  tex: '0.1_{10} = (0.0\\overline{0011})_2 = 1.100110011\\ldots_2 \\times 2^{-4}',
                  note: '1/10 contains factor 5, which does not divide any power of 2, so the pattern 0011 repeats infinitely.',
                },
                {
                  label: '2. Round 0.1 and 0.2 to 53 bits (nearest-even)',
                  tex: '\\text{fl}(0.1) \\approx 0.10000000000000000555,\\quad \\text{fl}(0.2) \\approx 0.20000000000000001110',
                  note: 'Both inputs round UP slightly because their truncated tail exceeds half an ULP.',
                },
                {
                  label: '3. Add and round again',
                  tex: '\\text{fl}(\\text{fl}(0.1) + \\text{fl}(0.2)) = 0.300000000000000044408920985\\ldots',
                  note: 'Because the exact binary64 neighbor below is 0.29999999999999998890, the sum rounds to 0.30000000000000004.',
                },
                {
                  label: '4. Compare against fl(0.3)',
                  tex: '\\text{fl}(0.3) = 0.29999999999999998890 \\neq \\text{fl}(0.1) + \\text{fl}(0.2)',
                  note: 'They differ by 1 ULP (5.55 × 10⁻¹⁷), so == returns false!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Every student remembers learning <code>0.1 + 0.2 !== 0.3</code>, but the <em>reason</em> is completely analogous to base 10: <code>1/3 + 1/3 + 1/3</code> rounded to 3 digits is <code>0.333 + 0.333 + 0.333 = 0.999 ≠ 1.000</code>. In base 2, any fraction whose reduced denominator has a prime factor other than 2 (like <code>5</code> in <code>1/10</code>) repeats forever. When testing float equality in engineering, compare relative tolerance <code>|a − b| ≤ eps × max(1, |a|, |b|)</code> — and for finance, use integer cents or <code>Decimal</code>.
            </p>
          ),
        },
        {
          id: 'pf-1-1-3-ulp',
          title: 'Non-Uniform Spacing & Special Values (NaN, ±Inf, −0.0)',
          subtitle: 'Floating-point numbers are NOT evenly spaced across the number line.',
          tag: 'Visual Diagram',
          fragments: 1,
          takeaway: 'Every time the magnitude doubles, the gap between consecutive floats (1 ULP) doubles too.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FloatNumberLineSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <p className="panel-box-title">NaN (Not a Number)</p>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      From <code>0.0 / 0.0</code> or <code>sqrt(-1)</code>. <strong>NaN !== NaN</strong> is always true! Breaks sorting &amp; hash sets.
                    </p>
                  </div>
                  <div className="panel-box">
                    <p className="panel-box-title">±Infinity</p>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      From overflow or <code>1.0 / 0.0</code>. Propagates cleanly without crashing until an indeterminate op yields <code>NaN</code>.
                    </p>
                  </div>
                  <div className="panel-box">
                    <p className="panel-box-title">−0.0 &amp; Subnormals</p>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <code>−0.0 === +0.0</code>, yet <code>1/−0.0 = −Inf</code>. Subnormals fill the gap near 0 to preserve gradual underflow.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look at the spacing diagram: floats behave like a logarithmic ruler. Between <code>1.0</code> and <code>2.0</code>, there are <code>2^52</code> floats. Between <code>2.0</code> and <code>4.0</code>, there are still <code>2^52</code> floats, so each step is twice as wide! That is why JavaScript’s <code>Number.MAX_SAFE_INTEGER</code> is <code>2^53 − 1</code>: once you hit <code>2^53</code>, adding 1 vanishes silently. Notice also the three special IEEE 754 traps on the bottom row — especially <code>NaN !== NaN</code>, which breaks naive binary search trees and hash maps if unvalidated.
            </p>
          ),
        },
        {
          id: 'pf-1-1-3-chart',
          title: 'Exact Integer Precision Budget Across Numeric Formats',
          subtitle: 'Comparing maximum contiguous exact integer value (before rounding skips integers).',
          tag: 'Metric Chart',
          visual: (
            <MetricChart
              title="Exact Contiguous Integer Digits (log10 scale of precision bits)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                { label: 'FP8 (E4M3)', sublabel: 'AI inference weights', value: 4, displayValue: '4 bits (exact ≤ 16)', tone: 'danger' },
                { label: 'BF16 (bfloat16)', sublabel: 'ML training activations', value: 8, displayValue: '8 bits (exact ≤ 256)', tone: 'warn' },
                { label: 'FP16 (binary16)', sublabel: 'GPU half precision', value: 11, displayValue: '11 bits (exact ≤ 2,048)', tone: 'purple' },
                { label: 'FP32 (float)', sublabel: 'Graphics / ML', value: 24, displayValue: '24 bits (exact ≤ 16.7M)', tone: 'teal' },
                { label: 'FP64 (double)', sublabel: 'JS number / Python float', value: 53, displayValue: '53 bits (exact ≤ 9×10¹⁵)', tone: 'accent' },
                { label: 'int64', sublabel: 'Signed 64-bit integer', value: 63, displayValue: '63 bits (exact ≤ 9.2×10¹⁸)', tone: 'ok' },
              ]}
              footnote="Notice why 64-bit database IDs (Snowflake IDs) get silently corrupted when parsed as JS IEEE 754 double!"
            />
          ),
          notes: (
            <p>
              That footnote causes real production outages every year! A 64-bit Snowflake ID or Stripe/Twitter integer ID fits inside <code>int64</code> (63 value bits), but when JSON sends it to a browser without quotes, JavaScript parses it into an <code>FP64</code> (53 value bits), silently rounding the bottom digits and loading the wrong record. Always serialize 64-bit IDs as JSON strings.
            </p>
          ),
        },
      ],
    },
    {
      id: 'arithmetic-sota-lab',
      number: '1.1.4',
      title: 'Interactive Lab & Modern Arithmetic Safety (2024–2026)',
      depth: 'sota',
      summary: 'Experiment directly with 8-bit overflow, IEEE 754 bit layouts, and loop invariants, then review modern language defenses.',
      terms: ['stdckdint.h', 'checked_add', 'BF16', 'FP8', 'safe integers'],
      slides: [
        {
          id: 'pf-1-1-4-lab',
          title: 'Interactive Lab: Overflow, IEEE 754 & Control Flow',
          subtitle: 'Switch between all three tabs to test signed/unsigned overflow, binary64 rounding, and loop invariants live.',
          tag: 'Interactive Lab',
          visual: <OverflowFloatControlLab />,
          notes: (
            <p>
              Try these three experiments: (1) In Tab 1, click <strong>INT8_MAX + 1</strong> and toggle between <code>int8</code> and <code>uint8</code> to see why hardware flags <code>OF</code> and <code>CF</code> mean different things. (2) In Tab 2, click <strong>2^53 + 1</strong> and <strong>1e16 + 1 − 1e16</strong> to watch IEEE 754 precision loss directly in the mantissa bits. (3) In Tab 3, uncheck <code>denom != 0</code> to watch short-circuiting prevent a division-by-zero crash, then step through binary search to verify the half-open invariant <code>[lo, hi)</code>.
            </p>
          ),
        },
        {
          id: 'pf-1-1-4-sota',
          title: 'Modern Arithmetic Safety Standards (2024–2026)',
          subtitle: 'How modern compilers, languages, and accelerators prevent silent numeric bugs.',
          tag: 'SOTA Synthesis',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <p className="panel-box-title">Languages &amp; Compilers</p>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>C23</strong></span><span><code>&lt;stdckdint.h&gt;</code> &amp; arbitrary <code>_BitInt(N)</code></span></div>
                  <div className="kv-row"><span><strong>Rust / Zig</strong></span><span>Trapping debug builds + explicit wrap/sat/checked APIs</span></div>
                  <div className="kv-row"><span><strong>Swift</strong></span><span>Traps on overflow by default (<code>&amp;+</code> opts into wrap)</span></div>
                  <div className="kv-row"><span><strong>Sanitizers</strong></span><span><code>-fsanitize=undefined</code> / <code>-fwrapv</code> in CI</span></div>
                </div>
              </div>
              <div className="panel-box">
                <p className="panel-box-title">Modern Floating-Point Ecosystem</p>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>IEEE 754-2019</strong></span><span>Adds <code>minimum</code>/<code>maximum</code> NaN-propagating ops</span></div>
                  <div className="kv-row"><span><strong>BF16 / FP8</strong></span><span>Wide exponent range for AI without overflow</span></div>
                  <div className="kv-row"><span><strong>BigInt / Decimal</strong></span><span>Standard across JS, Python, Rust, SQL for money/IDs</span></div>
                  <div className="kv-row"><span><strong>Kahan / Pairwise</strong></span><span>Compensated summation cuts drift from O(n) to O(1)</span></div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Modern engineering has moved decisively away from silent UB toward <em>explicit numeric intent</em>. In C, compile tests with <code>-fsanitize=undefined</code> and use C23 <code>ckd_add</code> when possible. In ML systems, BF16 and FP8 trade mantissa bits for wider dynamic range or bandwidth, making compensated summation and overflow scaling (loss scaling) essential everyday engineering tools.
            </p>
          ),
        },
      ],
    },
  ],
};
