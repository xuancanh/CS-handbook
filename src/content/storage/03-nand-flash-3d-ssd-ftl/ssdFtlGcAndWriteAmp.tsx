import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, StateTrace } from '@/primitives';

function SsdFtlArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Internal SSD Controller Architecture: Host PCIe NVMe queues, FTL multi-core controller, DRAM L2P map or Host Memory Buffer (HMB), and parallel NAND channels across dies and planes"
    >
      <defs>
        <marker id="ssdArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Host Side */}
      <rect x="14" y="24" width="150" height="172" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="89" y="45" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Host System (OS)
      </text>
      <rect x="26" y="58" width="126" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="89" y="77" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        NVMe SQ/CQ
      </text>
      <text x="89" y="92" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        LBA 0..N (4 KiB)
      </text>

      <rect x="26" y="114" width="126" height="68" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="89" y="133" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--purple)">
        HMB (DRAM-less)
      </text>
      <text x="89" y="148" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        32–64 MiB Host RAM
      </text>
      <text x="89" y="162" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--purple)">
        PCIe DMA L2P Cache
      </text>

      {/* PCIe Arrow */}
      <line x1="164" y1="110" x2="210" y2="110" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#ssdArr)" />
      <text x="187" y="98" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--accent)">
        PCIe Gen4/5
      </text>

      {/* SSD Controller */}
      <rect x="214" y="18" width="268" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="348" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        SSD Controller + FTL Firmware
      </text>

      <rect x="228" y="50" width="240" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="348" y="69" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        L2P Mapping Table (~1 GiB DRAM / 1 TiB)
      </text>
      <text x="348" y="85" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        LBA 42 → (Ch 3, Die 1, Blk 19, Pg 4)
      </text>

      <rect x="228" y="106" width="114" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="285" y="124" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--warn)">
        GC &amp; Wear-Level
      </text>
      <text x="285" y="138" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">
        Greedy / Windowed
      </text>

      <rect x="354" y="106" width="114" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="411" y="124" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        LDPC ECC Engine
      </text>
      <text x="411" y="138" textAnchor="middle" fontSize="7.1" fill="var(--text-secondary)">
        Hard + Soft Read
      </text>

      <rect x="228" y="156" width="240" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="348" y="177" textAnchor="middle" fontSize="7.8" fontWeight="650" fill="var(--text)">
        Write Buffer / PLP Supercaps / Dynamic pSLC Pool
      </text>

      {/* Channel Arrows */}
      <line x1="482" y1="60" x2="528" y2="60" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ssdArr)" />
      <line x1="482" y1="110" x2="528" y2="110" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ssdArr)" />
      <line x1="482" y1="160" x2="528" y2="160" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ssdArr)" />

      {/* Parallel NAND Channels */}
      {[
        { ch: 'Channel 0–3', y: 24, dies: 'Die 0..7 · Plane 0/1' },
        { ch: 'Channel 4–7', y: 84, dies: 'Die 0..7 · Plane 0/1' },
        { ch: 'Channel 8–15', y: 144, dies: 'Die 0..7 · Plane 0/1' },
      ].map((row) => (
        <g key={row.ch}>
          <rect x="534" y={row.y} width="252" height="50" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
          <text x="660" y={row.y + 21} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">
            {row.ch} (ONFI / Toggle DDR)
          </text>
          <text x="660" y={row.y + 38} textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {row.dies} · 4–16 KiB Pages
          </text>
        </g>
      ))}
    </svg>
  );
}

function HmbVsPlpSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Client DRAM-less SSD with Host Memory Buffer (HMB) over PCIe DMA vs Enterprise SSD with full DRAM L2P and Power-Loss Protection (PLP) supercapacitors"
    >
      <defs>
        <marker id="hmbArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="plpArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Client DRAM-less + HMB */}
      <rect x="14" y="14" width="374" height="156" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="201" y="34" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        1. Client DRAM-less SSD: HMB (Host Memory Buffer)
      </text>

      <rect x="28" y="48" width="144" height="72" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="100" y="67" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--purple)">
        Host System RAM
      </text>
      <text x="100" y="83" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">
        32–64 MiB pinned
      </text>
      <text x="100" y="98" textAnchor="middle" fontSize="7" fill="var(--text-secondary)">
        Caches ~32–64 GiB hot L2P
      </text>
      <text x="100" y="111" textAnchor="middle" fontSize="6.8" fill="var(--danger)">
        Miss → 2× NAND read!
      </text>

      <line x1="172" y1="84" x2="216" y2="84" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#hmbArr)" />
      <text x="194" y="75" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="var(--purple)">
        PCIe DMA
      </text>

      <rect x="220" y="48" width="154" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="297" y="67" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
        SSD (No On-Board DRAM)
      </text>
      <text x="297" y="83" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Tiny controller SRAM only
      </text>
      <text x="297" y="98" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Full L2P lives on NAND
      </text>
      <text x="297" y="111" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--warn)">
        Low cost / low idle W
      </text>

      <text x="201" y="150" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Working set &gt; 64 GiB thrashes L2P reads from NAND, spiking random-read tail latency!
      </text>

      {/* Right: Enterprise Full DRAM + PLP */}
      <rect x="412" y="14" width="374" height="156" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="599" y="34" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        2. Enterprise SSD: Full DRAM + PLP Supercapacitors
      </text>

      <rect x="426" y="48" width="126" height="72" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="489" y="67" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)">
        PLP Capacitor Bank
      </text>
      <text x="489" y="83" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">
        10–50 ms Hold-Up
      </text>
      <text x="489" y="98" textAnchor="middle" fontSize="7" fill="var(--text-secondary)">
        Powers rail on sudden
      </text>
      <text x="489" y="111" textAnchor="middle" fontSize="7" fill="var(--text-secondary)">
        AC power loss
      </text>

      <line x1="552" y1="84" x2="592" y2="84" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#plpArr)" />
      <text x="572" y="75" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="var(--ok)">
        Flush
      </text>

      <rect x="596" y="48" width="176" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="684" y="67" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        1 GiB/TiB DRAM + NAND
      </text>
      <text x="684" y="83" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Full L2P always in DRAM (O(1))
      </text>
      <text x="684" y="98" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Flushes dirty L2P deltas +
      </text>
      <text x="684" y="111" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        write buffer safely to NAND
      </text>

      <text x="599" y="150" textAnchor="middle" fontSize="7.5" fill="var(--ok)">
        Zero acknowledged data loss &amp; instant crash-safe recovery on power cut!
      </text>
    </svg>
  );
}

export const ssdFtlGcTopic: Topic = {
  id: 'ssd-ftl-gc-waf',
  number: '3.2',
  title: 'SSD Flash Translation Layer (FTL), Garbage Collection & WAF',
  summary:
    'Understand why the FTL hides erase-before-write behind standard LBAs, derive the 1 GiB/TB L2P DRAM rule vs. Host Memory Buffer (HMB) and PLP supercapacitors, trace GC, and derive WAF vs. Over-Provisioning.',
  status: 'ready',
  sections: [
    {
      id: 'ftl-l2p-and-hmb',
      number: '3.2.1',
      title: 'FTL Architecture, L2P DRAM Sizing & Host Memory Buffer (HMB)',
      depth: 'mechanism',
      summary:
        'See how the FTL abstracts NAND constraints behind 4 KiB LBAs, compute why full L2P mapping consumes 1 GiB DRAM per 1 TB NAND, and compare client HMB against enterprise PLP supercapacitors.',
      terms: ['FTL', 'L2P Table', 'DRAM Cache', 'HMB', 'Host Memory Buffer', 'PPA', 'PLP'],
      slides: [
        {
          id: 'ftl-erase-before-write-abstraction',
          title: 'Why SSDs Need an FTL: Hiding Erase-Before-Write Behind LBAs',
          subtitle: 'The Flash Translation Layer presents normal 4 KiB Logical Block Addresses to the OS while redirecting every overwrite out-of-place.',
          tag: 'Abstraction Layer',
          fragments: 2,
          takeaway:
            'The Flash Translation Layer (FTL) lets filesystems keep writing normal 4 KiB LBAs in place by silently redirecting every update to a fresh erased Physical Page Address (PPA) across parallel NAND channels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SsdFtlArchitectureSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">The Media-to-OS Semantic Gap</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>What the OS Expects:</strong> Filesystems (<code>ext4</code>, <code>XFS</code>) and
                        databases expect a flat array of <strong>4 KiB LBAs (Logical Block Addresses)</strong> that can
                        be overwritten in place anytime.
                      </li>
                      <li>
                        <strong>What Raw NAND Demands:</strong> As Section 3.1 proved, NAND pages cannot overwrite in
                        place, must write sequentially within an open block, and erase only in 4–32 MiB chunks.
                      </li>
                      <li>
                        <strong>The FTL Bridge:</strong> An embedded multi-core controller inside the SSD runs{' '}
                        <strong>FTL (Flash Translation Layer)</strong> firmware to hide all block erases, wear-leveling,
                        and error correction behind standard NVMe/SATA commands!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Out-of-Place Writes &amp; Channel Parallelism</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Out-of-Place Redirect:</strong> When the host overwrites <code>LBA 42</code>, the FTL
                        never touches the old NAND page. It writes the new 4 KiB to a fresh{' '}
                        <strong>PPA (Physical Page Address: Channel, Die, Plane, Block, Page)</strong>, updates{' '}
                        <code>L2P[42]</code>, and marks the old page stale.
                      </li>
                      <li>
                        <strong>8–16 Parallel NAND Channels:</strong> A single NAND die reads at ~20–80 μs, but the FTL
                        stripes requests across <strong>8–16 independent channels × multiple dies and planes</strong>{' '}
                        simultaneously—turning slow chips into 1M–2M IOPS drives!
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
                Walk through the SSD hardware architecture diagram from left to right:
              </p>
              <ol>
                <li>
                  <strong>Host System (left):</strong> The OS kernel submits 4 KiB read/write commands tagged with an
                  integer <strong>LBA (Logical Block Address)</strong> into NVMe Submission/Completion Queues (
                  <code>SQ/CQ</code>) over PCIe Gen4/5 lanes.
                </li>
                <li>
                  <strong>SSD Controller + FTL Firmware (middle):</strong> A dedicated ARM/RISC-V SoC consults its{' '}
                  <strong>L2P (Logical-to-Physical)</strong> table to translate <code>LBA 42</code> into a physical
                  flash coordinate <code>(Channel 3, Die 1, Block 19, Page 4)</code>. Alongside translation, the
                  controller runs <strong>GC (Garbage Collection)</strong>, <strong>Wear-Leveling</strong>, and{' '}
                  <strong>LDPC ECC</strong> encoding/decoding.
                </li>
                <li>
                  <strong>Parallel NAND Channels (right):</strong> Up to 16 independent ONFI / Toggle DDR flash buses
                  operate concurrently. Because the FTL owns the mapping, it can route incoming writes to whichever
                  channel and die are currently idle!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'ftl-and-l2p-sizing',
          title: 'The L2P Mapping Table & the 1 GiB DRAM per 1 TB NAND Rule',
          subtitle: 'Tracking every 4 KiB logical block independently requires a flat index whose DRAM footprint scales linearly with drive capacity.',
          tag: 'Capacity Math',
          fragments: 2,
          takeaway:
            'A 4 KiB-granularity L2P table maps 1 TB / 4 KiB ≈ 2.5 × 10⁸ entries × 4 B = 1 GB (1 GiB DRAM per 1 TiB NAND); mega-capacity 30–60 TB QLC drives cut DRAM 4× by coarsening indirection to 16 KiB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Hand-Calculated L2P Sizing: Why 1 TB NAND Needs ~1 GB DRAM</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem', alignItems: 'center' }}>
                  <div>
                    <MathFormula
                      tex="\text{Entries} = \frac{1\text{ TB}}{4\text{ KiB}} \approx 2.5 \times 10^8\text{ entries} \times 4\text{ B} = 1\text{ GB DRAM}"
                      display
                    />
                  </div>
                  <div>
                    <MathFormula
                      tex="\text{Exact Binary Ratio: } \frac{4\text{ B (32-bit PPA)}}{4,096\text{ B (4 KiB LBA)}} = \frac{1}{1,024} = \frac{1\text{ GiB}}{1\text{ TiB}}"
                      display
                    />
                  </div>
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.35rem', lineHeight: 1.5 }}>
                  <strong>Variables defined:</strong> <span className="mono">4 B</span> = size of one 32-bit Physical
                  Page Address (PPA) entry (addresses up to <span className="mono">2³² × 4 KiB = 16 TiB</span>; 32–64+
                  TB drives use 5–6 B entries or coarser units); <span className="mono">4 KiB</span> = OS logical block
                  unit; <span className="mono">1/1,024</span> = exact L2P metadata overhead ratio (~0.1% of raw capacity,
                  plus ~10–15% extra controller DRAM for write buffers and ECC scratchpads).
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Worked Sizing &amp; The 16 KiB QLC Trade-Off</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>8 TiB Enterprise NVMe SSD:</strong> Needs <span className="mono">8 TiB / 1,024 = 8 GiB</span>{' '}
                        of on-board LPDDR4/5 DRAM just to hold the flat 4 KiB L2P array!
                      </li>
                      <li>
                        <strong>61.44 TB Mega-QLC SSD Problem:</strong> Keeping 4 KiB L2P granularity on a 61.44 TB
                        drive would demand <strong>~60–90 GB of DRAM</strong>—busting both PCB area and thermal budgets!
                      </li>
                      <li>
                        <strong>Coarser 16 KiB Indirection Unit (IU):</strong> Many 30–60+ TB QLC drives map at{' '}
                        <strong>16 KiB</strong> instead of 4 KiB, cutting DRAM 4× (~16 GB)—at the cost of a hidden{' '}
                        <strong>16 KiB Read-Modify-Write (RMW)</strong> if your workload sends unaligned 4 KiB writes!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Why Not Store the L2P Table Only on NAND?</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>The 2× Read Latency Penalty:</strong> Even though the authoritative L2P table must be
                        persisted on NAND for reboots, serving reads directly from NAND-resident L2P turns every 4 KiB
                        host read into <strong>two sequential NAND reads</strong>:
                      </li>
                      <li>
                        <strong>Step 1 (~60 μs):</strong> Read the NAND page containing <code>L2P[LBA]</code> to find
                        the data’s physical address.
                      </li>
                      <li>
                        <strong>Step 2 (~60 μs):</strong> Read the actual user data page—<strong>doubling read
                        latency</strong> and cutting random IOPS in half! Keeping L2P in DRAM makes lookup{' '}
                        <span className="mono">O(1)</span> (~80 ns).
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
                Walk through the L2P sizing math step by step so you can derive it from memory in any systems review:
              </p>
              <ol>
                <li>
                  Suppose a <strong>1 TB</strong> SSD exports <strong>4 KiB</strong> logical blocks. Dividing capacity by
                  block size gives <MathFormula tex="10^{12}\text{ B} / 4,096\text{ B} \approx 2.44 \times 10^8" />{' '}
                  (commonly rounded to <MathFormula tex="2.5 \times 10^8" />) logical blocks.
                </li>
                <li>
                  Each entry stores one 4-byte (32-bit) Physical Page Address (PPA). Multiplying{' '}
                  <MathFormula tex="2.5 \times 10^8 \times 4\text{ B} = 10^9\text{ B} = 1\text{ GB}" /> (or in binary,{' '}
                  <code>4 B / 4,096 B = 1 / 1,024 ⇒ 1 GiB DRAM per 1 TiB NAND</code>).
                </li>
                <li>
                  Notice the systems consequence on ultra-dense QLC SSDs (30.72 TB / 61.44 TB): vendors raise the FTL
                  mapping unit from 4 KiB to <strong>16 KiB</strong> to shrink the DRAM footprint 4×. If you run a
                  4 KiB random-write OLTP database on a 16 KiB-IU QLC drive, every 4 KiB update forces the SSD to read
                  the surrounding 16 KiB, splice 4 KiB, and write 16 KiB out-of-place—a 4× hidden RMW tax!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'hmb-vs-enterprise-plp',
          title: 'Client HMB vs. Enterprise PLP Supercapacitors',
          subtitle: 'DRAM-less consumer SSDs borrow host RAM over PCIe DMA; enterprise SSDs pair full DRAM with supercapacitors to survive sudden power cuts.',
          tag: 'Client vs. Enterprise',
          fragments: 2,
          takeaway:
            'DRAM-less NVMe drives borrow 32–64 MiB of host RAM via Host Memory Buffer (HMB) over PCIe DMA (fast only inside a ~64 GiB hot set), while enterprise SSDs protect dirty DRAM L2P and write buffers with PLP supercapacitors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <HmbVsPlpSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">DRAM-Less Client SSDs: Host Memory Buffer (HMB)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Why Remove On-Board DRAM?</strong> Budget M.2 laptop/client SSDs drop the DRAM chip to
                        cut bill-of-materials cost, board space, and idle battery draw.
                      </li>
                      <li>
                        <strong>NVMe 1.2+ HMB over PCIe DMA:</strong> At boot, the SSD controller asks the OS NVMe driver
                        to pin a small slice of <strong>host system RAM (typically 32–64 MiB)</strong> and reads/writes
                        hot L2P entries into it directly via PCIe DMA.
                      </li>
                      <li>
                        <strong>The 64 GiB Working-Set Cliff:</strong> By the 1:1,024 rule, 64 MiB of HMB caches L2P
                        entries for only <strong>~64 GiB</strong> of hot data! Beyond 64 GiB, random reads miss HMB and
                        stall on extra NAND L2P lookups!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Enterprise Power-Loss Protection (PLP) Supercaps</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>The Volatile-DRAM Trap:</strong> On every write, an enterprise SSD updates its{' '}
                        <strong>DRAM write buffer</strong> and <strong>DRAM L2P table</strong> first, flushing
                        checkpoints to NAND periodically.
                      </li>
                      <li>
                        <strong>What Happens Without PLP:</strong> A sudden rack power cut wipes dirty DRAM L2P deltas
                        and un-flushed write buffers—either corrupting acknowledged <code>fsync()</code> writes or
                        forcing a minutes-long NAND header scan on reboot!
                      </li>
                      <li>
                        <strong>How PLP Saves Data:</strong> Tantalum/polymer <strong>supercapacitor banks</strong> hold
                        drive voltage alive for <strong>10–50 ms</strong> after AC drops—just enough energy to flush
                        all dirty write buffers and L2P journals safely to NAND!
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
                Walk through the two halves of the diagram to contrast client and datacenter SSD engineering:
              </p>
              <ul>
                <li>
                  <strong>Left (Client DRAM-less + HMB):</strong> Great for a laptop whose active OS/browser/game
                  working set easily fits inside 32–64 GiB—HMB keeps latency close to a DRAM-equipped drive at zero
                  extra silicon cost. Put that same DRAM-less HMB drive under a 500 GiB random-read database index,
                  however, and HMB misses constantly, forcing 2× NAND reads per request and collapsing random IOPS.
                </li>
                <li>
                  <strong>Right (Enterprise DRAM + PLP):</strong> Datacenter NVMe drives include the full 1 GiB/TiB DRAM
                  <em>plus</em> an array of physical PLP capacitors lining the PCB. Enterprise firmware even runs
                  periodic <strong>capacitance health self-tests</strong>—if a capacitor degrades with age, the drive
                  drops its volatile write cache into safe write-through mode and raises a SMART warning so an{' '}
                  <code>fsync()</code> write is never silently lost!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'gc-waf-op-trim',
      number: '3.2.2',
      title: 'Garbage Collection, Write Amplification (WA), OP, TRIM & SLC Cliffs',
      depth: 'internals',
      summary:
        'Trace out-of-place GC victim selection (greedy vs. windowed), derive Write Amplification vs. Over-Provisioning with every variable defined, and master TRIM/DEALLOCATE and pSLC cache cliffs.',
      terms: ['Garbage Collection', 'Write Amplification', 'Over-Provisioning', 'Greedy GC', 'TRIM', 'DEALLOCATE', 'SLC Cache'],
      slides: [
        {
          id: 'gc-out-of-place-trace',
          title: 'Trace: Out-of-Place Copy-on-Write & Background Garbage Collection',
          subtitle: 'Because NAND pages cannot overwrite in place, every LBA update creates stale garbage that GC must eventually sweep.',
          tag: 'FTL State Machine',
          visual: (
            <StateTrace
              title="LBA 42 Overwrite → Invalid Page → Greedy GC Victim Reclamation"
              columns={['FTL Subsystem', 'Physical Block #3', 'L2P & Free Pool']}
              steps={[
                {
                  label: '1. Initial Valid Write (LBA 42)',
                  status: 'normal',
                  summary: 'Host writes 4 KiB to LBA 42; FTL allocates next free page (Block 3, Page 2).',
                  state: {
                    'Blk 3 Pages': '[LBA40:V, LBA41:V, LBA42:V, LBA43:V]',
                    'L2P[42]': 'Blk 3, Pg 2',
                    'Free Pool': '120 free pages remaining',
                  },
                },
                {
                  label: '2. Host Overwrites LBA 42',
                  status: 'normal',
                  summary: 'FTL writes new payload to active Block 7 Page 0, atomically flips L2P[42], and marks Blk 3 Pg 2 INVALID.',
                  state: {
                    'Blk 3 Pages': '[LBA40:V, LBA41:V, INVALID, LBA43:V]',
                    'L2P[42]': 'Blk 7, Pg 0 (new!)',
                    'Free Pool': '119 free pages remaining',
                  },
                },
                {
                  label: '3. Free Pool Low → GC Picks Victim Blk 3',
                  status: 'fault',
                  summary: 'GC (Garbage Collection) selects Block 3 (say 1 valid page left, 3 invalid), copies the 1 valid page to Block 7, and updates L2P.',
                  state: {
                    'Blk 3 Pages': '[COPIED->Blk7, INVALID, INVALID, INVALID]',
                    'L2P[40]': 'Moved to Blk 7, Pg 1 (+1 GC Write!)',
                    'Write Amp': 'Extra internal NAND page write incurred!',
                  },
                },
                {
                  label: '4. Block Erase Complete',
                  status: 'ok',
                  summary: 'Controller applies ~20 V substrate pulse to erase entire Block 3 (~3 ms), returning 4 free pages.',
                  state: {
                    'Blk 3 Pages': '[FREE, FREE, FREE, FREE] (P/E += 1)',
                    'L2P[40..43]': 'All live entries safely relocated',
                    'Free Pool': '123 free pages (+3 net reclaimed)',
                  },
                },
              ]}
            />
          ),
          terms: ['Out-of-Place Update', 'Victim Block', 'GC Copy', 'Block Erase'],
          notes: (
            <>
              <p>
                Step through all four stages of <strong>Garbage Collection (GC)</strong> in the trace above:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Initial Write):</strong> <code>LBA 42</code> lands on Block 3, Page 2 alongside neighbor
                  pages <code>LBA 40, 41, 43</code>. All four pages are marked <strong>Valid (V)</strong>.
                </li>
                <li>
                  <strong>Step 2 (Overwrite):</strong> The OS overwrites <code>LBA 42</code>. Because NAND cannot
                  overwrite in place, the FTL writes the updated 4 KiB to active open Block 7, flips{' '}
                  <code>L2P[42]</code> in DRAM, and marks Block 3 Page 2 as <strong>INVALID</strong> (dead garbage).
                  Notice that those 4 KiB of garbage cannot be reused individually!
                </li>
                <li>
                  <strong>Step 3 (Victim Selection &amp; Valid-Page Copy):</strong> When the free erased-page pool runs
                  low, GC selects a closed victim block (Block 3), copies every still-valid page out to Block 7, and
                  updates <code>L2P</code>. Every valid page copied here is an extra internal NAND write the host never
                  asked for—creating <strong>Write Amplification (WAF &gt; 1)</strong>!
                </li>
                <li>
                  <strong>Step 4 (Block Erase):</strong> Once Block 3 holds zero valid pages, the controller issues a
                  ~3 ms block erase, incrementing Block 3’s P/E cycle count and returning 4 clean free pages.
                </li>
              </ol>
              <p>
                Notice two competing victim-selection policies: <strong>Greedy GC</strong> always picks the block with the{' '}
                <em>fewest valid pages</em> (minimizing immediate copy cost), whereas{' '}
                <strong>Windowed / d-choice GC</strong> (sampling <em>d</em> random blocks and picking the lowest valid
                count) or <strong>Cost-Benefit / Age-aware GC</strong> avoids copying hot blocks prematurely and keeps
                P/E wear-leveling balanced across cold blocks!
              </p>
            </>
          ),
        },
        {
          id: 'waf-op-derivation',
          title: 'Write Amplification Factor (WAF) & Over-Provisioning (OP) Math',
          subtitle: 'Why reserving 28% hidden spare flash slashes random-write WAF from ~6× down to ~2×.',
          tag: 'Formal Derivation',
          fragments: 1,
          takeaway:
            'WAF = (W_host + W_GC) / W_host = 1 / (1 − v); raising spare Over-Provisioning OP = (T − U) / U lowers valid fraction v in victim blocks, slashing random-write WAF from ~5× (7% OP) to ~2.1× (28% OP).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Formula Variables Defined Inline</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <div style={{ minWidth: 0 }}>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                      <li><strong><span className="mono">WAF</span>:</strong> Write Amplification Factor (<span className="mono">≥ 1.0</span>; lower is better).</li>
                      <li><strong><span className="mono">W_host</span>:</strong> Logical bytes written by the host OS.</li>
                      <li><strong><span className="mono">W_GC</span>:</strong> Extra live bytes copied internally by GC.</li>
                      <li><strong><span className="mono">v</span>:</strong> Valid-page fraction inside the GC victim block (<span className="mono">0 ≤ v &lt; 1</span>).</li>
                    </ul>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                      <li><strong><span className="mono">T</span>:</strong> Total physical raw NAND capacity (e.g., <span className="mono">1 TiB = 1,024 GiB</span>).</li>
                      <li><strong><span className="mono">U</span>:</strong> User-visible logical capacity exported to OS (e.g., <span className="mono">800 GiB</span>).</li>
                      <li><strong><span className="mono">OP</span>:</strong> Over-Provisioning ratio <span className="mono">= (T − U) / U</span> (spare / user).</li>
                      <li><strong><span className="mono">u</span>:</strong> Drive utilization fraction <span className="mono">= U / T = 1 / (1 + OP)</span>.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Derivation
                  title="Deriving Steady-State Write Amplification vs. Over-Provisioning"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Definition of Write Amplification Factor (WAF)',
                      tex: '\\text{WAF} = \\frac{\\text{Bytes Written to NAND}}{\\text{Bytes Written by Host}} = \\frac{W_{\\text{host}} + W_{\\text{GC}}}{W_{\\text{host}}}',
                      note: 'Sequential streaming writes invalidate whole blocks together (v → 0, W_GC → 0, WAF ≈ 1.0). Uniform random 4 KiB writes scatter invalidations evenly across every block.',
                    },
                    {
                      label: 'Relating WAF to Victim Block Valid Fraction v',
                      tex: '\\text{Reclaiming } 1 \\text{ block frees } (1 - v) \\text{ host slots} \\implies \\text{WAF} = \\frac{1}{1 - v}',
                      note: 'Suppose a victim block has v = 75% valid pages. GC copies 0.75 blocks of live data just to free 0.25 blocks of invalid garbage for new host writes: WAF = 1 / (1 − 0.75) = 4.0×!',
                    },
                    {
                      label: 'Over-Provisioning Ratio (OP) & Utilization u',
                      tex: '\\text{OP} = \\frac{T - U}{U}, \\qquad u = \\frac{U}{T} = \\frac{1}{1 + \\text{OP}}',
                      note: 'A "1 TB" (1,000 GB) drive actually ships with 1 TiB = 1,024 GiB (1,099.5 GB) of raw NAND—yielding ~7.4% baseline consumer OP (vs. 28% enterprise OP, e.g., 800 GB exported on 1,024 GiB raw)!',
                    },
                    {
                      label: 'Steady-State Greedy GC Scaling (Uniform Random Writes)',
                      tex: '\\text{WAF}_{\\text{greedy}} \\approx 1 + \\frac{1}{2 \\cdot \\text{OP}} \\;(\\text{or } \\frac{1}{2\\,\\text{OP}} \\text{ at tiny OP}) \\implies 7\\%\\text{ OP} \\approx 4\\text{–}7\\times,\\; 28\\%\\text{ OP} \\approx 2.1\\times',
                      note: 'Desnoyers / Hu et al. steady-state greedy-GC analysis proves why enterprise SSDs reserve 28% OP: cutting WAF ~3× simultaneously triples steady-state random write IOPS and triples effective P/E lifespan!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step derivation carefully using the variable legend at the top of the slide:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (WAF Definition):</strong> Every host byte written (<MathFormula tex="W_{\text{host}}" />)
                  plus every internal valid byte relocated by GC (<MathFormula tex="W_{\text{GC}}" />) wears out the
                  NAND cells. Ideal sequential streaming keeps <MathFormula tex="W_{\text{GC}} \approx 0" />, so{' '}
                  <code>WAF ≈ 1.0×</code>.
                </li>
                <li>
                  <strong>Step 2 (Why <MathFormula tex="1/(1-v)" /> Explodes):</strong> If a victim block is{' '}
                  <code>v = 75%</code> full of valid pages, erasing it only nets <code>1 − 0.75 = 25%</code> of a
                  block’s worth of free space for host writes, while paying 1 full block erase + 0.75 block of GC
                  copies: <code>WAF = 1 / 0.25 = 4.0×</code>! At <code>v = 90%</code>, <code>WAF = 10×</code>!
                </li>
                <li>
                  <strong>Steps 3–4 (Why 28% Enterprise OP Wins):</strong> Notice why an enterprise SSD sold as
                  &ldquo;3.2 TB&rdquo; often holds the exact same <code>4 TiB</code> of raw NAND silicon as a
                  &ldquo;3.84 TB&rdquo; read-intensive model: reserving <code>28% OP</code> drops uniform random-write
                  victim fullness <code>v</code> dramatically, lowering WAF from <code>4–7×</code> (at 7% OP) down to{' '}
                  <code>~2.1×</code>!
                </li>
              </ol>
              <Callout kind="production" title="User-Enforced OP via Partition Sizing or Namespace Size">
                If you deploy consumer or read-intensive 7% OP NVMe SSDs under write-heavy databases or Ceph WALs, you
                can create the same effect yourself: leave 20–25% of the drive <strong>unpartitioned (never written
                since blkdiscard)</strong>, and the FTL automatically uses that empty flash as free Over-Provisioning!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Analytic Modeling of SSD Write Performance',
              authors: 'Peter Desnoyers',
              venue: 'ACM SYSTOR / TOS',
              year: 2012,
            },
            {
              label: 'Write Amplification Analysis in Flash-Based Solid State Drives',
              authors: 'Xiao-Yu Hu, Evangelos Eleftheriou, Robert Haas, Ilias Iliadis, Roman Pletka',
              venue: 'IBM / SYSTOR',
              year: 2009,
            },
          ],
        },
        {
          id: 'trim-and-slc-cliff',
          title: 'TRIM / DEALLOCATE & The pSLC Write-Cache Exhaustion Cliff',
          subtitle: 'Why deleted OS files still trigger SSD garbage collection unless TRIM tells the FTL—and why TLC/QLC drives drop 10× mid-copy.',
          tag: 'Performance Cliffs',
          fragments: 2,
          takeaway:
            'Without TRIM (NVMe DEALLOCATE), deleted files stay marked VALID in the FTL forever and bloat WAF; meanwhile, dynamic pSLC caching masks slow TLC/QLC programming until sustained writes exhaust the pool and trigger a 5×–20× write cliff.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    TRIM (SATA) / DEALLOCATE (NVMe) / UNMAP (SCSI)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>The Filesystem Semantic Gap:</strong> When you run <code>rm -rf</code> on a 500 GB file in
                      Linux, the filesystem clears its inode bitmap in metadata—it does <em>not</em> overwrite or erase
                      the 500 GB of data LBAs!
                    </li>
                    <li>
                      <strong>Without TRIM:</strong> The SSD’s FTL still believes all 131 million 4 KiB pages of that
                      deleted file are <strong>VALID</strong> live data and faithfully copies dead bytes during every GC
                      cycle, starving Over-Provisioning!
                    </li>
                    <li>
                      <strong>With TRIM / DEALLOCATE / <code>fstrim</code>:</strong> The host sends LBA range hints → the
                      FTL clears L2P entries and marks physical pages <strong>INVALID</strong> immediately, collapsing
                      GC work and restoring free OP!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Dynamic pSLC Write-Cache Exhaustion Cliff
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>What Is pSLC (Pseudo-SLC)?</strong> Native 4-bit QLC writes are slow (~100–250 MB/s). So
                      controller firmware temporarily programs empty free blocks in fast <strong>1-bit pSLC mode</strong>{' '}
                      (storing 1 bit per cell instead of 4 = 4× less capacity per block, ~3,000–6,000 MB/s burst!).
                    </li>
                    <li>
                      <strong>Why the Pool Shrinks as the Drive Fills:</strong> <em>Dynamic</em> pSLC borrows unused free
                      blocks. When a drive is 75% full, very few free blocks remain to run as pSLC!
                    </li>
                    <li>
                      <strong>The 20× Folding Cliff:</strong> Once the pSLC buffer fills mid-copy, incoming writes must
                      simultaneously fold pSLC→QLC <em>while</em> programming direct QLC and running GC—plunging speed
                      from <strong>5,000 MB/s to 80–160 MB/s</strong>!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Both panels explain why a real-world SSD can feel lightning-fast on day one and crawl months later:
              </p>
              <ol>
                <li>
                  <strong>TRIM / DEALLOCATE Hygiene (Left):</strong> Notice that SATA calls the command{' '}
                  <code>TRIM</code>, NVMe calls it <code>DEALLOCATE</code> (Dataset Management), and SCSI/SAS calls it{' '}
                  <code>UNMAP</code>—all three inform the FTL which LBAs the filesystem no longer needs. Why did{' '}
                  <code>mount -o discard</code> (synchronous inline TRIM on every <code>unlink()</code>) fall out of
                  favor compared to scheduled <code>fstrim.timer</code>? Because on many SSDs, synchronous{' '}
                  <code>DEALLOCATE</code> commands serialize internal L2P table updates and spike foreground read{' '}
                  <code>p99</code> latency! Periodic batched <code>fstrim</code> (or Linux <code>discard=async</code>{' '}
                  in modern XFS/ext4/Btrfs) amortizes L2P invalidation smoothly.
                </li>
                <li>
                  <strong>The pSLC Illusion (Right):</strong> Consumer benchmarks often measure Fresh-Out-of-Box (FOB)
                  bursts inside the 1-bit <strong>pSLC</strong> cache. In production, sustained writes larger than the
                  remaining dynamic pSLC pool hit the folding wall—always evaluate enterprise drives on{' '}
                  <strong>SNIA PTS preconditioned steady-state</strong> write throughput instead.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-waf-op-slc',
          title: 'Retrieval Check: Over-Provisioning WAF & pSLC Cache Cliffs',
          subtitle: 'Predict how OP, TRIM, and pSLC exhaustion reshape steady-state NVMe write throughput.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 2 TB consumer QLC NVMe SSD (7% factory OP) receives a 400 GB continuous database restore when the drive is already 70% full. For the first 40 GB, writes fly at 3,200 MB/s; then throughput plunges abruptly to 110 MB/s for the remaining 360 GB."
              prompt="What caused the 3,200 MB/s → 110 MB/s collapse, and what architectural change improves steady-state random write endurance?"
              options={[
                {
                  id: 'a',
                  label: 'PCIe lanes downshifted from x4 to x1 due to TRIM overhead; switching to DRAM-less HMB doubles steady speed',
                  detail: 'HMB accelerates sustained QLC writes',
                },
                {
                  id: 'b',
                  label: 'The drive exhausted its dynamic pSLC burst cache (shrunk by 70% fill) and fell back to direct QLC programming + concurrent SLC-to-QLC folding/GC; increasing Over-Provisioning (e.g., 28% OP on TLC) slashes steady-state WAF and avoids QLC fold cliffs',
                  detail: 'Dynamic pSLC shrinks as drive fills; folding + direct QLC + high-WAF GC drops speeds 20×+',
                },
                {
                  id: 'c',
                  label: 'The SSD’s L2P DRAM table overflowed after 40 GB and switched to LTO linear serpentine writes',
                  detail: 'L2P tables spill after 40 GB',
                },
                {
                  id: 'd',
                  label: 'Read Disturb locked all NAND channels once 70% of blocks reached 100 P/E cycles',
                  detail: 'Read disturb caps writes at 110 MB/s',
                },
              ]}
              correctId="b"
              explanation="Consumer TLC/QLC drives use dynamic pSLC caching—borrowing free blocks to absorb bursts at 1-bit SLC speed. At 70% drive fill, far fewer free blocks remain for pSLC, so after ~40 GB the buffer fills and the controller must simultaneously fold pSLC data to 4-bit QLC, run GC with high WAF (only 7% OP), and program QLC pages directly—collapsing speed to ~110 MB/s. Enterprise TLC drives with 28% OP sustain high steady-state performance without QLC cliffs."
            />
          ),
          terms: ['pSLC Cache', 'QLC Folding', 'Over-Provisioning', 'WAF'],
          notes: (
            <>
              <p>
                Connect the numbers in the scenario back to the formulas from this section:
              </p>
              <ul>
                <li>
                  <strong>First 40 GB at 3,200 MB/s:</strong> The drive was 70% full, leaving ~600 GB of physical free
                  space—which in 1-bit pSLC mode (4× less dense than 4-bit QLC) can buffer at most ~150 GB minus
                  reserve OP, shrinking further as GC blocks are reserved (~40 GB burst budget).
                </li>
                <li>
                  <strong>Remaining 360 GB at 110 MB/s:</strong> Once pSLC filled, the SSD had to simultaneously fold
                  pSLC blocks into 4-bit QLC, run greedy GC at only 7% OP (high WAF ~4–7×), and absorb direct QLC
                  ISPP writes. Always read SSD datasheets for{' '}
                  <strong>steady-state sustained random 4 KiB write IOPS</strong> (SNIA PTS preconditioned), never
                  fresh-out-of-box pSLC burst numbers!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
