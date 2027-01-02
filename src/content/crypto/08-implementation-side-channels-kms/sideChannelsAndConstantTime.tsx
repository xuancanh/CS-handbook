import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { ConstantTimeLeakLab } from './labs/ConstantTimeLeakLab';

const CT_COMPARISON_CODE = `// 1. VULNERABLE: early-exit memcmp leaks prefix match length via branch timing
int insecure_mac_eq(const uint8_t *a, const uint8_t *b, size_t n) {
    for (size_t i = 0; i < n; i++) {
        if (a[i] != b[i]) return 0; // returns early on first mismatch!
    }
    return 1;
}

// 2. CONSTANT-TIME: boolean equality + asm barrier before mask (note: CRYPTO_memcmp returns 0 on match!)
static inline uint32_t ct_barrier_u32(uint32_t x) {
    // Prevents Clang/LLVM from folding bitwise masks back into cmov/branches
    __asm__ volatile("" : "+r"(x) : : );
    return x;
}

int ct_mac_is_equal(const uint8_t *a, const uint8_t *b, size_t n) {
    uint32_t diff = 0;
    for (size_t i = 0; i < n; i++) {
        diff |= (uint32_t)(a[i] ^ b[i]);
    }
    diff = ct_barrier_u32(diff); // barrier BEFORE mask stops LLVM value-range folding!
    uint32_t is_zero = ct_barrier_u32((uint32_t)((int32_t)(diff - 1) >> 31));
    return (int)(is_zero & 1U);  // 1 = equal, 0 = mismatch (opposite of CRYPTO_memcmp!)
}

// 3. CONSTANT-TIME SELECT: returns a when mask == 0xFFFFFFFF, b when mask == 0
uint32_t ct_select_u32(uint32_t mask, uint32_t a, uint32_t b) {
    uint32_t m = ct_barrier_u32(mask);
    return (m & a) | (~m & b);
}`;

function CacheTimingFlushReloadSvg() {
  const lines = Array.from({ length: 16 }, (_, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const x = 42 + col * 86;
    const y = 118 + row * 42;
    const hexStart = idx.toString(16).toUpperCase() + '0';
    const hexEnd = idx.toString(16).toUpperCase() + 'F';
    const isHit = idx === 6;
    return { idx, x, y, hexStart, hexEnd, isHit };
  });

  return (
    <svg
      viewBox="0 0 840 360"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Two-panel diagram: Panel A shows an AES 1024-byte T-table spanning 16 sixty-four-byte L1D cache lines where secret lookup Te0[p_i xor k_i] touches line 6; Panel B shows the three-phase Flush+Reload attack cycle and its AES-NI or bitsliced constant-time mitigation"
    >
      {/* Panel A: AES T-Table Mapping to L1D Cache Lines */}
      <rect
        x="14"
        y="12"
        width="392"
        height="336"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
      />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Secret-Indexed AES T-Table in L1D Cache
      </text>

      <rect
        x="30"
        y="48"
        width="360"
        height="54"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      <text
        x="210"
        y="69"
        textAnchor="middle"
        fontSize="10.8"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--text)"
      >
        idx = pᵢ ⊕ kᵢ ∈ [0..255] → Te0[idx] (1,024 B)
      </text>
      <text
        x="210"
        y="89"
        textAnchor="middle"
        fontSize="10"
        fontFamily="var(--font-mono)"
        fill="var(--text-secondary)"
      >
        64 B L1D line = 16 × 4 B entries ⇒ line = idx &gt;&gt; 4
      </text>

      {/* 4x4 grid of 16 L1D cache lines */}
      {lines.map((ln) => (
        <g key={ln.idx}>
          <rect
            x={ln.x}
            y={ln.y}
            width="78"
            height="34"
            rx="6"
            fill={ln.isHit ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={ln.isHit ? 'var(--danger)' : 'var(--border-strong)'}
            strokeWidth={ln.isHit ? '1.8' : '1.1'}
          />
          <text
            x={ln.x + 39}
            y={ln.y + 15}
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={ln.isHit ? 'var(--danger)' : 'var(--text)'}
          >
            L{ln.idx} {ln.isHit ? '★ HIT' : ''}
          </text>
          <text
            x={ln.x + 39}
            y={ln.y + 28}
            textAnchor="middle"
            fontSize="8.8"
            fontFamily="var(--font-mono)"
            fill={ln.isHit ? 'var(--danger)' : 'var(--text-muted)'}
          >
            {ln.hexStart}–{ln.hexEnd}
          </text>
        </g>
      ))}

      <text x="30" y="308" fontSize="10" fill="var(--text-secondary)">
        Touching L6 reveals top 4 bits (idx &gt;&gt; 4 = 0x6) of pᵢ ⊕ kᵢ.
      </text>
      <text x="30" y="327" fontSize="10" fill="var(--text-secondary)">
        Intersecting ~400 encryptions recovers the full 128-bit AES key.
      </text>

      {/* Panel B: Flush+Reload Cycle & Hardware/Bitslice Fix */}
      <rect
        x="424"
        y="12"
        width="402"
        height="336"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--purple-border)"
        strokeWidth="1.5"
      />
      <text x="440" y="34" fontSize="12" fontWeight="700" fill="var(--purple)">
        B. Flush+Reload Cycle &amp; Constant-Time Fixes
      </text>

      {/* Phase 1: Flush */}
      <rect
        x="440"
        y="48"
        width="370"
        height="56"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      <text x="454" y="69" fontSize="10.8" fontWeight="700" fill="var(--text)">
        1. FLUSH (Attacker): clflush(&amp;Te0[0x60])
      </text>
      <text x="454" y="89" fontSize="9.8" fill="var(--text-secondary)">
        Evicts shared T-table line L6 from L1D/LLC back to main DRAM.
      </text>

      {/* Phase 2: Victim */}
      <rect
        x="440"
        y="114"
        width="370"
        height="56"
        rx="8"
        fill="var(--warn-soft)"
        stroke="var(--warn-border)"
        strokeWidth="1.2"
      />
      <text x="454" y="135" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        2. VICTIM RUNS: AES reads Te0[pᵢ ⊕ kᵢ]
      </text>
      <text x="454" y="155" fontSize="9.8" fill="var(--text-secondary)">
        Only if (pᵢ ⊕ kᵢ) ∈ [0x60..0x6F] does CPU refill L6 into cache.
      </text>

      {/* Phase 3: Reload */}
      <rect
        x="440"
        y="180"
        width="370"
        height="84"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      <text x="454" y="201" fontSize="10.8" fontWeight="700" fill="var(--text)">
        3. RELOAD + TIME: rdtsc; mov Te0[0x60]; rdtsc
      </text>

      <rect
        x="454"
        y="214"
        width="166"
        height="36"
        rx="6"
        fill="var(--danger-soft)"
        stroke="var(--danger)"
        strokeWidth="1.2"
      />
      <text
        x="537"
        y="236"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--danger)"
      >
        Hit ~42 cyc → L6 used!
      </text>

      <rect
        x="630"
        y="214"
        width="166"
        height="36"
        rx="6"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.1"
      />
      <text
        x="713"
        y="236"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Miss ~265 cyc → Unused
      </text>

      {/* Mitigation Box */}
      <rect
        x="440"
        y="276"
        width="370"
        height="58"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
        strokeWidth="1.4"
      />
      <text x="454" y="297" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Constant-Time Elimination: AES-NI or Bitslicing
      </text>
      <text x="454" y="317" fontSize="9.8" fill="var(--text-secondary)">
        x86 aesenc / ARMv8 aese or bitsliced logic = 0 secret memory loads.
      </text>
    </svg>
  );
}

export const sideChannelsAndConstantTimeTopic: Topic = {
  id: 'side-channels-and-constant-time',
  number: '12.1',
  title: 'Constant-Time Engineering, Microarchitectural Leaks & Real Crypto Bugs',
  summary:
    'Bridge mathematical IND-CCA2/EUF-CMA definitions to physical silicon: constant-time masking, AES T-table Flush+Reload cache leaks, compiler branch re-introduction, Lucky 13, Heartbleed, RSA-CRT faults, and dudect Welch t-test verification.',
  status: 'ready',
  sections: [
    {
      id: 'constant-time-microarchitecture',
      number: '12.1',
      title: 'Constant-Time Programming & Microarchitectural Side Channels',
      depth: 'mechanism',
      summary:
        'Why black-box security proofs fail on real CPUs: secret-dependent branches, L1D cache-line lookups, variable-latency DIV instructions, branchless bitmask barriers, and an interactive leakage lab.',
      prerequisites: [
        'Chapter 1 (AES-NI / IND-CCA2)',
        'Chapter 8 (ML-KEM & KyberSlash)',
      ],
      terms: [
        'Constant-Time Programming',
        'Flush+Reload',
        'AES T-Tables',
        'CRYPTO_memcmp',
        'subtle::ConstantTimeEq',
        'Compiler Barrier',
      ],
      slides: [
        {
          id: 'blackbox-vs-silicon',
          title: 'From Black-Box Security Games to Physical Silicon',
          subtitle:
            'Mathematical proofs treat algorithms as pure functions; real CPUs expose control flow, cache lines, and ALU timing',
          tag: 'Concept · The Side-Channel Threat Model',
          fragments: 1,
          takeaway:
            'Constant-time code forbids secret-dependent branches, secret-indexed memory addresses, and variable-latency hardware instructions.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why IND-CCA2 Proofs Miss Side Channels
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Black-Box Assumption:</strong> Security games assume an adversary sees only ciphertext{' '}
                      <MathFormula tex="C" /> or signature <MathFormula tex="\sigma" />—never internal execution trace.
                    </div>
                    <div>
                      <strong>Microarchitectural Reality:</strong> Shared L1/L3 caches, branch predictors, and
                      multi-cycle dividers turn internal secrets into measurable cycle, cache, or power differences.
                    </div>
                  </div>
                </div>

                  <div className="panel-box" style={{ borderColor: 'var(--border-strong)' }}>
                    <div className="panel-box-title">Public Inputs vs. Secrets</div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>
                        <strong>Allowed to affect timing:</strong> Public lengths (<MathFormula tex="|m|" />), algorithm
                        IDs, and public keys.
                      </div>
                      <div>
                        <strong>Forbidden to affect timing:</strong> Private keys, nonces, plaintext bytes, MAC mismatch
                        positions, and padding validity bits.
                      </div>
                    </div>
                  </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The Three Forbidden Secret Sinks
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong>1. Secret Branches:</strong> <code>if (secret_bit)</code> leaks via path length and
                        branch predictor state (e.g., naive square-and-multiply or early-exit <code>memcmp</code>).
                      </div>
                      <div>
                        <strong>2. Secret Memory Indices:</strong> <code>table[secret_byte]</code> changes which 64 B
                        cache line loads, leaking via Flush+Reload or Prime+Probe.
                      </div>
                      <div>
                        <strong>3. Variable-Latency ALUs:</strong> Hardware <code>DIV</code> / <code>IDIV</code> (
                        <strong>ALU</strong> = <em>Arithmetic Logic Unit</em>; e.g., KyberSlash <code>t / 3329</code>)
                        and older multipliers exit early on leading zeros.
                      </div>
                    </div>
                  </div>

                  <Callout kind="invariant" title="Constant-Time = Secret-Independent Trace">
                    Constant-time does <em>not</em> mean fast or fixed-nanosecond wall clock; it means the{' '}
                    <strong>sequence of executed instructions and memory addresses</strong> is identical for all secret
                    values of a given public length.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Even remote attackers over a noisy network can exploit timing differences of a few hundred nanoseconds
                by averaging thousands of TLS or API requests (e.g., Lucky 13, Crosby et al.). Co-located cloud tenants
                sharing physical CPU cores or Last-Level Cache (LLC) slices achieve sub-100-cycle resolution using{' '}
                <code>rdtsc</code> cache attacks.
              </p>
            </>
          ),
        },
        {
          id: 'aes-ttables-flush-reload',
          title: 'Secret-Indexed AES T-Tables & L1 Cache Flush+Reload',
          subtitle:
            'How fast lookup-table AES leaked full 128-bit keys across VMs—and why AES-NI or bitslicing fixes it',
          tag: 'Mechanism · Cache Side Channels',
          fragments: 1,
          takeaway:
            'Indexing a 1 KB AES T-table with secret p_i ^ k_i touches one of sixteen 64 B cache lines, letting Flush+Reload recover the key in ~400 encryptions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CacheTimingFlushReloadSvg />

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                  <Callout kind="pitfall" title="Why Software S-Box Tables Break">
                    A 256-byte AES S-box spans just <strong>four</strong> 64 B cache lines; a 1,024-byte{' '}
                    <code>Te0</code> T-table spans <strong>sixteen</strong> 64 B lines. Any time a victim shares read-only
                    crypto library pages (or L1D sets via SMT/Prime+Probe), cache hits leak high index bits of{' '}
                    <MathFormula tex="p_i \oplus k_i" />.
                  </Callout>
                  <Callout kind="production" title="Hardware & Bitsliced Defenses">
                    Production stacks use <strong>AES-NI</strong> (<code>aesenc</code>/<code>aesenclast</code>) or
                    ARMv8 Crypto Extensions (single-cycle vector instructions, zero memory lookups). Where hardware AES
                    is absent, <strong>bitsliced AES</strong> packs 8/64 blocks across registers using pure bitwise{' '}
                    <code>AND</code>/<code>XOR</code>/<code>OR</code> gates.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through both panels of the cache-timing diagram:</strong> In <strong>Panel A</strong>{' '}
                (left), a 1,024-byte AES lookup table (<code>Te0</code>) spans sixteen 64-byte L1D cache lines (
                <code>L0..L15</code>). Indexing <code>Te0[pᵢ ⊕ kᵢ]</code> brings line <code>L6</code> (highlighted red)
                into cache whenever the top 4 bits equal <code>0x6</code>. In <strong>Panel B</strong> (right), trace
                the 3-phase <strong>Flush+Reload</strong> loop: (1) attacker runs <code>clflush</code> to evict{' '}
                <code>L6</code> to DRAM, (2) victim runs AES, and (3) attacker times a reload with <code>rdtsc</code> —
                ~42 cycles (hit!) proves <code>L6</code> was used, while ~265 cycles (miss) rules it out!
              </p>
              <p>
                Flush+Reload (Yarom &amp; Falkner, 2014) exploits shared read-only pages (such as{' '}
                <code>libcrypto.so</code>). Even when pages are not shared, <strong>Prime+Probe</strong> (Osvik,
                Shamir, Tromer, 2006) evicts entire cache sets on shared <strong>SMT</strong> (<em>Simultaneous
                Multithreading</em>) cores or <strong>LLC</strong> (<em>Last-Level Cache</em>) slices. Both collapse
                completely once secret-indexed table lookups are replaced by <code>AES-NI</code> or bitsliced logic.
              </p>
            </>
          ),
          references: [
            {
              label: 'Cache Attacks and Countermeasures: The Case of AES',
              authors: 'Osvik, D. A., Shamir, A., & Tromer, E.',
              venue: 'CT-RSA 2006',
              year: 2006,
            },
            {
              label: 'FLUSH+RELOAD: A High Resolution, Low Noise, L3 Cache Side-Channel Attack',
              authors: 'Yarom, Y., & Falkner, K.',
              venue: 'USENIX Security 2014',
              year: 2014,
            },
          ],
        },
        {
          id: 'ct-masks-and-compiler-traps',
          title: 'Constant-Time Masks, Rust subtle & Compiler Optimization Traps',
          subtitle:
            'Writing CRYPTO_memcmp and ct_select—and stopping Clang/LLVM from folding masks back into branches',
          tag: 'Internals · C / Rust Constant-Time Patterns',
          fragments: 1,
          takeaway:
            'Use XOR-OR accumulation and branchless masks guarded by inline asm/volatile barriers so LLVM cannot optimize bitwise logic back into cmov or branches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Leaky memcmp vs. Constant-Time Equality & Mask Barrier"
                filename="ct_compare.c"
                language="c"
                code={CT_COMPARISON_CODE}
                steps={[
                  {
                    title: 'Early-Exit memcmp Leaks Prefix Length',
                    lines: [2, 3, 4, 5, 6],
                    tag: 'Vulnerable',
                    explanation:
                      'Returning on the first mismatching byte lets an attacker guess byte 0 across 256 trials, detect the slower 2nd-iteration exit, and forge a full 32-byte MAC in ~8,192 queries instead of 2^256.',
                  },
                  {
                    title: 'XOR-OR Accumulation Touches All Bytes',
                    lines: [16, 17, 18, 19],
                    tag: 'Constant-Time',
                    explanation:
                      'diff |= (a[i] ^ b[i]) executes the exact same loop iterations and memory reads regardless of where bytes differ. diff == 0 iff every byte matched.',
                  },
                  {
                    title: 'Pre-Mask asm Barrier & Branchless Zero-Test',
                    lines: [10, 11, 12, 13, 21, 22, 23],
                    tag: 'Compiler Defense',
                    explanation:
                      'Passing diff through ct_barrier_u32(diff) BEFORE ((int32_t)(diff - 1) >> 31) prevents LLVM value-range folding into cmp/cmov (OpenSSL value_barrier pattern). Note: boolean ct_mac_is_equal returns 1 on match, unlike CRYPTO_memcmp() which returns 0 on match!',
                  },
                  {
                    title: 'Branchless Multiplexer ct_select_u32',
                    lines: [27, 28, 29],
                    tag: 'Selection',
                    explanation:
                      '(m & a) | (~m & b) selects a or b with zero conditional jumps, provided m is already hardened by ct_barrier_u32.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Rust Production Idiom: <code>subtle</code> Crate
                    </div>
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <code>use subtle::&#123;Choice, ConditionallySelectable, ConstantTimeEq&#125;;</code>
                      <br />
                      <code>let ok: Choice = mac_a.ct_eq(&amp;mac_b);</code>
                      <br />
                      <code>let key = u32::conditional_select(&amp;fallback, &amp;real, ok);</code>
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                      <code>subtle::Choice</code> wraps <code>u8</code> (<code>0 | 1</code>) and routes mask generation
                      through <code>core::hint::black_box</code> / volatile reads to block LLVM optimization leaks.
                    </div>
                  </div>

                  <Callout kind="pitfall" title="Clang/LLVM cmov & PHI Folding Trap">
                    Simon et al. (2018) showed LLVM <code>-O2</code> routinely converts C bitwise logic like{' '}
                    <code>if (c) x = a; else x = b;</code> or even arithmetic masks into <code>cmov</code> or secret
                    conditional branches via dead-code/value-range propagation—and on some CPUs even conditional move
                    flags or speculative execution leak. Always inspect compiled assembly!
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle C hazard on line 22: in C, signed right-shift of a negative <code>int32_t</code> is
                implementation-defined prior to C23 (though arithmetic on GCC/Clang). Production libraries like BoringSSL
                and libsodium use unsigned bit-twiddling: since{' '}
                <code>(diff | (0U - diff)) &gt;&gt; 31</code> computes <code>is_nonzero</code> (<code>0</code> when
                equal, <code>1</code> when unequal), canonical unsigned <code>is_zero</code> is{' '}
                <code>1U ^ ((diff | (0U - diff)) &gt;&gt; 31)</code> or{' '}
                <code>((~diff &amp; (diff - 1U)) &gt;&gt; 31) &amp; 1U</code>—avoiding signed shift UB completely! Also
                remember OpenSSL <code>CRYPTO_memcmp()</code> returns <code>0</code> on match and non-zero on mismatch
                (like <code>memcmp</code>), whereas boolean <code>ct_mac_is_equal()</code> returns <code>1</code> on match.
              </p>
            </>
          ),
          references: [
            {
              label: 'What You Get is What You C: Controlling Side Effects in Mainstream C Compilers',
              authors: 'Simon, L., Chisnall, D., & Anderson, R.',
              venue: 'IEEE EuroS&P 2018',
              year: 2018,
            },
          ],
        },
        {
          id: 'lab-constant-time-leak',
          title: 'Interactive Lab: Microarchitectural Leakage & dudect Welch t-Test',
          subtitle:
            'Predict → Observe → Explain across early-exit memcmp, AES T-tables, KyberSlash DIV, and constant-time mask repairs',
          tag: 'Interactive Lab · Section 12.1',
          takeaway:
            'Microarchitectural differences as small as a few CPU cycles cross dudect’s |t| > 4.5 threshold rapidly; constant-time masks + barriers collapse Class A/B distributions together.',
          visual: <ConstantTimeLeakLab />,
          notes: (
            <>
              <p>
                Try all four presets in the lab above. First lock a Step-0 prediction, inspect the cache-line or
                early-exit cycle trace in Step 1, then in Step 2 vary sample count <code>N</code> and toggle the
                constant-time repair to see Welch&apos;s <code>|t|</code> drop below <code>4.5</code>.
              </p>
            </>
          ),
        },
        {
          id: 'check-constant-time-foundations',
          title: 'Diagnostic Check: Cache Timing & Compiler Barriers',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 12.1',
          takeaway:
            'Secret-indexed T-tables leak cache lines under Flush+Reload, and constant-time masks require compiler optimization barriers to prevent branch re-introduction.',
          visual: (
            <CheckQuestion
              scenario="A team replaces memcmp() in their HMAC verifier with a branchless C XOR loop and deploys a pure-C lookup-table AES-128 implementation on a multi-tenant VM host."
              prompt="Which residual side-channel risks remain in this deployment?"
              options={[
                {
                  id: 'a',
                  label: 'XOR loops overflow 64-bit registers on 32-byte tags, while T-tables leak plaintext lengths only.',
                },
                {
                  id: 'b',
                  label: 'LLVM may fold the mask back into a branch without a barrier, and T-tables leak keys via cache lines.',
                },
                {
                  id: 'c',
                  label: 'HMAC-SHA-256 requires secret-dependent padding checks, and AES-NI triggers L1D cache misses.',
                },
                {
                  id: 'd',
                  label: 'Branchless masks break EUF-CMA soundness mathematically, and T-tables fail IND-CPA under 128-bit keys.',
                },
              ]}
              correctId="b"
              explanation="Even without explicit if-statements, optimizing compilers (LLVM/GCC) can infer boolean ranges and turn branchless bitwise expressions back into conditional branches unless guarded by an asm/volatile barrier. Meanwhile, software AES T-tables index memory with secret (p_i ^ k_i), leaking cache lines via Flush+Reload or Prime+Probe on shared hosts."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Walk through the two components the team deployed.
                First, their branchless C XOR loop looks safe in source code, yet without a compiler barrier (
                <code>__asm__ volatile</code> or Rust <code>subtle::Choice</code>), LLVM/GCC can infer value ranges and
                emit a secret-dependent branch. Second, pure-C lookup-table AES indexes memory with{' '}
                <code>p_i ⊕ k_i</code>, leaking 64-byte cache lines under Flush+Reload / Prime+Probe on multi-tenant
                VMs. Option B flags both real risks cleanly.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'real-world-bugs-and-verification',
      number: '12.2',
      title: 'Famous Real-World Crypto Bugs & Empirical Leakage Verification',
      depth: 'internals',
      summary:
        'Analyze Lucky 13, Bleichenbacher/Manger padding oracles, Heartbleed (CVE-2014-0160), RSA-CRT fault injection & Rowhammer, and verify constant-time properties via dudect Welch t-tests and ctgrind tainting.',
      prerequisites: [
        'Section 12.1 (Constant-time rules)',
        'Chapter 3 (MAC-then-Encrypt vs AEAD)',
        'Chapter 4 (CRT-RSA)',
      ],
      terms: [
        'Lucky 13',
        'Heartbleed (CVE-2014-0160)',
        'Bleichenbacher / Manger Oracle',
        'Bellcore RSA-CRT Fault',
        'Rowhammer',
        'dudect (Welch t-test)',
        'ctgrind',
      ],
      slides: [
        {
          id: 'lucky13-and-padding-oracles',
          title: 'Lucky 13 (TLS CBC-HMAC) & RSA Padding Oracles',
          subtitle:
            'How MAC-then-Encrypt compression-block boundaries and non-uniform RSA error handling broke TLS implementations',
          tag: 'Mechanism · Timing & Padding Oracles',
          fragments: 1,
          takeaway:
            'Even with constant-time padding checks, TLS CBC MAC-then-Encrypt leaked 13-byte SHA compression boundaries (Lucky 13)—killed permanently by TLS 1.3 AEAD.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Lucky 13 (AlFardan &amp; Paterson, 2013)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Root Architecture Flaw:</strong> TLS 1.0–1.2 CBC suites used{' '}
                      <strong>MAC-then-Encrypt</strong>: decrypt CBC first, inspect <MathFormula tex="p" /> padding bytes,
                      then compute HMAC over <MathFormula tex="\text{13 B header} \parallel \text{plaintext}" />.
                    </div>
                    <div>
                      <strong>The 13-Byte Timing Cliff:</strong> SHA-1/SHA-256 processes 64-byte compression blocks (with
                      9 bytes of Merkle–Damgård length padding). Stripping <MathFormula tex="p" /> bytes changes how
                      many 64 B compression calls HMAC runs—creating a ~1-compression-block timing delta!
                    </div>
                  </div>
                </div>

                <Callout kind="production" title="Permanent Architectural Fix">
                  TLS 1.3 (RFC 8446) <strong>deleted CBC and MAC-then-Encrypt</strong> altogether, mandating AEAD
                  (AES-GCM / ChaCha20-Poly1305). For legacy TLS 1.2, RFC 7366 Encrypt-then-MAC authenticates the
                  ciphertext <em>before</em> decryption.
                </Callout>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Bleichenbacher (1998) &amp; Manger (2001) RSA Oracles
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong>Bleichenbacher (PKCS#1 v1.5):</strong> If a server reveals whether decrypted{' '}
                        <MathFormula tex="c \cdot s^e \bmod N" /> starts with <code>0x00 0x02</code> (via alert codes or
                        processing time), ~10⁴–10⁶ chosen queries narrow the plaintext interval to recover the TLS
                        premaster secret.
                      </div>
                      <div>
                        <strong>Manger (OAEP):</strong> Even RSA-OAEP (RFC 8017) fell when early implementations leaked
                        whether the leading byte was nonzero (<MathFormula tex="\ge B" />) separately from mask/label
                        failure! Fix: check all conditions in constant time before returning a single generic failure.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did &ldquo;Lucky 13&rdquo; get its name? TLS appends a 13-byte record header (8 B sequence number +
                1 B type + 2 B version + 2 B length) before hashing the decrypted plaintext. Because SHA-256 pads with{' '}
                <code>0x80 || zeros || 64-bit bitlength</code> (9 bytes minimum), a 55-byte payload fits in 1 block while
                a 56-byte payload spills into 2 blocks. Fixing Lucky 13 in constant-time C required running dummy HMAC
                compressions over the maximum possible length—notoriously fragile (e.g., OpenSSL&apos;s later{' '}
                &ldquo;Lucky Microseconds&rdquo; regression).
              </p>
            </>
          ),
          references: [
            {
              label: 'Lucky Thirteen: Breaking the TLS and DTLS Record Protocols',
              authors: 'AlFardan, N. J., & Paterson, K. G.',
              venue: 'IEEE Symposium on Security & Privacy (S&P)',
              year: 2013,
            },
            {
              label: 'Chosen Ciphertext Attacks Against Protocols Based on RSA Encryption Standard PKCS #1',
              authors: 'Bleichenbacher, D.',
              venue: 'CRYPTO 1998',
              year: 1998,
            },
          ],
        },
        {
          id: 'heartbleed-cve-2014-0160',
          title: 'Heartbleed (CVE-2014-0160): Missing Bounds Check vs. Key Secrecy',
          subtitle:
            'How an unvalidated 16-bit length field in RFC 6520 TLS Heartbeat leaked RSA private keys directly from OpenSSL heap RAM',
          tag: 'Production Failure · Memory Safety',
          fragments: 1,
          takeaway:
            'Heartbleed allowed any unauthenticated TLS peer to read 64 KiB slices of process heap per request—proving memory safety is a prerequisite for cryptographic secrecy.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Anatomy of CVE-2014-0160 (OpenSSL 1.0.1–1.0.1f)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div>
                      <strong>Attacker Packet:</strong> Sends TLS Heartbeat (RFC 6520) claiming{' '}
                      <code>payload_length = 65,535</code> bytes while actually transmitting only <strong>3 bytes</strong>{' '}
                      of payload.
                    </div>
                    <div>
                      <strong>The Missing Check:</strong> OpenSSL allocated a 64 KiB reply buffer and executed{' '}
                      <code>memcpy(bp, pl, payload)</code> without verifying{' '}
                      <code>1 + 2 + payload + 16 &lt;= record_length</code>.
                    </div>
                    <div>
                      <strong>Result:</strong> Server echoed back 64 KiB of adjacent heap memory—containing TLS session
                      keys, user passwords/cookies, and even the server&apos;s <strong>RSA private key primes</strong>!
                    </div>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Three Lessons for Production Crypto Systems
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>
                        <strong>1. Memory Safety = Key Safety:</strong> Bounds-checked slices (Rust / safe parsing
                        combinators) eliminate out-of-bounds over-reads by construction.
                      </div>
                      <div>
                        <strong>2. Process / Privilege Isolation:</strong> Never hold long-term private keys in the same
                        address space as untrusted network parsers (Nginx/OpenSSH privilege separation or external HSM
                        PKCS#11).
                      </div>
                      <div>
                        <strong>3. Forward Secrecy Limit:</strong> Ephemeral ECDHE protected past traffic from key theft—until
                        active session keys or long-term certs were scraped live.
                      </div>
                    </div>
                  </div>

                  <Callout kind="pitfall" title="OpenSSL Custom Slab Allocator">
                    OpenSSL&apos;s internal <code>freelist</code> allocator kept freed heap buffers inside user-space
                    pools rather than returning them to the OS, amplifying how much sensitive historical data sat
                    adjacent to TLS receive buffers.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Disclosed in April 2014, Heartbleed required zero prior authentication: an attacker could fire Heartbeat
                requests before the TLS handshake even completed. Because OpenSSL&apos;s RSA private key structures
                existed in the same heap as worker connections, Cloudflare&apos;s Heartbleed challenge famously saw
                researchers extract the server&apos;s RSA private key within hours using Coppersmith/prime-fragment
                reconstruction from leaked memory pages.
              </p>
            </>
          ),
        },
        {
          id: 'fault-injection-rowhammer-crt',
          title: 'Physical & Fault Injection: RSA-CRT Bellcore Attack & Rowhammer',
          subtitle:
            'A single transient bit flip during CRT signing factors RSA modulus N immediately—defeated by verify-after-sign and blinding',
          tag: 'Internals · Fault & Hardware Attacks',
          fragments: 1,
          takeaway:
            'Faulting one prime branch of CRT-RSA lets gcd(s̃^e − m, N) recover p; FIPS-grade signers always verify-after-sign and apply RSA blinding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Bellcore Fault Attack on CRT-RSA (Boneh, DeMillo & Lipton, 1997)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Normal CRT-RSA Signing Split',
                    tex: 's_p = m^{d_p} \\bmod p,\\quad s_q = m^{d_q} \\bmod q,\\quad s = \\text{CRT}(s_p, s_q) \\bmod N',
                    note: 'Signer computes two smaller modular exponentiations mod p and mod q for a 4x speedup, then recombines via Garner’s CRT.',
                  },
                  {
                    label: 'Single Transient Fault in s_q Branch',
                    tex: '\\tilde{s}_q \\neq m^{d_q} \\pmod{q} \\quad \\Longrightarrow \\quad \\tilde{s} \\equiv m^d \\pmod{p},\\;\\; \\tilde{s} \\not\\equiv m^d \\pmod{q}',
                    note: 'A voltage glitch, laser pulse, or DRAM Rowhammer bit-flip corrupts s_q while leaving s_p intact.',
                  },
                  {
                    label: 'Public Verification Identity Fails Mod q Only',
                    tex: '\\tilde{s}^e - m \\equiv 0 \\pmod{p}, \\quad \\tilde{s}^e - m \\not\\equiv 0 \\pmod{q}',
                    note: 'Raising the faulty signature s̃ to public exponent e cancels d modulo p, leaving a multiple of p but not q.',
                  },
                  {
                    label: 'Instant Private Key Factorization via GCD',
                    tex: '\\gcd(\\tilde{s}^e - m \\bmod N,\\; N) = p \\quad \\Longrightarrow \\quad q = N / p',
                    note: 'One Euclidean GCD on a single faulty signature factors N completely and exposes private exponent d!',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                  <Callout kind="invariant" title="Verify-After-Sign Countermeasure">
                    Before returning any CRT-RSA (or deterministic EdDSA/ECDSA) signature, re-verify{' '}
                    <MathFormula tex="s^e \equiv m \pmod N" /> (or check an infective CRT redundancy checksum). Never
                    release a faulty signature!
                  </Callout>
                  <Callout kind="production" title="RSA Blinding & Rowhammer">
                    Compute <MathFormula tex="m' = r^e \cdot m \bmod N" /> with fresh random <MathFormula tex="r" />,
                    sign <MathFormula tex="m'" />, and unblind by <MathFormula tex="r^{-1} \bmod N" />. This defeats
                    timing and power analysis; hardware mitigations add <strong>ECC</strong> (<em>Error-Correcting
                    Code</em>) memory, <strong>TRR</strong> (<em>Target Row Refresh</em>), and double-checks.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Fault injection is not limited to smartcards in physical labs: <strong>Rowhammer</strong> exploits
                capacitive charge leakage between adjacent DRAM rows from software to flip bits inside co-located VMs or
                privileged processes (e.g., flipping bits in OpenSSL RSA keys or deterministic EdDSA/ECDSA nonces,
                turning a deterministic signature scheme into a nonce-reuse-like key recovery attack!).
              </p>
            </>
          ),
          references: [
            {
              label: 'On the Importance of Checking Cryptographic Protocols for Faults',
              authors: 'Boneh, D., DeMillo, R. A., & Lipton, R. J.',
              venue: 'EUROCRYPT 1997',
              year: 1997,
            },
          ],
        },
        {
          id: 'check-real-world-bugs',
          title: 'Diagnostic Check: Lucky 13, Heartbleed & CRT Faults',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 12.2',
          takeaway:
            'RSA-CRT requires verify-after-sign to stop Bellcore GCD factorization, while TLS 1.3 AEAD eliminates Lucky 13 CBC-HMAC timing cliffs.',
          visual: (
            <CheckQuestion
              scenario="During an incident review, a hardware-accelerated CRT-RSA signing service occasionally experiences transient DRAM bit flips and emits one corrupted signature s̃ for a known message m."
              prompt="What is the cryptographic consequence of releasing that single faulty signature s̃?"
              options={[
                {
                  id: 'a',
                  label: 'An attacker computes gcd(s̃^e − m, N) to recover prime factor p and completely break the RSA key.',
                },
                {
                  id: 'b',
                  label: 'An attacker only learns 1 bit of padding parity and needs 2^40 faulty signatures to recover p.',
                },
                {
                  id: 'c',
                  label: 'The public verification exponent e overflows modulus N, invalidating previously issued certificates.',
                },
                {
                  id: 'd',
                  label: 'RSA blinding automatically cancels transient s_q errors so s̃ remains indistinguishable from noise.',
                },
              ]}
              correctId="a"
              explanation="In Boneh–DeMillo–Lipton’s Bellcore fault attack on CRT-RSA, if one branch (s_p) succeeds while the other (s_q) suffers a fault, s̃^e − m is divisible by p but not q. Computing gcd(s̃^e − m, N) immediately reveals p and factors N. Always verify s^e ≡ m (mod N) before outputting CRT-RSA signatures."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Trace the algebra of a single corrupted{' '}
                <code>s_q</code> branch: because <code>s_p</code> succeeded, <code>s̃^e − m</code> equals{' '}
                <code>0 (mod p)</code> yet is nonzero <code>(mod q)</code>—so <code>gcd(s̃^e − m, N)</code> pops out
                prime factor <code>p</code> immediately! Notice why RSA blinding alone does <em>not</em> stop the
                Bellcore attack: blinding multiplies input by <MathFormula tex="r^e" /> and unblinds by{' '}
                <MathFormula tex="r^{-1}" /> afterward, preserving the mod-<code>p</code> vs. mod-<code>q</code> split.
                Always re-verify <MathFormula tex="s^e \equiv m \pmod N" /> before releasing any CRT-RSA signature.
              </p>
            </>
          ),
        },
        {
          id: 'dudect-and-ctgrind-verification',
          title: 'Empirical & Taint Verification: dudect Welch t-Test & ctgrind',
          subtitle:
            'How crypto CI pipelines catch constant-time regressions before release using statistical testing and dynamic taint tracking',
          tag: 'SOTA · Automated Leakage Verification',
          fragments: 1,
          takeaway:
            'ctgrind catches secret branches/indices in Valgrind under an abstract model, while dudect runs Welch’s two-sample t-test on real CPU cycle counts (|t| > 4.5 fails).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="dudect Statistical Constant-Time Test (Reparaz, Balasch & Verbauwhede, 2017)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Fixed-vs-Random Input Partition',
                    tex: '\\text{Class A: } x = x_{\\text{fixed}} \\;(\\text{e.g., } 0\\text{x00}\\dots), \\qquad \\text{Class B: } x \\xleftarrow{\\$} \\{0,1\\}^n',
                    note: 'Interleave millions of randomized executions measuring CPU cycle counter (rdtsc) to cancel thermal/frequency drift.',
                  },
                  {
                    label: 'Pre-Processing / Outlier Cropping',
                    tex: 'X_A, X_B \\leftarrow \\text{crop}_{\\text{percentile}}(\\text{cycles},\\; p_{\\text{max}})',
                    note: 'Drop extreme right-tail OS scheduler interrupts and context switches without biasing fast execution paths.',
                  },
                  {
                    label: 'Welch’s Two-Sample t-Statistic',
                    tex: 't = \\frac{\\bar{X}_A - \\bar{X}_B}{\\sqrt{\\frac{s_A^2}{N_A} + \\frac{s_B^2}{N_B}}}',
                    note: 'Does not assume equal variance between Class A and Class B cycle distributions.',
                  },
                  {
                    label: 'Rejection Threshold |t| > 4.5',
                    tex: '|t| > 4.5 \\implies p < 10^{-5} \\quad (\\text{Reject Constant-Time Null Hypothesis})',
                    note: 'Passing |t| <= 4.5 across 10^6+ traces gives empirical evidence; failing proves a real hardware timing leak.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Dynamic Tainting: Valgrind / <code>ctgrind</code>
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                      <div>
                        <strong>Mechanism:</strong> Mark secret buffers as uninitialized via{' '}
                        <code>VALGRIND_MAKE_MEM_UNDEFINED(sk, len)</code>; run test suite under Valgrind Memcheck.
                      </div>
                      <div>
                        <strong>Strength &amp; Blind Spot:</strong> Zero false negatives for conditional jumps and
                        secret-indexed loads in compiled x86-64 code—but does <em>not</em> catch variable-latency{' '}
                        <code>DIV</code> instructions unless paired with <code>dudect</code>!
                      </div>
                    </div>
                  </div>

                  <Callout kind="production" title="Combine Both in CI">
                    Use <strong>ctgrind / Binsec-Rel</strong> on every PR for deterministic branch/address coverage, plus{' '}
                    <strong>dudect</strong> (e.g., <code>dudect.h</code> or Rust <code>dudect-bencher</code>) on target
                    CPUs to detect microarchitectural ALU leaks like KyberSlash.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In practice, <code>dudect</code> tests multiple cropping percentiles simultaneously (and higher-order
                moments like variance) so a leak concentrated in a subset of inputs isn&apos;t masked by overall mean
                cancellation. Remember: <code>dudect</code> can prove a leak exists when <code>|t| &gt; 4.5</code>,
                whereas passing <code>|t| &le; 4.5</code> is empirical confidence rather than a formal proof across all
                possible CPUs.
              </p>
            </>
          ),
          references: [
            {
              label: 'Dude, is my code constant time?',
              authors: 'Reparaz, O., Balasch, J., & Verbauwhede, I.',
              venue: 'DATE 2017',
              year: 2017,
            },
          ],
        },
        {
          id: 'check-dudect-and-ctgrind',
          title: 'Diagnostic Check: Empirical vs. Taint Verification',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 12.2',
          takeaway:
            'ctgrind detects secret branches and addresses under Valgrind, whereas dudect Welch t-testing on real silicon catches hardware instruction latency leaks like DIV.',
          visual: (
            <CheckQuestion
              scenario="A team runs Valgrind ctgrind over their ML-KEM decapsulation binary and gets zero warnings, yet dudect reports Welch |t| = 14.8 on an ARM Cortex-M target."
              prompt="What best explains why ctgrind passed while dudect flagged a leakage failure?"
              options={[
                {
                  id: 'a',
                  label: 'ctgrind only validates heap bounds like Heartbleed and ignores all conditional jumps.',
                },
                {
                  id: 'b',
                  label: 'dudect uses |t| > 0.5 as its rejection threshold, causing frequent false alarms from noise.',
                },
                {
                  id: 'c',
                  label: 'A variable-latency instruction (e.g. hardware DIV) leaked cycles without branching or indexing.',
                },
                {
                  id: 'd',
                  label: 'Valgrind unmarks secret memory automatically whenever an inline asm barrier executes.',
                },
              ]}
              correctId="c"
              explanation="ctgrind uses Valgrind Memcheck’s uninitialized-value tracking to flag secret-dependent control-flow jumps and memory addresses, but Memcheck treats instructions like integer DIV as valid single operations. On hardware with data-dependent divider cycle counts (like KyberSlash), dudect measures real execution cycles and catches |t| > 4.5."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Separate <em>taint tracking</em> from{' '}
                <em>silicon timing</em>. Valgrind <code>ctgrind</code> checks whether any tainted secret reaches a
                conditional jump or memory address—it catches branches and T-tables with zero false negatives, yet
                treats an instruction like hardware <code>DIV</code> as a valid single step. On real ARM Cortex-M
                silicon where divider cycle counts depend on the dividend (like KyberSlash), <code>dudect</code>{' '}
                measures wall-clock cycles directly and catches <MathFormula tex="|t| = 14.8 \gg 4.5" />. That exact
                gap is why CI pipelines pair both tools!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
