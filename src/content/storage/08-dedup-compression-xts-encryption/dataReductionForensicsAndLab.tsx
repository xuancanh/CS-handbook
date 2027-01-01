import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';
import { CdcDedupXtsLab } from './labs/CdcDedupXtsLab';

function DmCryptBypassSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of legacy Linux dm-crypt kcryptd workqueue bounce versus inline no_read_workqueue bypass versus blk-crypto NVMe inline hardware engine"
    >
      {/* Track 1: Legacy dm-crypt */}
      <rect x="12" y="10" width="796" height="56" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        1. Legacy dm-crypt (Default): Bio → kcryptd Workqueue Bounce → NVMe Queue
      </text>
      <text x="26" y="49" fontSize="7.8" fill="var(--text-secondary)">
        Every 4 KiB I/O pays cross-core scheduler wakeup + 10–30 μs jitter → 1M IOPS Gen4 NVMe collapses to ~190k IOPS!
      </text>

      {/* Track 2: Bypassed dm-crypt */}
      <rect x="12" y="75" width="796" height="56" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="26" y="95" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        2. Bypassed dm-crypt (--perf-no_read/write_workqueue): Inline AES-NI in Submitter / Softirq
      </text>
      <text x="26" y="114" fontSize="7.8" fill="var(--text-secondary)">
        Zero kcryptd thread hops! Encrypts in submitter task, decrypts inline in IRQ/softirq → restores 2–4× higher NVMe IOPS (~700–950k).
      </text>

      {/* Track 3: blk-crypto / Inline NVMe */}
      <rect x="12" y="140" width="796" height="56" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="26" y="160" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        3. Linux blk-crypto + NVMe Inline Crypto Engine / QAT: Zero Host Crypto CPU at Line Rate
      </text>
      <text x="26" y="179" fontSize="7.8" fill="var(--text-secondary)">
        Kernel passes keyslot tag in bio; PCIe/NVMe hardware or Intel QAT executes AES-XTS-256 &amp; Zstd at 50–100+ GB/s (&lt;2% CPU).
      </text>
    </svg>
  );
}

export const dataReductionForensicsAndLabTopic: Topic = {
  id: 'data-reduction-sota-and-lab',
  number: '8.3',
  title: '2024–2026 Data Reduction SOTA, NVMe Crypto Tuning & Interactive Lab',
  summary:
    'Eliminate dm-crypt workqueue stalls on Gen5 NVMe using inline dispatch and blk-crypto/NVMe Inline Crypto, audit effective Dedup × Compression ratios without falling into thin-provisioning exhaustion traps, leverage BLAKE3 and Zstd dictionaries, and experiment in the interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'data-reduction-sota-and-tuning',
      number: '8.3.1',
      title: '2024–2026 SOTA: NVMe Inline Crypto, dm-crypt Bypass & Effective Reduction Auditing',
      depth: 'sota',
      summary:
        'Fix kernel kcryptd workqueue bottlenecks on Gen4/Gen5 NVMe, contrast blk-crypto/NVMe Inline Crypto vs. Opal SED, audit effective Dedup × Compression capacity, and deploy BLAKE3 Fast Dedup + Zstd dictionaries.',
      prerequisites: ['Topic 8.1 (CDC Dedup)', 'Topic 8.2 (Compression & AES-XTS)'],
      terms: ['dm-crypt', 'no_read_workqueue', 'blk-crypto', 'AES-NI', 'QAT', 'BLAKE3', 'Fast Dedup', 'TCG Opal'],
      slides: [
        {
          id: 'dm-crypt-nvme-bypass-and-sota',
          title: 'Eliminating dm-crypt Workqueue Stalls & Hardware Offloads (2024–2026)',
          subtitle: 'Why default Linux dm-crypt cuts 1M IOPS NVMe drives down to 190k IOPS—and how inline dispatch and blk-crypto solve it.',
          tag: 'NVMe Crypto Tuning',
          fragments: 2,
          takeaway:
            'Default dm-crypt bounces every NVMe I/O through kcryptd workqueues; enabling no_read_workqueue/no_write_workqueue restores 2–4× IOPS, while Linux blk-crypto and NVMe Inline Crypto offload AES-XTS to silicon.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DmCryptBypassSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Linux dm-crypt Workqueue Bypass (Linux 5.9+)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Why Workqueues Hurt NVMe:</strong> Historically, <code>dm-crypt</code> handed every bio off to{' '}
                        <code>kcryptd</code> background kernel threads—fine for 10 ms HDDs, fatal on 70 μs NVMe due to cross-core lock
                        contention and 10–30 μs wakeup jitter.
                      </li>
                      <li>
                        <strong>Inline Bypass Flags:</strong> Passing <code>--perf-no_write_workqueue</code> encrypts synchronously on the
                        submitting thread, and <code>--perf-no_read_workqueue</code> decrypts directly in softirq/IRQ completion context
                        (paired with <code>irq_bypass</code> / polling for ultra-low tail latency).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Linux blk-crypto, NVMe Inline Crypto &amp; Opal SED
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>NVMe Inline Crypto + blk-crypto:</strong> Modern PCIe/NVMe controllers expose hardware keyslots managed
                        by Linux <code>blk-crypto</code>—encrypting sectors on the PCIe/NAND controller path with ~0% host CPU!
                      </li>
                      <li>
                        <strong>TCG Opal SED Caveat:</strong> Self-Encrypting Drives also run line-rate ASIC AES-XTS, <em>but</em> historical
                        firmware key-derivation flaws and opaque vendor RNGs lead zero-trust clouds to layer software LUKS2/ZFS crypto on
                        top (or offload via Intel QAT / AMD CCP at 50–100+ GB/s).
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                On a slow spinning hard disk (~10,000 μs latency), an extra 20 μs of <code>kcryptd</code> thread scheduling was noise
                (0.2%). On a PCIe Gen4/Gen5 NVMe SSD (~70 μs media latency), bouncing every 4 KiB read/write across CPU cores to{' '}
                <code>kcryptd</code> consumes 30–40% of total request time and destroys L1/L2 cache locality!
              </p>
              <p>
                Always verify with <code>dmsetup table</code> that <code>no_read_workqueue</code> and{' '}
                <code>no_write_workqueue</code> are active on NVMe LUKS2 volumes, or use <strong>Linux <code>blk-crypto</code></strong>{' '}
                when running on hardware with verified NVMe Inline Crypto Engine support.
              </p>
            </>
          ),
        },
        {
          id: 'sota-reduction-auditing-and-zstd-dict',
          title: 'Effective Reduction Auditing, Thin-Provisioning Traps & BLAKE3/Zstd SOTA',
          subtitle: 'Combine Dedup × Compression safely without double-counting or sudden physical ENOSPC outages.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway:
            'Effective Capacity = Dedup × Compression, which creates thin-provisioning exhaustion traps if workloads turn incompressible; 2024–2026 stacks pair BLAKE3 SIMD dedup (5–10 GiB/s) with trained Zstd dictionaries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Effective Capacity &amp; Thin-Provisioning Traps
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Multiplicative Ratio:</strong> <code>Effective Ratio = Dedup × Compression</code> (e.g., 5× dedup on 2×
                      compressible VM images = <code>10×</code> → 100 TiB logical fits in 10 TiB physical). Never double-count by
                      measuring dedup on pre-compressed vs. uncompressed bytes inconsistently!
                    </li>
                    <li>
                      <strong>Thin-Provisioning Exhaustion Trap:</strong> If tenants suddenly write encrypted or compressed Parquet files
                      (ratio collapses from 10× to 1×), physical pool space drains 10× faster than logical quotas anticipate—causing
                      catastrophic pool-wide <code>ENOSPC</code> stalls unless physical reserve watermarks are enforced!
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2024–2026 SOTA: BLAKE3 Fast Dedup &amp; Zstd Dicts
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>BLAKE3 Tree Hashing:</strong> Replaces SHA-256 in modern dedup engines (e.g., OpenZFS 2.3 Fast Dedup with
                      bounded DDT quotas) at <strong>5–10 GiB/s/core</strong> via AVX-512/NEON SIMD while keeping 256-bit security.
                    </li>
                    <li>
                      <strong>Trained Zstd Dictionaries:</strong> Pre-trained 112 KiB dictionaries (<code>zstd --train</code>) compress
                      tiny 1–4 KiB JSON/telemetry blocks 3–5× while keeping fast random reads.
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <CodeWalkthrough
                  title="Production NVMe LUKS2 Bypass, Zstd Dictionary Training & BLAKE3 Check"
                  filename="nvme-crypto-zstd.sh"
                  language="bash"
                  code={`# 1. Open LUKS2 volume bypassing kcryptd workqueues + persist flags in header
cryptsetup open --perf-no_read_workqueue --perf-no_write_workqueue \\
  --persistent /dev/nvme0n1 fast_nvme

# 2. Train a 112 KiB Zstd dictionary on 2,000 representative 4 KiB telemetry records
zstd --train ./sample_records/*.json -o telemetry.zdict --maxdict=112640

# 3. Benchmark BLAKE3 SIMD hashing vs OpenSSL SHA-256 on host CPU
b3sum --num-threads=4 /dev/zero | head -c 0 || openssl speed -evp sha256`}
                  steps={[
                    {
                      title: 'Persistent Zero-Workqueue NVMe Flags',
                      lines: [2, 3],
                      tag: 'Lines 2–3',
                      explanation:
                        '--persistent stores no_read_workqueue and no_write_workqueue inside the LUKS2 metadata header so systemd-cryptsetup reapplies them automatically on every reboot.',
                    },
                    {
                      title: 'Zstd Dictionary Training & Hash Benchmarking',
                      lines: [6, 9],
                      tag: 'Lines 6 & 9',
                      explanation:
                        'zstd --train builds a 112 KiB shared schema dictionary for tiny 1–4 KiB records; b3sum tests whether host AVX-512/NEON BLAKE3 outpaces SHA-256 for inline dedup.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <Callout kind="production" title="Staff Reality Check: When to Disable Dedup Completely">
              Before enabling deduplication in production, measure the workload’s actual duplication ratio using a dry-run estimator
              (e.g., <code>zdb -S</code> on ZFS or a FastCDC sample pass). If deduplication saves less than <strong>1.5×</strong>{' '}
              (common for encrypted backups, compressed Parquet/video, or random DB B-trees), the DRAM cost, hash CPU, and restore
              fragmentation penalty far outweigh the storage savings — stick to <strong>LZ4/Zstd compression alone</strong>!
            </Callout>
          ),
        },
        {
          id: 'check-dm-crypt-and-reduction-audit',
          title: 'Retrieval Check: Diagnosing NVMe dm-crypt Bottlenecks',
          subtitle: 'Pinpoint why 1M IOPS NVMe drops to 190k IOPS under default LUKS2 and choose the right remediation.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You deploy LUKS2 AES-256-XTS on a 1M IOPS PCIe Gen4 NVMe drive, and random 4 KiB read IOPS drops from 950k to 190k while kcryptd kernel threads burn CPU across cores."
              prompt="What is the primary kernel-level fix to restore NVMe IOPS?"
              options={[
                {
                  id: 'a',
                  label: 'Switch from AES-XTS to AES-ECB to halve the number of AES rounds.',
                },
                {
                  id: 'b',
                  label: 'Disable TRIM/discard on the NVMe namespace.',
                },
                {
                  id: 'c',
                  label: 'Change sector size from 4,096 B down to 512 B.',
                },
                {
                  id: 'd',
                  label: 'Enable --perf-no_read_workqueue and --perf-no_write_workqueue (persisted in LUKS2) to eliminate kcryptd context-switch bouncing.',
                },
              ]}
              correctId="d"
              explanation="Default dm-crypt hands off every I/O to separate kcryptd workqueue threads, incurring massive cross-core scheduler latency and cache bouncing on fast NVMe. --perf-no_read_workqueue and --perf-no_write_workqueue run AES-NI decryption/encryption inline in softirq and submitter context."
            />
          ),
          notes: (
            <p>
              Note why options (a) and (c) actually make things worse: switching to <code>AES-ECB</code> breaks disk security without
              speeding up AES-NI (XTS tweaks cost negligible XOR/shift cycles), and shrinking sector size from <code>4,096 B</code> to{' '}
              <code>512 B</code> forces 8× as many LBA tweak computations per 4 KiB page!
            </p>
          ),
        },
      ],
    },
    {
      id: 'cdc-dedup-xts-lab-section',
      number: '8.3.2',
      title: 'Interactive Lab: FastCDC Chunker, Dedup Index RAM & AES-XTS Explorer',
      depth: 'sota',
      summary:
        'Test fixed-block shift collapse vs. FastCDC Gear-hash resynchronization live, size DDFS Bloom + sparse index RAM for petabyte pools, and inspect AES-XTS sector tweaks vs. ECB/CBC.',
      prerequisites: ['Topic 8.1', 'Topic 8.2'],
      terms: ['FastCDC', 'Gear hash', 'DDFS', 'Bloom filter', 'AES-XTS'],
      slides: [
        {
          id: 'cdc-dedup-xts-lab-slide',
          title: 'Interactive Lab: FastCDC Shift Resilience, Index RAM & AES-XTS Tweaks',
          subtitle: 'Run three guided solo experiments covering boundary-shift recovery, DDFS DRAM scaling, and sector-level XTS tweaks.',
          tag: 'Interactive Lab',
          takeaway:
            'Content-Defined Chunking isolates edits to a single prefix before resynchronizing cuts, DDFS Bloom + sparse hooks keep RAM sub-GiB/TiB, and AES-XTS provides zero-expansion random-access sector encryption.',
          visual: <CdcDedupXtsLab />,
          notes: (
            <>
              <p>Complete these three guided solo experiments in order inside the lab:</p>
              <ol>
                <li>
                  <strong>Experiment 1 — FastCDC vs. Fixed-Block Shift Collapse (Tab: <code>FastCDC vs Fixed</code>):</strong>
                  <ul>
                    <li>
                      First observe the baseline stream (<code>97 B</code>): both chunkers start at <strong>100%</strong> match.
                    </li>
                    <li>
                      Click <strong>Insert 1 Byte @ Offset 3</strong> (inserting <code>!</code> near the start). Observe{' '}
                      <strong>Fixed-Block Chunking</strong> collapse to <strong>0% match</strong> because every 12 B chunk boundary
                      shifts by 1 byte, invalidating every downstream hash.
                    </li>
                    <li>
                      Now inspect the <strong>FastCDC</strong> panel: the first 2–3 prefix chunks near the edit change, but once the
                      Gear rolling window clears the edit, chunks <code>#3–#6</code> lock right back onto identical cut points (
                      <strong>~48% hit</strong> even on this tiny 98 B string—scaling to ~99% on real multi-MiB backups!). Click{' '}
                      <strong>Reset Stream</strong> and try editing near the <em>end</em> of the text box to confirm earlier chunks stay
                      100% untouched.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Experiment 2 — Petabyte Dedup Index RAM Sizing (Tab: <code>Dedup RAM Index</code>):</strong>
                  <ul>
                    <li>
                      Slide <strong>Logical Pool Size</strong> to <code>104 TiB</code> (or <code>256 TiB</code>), set{' '}
                      <strong>Avg Chunk Size</strong> to <code>8 KiB</code>, and switch <strong>Entry Size</strong> to{' '}
                      <code>48 B (ZFS/prod DDT)</code>. Note that the naive full-chunk hash table blows past{' '}
                      <strong>600–1,500+ GiB DRAM</strong>!
                    </li>
                    <li>
                      Now inspect the right panel: DDFS’s <strong>10-bit/chunk In-RAM Bloom Filter</strong> +{' '}
                      <strong>1/64 Sparse Anchor Index</strong> shrinks the required DRAM by <strong>~26×</strong> (to just tens of
                      GiB even at 256 TiB!). Slide <strong>Avg Chunk Size</strong> down to <code>4 KiB</code> to verify that halving
                      chunk size immediately doubles both naive and Bloom RAM footprints.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Experiment 3 — AES-XTS Sector Tweaks vs. ECB &amp; CBC (Tab: <code>AES-XTS Sector Tweak</code>):</strong>
                  <ul>
                    <li>
                      Keep <strong>Block 1 Plaintext: Identical to Block 0</strong> active, and switch the cipher mode to{' '}
                      <code>ECB</code>. Notice both <code>Block 0 Ciphertext (j=0)</code> and <code>Block 1 Ciphertext (j=1)</code>{' '}
                      turn red with <strong>LEAK: IDENTICAL!</strong>—and clicking <strong>LBA++</strong> produces the exact same
                      ciphertext across sectors!
                    </li>
                    <li>
                      Switch to <code>CBC</code>: the leak disappears, <em>but</em> notice <strong>Random-Access Seek Granularity</strong>{' '}
                      degrades to <code>Full sector (512B/4K)</code> because decrypting block 1 depends on block 0.
                    </li>
                    <li>
                      Finally switch to <code>XTS</code>: both within-sector blocks (<code>j=0</code> vs. <code>j=1</code>) AND
                      cross-sector blocks (<code>LBA</code> vs. <code>LBA + 1</code>) produce distinct tweaked ciphertexts with{' '}
                      <strong>0 bytes expansion</strong> and <strong>Any 16B AES block</strong> O(1) random-access seek!
                    </li>
                  </ul>
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
