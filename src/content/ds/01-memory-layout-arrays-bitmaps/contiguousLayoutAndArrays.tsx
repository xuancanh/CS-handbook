import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
} from '@/primitives';

function PointerVsContiguousSvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of pointer-chasing linked list nodes scattered across DRAM pages fetching separate 64-byte cache lines versus a contiguous array packed into sequential 64-byte cache lines"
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
      <rect x="12" y="10" width="400" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="33" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. Pointer Chasing (Node* next) — Serial Stalls
      </text>
      <text x="28" y="50" fontSize="10" fill="var(--text-muted)">
        Dependent loads defeat hardware prefetch &amp; Out-of-Order (OoO) execution
      </text>

      {/* Scattered 64 B lines */}
      <rect x="28" y="68" width="160" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="108" y="86" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Cache Line 0x4A00
      </text>
      <text x="108" y="102" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        val:4B | next:0x9F80 | 48B pad
      </text>

      <rect x="234" y="68" width="162" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="315" y="86" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Cache Line 0x9F80
      </text>
      <text x="315" y="102" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        val:4B | next:0x1C40 | 48B pad
      </text>

      <path d="M 188 90 L 228 90" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ds-ptr-arr)" />
      <path d="M 315 112 L 315 134 L 188 134" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ds-ptr-arr)" />

      <rect x="28" y="118" width="154" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="105" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CL 0x1C40 (~70 ns DRAM)
      </text>

      <rect x="28" y="166" width="368" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="212" y="183" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        1 L1D miss per node (~60–100 ns) · ~6% useful line density
      </text>
      <text x="212" y="198" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        CPU cannot issue next load until previous next pointer returns
      </text>

      {/* Right: Contiguous Array */}
      <rect x="428" y="10" width="400" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="444" y="33" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Contiguous Array (int32_t[]) — Prefetched
      </text>
      <text x="444" y="50" fontSize="10" fill="var(--text-muted)">
        16 × 4-byte elements packed into ONE 64-byte cache line
      </text>

      {/* Single 64 B line with 8 visible cells representing 16x4B */}
      <rect x="444" y="68" width="368" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="456" y="85" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        64 B Cache Line 0 (Offsets +0..+63)
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
        <g key={`arr-${idx}`}>
          <rect
            x={454 + idx * 43.5}
            y="92"
            width="40"
            height="18"
            rx="3"
            fill="var(--bg-elevated)"
            stroke="var(--ok-border)"
          />
          <text
            x={474 + idx * 43.5}
            y="104"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {idx < 7 ? `v[${idx}]` : '..v[15]'}
          </text>
        </g>
      ))}

      <line x1="628" y1="116" x2="628" y2="132" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ds-seq-arr)" />
      <rect x="444" y="134" width="368" height="22" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="628" y="149" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Hardware Stride Prefetcher fetches CL 1, CL 2 ahead of loop
      </text>

      <rect x="444" y="166" width="368" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="628" y="183" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        15 of 16 reads hit L1D (~1 ns) · 100% cache-line efficiency
      </text>
      <text x="628" y="198" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Spatial locality fills L1D; temporal locality keeps hot lines resident
      </text>
    </svg>
  );
}

export function CacheLineAosSoaSvg() {
  return (
    <svg
      viewBox="0 0 840 258"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Array of Structures (AoS), Structure of Arrays (SoA), and Array of Structures of Arrays (AoSoA) inside 64-byte CPU cache lines when scanning field x"
    >
      {/* Row 1: AoS */}
      <rect x="12" y="8" width="816" height="76" rx="9" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="27" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. AoS (Array of Structures): struct Particle &#123; float x, y, z, vx, vy, vz, mass; uint32_t flags; &#125; (32 B each)
      </text>
      <text x="814" y="27" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Read x: 8 / 64 B = 12.5% useful
      </text>
      {/* 2 particles in 1 64B cache line */}
      {[0, 1].map((p) => {
        const px = 26 + p * 396;
        const fields = ['x', 'y', 'z', 'vx', 'vy', 'vz', 'm', 'fl'];
        return (
          <g key={`aos-p-${p}`}>
            {fields.map((f, fi) => (
              <g key={`aos-${p}-${f}`}>
                <rect
                  x={px + fi * 48.5}
                  y="37"
                  width="46"
                  height="34"
                  rx="4"
                  fill={fi === 0 ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                  stroke={fi === 0 ? 'var(--ok)' : 'var(--danger-border)'}
                  strokeWidth={fi === 0 ? '1.5' : '1'}
                />
                <text
                  x={px + fi * 48.5 + 23}
                  y="52"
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
                  y="65"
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
      <rect x="12" y="92" width="816" height="76" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="26" y="111" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. SoA (Structure of Arrays): float x[N], y[N], z[N]... (Contiguous per-field vectors)
      </text>
      <text x="814" y="111" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Read x: 64 / 64 B = 100% useful (SIMD-ready!)
      </text>
      {Array.from({ length: 16 }, (_, i) => (
        <g key={`soa-x-${i}`}>
          <rect
            x={26 + i * 49.2}
            y="121"
            width="46.5"
            height="34"
            rx="4"
            fill="var(--ok-soft)"
            stroke="var(--ok)"
            strokeWidth="1.3"
          />
          <text
            x={26 + i * 49.2 + 23.2}
            y="136"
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
            y="149"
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
      <rect x="12" y="176" width="816" height="74" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="195" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        3. AoSoA (Array of Structures of Arrays, Tile W = 8): struct Tile8 &#123; float x[8]; float y[8]; ... &#125;
      </text>
      <text x="814" y="195" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Read (x, y): 64 / 64 B = 100% + 1 TLB stream
      </text>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={`aosoa-x-${i}`}>
          <rect
            x={26 + i * 49.2}
            y="205"
            width="46.5"
            height="32"
            rx="4"
            fill="var(--ok-soft)"
            stroke="var(--ok)"
            strokeWidth="1.2"
          />
          <text
            x={26 + i * 49.2 + 23.2}
            y="225"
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
            y="205"
            width="46.5"
            height="32"
            rx="4"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.2"
          />
          <text
            x={26 + (i + 8) * 49.2 + 23.2}
            y="225"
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
      prerequisites: ['Chapter 1 (ds-07-linear-basics: Contiguous Arrays & Linked Lists)'],
      terms: [
        'Cache Line (64 B)',
        'Spatial Locality',
        'Temporal Locality',
        'AoS / SoA / AoSoA',
      ],
      slides: [
        {
          id: 'pointer-chasing-vs-64b-cache-lines',
          title: 'The 64-Byte Cache Line: Spatial & Temporal Locality',
          subtitle:
            'Why Dynamic Random-Access Memory (DRAM) transfers 64 bytes per miss—and why pointer chasing stalls Out-of-Order (OoO) CPUs',
          tag: 'Concept · Memory Hierarchy',
          fragments: 2,
          takeaway:
            'CPUs never load 4 bytes from DRAM—they load an entire 64-byte cache line; contiguous arrays exploit spatial locality and prefetching while pointer chasing serializes DRAM latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <PointerVsContiguousSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Spatial vs. Temporal Locality
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Spatial locality:</strong> accessing address <code>A</code> fetches{' '}
                      <code>[A &amp; ~63, (A &amp; ~63) + 63]</code> into the{' '}
                      <strong>Level-1 Data Cache (L1D)</strong> (~1 ns), giving the next 15{' '}
                      <code>int32_t</code> elements for free. <strong>Temporal locality:</strong>{' '}
                      reusing hot lines keeps them pinned in L1D/L2 instead of evicting to DRAM.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Pointer Chasing Defeats OoO Silicon
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In a linked list, <code>node = node-&gt;next</code> creates a strict data
                      dependency: the CPU cannot compute the next address until DRAM (~60–100 ns)
                      returns the current <code>64 B</code> line, starving reorder buffers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Asymptotic Big-O treats every memory dereference as equal-cost <code>O(1)</code>. In
                physical hardware, an L1D cache hit takes ~4 cycles (~1 ns), whereas a main-memory
                DRAM cache miss takes ~200–300 cycles (~60–100 ns).
              </p>
              <ul>
                <li>
                  <strong>Cache Line Granularity:</strong> On x86-64 and modern server ARM64
                  (excluding Apple Silicon M-series 128 B L1/L2 lines, though the exact same tiling
                  math holds), the coherence and transfer unit is <strong>64 bytes</strong>.
                </li>
                <li>
                  <strong>Hardware Stride Prefetching:</strong> Sequential array scans trigger L1/L2
                  stream prefetchers that pull upcoming cache lines before the loop index even
                  arrives, hiding DRAM latency completely.
                </li>
              </ul>
              <Callout kind="invariant" title="Asymptotic Equality Is Hardware Fiction">
                Two <code>O(N)</code> traversals can differ by 15×–40× in wall-clock throughput
                solely because one streams 100%-dense 64-byte lines while the other stalls on
                dependent pointer loads.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'What Every Programmer Should Know About Memory',
              authors: 'Ulrich Drepper',
              venue: 'Red Hat, Inc.',
              year: 2007,
              note: 'Sections 2–3: CPU caches, 64 B cache lines, and hardware prefetching.',
            },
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
            'Array of Structures (AoS), Structure of Arrays (SoA), and tiled Array of Structures of Arrays (AoSoA) for Single Instruction, Multiple Data (SIMD)',
          tag: 'Concept · Data-Oriented Layout',
          fragments: 2,
          takeaway:
            'SoA achieves 100% cache-line efficiency and direct SIMD loads for single-field scans, while AoSoA bounds multi-field TLB streams by tiling fields into SIMD-width blocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CacheLineAosSoaSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      SoA Wins Single-Field &amp; SIMD Vector Loops
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Separating fields into parallel arrays packs 16 <code>float</code> values into
                      one <code>64 B</code> cache line. An Advanced Vector Extensions 2 (AVX2,
                      256-bit) or ARM NEON (128-bit) SIMD instruction loads 4 or 8 contiguous
                      elements with zero gather overhead.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      AoSoA Prevents TLB &amp; Stream Explosion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If a struct has 16 fields read together, pure SoA touches 16 distant memory
                      pages, saturating the <strong>Translation Lookaside Buffer (TLB)</strong> and
                      hardware prefetch streams. <strong>AoSoA</strong> tiles <code>W = 8</code> or{' '}
                      <code>16</code> items so all fields of a tile stay adjacent.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Data-Oriented Design chooses layout by <em>access pattern</em>, not object-oriented
                grouping:
              </p>
              <ul>
                <li>
                  <strong>Use AoS</strong> when nearly all fields of one record are accessed
                  together at random indices (e.g., hash-table value lookup by ID).
                </li>
                <li>
                  <strong>Use SoA</strong> in columnar analytics (DuckDB, ClickHouse, Apache Arrow)
                  and physics kernels scanning 1–2 fields across millions of rows.
                </li>
                <li>
                  <strong>Use AoSoA (Tile width W = SIMD lanes)</strong> when hot loops compute
                  over 4–8 fields per element (e.g., ray-triangle intersection, particle updates),
                  combining unit-stride SIMD loads with single-page locality.
                </li>
              </ul>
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
            <p>
              Notice the exact arithmetic: <code>(1024 * 32) / 64 = 512</code> lines for AoS versus{' '}
              <code>(1024 * 4) / 64 = 64</code> lines for SoA. Dividing total array size by 64 B
              only drops for AoS if the stride exceeds 64 B (skipping untouched lines), whereas for
              32 B structs every single line holds two keys and must be fetched!
            </p>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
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
                      '1-bit discriminant stored in the LSB of byte 0 (short mode) or LSB of capacity (long mode, since heap capacities are even). Zero extra tag byte needed!',
                    hardwareEffect: 'Single `test al, 1` instruction selects inline buffer vs. heap pointer.',
                  },
                  {
                    id: 'short-len',
                    bits: '7:1',
                    name: 'size (7 bits)',
                    value: 'len << 1 (0..22)',
                    widthWeight: 2,
                    tone: 'teal',
                    description:
                      '7 bits store inline lengths 0..22 cleanly because shifting left by 1 leaves bit 0 clear as the short-mode tag.',
                    hardwareEffect: 'Logical right shift (`shr al, 1`) yields exact length in 1 cycle.',
                  },
                  {
                    id: 'inline-buf',
                    bits: '191:8',
                    name: 'inline char[23] (22 chars + NUL)',
                    value: 'bytes [1..23]',
                    widthWeight: 7,
                    tone: 'ok',
                    description:
                      'Replaces the 8 B data pointer, 8 B size, and 7 remaining capacity bytes with 23 inline bytes directly inside the parent struct/stack frame.',
                    hardwareEffect: 'Zero malloc/free syscalls and zero extra L1D cache-line hop!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">ABI &amp; SBO Variants Across Toolchains</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Application Binary Interface (ABI)</strong> choices vary:{' '}
                      <code>libc++</code> packs 22 chars in 24 B; GCC <code>libstdc++</code> uses
                      32 B (16 B inline union = 15 chars + internal pointer); Rust{' '}
                      <code>smallvec::SmallVec&lt;[T; N]&gt;</code> generalizes{' '}
                      <strong>Small Buffer Optimization (SBO)</strong> to arbitrary vectors.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Move-Cost &amp; Self-Pointer Pitfall
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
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
                Most production strings (JSON keys, HTTP headers, identifiers) are under 22 bytes.
                Without <strong>Short String Optimization (SSO)</strong>, an array of 1,000 short
                strings incurs 1,000 <code>malloc</code> calls and 1,000 scattered heap pointer
                dereferences.
              </p>
              <ul>
                <li>
                  <strong>Why `libc++` Beats `libstdc++` on Size:</strong> By bit-packing the
                  long/short flag into the least-significant bit of capacity (always even because
                  allocated capacity is rounded), <code>libc++</code> fits 22 inline bytes inside a
                  24-byte object—fitting 2.67 strings per 64 B cache line versus 2 for 32-byte{' '}
                  <code>libstdc++</code>.
                </li>
                <li>
                  <strong>Reference-Counting (`Copy-on-Write`) Extinction:</strong> C++11 banned
                  CoW <code>std::string</code> because atomic reference counts cause cache-line
                  bouncing on multi-core copies and invalidate iterator safety rules—making SSO the
                  universal standard.
                </li>
              </ul>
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
          ),
          notes: (
            <>
              <p>
                Every textbook proves dynamic arrays take <code>O(1)</code> amortized time by
                doubling (<code>2×</code>). Yet production allocators and libraries such as Meta’s{' '}
                <code>folly::fbvector</code>, MSVC <code>std::vector</code>, and Java{' '}
                <code>ArrayList</code> deliberately choose <code>1.5×</code> (less than the{' '}
                <strong>Golden Ratio φ ≈ 1.618</strong>) rather than <code>2×</code>.
              </p>
              <ul>
                <li>
                  <strong>The Live-Block Constraint:</strong> When growing from capacity{' '}
                  <code>r^(k−1)</code> to <code>r^k</code>, the vector must keep{' '}
                  <code>r^(k−1)</code> alive while copying elements into the new buffer. Thus only
                  previously freed buffers <code>r^0, r^1, ..., r^(k−2)</code> are available to
                  coalesce into a contiguous free hole.
                </li>
                <li>
                  <strong>Exact Crossover at φ:</strong> Solving{' '}
                  <code>1 / (r - 1) &gt;= r</code> gives <code>r^2 - r - 1 &lt;= 0</code>, so{' '}
                  <code>r &lt;= (1 + sqrt(5)) / 2 ≈ 1.61803</code>. At <code>r = 1.5</code>, after
                  just 4–5 resizes, coalesced prior buffers cleanly absorb future reallocations in
                  the same virtual memory region without creeping endlessly upward!
                </li>
              </ul>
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
            <p>
              Both <code>r = 1.5</code> and <code>r = 2.0</code> remain <code>O(1)</code> amortized
              under Tarjan’s potential method (<code>3</code> vs <code>2</code> amortized copies per
              push). The real-world difference is heap fragmentation and virtual-memory footprint in
              long-lived arenas!
            </p>
          ),
        },
      ],
    },
  ],
};
