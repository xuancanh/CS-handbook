import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, MetricChart } from '@/primitives';
import { ErasureCodingLrcLab } from './labs/ErasureCodingLrcLab';

const PSHUFB_CODE = `// PSHUFB (AVX2 / AVX-512) Nibble-Split GF(2^8) Multiply-XOR Kernel (Intel ISA-L style)
// Precomputed once per parity coefficient c:
//   tbl_lo[0..15] = c * (0x00..0x0F)
//   tbl_hi[0..15] = c * (0x00, 0x10, 0x20, ..., 0xF0)
void gf_mul_xor_avx2(size_t len, const uint8_t *src, uint8_t *dst,
                     __m256i tbl_lo, __m256i tbl_hi) {
    __m256i mask_0f = _mm256_set1_epi8(0x0F);
    for (size_t i = 0; i < len; i += 32) {
        __m256i v   = _mm256_loadu_si256((const __m256i *)(src + i));
        __m256i lo  = _mm256_and_si256(v, mask_0f);          // low 4-bit nibble
        __m256i hi  = _mm256_and_si256(_mm256_srli_epi16(v, 4), mask_0f); // high nibble
        __m256i p_l = _mm256_shuffle_epi8(tbl_lo, lo);       // 32 parallel 16B lookups!
        __m256i p_h = _mm256_shuffle_epi8(tbl_hi, hi);       // 32 parallel 16B lookups!
        __m256i prod = _mm256_xor_si256(p_l, p_h);           // c * v = c*hi ^ c*lo
        __m256i cur  = _mm256_loadu_si256((const __m256i *)(dst + i));
        _mm256_storeu_si256((__m256i *)(dst + i), _mm256_xor_si256(cur, prod));
    }
}`;

export const simdIsalAndProductionTopic: Topic = {
  id: 'simd-isal-and-production',
  number: '6.3',
  title: 'Intel ISA-L SIMD GF(2⁸) Acceleration & Exabyte Production Tuning',
  summary:
    'Why 64 KiB multiplication tables stall CPUs, how PSHUFB nibble-split SIMD and x86 GFNI hit 10–25+ GB/s per core, Ceph EC / MinIO tuning vs. Jerasure, and the interactive Chapter 6 Lab.',
  status: 'ready',
  sections: [
    {
      id: 'isal-simd-and-lab',
      number: '6.3.1',
      title: 'PSHUFB Nibble LUTs, GFNI & Production Erasure Coding',
      depth: 'sota',
      summary:
        'Register-resident nibble-split GF(2⁸) SIMD kernels, Intel ISA-L AVX2/AVX-512/GFNI benchmarks, Jerasure vs. Ceph EC / MinIO tuning, and interactive RS/LRC/Clay lab.',
      terms: ['ISA-L', 'PSHUFB', 'AVX2', 'AVX-512', 'GFNI', 'Jerasure', 'Ceph EC', 'MinIO'],
      slides: [
        {
          id: 'pshufb-simd-kernel',
          title: 'How PSHUFB & GFNI Encode Erasure Stripes at 8–22+ GB/s per Core',
          subtitle: 'Replacing 64 KiB L1-thrashing lookup tables with register-resident 4-bit nibble SIMD shuffles and hardware GFNI.',
          tag: 'SIMD Internals',
          fragments: 2,
          takeaway:
            'By splitting each byte into two 4-bit nibbles (x = 16·x_hi ⊕ x_lo), GF(2⁸) multiplication turns into two 16-byte register lookups via VPSHUFB + XOR—or 1 instruction with x86 GFNI (vgf2p8affineqb).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="PSHUFB 4-Bit Nibble-Split GF(2⁸) SIMD Inner Loop (Intel ISA-L Style)"
                filename="gf_vect_dot_prod_avx2.c"
                language="c"
                code={PSHUFB_CODE}
                steps={[
                  {
                    title: 'Split 32 Bytes into 4-Bit Nibbles',
                    lines: [7, 9, 10, 11],
                    tag: 'Distributivity',
                    explanation:
                      'Load 32 bytes into v. Mask low nibbles with 0x0F; shift right by 4 bits using 16-bit lane shift (_mm256_srli_epi16) then mask 0x0F (clearing leaked bits from the upper byte in each 16-bit lane).',
                  },
                  {
                    title: 'Two Register-Resident 16B Lookups (vpshufb)',
                    lines: [12, 13],
                    tag: 'Zero Cache Miss',
                    explanation:
                      '_mm256_shuffle_epi8 (PSHUFB / VPSHUFB) uses each 4-bit nibble (0..15) as an index into a 16-byte LUT held INSIDE a SIMD register—executing 32 parallel lookups/instruction (AVX2) or 64 (AVX-512) with ZERO L1 cache reads!',
                  },
                  {
                    title: 'XOR Products & Accumulate Parity',
                    lines: [14, 15, 16],
                    tag: 'Memory-Bound',
                    explanation:
                      'By GF(2^8) distributivity, c·v = (c·hi) ⊕ (c·lo). XOR the two partial products, XOR into dst[i..i+31], and store—saturating DRAM/L3 bandwidth at 8–22+ GB/s per core!',
                  },
                ]}
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">On-Canvas Glossary: ISA-L, PSHUFB &amp; AVX2/AVX-512</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>Intel ISA-L (Intelligent Storage Acceleration Library):</strong> Open-source SIMD EC
                        engine using <code>PSHUFB</code> / <code>GFNI</code> / ARM <code>NEON</code>.
                      </li>
                      <li>
                        <strong>4-Bit Nibble Lookup Split:</strong> Full <span className="mono">256×256</span> byte LUTs
                        burn <strong>64 KiB</strong> (&gt; 32–48 KiB L1d cache!) and serialize. Splitting{' '}
                        <MathFormula tex="x = 16x_{\text{hi}} \oplus x_{\text{lo}}" /> shrinks the table to{' '}
                        <strong>two 16-byte register LUTs</strong>.
                      </li>
                      <li>
                        <strong>AVX2 vs. AVX-512:</strong> 256-bit (32 bytes/op) vs. 512-bit (64 bytes/op) SIMD lanes.
                      </li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Hardware GFNI (Galois Field New Instructions)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Modern Intel (Ice Lake+) and AMD (Zen 4+) CPUs include native <strong>GFNI</strong> silicon:{' '}
                      <code>vgf2p8affineqb</code> computes an <span className="mono">8×8</span> binary affine/GF(2⁸)
                      matrix multiply across <strong>64 bytes in a single instruction</strong>—eliminating nibble
                      splitting and two-table shuffles altogether (~21.5 GB/s per core!).
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <MetricChart
                  title="Single-Core RS(10, 4) Encoding Throughput by Implementation"
                  defaultScale="linear"
                  items={[
                    { label: 'Scalar Loop (Russian Peasant)', sublabel: '8 loop iterations per byte', value: 0.35, displayValue: '0.35 GB/s', tone: 'danger' },
                    { label: 'Scalar 64 KiB Log/Antilog LUT', sublabel: 'Serial dependency + L1 cache pressure', value: 1.8, displayValue: '1.8 GB/s', tone: 'warn' },
                    { label: 'Intel ISA-L (AVX2 PSHUFB)', sublabel: '32B/iter register-resident shuffle', value: 8.4, displayValue: '8.4 GB/s', tone: 'accent' },
                    { label: 'Intel ISA-L (AVX-512 PSHUFB)', sublabel: '64B/iter + multi-coeff dot prod', value: 13.8, displayValue: '13.8 GB/s', tone: 'teal' },
                    { label: 'x86 GFNI (vgf2p8affineqb)', sublabel: 'Dedicated hardware GF(2⁸) unit', value: 21.5, displayValue: '21.5 GB/s', tone: 'ok' },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through <code>PSHUFB_CODE</code> and the bar chart together to see how erasure coding evolved from a
                CPU bottleneck into a memory-bandwidth-bound operation:
              </p>
              <ol>
                <li>
                  <strong>Why naive 64 KiB tables lose (1.8 GB/s):</strong> A <code>256 × 256</code> multiplication table
                  consumes 64 KiB—larger than a core&apos;s 32–48 KiB L1 data cache—and scalar table lookups cannot use
                  vector registers.
                </li>
                <li>
                  <strong>Lines 7–11 (Nibble split):</strong> Every byte <code>v</code> is split into its low 4 bits (
                  <code>lo</code>) and high 4 bits (<code>hi</code>). Because x86 AVX2 lacks a byte-wise right shift, line
                  11 uses <code>_mm256_srli_epi16(v, 4)</code> followed by <code>&amp; 0x0F</code> to strip bits shifted
                  down from the adjacent byte!
                </li>
                <li>
                  <strong>Lines 12–16 (Register shuffle + XOR, 8.4–13.8 GB/s):</strong> <code>_mm256_shuffle_epi8</code>{' '}
                  (<code>VPSHUFB</code>) looks up all 32 nibbles in parallel straight inside YMM registers (zero memory
                  fetches!). AVX-512 doubles width to 64 bytes/instruction, and hardware <strong>GFNI</strong> (
                  <code>vgf2p8affineqb</code>) reaches <strong>21.5 GB/s</strong> per core!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'sota-ec-ceph-minio-tuning',
          title: 'Production EC Tuning: Intel ISA-L vs. Jerasure, Ceph EC, MinIO & Failure Domains',
          subtitle: 'Choosing plugins, stripe units, small-write optimizations, and avoiding correlated rack failures.',
          tag: 'Production Playbook',
          fragments: 2,
          takeaway:
            'Replace legacy Jerasure with Intel ISA-L (Ceph plugin=isa / MinIO SIMD); tune stripe_unit ≥ 64–256 KiB and enforce crush-failure-domain=rack across ≥ k + m independent racks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Production Engines: Jerasure vs. ISA-L, Ceph EC &amp; MinIO
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>JERASURE (Legacy):</strong> Classic C library using Cauchy RS binary bit-matrix XOR
                      schedules; widely deployed early on, but slower than modern register-wide SIMD on large stripes.
                    </li>
                    <li>
                      <strong>Intel ISA-L (<code>plugin=isa</code>):</strong> Default high-speed engine in{' '}
                      <strong>Ceph EC</strong> (with <code>plugin=lrc</code> and <code>plugin=clay</code> for repair-optimal
                      tiers), delivering 5×–10× higher single-core throughput via <code>PSHUFB</code>/<code>GFNI</code>.
                    </li>
                    <li>
                      <strong>MinIO Erasure Sets:</strong> Uses Highway/ASM SIMD Reed–Solomon across drive erasure sets
                      (e.g., 16-drive sets with configurable <code>EC:2</code> or <code>EC:4</code> parity) with inline
                      bit-rot HighwayHash checks.
                    </li>
                    <li>
                      <strong>Ceph EC Small-Write Optimization:</strong> Traditional Ceph EC turned small RBD overwrites
                      into full-stripe read-modify-writes; modern Ceph (2024–2025 Crimson / Tentacle EC) adds partial-stripe
                      overwrites and append optimizations for NVMe pools.
                    </li>
                  </ul>
                </div>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Production Deployment &amp; CLI Checklist
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        background: 'var(--bg-code)',
                        padding: '0.5rem',
                        borderRadius: 5,
                        lineHeight: 1.55,
                      }}
                    >
                      # Ceph ISA-L RS(8,3) &amp; Clay profiles:<br />
                      ceph osd erasure-code-profile set rs83 \<br />
                      &nbsp;&nbsp;plugin=isa technique=reed_sol_van k=8 m=3 \<br />
                      &nbsp;&nbsp;stripe_unit=65536 crush-failure-domain=rack<br />
                      ceph osd erasure-code-profile set clay104 \<br />
                      &nbsp;&nbsp;plugin=clay k=10 m=4 d=13
                    </div>
                    <ul style={{ margin: '0.45rem 0 0', paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <li>Pick <code>stripe_unit</code> ≥ <code>64–256 KiB</code> so chunk I/O stays sequential on disk.</li>
                      <li>Use <code>plugin=clay</code> for cold/warm multi-MiB RGW tiers; <code>plugin=isa</code> for general EC.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Failure-Domain Trap: Never Put k+m Shards Across Fewer Racks Than k+m!">
                  If you deploy <code>RS(10, 4)</code> across only <strong>3 racks</strong>, by the pigeonhole principle
                  at least one rack holds <strong>5 chunks</strong>—so a single Top-of-Rack (ToR) switch or PDU failure
                  wipes out 5 chunks simultaneously and kills the stripe despite <code>m = 4</code>! Always enforce{' '}
                  <code>crush-failure-domain=rack</code> (or host) across at least <MathFormula tex="k + m" /> distinct
                  fault domains.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels and the failure-domain warning:
              </p>
              <ol>
                <li>
                  <strong>Software stack evolution (Left panel):</strong> Early Ceph/Swift clusters used{' '}
                  <code>jerasure</code> (Cauchy bit-matrix XOR schedules). Modern Ceph and MinIO standardize on{' '}
                  <code>ISA-L</code> / SIMD Highway kernels because register-wide <code>PSHUFB</code>/<code>GFNI</code>{' '}
                  makes parity calculation faster than SSD/NIC bandwidth, while Ceph&apos;s <code>clay</code> plugin
                  tackles the network rebuild bottleneck on multi-MiB RGW tiers.
                </li>
                <li>
                  <strong>CLI tuning &amp; topology (Right panel + Pitfall):</strong> Setting{' '}
                  <code>crush-failure-domain=rack</code> ensures no single ToR switch or rack PDU holds more than 1 chunk
                  of a stripe (requiring at least <code>k + m = 11</code> racks for <code>RS(8, 3)</code>, or{' '}
                  <code>14</code> racks for <code>RS(10, 4)</code>).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'lab-ec-lrc-clay',
          title: 'Interactive Lab: RS vs. LRC vs. Clay Analyzer',
          subtitle: 'Inject chunk erasures and compare 100 PB capacity, helper reads, LRC corner cases, and Clay sub-packetization.',
          tag: 'Interactive Lab',
          visual: <ErasureCodingLrcLab />,
          terms: ['RS(10,4)', 'LRC(12,2,2)', 'Clay', 'MSR', 'ISA-L'],
          notes: (
            <>
              <p>
                Run these three guided experiments inside the analyzer above to verify every trade-off from Chapter 6:
              </p>
              <ol>
                <li>
                  <strong>Experiment 1 — Observe the 100 PB Capacity Drop &amp; RS Repair Amplifier:</strong> Ensure{' '}
                  <code>100 PB</code> is selected. Compare <strong>3x Replication</strong> (<code>300 PB</code> raw,{' '}
                  <code>1×</code> repair read) against <strong>RS(10, 4) MDS</strong> (<code>140 PB</code> raw—saving{' '}
                  <code>160 PB</code>!). Click chunk <code>D0</code> to erase it and watch <strong>10 helper nodes</strong>{' '}
                  light up <code>READ</code> (<code>10×</code> repair network traffic).
                </li>
                <li>
                  <strong>Experiment 2 — Halve Repair Traffic &amp; Trigger LRC&apos;s Non-MDS Corner Case:</strong> Click{' '}
                  <strong>Azure LRC(12, 2, 2)</strong> (<code>133 PB</code> raw, <code>1.33×</code> storage). With{' '}
                  <code>D0</code> erased, verify that ONLY Group 0 (<code>D1–D5</code> and <code>L0</code> ={' '}
                  <code>6×</code> chunks) turns <code>READ</code> while Group 1 (<code>D6–D11</code>, <code>L1</code>)
                  and <code>P0, P1</code> stay <code>Idle</code>. Now click <code>D1</code>, <code>D2</code>, and{' '}
                  <code>D3</code> (4 erasures inside Group 0) and watch the <code>Repair Trace</code> banner turn red—hitting
                  LRC&apos;s non-MDS boundary! Click <code>D3</code> to clear it and click <code>D6</code> instead (3 in
                  Group 0 + 1 in Group 1) to watch it recover cleanly.
                </li>
                <li>
                  <strong>Experiment 3 — Verify Clay&apos;s MSR Bound &amp; 64 KiB Object Trap:</strong> Click{' '}
                  <strong>Clay(14, 10, d=13) MSR</strong> (resets to <code>D0</code> erased). Verify that{' '}
                  <strong>13 helper nodes</strong> show <code>READ 1/4</code>, hitting{' '}
                  <strong>3.25× chunk</strong> repair traffic while keeping full 4-failure MDS tolerance. Now toggle{' '}
                  <code>Obj:</code> from <code>64M</code> to <code>64K</code> and read the <code>Repair Trace</code>{' '}
                  warning about sub-packetization IOPS fragmentation on tiny objects!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-simd-production',
          title: 'Retrieval Check: PSHUFB SIMD & EC Failure Domains',
          subtitle: 'Identify why PSHUFB outperforms 64 KiB LUTs and catch a correlated rack-failure bug.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A storage architect optimizes an object store running RS(10, 4) across 4 racks of servers (each rack has 12 hosts). First, they replace a 64 KiB GF(2⁸) multiplication table with Intel ISA-L's PSHUFB kernel. Second, they configure placement with crush-failure-domain=host across the 4 racks."
              prompt="Why does PSHUFB boost throughput, and what catastrophic topology flaw exists in their cluster layout?"
              options={[
                {
                  id: 'a',
                  label: 'PSHUFB splits each byte into two 4-bit nibbles so two 16B lookup tables live inside SIMD registers (zero L1 cache misses across 32–64 bytes/op); however, placing 14 chunks across only 4 racks means at least one rack holds ≥4 chunks—if a rack switch fails AND 1 disk dies elsewhere (or 4+ chunks land in 1 rack), data is permanently lost!',
                  detail: '14 chunks / 4 racks = 3.5 avg → two racks hold 4 chunks each! Losing one 4-chunk rack exhausts m=4 immediately, and a 5-chunk placement dies from 1 rack failure.',
                },
                {
                  id: 'b',
                  label: 'PSHUFB accelerates CRC32C checksums only; 4 racks is always safe for RS(10, 4) because 4 = m.',
                  detail: 'By pigeonhole principle, 14 chunks across 4 racks puts 4 chunks on at least 2 racks (zero margin for another disk error!).',
                },
                {
                  id: 'c',
                  label: 'PSHUFB stores a 64 KiB table inside AVX-512 ZMM registers; 4 racks fails only because Ceph requires power-of-2 racks.',
                  detail: 'ZMM registers are 64 bytes wide, not 64 KiB; the rack issue is correlated fault-domain overlap.',
                },
                {
                  id: 'd',
                  label: 'PSHUFB replaces GF(2⁸) with floating-point FMA instructions; host failure domain is always stronger than rack failure domain.',
                  detail: 'Host-level placement ignores correlated ToR switch/PDU failures across hosts in the same rack.',
                },
              ]}
              correctId="a"
              explanation="PSHUFB executes 32 (AVX2) or 64 (AVX-512) parallel 4-bit nibble lookups directly inside vector registers with zero L1 cache thrashing. On the topology side, by the pigeonhole principle, spreading 14 chunks across only 4 racks forces 4 chunks into a single rack—leaving ZERO margin if a ToR switch drops while any other drive is degraded (and total data loss if 5 chunks land in one rack). You need ≥ k + m = 14 independent racks to guarantee surviving any 4 rack failures, or restrict rack-level tolerance explicitly."
            />
          ),
          terms: ['PSHUFB', 'ISA-L', 'Failure Domain', 'Pigeonhole Principle', 'RS(10,4)'],
          notes: (
            <p>
              Combining fast SIMD encoding (<code>ISA-L</code> / <code>GFNI</code>) with sound failure-domain math
              (never letting a single switch/PDU hold more chunks than your repair margin allows) completes the full stack
              of modern erasure-coded storage.
            </p>
          ),
        },
      ],
    },
  ],
};
