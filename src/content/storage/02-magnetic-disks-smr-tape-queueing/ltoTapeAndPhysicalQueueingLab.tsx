import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment, MetricChart } from '@/primitives';
import { HddSmrTapeQueueLab } from './labs/HddSmrTapeQueueLab';

function LtoSerpentineTapeSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="LTO Linear Serpentine Tape layout showing index partition, 32-channel parallel read/write head, and multi-pass back-and-forth wraps across 1 km of tape"
    >
      <defs>
        <marker id="tapeRight" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tapeLeft" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Cartridge / Reel container */}
      <rect x="16" y="20" width="768" height="170" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="400" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        LTO-9 Cartridge (~1 km Barium Ferrite Tape · 18 TB Native / 45 TB 2.5:1 · 400 MB/s · BER ~10⁻¹⁹)
      </text>

      {/* Partition 0: LTFS Index */}
      <rect x="32" y="54" width="110" height="118" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="87" y="76" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)">
        Partition 0
      </text>
      <text x="87" y="92" textAnchor="middle" fontSize="8" fill="var(--text)">
        LTFS Index
      </text>
      <text x="87" y="108" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
        Catalog &amp; LBA
      </text>
      <text x="87" y="121" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
        offsets at BOT
      </text>
      <text x="87" y="156" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--purple)">
        Fast Mount Read
      </text>

      {/* Guard band */}
      <rect x="148" y="54" width="12" height="118" rx="3" fill="var(--bg-muted)" />

      {/* Partition 1: Serpentine Wraps */}
      <rect x="166" y="54" width="465" height="118" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="398" y="71" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">
        Partition 1 — Linear Serpentine Wraps (8,960 tracks in LTO-9; 32 tracks/pass)
      </text>

      {/* Wrap 0 Forward */}
      <line x1="184" y1="90" x2="608" y2="90" stroke="var(--accent)" strokeWidth="2.4" markerEnd="url(#tapeRight)" />
      <text x="200" y="84" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        Wrap 0 (BOT → EOT, 32 channels parallel)
      </text>

      {/* Turnaround */}
      <path d="M 612 90 C 624 90, 624 114, 612 114" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" />

      {/* Wrap 1 Reverse */}
      <line x1="608" y1="114" x2="184" y2="114" stroke="var(--teal)" strokeWidth="2.4" markerEnd="url(#tapeLeft)" />
      <text x="592" y="108" textAnchor="end" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--teal)">
        Wrap 1 (Head steps μm &amp; reverses EOT → BOT)
      </text>

      {/* Turnaround 2 */}
      <path d="M 180 114 C 168 114, 168 138, 180 138" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" />

      {/* Wrap 2 Forward */}
      <line x1="184" y1="138" x2="608" y2="138" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="6 3" markerEnd="url(#tapeRight)" />
      <text x="398" y="158" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        ⋯ 280 serpentine wraps back-and-forth (mean shuttle seek ≈ 45–60 s) ⋯
      </text>

      {/* Head assembly */}
      <rect x="644" y="54" width="124" height="118" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="706" y="76" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        32-Ch Head
      </text>
      <text x="706" y="96" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Read-While-Write
      </text>
      <text x="706" y="110" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Verify (Immediate
      </text>
      <text x="706" y="124" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        rewrite on error!)
      </text>
      <text x="706" y="154" textAnchor="middle" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zero Idle Power
      </text>
    </svg>
  );
}

export const ltoTapeQueueTopic: Topic = {
  id: 'lto-tape-and-physical-queueing',
  number: '2.3',
  title: 'LTO Tape Libraries, SOTA HAMR/Dual-Actuator & Lab',
  summary:
    'Analyze LTO linear serpentine tape mechanics, exabyte TCO, and M/M/c robotic mount queueing, plus 2024–2026 HAMR/MACH.2 SOTA and an interactive ZBR/SMR/Tape lab.',
  status: 'ready',
  sections: [
    {
      id: 'lto-tape-libraries',
      number: '2.3.1',
      title: 'LTO Magnetic Tape: Linear Serpentine, TCO & M/M/c Queueing',
      depth: 'internals',
      summary:
        'Why modern cloud archival tiers (Glacier Deep Archive, CERN, hyperscale cold blobs) still run on robotic LTO tape libraries modeled by M/M/c mount queues.',
      terms: ['LTO-9', 'Linear Serpentine', 'LTFS', 'Shoe-Shining', 'M/M/c Queue', 'Erlang-C'],
      slides: [
        {
          id: 'lto-serpentine-and-tco',
          title: 'LTO Linear Serpentine Tape & Exabyte Cold Archival TCO',
          subtitle: 'Faster sequential streaming than a single HDD (400 MB/s), 10,000× lower BER, and zero idle power—at a 60–120s mount penalty.',
          tag: 'Cold Archival Media',
          fragments: 2,
          takeaway:
            'LTO tape is NOT dead legacy media: it streams at ~400 MB/s natively with ~10⁻¹⁹ BER (via read-while-write verification), uses zero standby electricity on the shelf, and anchors exabyte archival clouds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LtoSerpentineTapeSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <MetricChart
                    title="Archival TCO & Bit-Error-Rate (LTO-9 vs. Nearline HDD)"
                    defaultScale="log"
                    items={[
                      { label: 'LTO-9 Seq Stream', sublabel: '18 TB native / 45 TB comp', value: 400, displayValue: '400 MB/s', tone: 'accent' },
                      { label: '7200 RPM CMR HDD', sublabel: '24 TB nearline helium', value: 265, displayValue: '265 MB/s', tone: 'ok' },
                      { label: 'LTO-9 Idle Shelf Watts', sublabel: '0 W sitting in library slot', value: 0.1, displayValue: '~0 W', tone: 'teal' },
                      { label: 'Spinning HDD Idle Watts', sublabel: 'Continuous 7200 RPM spin', value: 6.5, displayValue: '~6.5 W', tone: 'warn' },
                    ]}
                    footnote="Across 1 Exabyte (~55,000 LTO-9 cartridges vs. ~42,000 HDDs), spinning HDDs burn ~275 kW + cooling continuously while shelf tape burns 0 W."
                  />
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Why Tape Has 10⁻¹⁹ BER &amp; Shoe-Shining Risk</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Read-While-Write (RWW):</strong> A trailing read element sits millimeters behind the
                        write head, verifying every written block in real time and immediately rewriting bad sections
                        downstream (~10⁻¹⁹–10⁻²⁰ URE!).
                      </li>
                      <li>
                        <strong>Shoe-Shining Trap:</strong> If host ingestion drops below ~120–160 MB/s (minimum speed
                        match), the drive must decelerate, stop, rewind, and re-accelerate—wearing tape &amp; slashing
                        throughput 10×. Always buffer writes in NVMe/HDD staging spools!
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
                Beyond energy and $/GB (~$0.004–$0.006/GB media cost, 30-year archival stability), tape provides{' '}
                <strong>physical air-gap immutability</strong>: a cartridge sitting in a library slot cannot be wiped by
                a remote ransomware exploit or firmware bug until a robot physically mounts it into a drive!
              </p>
              <p>
                Note the <strong>Areal Density Roadmap</strong>: modern Barium Ferrite (BaFe) and Strontium Ferrite
                (SrFe) particle media scale LTO-9 (18 TB native) → LTO-10 (36 TB native) while keeping linear streaming
                speeds competitive with HDDs.
              </p>
            </>
          ),
        },
        {
          id: 'tape-mmc-queueing',
          title: 'Robotic Library Mount Latency & M/M/c Queueing',
          subtitle: 'Why cold-tier recall latency is dominated by shared robotic drive contention—and how batching defeats it.',
          tag: 'Queueing Theory',
          fragments: 1,
          takeaway:
            'A library with c tape drives and robotic mount+shuttle time 1/μ behaves as an M/M/c Erlang-C queue: once recall arrival rate approaches c·μ, mount queues explode from 90 seconds to hours unless objects are grouped by cartridge.',
          visual: (
            <Fragment index={1}>
              <Derivation
                title="Robotic Library Mount-Queue Wait (Erlang-C M/M/c)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Per-Mount Service Time (S_mount)',
                    tex: 'S_{\\text{mount}} = T_{\\text{rewind/unload}} + T_{\\text{robot}} + T_{\\text{load}} + T_{\\text{shuttle}} \\approx 60\\text{–}120\\text{ s}',
                    note: 'Before reading byte 0 of an object, a robot fetches the cartridge, threads the leader pin, reads the Partition 0 LTFS index, and shuttles up to 1 km of tape.',
                  },
                  {
                    label: 'Server Utilization Across c Tape Drives',
                    tex: '\\rho = \\frac{\\lambda}{c \\cdot \\mu}, \\quad \\mu = \\frac{1}{S_{\\text{mount}} + S_{\\text{read}}}',
                    note: 'With c = 4 drives and mean 90s mount+read, maximum library throughput is only 4 × (60/90) = 2.67 cartridge mounts/min!',
                  },
                  {
                    label: 'Erlang-C Expected Queueing Wait (W_q)',
                    tex: 'W_q = \\frac{C(c, c\\rho)}{c\\mu(1 - \\rho)}, \\quad W_{\\text{TTFB}} = W_q + S_{\\text{mount}}',
                    note: 'If you pack 100,000 tiny 1 MiB files randomly across 1,000 tapes, restoring them triggers 1,000+ mounts (days!). Packing/sorting recalls per cartridge amortizes 1 mount across thousands of objects.',
                  },
                ]}
              />
            </Fragment>
          ),
          notes: (
            <p>
              This is the exact physical reason cloud cold tiers (such as Amazon S3 Glacier Deep Archive) enforce{' '}
              <strong>minimum billable object sizes / metadata padding</strong> and offer <em>Bulk</em> (5–12 hour) vs.{' '}
              <em>Standard</em> (3–5 hour) restore SLAs: the scheduler collects recall requests across users, sorts them
              by physical cartridge ID and linear tape offset (elevator order along the 1 km ribbon!), and drains all
              requested files in a single pass per mount.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-hdd-tape-triage',
      number: '2.3.2',
      title: '2024–2026 SOTA: HAMR, Dual-Actuator HDDs & Production Triage',
      depth: 'sota',
      summary:
        'Explore laser-heated HAMR 30–36 TB drives, dual-actuator MACH.2 HDDs solving the IOPS/TB crisis, and Staff triage for DM-SMR and tape shoe-shining.',
      terms: ['HAMR', 'Dual-Actuator', 'IOPS/TB', 'zonefs', 'dm-zoned', 'Shoe-Shining'],
      slides: [
        {
          id: 'sota-hamr-dual-actuator',
          title: '2024–2026 SOTA: HAMR, Dual-Actuator HDDs & Zoned Linux Stack',
          subtitle: 'Capacity keeps climbing past 30 TB, forcing laser-assisted magnetic recording and split actuators.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'HAMR breaks the superparamagnetic limit to push 30–36+ TB HDDs, dual-actuator drives double IOPS/TB to preserve Ceph/RAID rebuild responsiveness, and Linux zonefs/Btrfs Zoned/F2FS talk natively to HM-SMR.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">HAMR &amp; Dual-Actuator HDD Scaling</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>HAMR (Heat-Assisted Magnetic Recording):</strong> Conventional perpendicular grains shrink so
                      far that room-temperature thermal energy flips bits (superparamagnetic limit). HAMR uses ultra-high
                      coercivity FePt media and a <strong>nanosecond near-field laser</strong> on the head to briefly
                      heat a ~20 nm spot during writes—shipping 30–36+ TB drives!
                    </li>
                    <li>
                      <strong>IOPS/TB Crisis &amp; Dual-Actuator (MACH.2):</strong> As drives jumped from 4 TB to 30 TB,
                      single-actuator IOPS stayed stuck at ~120, crashing <strong>IOPS/TB</strong> by 7.5×! Dual-actuator
                      drives split the comb into two independent VCM arms (two logical LUNs of 15 TB each) to double IOPS
                      and bandwidth per chassis slot.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Linux Zoned Stack &amp; Staff Triage</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Native Linux Zoned Support:</strong> <code>zonefs</code> (1 file per zone),{' '}
                      <strong>Btrfs Zoned</strong>, <strong>F2FS</strong>, and <code>dm-zoned</code> manage HM-SMR Write
                      Pointers cleanly without firmware RMW cliffs.
                    </li>
                    <li>
                      <strong>Audit Fleet Drives:</strong> Run <code>blkzone report /dev/sdX</code> or{' '}
                      <code>lsblk -d -o NAME,ZONED</code> to confirm <code>none</code> (CMR) vs.{' '}
                      <code>host-managed</code> (HM-SMR); watch out for sneaky <code>DM-SMR</code> via{' '}
                      <code>smartctl -i</code> model checks!
                    </li>
                    <li>
                      <strong>Avoid Tape Shoe-Shining:</strong> Stage archival ingests onto NVMe/CMR-HDD buffers and flush
                      to LTO drives at full 400 MB/s bursts.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice the architectural shift in hyperscale storage: as single-HDD capacity approaches 30–40 TB while
              mechanical random IOPS stagnates, hyperscalers increasingly reserve HDDs strictly for{' '}
              <strong>large sequential/bulk object blobs (≥1–4 MiB chunks)</strong> and offload all metadata, small
              objects, and write-ahead logs onto NVMe SSDs—so the spinning disk never wastes 10 ms seeking on a 4 KiB
              metadata block!
            </p>
          ),
        },
        {
          id: 'check-tape-dual-actuator',
          title: 'Retrieval Check: IOPS/TB Collapse & Tape Recall Batching',
          subtitle: 'Apply physical queueing and dual-actuator tradeoffs to a cold-tier architecture.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An archival cluster upgrades from 4 TB HDDs (150 IOPS each) to 32 TB single-actuator CMR HDDs (150 IOPS each) while keeping the same random-read small-object workload per drive. Meanwhile, a separate LTO-9 tape team writes 100 KB analytics files directly from a 40 MB/s Python producer to tape, and recalls individual 100 KB files on demand across 2 tape drives."
              prompt="Which pair of diagnoses accurately predicts BOTH failures?"
              options={[
                {
                  id: 'a',
                  label: '32 TB HDDs improve IOPS/TB 8× due to ZBR; LTO-9 streams fine at 40 MB/s using LTFS Partition 0',
                  detail: 'Higher capacity scales IOPS proportionally',
                },
                {
                  id: 'b',
                  label: '32 TB HDDs suffer an 8× drop in IOPS/TB (150 IOPS / 32 TB), saturating actuator queues; the LTO-9 producer suffers tape shoe-shining (40 MB/s < min streaming speed) and random single-file recalls blow up the M/M/2 mount queue',
                  detail: 'Single-actuator IOPS stays fixed while capacity grows 8×; under-speed streaming and unbatched mounts thrash tape',
                },
                {
                  id: 'c',
                  label: '32 TB HAMR lasers melt adjacent tracks under random reads; LTO-9 fails because tape BER is worse than consumer SATA (10⁻¹²)',
                  detail: 'Tape has lower reliability than consumer HDDs',
                },
                {
                  id: 'd',
                  label: 'Enabling NCQ QD=256 on the 32 TB HDD fixes IOPS/TB 8×; raising LTO-9 compression ratio eliminates robotic mount latency',
                  detail: 'Deeper NCQ multiplies mechanical RPM speed',
                },
              ]}
              correctId="b"
              explanation="Upgrading 4 TB → 32 TB single-actuator HDDs leaves random IOPS fixed (~150), cutting IOPS/TB by 8× unless dual-actuator drives or NVMe metadata/small-object tiers absorb random I/O. On LTO-9, streaming at 40 MB/s falls far below the drive's minimum streaming floor (~120–160 MB/s), forcing constant stop/rewind/start 'shoe-shining', while unbatched 100 KB recalls saturate the 2-drive M/M/2 mount queue with ~60–90 s mounts per file."
            />
          ),
          terms: ['IOPS/TB', 'Dual-Actuator', 'Shoe-Shining', 'M/M/c Queue'],
          notes: (
            <p>
              Both HDDs and tape demand respecting physical mechanics: keep random IOPS off spinning platters (or use
              dual-actuator + NVMe tiering), spool tape writes to stream at full speed, and batch recalls by cartridge.
            </p>
          ),
        },
      ],
    },
    {
      id: 'hdd-smr-tape-lab-section',
      number: '2.3.3',
      title: 'Interactive Lab: ZBR Geometry, SMR RMW Cliff & Tape M/M/c',
      depth: 'sota',
      summary:
        'Dial ZBR outer/inner track zones, saturate a DM-SMR persistent cache to trigger a 256 MiB RMW stall, and explore Erlang-C mount queues on LTO tape libraries.',
      terms: ['ZBR', 'DM-SMR', 'HM-SMR', 'M/M/c Queue'],
      slides: [
        {
          id: 'hdd-smr-tape-lab-slide',
          title: 'Interactive Lab: HDD Physics, SMR Cliffs & LTO Queueing',
          subtitle: 'Switch between ZBR Seek/Rotation, CMR vs. DM-SMR vs. HM-SMR, and Tape M/M/c tabs.',
          tag: 'Interactive Lab',
          visual: <HddSmrTapeQueueLab />,
          notes: (
            <p>
              Walk through all three tabs: (1) drag ZBR LBA Position from <code>0%</code> to <code>100%</code> and toggle{' '}
              <strong>JBOD Vibration</strong> to watch bandwidth halve and latency jump; (2) under{' '}
              <strong>CMR vs. SMR Cliff</strong>, select <code>DM-SMR</code> + <code>Random 4 KiB Overwrites</code> and
              click <strong>Write +5 GiB Burst</strong> past 20 GiB to trigger the 1.85 s RMW cliff, then compare with{' '}
              <code>HM-SMR</code>; (3) test <code>M/M/c</code> tape queue divergence when arrival rate approaches{' '}
              <code>c · μ</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
