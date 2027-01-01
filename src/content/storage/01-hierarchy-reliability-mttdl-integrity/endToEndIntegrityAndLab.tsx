import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';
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
    'Compare CRC32C, xxHash64, and BLAKE3, dissect the 8-byte T10-PI Protection Information tuple, master NVMe 64-bit Guard + scrubbing triage, and run interactive MTTDL, URE, and fault-injection experiments.',
  status: 'ready',
  sections: [
    {
      id: 'checksums-and-t10-pi',
      number: '1.3.1',
      title: 'Checksums (CRC32C, xxHash64, BLAKE3) & T10-PI (DIF/DIX)',
      depth: 'internals',
      summary:
        'Choose the right checksum family for bit-rot detection vs. deduplication, and inspect how T10-PI protects every hop from host DRAM to media.',
      terms: ['CRC32C', 'Castagnoli', 'xxHash64', 'BLAKE3', 'T10-PI', 'DIF', 'DIX', 'Guard Tag', 'Reference Tag'],
      slides: [
        {
          id: 'checksum-primer',
          title: 'First Principles: Checksums, Collision Bounds & End-to-End Hops',
          subtitle: 'Why host software needs checksums even when drives have ECC—and when fast non-crypto hashes are unsafe.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'CRC32C and xxHash64 catch accidental noise at 25–30 GB/s, while cryptographic BLAKE3 prevents intentional or birthday collisions; T10-PI extends hardware checks all the way from Host RAM to media.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Checksum Families (On-Canvas Definitions)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>Checksum:</strong> A short mathematical fingerprint computed over a 4 KiB block; if even 1
                      bit changes in transit, the recomputed fingerprint mismatches.
                    </li>
                    <li>
                      <strong>CRC32C (Castagnoli):</strong> 32-bit cyclic redundancy check baked into CPU silicon
                      (<span className="mono">SSE4.2 / ARMv8</span>). Guarantees catching all 1-, 2-, and 3-bit errors
                      plus any burst error ≤ 32 bits.
                    </li>
                    <li>
                      <strong>xxHash64 / XXH3:</strong> Fast 64-bit non-cryptographic hash (<span className="mono">2⁻⁶⁴</span>{' '}
                      random false-pass odds), ideal for accidental corruption checks.
                    </li>
                    <li>
                      <strong>BLAKE3 (256-bit):</strong> Cryptographic Merkle hash safe against adversaries and the{' '}
                      <strong>birthday bound</strong> (<span className="mono">2¹²⁸</span> work to collide)—mandatory for
                      deduplication!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">T10-PI (Protection Information) Terms</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>T10-PI (SCSI/NVMe Protection Information):</strong> Appends <strong>8 extra bytes</strong>{' '}
                      of hardware-verified metadata onto every 512 B (→ 520 B) or 4096 B (→ 4104 B) sector.
                    </li>
                    <li>
                      <strong>DIF (Data Integrity Field):</strong> The 8-byte PI trailer protecting the hop between
                      the RAID/HBA controller and the drive media.
                    </li>
                    <li>
                      <strong>DIX (Data Integrity Extensions):</strong> Lets the OS kernel (
                      <span className="mono">blk-integrity</span>) compute the 8-byte PI tag in host RAM and send it via{' '}
                      <strong>PCIe DMA</strong> (Direct Memory Access), closing the Host-to-HBA gap!
                    </li>
                    <li>
                      <strong>EILSEQ:</strong> Linux errno (&ldquo;Illegal byte sequence&rdquo;) returned when a PI
                      tag mismatch traps corruption.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why we distinguish <strong>accidental bit-rot checks</strong> from{' '}
                <strong>cryptographic equality proofs</strong>:
              </p>
              <ul>
                <li>
                  If you only want to detect random hardware noise on a 4 KiB sector, <code>CRC32C</code> and{' '}
                  <code>xxHash64</code> are deterministic polynomials/mixers that run near memory bandwidth (~25–30 GB/s
                  on one core). However, an attacker (or an unlucky birthday collision across exabytes of 32-bit hashes)
                  can trivially craft two blocks with the exact same CRC32C!
                </li>
                <li>
                  Never use CRC32C or xxHash64 to decide &ldquo;these two blocks are identical, skip writing the second
                  one&rdquo; (deduplication)—a collision silently overwrites user data. Use <code>BLAKE3</code> or{' '}
                  <code>SHA-256</code> for content addressing.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'checksum-algorithms',
          title: 'Storage Checksums: CRC32C vs. xxHash64 vs. BLAKE3',
          subtitle: 'Hardware-accelerated throughput per core and the C verification path for CRC32C and T10-PI.',
          tag: 'Algorithms & Code',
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
                    { label: 'xxHash64 (XXH3 SIMD)', sublabel: '64-bit non-crypto; 2⁻⁶⁴ random collision', value: 30, displayValue: '~30+ GB/s', tone: 'ok' },
                    { label: 'CRC32C (SSE4.2 / ARM CRC)', sublabel: '32-bit; detects all ≤3-bit errors & 32b bursts', value: 25, displayValue: '~25 GB/s', tone: 'accent' },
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
                Walk through the chart and C code together:
              </p>
              <ul>
                <li>
                  <strong>Top bar chart:</strong> Notice that hardware <code>CRC32C</code> (~25 GB/s) and SIMD{' '}
                  <code>xxHash64</code> (~30+ GB/s) easily outrun even a 14 GB/s PCIe Gen5 NVMe drive on a single CPU
                  core! Meanwhile, <code>BLAKE3</code> uses a parallel SIMD tree to reach 6–14 GB/s—2×–5× faster than
                  serial <code>SHA-256</code> (~2.5 GB/s).
                </li>
                <li>
                  <strong>Bottom code walkthrough:</strong> Click through the 3 steps. Lines 2–6 accumulate CRC32C 8
                  bytes at a time in one CPU instruction (<code>_mm_crc32_u64</code>). Lines 15–19 show how T10-PI
                  separates <em>payload integrity</em> (<code>guard_tag</code>) from <em>address integrity</em> (
                  <code>ref_tag == expected_lba</code>).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 't10-pi-bitfield',
          title: 'Inside the 8-Byte T10-PI Tuple & DIF vs. DIX End-to-End Flow',
          subtitle: 'Separating media bit-rot (Guard Tag) from controller misdirected writes (Reference Tag) across every PCIe hop.',
          tag: 'Wire / Sector Layout',
          fragments: 1,
          takeaway:
            'T10-PI appends 8 bytes of metadata to every 512B/4KiB block: a 16-bit Guard CRC catches bit-rot and torn writes, while a 32-bit Reference Tag pins the block to its LBA; DIX closes the Host-to-HBA gap.',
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
                Click each of the three fields in the 64-bit PI bitfield, then read the two-row diagram from left to
                right:
              </p>
              <ul>
                <li>
                  <strong>Top row (T10-DIF Only):</strong> Notice the dashed red arrow between{' '}
                  <code>Host RAM (4096 B)</code> and the <code>HBA / RAID Controller</code>! Because the HBA computes
                  the 8-byte PI tag <em>after</em> PCIe DMA finishes, any bit flip inside host DRAM or on the PCIe bus
                  gets baked into a &ldquo;valid&rdquo; checksum forever.
                </li>
                <li>
                  <strong>Bottom row (DIX + DIF End-to-End):</strong> Linux <code>blk-integrity</code> allocates a
                  separate 8-byte DIX buffer in Host RAM and computes Guard + Ref tags <em>before</em> PCIe DMA starts.
                  Both the controller and the drive firmware re-verify the tags at every green hop—leaving zero blind
                  spots!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 't10-pi-worked-trace',
          title: 'Worked Byte Trace: How 4096 B + 8 B Catches Faults (and the 520 B Trap)',
          subtitle: 'Hand-trace a real 4104-byte write to LBA 0x0004_102A and avoid the classic used-drive 520-byte pitfall.',
          tag: 'Worked Trace & Pitfall',
          fragments: 2,
          takeaway:
            'Every 4 KiB write carries 4,104 bytes (4,096 user + 8 PI); Guard+Ref tags trap bit-rot, torn, and misdirected writes, while parent Merkle hashes trap phantom writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Worked Trace: Writing 4 KiB to LBA 0x0004_102A Under DIX + DIF</div>
                <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  <li>
                    <strong>Host CPU (Step 1):</strong> Computes <span className="mono">Guard = 0x9C4F</span> over 4,096
                    bytes, sets <span className="mono">App = 0x1001</span>, and writes{' '}
                    <span className="mono">Ref = 0x0004_102A</span> into the 8-byte DIX trailer.
                  </li>
                  <li>
                    <strong>NVMe / HBA Controller (Step 2):</strong> Receives <span className="mono">4,096 + 8 = 4,104 B</span>{' '}
                    over PCIe DMA and verifies Guard == <span className="mono">0x9C4F</span>. If a bad DIMM flipped 1
                    bit in RAM, the controller aborts the write immediately with <span className="mono">-EILSEQ</span>!
                  </li>
                  <li>
                    <strong>Drive Media (Step 3):</strong> Programs all 4,104 bytes. On a later read of{' '}
                    <span className="mono">LBA 0x0004_102A</span>:
                    <ul style={{ margin: '0.25rem 0', paddingLeft: '1.1rem' }}>
                      <li>Bit-rot or torn 4 KiB write → Guard CRC mismatches → trapped!</li>
                      <li>Misdirected write (LBA <span className="mono">0x0004_1099</span> landed here) → Guard passes, Ref Tag mismatches → trapped!</li>
                      <li>Phantom write (write dropped in volatile cache) → Guard &amp; Ref pass for old generation → <strong>only parent Merkle hash catches it!</strong></li>
                    </ul>
                  </li>
                </ol>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="520-Byte Sector Trap on Decommissioned Enterprise Drives">
                  Used enterprise SAS drives from storage arrays are often formatted with <code>520 B</code> (
                  <code>512 + 8 DIF</code>) or <code>4104 B</code> sectors. Standard OS partitions fail with I/O errors
                  until you reformat them back to <code>512 B</code> or <code>4096 B</code> via{' '}
                  <code>sg_format --format --size=4096 /dev/sgX</code>!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Capacity Overhead Math (4096 + 8 vs. 512 + 8)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Appending 8 bytes to every 512 B sector costs <span className="mono">8 / 512 = 1.56%</span> space;
                    appending 8 bytes to every 4,096 B block costs only <span className="mono">8 / 4096 = 0.195%</span>{' '}
                    (less than 0.2% capacity for full hardware end-to-end verification!).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the numbers on paper: formatting a 4 KiB namespace with 8-byte PI (<code>4096 + 8 = 4104 B</code>)
                costs less than 0.2% raw capacity while enabling hardware verification across Host RAM → PCIe DMA → HBA →
                Drive Media. Remember, though, that T10-PI’s one remaining blind spot is a <strong>phantom write</strong>{' '}
                (dropped update leaving valid old bytes + valid old PI tags), which is why Chapter 7’s CoW Merkle trees
                are essential.
              </p>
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
          title: 'SOTA End-to-End Integrity: NVMe 64-Bit Guard & Background Scrubbing',
          subtitle: 'Upgrading 16-bit T10-DIF to 64-bit Guard CRC and catching silent corruption before rebuilds.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'NVMe 2.0 Extended PI replaces the 16-bit Guard Tag (1-in-65,536 random false-pass risk) with a 64-bit CRC64 Guard inside 16B/64B metadata formats, while throttled scrubbing heals LSEs before rebuilds.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">NVMe 2.0+ Extended Protection Information</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Why 16-bit DIF wasn’t enough:</strong> On 4 KiB sectors across exabyte fleets, a 16-bit
                      Guard tag has a <span className="mono">1 / 2¹⁶ = 1 / 65,536</span> false-pass probability under
                      multi-bit bursts!
                    </li>
                    <li>
                      <strong>NVMe 2.0 64-bit Guard PI:</strong> Uses a <strong>64-bit CRC64</strong> Guard + 16-bit
                      App Tag + 48-bit Reference Tag (16 bytes total, fitting inside 4096+16 or 4096+64 formats), cutting
                      random collision risk to <span className="mono">2⁻⁶⁴</span>.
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
                  <div className="panel-box-title">Closing the Reliability Loop: Background Scrubbing</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Why scrubbing ties Ch 1 together:</strong> An LSE on a cold block sits invisible until
                      read. Without scrubbing, a 1-disk failure forces a degraded rebuild straight into a hidden LSE!
                    </li>
                    <li>
                      <strong>Proactive healing:</strong> Periodic throttled scrubs (<code>zpool scrub</code>, Ceph{' '}
                      <code>deep-scrub</code>, <code>mdadm check</code>) read every sector while parity is healthy and
                      overwrite bad blocks from parity transparently.
                    </li>
                    <li>
                      <strong>Tail-latency budget:</strong> Always throttle scrub I/O (Ceph{' '}
                      <code>osd_scrub_sleep</code>, Linux <code>ionice</code>) so background reads do not push
                      foreground <code>QD</code> past Little’s Law’s queueing knee!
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
                actuators and SSD NAND channels, pushing utilization past the Little’s Law knee and spiking foreground{' '}
                <code>p99</code> latency.
              </Callout>
            </>
          ),
        },
        {
          id: 'integrity-triage-playbook',
          title: 'Staff Production Triage Playbook: Isolating Corruption Hops',
          subtitle: 'Pinpoint whether an integrity error came from bad host ECC RAM, a PCIe riser, or dying drive media.',
          tag: 'Production Triage',
          fragments: 2,
          takeaway:
            'Write-path Guard tag errors isolate corruption to Host RAM/DMA before media is touched; read-path mismatches with 0 SMART media_errors reveal silent bus/firmware corruption.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">1. Write-Path vs. Read-Path Isolation</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>Guard mismatch on WRITE (at HBA/NVMe arrival):</strong> Corruption happened in Host DRAM,
                      CPU cache, or PCIe DMA <em>before</em> the drive wrote the block. Audit{' '}
                      <span className="mono">edac-util / rasdaemon</span> ECC memory errors and PCIe AER counters—do not
                      swap healthy SSDs!
                    </li>
                    <li>
                      <strong>Guard mismatch on READ:</strong> Media bit-rot or torn write on the platter/NAND.
                    </li>
                    <li>
                      <strong>Ref Tag mismatch on READ:</strong> Misdirected write or controller LBA mapping bug.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">2. Live Fleet Diagnostic Commands</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <span className="mono">nvme smart-log /dev/nvme0n1</span>: Check{' '}
                      <span className="mono">media_errors</span> and <span className="mono">num_err_log_entries</span>.
                      Silent corruption shows <strong>0 media errors</strong> while ZFS/Ceph scrubs count checksum
                      errors!
                    </li>
                    <li>
                      <span className="mono">cat /sys/block/nvme0n1/integrity/format</span>: Verify active PI mode (e.g.{' '}
                      <span className="mono">T10-DIF-TYPE1-CRC</span> or <span className="mono">EXT-PI-CRC64</span>).
                    </li>
                    <li>
                      <span className="mono">zpool status -v</span> / <span className="mono">ceph pg deep-scrub</span>:
                      Confirm repair count matches silent read corrections.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                At 3 AM during a data-corruption incident, engineers routinely waste hours swapping healthy SSDs because
                they don’t check <em>which direction</em> the T10-PI error fired. Remember: a{' '}
                <strong>write-side Guard mismatch</strong> proves the bytes diverged from their checksum inside the host
                server or PCIe link before reaching flash, whereas a <strong>read-side mismatch</strong> with zero
                NVMe <code>media_errors</code> points to a firmware/cable silent bug.
              </p>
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
            <>
              <p>
                Run these three hands-on experiments inside the lab above to verify every concept from Chapter 1:
              </p>
              <ol>
                <li>
                  <strong>Experiment 1 — Trigger the RAID-5 URE Cliff:</strong> On Tab 1, keep <strong>RAID-5</strong>,{' '}
                  <code>n = 12</code>, <code>18 TB</code> drives, and <code>10⁻¹⁴ URE</code>. Notice how Markov MTTDL
                  looks safe (tens of thousands of years), yet <code>P(≥1 URE During Single Rebuild)</code> hits{' '}
                  <strong>100%</strong>! Now click <strong>RAID-6 (2 Parity)</strong> and watch how dual parity absorbs
                  a rebuild URE.
                </li>
                <li>
                  <strong>Experiment 2 — Correlated Failures:</strong> Switch to <code>20× Rebuild Storm</code> and
                  watch how fast <code>MTTDL</code> collapses when sibling drives fail together.
                </li>
                <li>
                  <strong>Experiment 3 — Test the T10-PI Blind Spot:</strong> Switch to Tab{' '}
                  <strong>2. T10-PI Silent Corruption</strong>. Click <em>Misdirected Write</em> (Guard passes ✓, Ref
                  catches ✗), then click <em>Phantom (Dropped) Write</em> and watch <strong>both</strong> Guard and Ref
                  report PASS ✓ while only the <strong>FS Parent Merkle</strong> catches the stale block!
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
