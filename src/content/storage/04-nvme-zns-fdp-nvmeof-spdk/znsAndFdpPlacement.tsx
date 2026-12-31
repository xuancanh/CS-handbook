import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart, SequenceDiagram } from '@/primitives';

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
        Log-on-Log GC Amplification (WA ≈ 2.5–4.0×)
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
        Host-Managed Sequential Zones (WA ≈ 1.0×)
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
        Standard Random LBAs + Placement ID (WA ≈ 1.0×)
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
    'Eliminating log-on-log write amplification: NVMe Namespaces and Streams, Zoned Namespaces (ZNS) with Zone Append, and NVMe FDP Reclaim Unit Handles cutting WA toward 1.0.',
  status: 'ready',
  sections: [
    {
      id: 'namespaces-zns-and-fdp',
      number: '4.2.1',
      title: 'Zoned Namespaces (ZNS) vs. Flexible Data Placement (FDP)',
      depth: 'mechanism',
      summary:
        'Why standard block FTLs suffer 3x write amplification, how ZNS exposes append-only erase zones, and how FDP achieves WA ≈ 1.0 via Placement IDs without breaking standard block I/O.',
      terms: ['Log-on-Log', 'Namespaces', 'NVMe Streams', 'ZNS', 'Zone Append', 'FDP', 'Reclaim Unit Handle'],
      slides: [
        {
          id: 'log-on-log-and-zns-vs-fdp',
          title: 'Stage 2/3 — Breaking the "Log-on-Log" Write Amplification Curse',
          subtitle: 'When an LSM-tree or CoW filesystem runs atop an unhinted block FTL, two garbage collectors fight.',
          tag: 'Placement Architecture',
          fragments: 2,
          takeaway:
            'Both ZNS and FDP eliminate FTL lifetime mixing (WA → ~1.0): ZNS gives the host raw sequential zones (zero device FTL DRAM/OP, requires append-only software), while FDP accepts normal random LBAs tagged with a Placement ID.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ZnsVsFdpSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Namespaces &amp; Legacy NVMe Streams</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>NVMe Namespaces</strong> partition an SSD into independent LBA ranges (e.g.,{' '}
                      <code>/dev/nvme0n1</code> vs. <code>n2</code> for multi-tenant isolation), while{' '}
                      <strong>NVMe 1.3 Streams</strong> added coarse Stream IDs—but lacked standardized mapping to
                      physical erase units, resulting in inconsistent vendor adoption before FDP.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Real-World WA Impact (Hyperscale Flash)</div>
                    <MetricChart
                      title="Observed Device Write Amplification (Mixed Hot/Cold Workload)"
                      allowScaleToggle={false}
                      defaultScale="linear"
                      items={[
                        { label: 'Standard Block FTL (7% OP)', value: 3.1, displayValue: '3.1× WA', tone: 'danger' },
                        { label: 'ZNS (RocksDB ZenFS)', value: 1.04, displayValue: '1.04× WA', tone: 'accent' },
                        { label: 'FDP (Meta CacheLib / RocksDB)', value: 1.02, displayValue: '1.02× WA', tone: 'ok' },
                      ]}
                    />
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Modern databases and filesystems (RocksDB LSM-trees, ZFS/Btrfs CoW, Ceph BlueStore) already write
                sequentially in large append-only segments and perform their own compaction/GC. Yet when they write
                through a standard block interface, the SSD&apos;s FTL has no idea which LBAs belong to a short-lived
                Write-Ahead Log (WAL) vs. a 10-hour-old L4 SSTable—so it interleaves both into the same NAND erase
                block!
              </p>
              <p>
                This <strong>Log-on-Log</strong> mismatch forces the SSD controller to repeatedly read and rewrite
                innocent cold SSTable pages during FTL garbage collection, driving device Write Amplification (WA) to{' '}
                <strong>2.5×–4×</strong>, burning QLC/TLC P/E cycles, and causing nasty GC latency spikes.
              </p>
            </>
          ),
        },
        {
          id: 'zns-zone-append-intern',
          title: 'Stage 3/4 — ZNS Zone State Machine & Lockless Zone Append',
          subtitle: 'Why standard sequential writes serialize on a host write-pointer lock, and how Zone Append fixes it.',
          tag: 'ZNS Internals',
          fragments: 1,
          takeaway:
            'Zone Append lets multiple threads submit parallel writes to the same open zone without locking the write pointer: the SSD assigns the exact offset and returns it in CQE DW0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="ZNS Standard Write (Serialized) vs. Zone Append (Parallel Lockless)"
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
                Under standard ZNS sequential <code>Write</code> commands, every write must land at the exact current{' '}
                <strong>Write Pointer (WP)</strong> or fail with <em>Invalid Write Pointer</em>. If an application has
                two threads writing to the same zone—or if Linux&apos;s block layer reorders two I/Os—the queue depth per
                zone collapses to <strong>QD = 1</strong>.
              </p>
              <p>
                <strong>Zone Append (NVMe ZNS TP 4053)</strong> solves this cleanly: the host specifies only the{' '}
                <em>Zone Start LBA</em> (ZSLBA), and the SSD hardware allocates the next physical offset, increments WP,
                and returns the chosen LBA in <code>CQE DW0</code>. Systems like <strong>F2FS</strong>,{' '}
                <strong>Btrfs (zoned mode)</strong>, and <strong>RocksDB ZenFS</strong> use Zone Append to hit full
                PCIe bandwidth at QD=16+ within a single zone.
              </p>
            </>
          ),
        },
        {
          id: 'fdp-reclaim-unit-handles',
          title: 'Stage 4/5 — Flexible Data Placement (FDP, TP 4146) Internals',
          subtitle: 'Achieving ZNS-grade WA ≈ 1.0 while keeping standard random-LBA block compatibility.',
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
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Endurance Group (EG):</strong> Physical media pool sharing wear &amp; Reclaim Unit size (e.g., 1–8 GiB superblock).</li>
                    <li><strong>Reclaim Unit (RU):</strong> Minimum physical erase/reclaim unit inside the SSD.</li>
                    <li><strong>Reclaim Unit Handle (RUH):</strong> Logical pointer to the currently active RU for a stream (e.g., <code>RUH 0</code>=Hot, <code>RUH 1</code>=Cold).</li>
                    <li><strong>Placement ID (PID):</strong> Passed in SQE <code>DW12 DTYPE=2</code> + <code>DW13 DSPEC=PID</code> on ordinary <code>Write</code> commands!</li>
                  </ul>
                </div>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      ZNS vs. FDP: Staff Architectural Trade-Off
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Software Rewrite:</strong> ZNS demands append-only + Zone Reset; FDP needs only tagging writes with PID (optional hint!).</li>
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
                Think of <strong>FDP</strong> as the pragmatic middle ground between unmanaged block FTLs and strict
                ZNS. In ZNS, if a single filesystem or key-value store cannot guarantee strictly sequential writes or
                cannot tolerate explicit <code>Zone Reset</code> lifecycle management, it simply cannot use a ZNS
                namespace.
              </p>
              <p>
                In FDP, the host inspects supported Placement IDs via <code>nvme fdp status</code> /{' '}
                <code>I/O Management Receive</code>, then sets <code>DTYPE = 2 (Placement Directive)</code> and{' '}
                <code>DSPEC = PID</code> inside normal NVMe Write SQEs (or via Linux <code>io_uring</code> /{' '}
                <code>fcntl(F_SET_RW_HINT)</code> write-lifetime hints mapped to FDP RUHs in modern Linux kernels 6.x).
                Because each PID steers writes to its own active <strong>Reclaim Unit</strong>, short-lived cache
                objects invalidate together cleanly, freeing entire RUs with near-zero live page copying.
              </p>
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
              scenario="A hyperscale team runs an in-place flash cache storing mixed 4 KiB hot objects (TTL 10 min) and 64 KiB cold index blobs (TTL 12 hours). Device Write Amplification is 3.4× and p99 read latency spikes during FTL garbage collection. They want WA ≈ 1.0 without rewriting their random-LBA block allocator into an append-only zone manager."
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
                  label: 'Use NVMe Flexible Data Placement (FDP) with distinct Placement IDs (PIDs) mapped to separate Reclaim Unit Handles (RUHs).',
                  detail: 'FDP lets the host tag standard random-LBA Write SQEs (DTYPE=2) so the controller isolates hot and cold streams into separate physical Reclaim Units.',
                },
                {
                  id: 'd',
                  label: 'Disable NVMe namespaces and set Doorbell Coalescing THR=255.',
                  detail: 'Doorbell coalescing only batches PCIe notifications, not NAND block placement.',
                },
              ]}
              correctId="c"
              explanation="FDP (NVMe TP 4146) is specifically designed to cut Write Amplification toward 1.0 while keeping standard random-LBA block semantics. By tagging writes with a Placement ID (PID) mapped to separate Reclaim Unit Handles (RUHs), hot objects and cold blobs land in separate physical Reclaim Units, preventing FTL GC from copying cold data—all without rewriting the allocator for ZNS append-only zones."
            />
          ),
          terms: ['FDP', 'RUH', 'PID', 'ZNS', 'Write Amplification'],
          notes: (
            <p>
              Summary rule of thumb: choose <strong>ZNS</strong> when your application is already strictly log-structured
              and you want to strip SSD DRAM/OP costs to the bone; choose <strong>FDP</strong> when you want{' '}
              <code>WA ≈ 1.0</code> across existing random-LBA workloads or multi-tenant environments.
            </p>
          ),
        },
      ],
    },
  ],
};
