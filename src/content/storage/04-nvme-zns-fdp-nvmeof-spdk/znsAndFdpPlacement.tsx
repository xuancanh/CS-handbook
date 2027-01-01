import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart, SequenceDiagram } from '@/primitives';

function ZnsVsFdpSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Standard Block SSD mixed-lifetime garbage collection versus Zoned Namespaces (ZNS) append-only zones versus Flexible Data Placement (FDP) Reclaim Unit Handles"
    >
      {/* Column 1: Standard FTL */}
      <rect x="12" y="10" width="256" height="224" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="140" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        1. Standard FTL (Unhinted)
      </text>
      <text x="140" y="45" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Log-on-Log GC Amplification (WAF ≈ 3.0×)
      </text>
      <rect x="28" y="58" width="224" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="140" y="74" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
        Erase Block #0 (Mixed Lifetimes!)
      </text>
      {[
        { lbl: 'Hot', x: 38, bg: 'var(--danger-soft)', bd: 'var(--danger)' },
        { lbl: 'Cold', x: 90, bg: 'var(--accent-soft)', bd: 'var(--accent)' },
        { lbl: 'Hot', x: 142, bg: 'var(--danger-soft)', bd: 'var(--danger)' },
        { lbl: 'Cold', x: 194, bg: 'var(--accent-soft)', bd: 'var(--accent)' },
      ].map((p, idx) => (
        <g key={idx}>
          <rect x={p.x} y="84" width="44" height="34" rx="4" fill={p.bg} stroke={p.bd} />
          <text x={p.x + 22} y="105" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
            {p.lbl}
          </text>
        </g>
      ))}
      <text x="140" y="150" textAnchor="middle" fontSize="8" fill="var(--danger)">
        Hot pages die quickly → GC must copy
      </text>
      <text x="140" y="164" textAnchor="middle" fontSize="8" fill="var(--danger)">
        surviving Cold pages over &amp; over!
      </text>
      <text x="140" y="192" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Needs 7–28% hidden Over-Provisioning
      </text>
      <text x="140" y="212" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        GC spikes p99.9 tail latency!
      </text>

      {/* Column 2: ZNS */}
      <rect x="282" y="10" width="256" height="224" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="410" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        2. Zoned Namespaces (ZNS)
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Host-Managed Zones (WAF ≈ 1.05×)
      </text>
      <rect x="298" y="58" width="224" height="33" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="410" y="78" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        Zone 0 (Hot Only) → Write Ptr → Zone Reset
      </text>
      <rect x="298" y="98" width="224" height="33" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="410" y="118" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">
        Zone 1 (Cold SST) → Zone Append (no lock)
      </text>
      <text x="410" y="150" textAnchor="middle" fontSize="8" fill="var(--accent)">
        No device GC! Entire zone resets at once.
      </text>
      <text x="410" y="164" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Cuts SSD DRAM &amp; OP (~0% device OP)
      </text>
      <text x="410" y="192" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Trade-off: Must rewrite app/FS to append-only
      </text>
      <text x="410" y="212" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--accent)">
        Ideal for RocksDB, F2FS, Btrfs, Ceph
      </text>

      {/* Column 3: FDP */}
      <rect x="552" y="10" width="256" height="224" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="680" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        3. Flexible Data Placement (FDP)
      </text>
      <text x="680" y="45" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Standard LBAs + Placement ID (WAF ≈ 1.05×)
      </text>
      <rect x="568" y="58" width="224" height="33" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="680" y="78" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Write(LBA, PID=0) → RUH 0 (Hot RU)
      </text>
      <rect x="568" y="98" width="224" height="33" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="680" y="118" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Write(LBA, PID=1) → RUH 1 (Cold RU)
      </text>
      <text x="680" y="150" textAnchor="middle" fontSize="8" fill="var(--ok)">
        Controller routes PIDs to separate RUs!
      </text>
      <text x="680" y="164" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Zero append-only constraint; backward-compat
      </text>
      <text x="680" y="192" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fallback: still works on non-FDP hosts
      </text>
      <text x="680" y="212" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        Adopted at Meta (CacheLib) &amp; hyperscalers
      </text>
    </svg>
  );
}

export const znsAndFdpPlacementTopic: Topic = {
  id: 'zns-and-fdp-placement',
  number: '4.2',
  title: 'Namespaces, Streams, ZNS & Flexible Data Placement (FDP)',
  summary:
    'Eliminating log-on-log write amplification: NVMe Namespaces and Streams, Zoned Namespaces (ZNS) with Zone Append, and NVMe FDP Reclaim Unit Handles cutting WAF toward 1.05x.',
  status: 'ready',
  sections: [
    {
      id: 'namespaces-zns-and-fdp',
      number: '4.2.1',
      title: 'Zoned Namespaces (ZNS) vs. Flexible Data Placement (FDP)',
      depth: 'mechanism',
      summary:
        'Why standard block FTLs suffer 3x write amplification, how ZNS exposes append-only erase zones, and how FDP achieves WAF ≈ 1.05x via Placement IDs without breaking standard block I/O.',
      terms: ['Log-on-Log', 'WAF', 'Namespaces', 'NVMe Streams', 'ZNS', 'Zone Append', 'FDP', 'RUH', 'PID'],
      slides: [
        {
          id: 'log-on-log-and-zns-vs-fdp',
          title: 'Breaking the "Log-on-Log" Write Amplification Curse',
          subtitle: 'When an LSM-tree like RocksDB runs atop an unhinted block FTL, two garbage collectors fight—and every term defined on canvas.',
          tag: 'Placement Primer',
          fragments: 2,
          takeaway:
            'Both ZNS and FDP eliminate FTL lifetime mixing (WAF 3.0× → ~1.05×): ZNS exposes append-only erase zones (zero device FTL DRAM/OP), while FDP accepts standard random LBAs tagged with a Placement Identifier (PID).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ZnsVsFdpSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Why Log-on-Log Fails (Core Vocabulary)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>LSM-tree &amp; RocksDB:</strong> Databases using a <strong>Log-Structured Merge-tree (LSM-tree)</strong>{' '}
                        (like <strong>RocksDB</strong>) write short-lived Write-Ahead Logs (WALs) alongside long-lived
                        compacted SSTable files sequentially.
                      </li>
                      <li>
                        <strong>Log-on-Log Mismatch:</strong> Because an unhinted SSD <strong>FTL (Flash Translation Layer)</strong>{' '}
                        cannot see application lifetimes, it packs Hot WAL pages and Cold SSTables into the same NAND erase
                        block—creating a second, conflicting garbage collector inside the drive!
                      </li>
                      <li>
                        <strong>WAF (Write Amplification Factor):</strong>{' '}
                        <span className="mono">Physical NAND Writes ÷ Host Logical Writes</span>. Ideal is <code>1.0×</code>;
                        log-on-log mixing inflates WAF to <code>2.5×–4.0×</code>.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Namespaces, ZNS &amp; FDP Defined</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Namespaces &amp; Streams:</strong> <strong>NVMe Namespaces</strong> partition an SSD into
                        isolated LBA ranges (<code>nvme0n1</code>, <code>n2</code>); legacy <strong>NVMe 1.3 Streams</strong>{' '}
                        offered coarse Stream IDs without guaranteeing separate erase units.
                      </li>
                      <li>
                        <strong>ZNS (Zoned Namespaces) &amp; Zone Append:</strong> Splits the SSD into large sequential-write
                        zones matching physical erase blocks; multiple writers use lockless <strong>Zone Append</strong> and
                        bulk <code>Zone Reset</code>.
                      </li>
                      <li>
                        <strong>FDP (Flexible Data Placement):</strong> Keeps normal random-LBA writes while tagging each
                        write with a <strong>PID (Placement Identifier)</strong> that routes to an isolated{' '}
                        <strong>RUH (Reclaim Unit Handle)</strong>.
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
                Walk across the three columns of the diagram from left to right to see the architectural progression:
              </p>
              <ol>
                <li>
                  <strong>Column 1 (Standard FTL — Red):</strong> Look inside <code>Erase Block #0</code>. Hot cache/WAL
                  pages and Cold RocksDB SSTable pages are interleaved sequentially by arrival order. Minutes later, the
                  Hot pages are overwritten and marked invalid—but the SSD cannot erase a block until those surviving
                  Cold pages are copied elsewhere, driving <strong>WAF (Write Amplification Factor)</strong> toward 3×
                  and spiking <code>p99.9</code> latency during Garbage Collection (GC).
                </li>
                <li>
                  <strong>Column 2 (ZNS — Blue):</strong> The host explicitly places Hot writes in <code>Zone 0</code>{' '}
                  and Cold SSTables in <code>Zone 1</code>. When Hot data expires, the host issues a single{' '}
                  <code>Zone Reset</code> with zero device-side GC copying!
                </li>
                <li>
                  <strong>Column 3 (FDP — Green):</strong> Standard random-LBA software keeps working unchanged, simply
                  attaching <code>PID=0</code> (Hot) or <code>PID=1</code> (Cold) so the SSD controller steers them into
                  separate physical Reclaim Units via <strong>RUH 0</strong> and <strong>RUH 1</strong>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'worked-waf-comparison',
          title: 'Worked Comparison: Conventional FTL (3.0× WAF) vs. ZNS / FDP (~1.05× WAF)',
          subtitle: 'Trace 100 GiB of mixed hot/cold application writes to see why lifetime isolation cuts flash wear nearly 3×.',
          tag: 'Worked WAF Math',
          fragments: 2,
          takeaway:
            'Under a mixed 50% hot / 50% cold workload, a conventional FTL copies stranded cold pages repeatedly (100 GiB → 300 GiB NAND writes = 3.0× WAF), whereas ZNS/FDP isolate streams cleanly (100 GiB → ~105 GiB = ~1.05× WAF).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Observed Device Write Amplification Factor (WAF — Mixed Hot Cache + Cold SSTable Workload)"
                allowScaleToggle={false}
                defaultScale="linear"
                items={[
                  { label: 'Conventional Block FTL (7% OP)', sublabel: 'Hot + Cold mixed inside erase blocks', value: 3.0, displayValue: '3.0× WAF', tone: 'danger' },
                  { label: 'ZNS (RocksDB ZenFS)', sublabel: 'Append-only zones + Zone Reset', value: 1.04, displayValue: '1.04× WAF', tone: 'accent' },
                  { label: 'FDP (Meta CacheLib / RocksDB)', sublabel: 'PID → isolated Reclaim Unit Handles', value: 1.05, displayValue: '~1.05× WAF', tone: 'ok' },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Conventional Block FTL (WAF = 3.0×)
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Host writes <strong>100 GiB</strong> (<span className="mono">50 GiB</span> Hot 10-min TTL +{' '}
                      <span className="mono">50 GiB</span> Cold 12-hr SSTables) into an SSD with 7% Over-Provisioning (OP):
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>Hot &amp; Cold interleave in shared erase blocks; when Hot dies, ~67% of each victim block is still valid Cold data.</li>
                      <li>Greedy GC copies those surviving Cold pages repeatedly across reclaim cycles: <strong>+200 GiB extra GC writes</strong>.</li>
                    </ul>
                    <div style={{ marginTop: '0.45rem' }}>
                      <MathFormula tex="\text{WAF}_{\text{FTL}} = \frac{100 + 200\text{ GiB}}{100\text{ GiB}} = 3.0\times" />
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      ZNS / FDP Stream Isolation (WAF ≈ 1.05×)
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Exact same <strong>100 GiB</strong> workload, routed by Zone (ZNS) or <code>PID=0/1</code> (FDP):
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>Hot writes land strictly in Hot Zones/RUH 0; Cold SSTables land strictly in Cold Zones/RUH 1.</li>
                      <li>When Hot expires, ~95–100% of its erase unit is already dead—only <strong>~5 GiB</strong> of edge pages need copying.</li>
                    </ul>
                    <div style={{ marginTop: '0.45rem' }}>
                      <MathFormula tex="\text{WAF}_{\text{ZNS/FDP}} = \frac{100 + 5\text{ GiB}}{100\text{ GiB}} = 1.05\times" />
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two worked boxes side-by-side. Notice why Write Amplification directly translates to
                hardware cost and tail latency:
              </p>
              <ul>
                <li>
                  <strong>Endurance &amp; TCO:</strong> At <code>WAF = 3.0×</code>, writing 100 GiB from your application
                  burns <strong>300 GiB</strong> of precious TLC/QLC NAND Program/Erase (P/E) endurance cycles. Cutting
                  WAF to <code>1.05×</code> extends flash lifetime by <code>3.0 / 1.05 ≈ 2.86×</code> (or lets fleets
                  replace expensive high-DWPD enterprise SSDs with cheaper read-intensive / QLC drives).
                </li>
                <li>
                  <strong>Over-Provisioning (OP) vs. Placement:</strong> Conventional enterprise drives hide 28% extra
                  spare flash (OP) just to soften mixed-block GC—sacrificing raw capacity you paid for. ZNS and FDP
                  achieve even lower WAF without hiding 28% of the drive!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'zns-zone-append-intern',
          title: 'ZNS Zone State Machine & Lockless Zone Append',
          subtitle: 'Why standard sequential writes serialize on a host write-pointer lock, and how Zone Append fixes it.',
          tag: 'ZNS Internals',
          fragments: 1,
          takeaway:
            'Zone Append lets multiple threads submit parallel writes to the same open zone without locking the write pointer: the SSD assigns the exact offset and returns it in CQE DW0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="ZNS Lockless Zone Append (Multiple Threads Writing Parallelly to Zone #7)"
                actors={[
                  { id: 't1', label: 'Thread A', sublabel: 'RocksDB Flush' },
                  { id: 't2', label: 'Thread B', sublabel: 'RocksDB Compact' },
                  { id: 'ssd', label: 'ZNS SSD Controller', sublabel: 'Zone #7 (WP=0x100)' },
                ]}
                steps={[
                  {
                    from: 't1',
                    to: 'ssd',
                    label: 'Zone Append (Zone Start=0x0, 128K)',
                    detail: 'Thread A targets Zone #7 base LBA without knowing or locking the current write pointer.',
                    cost: 'Parallel',
                  },
                  {
                    from: 't2',
                    to: 'ssd',
                    label: 'Zone Append (Zone Start=0x0, 128K)',
                    detail: 'Thread B submits concurrently to the SAME Zone #7! No host mutex required.',
                    cost: 'No host lock',
                  },
                  {
                    from: 'ssd',
                    to: 't1',
                    label: 'CQE DW0 = Assigned LBA 0x100',
                    detail: 'Controller serializes inside NAND, advances WP 0x100 → 0x120, and returns assigned LBA in CQE DW0.',
                    kind: 'return',
                  },
                  {
                    from: 'ssd',
                    to: 't2',
                    label: 'CQE DW0 = Assigned LBA 0x120',
                    detail: 'Thread B gets assigned LBA 0x120 in CQE DW0 and records it in its LSM manifest.',
                    kind: 'return',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="ZNS Operational Constraints: Active Zone Limits & Zone Capacity">
                  A ZNS SSD enforces finite hardware limits on <strong>Max Open Zones</strong> and{' '}
                  <strong>Max Active Zones</strong> (typically 14–64) because each open zone pins internal NAND write
                  buffers and SLC cache. Also note <strong>Zone Capacity ≤ Zone Size</strong>: a 2 GiB-aligned Zone
                  Size may expose only 1,077 MiB of writable Zone Capacity, leaving an unaddressable gap between Zone
                  Capacity and the next Zone Start LBA!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the four arrows in the <code>SequenceDiagram</code> above from top to bottom:
              </p>
              <ol>
                <li>
                  <strong>Why standard sequential <code>Write</code> fails at concurrency:</strong> Every normal ZNS write
                  must specify the exact current <strong>Write Pointer (WP)</strong> or the drive rejects it with{' '}
                  <em>Invalid Write Pointer</em>. If Thread A and Thread B both flush RocksDB SSTables to Zone #7, or if
                  Linux&apos;s block scheduler reorders two requests, one fails—forcing a host mutex and collapsing queue
                  depth per zone to <code>QD = 1</code>!
                </li>
                <li>
                  <strong>Arrows 1 &amp; 2 (Zone Append submissions):</strong> With <strong>Zone Append (NVMe TP 4053)</strong>,
                  both Thread A and Thread B pass the zone&apos;s base <em>Zone Start LBA (ZSLBA = 0x0)</em> in parallel
                  with zero host locking.
                </li>
                <li>
                  <strong>Arrows 3 &amp; 4 (Controller-assigned LBA in CQE DW0):</strong> The ZNS SSD controller picks the
                  exact order inside NAND, advances the WP (<code>0x100 → 0x120 → 0x140</code>), and echoes each
                  thread&apos;s assigned LBA back inside <strong>CQE DW0</strong>. Systems like <strong>F2FS</strong>,{' '}
                  <strong>Btrfs (zoned mode)</strong>, and <strong>RocksDB ZenFS</strong> simply record the returned LBA
                  in their index.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'fdp-reclaim-unit-handles',
          title: 'Flexible Data Placement (FDP, TP 4146) Internals',
          subtitle: 'Achieving ZNS-grade WAF ≈ 1.05 while keeping standard random-LBA block compatibility.',
          tag: 'NVMe 2.0+ / FDP',
          fragments: 1,
          takeaway:
            'FDP lets the host hint data lifetimes via a 16-bit Placement ID (PID → Reclaim Unit Handle) on standard Write commands; the SSD still owns the FTL, so random reads/overwrites and legacy apps still work.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    FDP Hierarchy (NVMe TP 4146)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li><strong>Endurance Group (EG):</strong> Physical media pool sharing wear &amp; Reclaim Unit size (e.g., 1–8 GiB superblock).</li>
                    <li><strong>Reclaim Unit (RU):</strong> Minimum physical erase/reclaim unit inside the SSD.</li>
                    <li><strong>Reclaim Unit Handle (RUH):</strong> Logical pointer to the currently active RU for a stream (e.g., <code>RUH 0</code>=Hot, <code>RUH 1</code>=Cold).</li>
                    <li><strong>Placement Identifier (PID):</strong> Passed in SQE <code>DW12 DTYPE=2</code> + <code>DW13 DSPEC=PID</code> on ordinary <code>Write</code> commands!</li>
                  </ul>
                </div>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      ZNS vs. FDP: Staff Architectural Trade-Off
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Software Rewrite:</strong> ZNS demands append-only + Zone Reset; FDP needs only tagging writes with a PID (optional hint!).</li>
                      <li><strong>SSD DRAM / OP Cost:</strong> ZNS cuts controller FTL DRAM &amp; OP drastically; FDP retains a full 4K FTL table + modest OP.</li>
                      <li><strong>Multi-Tenancy:</strong> FDP supports <em>Initially Isolated</em> vs. <em>Persistently Isolated</em> RUHs across namespaces.</li>
                      <li><strong>Failure Fallback:</strong> If a host ignores PIDs or runs out of RUHs, FDP gracefully falls back to default RUH 0 without I/O errors.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="2024–2026 Industry Momentum: FDP Adoption in Hyperscale Fleets">
                Co-designed by Meta and Google (NVMe TP 4146, ratified into NVMe 2.1), FDP has been deployed in
                production inside Meta&apos;s <strong>CacheLib</strong> flash cache engine and RocksDB—cutting device WAF
                from ~2.5–3.5× down to <strong>~1.01–1.05×</strong> and slashing read tail latency without requiring the
                ecosystem-wide kernel/filesystem rewrites that slowed ZNS adoption outside dedicated appliances.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the four-level FDP hierarchy in the left card from hardware bottom up to software:
              </p>
              <ol>
                <li>
                  <strong>Endurance Group (EG) &amp; Reclaim Unit (RU):</strong> Inside the SSD, an <code>RU</code> is
                  the physical NAND superblock unit erased together during GC.
                </li>
                <li>
                  <strong>Reclaim Unit Handle (RUH):</strong> An active write cursor pointing into one open{' '}
                  <code>RU</code>. When that <code>RU</code> fills, the controller automatically rotates the{' '}
                  <code>RUH</code> to a fresh empty <code>RU</code>—no host <code>Zone Reset</code> needed!
                </li>
                <li>
                  <strong>Placement Identifier (PID):</strong> The host tags normal random-LBA Write SQEs with{' '}
                  <code>DTYPE=2</code> and <code>DSPEC=PID</code> (or uses Linux 6.x{' '}
                  <code>fcntl(F_SET_RW_HINT)</code> / <code>io_uring</code> hints). Even if an application accidentally
                  overwrites an LBA in place, FDP keeps working with zero errors—just falling back gracefully to{' '}
                  <code>RUH 0</code> if no PID is supplied.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-zns-fdp',
          title: 'Retrieval Check: ZNS vs. FDP Placement Guarantees',
          subtitle: 'Choose the right NVMe placement mechanism for an existing random-LBA key-value cache.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A hyperscale team runs an in-place flash cache storing mixed 4 KiB hot objects (TTL 10 min) and 64 KiB cold index blobs (TTL 12 hours). Device Write Amplification is 3.4× and p99 read latency spikes during FTL garbage collection. They want WAF ≈ 1.05 without rewriting their random-LBA block allocator into an append-only zone manager."
              prompt="Which NVMe feature directly solves their Write Amplification without requiring sequential-write-only Zone Reset logic?"
              options={[
                {
                  id: 'a',
                  label: 'Enable AHCI Native Command Queuing (NCQ) to separate hot and cold queues.',
                  detail: 'NCQ only reorders up to 32 commands in flight and has no flash erase-block awareness.',
                },
                {
                  id: 'b',
                  label: 'Switch to Zoned Namespaces (ZNS) while issuing random in-place 4 KiB overwrites to the same LBA.',
                  detail: 'ZNS forbids random in-place overwrites inside sequential write zones.',
                },
                {
                  id: 'c',
                  label: 'Use NVMe Flexible Data Placement (FDP) with distinct Placement Identifiers (PIDs) mapped to separate Reclaim Unit Handles (RUHs).',
                  detail: 'FDP lets the host tag standard random-LBA Write SQEs (DTYPE=2) so the controller isolates hot and cold streams into separate physical Reclaim Units.',
                },
                {
                  id: 'd',
                  label: 'Disable NVMe namespaces and set Doorbell Coalescing THR=255.',
                  detail: 'Doorbell coalescing only batches PCIe notifications, not NAND block placement.',
                },
              ]}
              correctId="c"
              explanation="FDP (NVMe TP 4146) is specifically designed to cut Write Amplification toward 1.05 while keeping standard random-LBA block semantics. By tagging writes with a Placement Identifier (PID) mapped to separate Reclaim Unit Handles (RUHs), hot objects and cold blobs land in separate physical Reclaim Units, preventing FTL GC from copying cold data—all without rewriting the allocator for ZNS append-only zones."
            />
          ),
          terms: ['FDP', 'RUH', 'PID', 'ZNS', 'WAF'],
          notes: (
            <>
              <p>
                Walk through the distractors:
              </p>
              <ul>
                <li>
                  <strong>Option A fails:</strong> AHCI NCQ is a legacy 32-slot SATA command queue with zero knowledge of
                  NAND erase blocks or object TTLs.
                </li>
                <li>
                  <strong>Option B fails:</strong> ZNS strictly enforces sequential writes at each zone&apos;s Write
                  Pointer; random in-place overwrites fail immediately with protocol errors.
                </li>
                <li>
                  <strong>Option D fails:</strong> Doorbell coalescing only batches PCIe interrupt/doorbell timing, not
                  physical flash page placement.
                </li>
              </ul>
              <p>
                Summary rule of thumb: choose <strong>ZNS</strong> when your engine is already strictly log-structured and
                you want to strip SSD DRAM/OP costs to zero; choose <strong>FDP</strong> when you want{' '}
                <code>WAF ≈ 1.05×</code> across existing random-LBA workloads or multi-tenant fleets.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
