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
    'Why 64 KiB multiplication tables stall CPUs, how PSHUFB nibble-split SIMD and x86 GFNI hit 10–25+ GiB/s per core, 2024–2026 Ceph/MinIO EC tuning, and the interactive Chapter 6 Lab.',
  status: 'ready',
  sections: [
    {
      id: 'isal-simd-and-lab',
      number: '6.3.1',
      title: 'PSHUFB Nibble LUTs, GFNI & Production Erasure Coding',
      depth: 'sota',
      summary:
        'Register-resident nibble-split GF(2⁸) SIMD kernels, Intel ISA-L AVX-512/GFNI benchmarks, Ceph isa vs. clay plugins, and interactive RS/LRC/Clay lab.',
      terms: ['ISA-L', 'PSHUFB', 'AVX2', 'AVX-512', 'GFNI', 'Ceph EC', 'Highway'],
      slides: [
        {
          id: 'pshufb-simd-kernel',
          title: 'Stage 5 — How PSHUFB & GFNI Encode Erasure Stripes at 12–25+ GiB/s per Core',
          subtitle: 'Replacing 64 KiB L1-thrashing lookup tables with 32-byte register-resident SIMD shuffles.',
          tag: 'SIMD Internals',
          fragments: 1,
          takeaway:
            'By splitting each byte into two 4-bit nibbles (x = 16·x_hi + x_lo), GF(2⁸) multiplication turns into two 16-byte register lookups via vpshufb + XOR—running 32 bytes/op in AVX2, 64 bytes/op in AVX-512, or 1 instruction with GFNI.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="PSHUFB 4-Bit Nibble-Split GF(2⁸) SIMD Inner Loop (Intel ISA-L / Greenwald)"
                filename="gf_vect_dot_prod_avx2.c"
                language="c"
                code={PSHUFB_CODE}
                steps={[
                  {
                    title: 'Split 32 Bytes into 4-Bit Nibbles',
                    lines: [9, 10, 11],
                    tag: 'Distributivity',
                    explanation:
                      'Because GF(2^8) addition is XOR, c · (16·x_hi ⊕ x_lo) = (c · 16·x_hi) ⊕ (c · x_lo). Each nibble takes only 16 possible values (0..15)!',
                  },
                  {
                    title: 'Two Register-Resident 16B Lookups (vpshufb)',
                    lines: [12, 13],
                    tag: 'Zero Cache Miss',
                    explanation:
                      '_mm256_shuffle_epi8 (VPSHUFB) uses each nibble (0..15) as an index into a 16-byte LUT held INSIDE a YMM register—performing 32 parallel byte lookups per instruction with ZERO L1 cache reads!',
                  },
                  {
                    title: 'XOR Products & Accumulate Parity',
                    lines: [14, 15, 16],
                    tag: 'Memory-Bound',
                    explanation:
                      'With AVX-512 (64B/vector) or x86 GFNI (vgf2p8affineqb), encoding RS(10, 4) saturates DRAM/L3 bandwidth at 12–25+ GB/s on a single CPU core.',
                  },
                ]}
              />
              <Fragment index={1}>
                <MetricChart
                  title="Single-Core RS(10, 4) Encoding Throughput by Implementation"
                  defaultScale="linear"
                  items={[
                    { label: 'Scalar Loop (Russian Peasant)', sublabel: '8 iterations/byte', value: 0.35, displayValue: '0.35 GB/s', tone: 'danger' },
                    { label: 'Scalar 64 KiB Log/Antilog LUT', sublabel: 'Serial dependency + L1 pressure', value: 1.8, displayValue: '1.8 GB/s', tone: 'warn' },
                    { label: 'Intel ISA-L (AVX2 PSHUFB)', sublabel: '32B/iter register shuffle', value: 8.4, displayValue: '8.4 GB/s', tone: 'accent' },
                    { label: 'Intel ISA-L (AVX-512 PSHUFB)', sublabel: '64B/iter + multi-coeff dot prod', value: 13.8, displayValue: '13.8 GB/s', tone: 'teal' },
                    { label: 'x86 GFNI (vgf2p8affineqb)', sublabel: 'Hardware GF(2⁸) affine matrix unit', value: 21.5, displayValue: '21.5 GB/s', tone: 'ok' },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A naive <code>log/antilog</code> table is fast for one byte at a time, but cannot vectorize (serial table
                lookups stall modern out-of-order cores, and a full 256×256 multiplication matrix eats 64 KiB—bigger
                than a 32–48 KiB L1d cache!).
              </p>
              <p>
                The <strong>PSHUFB split-table trick</strong> (introduced in Anvin&apos;s RAID-6 paper and generalized in
                Plank et al. / Intel <code>ISA-L</code>) exploits distributivity over <MathFormula tex="\mathrm{GF}(2^8)" />{' '}
                to shrink a 256-entry byte table into two 16-entry nibble tables that fit directly inside a single 128-bit
                XMM lane (broadcast across YMM/ZMM lanes). Even better, modern Intel/AMD CPUs (Ice Lake+ / Zen 4+) ship
                with <strong>GFNI (Galois Field New Instructions)</strong>, where{' '}
                <code>vgf2p8affineqb</code> multiplies 64 bytes by a constant in <MathFormula tex="\mathrm{GF}(2^8)" />{' '}
                in a single instruction!
              </p>
            </>
          ),
        },
        {
          id: 'sota-ec-ceph-minio-tuning',
          title: 'Stage 5/6 — 2024–2026 SOTA: Ceph, MinIO & Production EC Tuning',
          subtitle: 'Choosing stripe units, isa vs. clay plugins, and avoiding EC small-write traps.',
          tag: 'Production Playbook',
          fragments: 1,
          takeaway:
            'Use Intel ISA-L (Ceph ec_isa / MinIO highway) over legacy Jerasure; pick stripe_unit ≥ 64–256 KiB and watch Ceph EC partial-overwrite amplification unless running Ceph Crimson / Tentacle EC optimizations.',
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
                    2024–2026 Ceph &amp; MinIO EC Ecosystem
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Intel ISA-L (<code>plugin=isa</code> / NEON / GFNI):</strong> Default high-speed engine in Ceph and MinIO, replacing legacy <code>jerasure</code> (which relied on slower CRS XOR schedules).</li>
                    <li><strong>Ceph <code>clay</code> Plugin:</strong> Deploys <code>Clay(k+m, k, d)</code> for RGW large-object tiers, cutting cross-rack recovery traffic by 2.5–3×.</li>
                    <li><strong>Small-Write EC Optimization (2024–2025 Ceph):</strong> Traditional Ceph EC turned every small RBD overwrite into a full-stripe read-modify-write; newer Ceph releases add partial-stripe EC overwrites and append optimizations for NVMe pools.</li>
                  </ul>
                </div>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Production Deployment Checklist
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.73rem',
                        background: 'var(--bg-code)',
                        padding: '0.5rem',
                        borderRadius: 5,
                        lineHeight: 1.55,
                      }}
                    >
                      # Ceph ISA-L RS(8,3) &amp; Clay profile creation:<br />
                      ceph osd erasure-code-profile set rs83 \<br />
                      &nbsp;&nbsp;plugin=isa technique=reed_sol_van k=8 m=3 \<br />
                      &nbsp;&nbsp;crush-failure-domain=host<br />
                      ceph osd erasure-code-profile set clay104 \<br />
                      &nbsp;&nbsp;plugin=clay k=10 m=4 d=13
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Failure-Domain Trap: Never Put k+m Shards Across Fewer Racks Than k+m!">
                If you deploy <code>RS(10, 4)</code> across only <strong>3 racks</strong>, one rack holds at least 5
                chunks—so a single Top-of-Rack (ToR) switch failure wipes out 5 chunks simultaneously and kills the
                array despite <code>m = 4</code>! Always enforce <code>crush-failure-domain=rack</code> (or host) with
                at least <MathFormula tex="k + m" /> distinct fault domains.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the interplay between erasure coding and physical topology: a code parameter <code>m = 4</code>{' '}
                means nothing if correlated power/switch domains put multiple chunks on the same PDU or ToR switch.
                Production systems (Ceph CRUSH, MinIO erasure sets, AWS S3) explicitly place each of the{' '}
                <MathFormula tex="k + m" /> shards into an independent fault domain (separate servers, racks, or
                Availability Zones).
              </p>
            </>
          ),
        },
        {
          id: 'lab-ec-lrc-clay',
          title: 'Stage 6 — Interactive Lab: RS vs. LRC vs. Clay Analyzer',
          subtitle: 'Inject chunk erasures and compare storage overhead, helper reads, and sub-packetization.',
          tag: 'Interactive Lab',
          visual: <ErasureCodingLrcLab />,
          terms: ['RS(10,4)', 'LRC(12,2,2)', 'Clay', 'MSR', 'ISA-L'],
          notes: (
            <p>
              Toggle between <code>3x Replication</code>, <code>RS(10,4)</code>, <code>Azure LRC(12,2,2)</code>, and{' '}
              <code>Clay(14,10,d=13)</code>. Click individual chunks to simulate node erasures: watch{' '}
              <code>LRC(12,2,2)</code> repair 1 lost chunk using only 6 local helpers, try triggering its 4-loss
              same-group corner case, and inspect <code>Clay</code>&apos;s 3.25× repair read vs. 64 KiB object warning!
            </p>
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
