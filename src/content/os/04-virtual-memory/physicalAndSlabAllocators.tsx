import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart } from '@/primitives';
import { BuddyAllocatorLab } from './labs/BuddyAllocatorLab';

function NumaTopologySvg() {
  return (
    <svg
      viewBox="0 0 820 170"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Two-socket NUMA hardware topology showing Socket 0 and Socket 1 each with CPU cores, L3 cache, Integrated Memory Controller, and local DRAM connected across Intel UPI or AMD Infinity Fabric, plus CXL pooled memory"
    >
      <defs>
        <marker id="numaBi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="numaAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Socket 0 */}
      <rect x="12" y="10" width="276" height="150" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="150" y="29" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        NUMA Node 0 (Socket 0)
      </text>
      <rect x="24" y="38" width="144" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="96" y="57" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">Cores 0..31</text>
      <text x="96" y="72" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Local L3 (LLC · ~15 ns)</text>
      <text x="96" y="84" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">IMC (Mem Ctrl)</text>

      <rect x="178" y="38" width="98" height="52" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="227" y="57" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">Local DRAM</text>
      <text x="227" y="72" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">~80 ns (0 hops)</text>
      <text x="227" y="84" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Full channel BW</text>

      <path d="M 168 64 L 176 64" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#numaAcc)" />

      <rect x="24" y="102" width="252" height="46" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="150" y="120" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        First-Touch Rule: Page allocated on Node 0
      </text>
      <text x="150" y="135" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        when a Socket 0 thread executes the first write fault!
      </text>

      {/* Interconnect: UPI / Infinity Fabric */}
      <path d="M 292 64 L 386 64" stroke="var(--warn)" strokeWidth="2.6" markerStart="url(#numaBi)" markerEnd="url(#numaBi)" />
      <rect x="296" y="32" width="86" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="339" y="47" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--warn)">UPI / xGMI</text>
      <text x="339" y="83" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--warn)">1 Remote Hop</text>
      <text x="339" y="96" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">~145 ns (1.8×)</text>
      <text x="339" y="110" textAnchor="middle" fontSize="8" fill="var(--text-muted)">½ effective BW</text>

      {/* Socket 1 */}
      <rect x="390" y="10" width="276" height="150" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="528" y="29" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        NUMA Node 1 (Socket 1)
      </text>
      <rect x="402" y="38" width="144" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="474" y="57" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">Cores 32..63</text>
      <text x="474" y="72" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Local L3 (LLC · ~15 ns)</text>
      <text x="474" y="84" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">IMC (Mem Ctrl)</text>

      <rect x="556" y="38" width="98" height="52" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="605" y="57" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">Local DRAM</text>
      <text x="605" y="72" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">~80 ns (0 hops)</text>
      <text x="605" y="84" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">Full channel BW</text>

      <path d="M 546 64 L 554 64" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#numaAcc)" />

      <rect x="402" y="102" width="252" height="46" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="528" y="120" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Remote Access Tax: Socket 1 reading Node 0
      </text>
      <text x="528" y="135" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Crosses UPI / Infinity Fabric → 1.8× latency!
      </text>

      {/* CXL Tier */}
      <path d="M 668 85 L 690 85" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#numaBi)" />
      <rect x="692" y="24" width="116" height="122" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 2" />
      <text x="750" y="45" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">CXL 2.0/3.0</text>
      <text x="750" y="61" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">PCIe-attached</text>
      <text x="750" y="74" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">DRAM pool</text>
      <text x="750" y="96" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">~250–350 ns</text>
      <text x="750" y="114" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Cold memory tier</text>
      <text x="750" y="128" textAnchor="middle" fontSize="8" fill="var(--text-muted)">(CPU-less node)</text>
    </svg>
  );
}

function BuddyConceptSvg() {
  return (
    <svg
      viewBox="0 0 820 286"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Buddy allocator power-of-2 binary splitting tree, worked 4-bit binary XOR buddy coalescing example, and Linux physical memory Zones, struct page, and struct folio definitions"
    >
      {/* Left: Power-of-2 Splitting Tree */}
      <rect x="12" y="10" width="388" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="30" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        1. Power-of-2 Orders: Order k = 2ᵏ Contiguous Frames
      </text>

      {/* Order 2 */}
      <rect x="52" y="42" width="308" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="206" y="62" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        Order 2 = 4 frames = 16 KiB  (0x10000 .. 0x13FFF)
      </text>

      {/* Split lines */}
      <line x1="128" y1="74" x2="128" y2="92" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="284" y1="74" x2="284" y2="92" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Order 1 */}
      <rect x="28" y="92" width="172" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="114" y="112" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Order 1: 8K @ 0x10000
      </text>
      <rect x="212" y="92" width="172" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="298" y="112" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Order 1: 8K @ 0x12000 (FREE)
      </text>

      <line x1="70" y1="124" x2="70" y2="142" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="158" y1="124" x2="158" y2="142" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Order 0 */}
      <rect x="24" y="142" width="84" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="66" y="157" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">o=0 (4K)</text>
      <text x="66" y="170" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">0x10000</text>

      <rect x="116" y="142" width="84" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="3 2" />
      <text x="158" y="157" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Buddy 4K</text>
      <text x="158" y="170" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">0x11000</text>

      <text x="206" y="196" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Linux tracks orders 0..10 (4 KiB up to 4 MiB; order-9 = 2 MiB huge page!)
      </text>

      {/* Right: Worked Binary XOR Example */}
      <rect x="414" y="10" width="394" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="611" y="30" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        2. Worked Binary Proof: O(1) XOR Buddy Math
      </text>

      <rect x="428" y="42" width="366" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="611" y="61" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        buddy_addr = addr ^ (1 &lt;&lt; (order + 12))
      </text>

      <rect x="428" y="80" width="366" height="114" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="442" y="99" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Example: Freeing Order-0 (4 KiB) block at 0x10000 (bit 12 flips!)
      </text>
      <text x="442" y="118" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Block A (0x10000):  ... 0001 <tspan fontWeight="700" fill="var(--danger)">0</tspan> 0000_0000_0000
      </text>
      <text x="442" y="135" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        XOR Mask (1&lt;&lt;12):   ... 0000 <tspan fontWeight="700" fill="var(--danger)">1</tspan> 0000_0000_0000
      </text>
      <line x1="442" y1="142" x2="778" y2="142" stroke="var(--border-strong)" />
      <text x="442" y="159" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Buddy B (0x11000):  ... 0001 <tspan fontWeight="700" fill="var(--danger)">1</tspan> 0000_0000_0000
      </text>
      <text x="442" y="180" fontSize="8.7" fill="var(--text-secondary)">
        If Buddy B is also FREE &amp; order-0 → merge into 8K @ 0x10000 (order-1), then
      </text>
      <text x="442" y="191" fontSize="8.7" fill="var(--text-secondary)">
        check order-1 buddy by flipping bit 13: 0x10000 ^ 0x02000 = 0x12000!
      </text>

      {/* Bottom: Zones, struct page, struct folio */}
      <rect x="12" y="216" width="796" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="235" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Three Core Linux Physical-MM Abstractions (Used Across §4.2 – §4.4):
      </text>
      <text x="26" y="252" fontSize="8.9" fill="var(--text-secondary)">
        • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">Memory Zones</tspan>: Each NUMA node splits RAM into <tspan fontFamily="var(--font-mono)">ZONE_DMA</tspan> (&lt;16M), <tspan fontFamily="var(--font-mono)">ZONE_DMA32</tspan> (&lt;4G), &amp; <tspan fontFamily="var(--font-mono)">ZONE_NORMAL</tspan> (each owns its own buddy <tspan fontFamily="var(--font-mono)">free_area[]</tspan>).
      </text>
      <text x="26" y="268" fontSize="8.9" fill="var(--text-secondary)">
        • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">struct page</tspan>: 64 B descriptor per 4 KiB frame.   • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">struct folio</tspan>: Modern compound unit for 1 or 2ᵏ contiguous pages managed as one refcounted block!
      </text>
    </svg>
  );
}

function SlabConceptSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Conceptual comparison showing why allocating a whole 4 KiB buddy page for a 200-byte kernel struct wastes 95 percent RAM, versus a Slab Allocator packing identical objects into fixed slots with an intrusive freelist"
    >
      <defs>
        <marker id="slabConArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: The Problem with Buddy Alone */}
      <rect x="12" y="10" width="336" height="230" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="180" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Problem: Buddy Allocator Min Size = 4 KiB
      </text>
      <text x="180" y="48" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Kernel creates millions of tiny 64 B – 512 B objects!
      </text>

      <rect x="28" y="62" width="304" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="34" y="68" width="24" height="46" rx="3" fill="var(--accent)" />
      <text x="46" y="95" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#fff">200B</text>
      <rect x="62" y="68" width="264" height="46" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="194" y="95" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        3,896 Bytes WASTED (95% Internal Frag!)
      </text>

      <rect x="28" y="132" width="304" height="92" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="180" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Two Big Costs of Raw Page Allocation:
      </text>
      <text x="40" y="172" fontSize="9" fill="var(--text-secondary)">
        1. Wastes RAM on small structs (dentry, inode, sk_buff).
      </text>
      <text x="40" y="190" fontSize="9" fill="var(--text-secondary)">
        2. Re-zeroing &amp; initing locks/lists on every alloc/free
      </text>
      <text x="50" y="205" fontSize="9" fill="var(--text-secondary)">
        burns CPU &amp; thrashes CPU caches.
      </text>

      {/* Arrow */}
      <path d="M 352 125 L 382 125" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#slabConArr)" />

      {/* Right: The Slab Allocator Solution */}
      <rect x="386" y="10" width="422" height="230" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="597" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Solution: Slab Allocator (Dedicated Object Caches)
      </text>
      <text x="597" y="48" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Carve 1 Buddy Page ("Slab") into uniform fixed-size slots for ONE type
      </text>

      {/* Slab visual */}
      <rect x="402" y="62" width="390" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="414" y="79" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
        kmem_cache ("dentry" · 192 B slots · 21 objs per 4 KiB slab)
      </text>
      {[
        { label: 'LIVE', free: false },
        { label: 'FREE →', free: true },
        { label: 'LIVE', free: false },
        { label: 'LIVE', free: false },
        { label: 'FREE →', free: true },
        { label: 'FREE ∅', free: true },
      ].map((slot, idx) => {
        const x = 412 + idx * 62;
        return (
          <g key={idx}>
            <rect
              x={x}
              y="88"
              width="56"
              height="36"
              rx="4"
              fill={slot.free ? 'var(--bg-subtle)' : 'var(--accent-soft)'}
              stroke={slot.free ? 'var(--ok)' : 'var(--accent)'}
              strokeDasharray={slot.free ? '3 2' : 'none'}
            />
            <text
              x={x + 28}
              y="110"
              textAnchor="middle"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
              fontWeight="700"
              fill={slot.free ? 'var(--ok)' : 'var(--accent)'}
            >
              {slot.label}
            </text>
          </g>
        );
      })}

      {/* Key properties */}
      <rect x="402" y="144" width="390" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="416" y="164" fontSize="9.1" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--text)">O(1) alloc/free:</tspan> Pop/push slab’s embedded freelist (~15 ns!).
      </text>
      <text x="416" y="182" fontSize="9.1" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--text)">Zero external frag:</tspan> Identical slots; dead slot holds next-ptr!
      </text>
      <text x="416" y="200" fontSize="9.1" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--text)">Hot cache reuse:</tspan> LIFO recycling returns slots warm in L1/L2!
      </text>
      <text x="416" y="216" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Next slide: Linux SLUB (Unqueued Slab) scales this locklessly across cores.
      </text>
    </svg>
  );
}

function HugePageSpectrumSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Huge page granularity spectrum from 4 KiB base pages through 16K/64K mTHP and 2 MiB dynamic THP to static boot-reserved 2 MiB and 1 GiB hugetlbfs"
    >
      <text x="410" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        The Linux Page-Size Spectrum: Trading Off TLB Reach vs. Bloat &amp; Compaction
      </text>

      {/* 4 Spectrum Steps */}
      {[
        {
          x: 14,
          title: '4 KiB Base Page',
          sub: 'Order 0 · Default',
          color: 'var(--text-secondary)',
          bg: 'var(--bg-subtle)',
          border: 'var(--border-strong)',
          pros: '0 bloat · easy buddy alloc',
          cons: 'Tiny 6 MiB STLB reach!',
        },
        {
          x: 218,
          title: '16K–64K mTHP',
          sub: 'Order 2–4 · Linux 6.8+',
          color: 'var(--ok)',
          bg: 'var(--ok-soft)',
          border: 'var(--ok)',
          pros: '16× fewer faults · low bloat',
          cons: 'ARM64 CONT_PTE TLB boost',
        },
        {
          x: 422,
          title: '2 MiB Dynamic THP',
          sub: 'Order 9 · Automatic',
          color: 'var(--warn)',
          bg: 'var(--warn-soft)',
          border: 'var(--warn)',
          pros: '512× TLB reach · 0 code chg',
          cons: 'COW 512× bloat · compaction',
        },
        {
          x: 626,
          title: 'Static hugetlbfs',
          sub: '2 MiB / 1 GiB Pool',
          color: 'var(--purple)',
          bg: 'var(--purple-soft)',
          border: 'var(--purple)',
          pros: 'Pinned RAM · 0 stalls ever!',
          cons: 'Manual pool · unswappable',
        },
      ].map((step) => (
        <g key={step.title}>
          <rect x={step.x} y="32" width="182" height="96" rx="7" fill={step.bg} stroke={step.border} strokeWidth="1.5" />
          <text x={step.x + 91} y="52" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={step.color}>
            {step.title}
          </text>
          <text x={step.x + 91} y="68" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {step.sub}
          </text>
          <text x={step.x + 91} y="92" textAnchor="middle" fontSize="8.6" fill="var(--ok)" fontWeight="600">
            + {step.pros}
          </text>
          <text x={step.x + 91} y="112" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
            • {step.cons}
          </text>
        </g>
      ))}

      {/* Bottom Comparison Strip: Static hugetlbfs vs Dynamic THP */}
      <rect x="14" y="142" width="388" height="84" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="28" y="161" fontSize="10" fontWeight="700" fill="var(--purple)">
        Static Huge Pages (hugetlbfs / MAP_HUGETLB)
      </text>
      <text x="28" y="179" fontSize="8.9" fill="var(--text-secondary)">
        • Pre-reserved at boot (e.g., hugepagesz=1G hugepages=32).
      </text>
      <text x="28" y="195" fontSize="8.9" fill="var(--text-secondary)">
        • Dedicated pool cannot be swapped or split — ZERO compaction jitter!
      </text>
      <text x="28" y="211" fontSize="8.9" fontWeight="700" fill="var(--text)">
        Best for: HFT engines, PostgreSQL shared_buffers, DPDK, JVM heaps.
      </text>

      <rect x="418" y="142" width="390" height="84" rx="7" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="432" y="161" fontSize="10" fontWeight="700" fill="var(--warn)">
        Transparent Huge Pages (THP / khugepaged)
      </text>
      <text x="432" y="179" fontSize="8.9" fill="var(--text-secondary)">
        • Automatically promotes/splits normal anonymous malloc() / mmap()!
      </text>
      <text x="432" y="195" fontSize="8.9" fill="var(--text-secondary)">
        • Swappable &amp; zero app changes — but 2 MiB hurts sparse/forking apps.
      </text>
      <text x="432" y="211" fontSize="8.9" fontWeight="700" fill="var(--text)">
        Next slide: Why Linux 6.8+ mTHP solves the 2 MiB THP dilemma!
      </text>
    </svg>
  );
}

function SlubHierarchySvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Linux SLUB allocator 3-tier hierarchy: lockless per-CPU slab, per-node partial list, and buddy allocator"
    >
      <defs>
        <marker id="slubArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Tier 1: Per-CPU Fast Path */}
      <rect x="14" y="16" width="248" height="182" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="138" y="37" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Tier 1: Per-CPU Fast Path (~15 ns)
      </text>
      <text x="138" y="54" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        kmem_cache_cpu (per core)
      </text>
      <rect x="28" y="66" width="220" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="138" y="84" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        freelist → [obj0] → [obj1] → …
      </text>
      <text x="138" y="100" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Embedded free-ptr inside dead object!
      </text>
      <rect x="28" y="120" width="220" height="64" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="138" y="138" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        ZERO spinlocks!
      </text>
      <text x="138" y="154" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        this_cpu_cmpxchg_double(freelist, tid)
      </text>
      <text x="138" y="170" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Transaction ID (TID) guards ABA race
      </text>

      <path d="M 263 107 L 292 107" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#slubArr)" />

      {/* Tier 2: Per-Node Partial */}
      <rect x="296" y="16" width="236" height="182" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="414" y="37" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Tier 2: NUMA Node Partial (~80 ns)
      </text>
      <text x="414" y="54" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        kmem_cache_node-&gt;partial
      </text>
      <rect x="310" y="68" width="208" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="414" y="86" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        slab A ⇄ slab B ⇄ slab C
      </text>
      <text x="414" y="102" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Partially filled slabs on local NUMA node
      </text>
      <rect x="310" y="122" width="208" height="62" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="414" y="140" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Takes node <tspan fontFamily="var(--font-mono)">list_lock</tspan> only when
      </text>
      <text x="414" y="155" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        per-CPU slab &amp; per-CPU partial drain.
      </text>
      <text x="414" y="171" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Avoids cross-socket cache-line bouncing
      </text>

      <path d="M 533 107 L 562 107" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#slubArr)" />

      {/* Tier 3: Buddy Fallback */}
      <rect x="566" y="16" width="240" height="182" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="686" y="37" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Tier 3: Buddy Fallback (~500+ ns)
      </text>
      <text x="686" y="54" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        alloc_pages_node(order=0..3)
      </text>
      <rect x="580" y="68" width="212" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="686" y="86" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Fresh 4 KiB – 32 KiB Slab Folio
      </text>
      <text x="686" y="102" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Carved into fixed-size objects (64B, 128B…)
      </text>
      <rect x="580" y="122" width="212" height="62" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="686" y="140" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Dedicated caches: <tspan fontFamily="var(--font-mono)">task_struct</tspan>,
      </text>
      <text x="686" y="155" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        <tspan fontFamily="var(--font-mono)">inode</tspan>, <tspan fontFamily="var(--font-mono)">dentry</tspan>, <tspan fontFamily="var(--font-mono)">kmalloc-64..8k</tspan>
      </text>
      <text x="686" y="171" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Inspect live via /proc/slabinfo &amp; slabtop
      </text>
    </svg>
  );
}

export const physicalAndSlabAllocatorsTopic: Topic = {
  id: 'physical-and-slab-allocators',
  number: '4.3',
  title: 'Physical Allocators, Slab Allocators, and NUMA',
  summary:
    'Internal vs. external fragmentation, why physical contiguity still matters, NUMA locality & policies, interactive Zoned Buddy Allocator Lab, Linux SLUB & kmalloc/vmalloc, and THP vs. Linux 6.8+ multi-size THP (mTHP).',
  status: 'ready',
  sections: [
    {
      id: 'fragmentation-and-numa-concept',
      number: '4.3.1',
      title: 'Fragmentation, Physical Contiguity & NUMA Topology',
      depth: 'concept',
      summary:
        'Why 4 KiB paging does not eliminate the kernel’s need for physically contiguous memory, how internal and external fragmentation differ, and why NUMA topology governs modern multi-socket performance.',
      prerequisites: ['Section 4.1.2 (TLB Reach & Huge Pages)'],
      terms: ['internal fragmentation', 'external fragmentation', 'physical contiguity', 'DMA', 'NUMA', 'numactl', 'first-touch', 'AutoNUMA'],
      slides: [
        {
          id: 'fragmentation-and-contiguity',
          title: 'Internal vs. External Fragmentation & Why Physical Contiguity Still Matters',
          subtitle: 'Paging makes single 4 KiB frames fungible — yet huge pages, DMA engines, and kernel stacks still demand contiguous physical RAM.',
          tag: 'Core Trade-Off',
          fragments: 1,
          takeaway: 'Paging eliminates external fragmentation only for single 4 KiB frames; 2 MiB huge pages (512 contiguous frames) reintroduce severe physical external fragmentation.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title">Internal vs. External Fragmentation</div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Internal fragmentation:</strong> Wasted bytes <em>inside</em> an allocated block
                      because of fixed granularity (e.g., allocating a 4 KiB frame for a 200-byte kernel{' '}
                      <code>dentry</code> [filesystem directory-entry cache, Ch 6] wastes 95%; rounding 4.1 KiB
                      up to 8 KiB wastes 49%).
                    </li>
                    <li>
                      <strong>External fragmentation:</strong> Free bytes exist in total, but are scattered into
                      non-contiguous holes too small for a multi-page block (<strong>order-<span className="mono">k</span></strong>{' '}
                      = <span className="mono">2<sup>k</sup></span> contiguous 4 KiB frames in §4.3.2):
                      <div className="mono" style={{ marginTop: '0.35rem', padding: '0.3rem 0.5rem', background: 'var(--bg-subtle)', borderRadius: '4px', fontSize: '0.73rem', color: 'var(--text)' }}>
                        [Used][Free][Used][Free][Used][Free][Used][Free]
                        <div style={{ color: 'var(--warn)', marginTop: '2px' }}>
                          4 free frames total, max contiguous = 1 → order-2 (4-frame) alloc fails!
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title">Why Physical Contiguity Still Matters</div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Huge Pages (2 MiB / 1 GiB):</strong> Hardware requires 512 (order-9) or 262,144
                      physically contiguous, naturally aligned frames to collapse page-table levels &amp; boost TLB
                      reach.
                    </li>
                    <li>
                      <strong>High-speed DMA (NIC / NVMe / GPU):</strong> Hardware{' '}
                      <strong>scatter-gather DMA</strong> (lists of discontiguous RAM buffers, Ch 7) has bounded
                      descriptor counts; contiguous buffers cut PCIe &amp; <strong>IOMMU</strong> (device address
                      translator, Ch 7) overhead.
                    </li>
                    <li>
                      <strong>Kernel structures:</strong> <code>kmalloc()</code> slabs, ring buffers, and
                      kernel thread stacks (<code>THREAD_SIZE</code> = 16 KiB kernel stack size, 4 contiguous frames)
                      require contiguous physical RAM.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['internal fragmentation', 'external fragmentation', 'order-9', '2 MiB huge page', 'scatter-gather DMA', 'IOMMU'],
          notes: (
            <>
              <p>
                A frequent misconception from introductory OS courses is: <em>“Virtual memory paging solved
                external fragmentation forever.”</em> That is only true for <strong>single 4 KiB (order-0)</strong>{' '}
                user allocations! As soon as the kernel needs a 2 MiB Transparent Huge Page (512 contiguous 4 KiB
                frames aligned on a 2 MiB physical boundary), a single pinned 4 KiB slab page sitting in the middle
                of a 2 MiB region spoils the entire 2 MiB candidate!
              </p>
              <p>
                Linux therefore relies on a <strong>two-layer kernel memory allocator architecture</strong>:
              </p>
              <ol>
                <li>
                  <strong>Page-level allocator (Zoned Buddy Allocator, §4.3.2):</strong> Manages power-of-2
                  contiguous physical page blocks (<span className="mono">4 KiB × 2<sup>k</sup></span>, orders{' '}
                  <code>0..10</code>, up to 4 MiB) to curb external fragmentation.
                </li>
                <li>
                  <strong>Object-level allocator (SLUB Slab Allocator, §4.3.2):</strong> Requests whole pages from
                  the buddy allocator and carves them into tightly packed fixed-size kernel objects (8 B, 64 B,
                  256 B, filesystem <code>struct inode</code> / <code>dentry</code> [Ch 6],{' '}
                  <code>struct task_struct</code>) to eliminate internal fragmentation.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'numa-remote-latency',
          title: 'NUMA Architecture: Hardware Topology, Remote Latency & Policies',
          subtitle: 'On multi-socket servers (and chiplet EPYC/Xeon CPUs), each socket owns local DRAM — crossing inter-socket fabrics nearly doubles access latency.',
          tag: 'Hardware Topology',
          takeaway: 'Linux defaults to First-Touch NUMA allocation — threads that allocate on Socket 0 but execute on Socket 1 pay a 1.6×–2.5× remote latency tax.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <NumaTopologySvg />
              <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                <MetricChart
                  title="Multi-Socket Server Latency (ns)"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    {
                      label: 'Local L3 (LLC Hit)',
                      sublabel: 'Same socket last-level cache',
                      value: 15,
                      displayValue: '~15 ns',
                      tone: 'ok',
                    },
                    {
                      label: 'Local DRAM (0 hops)',
                      sublabel: 'Direct Integrated Mem Ctrl (IMC)',
                      value: 80,
                      displayValue: '~80 ns (1.0×)',
                      tone: 'accent',
                    },
                    {
                      label: 'Remote DRAM (1 hop)',
                      sublabel: 'Crosses Intel UPI (Ultra Path Interconnect) / AMD xGMI (Infinity Fabric)',
                      value: 145,
                      displayValue: '~145 ns (1.8×)',
                      tone: 'warn',
                    },
                    {
                      label: 'CXL 2.0/3.0 Pool',
                      sublabel: 'Compute Express Link — PCIe-attached DRAM',
                      value: 300,
                      displayValue: '~250–350 ns',
                      tone: 'purple',
                    },
                  ]}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.42rem', fontSize: '0.76rem' }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem' }}>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>default (First-Touch)</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                      Frame allocated on whichever NUMA node executes the <em>first write fault</em> — NOT <code>mmap()</code>!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem' }}>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>numactl --interleave=all</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                      Round-robins pages across nodes; critical for DBs (MySQL/Postgres) to avoid filling Node 0 and triggering “NUMA swap insanity.”
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem' }}>
                    <strong className="mono" style={{ color: 'var(--purple)' }}>AutoNUMA (numa_balancing)</strong>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                      Periodically marks PTEs <code>PROT_NONE</code> to sample which socket faults them, migrating hot pages closer to compute.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['NUMA', 'LLC', 'IMC', 'UPI', 'xGMI', 'Infinity Fabric', 'CXL', 'NPS4', 'first-touch', 'numactl', 'AutoNUMA'],
          notes: (
            <>
              <p>
                <strong>Hardware glossary:</strong> Each CPU socket contains its own{' '}
                <strong>LLC (Last-Level / L3 Cache)</strong> and <strong>IMC (Integrated Memory Controller)</strong>{' '}
                wired directly to local DRAM DIMMs. Sockets connect over coherent fabrics —{' '}
                <strong>Intel UPI (Ultra Path Interconnect)</strong> or <strong>AMD Infinity Fabric (xGMI)</strong>.
                Even a single-socket AMD EPYC chiplet CPU can run in <strong>NPS4 (4 NUMA Nodes Per Socket)</strong>{' '}
                mode, partitioning its own memory channels into 4 NUMA nodes! Newer servers also add{' '}
                <strong>CXL 2.0/3.0 (Compute Express Link)</strong> — PCIe-attached pooled DRAM exposed as a
                CPU-less cold NUMA tier. In Linux, each NUMA node is represented by a{' '}
                <code>pg_data_t</code> (<code>struct pglist_data</code>) descriptor owning its local buddy zones.
              </p>
              <Callout kind="pitfall" title="The Classic Single-Thread Startup First-Touch Bug">
                Suppose a multi-threaded C++ server allocates and zero-initializes a 64 GiB hash table on the{' '}
                <code>main()</code> thread (running on Socket 0) before spawning 64 worker threads across Sockets
                0 and 1. Because of Linux’s <strong>first-touch policy</strong>, all 64 GiB land on Socket 0’s
                DRAM — starving Socket 0’s memory channels while Socket 1’s workers suffer 1.8× remote latency on
                every lookup! Fix: either parallelize initialization across worker threads pinned per socket, or
                launch with <code>numactl --interleave=all</code>.
              </Callout>
              <p>
                Similarly, historically MySQL/InnoDB suffered from <strong>“swap insanity”</strong> when a giant
                buffer pool exhausted Node 0 while Node 1 still had 100 GiB free; Linux’s default{' '}
                <code>vm.zone_reclaim_mode=0</code> (prefer allocating remotely from another NUMA node over
                evicting local cache/swapping) plus <code>--interleave=all</code> prevents premature local reclaim.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'buddy-and-slub-mechanism',
      number: '4.3.2',
      title: 'Zoned Buddy Allocator & Linux SLUB Slab Allocator',
      depth: 'mechanism',
      summary:
        'Hands-on exploration of power-of-2 splitting and O(1) XOR buddy coalescing, Per-CPU Pagesets, migrate types & kcompactd, followed by Linux SLUB lockless freelists and kmalloc vs. vmalloc.',
      prerequisites: ['Section 4.3.1 (Fragmentation & NUMA Topology)'],
      terms: ['buddy allocator', 'XOR coalescing', 'PCP', 'MIGRATE_MOVABLE', 'MIGRATE_UNMOVABLE', 'kcompactd', 'SLUB', 'kmem_cache', 'kmalloc', 'vmalloc'],
      slides: [
        {
          id: 'buddy-allocator-concepts',
          title: 'How the Buddy Allocator Works: Power-of-2 Orders, Zones & XOR Coalescing',
          subtitle: 'Before stepping into the simulator, build the binary-tree intuition behind power-of-2 orders, O(1) XOR buddy math, Linux zones, and folios.',
          tag: 'Foundational Algorithm',
          takeaway: 'An order-k block holds 2^k contiguous 4 KiB frames; splitting halves blocks on demand, and freeing locates the exact twin buddy in O(1) by flipping bit (order + 12).',
          visual: <BuddyConceptSvg />,
          terms: ['buddy allocator', 'order', 'XOR coalescing', 'ZONE_DMA', 'ZONE_NORMAL', 'struct page', 'struct folio'],
          notes: (
            <>
              <p>
                How can an OS allocate contiguous physical memory blocks of 4 KiB, 8 KiB, 16 KiB, … up to 2 MiB
                and merge freed blocks back together in <strong>O(log N)</strong> without scanning all of RAM?
                Kenneth Knowlton (1965) and Donald Knuth’s <strong>Binary Buddy Allocator</strong> restricts every
                block to a power-of-2 size (<strong>order <code>k</code> = <code>2<sup>k</sup></code> frames</strong>,
                naturally aligned to its own size):
              </p>
              <ul>
                <li>
                  <strong>Splitting on allocation:</strong> If you ask for order 0 (4 KiB) and only an order 2
                  (16 KiB) block is free, the allocator splits 16K → two 8K buddies, puts the right 8K buddy on{' '}
                  <code>free_area[1]</code>, splits the left 8K → two 4K buddies, puts the right 4K on{' '}
                  <code>free_area[0]</code>, and hands you the left 4K!
                </li>
                <li>
                  <strong>O(1) XOR coalescing on free:</strong> Because every aligned buddy pair shares all high
                  address bits and differs in <em>exactly bit <code>(order + 12)</code></em>,{' '}
                  <code>buddy = addr ^ (1 &lt;&lt; (order + 12))</code> computes the twin’s address in a single
                  CPU instruction. If that twin is also free at the same order, merge them and repeat upward!
                </li>
                <li>
                  <strong>Linux Zones, <code>struct page</code> &amp; <code>struct folio</code>:</strong> Each
                  NUMA node divides physical RAM into hardware-constrained <strong>Zones</strong> (
                  <code>ZONE_DMA</code> &lt; 16 MiB for legacy ISA, <code>ZONE_DMA32</code> &lt; 4 GiB for 32-bit
                  PCI devices, and <code>ZONE_NORMAL</code> for all remaining RAM). Each zone runs its own buddy
                  lists. Every 4 KiB frame has a 64-byte <code>struct page</code> descriptor; modern Linux wraps
                  1 or <code>2<sup>k</sup></code> contiguous pages into a single <strong><code>struct folio</code></strong>{' '}
                  so VM subsystems operate on multi-page blocks cleanly without per-tail-page ambiguity.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'interactive-buddy-allocator-lab',
          title: 'Interactive Linux Zoned Buddy Allocator Lab',
          subtitle: 'Allocate 4K/8K/16K/32K blocks, click allocated blocks to free them, and load the Fragment Demo to watch XOR coalescing in action.',
          tag: 'Interactive Lab',
          takeaway: 'Every buddy pair differs in exactly one address bit: buddy = addr ^ (1 << (order + 12)), enabling O(1) coalescing without searching.',
          visual: <BuddyAllocatorLab />,
          terms: ['buddy allocator', 'free_area', 'XOR buddy', 'PCP', 'MIGRATE_UNMOVABLE', 'MIGRATE_MOVABLE', 'kcompactd'],
          notes: (
            <>
              <p>
                Try clicking <strong>Fragment Demo</strong>, then click <strong>+ Alloc 16K (o=2)</strong> to
                observe external fragmentation (48 KiB total free, yet <code>-ENOMEM</code>!). Then click{' '}
                <strong>A1</strong> to free it and watch the buddy allocator cascade XOR merges upward from 4K →
                8K → 16K in O(log N) bit operations!
              </p>
              <h4>Three Production Mechanisms Wrapped Around Linux’s Buddy Allocator</h4>
              <ol>
                <li>
                  <strong>Per-CPU Pagesets (PCP, <code>zone-&gt;per_cpu_pageset</code>):</strong> Taking the
                  global <code>zone-&gt;lock</code> on every 4 KiB page fault would destroy multi-core scaling.
                  Each CPU maintains a lockless local cache of order 0–3 pages, refilling/draining in batches
                  against the zone buddy lists.
                </li>
                <li>
                  <strong>Anti-Fragmentation Migrate Types (Mel Gorman):</strong> Each buddy{' '}
                  <code>free_area[order]</code> maintains separate lists by mobility:{' '}
                  <code>MIGRATE_UNMOVABLE</code> (kernel slabs, page tables — pinned at physical addresses),{' '}
                  <code>MIGRATE_MOVABLE</code> (user anonymous &amp; page-cache pages — freely relocatable by
                  updating PTEs!), and <code>MIGRATE_RECLAIMABLE</code> (dentry/inode caches, Ch 6). Grouping
                  unmovable allocations into their own 2 MiB <em>pageblocks</em> prevents a single kernel struct
                  from poisoning huge-page contiguity across all of RAM!
                </li>
                <li>
                  <strong>Memory Compaction (<code>kcompactd</code>):</strong> When high-order allocations fail
                  despite ample free RAM, <code>kcompactd</code> runs two opposing scanners over a zone — a
                  migration scanner (left-to-right) copying <code>MIGRATE_MOVABLE</code> pages into free frames
                  found by a free scanner (right-to-left) — rewriting PTEs transparently to assemble contiguous
                  2 MiB blocks.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'what-is-slab-allocator',
          title: 'What Is a Slab Allocator? Packing Small Kernel Objects Without Waste',
          subtitle: 'The buddy allocator’s minimum unit is 4 KiB — so the kernel places a Slab Allocator above it to pack 64 B–2 KiB structs tightly.',
          tag: 'Foundational Pattern',
          takeaway: 'A slab allocator grabs whole pages from the buddy allocator and carves them into fixed-size object caches (kmem_cache) with O(1) embedded freelists and warm L1/L2 reuse.',
          visual: <SlabConceptSvg />,
          terms: ['slab allocator', 'kmem_cache', 'intrusive freelist', 'object caching', 'internal fragmentation'],
          notes: (
            <>
              <p>
                Introduced by Jeff Bonwick in Solaris (USENIX 1994), the <strong>Slab Allocator</strong> solves
                two problems simultaneously:
              </p>
              <ol>
                <li>
                  <strong>Eliminates internal fragmentation:</strong> Instead of wasting 95% of a 4 KiB buddy
                  frame on a single 192-byte <code>dentry</code> (directory entry, Ch 6), a dedicated{' '}
                  <code>kmem_cache</code> packs 21 <code>dentry</code> objects cleanly into one 4 KiB slab page.
                </li>
                <li>
                  <strong>Eliminates external fragmentation &amp; boosts cache locality:</strong> Because every
                  slot inside a slab has the exact same size, freeing any object leaves a slot immediately usable
                  by the next allocation of that type — zero coalescing, zero searching, and LIFO reuse keeps the
                  freshly freed slot hot in the core’s L1/L2 cache!
                </li>
              </ol>
              <p>
                In Linux, every major kernel data structure (<code>task_struct</code>, <code>inode</code>,{' '}
                <code>dentry</code>, <code>vm_area_struct</code>) gets its own named slab cache, while generic
                kernel allocations (<code>kmalloc(size)</code>) round up to power-of-2 caches (
                <code>kmalloc-8</code>, <code>kmalloc-16</code>, …, <code>kmalloc-8k</code>). Next slide shows
                how Linux’s modern <strong>SLUB</strong> implementation makes this lock-free across 128+ cores!
              </p>
            </>
          ),
        },
        {
          id: 'slub-and-kmalloc-vs-vmalloc',
          title: 'Linux SLUB Slab Allocator & kmalloc() vs. vmalloc()',
          subtitle: 'How Linux 6.8+ allocates sub-page kernel objects locklessly at ~15 ns — and when to choose contiguous kmalloc vs. virtually mapped vmalloc.',
          tag: 'Kernel Allocators',
          fragments: 1,
          takeaway: 'SLUB (Unqueued Slab Allocator) eliminates per-object metadata and uses lockless cmpxchg_double per-CPU freelists; use kmalloc for fast small/DMA buffers and vmalloc for large multi-megabyte buffers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <SlubHierarchySvg />
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)', padding: '0.6rem 0.75rem' }}>
                    <div className="panel-box-title">kmalloc() — Physically &amp; Virtually Contiguous</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>Backed by SLUB power-of-2 caches (<code>kmalloc-8</code> … <code>kmalloc-8k</code>) in the kernel’s 1 GiB-mapped direct <code>physmap</code> (§4.1.3).</li>
                      <li><strong>Ultra-fast (~15–30 ns):</strong> Zero page-table mutations, zero TLB shootdowns, DMA-friendly.</li>
                      <li><strong>Limit:</strong> Large contiguous allocations (≥ 64 KiB) risk failing under fragmentation.</li>
                    </ul>
                  </div>

                  <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)', padding: '0.6rem 0.75rem' }}>
                    <div className="panel-box-title">vmalloc() — Virtually Contiguous, Physically Scattered</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>Allocates individual order-0 frames from buddy and stitches them together by writing new kernel page-table entries!</li>
                      <li><strong>Slower:</strong> Mutates kernel PTEs, consumes 4 KiB TLB entries, and requires global TLB flush on <code>vfree()</code>.</li>
                      <li><strong>Used for:</strong> Multi-MiB buffers (modules, eBPF JIT, large tables) or <code>kvmalloc()</code>.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <div className="panel-box mono" style={{ padding: '0.45rem 0.75rem', background: 'var(--bg-subtle)', fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text)' }}>30s Live Kernel Triage:</strong>{' '}
                <code>cat /proc/buddyinfo</code> (order-9 free count) · <code>slabtop -sc</code> / <code>/proc/slabinfo</code> (slab bloat) · <code>grep -E 'compact_stall|pgscan_direct' /proc/vmstat</code>
              </div>
            </div>
          ),
          terms: ['SLUB', 'kmem_cache', 'cmpxchg_double', 'TID', 'ABA race', 'freelist', 'kmalloc', 'vmalloc', 'kvmalloc', 'slabinfo', 'buddyinfo', 'slabtop'],
          notes: (
            <>
              <p>
                <strong>Why SLUB won (Linux 6.8 deleted both legacy SLAB and SLOB):</strong> Jeff Bonwick’s
                original Solaris Slab allocator (USENIX 1994) kept complex per-CPU object array queues and
                per-slab metadata headers. Christoph Lameter’s <strong>SLUB</strong> (Unqueued Slab Allocator)
                radically simplified memory layout:
              </p>
              <ul>
                <li>
                  <strong>Zero external freelist storage:</strong> Each free object inside a slab stores the
                  pointer to the next free object <em>inside its own unused payload bytes</em> (obfuscated with a
                  per-cache random XOR cookie via <code>CONFIG_SLAB_FREELIST_HARDENED</code> to stop heap-exploit
                  freelist poisoning!).
                </li>
                <li>
                  <strong>Lockless fast path (<code>cmpxchg_double</code> &amp; Transaction ID):</strong>{' '}
                  <code>slab_alloc_node()</code> pops the per-CPU <code>freelist</code> head using a single
                  128-bit atomic compare-and-swap (<code>cmpxchg_double(freelist, tid)</code>, Ch 5) — zero
                  spinlocks and zero interrupt disabling on x86-64. Here <code>tid</code> is a monotonically
                  incrementing <strong>Transaction ID</strong> (not a Thread ID!): it defeats the{' '}
                  <strong>ABA race</strong> (Ch 5), where an interrupt preempts the pop, allocates and frees the
                  exact same object address, and leaves the head pointer unchanged while the next-pointer changed.
                </li>
                <li>
                  <strong>Hardware cache coloring &amp; cache merging:</strong> Legacy SLAB applied{' '}
                  <strong>cache coloring</strong> (adding small per-slab start offsets so identical struct fields
                  at offset 0 don’t map to the same CPU L1/L2 cache set). SLUB trades coloring for simplicity and
                  merges identical-size caches (<code>slab_merge</code>) to cut footprint — though security-hardened
                  kernels set <code>slab_nomerge</code> to block <strong>cross-cache heap sprays</strong> (an
                  exploit technique reclaiming freed memory of one kernel struct type with attacker-controlled
                  data of another type).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'The Slab Allocator: An Object-Caching Kernel Memory Allocator',
              authors: 'Jeff Bonwick',
              venue: 'USENIX Summer Technical Conference',
              year: 1994,
            },
            {
              label: 'SLUB: The Unqueued Slab Allocator',
              authors: 'Christoph Lameter',
              venue: 'Linux Symposium / LWN.net',
              year: 2007,
              note: 'Sole remaining slab allocator in Linux 6.8+.',
            },
          ],
        },
      ],
    },
    {
      id: 'thp-and-mthp-sota',
      number: '4.3.3',
      title: 'Transparent Huge Pages (THP) & Linux 6.8+ Multi-Size THP (mTHP)',
      depth: 'sota',
      summary:
        'Why classic 2 MiB THP is a double-edged sword for production databases, and how Linux 6.8+ multi-size THP (16K/32K/64K/2M) + ARM64 CONT_PTE bridge the huge-page gap.',
      prerequisites: ['Section 4.3.2 (Zoned Buddy Allocator & Compaction)', 'Section 4.1.2 (TLB Reach)'],
      terms: ['THP', 'khugepaged', 'mTHP', 'large folios', 'CONT_PTE', 'compaction stalls', 'memory bloat', 'COW amplification'],
      slides: [
        {
          id: 'huge-pages-spectrum-hugetlbfs-vs-thp',
          title: 'Static Huge Pages (hugetlbfs) vs. Transparent Huge Pages (THP) & mTHP',
          subtitle: 'Before tuning Linux 6.8+ sysfs knobs, see the complete page-size spectrum from 4 KiB base pages up to boot-reserved 1 GiB pools.',
          tag: 'Architecture Spectrum',
          takeaway: 'Static hugetlbfs guarantees zero compaction jitter for dedicated pools (HFT, Postgres); dynamic THP/mTHP brings huge pages transparently to ordinary malloc() heaps.',
          visual: <HugePageSpectrumSvg />,
          terms: ['hugetlbfs', 'MAP_HUGETLB', 'THP', 'mTHP', 'khugepaged', '1 GiB huge page'],
          notes: (
            <>
              <p>
                Linux exposes <strong>two distinct huge-page mechanisms</strong> with very different operational
                guarantees:
              </p>
              <ul>
                <li>
                  <strong>Static Huge Pages (<code>hugetlbfs</code> / <code>MAP_HUGETLB</code>):</strong>{' '}
                  Pre-reserved at boot (e.g., <code>hugepagesz=1G hugepages=32</code>) into a dedicated pool
                  removed from the ordinary buddy allocator. They are <strong>pinned in physical RAM</strong>{' '}
                  (never swapped, never split, never compacted), giving rock-solid tail latency for HFT engines,
                  DPDK packet buffers, and PostgreSQL <code>shared_buffers</code> — at the cost of rigid manual
                  capacity planning.
                </li>
                <li>
                  <strong>Transparent Huge Pages (THP &amp; Linux 6.8+ mTHP):</strong> Work automatically on
                  ordinary anonymous heaps (<code>malloc()</code> / <code>mmap()</code>) with zero application
                  changes and can be split or swapped under memory pressure — making them ideal for general cloud
                  fleets once tuned carefully (next slide).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'thp-vs-mthp-tradeoffs',
          title: 'From 2 MiB THP Pain to Linux 6.8+ Multi-Size THP (mTHP)',
          subtitle: 'Classic 2 MiB THP forced an all-or-nothing choice between 4 KiB TLB starvation and 2 MiB bloat/compaction stalls — mTHP fills the missing middle.',
          tag: 'Linux 6.8+ SOTA',
          fragments: 1,
          takeaway: 'Linux 6.8+ mTHP (16K/32K/64K) cuts page-fault & LRU overhead dramatically with ~32× less memory bloat and COW amplification than 2 MiB THP.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title">Why Databases Historically Disabled 2 MiB THP</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Memory Bloat:</strong> Touching 1 byte in a sparse 2 MiB region commits all 2,048 KiB (512× amplification!).</li>
                      <li><strong>COW Amplification:</strong> During Redis <code>BGSAVE</code> <code>fork()</code>, modifying a single 64-byte key forces a <strong>2 MiB COW copy</strong> instead of 4 KiB — exploding RSS &amp; latency!</li>
                      <li><strong>Direct Compaction Stalls:</strong> With <code>defrag=always</code>, a fragmented buddy zone blocks the faulting thread synchronously for milliseconds migrating pages!</li>
                    </ul>
                  </div>

                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title">Linux 6.8+ Multi-Size THP (mTHP: 16K / 32K / 64K / 2M)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>Built on Matthew Wilcox’s <strong>large folios</strong> (multi-page compound blocks, §4.3.2): allocate intermediate orders (<code>order=2..8</code>) directly on anonymous faults without needing a full 2 MiB PMD!</li>
                      <li><strong>64 KiB mTHP sweet spot:</strong> 16× fewer page faults, 16× shorter reclaim LRU lists (§4.4.3), easy order-4 buddy alloc, and <strong>32× less bloat/COW cost</strong> than 2 MiB.</li>
                      <li><strong>ARM64 <code>CONT_PTE</code> (Linux 6.9+):</strong> Hardware contiguous-PTE bit coalesces 16 adjacent 4 KiB PTEs into 1 TLB entry, giving <strong>16× TLB reach</strong> on ARM64!</li>
                    </ul>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.6rem 0.8rem', background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>
                    Production Sysfs Tuning (Linux 6.8+)
                  </div>
                  <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <div>/sys/kernel/mm/transparent_hugepage/hugepages-64kB/enabled  →  <strong style={{ color: 'var(--ok)' }}>always / inherit</strong></div>
                    <div>/sys/kernel/mm/transparent_hugepage/hugepages-2048kB/enabled → <strong style={{ color: 'var(--accent)' }}>madvise</strong> (opt-in via madvise(MADV_HUGEPAGE))</div>
                    <div>/sys/kernel/mm/transparent_hugepage/defrag                  → <strong style={{ color: 'var(--warn)' }}>defer+madvise</strong> (stall only on explicit MADV_HUGEPAGE!)</div>
                    <div style={{ marginTop: '0.25rem', color: 'var(--text-muted)' }}>Triage stalls: <code>grep -E 'thp_fault|compact_stall' /proc/vmstat</code> &amp; <code>cat /proc/buddyinfo</code></div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['THP', 'mTHP', 'large folios', 'CONT_PTE', 'khugepaged', 'defer+madvise', 'MADV_HUGEPAGE', 'Ingens'],
          notes: (
            <>
              <p>
                Classic Linux <strong>Transparent Huge Pages (THP)</strong> only supported PMD-size (2 MiB on
                x86-64) pages, either allocated directly at fault time or promoted asynchronously by the{' '}
                <code>khugepaged</code> daemon scanning 512 adjacent 4 KiB pages. While 2 MiB THP boosts dense
                workloads (JVM, ML tensors, scientific computing) by 10–30%, it caused infamous tail-latency spikes
                and OOMs on Redis, MongoDB, and sparse C++ heaps (analyzed in Kwon et al., <em>Ingens</em>, OSDI
                2016). Setting <code>defrag=defer+madvise</code> wakes <code>kcompactd</code> asynchronously for
                normal faults and only blocks synchronously on regions explicitly opted in via{' '}
                <code>madvise(MADV_HUGEPAGE)</code>.
              </p>
              <p>
                <strong>Multi-size THP (mTHP)</strong>, led by Ryan Roberts (ARM) and David Hildenbrand (Red Hat)
                starting in Linux 6.8, breaks the binary 4 KiB vs. 2 MiB straitjacket by exposing independent
                policies for 16 KiB, 32 KiB, 64 KiB, 128 KiB, 256 KiB, 512 KiB, 1 MiB, and 2 MiB anonymous folios.
                Even on x86-64 (which lacks ARM64’s 64 KiB hardware <code>CONT_PTE</code> TLB coalescing), 64 KiB
                mTHP delivers major wins via 16× fewer minor page faults, 16× fewer LRU/reverse-map (<code>rmap</code>,
                §4.4.3) entries, and dramatically faster <code>munmap()</code>/<code>exit()</code> teardown!
              </p>
              <Callout kind="production" title="Real-World Playbook: HFT Static hugetlbfs vs. Databases (Redis / PostgreSQL / RocksDB)">
                <ul>
                  <li>
                    <strong>HFT / Ultra-Low-Latency:</strong> Never rely on dynamic THP or <code>khugepaged</code>.
                    Pre-reserve static <strong>2 MiB or 1 GiB <code>hugetlbfs</code></strong> pools at boot
                    (<code>hugepagesz=1G hugepages=16</code>) paired with <code>mlockall()</code> — eliminating
                    minor faults, buddy compaction stalls, and TLB misses simultaneously.
                  </li>
                  <li>
                    <strong>Databases (Redis, PostgreSQL, RocksDB):</strong> Always disable synchronous THP defrag
                    (<code>defrag=defer+madvise</code> or <code>never</code>). Redis disables 2 MiB THP to prevent
                    512× COW memory spikes during <code>fork()</code> <code>BGSAVE</code>; PostgreSQL prefers
                    explicit static huge pages (<code>huge_pages=try</code>) for <code>shared_buffers</code>;
                    RocksDB pairs jemalloc with <code>MADV_HUGEPAGE</code> selectively on large block-cache arenas.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Coordinated and Efficient Huge Page Management with Ingens',
              authors: 'Youngjin Kwon, Hangchen Yu, Simon Peter, Christopher J. Rossbach, Emmett Witchel',
              venue: 'OSDI',
              year: 2016,
            },
            {
              label: 'Multi-size THP (mTHP) & ARM64 CONT_PTE Support',
              authors: 'Ryan Roberts, David Hildenbrand, Matthew Wilcox',
              venue: 'Linux Kernel 6.8 / 6.9 (Documentation/admin-guide/mm/transhuge.rst)',
              year: 2024,
            },
          ],
        },
        {
          id: 'allocator-thp-check',
          title: 'Retrieval Check: Diagnosing a THP Tail-Latency & RSS Explosion',
          subtitle: 'Apply buddy compaction, COW amplification, and mTHP knowledge to a real production incident.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A latency-sensitive Redis cluster (64 GiB RAM) upgraded its kernel config to transparent_hugepage=always and defrag=always. Within hours, p99 latency spikes from 0.4 ms to 45 ms during normal traffic, and RSS jumps by +30 GiB every night during BGSAVE."
              prompt="Which pair of kernel mechanisms explains BOTH the 45 ms p99 stalls and the +30 GiB nightly RSS surge?"
              options={[
                {
                  id: 'a',
                  label: 'SLUB freelist corruption + vmalloc TLB shootdowns',
                  detail: 'Kernel slab allocators do not back Redis user heaps',
                },
                {
                  id: 'b',
                  label: 'Direct buddy compaction (defrag=always) + 2 MiB COW spikes',
                  detail: 'Fragmented order-9 allocations stall faulting threads; every key write copies 2 MiB instead of 4 KiB',
                },
                {
                  id: 'c',
                  label: 'AutoNUMA remote DRAM misses + ZERO_PAGE exhaustion',
                  detail: 'Neither explains a +30 GiB surge exclusively during BGSAVE',
                },
                {
                  id: 'd',
                  label: 'Hardware STLB capacity overflow from 2 MiB huge pages',
                  detail: '2 MiB pages increase TLB reach 512× rather than overflowing it',
                },
              ]}
              correctId="b"
              explanation="With defrag=always, whenever the buddy allocator lacks an order-9 (2 MiB) contiguous block, the faulting Redis thread synchronously blocks in direct compaction migrating movable frames (causing multi-millisecond p99 spikes). During BGSAVE (fork()), writing a single small Redis key inside a shared 2 MiB THP triggers a 2 MiB COW copy (512× amplification!), ballooning RSS. Using defrag=defer+madvise (or 16K/64K mTHP) eliminates both pathologies."
            />
          ),
          terms: ['THP', 'defrag=always', 'direct compaction', 'COW amplification', 'order-9', 'mTHP'],
          notes: (
            <p>
              Note that modern Linux can split a 2 MiB THP into 4 KiB PTEs on COW under certain conditions, yet
              copying/splitting large folios under heavy random writes during <code>BGSAVE</code> remains one of
              the classic production war stories behind Redis’s famous startup warning against{' '}
              <code>transparent_hugepage=always</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
