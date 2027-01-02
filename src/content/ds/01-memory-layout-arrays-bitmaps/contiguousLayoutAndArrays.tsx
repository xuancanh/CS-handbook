import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
} from '@/primitives';

function CacheLatencyLadderSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Diagram showing a CPU fetching one 64-byte cache line holding 16 int32_t values from DRAM alongside the L1D, L2, L3, and DRAM latency ladder"
    >
      {/* Left: Concrete 64-byte fetch example */}
      <rect x="12" y="10" width="440" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="28" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        Worked Example: Reading arr[0] Fetches 64 Bytes
      </text>
      <text x="28" y="50" fontSize="10" fill="var(--text-muted)">
        Your code asks for 1 int32_t (4 B). Hardware always loads the full 64 B aligned block:
      </text>

      {/* Requested slot highlight */}
      <rect x="28" y="68" width="408" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="42" y="85" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        One 64-Byte Cache Line (Address 0x1000..0x103F) = 16 × 4 B ints
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <g key={`primer-cell-${i}`}>
          <rect
            x={42 + i * 47.5}
            y="95"
            width="43"
            height="25"
            rx="4"
            fill={i === 0 ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
            stroke={i === 0 ? 'var(--accent)' : 'var(--ok-border)'}
            strokeWidth={i === 0 ? '1.8' : '1.1'}
          />
          <text
            x={63.5 + i * 47.5}
            y="111"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={i === 0 ? 'var(--accent)' : 'var(--text)'}
          >
            {i === 0 ? 'a[0]*' : i < 7 ? `a[${i}]` : '..a[15]'}
          </text>
        </g>
      ))}

      <rect x="28" y="142" width="144" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="100" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        *a[0]: ~70 ns DRAM miss
      </text>

      <rect x="184" y="142" width="252" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="310" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        a[1]..a[15]: already in L1D (~1 ns!)
      </text>

      <text x="232" y="191" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Line-aligned start address: <tspan fontFamily="var(--font-mono)" fontWeight="700">addr &amp; ~63</tspan> (drops low 6 offset bits)
      </text>
      <text x="232" y="206" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        16 × 4 B = 64 B · On Apple M-series L1/L2 lines are 128 B (32 ints)
      </text>

      {/* Right: Memory Latency Ladder */}
      <rect x="468" y="10" width="360" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="484" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        Typical CPU Memory Latency Ladder
      </text>
      <text x="484" y="50" fontSize="9.8" fill="var(--text-muted)">
        Faster tiers are tiny and close to the execution core:
      </text>

      {[
        { label: 'L1D Cache', size: '32–48 KiB', latency: '~1 ns (~4 cyc)', w: 96, fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)', y: 66 },
        { label: 'L2 Cache', size: '512K–1M', latency: '~4 ns (~12 cyc)', w: 148, fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal)', y: 100 },
        { label: 'L3 / LLC', size: '16–64 MiB', latency: '~12–20 ns', w: 214, fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)', y: 134 },
        { label: 'DRAM (RAM)', size: '16–512 GiB', latency: '~60–100 ns', w: 326, fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)', y: 168 },
      ].map((tier) => (
        <g key={tier.label}>
          <rect
            x="484"
            y={tier.y}
            width={tier.w}
            height="27"
            rx="5"
            fill={tier.fill}
            stroke={tier.stroke}
            strokeWidth="1.3"
          />
          <text
            x="494"
            y={tier.y + 17}
            fontSize="9.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={tier.text}
          >
            {tier.label}
          </text>
          <text
            x="812"
            y={tier.y + 12}
            textAnchor="end"
            fontSize="9.4"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={tier.text}
          >
            {tier.latency}
          </text>
          <text
            x="812"
            y={tier.y + 23}
            textAnchor="end"
            fontSize="8.6"
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            {tier.size}
          </text>
        </g>
      ))}
    </svg>
  );
}

function PointerVsContiguousSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of pointer-chasing linked list nodes scattered across DRAM fetching separate 64-byte cache lines versus a contiguous array packed into sequential 64-byte cache lines"
    >
      <defs>
        <marker id="ds-ptr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ds-seq-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Pointer Chasing */}
      <rect x="12" y="10" width="400" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="33" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. Pointer Chasing (Node* next) — Serial Stalls
      </text>
      <text x="28" y="49" fontSize="9.8" fill="var(--text-muted)">
        Dependent loads defeat prefetch &amp; Out-of-Order (OoO) execution
      </text>

      {/* Scattered 64 B lines with comfortable padding */}
      <rect x="28" y="64" width="166" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="111" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CL 0x4A00 (64 B)
      </text>
      <text x="111" y="100" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        val:4B · next:8B · 52B gap
      </text>

      <rect x="230" y="64" width="166" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="313" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CL 0x9F80 (64 B)
      </text>
      <text x="313" y="100" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        val:4B · next:8B · 52B gap
      </text>

      <path d="M 194 88 L 224 88" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ds-ptr-arr)" />
      <path d="M 313 112 L 313 137 L 200 137" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ds-ptr-arr)" />

      <rect x="28" y="119" width="166" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="111" y="141" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CL 0x1C40 (~70 ns DRAM)
      </text>

      <rect x="28" y="168" width="368" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="212" y="185" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="var(--danger)">
        1 L1D miss per node (~60–100 ns) · 4 B / 64 B = 6.25% val density
      </text>
      <text x="212" y="201" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        CPU cannot issue the next load until the previous next pointer returns
      </text>

      {/* Right: Contiguous Array */}
      <rect x="428" y="10" width="400" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="444" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Contiguous Array (int32_t[]) — Prefetched
      </text>
      <text x="444" y="49" fontSize="9.8" fill="var(--text-muted)">
        16 × 4-byte elements packed into ONE 64-byte cache line
      </text>

      {/* Single 64 B line with 8 cells representing 16x4B */}
      <rect x="444" y="64" width="368" height="50" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="458" y="82" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        64 B Cache Line 0 (Offsets +0..+63)
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
        <g key={`arr-${idx}`}>
          <rect
            x={456 + idx * 43}
            y="89"
            width="39"
            height="19"
            rx="3"
            fill="var(--bg-elevated)"
            stroke="var(--ok-border)"
          />
          <text
            x={475.5 + idx * 43}
            y="102"
            textAnchor="middle"
            fontSize="8.6"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {idx < 7 ? `v[${idx}]` : '..v[15]'}
          </text>
        </g>
      ))}

      <line x1="628" y1="114" x2="628" y2="132" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ds-seq-arr)" />
      <rect x="444" y="135" width="368" height="23" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="628" y="150" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Hardware Stride Prefetcher fetches CL 1, CL 2 ahead of loop
      </text>

      <rect x="444" y="168" width="368" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="628" y="185" textAnchor="middle" fontSize="9.9" fontWeight="700" fill="var(--ok)">
        15 of 16 reads hit L1D (~1 ns) · 100% cache-line efficiency
      </text>
      <text x="628" y="201" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Sequential addresses let the CPU overlap loads &amp; hide DRAM latency
      </text>
    </svg>
  );
}

export function CacheLineAosSoaSvg() {
  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Array of Structures (AoS), Structure of Arrays (SoA), and Array of Structures of Arrays (AoSoA) inside 64-byte CPU cache lines when scanning field x"
    >
      {/* Row 1: AoS */}
      <rect x="12" y="8" width="816" height="78" rx="9" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="27" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        1. AoS: struct Particle &#123; float x, y, z, vx, vy, vz, m; uint32_t fl; &#125; (32 B each)
      </text>
      <text x="814" y="27" textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Read x: 8 / 64 B = 12.5% useful
      </text>
      {[0, 1].map((p) => {
        const px = 26 + p * 396;
        const fields = ['x', 'y', 'z', 'vx', 'vy', 'vz', 'm', 'fl'];
        return (
          <g key={`aos-p-${p}`}>
            {fields.map((f, fi) => (
              <g key={`aos-${p}-${f}`}>
                <rect
                  x={px + fi * 48.5}
                  y="38"
                  width="46"
                  height="35"
                  rx="4"
                  fill={fi === 0 ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                  stroke={fi === 0 ? 'var(--ok)' : 'var(--danger-border)'}
                  strokeWidth={fi === 0 ? '1.5' : '1'}
                />
                <text
                  x={px + fi * 48.5 + 23}
                  y="53"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={fi === 0 ? 'var(--ok)' : 'var(--text-secondary)'}
                >
                  {f}{p}
                </text>
                <text
                  x={px + fi * 48.5 + 23}
                  y="66"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  4B
                </text>
              </g>
            ))}
          </g>
        );
      })}

      {/* Row 2: SoA */}
      <rect x="12" y="94" width="816" height="78" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="26" y="113" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. SoA: float x[N], y[N], z[N], ... (One contiguous array per field)
      </text>
      <text x="814" y="113" textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Read x: 64 / 64 B = 100% (SIMD-ready)
      </text>
      {Array.from({ length: 16 }, (_, i) => (
        <g key={`soa-x-${i}`}>
          <rect
            x={26 + i * 49.2}
            y="124"
            width="46.5"
            height="35"
            rx="4"
            fill="var(--ok-soft)"
            stroke="var(--ok)"
            strokeWidth="1.3"
          />
          <text
            x={26 + i * 49.2 + 23.2}
            y="139"
            textAnchor="middle"
            fontSize="9.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--ok)"
          >
            x{i}
          </text>
          <text
            x={26 + i * 49.2 + 23.2}
            y="152"
            textAnchor="middle"
            fontSize="8.3"
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            4B
          </text>
        </g>
      ))}

      {/* Row 3: AoSoA */}
      <rect x="12" y="180" width="816" height="76" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="199" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        3. AoSoA (Tile W = 8): struct Tile8 &#123; float x[8]; float y[8]; ... &#125;
      </text>
      <text x="814" y="199" textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Read (x, y): 64 / 64 B = 100% · 1 TLB stream
      </text>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={`aosoa-x-${i}`}>
          <rect
            x={26 + i * 49.2}
            y="210"
            width="46.5"
            height="33"
            rx="4"
            fill="var(--ok-soft)"
            stroke="var(--ok)"
            strokeWidth="1.2"
          />
          <text
            x={26 + i * 49.2 + 23.2}
            y="231"
            textAnchor="middle"
            fontSize="9.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--ok)"
          >
            x{i}
          </text>
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <g key={`aosoa-y-${i}`}>
          <rect
            x={26 + (i + 8) * 49.2}
            y="210"
            width="46.5"
            height="33"
            rx="4"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.2"
          />
          <text
            x={26 + (i + 8) * 49.2 + 23.2}
            y="231"
            textAnchor="middle"
            fontSize="9.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--accent)"
          >
            y{i}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const contiguousLayoutAndArraysTopic: Topic = {
  id: 'contiguous-layout-and-arrays',
  number: '2.1',
  title: 'Contiguous Memory, Cache Lines & Dynamic Arrays',
  summary:
    'Start from CPU 64-byte cache-line physics: spatial/temporal locality, AoS vs. SoA vs. AoSoA SIMD layouts, SBO/SSO inline storage, and dynamic-array growth amortization (2× vs. golden ratio φ).',
  status: 'ready',
  sections: [
    {
      id: 'cache-lines-locality-aos-soa',
      number: '2.1.1',
      title: '64-Byte Cache Lines, Spatial Locality & AoS / SoA / AoSoA',
      depth: 'concept',
      summary:
        'Why CPU caches fetch 64-byte lines rather than single words, why pointer chasing stalls Out-of-Order pipelines, and how SoA and AoSoA pack hot fields for hardware prefetchers and SIMD.',
      prerequisites: [
        'Quick recap of Chapter 1 (ds-07-linear-basics): arrays place elements back-to-back in memory; linked lists scatter heap nodes connected by pointers.',
      ],
      terms: [
        'Cache Line (64 B)',
        'Spatial Locality',
        'Temporal Locality',
        'AoS / SoA / AoSoA',
      ],
      slides: [
        {
          id: 'cache-line-primer-intuition',
          title: 'What Is a 64-Byte Cache Line? A Plain-English Primer',
          subtitle:
            'Why CPUs never fetch a single byte from Dynamic Random-Access Memory (DRAM)—and the L1D-to-DRAM latency ladder',
          tag: 'Concept · Opening Primer',
          fragments: 2,
          takeaway:
            'Reading 1 int32_t (4 B) from DRAM actually pulls its entire 64-byte cache line (16 consecutive ints), making the next 15 reads roughly 70× faster.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', background: 'var(--bg-subtle)', borderColor: 'var(--border-strong)' }}
              >
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>From Chapter 1 in one sentence:</strong> an array puts values side-by-side
                  in one contiguous block, while a linked list stores each node wherever the heap
                  allocator finds room. This chapter explains why that physical difference creates
                  10×–40× speed gaps on real silicon.
                </p>
              </div>
              <CacheLatencyLadderSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Spatial Locality (Neighbors Come Free)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If your program reads address <code>A</code>, it is likely to read{' '}
                      <code>A + 4</code> next. Because the CPU fetches the whole <strong>64-byte
                      cache line</strong> (<code>[A &amp; ~63, (A &amp; ~63) + 63]</code>), elements{' '}
                      <code>a[1]..a[15]</code> ride along into fast <strong>L1D cache</strong> (~1 ns)
                      for free.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Temporal Locality (Recently Used Stays Hot)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If your program reads the <em>same</em> line again soon (like a loop counter,
                      table header, or hot struct field), the hardware keeps that line inside small
                      L1D/L2 caches instead of making another ~70 ns trip out to <strong>DRAM</strong>{' '}
                      (main system memory).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of main memory (<strong>DRAM</strong>) like a warehouse across town, and the
                CPU’s <strong>Level-1 Data Cache (L1D)</strong> like the workbench right in front
                of you. Whenever your code asks for even one 4-byte integer such as{' '}
                <code>arr[0]</code>, the memory controller never ships a lone 4-byte envelope back
                from DRAM. It always ships a fixed-size 64-byte box called a{' '}
                <strong>cache line</strong>, aligned to a multiple of 64 bytes.
              </p>
              <p>
                Look at the worked example on the left. Because each <code>int32_t</code> is 4
                bytes wide, that single 64-byte fetch carries <code>arr[0]</code> together with{' '}
                <code>arr[1]</code> through <code>arr[15]</code>—sixteen consecutive integers. You
                pay the ~70 ns DRAM waiting cost only once for <code>arr[0]</code>; the next
                fifteen reads hit L1D in roughly 1 ns each.
              </p>
              <p>
                Keep the ladder on the right in your head for the rest of Book #08. Every data
                structure optimization you will meet—contiguous arrays, cache-friendly layouts,
                aligned ring buffers, and L1D-sized bitmap containers—boils down to packing more
                useful work into each 64-byte box (<strong>spatial locality</strong>) and reusing
                the boxes already sitting on your workbench (<strong>temporal locality</strong>).
              </p>
            </>
          ),
          references: [
            {
              label: 'What Every Programmer Should Know About Memory',
              authors: 'Ulrich Drepper',
              venue: 'Red Hat, Inc.',
              year: 2007,
              note: 'Sections 2–3: CPU caches, 64 B cache lines, and hardware memory latencies.',
            },
          ],
        },
        {
          id: 'pointer-chasing-vs-64b-cache-lines',
          title: 'Pointer Chasing vs. Contiguous Arrays on 64 B Cache Lines',
          subtitle:
            'Why linked lists stall Out-of-Order (OoO) CPUs while sequential arrays trigger hardware stride prefetchers',
          tag: 'Concept · Memory Hierarchy',
          fragments: 2,
          takeaway:
            'Pointer chasing turns every node visit into a dependent ~70 ns DRAM wait, whereas contiguous arrays stream 16 ints per 64 B line with automatic prefetching.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <PointerVsContiguousSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      What Out-of-Order (OoO) Execution Cannot Hide
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Modern CPUs execute independent instructions ahead of time (<strong>OoO</strong>)
                      to overlap work. In a linked list, <code>node = node-&gt;next</code> forms a
                      strict chain: the next address literally does not exist until DRAM returns
                      the current 64 B line, stalling the CPU empty-handed.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How the Hardware Stride Prefetcher Helps Arrays
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When a loop steps through <code>CL 0, CL 1, CL 2</code> at a steady stride,
                      the CPU’s <strong>stride prefetcher</strong> notices the pattern and fetches{' '}
                      <code>CL 3, CL 4</code> from DRAM in the background—so data is already warm
                      in L1D before your loop index arrives.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                On paper, walking a linked list of <em>N</em> nodes and walking an array of{' '}
                <em>N</em> integers are both <code>O(N)</code>. In physical hardware, they behave
                completely differently. Compare panel A and panel B above: a linked-list node
                holding a 4-byte <code>val</code>, 4 bytes of struct alignment padding, and an
                8-byte <code>next</code> pointer sits inside its own random 64-byte line on the
                heap. To read just the 4-byte value, DRAM transfers 64 bytes—only 6.25% of the wire
                traffic is the number you wanted.
              </p>
              <p>
                Worse still, the CPU cannot cheat by fetching ten nodes at once. Modern cores use{' '}
                <strong>Out-of-Order (OoO) execution</strong> to issue dozens of independent memory
                reads in parallel, hiding DRAM latency. A linked list breaks that trick because
                each address is trapped inside the previous node.
              </p>
              <p>
                In the contiguous array on the right, every element’s address is pure arithmetic
                (<code>base + i * 4</code>). Sixteen elements fill a single 64-byte cache line, and
                the hardware stride prefetcher pulls future lines ahead of the loop index before
                the core ever stalls.
              </p>
              <Callout kind="invariant" title="Asymptotic Equality Is Hardware Fiction">
                Two <code>O(N)</code> traversals can differ by 15×–40× in wall-clock throughput
                solely because one streams 100%-dense 64-byte lines while the other stalls on
                dependent pointer loads.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Intel 64 and IA-32 Architectures Optimization Reference Manual',
              authors: 'Intel Corporation',
              year: 2024,
              note: 'Cache hierarchy, spatial stride prefetchers, and memory-level parallelism.',
            },
          ],
        },
        {
          id: 'aos-vs-soa-vs-aosoa',
          title: 'AoS vs. SoA vs. AoSoA: Aligning Structs to 64 B Cache Lines',
          subtitle:
            'Array of Structures (AoS), Structure of Arrays (SoA), and tiled Array of Structures of Arrays (AoSoA) for SIMD',
          tag: 'Concept · Data-Oriented Layout',
          fragments: 2,
          takeaway:
            'SoA achieves 100% cache-line efficiency and direct SIMD loads for single-field scans, while AoSoA bounds multi-field TLB streams by tiling fields into SIMD-width blocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CacheLineAosSoaSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      SoA Wins Single-Field &amp; SIMD Vector Loops
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>SIMD</strong> (Single Instruction, Multiple Data) runs one math op on
                      4 or 8 numbers at once (AVX2 256-bit or ARM NEON 128-bit). Because SoA packs
                      16 <code>float x</code> values side-by-side in one 64 B line, one vector load
                      grabs 8 contiguous <code>x</code>s without expensive <em>gather</em> (scattered
                      index) instructions.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      AoSoA Prevents TLB &amp; Stream Explosion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      The <strong>TLB</strong> (Translation Lookaside Buffer) is a tiny cache
                      translating virtual addresses to 4 KiB physical pages. If a hot loop reads 16
                      fields per item, pure SoA touches 16 separate arrays and pages at once—thrashing
                      the TLB. <strong>AoSoA</strong> groups <code>W = 8</code> items per tile so
                      all fields of a tile stay neighbors.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Once you know a cache line is 64 bytes, the next design question is how to arrange
                structs that contain multiple fields. Suppose a physics engine stores particles
                with eight 4-byte fields (<code>x, y, z, vx, vy, vz, mass, flags</code> = 32 bytes
                per particle). In the natural object-oriented layout—<strong>AoS</strong>—only two
                particles fit inside one 64-byte line. A loop that only needs <code>x</code> drags
                seven unused fields into L1D for every single particle, wasting 87.5% of cache
                bandwidth.
              </p>
              <p>
                Flipping the layout to <strong>SoA</strong> puts every <code>x</code> into its own
                contiguous array, every <code>y</code> into another, and so on. Now a single
                64-byte cache line delivers sixteen <code>x</code> values with zero wasted bytes,
                ready to drop straight into an AVX2 or NEON <strong>SIMD</strong> register.
              </p>
              <p>
                <strong>AoSoA</strong> is the sweet-spot hybrid when a loop touches several fields
                together (say <code>x</code> and <code>y</code>, or all eight fields of a particle).
                By storing tiny fixed-width tiles of 8 elements (<code>x[8], y[8], ...</code>), you
                keep unit-stride SIMD loads while keeping the whole working tile on one memory
                page—avoiding <strong>TLB</strong> pressure and exhausting hardware prefetch
                streams.
              </p>
              <Callout kind="production" title="Columnar Databases Are SoA at Disk &amp; RAM Scale">
                Modern analytical engines (Parquet, Arrow, ClickHouse, Velox) store tables in SoA
                column vectors so filtering on <code>WHERE price &gt; 100</code> never fetches{' '}
                <code>description</code> or <code>timestamp</code> bytes into L1D/L2 cache.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'ispc: A SPMD Compiler for High-Performance CPU Programming',
              authors: 'Matt Pharr & William R. Mark',
              venue: 'Innovative Parallel Computing (InPar)',
              year: 2012,
              note: 'Formalizes SoA and AoSoA tiled SIMD data layouts for x86/ARM CPUs.',
            },
            {
              label: 'Optimizing Software in C++',
              authors: 'Agner Fog',
              year: 2023,
              note: 'Cache-line alignment, struct field ordering, and vectorization costs.',
            },
          ],
        },
        {
          id: 'check-aos-soa-cache-lines',
          title: 'Diagnostic Check: Cache-Line Efficiency Across AoS, SoA & AoSoA',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          fragments: 0,
          takeaway:
            'Reading one 4-byte field across 1,024 32-byte AoS records fills 512 cache lines (12.5% useful), whereas SoA fills 64 lines (100% useful) and AoSoA bounds multi-field TLB streams.',
          visual: (
            <CheckQuestion
              scenario="A 64-byte L1D cache line holds 16 4-byte floats. A struct Record { float key; float payload[7]; } is 32 bytes. A tight loop sums key across 1,024 aligned Records."
              prompt="How many 64-byte cache lines does the CPU transfer in AoS vs. SoA—and why does AoSoA tile arrays into fixed SIMD-width chunks?"
              options={[
                {
                  id: 'a',
                  label: 'AoS transfers 1,024 lines; SoA transfers 512; AoSoA removes alignment',
                  detail: 'Each 32-byte record forces its own dedicated 64-byte cache line fetch.',
                },
                {
                  id: 'b',
                  label: 'AoS transfers 512 lines; SoA transfers 64; AoSoA bounds TLB streams',
                  detail: 'AoS packs 2 records per line; SoA packs 16 keys; AoSoA keeps tiles co-located.',
                },
                {
                  id: 'c',
                  label: 'AoS transfers 256 lines; SoA transfers 128; AoSoA skips L1D caching',
                  detail: 'Hardware prefetchers merge adjacent 32-byte structs before L1D fills.',
                },
                {
                  id: 'd',
                  label: 'AoS transfers 64 lines; SoA transfers 512; AoSoA doubles struct size',
                  detail: 'SoA spreads keys across 512 cache lines to avoid false sharing.',
                },
              ]}
              correctId="b"
              explanation="1,024 × 32 B = 32,768 B = 512 cache lines (2 Records share each 64 B line, so scanning key touches all 512 lines at 12.5% efficiency). In SoA, 1,024 × 4 B keys = 4,096 B = 64 cache lines (8× fewer transfers, 100% efficiency). AoSoA packs fixed SIMD-width tiles so multi-field access stays within 1–2 pages, bounding TLB misses and prefetch streams."
            />
          ),
          notes: (
            <>
              <p>
                Do the division step by step: 32-byte AoS records pack two per 64-byte line, so
                1,024 records span <code>32,768 / 64 = 512</code> lines—and every line holds two
                keys, so none can be skipped.
              </p>
              <p>
                SoA packs all 1,024 4-byte keys into <code>4,096 B</code>—just <code>64</code>{' '}
                lines, an 8× reduction—while AoSoA keeps multi-field tiles on one page to prevent
                TLB churn.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sbo-sso-and-amortized-growth',
      number: '2.1.2',
      title: 'Small Buffer Optimization (SBO/SSO) & Growth Amortization',
      depth: 'mechanism',
      summary:
        'Eliminate small heap allocations via unioned inline buffers (SBO/SSO), prove O(1) amortized vector growth via the potential method, and derive the golden-ratio memory reuse bound.',
      prerequisites: ['Section 2.1.1 (64-Byte Cache Lines & Contiguous Layouts)'],
      terms: [
        'Small Buffer Optimization (SBO)',
        'Short String Optimization (SSO)',
        'Potential Method',
        'Golden Ratio Growth (φ)',
      ],
      slides: [
        {
          id: 'sbo-and-sso-inline-layouts',
          title: 'Small Buffer & Short String Optimization (SBO / SSO)',
          subtitle:
            'Repurposing a 24-byte heap header (ptr, size, cap) into an inline stack/struct buffer for small payloads',
          tag: 'Mechanism · Inline Storage',
          fragments: 2,
          takeaway:
            'SBO/SSO embeds small payloads directly inside the 24–32 byte handle using a 1-bit mode discriminant, turning heap pointer-chases into single-cache-line inline reads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Core trick — a tagged union:</strong> a normal heap string handle holds{' '}
                  <code>&#123;ptr, size, cap&#125;</code> (24 bytes). A <strong>union</strong> lets
                  those exact same 24 bytes hold <em>either</em> those heap fields <em>or</em> raw
                  characters directly inline, using a 1-bit <strong>discriminated tag</strong> to
                  tell them apart. <strong>SBO</strong> applies this to any small vector;{' '}
                  <strong>SSO</strong> is its string special case. Example: <code>&quot;user_id&quot;</code>{' '}
                  (7 chars + NUL = 8 B) fits right inside the 24 B handle with 0 heap allocations,
                  while a 40-byte URL switches to long (heap) mode.
                </p>
              </div>
              <BitField
                title="LLVM libc++ 24-Byte std::string (Short String Optimization — Little-Endian 64-bit)"
                wordWidthLabel="192-bit (24 B) handle · Short Mode vs. Long Mode"
                segments={[
                  {
                    id: 'tag-bit',
                    bits: '0',
                    name: 'is_long',
                    value: '0 (short) / 1 (long)',
                    widthWeight: 1,
                    tone: 'accent',
                    description:
                      '1-bit discriminant stored in the least-significant bit (LSB) of byte 0 (short mode) or LSB of capacity (long mode, always even). Zero extra tag byte is needed.',
                    hardwareEffect: 'A single test al, 1 instruction selects inline buffer vs. heap pointer.',
                  },
                  {
                    id: 'short-len',
                    bits: '7:1',
                    name: 'size (7 bits)',
                    value: 'len << 1 (0..22)',
                    widthWeight: 2,
                    tone: 'teal',
                    description:
                      '7 bits store inline lengths 0..22 cleanly because shifting left by 1 keeps bit 0 clear as the short-mode tag.',
                    hardwareEffect: 'A logical right shift (shr al, 1) yields exact length in 1 cycle.',
                  },
                  {
                    id: 'inline-buf',
                    bits: '191:8',
                    name: 'inline char[23] (22 chars + NUL)',
                    value: 'bytes [1..23]',
                    widthWeight: 7,
                    tone: 'ok',
                    description:
                      'Replaces the 8 B data pointer, 8 B size, and 7 remaining capacity bytes with 23 inline bytes (22 characters plus trailing null byte) directly inside the parent struct or stack frame.',
                    hardwareEffect: 'Zero malloc/free calls and zero extra L1D cache-line hops.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">ABI &amp; SBO Variants Across Toolchains</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Application Binary Interface (ABI)</strong> layouts vary:{' '}
                      <code>libc++</code> packs 22 chars in 24 B; GCC <code>libstdc++</code> uses
                      32 B (16 B inline union = 15 chars + internal pointer); Rust{' '}
                      <code>smallvec::SmallVec&lt;[T; N]&gt;</code> generalizes{' '}
                      <strong>Small Buffer Optimization (SBO)</strong> to arbitrary vectors.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Move-Cost &amp; Self-Pointer Pitfall
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      SBO bloats <code>sizeof(T)</code>, reducing elements per 64 B line if small
                      buffers go unused. Worse, <code>libstdc++</code> stores an interior{' '}
                      <code>ptr = &amp;local_buf[0]</code>, forcing a branch on every{' '}
                      <code>move</code> to fix up the self-referential pointer!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Most strings in real services—JSON keys, HTTP headers, usernames, and short
                identifiers—are under 22 characters long. Without{' '}
                <strong>Short String Optimization (SSO)</strong>, storing 1,000 short strings in a
                vector triggers 1,000 separate heap allocations and scatters the actual characters
                across random cache lines. Every time you read a key, you pay a pointer-chasing
                DRAM miss.
              </p>
              <p>
                Click through the interactive bitfield above to see how LLVM’s{' '}
                <code>libc++</code> packs a complete string inside 24 bytes without wasting an extra
                tag byte. Because heap allocations are rounded to even capacities, the lowest bit of
                the capacity field is always free to act as a 1-bit flag. When that bit is{' '}
                <code>0</code>, the remaining 23 bytes store up to 22 characters plus a NUL
                terminator directly inside the struct.
              </p>
              <p>
                Remember that <code>libc++</code> (24 bytes) fits roughly 2.67 strings per 64-byte
                cache line compared to 2 for GCC’s 32-byte <code>libstdc++</code>, and avoids a
                self-pointer fixup on move. Modern C++ also abandoned{' '}
                <code>Copy-on-Write</code> strings in C++11 because atomic reference-count updates
                caused cache-line bouncing across CPU cores.
              </p>
              <Callout kind="pitfall" title="Dangling Spans Across SBO Moves">
                Moving an SBO container (<code>SmallVec</code> or <code>std::string</code>) moves
                the inline bytes to a new stack/heap address, invalidating any{' '}
                <code>std::string_view</code> or slice pointing into the inline buffer even though
                zero heap reallocation occurred!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'LLVM libc++ std::basic_string SSO Representation',
              authors: 'Howard Hinnant & LLVM Contributors',
              venue: 'LLVM Project Documentation',
              year: 2024,
              note: '24-byte short/long bit-packed layout on 64-bit targets.',
            },
            {
              label: 'folly::FBString Three-Tier Storage Design',
              authors: 'Andrei Alexandrescu',
              venue: 'Meta Open Source (Folly)',
              year: 2016,
              note: 'Small (<=23 B), medium eager-copy, and large CoW tiers.',
            },
          ],
        },
        {
          id: 'amortized-growth-two-vs-phi',
          title: 'Dynamic Array Growth: 2× vs. Golden Ratio (φ ≈ 1.618)',
          subtitle:
            'Potential-method O(1) amortization and why growth factor r ≤ φ enables allocator memory reuse',
          tag: 'Mechanism · Amortized Analysis',
          fragments: 0,
          takeaway:
            'Any growth factor r > 1 gives O(1) amortized append via Φ(n) = (r/(r−1))n − c/(r−1), but only r ≤ φ ≈ 1.618 lets coalesced prior freed blocks satisfy the next allocation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', fontSize: '0.78rem' }}>
                    2× Doubling (Start = 16 B) — Never Reuses
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    Sizes: <code>16 → 32 → 64 → 128 → 256</code>. Growing to <code>256</code> keeps{' '}
                    <code>128</code> live during copy. Adjacent freed blocks{' '}
                    <strong>coalesce</strong> (merge) to <code>16+32+64 = 112 B &lt; 256 B</code>—forever too small!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.78rem' }}>
                    1.5× Growth (&lt; φ ≈ 1.618) — Reuses Memory
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    Sizes: <code>16 → 24 → 36 → 54 → 81 → 122</code>. Growing from <code>81 → 122</code>{' '}
                    frees <code>16+24+36+54 = 130 B ≥ 122 B</code>! Coalesced prior chunks absorb
                    the new allocation in place.
                  </p>
                </div>
              </div>
              <Derivation
                title="Amortized Push Cost & Golden-Ratio (φ) Memory Reuse Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Potential Function for 2× Doubling',
                    tex: '\\Phi(n, c) = 2n - c \\quad (c \\ge n \\implies \\Phi \\ge 0)',
                    note: 'Track stored "credit" on a dynamic array of n elements and capacity c. Just after doubling (c = 2n_0), Φ = 0.',
                  },
                  {
                    label: 'Amortized Cost per Append (Cheap vs. Resize)',
                    tex: '\\hat{c}_{\\text{cheap}} = 1 + 2 = 3, \\qquad \\hat{c}_{\\text{resize}} = (n + 1) + (2 - n) = 3 = O(1)',
                    note: 'On a resize from c = n to 2n, copying n items costs n+1 real ops, while Φ drops by n−2—canceling the O(n) spike.',
                  },
                  {
                    label: 'General Growth Factor r > 1',
                    tex: '\\text{Amortized copy factor} = \\frac{r}{r - 1} \\quad (r = 2 \\to 2,\\; r = 1.5 \\to 3)',
                    note: 'Smaller r trades slightly more copying (3 vs. 2 copies/item) for lower worst-case unused slack ((r−1)/r = 33% vs. 50%).',
                  },
                  {
                    label: 'Why 2× Can NEVER Reuse Prior Freed Buffers',
                    tex: '\\sum_{i=0}^{k-1} 2^i = 2^k - 1 < 2^k',
                    note: 'Even if all k earlier freed blocks sit adjacently and coalesce, their combined size is 1 byte short of the new 2^k request!',
                  },
                  {
                    label: 'Golden Ratio Reuse Condition (r ≤ φ ≈ 1.618)',
                    tex: '\\sum_{i=0}^{k-2} r^i \\ge r^k \\xrightarrow{k \\to \\infty} \\frac{r^{k-1}}{r - 1} \\ge r^k \\iff r^2 - r - 1 \\le 0 \\iff r \\le \\varphi = \\frac{1 + \\sqrt{5}}{2}',
                    note: 'Block r^(k−1) stays live during memcpy, so earlier blocks 0..k−2 can coalesce to satisfy r^k iff r ≤ φ ≈ 1.618 (e.g., r = 1.5 in folly::fbvector).',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Every textbook proves dynamic-array appends are <code>O(1)</code> amortized when
                capacity doubles (<code>r = 2</code>). Think of the <strong>potential function</strong>{' '}
                <code>Φ</code> as a savings account: cheap appends deposit 2 credits, and a resize
                spends that balance to copy items into the larger buffer.
              </p>
              <p>
                Production libraries like Meta’s <code>folly::fbvector</code>, MSVC{' '}
                <code>std::vector</code>, and Java’s <code>ArrayList</code> choose{' '}
                <code>1.5×</code> instead because the old buffer must stay alive during copy—so only{' '}
                <em>earlier</em> freed chunks can <strong>coalesce</strong> into one free hole.
              </p>
              <p>
                At <code>2×</code>, merged prior chunks always fall short (
                <code>16 + 32 + 64 = 112 &lt; 256</code>). The crossover is the{' '}
                <strong>golden ratio</strong> <code>φ ≈ 1.618</code>: at <code>1.5×</code>, by step
                5 (<code>16 + 24 + 36 + 54 = 130 ≥ 122</code>), the allocator can recycle freed
                memory in place.
              </p>
              <Callout kind="research" title="Allocator Size Classes Also Shape Real Growth">
                General-purpose allocators like <code>jemalloc</code> use quantized size classes
                (e.g., powers of 2 subdivided by 4 sub-steps: 1.0, 1.25, 1.5, 1.75), so calling{' '}
                <code>malloc_usable_size</code> / <code>nallocx</code> avoids wasting slack up to
                the next size-class ceiling.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Amortized Computational Complexity',
              authors: 'Robert Endre Tarjan',
              venue: 'SIAM Journal on Algebraic Discrete Methods, 6(2):306–318',
              year: 1985,
              note: 'Defines the Potential Method Φ(D_i) for dynamic table amortization.',
            },
            {
              label: 'folly::FBVector Growth Factor Design Notes',
              authors: 'Andrei Alexandrescu',
              venue: 'Meta Open Source (Folly)',
              year: 2013,
              note: 'Proves why growth factor 1.5 < φ allows allocator coalescing and reuse.',
            },
          ],
        },
        {
          id: 'check-growth-factor-reuse',
          title: 'Diagnostic Check: Dynamic Array Growth Factor & Allocator Reuse',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          fragments: 0,
          takeaway:
            'Keeping the active buffer live during memcpy means only prior freed chunks 0..k−2 can coalesce, yielding the golden-ratio reuse bound r ≤ φ ≈ 1.618.',
          visual: (
            <CheckQuestion
              scenario="A custom arena vector allocates contiguous buffers sequentially using bump/coalescing free blocks. During reallocation from capacity C_k to r·C_k, the current buffer C_k remains live until memcpy completes."
              prompt="Why does growth factor r = 1.5 allow memory reuse of earlier freed buffers while r = 2.0 forces monotonic virtual-address growth?"
              options={[
                {
                  id: 'a',
                  label: '1.5 < φ (≈ 1.618), so prior freed chunks coalesce past r·C_k; 2.0 always exceeds the sum',
                  detail: 'With C_k live during copy, blocks 0..k−2 cover the next allocation iff r ≤ φ.',
                },
                {
                  id: 'b',
                  label: '1.5 aligns to 64-byte cache lines on every step; 2.0 leaves trailing padding bytes',
                  detail: 'Cache-line alignment eliminates allocator metadata headers inside the heap.',
                },
                {
                  id: 'c',
                  label: '1.5 triggers zero-copy mremap page tables; 2.0 requires copying 4× more elements',
                  detail: 'Linux virtual memory remapping only supports fractional growth ratios.',
                },
                {
                  id: 'd',
                  label: '1.5 eliminates the potential function Φ(n); 2.0 makes push_back O(log n) amortized',
                  detail: 'Amortized O(1) push complexity only holds strictly for factors below φ.',
                },
              ]}
              correctId="a"
              explanation="While C_k (= r^(k−1)) stays live during memcpy, only earlier freed blocks r^0..r^(k−2) can coalesce. Their geometric sum reaches r^k asymptotically iff r^2 − r − 1 ≤ 0 (r ≤ φ ≈ 1.618). At r = 2.0, the sum of ALL prior blocks is 2^k − 1 < 2^k, so a 2× vector can never fit into the coalesced space of its freed predecessors."
            />
          ),
          notes: (
            <>
              <p>
                Both <code>r = 1.5</code> and <code>r = 2.0</code> remain <code>O(1)</code>{' '}
                amortized (3 vs. 2 copies per push), which eliminates (d), while (b) and (c) invent
                unrelated cache-line and <code>mremap</code> rules.
              </p>
              <p>
                Choosing <code>r = 1.5 &lt; φ</code> reduces heap fragmentation: once earlier freed
                chunks coalesce past the next requested size, your arena reuses those addresses
                instead of creeping upward forever.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
