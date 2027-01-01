import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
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
    'Analyze LTO linear serpentine tape mechanics, exabyte TCO, and M/M/c robotic mount queueing, plus 2024–2026 HAMR/MAMR/MACH.2 SOTA, Linux zoned triage, and an interactive ZBR/SMR/Tape lab.',
  status: 'ready',
  sections: [
    {
      id: 'lto-tape-libraries',
      number: '2.3.1',
      title: 'LTO Magnetic Tape: Linear Serpentine, TCO & M/M/c Queueing',
      depth: 'internals',
      summary:
        'Why modern cloud archival tiers (Glacier Deep Archive, CERN, hyperscale cold blobs) still run on robotic LTO tape libraries modeled by M/M/c mount queues.',
      terms: ['LTO-9', 'Linear Serpentine', 'LTFS', 'Shoe-Shining', 'M/M/c Queue', 'Erlang-C', 'TCO'],
      slides: [
        {
          id: 'lto-tape-mechanics-primer',
          title: 'First Principles: Tape Cartridges, Robotic Libraries & 60–90s Mounts',
          subtitle: 'Why cloud cold storage still uses ~1 km magnetic ribbons carried by robots instead of spinning disks.',
          tag: 'Physical Primer',
          fragments: 2,
          takeaway:
            'A robotic tape library stores thousands of passive 18 TB cartridges at 0 W idle power and shares a handful of tape drives—trading 60–90 s robot mount/shuttle latency for unbeatable archival TCO and air-gap safety.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">How Linear Serpentine Tape Works</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>Tape Cartridge:</strong> Inside a pocket-sized plastic shell sits a single reel holding{' '}
                      <strong>~1 km of thin magnetic ribbon</strong> (Barium Ferrite particles). An{' '}
                      <strong>LTO-9 (Linear Tape-Open, Gen 9)</strong> cartridge stores{' '}
                      <strong>18 TB native</strong> (45 TB at 2.5:1 compression).
                    </li>
                    <li>
                      <strong>Linear Serpentine Passes:</strong> Instead of spinning in circles like an HDD, the drive
                      pulls the ribbon straight past a 32-channel head from <strong>BOT (Beginning of Tape)</strong> to{' '}
                      <strong>EOT (End of Tape)</strong>, steps the head micrometers sideways, and reverses back—making
                      280 back-and-forth passes (wraps)!
                    </li>
                    <li>
                      <strong>Robotic Library:</strong> Thousands of passive shelf slots surround a small pool of{' '}
                      <em>c</em> active tape drives (e.g., 4–16 drives per rack) fed by a mechanical robot arm.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Why Mounts Take 60–90 s &amp; Why TCO Wins</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>60–90 s Mount + Shuttle Time:</strong> To read a cold file, the robot unloads any busy
                      tape (~15 s), travels to the shelf and loads the new cartridge (~15 s), reads the{' '}
                      <strong>LTFS (Linear Tape File System)</strong> index at BOT, and fast-forwards up to 1 km of tape
                      (~45–60 s).
                    </li>
                    <li>
                      <strong>Archival TCO (Total Cost of Ownership):</strong> Cartridges cost{' '}
                      <strong>~$0.004–$0.006/GB</strong> (3×–4× cheaper than HDD) and burn <strong>0 W</strong> on the
                      shelf—saving ~275 kW of electricity + cooling per Exabyte compared to 7200 RPM disks!
                    </li>
                    <li>
                      <strong>Physical Air-Gap vs. Cloud/HDD:</strong> Unmounted tapes sit physically disconnected from
                      any motor or network, giving natural ransomware immunity.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Many engineers assume magnetic tape is a 1970s relic—yet hyperscalers (AWS Glacier Deep Archive, Google,
                Microsoft) and physics labs (CERN) buy millions of <strong>LTO</strong> cartridges every year. The
                secret is simple physics and economics:
              </p>
              <ul>
                <li>
                  <strong>Decoupling media from motors:</strong> An HDD forces every 24 TB platter stack to carry its own
                  precision spindle motor, helium seal, voice-coil actuator, and PCB—burning ~6.5 W 24/7 even if data is
                  read once in 5 years. A tape library separates the <em>passive storage shelf</em> (thousands of
                  cheap plastic cartridges at 0 W) from the <em>expensive read/write machinery</em> (a small shared pool of
                  tape drives).
                </li>
                <li>
                  <strong>Why tape is strictly archival, never random-access:</strong> Because a cartridge must be
                  physically fetched by a robot and fast-forwarded across hundreds of meters of ribbon, first-byte access
                  takes <strong>60–90+ seconds</strong>. Once positioned, however, 32 magnetic tracks stream in parallel
                  at <strong>400 MB/s</strong>—faster than a single spinning hard disk!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'lto-serpentine-and-tco',
          title: 'Guided Diagram: Serpentine Wraps, 10⁻¹⁹ BER & Shoe-Shining',
          subtitle: 'Walk the LTO-9 cartridge layout and see how Read-While-Write verification eliminates silent bit rot.',
          tag: 'Cold Archival Media',
          fragments: 2,
          takeaway:
            'LTO tape streams at ~400 MB/s natively with ~10⁻¹⁹ BER (via real-time Read-While-Write verification), uses zero standby power on the shelf, and requires NVMe/HDD staging buffers to prevent shoe-shining.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LtoSerpentineTapeSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <MetricChart
                    title="Archival TCO & Streaming Speed (LTO-9 vs. Nearline HDD)"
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
                        <strong>RWW (Read-While-Write) Verification:</strong> A trailing read head sits millimeters
                        behind the write head, verifying every block immediately and rewriting weak spots downstream—achieving{' '}
                        <strong>BER (Bit Error Rate) ~10⁻¹⁹</strong> (10,000×–100,000× more reliable than enterprise HDD
                        URE ~10⁻¹⁵!).
                      </li>
                      <li>
                        <strong>Shoe-Shining Trap:</strong> If host ingestion drops below ~120–160 MB/s (minimum speed
                        match), the drive must decelerate, stop, rewind, and re-accelerate—wearing out tape and slashing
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
                Walk across the LTO-9 cartridge diagram from left to right:
              </p>
              <ol>
                <li>
                  <strong>Partition 0 (Purple, left):</strong> Holds the <strong>LTFS (Linear Tape File System)</strong>{' '}
                  directory catalog right at <strong>BOT (Beginning of Tape)</strong>. On mount, the drive reads this
                  small partition immediately so it knows the exact wrap and linear meter offset of every file.
                </li>
                <li>
                  <strong>Partition 1 (Center):</strong> Shows the <strong>Linear Serpentine Wraps</strong>. Wrap 0
                  streams 32 parallel tracks from BOT → EOT; at the end, the head steps micrometers vertically and
                  reverses on Wrap 1 (EOT → BOT), repeating across <strong>280 wraps (8,960 total tracks)</strong>.
                </li>
                <li>
                  <strong>32-Channel Head (Green, right):</strong> Implements <strong>RWW (Read-While-Write)</strong>:
                  every written byte passes under the trailing read element milliseconds later. If signal margin fails,
                  firmware rewrites the block seamlessly farther down the ribbon—driving unrecoverable{' '}
                  <strong>BER</strong> down to <code>~10⁻¹⁹</code>.
                </li>
              </ol>
              <p>
                Look at the chart and right panel below: because tape moves linearly at meters per second, feeding it
                slowly (e.g., 40 MB/s) causes <strong>shoe-shining</strong> (back-hitching stop/rewind/start cycles).
                Modern pipelines stage incoming objects onto fast NVMe or CMR HDD pools first, then flush full-speed{' '}
                <code>400 MB/s</code> streams to tape. (Note also the roadmap: Barium Ferrite and Strontium Ferrite
                particles scale LTO-9 at 18 TB native → LTO-10 at 36 TB native.)
              </p>
            </>
          ),
        },
        {
          id: 'tape-mmc-queueing',
          title: 'Robotic Library Mount Latency & M/M/c Queueing',
          subtitle: 'Derive Erlang-C mount wait with every variable defined, and work an example by hand.',
          tag: 'Queueing Theory',
          fragments: 2,
          takeaway:
            'A library with c tape drives and mount+shuttle time 1/μ acts as an M/M/c Erlang-C queue: once recall rate λ nears c·μ, mount queues explode from 90 seconds to hours unless objects are batched per cartridge.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <Derivation
                  title="Robotic Library Mount-Queue Wait (Erlang-C M/M/c)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Per-Mount Service Time (S_mount)',
                      tex: 'S_{\\text{mount}} = T_{\\text{unload}} + T_{\\text{robot}} + T_{\\text{load}} + T_{\\text{shuttle}} \\approx 60\\text{–}120\\text{ s}',
                      note: 'Variables: T_unload = rewind & eject previous tape; T_robot = robotic arm travel; T_load = thread tape & read Partition 0 LTFS index; T_shuttle = fast-forward up to 1 km of ribbon to file offset.',
                    },
                    {
                      label: '2. Drive Service Rate (μ) & Library Utilization (ρ)',
                      tex: '\\rho = \\frac{\\lambda}{c \\cdot \\mu}, \\qquad \\mu = \\frac{1}{S_{\\text{mount}} + S_{\\text{read}}}',
                      note: 'Variables: c = number of physical tape drives in the library; μ = mount completions per minute per drive; S_read = streaming read duration; λ = recall mount arrival rate (cartridges/min); ρ = fraction of drive capacity busy (must stay < 1).',
                    },
                    {
                      label: '3. Erlang-C Expected Queue Wait (W_q) & Time to First Byte (W_TTFB)',
                      tex: 'W_q = \\frac{C(c, c\\rho)}{c\\mu(1 - \\rho)}, \\qquad W_{\\text{TTFB}} = W_q + S_{\\text{mount}}',
                      note: 'Variables: C(c, cρ) = Erlang-C probability (0 to 1) that all c drives are busy when a recall arrives; W_q = average wait in line for a free tape drive; W_TTFB = total wait until first byte streams.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Hand-Worked Example: 4-Drive LTO-9 Library (S_mount + S_read = 90 s)</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <div style={{ minWidth: 0 }}>
                      <strong>Step 1 — Capacity Ceiling:</strong> Each drive takes <span className="mono">90 s = 1.5 min</span>{' '}
                      per mount, so <span className="mono">μ = 1 / 1.5 = 0.667 mounts/min</span>. Across{' '}
                      <span className="mono">c = 4</span> drives, maximum throughput is{' '}
                      <span className="mono">c · μ = 4 × 0.667 = 2.67 mounts/min</span>.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Step 2 — Healthy vs. Overloaded Arrival Rate:</strong> At{' '}
                      <span className="mono">λ = 2.0/min</span> (<span className="mono">ρ = 75%</span>,{' '}
                      <span className="mono">C ≈ 0.51</span>), <span className="mono">W_q ≈ 46 s</span> →{' '}
                      <span className="mono">W_TTFB ≈ 136 s (~2.3 min)</span>. Push <span className="mono">λ = 2.55/min</span>{' '}
                      (<span className="mono">ρ = 95.6%</span>) and <span className="mono">W_q</span> explodes past{' '}
                      <strong>13 minutes</strong>—or <strong>days</strong> if 100K small files scatter across 1,000 tapes!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how the <code>1 / (1 − ρ)</code> denominator in Step 3 creates the same queueing cliff you saw in
                Chapter 1—except here each service unit is <strong>90 seconds</strong> instead of 80 microseconds!
              </p>
              <p>
                This exact queueing bottleneck explains why cloud cold tiers (such as Amazon S3 Glacier Deep Archive)
                enforce minimum billable object sizes and offer <em>Bulk</em> (5–12 hour) vs. <em>Standard</em> (3–5
                hour) restore SLAs: the scheduler collects recall requests across customers, groups them by physical
                cartridge ID, sorts offsets in linear tape order along the 1 km ribbon, and drains thousands of files in
                a <strong>single cartridge mount</strong>—keeping <code>λ</code> safely below <code>c · μ</code>.
              </p>
            </>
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
        'Explore laser-heated HAMR 30–36 TB drives, MAMR, dual-actuator MACH.2 HDDs solving the IOPS/TB crisis, the Linux zoned stack, and Staff triage via iostat/smartctl/blkzone.',
      terms: ['HAMR', 'MAMR', 'Dual-Actuator', 'IOPS/TB', 'zonefs', 'Btrfs Zoned', 'F2FS', 'Shoe-Shining'],
      slides: [
        {
          id: 'sota-hamr-dual-actuator',
          title: '2024–2026 SOTA: HAMR, MAMR & Dual-Actuator HDDs (MACH.2)',
          subtitle: 'Capacity keeps climbing past 30 TB, forcing energy-assisted recording and split actuators to rescue IOPS/TB.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'HAMR and MAMR overcome the superparamagnetic limit to push 28–36+ TB HDDs, while dual-actuator drives (Seagate MACH.2) split the arm into two independent LUNs to double IOPS/TB and bandwidth per drive slot.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Energy-Assisted Recording: HAMR &amp; MAMR</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>The Superparamagnetic Limit:</strong> Shrink conventional magnetic grains any smaller and
                      room-temperature thermal energy flips bits spontaneously. Fixing this requires ultra-high-coercivity
                      media that normal write poles cannot flip alone.
                    </li>
                    <li>
                      <strong>HAMR (Heat-Assisted Magnetic Recording):</strong> Places a{' '}
                      <strong>nanosecond near-field laser</strong> on the write head to heat a ~20 nm spot on FePt
                      (iron-platinum) grains for ~1 ns, lowering coercivity during the write before rapid cooling locks
                      the bit—shipping <strong>30–36+ TB</strong> drives!
                    </li>
                    <li>
                      <strong>MAMR (Microwave-Assisted Magnetic Recording):</strong> Uses a spin-torque oscillator to
                      apply a targeted microwave magnetic field near the write pole (ePMR / FC-MAMR), boosting bit
                      density to <strong>20–28+ TB</strong> without laser heating.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">The IOPS/TB Crisis &amp; Dual-Actuator (MACH.2)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>IOPS/TB Collapse:</strong> Jumping from 4 TB to 32 TB left single-actuator random IOPS
                      stuck at ~120, slashing <strong>IOPS per terabyte</strong> by <strong>8×</strong> (30 → 3.75
                      IOPS/TB) and stretching RAID/Ceph rebuilds!
                    </li>
                    <li>
                      <strong>Dual-Actuator HDDs (Seagate MACH.2):</strong> Splits the actuator comb into{' '}
                      <strong>two independent VCM arms</strong> inside one 3.5&rdquo; drive—exposing two independent
                      logical LUNs (~15–18 TB each) that seek simultaneously.
                    </li>
                    <li>
                      <strong>Measured Payoff:</strong> Doubles random IOPS (~120 → <strong>~240+ IOPS</strong>) and
                      sequential bandwidth (~260 → <strong>~520 MB/s</strong>) per chassis bay without requiring extra
                      rack slots.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how 2024–2026 HDD engineering splits into two orthogonal battles:
              </p>
              <ol>
                <li>
                  <strong>Areal density (Left panel — HAMR &amp; MAMR):</strong> Both technologies solve the{' '}
                  <em>write-ability trilemma</em>: to shrink bits further without thermal bit rot, grains must have high
                  magnetic stability (coercivity), which normal inductive heads cannot overwrite—so HAMR uses focused
                  nanosecond heat and MAMR uses microwave-assisted switching to write denser tracks.
                </li>
                <li>
                  <strong>Actuator bandwidth (Right panel — MACH.2):</strong> Capacity scaled 8× faster than seek speed!
                  Unless clusters either deploy dual-actuator drives or pair single-actuator 30+ TB HDDs with NVMe SSDs
                  for small objects and metadata, random metadata lookups starve the entire pool.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'sota-linux-zoned-and-triage',
          title: 'Linux Zoned Stack & Production Triage (iostat, smartctl, blkzone)',
          subtitle: 'How Btrfs/F2FS/ZenFS drive HM-SMR cleanly—and exact CLI commands to catch DM-SMR, RV throttling, and shoe-shining.',
          tag: 'Production Ops',
          fragments: 2,
          takeaway:
            'Run Btrfs Zoned, F2FS, zonefs, or RocksDB ZenFS natively on HM-SMR; in production incidents, combine blkzone, smartctl (temp/RV/model), and iostat -xz 1 (aqu-sz vs await) to isolate bottlenecks immediately.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">The Linux Zoned Storage Stack</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>Btrfs Zoned &amp; F2FS (Flash-Friendly File System):</strong> Both Linux filesystems
                      natively understand ZBC/ZAC zones—allocating copy-on-write extents strictly at each zone&apos;s{' '}
                      <strong>WP (Write Pointer)</strong> and issuing <code>BLKRESETZONE</code> on reclaim.
                    </li>
                    <li>
                      <strong>zonefs &amp; RocksDB ZenFS:</strong> <code>zonefs</code> exposes each 256 MiB zone as one
                      append-only file for user-space engines; <strong>ZenFS</strong> lets RocksDB place SSTable levels
                      directly onto HM-SMR/ZNS zones with zero double-logging.
                    </li>
                    <li>
                      <strong>Legacy Bridge (<code>dm-zoned</code>):</strong> Device-mapper target providing random-write
                      compatibility over HM-SMR (though native zoned engines perform far better).
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Production Triage: blkzone, smartctl &amp; iostat</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>Identify Drive Type:</strong> Run <span className="mono">lsblk -d -o NAME,ZONED</span> or{' '}
                      <span className="mono">blkzone report /dev/sdX</span> (<code>host-managed</code> = HM-SMR;{' '}
                      <code>none</code> = CMR <em>or</em> sneaky DM-SMR—check model family via{' '}
                      <span className="mono">smartctl -i /dev/sdX</span>!).
                    </li>
                    <li>
                      <strong>Diagnose RV &amp; Queue Stalls:</strong> Run <span className="mono">iostat -xz 1</span>: if{' '}
                      <span className="mono">%util = 100%</span> and <span className="mono">await</span> spikes above
                      500 ms while <span className="mono">wMB/s</span> drops below 20 MB/s, suspect DM-SMR RMW cliffs or{' '}
                      <strong>RV</strong> write aborts. Inspect <span className="mono">smartctl -a</span> for high{' '}
                      <em>Drive Temperature</em>, <em>Command Timeout</em>, or <em>G-Sense Error Rate</em>.
                    </li>
                    <li>
                      <strong>Stop Tape Shoe-Shining:</strong> Stage archival writes on NVMe/CMR-HDD spools and flush to
                      LTO drives at full 400 MB/s bursts.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Keep these two operational checklists side by side when designing or debugging storage fleets:
              </p>
              <ul>
                <li>
                  <strong>Design checklist (Left panel):</strong> Whenever deploying HM-SMR drives, pick a filesystem or
                  engine that speaks ZBC/ZAC natively (<strong>Btrfs Zoned</strong>, <strong>F2FS</strong>,{' '}
                  <strong>RocksDB ZenFS</strong>, or <code>zonefs</code>) and verify that Linux sets the{' '}
                  <code>mq-deadline</code> scheduler so zone-append ordering is enforced in the block layer.
                </li>
                <li>
                  <strong>Incident triage checklist (Right panel):</strong> Note why <code>lsblk -o ZONED</code> alone
                  cannot catch <strong>DM-SMR</strong>: because DM-SMR disguises itself as a normal block device,{' '}
                  <code>lsblk</code> reports <code>none</code>! You must cross-check the drive model via{' '}
                  <code>smartctl -i</code> and correlate <code>iostat -xz 1</code> metrics (high <code>aqu-sz</code> and{' '}
                  <code>await</code> with collapsed <code>wMB/s</code>) alongside <code>smartctl -a</code> temperature,
                  command-timeout, and vibration/G-sense counters.
                </li>
              </ul>
              <Callout kind="production" title="Hybrid Tiering Rule for 30+ TB HDDs">
                Hyperscale clusters reserve 30–36 TB HDDs strictly for large sequential blobs (≥ 1–4 MiB chunks) and
                offload all 4 KiB metadata, indexes, and write-ahead logs to NVMe SSDs—preventing 10 ms mechanical seeks
                on tiny reads.
              </Callout>
            </>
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
              Both HDDs and tape demand respecting physical mechanics: keep random 4 KiB IOPS off single-actuator
              spinning platters (or deploy dual-actuator MACH.2 + NVMe metadata tiering), spool tape writes into
              high-speed buffers so LTO streams at 400 MB/s without shoe-shining, and batch cold recalls by cartridge ID
              and linear offset.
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
          subtitle: 'Run three guided experiments across ZBR Seek/Rotation, CMR vs. DM-SMR vs. HM-SMR, and Tape M/M/c tabs.',
          tag: 'Interactive Lab',
          visual: <HddSmrTapeQueueLab />,
          notes: (
            <>
              <p>
                Work through these three solo experiments in order to lock in the physics of Chapter 2:
              </p>
              <ol>
                <li>
                  <strong>Experiment 1 — ZBR Bandwidth Cliff &amp; RV Retries (Tab 1: <code>1. ZBR &amp; Seek/Rot</code>):</strong>{' '}
                  Keep <code>7200 RPM</code> and drag <code>ZBR LBA Position</code> from <code>10% (Outer Zone)</code>{' '}
                  to <code>95% (Inner Zone)</code>. Observe <code>ZBR Sequential BW</code> drop roughly in half (
                  <code>~256 MB/s → ~137 MB/s</code>), while <code>Max Random 4 KiB IOPS</code> stays flat (~82 IOPS)
                  because 8.0 ms seek + 4.17 ms half-rotation dominate. Next, click <code>JBOD Vibration: OFF</code>{' '}
                  to toggle it <strong>ON</strong>: watch the <code>+9.58 ms</code> RV retry penalty slash random IOPS
                  almost in half (~46 IOPS)! Finally, click <code>15000 RPM</code> to verify that doubling spindle speed
                  only halves rotational latency (<code>4.17 ms → 2.00 ms</code>) while <code>T_seek</code> still limits
                  random IOPS.
                </li>
                <li>
                  <strong>Experiment 2 — Exposing the DM-SMR RMW Cliff (Tab 2: <code>2. CMR vs. SMR Cliff</code>):</strong>{' '}
                  Start with <code>DM-SMR (Drive-Managed)</code> and <code>Random 4 KiB Overwrites</code>. Click{' '}
                  <code>Write +5 GiB Burst</code> three times (15 GiB): writes look normal (<code>9.50 ms</code>,{' '}
                  <code>135 IOPS</code>) because they land in the hidden 20 GiB CMR media cache. Click one more time to
                  reach <code>20 GiB</code>: the cache hits 100%, and <code>Write Latency (p99)</code> explodes{' '}
                  <strong>~195×</strong> to <code>1.85 s</code> (<code>35 IOPS</code>, <code>0.14 MB/s</code>)! Now
                  switch to <code>HM-SMR (ZBC/ZAC)</code>: under random overwrites it immediately rejects (
                  <code>ILLEGAL REQUEST</code>); click <code>Sequential Zone Append</code> to restore clean{' '}
                  <code>245.00 MB/s</code> with zero RMW cliffs.
                </li>
                <li>
                  <strong>Experiment 3 — Erlang-C Divergence on LTO Tape (Tab 3: <code>3. LTO Tape M/M/c</code>):</strong>{' '}
                  Keep <code>c = 4</code> drives and <code>1/μ = 75 s</code> (max capacity{' '}
                  <code>4 × 60/75 = 3.20 mounts/min</code>). Slide <code>Recall Arrival Rate (λ)</code> from{' '}
                  <code>1.5</code> (<code>ρ = 46.9%</code>, wait <code>~4 s</code>) → <code>2.5</code> (
                  <code>ρ = 78.1%</code>, wait <code>~32 s</code>) → <code>3.0</code> (<code>ρ = 93.8%</code>, queue
                  wait jumps to <code>~162 s</code>, TTFB <code>~4.0 min</code>) → <code>3.5</code> (
                  <code>ρ = 109.4%</code>, queue diverges to <code>∞</code>!). Then raise <code>c</code> from{' '}
                  <code>4</code> to <code>6</code> drives (or lower <code>λ</code> via cartridge batching) to bring{' '}
                  <code>ρ</code> safely below 75%.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
