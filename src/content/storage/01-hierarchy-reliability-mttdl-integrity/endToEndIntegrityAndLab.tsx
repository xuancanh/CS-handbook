import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, CodeWalkthrough, Fragment, MathFormula, MetricChart } from '@/primitives';
import { MttdlIntegrityLab } from './labs/MttdlIntegrityLab';

function DifVsDixSvg() {
  return (
    <svg
      viewBox="0 0 800 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of DIF (controller-generated PI) vs DIX (end-to-end host-to-media PI across PCIe DMA)"
    >
      <defs>
        <marker id="dixArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dixOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Row: DIF only */}
      <text x="16" y="22" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        T10-DIF Only (520B / 4104B on Drive) — Unprotected Host RAM → HBA Gap!
      </text>
      <rect x="16" y="32" width="175" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="103" y="53" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Host RAM (4096 B)
      </text>
      <text x="103" y="69" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        No PI tag yet!
      </text>

      <line x1="191" y1="56" x2="255" y2="56" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
      <text x="223" y="47" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--danger)">
        PCIe/DMA
      </text>
      <text x="223" y="72" textAnchor="middle" fontSize="7.2" fill="var(--danger)">
        (Unchecked!)
      </text>

      <rect x="259" y="32" width="215" height="48" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="366" y="52" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
        HBA / RAID Controller
      </text>
      <text x="366" y="68" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Computes 8B PI Tag AFTER DMA
      </text>

      <line x1="474" y1="56" x2="538" y2="56" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dixArr)" />
      <text x="506" y="47" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--accent)">
        4096B+8B
      </text>

      <rect x="542" y="32" width="242" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="663" y="52" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        SAS / NVMe Media (4104 B)
      </text>
      <text x="663" y="68" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Checks Guard + Ref on write/read
      </text>

      {/* Bottom Row: DIX + DIF */}
      <text x="16" y="118" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        T10-PI End-to-End (DIX + DIF / NVMe Metadata Buffer) — Zero Unprotected Hops!
      </text>
      <rect x="16" y="128" width="215" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="123" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        OS Kernel / App (blk-integrity)
      </text>
      <text x="123" y="164" textAnchor="middle" fontSize="7.8" fill="var(--text)">
        Data Buffer (4096 B) +
      </text>
      <text x="123" y="179" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Separate DIX Meta Buffer (8 B)
      </text>

      <line x1="231" y1="159" x2="310" y2="159" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#dixOk)" />
      <text x="270" y="149" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--ok)">
        PCIe DMA
      </text>
      <text x="270" y="174" textAnchor="middle" fontSize="7.3" fill="var(--ok)">
        Data + PI!
      </text>

      <rect x="314" y="128" width="200" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="414" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        HBA / NVMe Controller
      </text>
      <text x="414" y="165" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Verifies Guard + Ref on arrival!
      </text>
      <text x="414" y="180" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Rejects silent PCIe/DMA bitflips
      </text>

      <line x1="514" y1="159" x2="564" y2="159" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#dixOk)" />

      <rect x="568" y="128" width="216" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="676" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Platter / NAND Die (4104 B)
      </text>
      <text x="676" y="165" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Re-verifies PI before programming
      </text>
      <text x="676" y="180" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        &amp; on every read back to host
      </text>
    </svg>
  );
}

const CHECKSUM_CODE = `// 1. Hardware-accelerated CRC32C (Castagnoli) on x86-64 SSE4.2
uint32_t crc32c_hw(uint32_t crc, const uint8_t *buf, size_t len) {
    crc = ~crc;
    while (len >= 8) {
        crc = (uint32_t)_mm_crc32_u64(crc, *(const uint64_t *)buf);
        buf += 8; len -= 8;
    }
    while (len--) {
        crc = _mm_crc32_u8(crc, *buf++);
    }
    return ~crc;
}

// 2. T10-PI (Type 1) verification invariant in host/HBA
int verify_t10_pi(const uint8_t *sector_4k, const t10_pi_tuple *pi, uint32_t expected_lba) {
    uint16_t calc_guard = crc_t10_dif(sector_4k, 4096);
    if (be16_to_cpu(pi->guard_tag) != calc_guard)
        return -EILSEQ; // Bit-rot or torn sector caught!
    if (be32_to_cpu(pi->ref_tag) != expected_lba)
        return -EILSEQ; // Misdirected write caught!
    return 0;
}`;

export const endToEndIntegrityTopic: Topic = {
  id: 'end-to-end-integrity-lab',
  number: '1.3',
  title: 'End-to-End Integrity: Checksums, T10-PI (DIF/DIX) & SOTA',
  summary:
    'Compare CRC32C, xxHash64, and BLAKE3, dissect the 8-byte T10-PI Protection Information tuple, and run interactive MTTDL, URE, and fault-injection experiments.',
  status: 'ready',
  sections: [
    {
      id: 'checksums-and-t10-pi',
      number: '1.3.1',
      title: 'Checksums (CRC32C, xxHash64, BLAKE3) & T10-PI (DIF/DIX)',
      depth: 'internals',
      summary:
        'Choose the right checksum family for bit-rot detection vs. deduplication, and inspect how T10-PI separates media bit-rot from misdirected writes.',
      terms: ['CRC32C', 'Castagnoli', 'xxHash64', 'BLAKE3', 'T10-PI', 'DIF', 'DIX', 'Guard Tag', 'Reference Tag'],
      slides: [
        {
          id: 'checksum-algorithms',
          title: 'Storage Checksums: CRC32C vs. xxHash64 vs. BLAKE3',
          subtitle: 'Random corruption detection needs burst-error guarantees and hardware speed; content-addressed dedup needs cryptographic collision resistance.',
          tag: 'Algorithms',
          fragments: 2,
          takeaway:
            'Use hardware CRC32C (or Fletcher-4/xxHash64) for fast accidental corruption detection, and cryptographic BLAKE3/SHA-256 whenever checksums serve as deduplication equality proofs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <MetricChart
                  title="Single-Core Checksum Throughput (Modern x86-64 / ARMv8)"
                  defaultScale="linear"
                  items={[
                    { label: 'CRC32C (SSE4.2 / ARM CRC)', sublabel: '32-bit; detects all ≤3-bit errors & 32-bit bursts', value: 25, displayValue: '~25 GB/s', tone: 'accent' },
                    { label: 'xxHash64 (XXH3 SIMD)', sublabel: '64-bit non-crypto; excellent avalanche', value: 30, displayValue: '~30+ GB/s', tone: 'ok' },
                    { label: 'BLAKE3 (AVX2 / AVX-512)', sublabel: '256-bit crypto Merkle tree; dedup-safe', value: 12, displayValue: '~6–14 GB/s', tone: 'purple' },
                    { label: 'SHA-256 (SHA-NI)', sublabel: '256-bit crypto legacy; serial compression', value: 2.5, displayValue: '~2.5 GB/s', tone: 'warn' },
                  ]}
                  footnote="Non-cryptographic hashes (CRC32C, xxHash64) are vulnerable to crafted collisions—never trust them for content-addressed deduplication!"
                />
              </Fragment>
              <Fragment index={2}>
                <CodeWalkthrough
                  title="Hardware CRC32C & T10-PI Verification Path"
                  filename="integrity_check.c"
                  language="c"
                  code={CHECKSUM_CODE}
                  steps={[
                    {
                      title: 'Hardware Castagnoli CRC32C (_mm_crc32_u64)',
                      lines: [2, 4, 5, 6],
                      tag: 'SSE4.2 / ARMv8',
                      explanation:
                        'Uses the Castagnoli polynomial (0x1EDC6F41) baked into x86 SSE4.2 and ARMv8 CRC instructions—processing 8 bytes per ~3 cycles without lookup tables.',
                    },
                    {
                      title: 'T10-PI Guard Tag Verification',
                      lines: [15, 16, 17],
                      tag: 'Bit-Rot Trap',
                      explanation:
                        'Computes the 16-bit CRC-T10-DIF over the 4 KiB sector payload and traps with -EILSEQ if any bit-rot or torn write altered the payload.',
                    },
                    {
                      title: 'T10-PI Reference Tag Verification',
                      lines: [18, 19],
                      tag: 'Misdirect Trap',
                      explanation:
                        'Verifies the 32-bit Reference Tag equals the expected target LBA—catching controller/firmware misdirected writes even when the Guard CRC itself is valid!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A frequent engineering mistake is picking a checksum without distinguishing{' '}
                <strong>accidental noise resistance</strong> from <strong>adversarial / birthday collision safety</strong>:
              </p>
              <ul>
                <li>
                  <strong>CRC32C (Castagnoli):</strong> Superior Hamming distance to standard Ethernet IEEE CRC32.
                  Guarantees detection of <em>every</em> 1-, 2-, and 3-bit error plus any single burst error ≤ 32 bits,
                  and runs at ~25 GB/s via CPU hardware instructions (used in ext4 metadata, Btrfs, Ceph, RocksDB, iSCSI).
                </li>
                <li>
                  <strong>xxHash64 / XXH3:</strong> 64-bit fast non-cryptographic hash; lowers random false-positive
                  collision odds from <MathFormula tex="2^{-32}" /> (~1 in 4 billion) to{' '}
                  <MathFormula tex="2^{-64}" /> (~1 in 1.8 × 10¹⁹).
                </li>
                <li>
                  <strong>BLAKE3:</strong> Parallel SIMD Merkle-tree cryptographic hash delivering 256-bit collision
                  resistance at multi-GB/s speeds—essential when a checksum acts as a{' '}
                  <strong>deduplication key</strong> (where a hash collision silently overwrites another tenant’s file!).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 't10-pi-bitfield',
          title: 'Inside the 8-Byte T10-PI Protection Information Tuple',
          subtitle: 'Separating media bit-rot (Guard Tag) from controller misdirected writes (Reference Tag) on 520B/4104B blocks.',
          tag: 'Wire / Sector Layout',
          fragments: 1,
          takeaway:
            'T10-PI appends 8 bytes of metadata to every 512B/4KiB block: a 16-bit Guard CRC catches bit-rot and torn writes, while a 32-bit Reference Tag pins the block to its LBA to catch misdirected writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BitField
                title="T10-PI Protection Information (8 Bytes Appended to 512B → 520B or 4096B → 4104B Sector)"
                wordWidthLabel="64-bit (8-byte) PI Trailer"
                defaultSelectedId="guard"
                segments={[
                  {
                    id: 'guard',
                    bits: '63:48',
                    name: 'Guard Tag (16b)',
                    value: '0x9C4F',
                    widthWeight: 2,
                    tone: 'accent',
                    description:
                      '16-bit CRC-T10-DIF (polynomial 0x8BB7) computed across the 512B or 4096B user data payload.',
                    hardwareEffect:
                      'Checked by HBA and drive firmware on every write and read; catches bit-rot, DMA corruption, and torn writes.',
                  },
                  {
                    id: 'app',
                    bits: '47:32',
                    name: 'App Tag (16b)',
                    value: '0x1001',
                    widthWeight: 2,
                    tone: 'purple',
                    description:
                      '16-bit opaque tag owned by the OS/filesystem/database (e.g., volume ID or generation tag; 0xFFFF disables checking in Type 1/2).',
                    hardwareEffect:
                      'Ignored by drive unless configured; lets host software bind blocks to a specific filesystem namespace.',
                  },
                  {
                    id: 'ref',
                    bits: '31:0',
                    name: 'Ref Tag (32b)',
                    value: 'LBA[31:0]',
                    widthWeight: 4,
                    tone: 'ok',
                    description:
                      'Lower 32 bits of the target Logical Block Address (in PI Type 1, auto-incremented per sector in a multi-block I/O).',
                    hardwareEffect:
                      'Catches misdirected writes where valid data + valid Guard CRC landed at the wrong physical track/LBA!',
                  },
                ]}
              />
              <Fragment index={1}>
                <DifVsDixSvg />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Enterprise SAS/FC drives and enterprise NVMe namespaces support formatting sectors with extra{' '}
                <strong>metadata bytes</strong> (e.g., <code>512 + 8 = 520 B</code> or{' '}
                <code>4096 + 8 = 4104 B</code>, or <code>4096 + 64 B</code> in NVMe Extended LBA).
              </p>
              <p>
                Crucially, <strong>DIF (Data Integrity Field)</strong> alone only protects the link between the{' '}
                <em>RAID HBA and the drive</em>—leaving the PCIe bus and host DRAM unprotected. Enabling{' '}
                <strong>DIX (Data Integrity Extensions)</strong> lets the Linux kernel (<code>blk-integrity</code>) or
                database allocate a separate scatter-gather metadata buffer so the Guard and Reference tags are
                computed by the CPU right after data is generated and checked at <em>every</em> hop down to the media.
              </p>
              <Callout kind="pitfall" title="520-Byte Sector Trap on Used Enterprise Drives">
                Homelab and cloud engineers buying decommissioned enterprise SAS SSDs/HDDs often see I/O errors until
                they reformat the drive from <code>520 B</code> (vendor RAID DIF format) back to standard{' '}
                <code>512 B</code> or <code>4096 B</code> using <code>sg_format --format --size=4096</code>!
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-integrity-and-triage',
      number: '1.3.2',
      title: '2024–2026 SOTA: NVMe 64-Bit Guard, Scrubbing & Triage',
      depth: 'sota',
      summary:
        'Why 16-bit T10-DIF Guard CRCs fall short on modern 4 KiB+ NVMe namespaces, how NVMe 2.0 64-bit PI fixes it, and how Staff engineers triage EILSEQ mismatches.',
      terms: ['NVMe 2.0 CRC64', 'blk-integrity', 'io_uring PI', 'Background Scrubbing', 'EILSEQ'],
      slides: [
        {
          id: 'nvme-crc64-and-scrubbing',
          title: 'SOTA End-to-End Integrity: NVMe 64-Bit Guard & Fleet Scrubbing',
          subtitle: 'Upgrading 16-bit T10-DIF to 64-bit Guard CRC and catching silent corruption before rebuilds.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'NVMe 2.0 Extended PI replaces the 16-bit Guard Tag (1-in-65,536 random collision risk) with a 64-bit CRC64 Guard inside 16B/64B metadata formats, while Linux blk-integrity + io_uring bring zero-copy PI to user-space storage engines.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">NVMe 2.0+ Extended Protection Information</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Why 16-bit DIF wasn’t enough:</strong> On 4 KiB sectors at exabyte scale, a 16-bit Guard
                      tag has a <span className="mono">1 / 65,536</span> false-pass probability under multi-bit bursts!
                    </li>
                    <li>
                      <strong>NVMe 2.0 64-bit Guard PI:</strong> Uses a <strong>64-bit CRC64</strong> Guard + 16-bit
                      App Tag + 48-bit Reference Tag (16 bytes total, fitting inside 4096+16 or 4096+64 formats).
                    </li>
                    <li>
                      <strong>Linux <code>io_uring</code> / <code>blk-integrity</code>:</strong> Modern kernels allow
                      user-space engines (Ceph, RocksDB, SPDK) to pass PI metadata buffers natively across{' '}
                      <code>IORING_OP_READ</code> / <code>WRITE</code> without extra kernel copies.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Staff Production Triage Playbook</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>1. Separate hop vs. media:</strong> If <code>blk-integrity</code> logs{' '}
                      <code>guard tag error</code> on write at the HBA, suspect host ECC RAM or PCIe riser—not the disk!
                    </li>
                    <li>
                      <strong>2. Inspect telemetry:</strong> Compare <code>nvme smart-log</code>{' '}
                      <code>media_errors</code> vs. filesystem scrub checksum mismatches (silent corruption shows 0 drive
                      media errors!).
                    </li>
                    <li>
                      <strong>3. Background scrubbing cadence:</strong> Schedule weekly/biweekly throttled scrubs
                      (<code>zpool scrub</code> / Ceph deep-scrub) so LSEs are repaired <em>before</em> a drive dies
                      and triggers degraded rebuild.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Background scrubbing directly connects reliability math (Section 1.2) to end-to-end integrity (Section
                1.3): an LSE on a cold sector sits undetected until read. Without periodic scrubbing, an array enters a
                degraded rebuild carrying hidden LSEs—turning a 1-drive failure into unrecoverable data loss. With
                throttled background scrubbing, LSEs are detected while parity is still healthy and healed transparently.
              </p>
              <Callout kind="production" title="Scrubbing vs. Tail Latency">
                Never run unthrottled scrubs across all drives simultaneously: sequential scrub reads compete for HDD
                actuators and SSD NAND channels, spiking foreground <code>p99</code> latency and accelerating wear. Use
                ionice/cgroup I/O limits or engine-native scrub budgets (e.g., Ceph <code>osd_scrub_sleep</code>).
              </Callout>
            </>
          ),
        },
        {
          id: 'check-t10-pi-triage',
          title: 'Retrieval Check: Diagnosing T10-PI Guard vs. Reference Tag Traps',
          subtitle: 'Pinpoint which hardware hop failed from kernel blk-integrity error logs.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A Linux storage node with T10-PI DIX enabled logs: 'blk_integrity: Guard tag mismatch on WRITE command before submission to NVMe controller (dev nvme0n1, sector 0x180400)'."
              prompt="Which diagnosis and action is most accurate?"
              options={[
                {
                  id: 'a',
                  label: 'The NVMe SSD’s NAND flash cells at sector 0x180400 wore out and must be replaced immediately',
                  detail: 'NAND wear causes write-time Guard errors before PCIe submission',
                },
                {
                  id: 'b',
                  label: 'A background scrub caught a misdirected write from last month',
                  detail: 'Misdirected writes trigger Guard mismatches on write',
                },
                {
                  id: 'c',
                  label: 'The NVMe Reference Tag wrapped past 32 bits at sector 0x180400',
                  detail: '0x180400 exceeds 32-bit LBA bounds',
                },
                {
                  id: 'd',
                  label: 'Corruption occurred inside host DRAM, CPU cache, or a buggy bounce buffer BEFORE the NVMe drive ever touched the bytes — audit host memory ECC / driver DMA paths, not the SSD',
                  detail: 'Write-side Guard failure between kernel PI generation and HBA/controller arrival points to host memory or PCIe path',
                },
              ]}
              correctId="d"
              explanation="Because the Guard CRC mismatch happened on a WRITE BEFORE/UPON reaching the controller, the data payload diverged from its Guard tag inside host RAM, a driver copy/bounce buffer, or PCIe DMA—before NAND media was ever written! That is the exact power of DIX: it isolates host/bus memory corruption from drive media corruption."
            />
          ),
          terms: ['DIX', 'Guard Tag', 'PCIe DMA', 'blk-integrity'],
          notes: (
            <p>
              Separating <strong>write-path</strong> integrity errors (host RAM / DMA / HBA cable) from{' '}
              <strong>read-path</strong> errors (media bit-rot / misdirected write) saves hours of swapping healthy SSDs
              when the real culprit is a bad DIMM or PCIe riser!
            </p>
          ),
        },
      ],
    },
    {
      id: 'mttdl-integrity-lab-section',
      number: '1.3.3',
      title: 'Interactive Lab: Markov MTTDL, URE & T10-PI Fault Injector',
      depth: 'sota',
      summary:
        'Explore how array width, rebuild bandwidth, URE tier, and correlated failures reshape MTTDL, and inject bit-rot, misdirected, torn, and phantom writes against T10-PI + Merkle verification.',
      terms: ['MTTDL', 'URE', 'T10-PI', 'Phantom Write', 'Misdirected Write'],
      slides: [
        {
          id: 'mttdl-integrity-lab-slide',
          title: 'Interactive Lab: Fleet Reliability & End-to-End Integrity',
          subtitle: 'Stress-test RAID-5 vs. RAID-6 URE cliffs and observe which faults pass T10-PI.',
          tag: 'Interactive Lab',
          visual: <MttdlIntegrityLab />,
          notes: (
            <p>
              Try setting <strong>RAID-5</strong>, <code>n = 12</code>, <code>18 TB</code> drives, and{' '}
              <code>10⁻¹⁴ URE</code>: watch <code>P(≥1 URE during rebuild)</code> hit nearly <strong>100%</strong>,
              even though the Markov MTTDL ignoring URE claims tens of thousands of years! Then switch to tab{' '}
              <strong>2. T10-PI Silent Corruption</strong> and inject a <strong>Phantom Write</strong> to watch drive
              Guard + Ref tags both report <em>PASS</em> while only the parent Merkle hash catches the stale block.
            </p>
          ),
        },
      ],
    },
  ],
};
