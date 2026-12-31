import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';
import { CdcDedupXtsLab } from './labs/CdcDedupXtsLab';

export const dataReductionForensicsAndLabTopic: Topic = {
  id: 'data-reduction-sota-and-lab',
  number: '8.3',
  title: '2024–2026 Data Reduction SOTA, NVMe Crypto Tuning & Interactive Lab',
  summary:
    'Eliminate dm-crypt workqueue stalls on Gen5 NVMe, leverage Intel QAT / inline NVMe crypto offloads and BLAKE3 Fast Dedup, audit true effective data-reduction ratios, and experiment with FastCDC, DDFS RAM sizing, and AES-XTS tweaks in the interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'data-reduction-sota-and-tuning',
      number: '8.3.1',
      title: '2024–2026 SOTA: NVMe Inline Crypto, dm-crypt Bypass & Effective Reduction Auditing',
      depth: 'sota',
      summary:
        'Fix the hidden kernel workqueue bottlenecks that cut NVMe IOPS in half under default dm-crypt, and combine compression, dedup, and encryption cleanly in production.',
      prerequisites: ['Topic 8.1 (CDC Dedup)', 'Topic 8.2 (Compression & AES-XTS)'],
      terms: ['dm-crypt', 'no_read_workqueue', 'AES-NI', 'QAT', 'BLAKE3', 'Fast Dedup', 'TCG Opal'],
      slides: [
        {
          id: 'dm-crypt-nvme-bypass-and-sota',
          title: 'Eliminating dm-crypt Workqueue Bottlenecks & Hardware Offloads (2024–2026)',
          subtitle: 'Why default Linux dm-crypt cuts 1M IOPS NVMe drives down to 150k IOPS — and the exact flags that fix it.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway:
            'Default dm-crypt bounces every NVMe I/O through kernel kcryptd workqueues; enabling no_read_workqueue and no_write_workqueue runs AES-XTS inline in softirq/submission threads for 2–4× higher IOPS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Linux dm-crypt Inline Dispatch &amp; Hardware Crypto
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Workqueue bounce penalty:</strong> Historically, <code>dm-crypt</code> queued every read/write into <code>kcryptd</code> background threads — adding 10–30 µs context-switch jitter per 4 KiB I/O on Gen4/Gen5 NVMe.
                      </li>
                      <li>
                        <strong>Inline NVMe flags (Linux 5.9+):</strong> <code>--perf-no_read_workqueue</code> + <code>--perf-no_write_workqueue</code> decrypt directly in IRQ/task context and encrypt inline in the submitter thread!
                      </li>
                      <li>
                        <strong>Hardware offload (2024–2026):</strong> Intel QAT (4th/5th Gen Xeon), AMD CCP, and PCIe Gen5 inline NVMe encryption engines offload Zstd &amp; AES-XTS-256 at 50–100+ GB/s with &lt;2% host CPU overhead.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Auditing Effective Data Reduction (Comp × Dedup)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Don’t double-count:</strong> A 10× dedup ratio on 2× compressible logs gives <code>20×</code> effective capacity — ONLY if dedup hashes <em>compressed</em> or canonical chunks consistently.
                      </li>
                      <li>
                        <strong>BLAKE3 SIMD hashing:</strong> Replaces SHA-256 in modern dedup engines (e.g., OpenZFS 2.3 Fast Dedup) at 5–10 GiB/s/core using AVX-512/NEON tree hashing while maintaining 256-bit security.
                      </li>
                      <li>
                        <strong>TCG Opal SED caveat:</strong> Self-Encrypting Drives expose hardware AES-XTS with 0 CPU cost — but firmware bugs and key-management opacity mean security-critical deployments layer software LUKS2/ZFS encryption on top!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <CodeWalkthrough
                title="High-IOPS NVMe LUKS2 Commissioning & Zstd Dictionary Training"
                filename="nvme-crypto-zstd.sh"
                language="bash"
                code={`# 1. Open LUKS2 volume bypassing kcryptd workqueues + persistent across reboots
cryptsetup open --perf-no_read_workqueue --perf-no_write_workqueue \\
  --persistent /dev/nvme0n1 fast_nvme

# 2. Train a 112 KiB Zstd dictionary on 2,000 representative 4 KiB telemetry records
zstd --train ./sample_records/*.json -o telemetry.zdict --maxdict=112640

# 3. Verify BLAKE3 vs SHA-256 hashing throughput on host CPU
b3sum --num-threads=4 /dev/zero | head -c 0 || openssl speed -evp sha256`}
                steps={[
                  {
                    title: 'Zero-Workqueue NVMe LUKS2 Flags',
                    lines: [2, 3],
                    tag: 'Gen5 NVMe Fix',
                    explanation:
                      '--persistent writes the no_read_workqueue / no_write_workqueue flags into the LUKS2 metadata header so systemd-cryptsetup applies them automatically on every boot.',
                  },
                  {
                    title: 'Zstd Dictionary Training',
                    lines: [6],
                    tag: 'Small-Record Ratio',
                    explanation:
                      'Trained dictionaries compress repetitive JSON/Protobuf headers across small 1–4 KiB records that would otherwise see negligible compression alone.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <Callout kind="production" title="Staff Reality Check: When to Disable Dedup Completely">
                Before enabling deduplication in production, measure the workload’s actual duplication ratio using a
                dry-run estimator (e.g., <code>zdb -S</code> on ZFS or a FastCDC sample pass). If deduplication saves
                less than <strong>1.5×</strong> (common for encrypted backups, compressed Parquet/video, or random DB
                B-trees), the DRAM cost, hash CPU, and restore fragmentation penalty far outweigh the storage savings —
                stick to <strong>LZ4/Zstd compression alone</strong>!
              </Callout>
              <CheckQuestion
                prompt="You deploy LUKS2 AES-256-XTS on a 1M IOPS PCIe Gen4 NVMe drive, and random 4 KiB read IOPS drops from 950k to 190k while kcryptd kernel threads burn CPU. What is the primary fix?"
                options={[
                  { id: 'a', label: 'Switch from AES-XTS to AES-ECB to halve the number of AES rounds.' },
                  { id: 'b', label: 'Disable TRIM/discard on the NVMe namespace.' },
                  { id: 'c', label: 'Change sector size from 4096 B down to 512 B.' },
                  { id: 'd', label: 'Enable --perf-no_read_workqueue and --perf-no_write_workqueue to eliminate kcryptd context-switch bouncing.' },
                ]}
                correctId="d"
                explanation="Default dm-crypt hands off every I/O to separate kcryptd workqueue threads, incurring massive cross-core queuing and scheduler latency on fast NVMe. --perf-no_read_workqueue and --perf-no_write_workqueue execute AES-NI decryption/encryption inline."
              />
            </>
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
          subtitle: 'Insert 1 byte into an active byte stream, calculate DDFS DRAM savings, and compare ECB vs. CBC vs. AES-XTS sector blocks.',
          tag: 'Interactive Lab',
          takeaway:
            'Content-Defined Chunking isolates edits to a single chunk, Bloom + locality indexes keep RAM sub-GiB/TiB, and AES-XTS provides zero-expansion random-access sector encryption.',
          visual: <CdcDedupXtsLab />,
          notes: (
            <>
              <p>Walk through all three tabs of the lab:</p>
              <ol>
                <li>
                  <strong>FastCDC vs. Fixed:</strong> Click <em>Insert 1 Byte @ Offset 3</em>. Observe Fixed-Block drop
                  to ~0% dedup hit rate across every downstream chunk, while <em>FastCDC</em> pays only 1 modified chunk
                  and resynchronizes downstream cuts!
                </li>
                <li>
                  <strong>Dedup RAM Index:</strong> Slide Logical Pool Size up to 256 TiB at 4 KiB chunks and compare
                  the multi-hundred-GiB naive DRAM table against DDFS’s Bloom + 1/64 sparse hook footprint.
                </li>
                <li>
                  <strong>AES-XTS Sector Tweak:</strong> Toggle between <code>ECB</code>, <code>CBC</code>, and{' '}
                  <code>XTS</code> with identical Block 0 &amp; Block 1 plaintext; verify that only <code>XTS</code>{' '}
                  produces distinct block ciphertexts, distinct LBA ciphertexts, 0 bytes expansion, and O(1) seek granularity.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
