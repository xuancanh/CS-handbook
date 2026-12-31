import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment } from '@/primitives';

function FixedVsCdcShiftSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Fixed-block chunking failing completely after a 1-byte insertion versus FastCDC content-defined boundaries resynchronizing immediately"
    >
      {/* Top: Fixed-size */}
      <rect x="12" y="10" width="796" height="92" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="10" fontWeight="700" fill="var(--danger)">
        1. Fixed-Block Chunking (8 KiB grid) — 1-Byte Insertion Breaks 100% of Downstream Hashes
      </text>
      {[
        { x: 26, w: 145, t: 'Orig [0..8K]', tone: 'ok' },
        { x: 178, w: 145, t: 'Orig [8K..16K]', tone: 'ok' },
        { x: 330, w: 145, t: 'Orig [16K..24K]', tone: 'ok' },
        { x: 482, w: 145, t: 'Orig [24K..32K]', tone: 'ok' },
      ].map((b) => (
        <g key={b.t}>
          <rect x={b.x} y="38" width={b.w} height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={b.x + b.w / 2} y="53" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
            {b.t}
          </text>
        </g>
      ))}
      <text x="645" y="53" fontSize="7.8" fill="var(--text-muted)">Base stream</text>

      {[
        { x: 26, w: 145, t: '+1B|Shift0 (MISS!)' },
        { x: 178, w: 145, t: 'Shift1 (MISS!)' },
        { x: 330, w: 145, t: 'Shift2 (MISS!)' },
        { x: 482, w: 145, t: 'Shift3 (MISS!)' },
      ].map((b) => (
        <g key={b.t}>
          <rect x={b.x} y="67" width={b.w} height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
          <text x={b.x + b.w / 2} y="82" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
            {b.t}
          </text>
        </g>
      ))}
      <text x="645" y="82" fontSize="7.8" fontWeight="700" fill="var(--danger)">0% Dedup Hit!</text>

      {/* Bottom: FastCDC */}
      <rect x="12" y="114" width="796" height="94" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="26" y="134" fontSize="10" fontWeight="700" fill="var(--ok)">
        2. Content-Defined Chunking (FastCDC Gear Hash) — Cut Points Follow Data Content
      </text>
      {[
        { x: 26, w: 120, t: 'C0 [fp&M==0]' },
        { x: 152, w: 165, t: 'C1 [fp&M==0]' },
        { x: 323, w: 135, t: 'C2 [fp&M==0]' },
        { x: 464, w: 160, t: 'C3 [fp&M==0]' },
      ].map((b) => (
        <g key={b.t}>
          <rect x={b.x} y="143" width={b.w} height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={b.x + b.w / 2} y="158" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
            {b.t}
          </text>
        </g>
      ))}
      <text x="645" y="158" fontSize="7.8" fill="var(--text-muted)">Base cuts</text>

      <rect x="26" y="172" width="128" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="90" y="187" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        +1B|C0′ (NEW)
      </text>
      {[
        { x: 160, w: 165, t: 'C1 (EXACT HIT!)' },
        { x: 331, w: 135, t: 'C2 (EXACT HIT!)' },
        { x: 472, w: 160, t: 'C3 (EXACT HIT!)' },
      ].map((b) => (
        <g key={b.t}>
          <rect x={b.x} y="172" width={b.w} height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={b.x + b.w / 2} y="187" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
            {b.t}
          </text>
        </g>
      ))}
      <text x="645" y="187" fontSize="7.8" fontWeight="700" fill="var(--ok)">~99% Dedup Hit!</text>
    </svg>
  );
}

function DdfsArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="DDFS deduplication pipeline combining In-RAM Bloom Filter, Sparse Anchor Index, and Container Locality Prefetching"
    >
      <rect x="12" y="12" width="175" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="99" y="34" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        1. SHA-256 Chunk FP
      </text>
      <text x="99" y="53" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Incoming 8 KiB chunk
      </text>
      <text x="99" y="69" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        fp = SHA256(buf)
      </text>

      <line x1="187" y1="54" x2="215" y2="54" stroke="var(--accent)" strokeWidth="1.6" />

      <rect x="217" y="12" width="185" height="84" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="309" y="34" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        2. RAM Bloom Filter
      </text>
      <text x="309" y="53" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        ~10 bits/chunk (~1% FPR)
      </text>
      <text x="309" y="69" textAnchor="middle" fontSize="7.5" fontWeight="650" fill="var(--ok)">
        Negative → 100% NEW! (0 seeks)
      </text>

      <line x1="402" y1="54" x2="430" y2="54" stroke="var(--purple)" strokeWidth="1.6" />

      <rect x="432" y="12" width="185" height="84" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="524" y="34" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">
        3. Locality Cache (RAM)
      </text>
      <text x="524" y="53" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Hot container metadata
      </text>
      <text x="524" y="69" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Hits 99% of adjacent chunks!
      </text>

      <line x1="617" y1="54" x2="645" y2="54" stroke="var(--teal)" strokeWidth="1.6" />

      <rect x="647" y="12" width="161" height="84" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="727" y="34" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        4. Sparse Hook / Disk
      </text>
      <text x="727" y="53" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Prefetch 4 MiB container
      </text>
      <text x="727" y="69" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Loads ~500 neighbor FPs
      </text>

      <rect x="12" y="114" width="796" height="84" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="410" y="135" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Why Temporal Locality Saves Disk-Backed Dedup (Zhu et al., FAST 2008 — Data Domain DDFS)
      </text>
      <text x="410" y="154" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        • Naive index: 1 TiB ÷ 8 KiB × 32 B = 4 GiB RAM/TiB (500 TiB backup appliance → 2 TiB DRAM!).
      </text>
      <text x="410" y="171" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        • DDFS stores chunks in immutable 4 MiB Containers; when chunk k hits, its metadata block loads chunks k..k+500 into Locality Cache.
      </text>
      <text x="410" y="188" textAnchor="middle" fontSize="8" fontWeight="650" fill="var(--ok)">
        • Result: 99% of index lookups skip disk I/O completely using &lt; 5% of the naive DRAM!
      </text>
    </svg>
  );
}

export const cdcAndDedupIndexTopic: Topic = {
  id: 'cdc-and-dedup-index-architecture',
  number: '8.1',
  title: 'Content-Defined Chunking (Rabin/FastCDC) & Dedup Index Architecture',
  summary:
    'Understand why fixed-block deduplication collapses under 1-byte shifts, compare Rabin–Karp fingerprints with Gear-based FastCDC normalized chunking, and solve the multi-gigabyte-per-TiB Index RAM bottleneck using DDFS Bloom filters, sparse hooks, and container locality.',
  status: 'ready',
  sections: [
    {
      id: 'fixed-vs-fastcdc-chunking',
      number: '8.1.1',
      title: 'Fixed-Block Shift Vulnerability vs. Rabin–Karp & FastCDC Rolling Hashes',
      depth: 'mechanism',
      summary:
        'See how sliding-window fingerprints lock chunk boundaries to byte content rather than offsets, and why FastCDC achieves 5–10× higher throughput than Rabin–Karp.',
      terms: [
        'deduplication',
        'fixed-block shift',
        'Content-Defined Chunking',
        'Rabin fingerprint',
        'FastCDC',
        'Gear hash',
        'normalized chunking',
      ],
      slides: [
        {
          id: 'cdc-shift-resilience',
          title: 'Why 1 Inserted Byte Destroys Fixed-Block Dedup — and How CDC Resyncs',
          subtitle: 'Moving from brittle offset-aligned grids to content-defined cut points.',
          tag: 'First Principles',
          fragments: 1,
          takeaway:
            'Fixed-size chunking shifts every downstream block boundary on a 1-byte edit (0% dedup); Content-Defined Chunking triggers cuts purely from a sliding window of local bytes, isolating edits to one chunk.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <FixedVsCdcShiftSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Rabin–Karp Polynomial Rolling Hash
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Sliding window (e.g., 48 B):</strong> Computes a polynomial over <code>GF(2)</code> or prime modulus as bytes enter/exit the window.
                      </li>
                      <li>
                        <strong>Cut condition:</strong> Emits boundary when <code>(fp &amp; MASK) == MAGIC</code> (for 13-bit mask, average chunk = <code>2^13 = 8 KiB</code>).
                      </li>
                      <li>
                        <strong>CPU bottleneck:</strong> Subtracting the outgoing byte + multiplying/XORing per byte costs ~6–10 CPU cycles/byte (~400–600 MiB/s/core), bottlenecking NVMe ingest!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      FastCDC (Gear Hash + Normalized Chunking)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>1-shift + 1-add Gear hash:</strong> <code>fp = (fp &lt;&lt; 1) + GEAR[byte]</code> — zero outgoing-byte subtraction! Old bytes age out naturally after 32/64 shifts, running <strong>5–10× faster</strong> (3–5+ GiB/s/core!).
                      </li>
                      <li>
                        <strong>Sub-minimum cut skipping:</strong> Skips hashing bytes <code>[0 .. minSize)</code> completely (saves ~25% CPU!).
                      </li>
                      <li>
                        <strong>Normalized chunking:</strong> Uses a <em>stricter</em> bitmask before <code>avgSize</code> (<code>maskS</code>) and a <em>looser</em> bitmask after <code>avgSize</code> (<code>maskL</code>), eliminating the tiny/oversized chunk tail while preserving high dedup ratio.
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
                Suppose you back up a 10 GiB tar archive or VM image daily, and today someone inserts a single 1-byte flag
                at offset <code>0</code>. With fixed 8 KiB chunking, chunk <code>#0</code> holds bytes <code>[0..8191]</code>{' '}
                (shifted by 1 byte), chunk <code>#1</code> holds bytes <code>[8192..16383]</code> (also shifted by 1 byte),
                and <em>every single one of the 1.3 million SHA-256 hashes changes</em> — storing 10 GiB all over again!
              </p>
              <p>
                With <strong>FastCDC</strong> (Xia et al., USENIX ATC 2016), only the single chunk containing the edited
                byte changes its fingerprint. Once the rolling Gear window moves past the edited byte, the hash produces
                the exact same cut point as yesterday, and all remaining 9.999 GiB match existing SHA-256 entries.
              </p>
            </>
          ),
        },
        {
          id: 'fastcdc-codewalkthrough',
          title: 'FastCDC Gear Loop with Sub-Minimum Skip & Normalized Bitmasks',
          subtitle: 'Exact inner loop running at multi-GiB/s per core inside modern backup and object ingest pipelines.',
          tag: 'Core Algorithm',
          takeaway:
            'FastCDC replaces modulo/window-pop math with a 256-entry 64-bit random Gear lookup table, skipping minSize bytes and switching from strict maskS to loose maskL at normalSize.',
          visual: (
            <CodeWalkthrough
              title="FastCDC Cut-Point Inner Loop (C)"
              filename="fastcdc.c"
              language="c"
              code={`size_t fastcdc_next_cut(const uint8_t *buf, size_t len,
                        size_t min_sz, size_t norm_sz, size_t max_sz,
                        uint64_t mask_s, uint64_t mask_l) {
    if (len <= min_sz) return len;
    if (len > max_sz) len = max_sz;
    if (norm_sz > len) norm_sz = len;

    uint64_t fp = 0;
    size_t i = min_sz;                  // 1. Sub-minimum skip!

    for (; i < norm_sz; i++) {          // 2. Strict phase (< avg)
        fp = (fp << 1) + GEAR_LUT[buf[i]];
        if (!(fp & mask_s)) return i + 1;
    }
    for (; i < len; i++) {              // 3. Relaxed phase (>= avg)
        fp = (fp << 1) + GEAR_LUT[buf[i]];
        if (!(fp & mask_l)) return i + 1;
    }
    return len;                         // 4. Hard max_sz cap
}`}
              steps={[
                {
                  title: 'Sub-Minimum Cut-Point Skipping',
                  lines: [8, 9],
                  tag: 'CPU Win',
                  explanation:
                    'Chunks smaller than min_sz (e.g., 2 KiB for 8 KiB avg) bloat metadata and tank dedup efficiency. Starting the Gear loop directly at i = min_sz avoids hashing the first min_sz bytes at all!',
                },
                {
                  title: 'Strict Phase (Normalized Chunking Level 1–2)',
                  lines: [11, 12, 13, 14],
                  tag: 'Variance Reduction',
                  explanation:
                    'For an 8 KiB average, standard CDC uses a 13-bit mask everywhere (exponential distribution: many 2–4 KiB chunks and many hitting max_sz). Using a 14- or 15-bit strict mask_s before norm_sz suppresses small chunks.',
                },
                {
                  title: 'Relaxed Phase & Hard Cap',
                  lines: [15, 16, 17, 19],
                  tag: 'Tail Control',
                  explanation:
                    'After passing norm_sz, FastCDC switches to a looser mask_l (11- or 12-bit) so the chunk cuts promptly instead of hitting the forced max_sz boundary (which lacks shift resilience).',
                },
              ]}
            />
          ),
          notes: (
            <Callout kind="invariant" title="Why Never Skip Cryptographic Hashing After FastCDC">
              The 64-bit Gear fingerprint is <strong>only</strong> a boundary detector — it is NOT collision-resistant!
              Once FastCDC outputs a chunk slice <code>[start, end)</code>, the storage engine MUST compute a strong
              cryptographic hash (SHA-256 or BLAKE3) to identify duplicate chunks safely (and optionally byte-compare on
              match if paranoia against hash bugs is required).
            </Callout>
          ),
        },
      ],
    },
    {
      id: 'dedup-ram-bottleneck-and-ddfs',
      number: '8.1.2',
      title: 'The Dedup Index RAM Bottleneck, DDFS Locality & Inline vs. Post-Process Trade-Offs',
      depth: 'internals',
      summary:
        'Derive exact DRAM-per-TiB scaling laws, understand Data Domain DDFS Bloom + Sparse Hook + Container Prefetching, and weigh inline vs. post-process deduplication fragmentation.',
      prerequisites: ['Section 8.1.1 (FastCDC)'],
      terms: [
        'Index RAM Bottleneck',
        'Bloom filter',
        'sparse indexing',
        'DDFS',
        'container prefetching',
        'inline dedup',
        'post-process dedup',
      ],
      slides: [
        {
          id: 'dedup-ram-math',
          title: 'Deriving the Dedup Index RAM Bottleneck (4+ GiB RAM per TiB)',
          subtitle: 'Why naive hash tables in DRAM collapse at petabyte scale — and how disk-backed indexes without locality thrash.',
          tag: 'Scaling Law',
          takeaway:
            'Every 1 TiB of 8 KiB chunks creates 134 million index entries; at 32–48 B/entry that requires 4–6 GiB of DRAM per logical TiB unless Bloom filters and container locality eliminate random disk seeks.',
          visual: (
            <Derivation
              title="Chunk Index DRAM Footprint vs. DDFS Bounded RAM"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Chunk count per 1 TiB logical capacity (C_avg = 8 KiB)',
                  tex: 'N_{\\text{chunks}} = \\frac{1\\text{ TiB}}{8\\text{ KiB}} = \\frac{2^{40}}{2^{13}} = 2^{27} \\approx 1.34 \\times 10^8\\text{ chunks/TiB}',
                  note: 'Smaller chunks (4 KiB) double this to 268 million entries/TiB!',
                },
                {
                  label: 'Naive in-RAM Dedup Table (DDT) requirement',
                  tex: '\\text{RAM}_{\\text{naive}} = 2^{27} \\times 32\\text{ B (min SHA-256)} = 4\\text{ GiB/TiB}',
                  note: 'With physical DVA pointer + refcount (48–64 B/entry, as in classic ZFS DDT), naive RAM hits 6–8 GiB/TiB — exceeding host memory!',
                },
                {
                  label: 'Disk-seek trap without locality',
                  tex: '\\text{Throughput}_{\\text{random HDD}} \\approx 150\\text{ IOPS} \\times 8\\text{ KiB} = 1.2\\text{ MiB/s}',
                  note: 'Spilling the hash table to disk naively causes 1 random disk read per incoming 8 KiB chunk — destroying ingest bandwidth.',
                },
                {
                  label: 'DDFS: Bloom Filter + 1/64 Sparse Hook + Container Prefetch',
                  tex: '\\text{RAM}_{\\text{DDFS}} \\approx \\underbrace{0.16\\text{ GiB}}_{\\text{10-bit Bloom}} + \\underbrace{0.06\\text{ GiB}}_{\\text{1/64 Sparse}} \\approx 0.22\\text{ GiB/TiB}',
                  note: 'Over 18× less RAM! Unique chunks exit at the Bloom filter; duplicate chunks prefetch an entire 4 MiB container index (~500 neighbor hashes) in 1 sequential read.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This exact calculation explains why early OpenZFS deployments gained an infamous reputation for OOMing or
              freezing when admins flipped <code>zfs set dedup=on</code> on a 100 TiB pool with 64 GiB RAM: once the
              Deduplication Table (DDT) overflowed ARC, every 8 KiB write triggered synchronous random disk reads to check
              the DDT!
            </p>
          ),
        },
        {
          id: 'ddfs-and-inline-vs-postprocess',
          title: 'DDFS Locality Pipeline & Inline vs. Post-Process Fragmentation',
          subtitle: 'Comparing real-time ingest dedup against asynchronous background dedup and read-amplification penalties.',
          tag: 'Systems Architecture',
          fragments: 1,
          takeaway:
            'Inline dedup saves raw flash/disk writes immediately but requires fast Bloom/locality RAM; post-process dedup preserves peak sequential ingest at the cost of 2× temporary space and background I/O.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <DdfsArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Inline vs. Post-Process Deduplication
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Inline dedup:</strong> Hashes &amp; checks index <em>before</em> writing to disk. Saves NAND P/E cycles &amp; capacity immediately, requires dedicated CPU + RAM budget on the write path.
                      </li>
                      <li>
                        <strong>Post-process (out-of-band) dedup:</strong> Writes data sequentially to landing zone at full speed, then asynchronously chunks/hashes/reclaims duplicates during off-peak hours. Needs temporary landing headroom!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The Hidden Penalty: Restore Read Fragmentation
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Sequential writes become scattered reads:</strong> Backup #50 shares 98% of its chunks across Backups #1..#49 scattered across hundreds of old containers!
                      </li>
                      <li>
                        <strong>Mitigation (Container-Aware Rewriting / Capping):</strong> Periodically rewrite scattered cold chunks into fresh sequential containers when locality drops below a threshold (trade ~5% dedup ratio for 10× restore speed!).
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <CheckQuestion
              prompt="In Data Domain's DDFS architecture, why does an in-RAM Bloom filter dramatically cut disk I/O during backup ingest?"
              options={[
                { id: 'a', label: 'A Bloom filter guarantees zero false positives, so every match in the Bloom filter skips disk.' },
                { id: 'b', label: 'It eliminates the need for SHA-256 cryptographic hashing.' },
                { id: 'c', label: 'The Bloom filter compresses 8 KiB chunks down to 10 bits.' },
                { id: 'd', label: 'A Bloom filter has zero false negatives: any chunk fingerprint NOT in the Bloom filter is guaranteed 100% unique and written directly without querying the on-disk index.' },
              ]}
              correctId="d"
              explanation="A Bloom filter never produces false negatives: if the Bloom filter says 'absent', the chunk is guaranteed new, avoiding a pointless random disk lookup. False positives (~1%) simply fall through to the Locality Cache / sparse container index."
            />
          ),
        },
      ],
    },
  ],
};
