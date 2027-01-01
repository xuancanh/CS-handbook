import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MetricChart } from '@/primitives';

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
      <text x="26" y="30" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        1. Fixed-Size Chunking (4 KiB / 8 KiB grid) — 1-Byte Insertion Breaks 100% of Downstream Hashes
      </text>
      {[
        { x: 26, w: 145, t: 'Orig [0..4K]' },
        { x: 178, w: 145, t: 'Orig [4K..8K]' },
        { x: 330, w: 145, t: 'Orig [8K..12K]' },
        { x: 482, w: 145, t: 'Orig [12K..16K]' },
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
      <text x="26" y="134" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        2. Content-Defined Chunking (CDC Rolling Hash) — Cut Points Follow Data Content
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
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="DDFS deduplication pipeline combining In-RAM Bloom Filter, Locality Cache, and Sparse Hook Container Prefetching"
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
        Absent → 100% NEW! (0 seeks)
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
        Hits ~99% of neighbor chunks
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

      <rect x="12" y="114" width="796" height="86" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="410" y="135" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Why Stream-Informed Container Locality Saves Disk-Backed Dedup (Zhu et al., FAST 2008)
      </text>
      <text x="410" y="154" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Naive index: 100 TiB ÷ 8 KiB × 40 B ≈ 500–512 GiB RAM (~5 GiB/TiB) — far too large for commodity host DRAM.
      </text>
      <text x="410" y="171" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • DDFS packs chunks sequentially into 4 MiB Containers; hitting chunk k loads its container header (chunks k..k+500) into RAM.
      </text>
      <text x="410" y="188" textAnchor="middle" fontSize="7.8" fontWeight="650" fill="var(--ok)">
        • Result: 99% of disk index seeks vanish using &lt; 0.3 GiB RAM/TiB!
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
        'See how sliding-window fingerprints lock chunk boundaries to byte content rather than offsets, compare Rabin–Karp against FastCDC normalized Gear chunking, and trace the C inner loop.',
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
          title: 'First Principles: Why 1 Inserted Byte Breaks Fixed-Block Dedup — and How CDC Resyncs',
          subtitle: 'Moving from brittle offset-aligned 4 KiB grids to deterministic, content-defined cut points.',
          tag: 'Problem & Primer',
          fragments: 2,
          takeaway:
            'Fixed-size 4 KiB chunking shifts every downstream block boundary on a 1-byte edit (0% dedup); Content-Defined Chunking triggers cuts purely from a rolling hash of local bytes, isolating edits to one chunk.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FixedVsCdcShiftSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      The Boundary-Shift Problem (Fixed 4 KiB Grid)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>What Deduplication Does:</strong> Splits a file or stream into chunks, computes a cryptographic
                        fingerprint (e.g., <strong>SHA-256</strong>) per chunk, and stores only one physical copy of each unique digest.
                      </li>
                      <li>
                        <strong>Why Fixed Grids Fail:</strong> If you slice blindly every <code>4,096 B</code> (<code>[0..4095]</code>,{' '}
                        <code>[4096..8191]</code>, …) and insert just <strong>1 byte</strong> at offset 0, every byte shifts right
                        by 1 position—changing 100% of downstream chunk hashes!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Content-Defined Chunking (CDC) Resynchronization
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Rolling Hash Cut Trigger:</strong> Slides a fast incremental hash <code>fp</code> byte-by-byte and cuts
                        whenever the low <em>k</em> bits are zero: <code>(fp &amp; MASK) == 0</code> (e.g., a 13-bit mask triggers
                        every <code>2¹³ = 8,192 B</code> on average).
                      </li>
                      <li>
                        <strong>Why Edits Stay Local:</strong> Because the cut condition depends only on the local bytes around the cut,
                        once the sliding window moves past the 1-byte insertion, it hits the <em>exact same cut byte</em> as yesterday!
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
                Walk through the two tracks in the diagram from top to bottom. Suppose you back up a 10 GiB VM disk image every
                night, and today an OS update prepends a single 1-byte header flag at offset <code>0</code>:
              </p>
              <ul>
                <li>
                  <strong>Top red track (Fixed-Size 4 KiB / 8 KiB):</strong> Yesterday’s chunk 0 was bytes <code>[0..4095]</code> and
                  chunk 1 was <code>[4096..8191]</code>. Today, chunk 0 holds the new 1 byte plus <code>[0..4094]</code>, and chunk 1
                  holds <code>[4095..8190]</code>. Because cryptographic hashes exhibit the avalanche effect, every single one of
                  the ~2.6 million 4 KiB hashes changes—yielding <strong>0% deduplication</strong>!
                </li>
                <li>
                  <strong>Bottom green track (Content-Defined Chunking):</strong> Instead of cutting on byte offsets, CDC watches a
                  fast <strong>rolling hash</strong> (an incremental fingerprint updated in O(1) time per incoming byte—unlike
                  SHA-256, which would be far too slow to recompute over a sliding window at every byte!). Only chunk <code>C0′</code>{' '}
                  containing the inserted byte changes; chunks <code>C1, C2, C3…</code> cut at the exact same content markers and
                  achieve <strong>~99% dedup hits</strong>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'rabin-vs-fastcdc-comparison',
          title: 'Rabin–Karp vs. FastCDC: Gear Rolling Hash, Min/Max Limits & Normalization',
          subtitle: 'Why replacing polynomial window-popping with a 1-shift + 1-add Gear table and two-phase masks multiplies throughput 5–10×.',
          tag: 'Algorithm Comparison',
          fragments: 2,
          takeaway:
            'Rabin–Karp costs ~6–10 CPU cycles/byte due to window-exit subtraction and modulo math; FastCDC cuts at 3–5+ GiB/s/core using a 64-bit Gear shift-add hash, sub-minimum skipping, and strict/relaxed normalized masks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Single-Core Chunking Throughput (GiB/s per CPU Core — Higher Keeps Up With NVMe)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'FastCDC (Gear + Sub-Min Skip + Normalized)',
                    sublabel: '1 shift + 1 add per byte after min_sz · ~4.2 GiB/s',
                    value: 4200,
                    displayValue: '4.2 GiB/s',
                    tone: 'ok',
                  },
                  {
                    label: 'Gear CDC (Raw Gear Hash, no skip)',
                    sublabel: 'Hashes every byte · ~2.5 GiB/s',
                    value: 2500,
                    displayValue: '2.5 GiB/s',
                    tone: 'accent',
                  },
                  {
                    label: 'Rabin–Karp (GF(2) Polynomial Rolling)',
                    sublabel: 'Must subtract outgoing byte + mod · ~0.45 GiB/s',
                    value: 450,
                    displayValue: '0.45 GiB/s',
                    tone: 'danger',
                  },
                ]}
                footnote="Classic Rabin–Karp bottlenecks a single PCIe Gen4 NVMe stream on one core; FastCDC saturates memory/PCIe bandwidth."
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Rabin–Karp Polynomial Rolling Hash
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Explicit Window Maintenance:</strong> Keeps a 48-byte sliding window buffer and updates a polynomial over{' '}
                        <code>GF(2)</code> by <em>removing</em> <code>buf[i − 48]</code> and <em>adding</em> <code>buf[i]</code> on every
                        single byte (~6–10 CPU cycles/byte).
                      </li>
                      <li>
                        <strong>Wide Chunk-Size Tail:</strong> A single bitmask gives a geometric distribution—producing many tiny
                        chunks (which bloat metadata) and many oversized chunks hitting the forced <code>max_sz</code> cliff.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      FastCDC Innovations (Gear + Min/Max + Normalized)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Gear Hash (Zero Pop):</strong> <code>fp = (fp &lt;&lt; 1) + GEAR[byte]</code>. Shifting left pushes old
                        bytes out the top of the 64-bit register automatically—only 2 instructions per byte!
                      </li>
                      <li>
                        <strong>Sub-Min Skip + Hard Max:</strong> Skips bytes <code>[0 .. min_sz)</code> completely (saves ~25% CPU) and
                        caps chunks at <code>max_sz</code> (bounds buffer memory).
                      </li>
                      <li>
                        <strong>Normalized Chunking:</strong> Uses a <em>stricter</em> mask (<code>maskS</code>, more 1-bits) before{' '}
                        <code>norm_sz</code> and a <em>looser</em> mask (<code>maskL</code>) after <code>norm_sz</code>, clustering chunks
                        tightly around target average size.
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
                Notice why <strong>min/max limits</strong> and <strong>normalized chunking</strong> matter in real storage engines:
              </p>
              <ul>
                <li>
                  <strong>Why enforce <code>min_sz</code> (e.g., 2 KiB for 8 KiB average)?</strong> Without a minimum floor, a lucky
                  zero-bit match at byte 128 creates a 128-byte chunk whose 40-byte index entry adds ~31% metadata overhead!
                  Skipping hashing across <code>[0 .. min_sz)</code> both prevents tiny chunks and saves ~25% of rolling-hash CPU.
                </li>
                <li>
                  <strong>Why enforce <code>max_sz</code> (e.g., 64 KiB)?</strong> Long runs of identical bytes (like zero-filled VM
                  pages) repeat the same Gear state and may never trigger the cut mask; <code>max_sz</code> bounds memory buffers,
                  though forced cuts at <code>max_sz</code> lose shift resilience if they happen too often.
                </li>
                <li>
                  <strong>How Normalized Chunking fixes the distribution:</strong> Instead of a flat 13-bit mask everywhere, FastCDC uses
                  a stricter 14- or 15-bit <code>maskS</code> before <code>norm_sz</code> (suppressing small chunks) and a looser 11- or
                  12-bit <code>maskL</code> after <code>norm_sz</code> (cutting promptly before hitting the <code>max_sz</code> wall).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'FastCDC: A Fast and Efficient Content-Defined Chunking Approach for Data Deduplication',
              authors: 'Wen Xia et al.',
              venue: 'USENIX ATC',
              year: 2016,
            },
          ],
        },
        {
          id: 'fastcdc-codewalkthrough',
          title: 'Hand-Worked Trace & FastCDC C Inner Loop',
          subtitle: 'Step through a concrete small-number FastCDC trace, then inspect the exact production C cut-point loop.',
          tag: 'Core Algorithm',
          fragments: 1,
          takeaway:
            'FastCDC skips bytes [0 .. min_sz), tests strict mask_s up to norm_sz, tests relaxed mask_l up to max_sz, and always follows boundary detection with SHA-256 or BLAKE3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">
                  Hand-Worked Trace (Toy Params: min_sz = 4, norm_sz = 8, max_sz = 12, mask_s = 0x07, mask_l = 0x01)
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <div style={{ padding: '0.45rem', borderRadius: '6px', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                    <strong>Bytes 0–3 (Skip):</strong> <span className="mono">i &lt; min_sz (4)</span>. Loop starts at{' '}
                    <span className="mono">i = 4</span>, saving 4 Gear lookups completely (<span className="mono">fp = 0</span>).
                  </div>
                  <div style={{ padding: '0.45rem', borderRadius: '6px', background: 'var(--accent-soft)', border: '1px solid var(--accent)' }}>
                    <strong>Bytes 4–7 (Strict):</strong> Tests <span className="mono">!(fp &amp; 0x07)</span> (low 3 bits = 000, 1-in-8
                    chance). Say low bits are <span className="mono">101, 010, 111, 011</span> → no cut yet.
                  </div>
                  <div style={{ padding: '0.45rem', borderRadius: '6px', background: 'var(--ok-soft)', border: '1px solid var(--ok)' }}>
                    <strong>Byte 8 (Relaxed):</strong> Now <span className="mono">i &ge; norm_sz (8)</span>, switches to{' '}
                    <span className="mono">mask_l = 0x01</span> (low 1 bit = 0, 1-in-2). Suppose <span className="mono">fp</span> ends in{' '}
                    <span className="mono">0</span> → returns cut length <span className="mono">i + 1 = 9</span>!
                  </div>
                </div>
              </div>
              <Fragment index={1}>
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
    size_t i = min_sz;                  // 1. Sub-minimum skip

    for (; i < norm_sz; i++) {          // 2. Strict phase (< norm_sz)
        fp = (fp << 1) + GEAR_LUT[buf[i]];
        if (!(fp & mask_s)) return i + 1;
    }
    for (; i < len; i++) {              // 3. Relaxed phase (>= norm_sz)
        fp = (fp << 1) + GEAR_LUT[buf[i]];
        if (!(fp & mask_l)) return i + 1;
    }
    return len;                         // 4. Hard max_sz cap
}`}
                  steps={[
                    {
                      title: 'Bounds Clamping & Sub-Minimum Skip',
                      lines: [4, 5, 6, 8, 9],
                      tag: 'Lines 4–9',
                      explanation:
                        'If the remaining buffer is at or below min_sz, return it directly. Otherwise clamp len to max_sz, clamp norm_sz to len, initialize fp = 0, and jump straight to i = min_sz so the first min_sz bytes cost zero hashing cycles.',
                    },
                    {
                      title: 'Strict Phase Before Target Normal Size',
                      lines: [11, 12, 13, 14],
                      tag: 'Lines 11–14',
                      explanation:
                        'Shifts fp left by 1 bit and adds a 64-bit random constant from GEAR_LUT[buf[i]]. Checking !(fp & mask_s) with a stricter mask (more 1-bits, e.g., 15 bits) suppresses tiny chunks before norm_sz.',
                    },
                    {
                      title: 'Relaxed Phase & Hard Cap Fallback',
                      lines: [15, 16, 17, 18, 19],
                      tag: 'Lines 15–19',
                      explanation:
                        'Once i reaches norm_sz, the loop switches to looser mask_l (fewer 1-bits, e.g., 11 bits) so chunks cut promptly instead of slamming into the un-resilient max_sz boundary on line 19.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace every line of <code>fastcdc_next_cut</code> above carefully:
              </p>
              <ul>
                <li>
                  <strong>Lines 4–6 (Safety guards):</strong> Never read past <code>len</code> or create a chunk exceeding{' '}
                  <code>max_sz</code>. Clamping <code>norm_sz</code> prevents the first loop from running past the end of a short
                  tail buffer.
                </li>
                <li>
                  <strong>Lines 8–9 (<code>fp = 0; i = min_sz;</code>):</strong> Notice that even though we skipped bytes{' '}
                  <code>[0 .. min_sz)</code>, any edit <em>after</em> <code>min_sz + 64</code> shifts out the early state completely
                  because <code>fp &lt;&lt;= 1</code> discards 1 bit per byte and flushes a 64-bit register in 64 bytes!
                </li>
                <li>
                  <strong>Lines 11–18 (Two-stage normalized cut):</strong> Returning <code>i + 1</code> means byte <code>i</code> is
                  included in the current chunk, and the caller advances <code>buf += cut; len -= cut;</code> for the next chunk.
                </li>
              </ul>
              <Callout kind="invariant" title="Why Never Skip Cryptographic Hashing After FastCDC">
                The 64-bit Gear fingerprint is <strong>only</strong> a boundary detector — it is NOT collision-resistant! Once
                FastCDC outputs a chunk slice <code>[start, end)</code>, the storage engine MUST compute a strong cryptographic hash
                (<strong>SHA-256</strong> or <strong>BLAKE3</strong>) to identify duplicate chunks safely without silent data corruption.
              </Callout>
            </>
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
        'Derive exact DRAM-per-TiB scaling laws for a 100 TiB pool, understand Data Domain DDFS Bloom filters, stream-informed containers, and sparse indexing, and weigh inline vs. post-process tradeoffs.',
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
          title: 'Deriving the Dedup Index RAM Bottleneck (100 TiB Pool ≈ 500–512 GiB DRAM)',
          subtitle: 'Why naive in-memory chunk hash tables exhaust host RAM at petabyte scale — and why spilling to disk destroys IOPS.',
          tag: 'Scaling Law',
          fragments: 1,
          takeaway:
            'A 100 TiB pool at 8 KiB average chunks creates ~1.34 × 10¹⁰ entries; at 40 B per index entry that demands ~500 GiB of DRAM (~5 GiB RAM per TiB), while naive disk spillover collapses ingest to ~1.2 MiB/s.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Variables &amp; Baseline Sizing Parameters</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <span className="mono">C_pool = 100 TiB</span> (logical capacity, <span className="mono">100 × 2⁴⁰ B</span>) ·{' '}
                  <span className="mono">C_chunk = 8 KiB</span> (average CDC chunk, <span className="mono">2¹³ B</span>) ·{' '}
                  <span className="mono">S_entry = 40 B</span> (32 B SHA-256 fingerprint + 8 B physical block pointer &amp; refcount) ·{' '}
                  <span className="mono">N_chunks</span> = total unique chunks · <span className="mono">RAM_naive</span> = full hash table size.
                </div>
              </div>
              <Fragment index={1}>
                <Derivation
                  title="Hand-Calculated Dedup Index RAM Footprint (100 TiB @ 8 KiB Chunks)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Total chunk entries in a 100 TiB logical pool',
                      tex: 'N_{\\text{chunks}} = \\frac{100\\text{ TiB}}{8\\text{ KiB}} = 100 \\times 2^{27} \\approx 1.34 \\times 10^{10}\\text{ chunks}',
                      note: 'Quick decimal mental estimate: 100 TB / 8 KB ≈ 1.25–1.28 × 10¹⁰ chunks. Halving chunk size to 4 KiB doubles N_chunks to 2.68 × 10¹⁰!',
                    },
                    {
                      label: '2. Naive in-RAM Dedup Table (DDT) footprint (40 B/entry)',
                      tex: '\\text{RAM}_{\\text{naive}} = N_{\\text{chunks}} \\times 40\\text{ B} \\approx 1.28 \\times 10^{10} \\times 40\\text{ B} \\approx 512\\text{ GB } (\\text{exact binary: } 500\\text{ GiB})',
                      note: 'Rule of thumb: ~4 to 5 GiB of DRAM per 1 TiB of logical data (4 GiB/TiB at 32 B/entry; 5 GiB/TiB at 40 B/entry; 6–8 GiB/TiB with hash-bucket load factor & ZFS DDT overhead).',
                    },
                    {
                      label: '3. Why spilling a naive index to disk fails completely',
                      tex: '\\text{Ingest}_{\\text{HDD random lookup}} \\approx 150\\text{ IOPS} \\times 8\\text{ KiB} = 1.2\\text{ MiB/s}',
                      note: 'Because SHA-256 hashes are uniformly random, every 8 KiB write triggers 1 uncached random disk read before writing—crippling a multi-GB/s appliance down to 1.2 MiB/s!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Work through the 100 TiB hand calculation step-by-step: divide <code>100 TiB</code> (<code>100 × 2⁴⁰</code> bytes) by{' '}
                <code>8 KiB</code> (<code>2¹³</code> bytes) to get <code>100 × 2²⁷ = 13.42 billion</code> chunks (often estimated in
                interviews as <code>~1.28 × 10¹⁰ × 40 B ≈ 512 GB</code>, or roughly <strong>4–5 GiB RAM per TiB</strong>).
              </p>
              <p>
                This scaling wall is the exact reason early OpenZFS deployments suffered severe OOM crashes or throughput cliffs when
                administrators enabled <code>zfs set dedup=on</code> on 100 TiB pools with only 64 GiB of RAM: once the Deduplication
                Table (DDT) spilled out of RAM, every incoming 8 KiB block required a synchronous random disk read to inspect the DDT!
              </p>
            </>
          ),
        },
        {
          id: 'ddfs-locality-architecture',
          title: 'DDFS Architecture: Bloom Filter + Container Locality + Sparse Indexing',
          subtitle: 'How Data Domain cut RAM usage by >20× and eliminated 99% of disk index lookups on petabyte backup appliances.',
          tag: 'Systems Architecture',
          fragments: 2,
          takeaway:
            'DDFS combines an in-RAM Bloom filter (0% false negatives skip disk for unique chunks), immutable 4 MiB containers (stream-informed locality), and 1/64 sparse hooks to shrink RAM to ~0.22 GiB/TiB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DdfsArchitectureSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. In-RAM Bloom Filter + 2. Stream-Informed Containers
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Summary Vector (Bloom Filter):</strong> A compact bit-array (~10 bits/chunk ≈ <code>0.16 GiB/TiB</code>, ~1%
                        false-positive rate). Because a Bloom filter has <strong>zero false negatives</strong>, any absent fingerprint is
                        guaranteed 100% new—written directly with <strong>0 disk seeks</strong>!
                      </li>
                      <li>
                        <strong>Stream-Informed Segment Layout:</strong> Backup streams arrive in roughly the same chunk sequence as
                        yesterday. DDFS packs incoming chunks sequentially into immutable <strong>4 MiB Containers</strong> (~500 chunks
                        each) alongside a container metadata footer of all 500 fingerprints.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      3. Sparse Indexing + Container Locality Prefetching
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Sparse Hooks in RAM:</strong> Instead of indexing all 134M chunks/TiB in RAM, keep only{' '}
                        <strong>1 in 64</strong> sampled "hook" fingerprints in the RAM index (<code>~0.08 GiB/TiB</code>)—cutting total
                        DRAM from <code>~5 GiB/TiB</code> down to <strong>~0.24 GiB/TiB</strong> (&gt;20× smaller!).
                      </li>
                      <li>
                        <strong>Locality Cache Prefetch:</strong> When a duplicate chunk hits the sparse index (or disk index), DDFS loads
                        that entire 4 MiB container’s metadata block (~500 neighbor hashes) into a hot <strong>RAM Locality Cache</strong>,
                        resolving the next ~499 chunks in RAM with zero disk I/O!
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
                Follow a chunk arriving at DDFS (Zhu et al., FAST 2008) across the 4 boxes in the diagram:
              </p>
              <ol>
                <li>
                  <strong>Stage 1 (SHA-256):</strong> FastCDC cuts an ~8 KiB chunk and computes its 256-bit fingerprint.
                </li>
                <li>
                  <strong>Stage 2 (RAM Bloom Filter):</strong> Check the bit vector. If <em>absent</em>, this chunk has definitely never
                  been seen before—append it straight to the active 4 MiB write container. Zero disk lookups!
                </li>
                <li>
                  <strong>Stage 3 (RAM Locality Cache):</strong> If the Bloom filter says <em>maybe present</em>, check the small LRU
                  cache of recently loaded container metadata headers first. Because backup streams preserve order, ~99% of duplicate
                  chunks hit right here in RAM.
                </li>
                <li>
                  <strong>Stage 4 (Sparse Hook / Disk Index):</strong> On a Locality Cache miss, look up the Sparse Index (or disk
                  index) to locate the chunk’s 4 MiB container and load all ~500 sibling fingerprints in one sequential metadata read.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Avoiding the Disk Bottleneck in the Data Domain Deduplication File System',
              authors: 'Benjamin Zhu, Kai Li & Hugo Patterson',
              venue: 'USENIX FAST',
              year: 2008,
            },
          ],
        },
        {
          id: 'inline-vs-postprocess-and-check',
          title: 'Inline vs. Post-Process Dedup Trade-Offs & Retrieval Check',
          subtitle: 'Balancing write-path tail latency and restore fragmentation against transient landing capacity.',
          tag: 'Trade-Offs & Check',
          fragments: 1,
          takeaway:
            'Inline dedup saves flash writes immediately at the cost of write-path CPU/RAM; post-process dedup maximizes ingest speed but demands 2× landing headroom, and both must mitigate restore read fragmentation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Inline vs. Post-Process Deduplication
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Inline Dedup:</strong> Chunks, hashes, and deduplicates <em>before</em> persisting to media. Cuts NAND
                      write amplification immediately, but adds hash/index CPU and tail-latency risk on the critical write path.
                    </li>
                    <li>
                      <strong>Post-Process (Out-of-Band):</strong> Buffers raw writes sequentially at full device speed, then runs CDC +
                      dedup + reclamation asynchronously. Avoids write tail latency, but needs extra temporary landing capacity and
                      doubles total media I/O (write raw → read → rewrite/free).
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Hidden Penalty: Restore Read Fragmentation
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Sequential Writes Become Scattered Reads:</strong> After 50 daily backups, Backup #50 points to chunks
                      scattered across 50 historical containers—turning a sequential restore into thousands of random seeks!
                    </li>
                    <li>
                      <strong>Mitigation (Container-Aware Rewriting / Capping):</strong> If a stream’s chunks reference too many sparse
                      old containers, intentionally rewrite cold chunks into fresh contiguous containers (trading ~5% dedup ratio for
                      10× faster restores).
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  scenario="A 100 TiB backup appliance uses Data Domain DDFS (8 KiB FastCDC chunks, 4 MiB containers, 10-bit/chunk Bloom filter, 1/64 sparse index)."
                  prompt="Why does the in-RAM Bloom filter dramatically reduce disk index lookups during backup ingest?"
                  options={[
                    {
                      id: 'a',
                      label: 'A Bloom filter has zero false positives, so any positive match skips disk completely.',
                    },
                    {
                      id: 'b',
                      label: 'It replaces SHA-256 hashing with a 10-bit non-cryptographic checksum.',
                    },
                    {
                      id: 'c',
                      label: 'A Bloom filter has zero false negatives: any fingerprint absent from the Bloom filter is guaranteed 100% unique and written directly with zero index disk reads.',
                    },
                    {
                      id: 'd',
                      label: 'It compresses 8 KiB chunks down to 10 bits before writing to containers.',
                    },
                  ]}
                  correctId="c"
                  explanation="A Bloom filter can emit ~1% false positives (which simply fall through to the Locality Cache or sparse index), but it NEVER emits false negatives: if a chunk fingerprint is absent, it is mathematically guaranteed new and avoids a pointless random disk seek."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In production, <strong>inline dedup</strong> dominates all-flash primary arrays (where saving NAND program/erase cycles
                extends SSD lifespan and host CPUs have fast AES/SHA/AVX instructions), while <strong>post-process dedup</strong> is
                often used on bursty edge appliances or HDD landing tiers where peak sequential ingest cannot wait for index lookups.
              </p>
              <p>
                Check your answer above: remember the fundamental asymmetry of a Bloom filter—<strong>0% false negatives</strong>,
                small tunable false positives (~1% at 10 bits/element). Those ~1% false positives merely inspect the Locality Cache or
                sparse index and discover the chunk is actually new.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
