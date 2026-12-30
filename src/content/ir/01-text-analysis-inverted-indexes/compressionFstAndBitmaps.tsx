import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';
import { InvertedIndexFstLab } from './labs/InvertedIndexFstLab';

function ForVsPforSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Frame-of-Reference versus Patched Frame-of-Reference Delta compression on a 128-gap block showing how one outlier bloats FOR while PFOR-DELTA isolates it"
    >
      <rect x="10" y="10" width="820" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        128-Integer Block Compression: Frame-of-Reference (FOR) vs. Patched FOR (PFOR-DELTA)
      </text>
      <text x="26" y="48" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Input gaps: 127 gaps ∈ [1, 7] (fit in 3 bits) + 1 outlier gap[74] = 9,500 (needs 14 bits)
      </text>

      {/* FOR row */}
      <rect x="26" y="64" width="64" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="58" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        FOR
      </text>
      <text x="58" y="102" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        b = 14
      </text>

      <rect x="98" y="64" width="566" height="52" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="381" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        128 × 14 bits = 224 B (+ 4 B header) = 228 Bytes
      </text>
      <text x="381" y="103" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Single outlier forces 11 wasted zero-bits in all 127 normal slots!
      </text>

      <rect x="674" y="64" width="140" height="52" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="744" y="94" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        14.25 bits/int
      </text>

      {/* PFOR-DELTA row */}
      <rect x="26" y="136" width="64" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="58" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        PFOR
      </text>
      <text x="58" y="176" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        b = 3
      </text>

      <rect x="98" y="136" width="234" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="215" y="160" textAnchor="middle" fontSize="10.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        128 × 3 bits = 48 B
      </text>
      <text x="215" y="178" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4 B header + packed 3b lane
      </text>

      <rect x="340" y="136" width="236" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="458" y="160" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1 Exception Patch = 4 B
      </text>
      <text x="458" y="178" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (idx=74, val=9500) at tail
      </text>

      <rect x="674" y="136" width="140" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="744" y="161" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        56 B total
      </text>
      <text x="744" y="178" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        3.50 bits/int (4.1×)
      </text>
    </svg>
  );
}

function LuceneFstSvg() {
  return (
    <svg
      viewBox="0 0 840 244"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Apache Lucene Finite-State Transducer sharing prefix ca and suffix s across bats, cats, and cars to emit disk block offsets into the .tim postings file"
    >
      <defs>
        <marker id="ir-fst-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ir-fst-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="820" height="224" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Apache Lucene Finite-State Transducer (FST) in RAM → BlockTree (.tim) Disk Seek
      </text>
      <text x="26" y="48" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Directed Acyclic Graph (DAG) shares BOTH prefixes (&quot;ca-&quot;) and suffixes (&quot;-s&quot;); arc weights sum to disk offset
      </text>

      {/* Connectors + pill labels clear of nodes */}
      <line x1="94" y1="114" x2="180" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ir-fst-arr)" />
      <rect x="106" y="72" width="52" height="19" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="132" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        b / +0
      </text>

      <line x1="94" y1="128" x2="180" y2="168" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#ir-fst-arr-ok)" />
      <rect x="104" y="160" width="58" height="19" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="133" y="173" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        c / +12
      </text>

      <line x1="232" y1="84" x2="316" y2="84" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ir-fst-arr)" />
      <rect x="248" y="56" width="52" height="19" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="274" y="69" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a / +0
      </text>

      <line x1="232" y1="172" x2="316" y2="172" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#ir-fst-arr-ok)" />
      <rect x="248" y="186" width="52" height="19" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="274" y="199" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        a / +0
      </text>

      <line x1="368" y1="90" x2="452" y2="122" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ir-fst-arr)" />
      <rect x="386" y="72" width="52" height="19" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="412" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        t / +8
      </text>

      <path d="M 368 162 Q 412 126 452 132" fill="none" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#ir-fst-arr-ok)" />
      <rect x="382" y="119" width="52" height="19" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="408" y="132" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        t / +8
      </text>

      <path d="M 366 184 Q 422 212 468 152" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ir-fst-arr)" />
      <rect x="392" y="198" width="58" height="19" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="421" y="211" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        r / +40
      </text>

      <line x1="504" y1="130" x2="582" y2="130" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#ir-fst-arr-ok)" />
      <rect x="516" y="100" width="52" height="19" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="542" y="113" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        s / +0
      </text>

      {/* Nodes */}
      {[
        { id: 'S0', x: 70, y: 120, hi: true },
        { id: 'S1', x: 206, y: 84, hi: false },
        { id: 'S2', x: 206, y: 172, hi: true },
        { id: 'Sts', x: 342, y: 84, hi: false },
        { id: 'S3', x: 342, y: 172, hi: true },
        { id: 'Ss', x: 478, y: 130, hi: true },
        { id: 'F', x: 608, y: 130, hi: true },
      ].map((n) => (
        <g key={n.id}>
          <rect
            x={n.x - 24}
            y={n.y - 18}
            width="48"
            height="36"
            rx="9"
            fill={n.hi ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={n.hi ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={n.hi ? '2' : '1.4'}
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
        </g>
      ))}

      {/* Disk BlockTable (.tim) on Right */}
      <line x1="632" y1="130" x2="664" y2="130" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ir-fst-arr-ok)" />
      <rect x="668" y="64" width="146" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="741" y="86" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Disk .tim Blocks
      </text>
      <text x="680" y="110" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        @8:   &quot;bats&quot; → docptr
      </text>
      <text x="680" y="132" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        @20:  &quot;cats&quot; → docptr
      </text>
      <text x="680" y="154" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        @52:  &quot;cars&quot; → docptr
      </text>
      <text x="741" y="188" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        1 disk seek per prefix block
      </text>
    </svg>
  );
}

function RoaringContainersSvg() {
  const containers = [
    {
      title: 'Array Container',
      rule: '|C| < 4,096',
      rep: 'sorted uint16[|C|]',
      mem: '2 × |C| B (< 8 KB)',
      intersect: 'Gallop / merge sorted',
      tone: 'accent',
    },
    {
      title: 'Bitmap Container',
      rule: '|C| ≥ 4,096',
      rep: 'uint64[1024] bitset',
      mem: 'Fixed 8,192 Bytes',
      intersect: 'CPU bitwise & + popcount',
      tone: 'purple',
    },
    {
      title: 'Run Container (RLE)',
      rule: 'Contiguous runs',
      rep: '(start_u16, lenMinus1)[]',
      mem: '2 + 4 × runs Bytes',
      intersect: 'Interval span overlap',
      tone: 'ok',
    },
  ] as const;

  return (
    <svg
      viewBox="0 0 840 166"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Roaring Bitmap three container types: Array Container under 4,096 cardinality, Bitmap Container at or above 4,096, and Run-Length Encoded Run Container"
    >
      <rect x="10" y="8" width="820" height="150" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      {containers.map((c, idx) => {
        const x = 24 + idx * 268;
        const fill =
          c.tone === 'ok' ? 'var(--ok-soft)' : c.tone === 'purple' ? 'var(--purple-soft)' : 'var(--accent-soft)';
        const stroke =
          c.tone === 'ok' ? 'var(--ok)' : c.tone === 'purple' ? 'var(--purple)' : 'var(--accent)';
        return (
          <g key={c.title}>
            <rect x={x} y="22" width="256" height="122" rx="8" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x={x + 14} y="44" fontSize="11" fontWeight="700" fill={stroke}>
              {c.title}
            </text>
            <text x={x + 242} y="44" textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {c.rule}
            </text>
            <line x1={x + 14} y1="54" x2={x + 242} y2="54" stroke="var(--border)" />
            <text x={x + 14} y="74" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
              Layout: {c.rep}
            </text>
            <text x={x + 14} y="96" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Footprint: {c.mem}
            </text>
            <text x={x + 14} y="118" fontSize="9.8" fontFamily="var(--font-mono)" fill={stroke}>
              AND op: {c.intersect}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ImmutableSegmentSvg() {
  const segs = [
    { x: 26, name: 'Segment _0 (10M docs)', files: '.tip (FST) · .tim · .doc · .pos · .liv (del bitset)', tone: 'accent' as const },
    { x: 288, name: 'Segment _1 (2M docs)', files: 'Write-once immutable; zero in-place B-tree locks', tone: 'purple' as const },
    { x: 550, name: 'RAM Buffer → _2', files: 'Flushes periodically; Tiered Merge compacts in bg', tone: 'ok' as const },
  ];

  return (
    <svg
      viewBox="0 0 840 162"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Immutable write-once index segments queried in parallel with live-docs delete bitmaps and background tiered merging"
    >
      <rect x="10" y="8" width="820" height="146" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Immutable Write-Once Segment Architecture (Lucene / Elasticsearch / Tantivy)
      </text>
      {segs.map((s) => {
        const fill =
          s.tone === 'ok' ? 'var(--ok-soft)' : s.tone === 'purple' ? 'var(--purple-soft)' : 'var(--accent-soft)';
        const stroke =
          s.tone === 'ok' ? 'var(--ok)' : s.tone === 'purple' ? 'var(--purple)' : 'var(--accent)';
        return (
          <g key={s.name}>
            <rect x={s.x} y="44" width="264" height="62" rx="8" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x={s.x + 12} y="67" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {s.name}
            </text>
            <text x={s.x + 12} y="88" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {s.files}
            </text>
          </g>
        );
      })}
      <rect x="26" y="118" width="788" height="24" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="134" textAnchor="middle" fontSize="10" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Query fans out across active segments via OS Memory-Mapped I/O (mmap) and merges top-K hits; deletes flip .liv bits
      </text>
    </svg>
  );
}

export const compressionFstAndBitmapsTopic: Topic = {
  id: 'compression-fst-and-bitmaps',
  number: '2.2',
  title: 'SIMD Integer Compression, Lucene FSTs & Roaring Bitmaps',
  summary:
    'Scale inverted indexes to hundreds of millions of documents: FOR and PFOR-DELTA outlier patching, branchless SIMD-BP128 bit-packing, RAM-resident Apache Lucene FST term dictionaries, Roaring Bitmap filter intersections, and immutable segment architecture.',
  status: 'ready',
  sections: [
    {
      id: 'block-compression-fst-roaring',
      number: '2.2.1',
      title: 'Block Compression (FOR / PFOR-DELTA / SIMD-BP128), FSTs & Roaring',
      depth: 'internals',
      summary:
        'Replace branchy byte-at-a-time VByte decoding with SIMD-BP128 and PFOR-DELTA blocks, shrink term dictionaries into minimal FSTs, and accelerate filters with Roaring Bitmaps and skip lists.',
      prerequisites: ['Section 2.1.2 (Gap-Deltas & VByte)'],
      terms: [
        'Frame-of-Reference (FOR)',
        'PFOR-DELTA',
        'SIMD-BP128',
        'Finite-State Transducer (FST)',
        'Roaring Bitmap',
        'Posting Skip List',
      ],
      slides: [
        {
          id: 'ir-for-and-pfor-delta',
          title: 'Frame-of-Reference (FOR) & Patched FOR (PFOR-DELTA)',
          subtitle:
            'Fixed-width block bit-packing with exception patching prevents one large gap from inflating 128 postings',
          tag: 'Internals · Block Compression',
          fragments: 2,
          takeaway:
            'FOR packs 128 gaps at bit-width b = ⌈log2(max + 1)⌉, while Patched Frame-of-Reference Delta (PFOR-DELTA) isolates rare high-bit outliers into a tail exception list.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ForVsPforSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Frame-of-Reference (FOR) Outlier Cliff</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Grouping 128 gap-deltas into a single block eliminates per-integer continuation bits. Yet plain{' '}
                      <strong>Frame-of-Reference (FOR)</strong> must pick{' '}
                      <MathFormula tex="b = \lceil \log_2(\max(\Delta) + 1) \rceil" /> for the entire block—so one
                      outlier gap of <code>9,500</code> wastes <code>11</code> zero-bits in all 127 small slots!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Patched Frame-of-Reference Delta (PFOR-DELTA)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>PFOR-DELTA</strong> chooses <MathFormula tex="b" /> so ≥ 90% of gaps fit (e.g.,{' '}
                      <code>b = 3</code>), stores low 3 bits for every slot in a fixed Single Instruction, Multiple Data
                      (<code>SIMD</code>) lane, and records overflowing slots in a tiny tail{' '}
                      <strong>exception patch array</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Apache Lucene’s <code>PForUtil</code> (since Lucene 8.4+), each 128-integer block picks the smallest{' '}
                <code>b</code> allowing at most 7 exceptions (<code>~5.5%</code> of 128), storing each exception as an
                <code>(index, upper_bits)</code> pair—or falling back to plain <code>FOR</code> when zero exceptions
                occur. That keeps the main unpack loop 100% branchless and patches exceptions afterward in &lt; 10 cycles!
              </p>
            </>
          ),
          terms: ['Frame-of-Reference (FOR)', 'PFOR-DELTA'],
          references: [
            {
              label: 'Compressing Relations and Indexes (Frame-of-Reference)',
              authors: 'Goldstein, J., Ramakrishnan, R., & Shaft, U.',
              venue: 'IEEE ICDE',
              year: 1998,
            },
            {
              label: 'Super-Scalar RAM-CPU Cache Compression (PFOR-DELTA)',
              authors: 'Zukowski, M., Heman, S., Nes, N., & Boncz, P.',
              venue: 'IEEE ICDE',
              year: 2006,
            },
          ],
        },
        {
          id: 'ir-simd-bp128-bitpacking',
          title: 'SIMD-BP128: Branchless Vectorized Unpacking & Prefix Sums',
          subtitle:
            'Single Instruction, Multiple Data Bit-Packing 128 (SIMD-BP128) via Streaming SIMD Extensions (SSE) & Advanced Vector Extensions 2 (AVX2)',
          tag: 'Internals · Vectorized Decoding',
          fragments: 0,
          takeaway:
            'Interleaving 4 lanes of 32 gaps inside 128-bit registers lets SIMD-BP128 unpack and prefix-sum delta-encoded docIDs at > 2–4 billion ints/sec/core with zero branches.',
          visual: (
            <CodeWalkthrough
              title="4-Lane SIMD-BP128 Unpack + Parallel Prefix-Sum Delta Decoding (SSE2 Intrinsics)"
              filename="simd_bp128_decode.c"
              language="c"
              code={`#include <emmintrin.h> // x86 SSE2 128-bit SIMD (4 x uint32_t lanes)

// Unpack 4 x 32-bit gaps from 4-bit packed 128-bit words, then prefix-sum
void decode_bp128_b4(const __m128i *in, __m128i *out, __m128i prev_doc) {
    const __m128i mask = _mm_set1_epi32(0x0F);  // 4-bit mask per lane
    __m128i word = _mm_loadu_si128(in);         // 1. Load 128 packed bits

    for (int k = 0; k < 8; k++) {               // 8 x 4 = 32 gaps per __m128i
        __m128i gaps = _mm_and_si128(_mm_srli_epi32(word, k * 4), mask);

        // 2. Intra-register Hillis-Steele prefix sum across 4 lanes:
        gaps = _mm_add_epi32(gaps, _mm_slli_si128(gaps, 4));
        gaps = _mm_add_epi32(gaps, _mm_slli_si128(gaps, 8));

        // 3. Add running block offset (lane 3 broadcast of previous vector)
        prev_doc = _mm_add_epi32(gaps, _mm_shuffle_epi32(prev_doc, 0xFF));
        _mm_storeu_si128(&out[k], prev_doc);    // 4. Emit 4 absolute docIDs!
    }
}`}
              steps={[
                {
                  title: '1. 4-Way Interleaved 128-Bit Packing',
                  lines: [5, 6, 9],
                  tag: 'Zero Branches',
                  explanation:
                    'Rather than packing gaps [0,1,2,3] sequentially (which forces scalar bit-shifts), SIMD-BP128 packs lane-0=[g0,g4,g8...], lane-1=[g1,g5...], lane-2=[g2,g6...], lane-3=[g3,g7...]. One shift+mask extracts 4 integers simultaneously!',
                },
                {
                  title: '2. Parallel Prefix-Sum (Scan) in 2 Adds',
                  lines: [12, 13],
                  tag: 'SIMD Delta Decode',
                  explanation:
                    'Shift-left by 4 bytes (1 lane) and add, then shift-left by 8 bytes (2 lanes) and add. Every lane now holds its partial sum within the 4-element vector—zero loop-carried scalar dependencies inside the vector!',
                },
                {
                  title: '3. Broadcast Running Base & Store',
                  lines: [16, 17],
                  tag: 'Memory-Bandwidth Bound',
                  explanation:
                    'Shuffle-broadcast lane 3 (0xFF) of the prior vector and add it to all 4 lanes. On AVX2/AVX-512 (or ARM Neon), throughput exceeds 2–4 billion ints/sec/core—saturating L3/RAM bandwidth instead of stalling on branches.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the subtle prerequisite for 4-lane prefix sums: during encoding, gaps are stored in{' '}
                <em>4-stride order</em> (or encoded using 4-way differential deltas <MathFormula tex="D_i - D_{i-4}" />
                so all 4 lanes accumulate independently without even needing the intra-register shuffle!). Lemire &amp;
                Boytsov (2015) showed <code>SIMD-BP128</code> achieves 5–10× higher decode throughput than{' '}
                <code>VByte</code> while matching or beating its compression ratio.
              </p>
            </>
          ),
          terms: ['SIMD-BP128'],
          references: [
            {
              label: 'Decoding billions of integers per second through vectorization',
              authors: 'Lemire, D., & Boytsov, L.',
              venue: 'Software: Practice and Experience, 45(1), pp. 1–29',
              year: 2015,
            },
          ],
        },
        {
          id: 'ir-lucene-fst-dictionary',
          title: 'Apache Lucene FST (Finite-State Transducer) Term Dictionaries',
          subtitle:
            'Minimal Directed Acyclic Graph (DAG) sharing both prefixes and suffixes in RAM to locate .tim posting blocks in 1 seek',
          tag: 'Internals · Term Dictionary',
          fragments: 2,
          takeaway:
            'An FST compresses 100M+ sorted terms via shared prefixes and suffixes while emitting summed arc weights—locating disk .tim term blocks in O(|term|) RAM steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LuceneFstSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why FSTs Beat Hash Maps &amp; Tries</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A hash table cannot execute prefix/range/fuzzy queries (<code>luc*</code>) and wastes pointer
                      overhead per term. A Trie shares prefixes only. A minimal{' '}
                      <strong>Finite-State Transducer (FST)</strong> is a <code>DAG</code> sharing <em>both</em>{' '}
                      common prefixes and common suffixes while storing integer outputs on transition arcs!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. BlockTree (.tip in RAM + .tim on Disk)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Even an FST over 1B unique Universally Unique Identifiers (UUIDs) would bloat RAM. Lucene’s{' '}
                      <strong>BlockTree</strong> keeps only shared term-block prefixes (every ~25–48 sorted terms) in
                      the RAM <code>.tip</code> FST, pointing directly to a small compressed disk block in{' '}
                      <code>.tim</code>—guaranteeing ≤ 1 disk seek!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                How is a minimal <code>FST</code> constructed in <MathFormula tex="O(\text{total chars})" /> time and
                bounded RAM? Because input terms are already sorted lexicographically during segment flush! As each new
                term arrives, any suffix states belonging exclusively to the previous term are frozen, hashed, and
                deduplicated against previously seen states (Daciuk et al., 2000).
              </p>
              <Callout kind="production" title="Outputs Push Toward the Root">
                During construction, common output prefixes (minimum byte offset shared by outgoing transitions) are
                pushed toward the start state so suffix states become structurally identical and merge—yielding
                5–20× compression over raw string tables.
              </Callout>
            </>
          ),
          terms: ['Finite-State Transducer (FST)'],
          references: [
            {
              label: 'Incremental Construction of Minimal Acyclic Finite-State Automata',
              authors: 'Daciuk, J., Mihov, S., Watson, B. W., & Watson, R. E.',
              venue: 'Computational Linguistics, 26(1), pp. 3–16',
              year: 2000,
            },
            {
              label: 'Lucene in Action (2nd ed.) & Apache Lucene BlockTreeTermsWriter',
              authors: 'McCandless, M., Hatcher, E., & Gospodnetic, O.',
              venue: 'Manning Publications',
              year: 2010,
            },
          ],
        },
        {
          id: 'ir-roaring-bitmaps-skip-lists',
          title: 'Roaring Bitmaps & Posting Skip Lists for Fast Filter Intersections',
          subtitle:
            'Hybrid 16-bit chunk containers (Array, Bitmap, Run-Length Encoded RLE) and O(log N) block skip pointers',
          tag: 'Internals · Fast Intersections',
          fragments: 0,
          takeaway:
            'Roaring Bitmaps split 32-bit docIDs into 65,536-ID chunks—switching from sorted uint16[] Arrays to 8 KB Bitmaps at |C| = 4,096—while Posting Skip Lists leap over unmatched SIMD blocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BitField
                title="Roaring Bitmap 32-Bit docID Address Split (65,536-Element Chunks)"
                wordWidthLabel="32-bit unsigned docID"
                segments={[
                  {
                    id: 'high16',
                    bits: '31:16',
                    name: 'Chunk Key (High 16 Bits)',
                    value: '0x0003',
                    widthWeight: 1,
                    tone: 'accent',
                    description:
                      'Selects the 65,536-document bucket via a sorted uint16[] directory (binary search or galloping merge across chunk keys).',
                    hardwareEffect: 'Empty chunks consume 0 bytes—eliminating sparse bitset waste!',
                  },
                  {
                    id: 'low16',
                    bits: '15:0',
                    name: 'Container Offset (Low 16 Bits)',
                    value: '0x1A04',
                    widthWeight: 1,
                    tone: 'ok',
                    description:
                      'Dispatched to an Array (|C| < 4,096), Bitmap (|C| ≥ 4,096), or Run-Length Encoded (RLE) container inside this chunk.',
                    hardwareEffect: 'Max 8 KB per dense chunk fits effortlessly inside CPU L1 data cache (32–48 KB)!',
                  },
                ]}
              />
              <RoaringContainersSvg />
            </div>
          ),
          notes: (
            <>
              <p>
                Why is <code>|C| = 4,096</code> the exact mathematical crossover? A sorted 16-bit array takes{' '}
                <code>2 × |C|</code> bytes, while a 65,536-bit uncompressed bitset takes{' '}
                <code>65,536 / 8 = 8,192 bytes</code>. Setting <code>2 × |C| = 8,192</code> yields{' '}
                <code>|C| = 4,096</code>!
              </p>
              <Callout kind="invariant" title="Posting Skip Lists vs. Roaring Filter Caches">
                For query-time term intersections (<code>&quot;rare&quot; AND &quot;common&quot;</code>), Lucene stores
                multi-level <strong>skip pointers</strong> (recording each 128-doc block’s <code>maxDocID</code>) so{' '}
                <code>advance(target)</code> leaps across blocks without decompressing skipped <code>SIMD-BP128</code>{' '}
                payloads. Meanwhile, frequently reused filter clauses (<code>status:active</code>,{' '}
                <code>tenant_id:42</code>) are cached as <strong>Roaring Bitmaps</strong> (<code>RoaringDocIdSet</code>)
                for SIMD bitwise intersections!
              </Callout>
            </>
          ),
          terms: ['Roaring Bitmap', 'Posting Skip List'],
          references: [
            {
              label: 'Better bitmap performance with Roaring bitmaps',
              authors: 'Chambi, S., Lemire, D., Kaser, O., & Godin, R.',
              venue: 'Software: Practice and Experience, 46(5), pp. 709–719',
              year: 2016,
            },
          ],
        },
        {
          id: 'ir-check-compression-fst',
          title: 'Diagnostic Check: PFOR-DELTA, Lucene FST & Roaring Crossover',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          fragments: 0,
          takeaway:
            'PFOR-DELTA isolates rare outliers in tail patches, FSTs share prefixes and suffixes with summed outputs, and Roaring switches at 4,096 entries per 65,536-ID chunk.',
          visual: (
            <CheckQuestion
              scenario="An index block of 128 posting gaps has 126 gaps ≤ 15 (4 bits) and two gaps = 20,000 (15 bits). Meanwhile, the term dictionary uses an Apache Lucene FST in RAM."
              prompt="How does PFOR-DELTA prevent those two 20,000-gaps from inflating the whole block, and why does the FST beat a hash map?"
              options={[
                {
                  id: 'a',
                  label: 'FOR cuts bits/slot to 4; FST hashes full strings in RAM',
                  detail: 'Base-relative packing eliminates outlier width inflation.',
                },
                {
                  id: 'b',
                  label: 'FOR splits gaps into bytes; FST requires 1 disk seek/arc',
                  detail: 'Byte-aligned headers prevent single-outlier block bloat.',
                },
                {
                  id: 'c',
                  label: 'PFOR patches outliers at tail; FST shares prefix & suffix',
                  detail: 'Most slots stay narrow while FST paths map terms to offsets.',
                },
                {
                  id: 'd',
                  label: 'PFOR skips delta coding; FST stores uncompressed postings',
                  detail: 'Raw 32-bit arrays let FST nodes embed full posting lists.',
                },
              ]}
              correctId="c"
              explanation="Plain FOR would widen all 128 slots to 15 bits (240 B) because of the two 20,000 outliers. PFOR-DELTA keeps all 128 main slots at 4 bits (64 B) and stores just the 2 exceptions in a tail patch array. Meanwhile, a minimal FST compresses sorted dictionary strings by sharing both prefixes and suffixes while supporting prefix/range lookups that hash maps cannot do."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option A is backwards: plain <code>FOR</code> must accommodate the maximum gap in the block
                (15 bits), whereas <code>PFOR-DELTA</code> adds exception patching specifically to stay at 4 bits!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-segments-lab-and-synthesis',
      number: '2.2.2',
      title: 'Production Segments (MMap & BKD), Interactive Lab & Synthesis',
      depth: 'sota',
      summary:
        'See how modern search engines assemble immutable segments, OS mmap / Foreign Memory APIs, and BKD trees—then test FSTs, PFOR-DELTA, Roaring Bitmaps, and skip-list intersections hands-on.',
      prerequisites: ['Section 2.2.1 (Block Compression, FSTs & Roaring)'],
      terms: ['Immutable Segment', 'BKD Tree', 'Memory-Mapped I/O (mmap)'],
      slides: [
        {
          id: 'ir-sota-segments-mmap-bkd',
          title: 'Production Search Engines (2024–2026): Segments, mmap & BKD',
          subtitle:
            'Write-once segments, Memory-Mapped I/O (mmap) / Foreign Memory Application Programming Interface (API), and Block K-Dimensional (BKD) Trees',
          tag: 'SOTA · Production Engines',
          fragments: 3,
          takeaway:
            'Lucene, Elasticsearch, and Rust Tantivy avoid in-place B-tree locks by writing immutable compressed segments, serving them via OS mmap page cache, and indexing numbers/geo in BKD trees.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ImmutableSegmentSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Immutable Segments &amp; Live Docs</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Writing immutable segments lets Lucene/Tantivy pack <code>SIMD-BP128</code> and <code>FST</code>{' '}
                      files once with zero read-write lock contention. Deletes flip a bit in a tiny{' '}
                      <code>.liv</code> bitmap; background <strong>Tiered Merge</strong> reclaims space and merges small
                      segments.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. OS mmap &amp; Foreign Memory API</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>MMapDirectory</code> maps segment files directly into virtual memory so the{' '}
                      <strong>Operating System (OS)</strong> page cache manages hot postings without Java Virtual
                      Machine (JVM) garbage-collection (GC) pressure—and Java 21+ <code>MemorySegment</code> API drops
                      2 GB <code>ByteBuffer</code> limits.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. BKD Trees &amp; Roaring Caches
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Numeric, timestamp, and geo range queries skip string inverted lists via{' '}
                      <strong>Block K-Dimensional (BKD)</strong> trees (Procopiuc et al., 2003): packed 512-point leaf
                      blocks with min/max bounding boxes—feeding matching <code>docID</code>s into cached{' '}
                      <strong>Roaring Bitmaps</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how every component in Chapter 2 locks together in production:
              </p>
              <ul>
                <li>
                  <strong>Immutable Segments</strong> make <code>FST</code> minimization and <code>PFOR-DELTA</code>{' '}
                  128-doc block packing practical—because data arrives sorted at flush time and never mutates in place!
                </li>
                <li>
                  <strong>Near-Real-Time (NRT) Refresh</strong> writes small in-memory segments every ~1 second so new
                  documents become searchable immediately while large segments merge asynchronously.
                </li>
                <li>
                  <strong>Chapters 3–5 &amp; 8 Preview:</strong> Once these compressed posting lists and skip tables
                  return candidate <code>docID</code>s + <code>tf</code>, Chapter 3 ranks them via <strong>Okapi BM25</strong>{' '}
                  and <strong>Block-Max WAND</strong>, Chapter 4 derives Dirichlet-smoothed Language Models &amp;{' '}
                  <code>RM3</code> feedback, Chapter 5 builds &amp; merges segments at scale with{' '}
                  <code>SPIMI</code> / <code>TieredMergePolicy</code> and <strong>Scatter–Gather</strong> shards, and
                  Chapter 8 fuses them with dense vector Hierarchical Navigable Small World (<code>HNSW</code>) proximity
                  graph search!
                </li>
              </ul>
            </>
          ),
          terms: ['Immutable Segment', 'BKD Tree', 'Memory-Mapped I/O (mmap)'],
          references: [
            {
              label: 'Bkd-Tree: A Dynamic Scalable kd-Tree',
              authors: 'Procopiuc, O., Agarwal, P. K., Arge, L., & Vitter, J. S.',
              venue: 'SSTD (LNCS 2750), pp. 46–65',
              year: 2003,
            },
          ],
        },
        {
          id: 'ir-lab-fst-posting-compression',
          title: 'Interactive Lab: Lucene FST, PFOR-DELTA, Roaring & Skip-List Leap',
          subtitle: 'Predict → Observe → Explain (POE) across all four core inverted-index internals',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Predict first, then step through FST arc accumulation, PFOR-DELTA outlier isolation, Roaring 4,096 container switching, and skip-list advance() block leaps.',
          visual: <InvertedIndexFstLab />,
          notes: (
            <>
              <p>
                Work through all four presets starting at Step 0 (<code>1. Inspect &amp; Predict</code>):
              </p>
              <ol>
                <li>
                  <strong>Lucene FST Lookup:</strong> Trace how prefix sharing (<code>&quot;ca-&quot;</code>) and suffix
                  sharing (<code>&quot;-s&quot;</code>) accumulate exact <code>.tim</code> byte offsets.
                </li>
                <li>
                  <strong>FOR vs. PFOR-DELTA:</strong> Observe how isolating one 14-bit outlier into a 4 B tail patch
                  shrinks a 128-gap block from 228 B to 56 B.
                </li>
                <li>
                  <strong>Roaring Containers:</strong> Verify the <code>|C| = 4,096</code> memory crossover across sparse,
                  dense, and contiguous chunks.
                </li>
                <li>
                  <strong>Skip-List advance():</strong> Watch rare-term driving leap over 5 of 8 compressed{' '}
                  <code>SIMD-BP128</code> blocks without unpacking them.
                </li>
              </ol>
            </>
          ),
          terms: ['Finite-State Transducer (FST)', 'PFOR-DELTA', 'Roaring Bitmap', 'Posting Skip List'],
        },
        {
          id: 'ir-check-sota-architecture',
          title: 'Diagnostic Check: Immutable Segments, Skip Lists & Filter Caches',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          fragments: 0,
          takeaway:
            'Immutable segments handle deletes via .liv bitmaps, while skip metadata lets rare terms leap past compressed SIMD blocks without unpacking.',
          visual: (
            <CheckQuestion
              scenario='A production Lucene/Tantivy shard serves 50M documents across 18 immutable segments via OS mmap. A query joins rare term "roaring" (df = 90) AND dense term "search" (df = 12M) while 2% of documents were recently deleted.'
              prompt="How does the engine process deletions without rewriting compressed posting blocks, and how does it avoid decoding all 12M postings of 'search'?"
              options={[
                {
                  id: 'a',
                  label: 'Mutate B-tree postings in place; unpack all blocks linearly',
                  detail: 'In-place page splits keep segment files mutable on every write.',
                },
                {
                  id: 'b',
                  label: 'Rebuild the full index on delete; store dense chunks as arrays',
                  detail: 'Sorted uint16 arrays stay faster than 8 KB bitmaps at all densities.',
                },
                {
                  id: 'c',
                  label: 'Keep stopwords out of .doc; hash high-16 Roaring chunks linearly',
                  detail: 'Closed-class words break merge sorting across immutable segments.',
                },
                {
                  id: 'd',
                  label: 'Flip live-docs bitmap on delete; advance() skips whole blocks',
                  detail: 'Immutable segments merge asynchronously; skip metadata leaps blocks.',
                },
              ]}
              correctId="d"
              explanation='Deleting a document simply clears its bit in the segment’s compact .liv (live-docs) bitmap without touching compressed .doc/.pos files; physical space is reclaimed later during background Tiered Merge. At query time, rare term "roaring" drives advance(target) using block maxDocID skip metadata, decompressing at most 90 SIMD-BP128 blocks instead of all 12M postings.'
            />
          ),
          notes: (
            <>
              <p>
                Every piece of Chapter 2 prepares you for Chapter 3: next, we move from <em>boolean matching</em> and{' '}
                <em>storage/compression</em> to <strong>scoring and top-K pruning</strong> (TF-IDF pitfalls, Okapi{' '}
                <code>BM25</code>, and <strong>Block-Max WAND</strong>)!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
