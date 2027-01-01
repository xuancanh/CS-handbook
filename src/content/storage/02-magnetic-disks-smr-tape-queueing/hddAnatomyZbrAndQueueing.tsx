import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function HddAnatomyZbrSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="HDD physical platter with Zone Bit Recording (outer tracks holding 2x sectors vs inner tracks), spindle motor, and voice-coil actuator arm"
    >
      <defs>
        <marker id="hddArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Platter + Actuator */}
      <circle cx="155" cy="122" r="102" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
      {/* Outer ZBR Zone */}
      <circle cx="155" cy="122" r="94" fill="none" stroke="var(--accent)" strokeWidth="14" strokeOpacity="0.22" />
      <circle cx="155" cy="122" r="94" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="6 3" />
      {/* Mid ZBR Zone */}
      <circle cx="155" cy="122" r="68" fill="none" stroke="var(--ok)" strokeWidth="12" strokeOpacity="0.2" />
      {/* Inner ZBR Zone */}
      <circle cx="155" cy="122" r="44" fill="none" stroke="var(--warn)" strokeWidth="12" strokeOpacity="0.22" />
      <circle cx="155" cy="122" r="44" fill="none" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Spindle */}
      <circle cx="155" cy="122" r="20" fill="var(--bg-elevated)" stroke="var(--text-muted)" strokeWidth="2" />
      <text x="155" y="125" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
        7200 RPM
      </text>

      {/* Actuator pivot & arm */}
      <circle cx="305" cy="195" r="14" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="305" y="198" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--purple)">VCM</text>
      <line x1="296" y1="186" x2="218" y2="112" stroke="var(--text)" strokeWidth="5" strokeLinecap="round" />
      <circle cx="218" cy="112" r="5" fill="var(--danger)" />
      <text x="225" y="102" fontSize="8" fontWeight="700" fill="var(--danger)">
        TMR Head (~5 nm fly height)
      </text>

      {/* Outer/Inner Labels */}
      <text x="155" y="34" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">
        Outer Zone (LBA 0): 2πR_out ≈ 2× sectors/rev
      </text>
      <text x="155" y="164" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--warn)">
        Inner Zone: ~0.5× BW
      </text>

      {/* Right: ZBR Zone Diagram & Seek Breakdown */}
      <rect x="360" y="16" width="424" height="102" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="376" y="36" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Zone Bit Recording (ZBR): Constant ω = 120 rev/s (7200 RPM)
      </text>
      <rect x="376" y="48" width="380" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="566" y="59" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Zone 0 (Outer, LBA 0..15%): ~265 MB/s · Short-Stroke Target
      </text>
      <rect x="376" y="70" width="285" height="16" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="518" y="81" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zone 8 (Mid): ~200 MB/s
      </text>
      <rect x="376" y="92" width="215" height="16" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="483" y="103" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Zone 15 (Inner): ~125 MB/s (2× Drop!)
      </text>

      <rect x="360" y="130" width="424" height="98" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="376" y="150" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        Random 4 KiB I/O Budget = Seek + Rotate + Settle + Transfer
      </text>
      <text x="376" y="170" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        T_seek ≈ 4.0–8.5 ms (radial actuator arm + track settle)
      </text>
      <text x="376" y="187" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        T_rot  = 0.5 × (60 s / 7200) = 4.17 ms (mean half-revolution)
      </text>
      <text x="376" y="204" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        T_xfer = 4 KiB / 250 MB/s = 0.016 ms (negligible!)
      </text>
      <text x="376" y="220" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Total ≈ 8.2–12.7 ms → Cap = 80–125 Random IOPS!
      </text>
    </svg>
  );
}

export const hddAnatomyZbrTopic: Topic = {
  id: 'hdd-anatomy-zbr-queueing',
  number: '2.1',
  title: 'HDD Physics, Zone Bit Recording (ZBR) & NCQ/Vibration',
  summary:
    'Derive why 7200 RPM mechanics cap random 4 KiB IOPS at ~100–200, how Zone Bit Recording halves inner-track bandwidth, and how NCQ/SPTF fights Rotational Vibration.',
  status: 'ready',
  sections: [
    {
      id: 'hdd-anatomy-seek-rot',
      number: '2.1.1',
      title: 'HDD Physical Anatomy & The 100–200 Random IOPS Law',
      depth: 'concept',
      summary:
        'Start from platters, tracks, sectors, 7200 RPM spin, and actuator seek time, then compute exact random 4 KiB vs. 1 MiB IOPS and explore NCQ/SPTF scheduling.',
      terms: ['Platter', 'Track', 'Sector', 'Voice-Coil Actuator', 'Seek Time', 'Rotational Latency', '7200 RPM', 'NCQ', 'SPTF'],
      slides: [
        {
          id: 'hdd-mechanics-primer',
          title: 'First Principles: Platter, Track, Sector, Spin & Actuator Seek',
          subtitle: 'Why a spinning hard drive behaves like a robotic record player—locking random 4 KiB IOPS to ~100–200.',
          tag: 'Physical Primer',
          fragments: 2,
          takeaway:
            'Inside an HDD, a single actuator arm swings across spinning magnetic platters at 7,200 RPM (8.33 ms per full turn), forcing ~8–12 ms of physical wait per random request.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Core Mechanical Parts (Plain English)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>Platter:</strong> Rigid glass or aluminum disc coated with microscopic magnetic grains.
                      Enterprise drives stack 9–11 platters on one central axle spinning inside sealed{' '}
                      <strong>helium</strong> (less air drag and flutter).
                    </li>
                    <li>
                      <strong>Track &amp; Sector:</strong> Each platter surface is divided into hundreds of thousands of
                      concentric circular rings called <strong>tracks</strong>, sliced along the ring into fixed{' '}
                      <strong>sectors</strong> (512 B or 4 KiB each), addressed sequentially by{' '}
                      <strong>LBA (Logical Block Address)</strong>.
                    </li>
                    <li>
                      <strong>Actuator Arm &amp; Read/Write Head:</strong> A <strong>VCM (Voice-Coil Motor)</strong>{' '}
                      swings a comb of arms carrying <strong>TMR (Tunnel Magnetoresistive)</strong> heads flying ~5 nm
                      above the spinning magnetic surface.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Why Random IOPS Caps at ~100–200</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>Spindle Speed (7,200 RPM):</strong> At 7,200 revolutions per minute (120 turns/sec), one
                      full turn takes <span className="mono">60 s / 7,200 = 8.33 ms</span>. On average, the target sector
                      is halfway around, adding <strong>4.17 ms average rotational latency</strong>.
                    </li>
                    <li>
                      <strong>Seek + Settle Time (~4–8.5 ms):</strong> Moving the actuator arm radially to a new track
                      and damping microscopic vibration before reading or writing adds another 4–8.5 ms.
                    </li>
                    <li>
                      <strong>The Consequence:</strong> One random 4 KiB read waits ~8–12 ms in mechanical motion—so{' '}
                      <strong>IOPS (I/O Operations Per Second)</strong> caps at{' '}
                      <span className="mono">1 / 0.010 s ≈ 100–150 IOPS</span>, even over a fast 12 Gbps SAS cable!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before writing down equations, picture what physically happens when an application issues a random 4 KiB
                read to a spinning disk. Unlike an SSD—where electricity routes directly to a flash die in microseconds—a
                Hard Disk Drive (HDD) must align two separate physical motions in space and time:
              </p>
              <ul>
                <li>
                  <strong>Radial motion (Seek):</strong> The <strong>VCM (Voice-Coil Motor)</strong> swings the actuator
                  arm radially across the platter until the read/write head hovers over the target concentric{' '}
                  <strong>track</strong>, then waits fractions of a millisecond for mechanical ringing to stop (track
                  settle).
                </li>
                <li>
                  <strong>Angular motion (Rotation):</strong> Even after the head reaches the right ring, the target 4 KiB{' '}
                  <strong>sector</strong> may be on the opposite side of the platter. At <strong>7,200 RPM</strong>, one
                  revolution takes <code>8.33 ms</code>, so the expected wait for a randomly located sector is half a
                  turn: <code>4.17 ms</code>.
                </li>
              </ul>
              <p>
                Notice also the crucial <strong>single-actuator constraint</strong>: although a 22 TB drive holds 10
                platters (20 magnetic surfaces and 20 heads), all 20 heads are bolted onto one rigid comb. Only{' '}
                <em>one</em> head can actively read or write at a given instant—so stacking more platters adds capacity,
                not random IOPS!
              </p>
            </>
          ),
        },
        {
          id: 'hdd-mechanics-anatomy',
          title: 'Guided Anatomy & Latency Derivation: Seek + Rotation + Transfer',
          subtitle: 'Walk the platter-to-time diagram and derive why transferring 4 KiB takes 0.2% of the total I/O.',
          tag: 'Physical Mechanics',
          fragments: 1,
          takeaway:
            'A 7200 RPM disk spends ~4.17 ms waiting on average half-rotation plus ~4–8.5 ms seeking and settling the head, locking random 4 KiB IOPS to ~80–125 regardless of SATA/SAS link speed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <HddAnatomyZbrSvg />
              <Fragment index={1}>
                <Derivation
                  title="First-Principles HDD I/O Latency & Effective IOPS"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Rotational Period & Expected Half-Rotation Delay',
                      tex: 'T_{\\text{rev}} = \\frac{60}{\\text{RPM}}, \\quad \\mathbb{E}[T_{\\text{rot}}] = \\frac{T_{\\text{rev}}}{2} = \\frac{60}{2 \\times 7200} = 4.17\\text{ ms}',
                      note: 'Variables: T_rev = time for one full platter revolution (8.33 ms at 7200 RPM); RPM = spindle revolutions per minute; E[T_rot] = average rotational wait (half a turn). Even at 15,000 RPM, E[T_rot] only drops to 2.00 ms, and modern 18–30 TB helium drives standardize on 7200 RPM for power/thermal stability.',
                    },
                    {
                      label: '2. Total Service Time for Request Size S',
                      tex: 'T_{\\text{I/O}}(S) = T_{\\text{seek}} + T_{\\text{rot}} + \\frac{S}{BW_{\\text{zone}}}',
                      note: 'Variables: T_seek = radial actuator seek + settle (~4–8.5 ms); T_rot = rotational latency (~4.17 ms); S = request byte size; BW_zone = local sequential transfer rate (~125–265 MB/s). For S = 4 KiB at 250 MB/s, S / BW_zone is just 16 μs—99.8% of latency is mechanical motion!',
                    },
                    {
                      label: '3. Why Large Sequential I/Os Amortize Mechanics',
                      tex: '\\text{Eff\\_BW}(S) = \\frac{S}{T_{\\text{mech}} + S / BW_{\\text{zone}}}, \\quad T_{\\text{mech}} = T_{\\text{seek}} + T_{\\text{rot}}',
                      note: 'Variables: Eff_BW(S) = effective sustained bandwidth for a contiguous chunk of size S; T_mech = total positioning delay (~10 ms). To hit ≥ 90% of peak platter speed (250 MB/s) when T_mech = 10 ms, each contiguous sweep must be S ≥ 9 × 250 MB/s × 10 ms = 22.5 MB!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk carefully through the diagram above from left to right:
              </p>
              <ol>
                <li>
                  <strong>Left platter &amp; VCM arm:</strong> The spinning disc is partitioned into concentric radial
                  bands—outer (blue), middle (green), and inner (amber)—around the <code>7200 RPM</code> central spindle.
                  The purple <strong>VCM</strong> pivot swings the rigid black arm so the red <strong>TMR</strong> head
                  flies just <strong>~5 nm</strong> above the magnetic surface (about 1/10,000th the width of a human
                  hair!).
                </li>
                <li>
                  <strong>Top-right ZBR bars:</strong> Because outer tracks have roughly double the circumference of inner
                  tracks, outer Zone 0 (<code>LBA 0</code> onward) streams at <code>~265 MB/s</code>, mid Zone 8 drops to{' '}
                  <code>~200 MB/s</code>, and inner Zone 15 falls to <code>~125 MB/s</code>.
                </li>
                <li>
                  <strong>Bottom-right time budget:</strong> Adding <code>T_seek</code> (4.0–8.5 ms) +{' '}
                  <code>T_rot</code> (4.17 ms) + <code>T_xfer</code> (0.016 ms for 4 KiB) gives{' '}
                  <code>8.2–12.7 ms</code> total, capping random 4 KiB throughput at <strong>80–125 IOPS</strong>.
                </li>
              </ol>
              <Callout kind="invariant" title="Write Seek Penalty">
                Random <strong>writes</strong> on an HDD are slightly slower than random reads (~8–10 ms vs. ~7–8 ms
                seek) because the servo loop must settle within stricter off-track tolerances before energizing the write
                pole—otherwise stray magnetic flux could corrupt adjacent tracks!
              </Callout>
            </>
          ),
        },
        {
          id: 'hdd-worked-io-math',
          title: 'Worked Example: Exact IOPS & MB/s at 4 KiB vs. 1 MiB',
          subtitle: 'Calculate on paper why a 250 MB/s platter delivers 0.42 MB/s under random 4 KiB and 76–250 MB/s under large I/Os.',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'With T_seek = 5.5 ms and T_rot = 4.17 ms, a 4 KiB random I/O spends 9.69 ms for 0.016 ms of data transfer (103 IOPS = 0.42 MB/s), whereas 1 MiB amortizes positioning to 75.6 MB/s and multi-MiB streaming hits ~250 MB/s.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Baseline Drive Parameters (7200 RPM Enterprise Nearline HDD)</div>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Assume <span className="mono">T_seek = 5.50 ms</span> (typical read seek + settle),{' '}
                  <span className="mono">T_rot = 4.17 ms</span> (7200 RPM half-rotation), and local zone streaming rate{' '}
                  <span className="mono">BW_zone = 250 MB/s</span> (<span className="mono">250,000,000 B/s</span>).
                  Combined mechanical delay per jump: <span className="mono">T_mech = 5.50 + 4.17 = 9.67 ms</span>.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Case A: Random 4 KiB (4,096 B)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li>
                        <strong>Transfer time:</strong>{' '}
                        <span className="mono">4,096 B / 250,000,000 B/s = 0.0000164 s = 0.016 ms</span>.
                      </li>
                      <li>
                        <strong>Total I/O time:</strong>{' '}
                        <span className="mono">9.67 ms + 0.016 ms = 9.686 ms (0.009686 s)</span>.
                      </li>
                      <li>
                        <strong>Achieved IOPS:</strong>{' '}
                        <span className="mono">1 / 0.009686 s = 103.2 IOPS</span>.
                      </li>
                      <li>
                        <strong>Achieved MB/s:</strong>{' '}
                        <span className="mono">103.2 × 4,096 B = 422,707 B/s ≈ 0.42 MB/s</span> (only{' '}
                        <strong>0.17%</strong> of platter speed!).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Case B: 1 MiB (1,048,576 B) &amp; Sequential</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li>
                        <strong>1 MiB Transfer time:</strong>{' '}
                        <span className="mono">1,048,576 B / 250,000,000 B/s = 4.19 ms</span>.
                      </li>
                      <li>
                        <strong>1 MiB Random Total I/O time:</strong>{' '}
                        <span className="mono">9.67 ms + 4.19 ms = 13.86 ms</span> →{' '}
                        <span className="mono">72.1 IOPS × 1.049 MB = 75.6 MB/s</span> (<strong>180× faster</strong>!).
                      </li>
                      <li>
                        <strong>Pure Sequential Stream (25+ MiB):</strong> Head steps to the next adjacent track in{' '}
                        <span className="mono">~0.5 ms</span> instead of seeking across the platter, sustaining{' '}
                        <strong>~245–250 MB/s</strong> (~60,000 equivalent 4 KiB blocks/s).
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
                Work through the two boxes above line by line to see why block size is everything on spinning disks:
              </p>
              <ol>
                <li>
                  In <strong>Case A (4 KiB random)</strong>, the platter reads 4,096 bytes in just <strong>16 microseconds</strong>{' '}
                  (<code>0.016 ms</code>), yet the actuator spent <code>9,670 μs</code> getting into position. That
                  means <strong>99.83% of the time</strong> the drive is not transferring user bytes at all—yielding{' '}
                  <code>103 IOPS</code> and <code>0.42 MB/s</code>.
                </li>
                <li>
                  In <strong>Case B (1 MiB)</strong>, paying one <code>9.67 ms</code> seek+rotation lets the drive read{' '}
                  <code>256×</code> more data in <code>4.19 ms</code>, jumping throughput from <code>0.42 MB/s</code> to{' '}
                  <code>75.6 MB/s</code>. And when streaming multi-megabyte files sequentially, track-to-track skew
                  aligns the next track immediately as the head steps over, approaching the full <code>250 MB/s</code>{' '}
                  platter ceiling.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'hdd-ncq-sptf-heuristics',
          title: 'NCQ / SPTF Scheduling & Production HDD Heuristics',
          subtitle: 'How drive firmware reorders up to 32 queued commands in 2D—and why production stacks keep random I/O off HDDs.',
          tag: 'Scheduling & Heuristics',
          fragments: 2,
          takeaway:
            'Drive-internal NCQ/SPTF raises random HDD IOPS modestly (from ~100 to ~180) by sorting in 2D (track + platter angle), but production systems must batch writes sequentially and offload 4 KiB metadata to NVMe.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">NCQ &amp; SPTF: 2D Firmware Reordering</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>NCQ (Native Command Queueing):</strong> SATA drives accept up to <strong>32</strong>{' '}
                      in-flight commands (SAS <strong>TCQ</strong>, Tagged Command Queueing, accepts up to 256) so the
                      drive’s microcontroller—not the OS—picks execution order.
                    </li>
                    <li>
                      <strong>Why OS Elevators Lose:</strong> Linux <code>SCAN</code>/<code>C-SCAN</code> only see
                      1D LBA numbers. Drive firmware uses <strong>SPTF (Shortest Positioning Time First)</strong> in 2D
                      (radial track distance + exact angular platter phase), grabbing whichever queued sector passes
                      under the head next!
                    </li>
                    <li>
                      <strong>Modest Gain:</strong> At Queue Depth 16–32, SPTF shrinks average seek+rotation from ~9.7 ms
                      to ~5.5 ms, lifting random IOPS from ~103 to <strong>~160–190 IOPS</strong>.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Production Design Heuristics</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                    <li>
                      <strong>Never Put 4 KiB OLTP or Metadata on HDD:</strong> Always pair capacity HDDs with NVMe SSDs
                      for B-trees, filesystem journals, Ceph RocksDB/BlueFS metadata, or ZFS SLOG/special vdevs.
                    </li>
                    <li>
                      <strong>Batch into ≥ 1–4 MiB Sequential Chunks:</strong> Log-structured object stores and Kafka
                      append logs keep the head streaming sequentially so one 10 ms seek amortizes over megabytes.
                    </li>
                    <li>
                      <strong>Avoid Unbounded Queue Depth:</strong> Beyond <code>QD = 8–16</code> on a single actuator,
                      Little’s Law converts extra concurrency into <strong>100–500 ms tail latency</strong> and risks
                      starving distant tracks without <code>mq-deadline</code> age limits.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>NCQ/SPTF</strong> helps a little—but cannot perform miracles. On an NVMe SSD, going from
                QD=1 to QD=32 increases IOPS by <strong>30×–80×</strong> because 16 internal NAND flash channels execute
                reads in true hardware parallelism. On an HDD, there is still only <strong>one actuator</strong>: NCQ
                simply lets SPTF pick the closest sector on the spinning disc out of 32 candidates, gaining roughly{' '}
                <strong>1.5×–1.8×</strong> IOPS at the cost of higher variance and potential tail starvation.
              </p>
              <Callout kind="production" title="Avoid NCQ Starvation in Mixed Workloads">
                If 31 sequential video reads keep the head busy in outer Zone 0, SPTF could starve a single inner-track
                database lookup indefinitely. Production systems pair NCQ with Linux <code>mq-deadline</code> (or{' '}
                <code>bfq</code>) expiration timers and SATA NCQ priority bits so aged requests are forced through.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'zbr-ncq-vibration',
      number: '2.1.2',
      title: 'Zone Bit Recording (ZBR), NCQ Scheduling & Vibration Throttling',
      depth: 'mechanism',
      summary:
        'Understand why outer LBAs stream 2× faster than inner LBAs under CAV, how short-stroking and SPTF interact with ZBR geometry, and why chassis vibration kills dense JBOD performance.',
      terms: ['Zone Bit Recording', 'CAV', 'Short-Stroking', 'NCQ', 'SPTF', 'Rotational Vibration', 'JBOD'],
      slides: [
        {
          id: 'zbr-and-short-stroking',
          title: 'Zone Bit Recording (ZBR) & The Outer-vs.-Inner 2× Cliff',
          subtitle: 'Outer tracks have ~2× circumference at constant angular velocity, doubling bits passed per millisecond.',
          tag: 'Disk Geometry',
          fragments: 2,
          takeaway:
            'ZBR packs more sectors onto outer tracks at constant RPM (CAV): LBA 0 (outer diameter) delivers ~2× the MB/s of max LBA (inner diameter), which is why empty-drive benchmarks mislead and short-stroking works.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Why ZBR Drops 2× Across the LBA Space</div>
                  <MathFormula tex="BW(r) = \omega \cdot (2\pi r) \cdot \rho_{\text{linear}} \propto r" display />
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.3rem', lineHeight: 1.5 }}>
                    <strong>Variables:</strong> <span className="mono">BW(r)</span> = sequential bandwidth at radius{' '}
                    <span className="mono">r</span>; <span className="mono">ω</span> = constant spindle angular velocity
                    (120 rev/s at 7200 RPM, called <strong>CAV — Constant Angular Velocity</strong>);{' '}
                    <span className="mono">2πr</span> = track circumference; <span className="mono">ρ_linear</span> =
                    fixed max magnetic bit density (bits/inch).
                  </div>
                  <ul style={{ margin: '0.45rem 0 0', paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      Outer radius (<span className="mono">r ≈ 45 mm</span>) has ~2.1× the circumference of inner radius (
                      <span className="mono">r ≈ 21 mm</span>) → <strong>~265 MB/s outer vs. ~125 MB/s inner</strong>.
                    </li>
                    <li>
                      <strong>Empty-Drive Benchmark Trap:</strong> Drives map <strong>LBA 0</strong> to the fast outer
                      edge. As a disk fills past 80%, writes land on inner zones and sequential speed drops in half!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Short-Stroking &amp; 2D Zone-Aware Scheduling</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Short-Stroking:</strong> Partitioning only the outer 15–20% of LBAs keeps sequential{' '}
                      <span className="mono">BW</span> near ~250–265 MB/s <em>and</em> shrinks max radial arm travel,
                      cutting seek time from ~8 ms to ~3.5 ms (doubling random <strong>IOPS</strong> from ~105 to ~210!).
                    </li>
                    <li>
                      <strong>How ZBR + NCQ/SPTF Interact:</strong> Inside each ZBR zone, tracks hold a fixed sector count
                      with deliberate angular <em>track skew</em> so sequential reads cross track boundaries without
                      missing a turn. Drive firmware uses <strong>NCQ (Native Command Queueing)</strong> +{' '}
                      <strong>SPTF (Shortest Positioning Time First)</strong> with exact zone-table knowledge to pick the
                      fastest next sector.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the equation on the left panel first. Why doesn&apos;t the drive just spin faster on inner
                tracks? Because a <strong>CAV (Constant Angular Velocity)</strong> spindle motor stays locked at 7,200 RPM
                (<code>ω = 120 rev/s</code>) continuously—changing RPM on the fly would take seconds of motor inertia.
                And because magnetic grains allow a fixed maximum linear bit spacing <code>ρ_linear</code> along the
                track, the outer ring (<code>2π × 45 mm ≈ 283 mm</code>) physically holds over twice as many 4 KiB
                sectors as the inner ring (<code>2π × 21 mm ≈ 132 mm</code>).
              </p>
              <p>
                <strong>ZBR (Zone Bit Recording)</strong> groups nearby tracks into ~15–30 radial zones that share the
                same sectors-per-track clock frequency. That explains two classic production surprises:
              </p>
              <ul>
                <li>
                  <strong>Why fresh-drive benchmarks lie:</strong> Testing a brand-new 20 TB drive writes near{' '}
                  <code>LBA 0</code> (Zone 0) and reports <code>265 MB/s</code>. Six months later, when the filesystem is
                  85% full, appends hit Zone 14–15 at <code>125 MB/s</code>.
                </li>
                <li>
                  <strong>How Short-Stroking trades capacity for speed:</strong> If you buy 20 TB drives and partition
                  only the first 3 TB, the actuator never swings past the outer band—simultaneously pinning bandwidth at
                  peak outer-zone speed and halving seek distance.
                </li>
              </ul>
              <Callout kind="pitfall" title="NCQ Starvation & Host Timeout Traps">
                Aggressive hardware SPTF inside NCQ can starve a lonely request on an inner ZBR zone while servicing a
                hot cluster of outer-zone requests. That is why SATA/SAS supports NCQ Priority/Deadline hints and Linux{' '}
                <code>mq-deadline</code> caps request wait age before dispatching to the Host Bus Adapter.
              </Callout>
            </>
          ),
        },
        {
          id: 'rotational-vibration-jbod',
          title: 'Mechanical Reality: Rotational Vibration (RV) Throttling in Dense Racks',
          subtitle: 'In 60-bay 4U JBODs, adjacent actuators and chassis fans shake heads off-track—causing missed revolutions.',
          tag: 'Physical Trap',
          fragments: 1,
          takeaway:
            'High-frequency chassis vibration forces missed revolutions (full 8.33 ms penalties per write abort) and RVFF accelerometer compensation; failing RV sensors silently cut array throughput by 50–80%.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Why Dense JBOD Chassis Vibrate Heads Off-Track</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      Modern 24 TB drives pack <strong>&gt;500,000 TPI (Tracks Per Inch)</strong>—meaning each track is{' '}
                      <strong>&lt;50 nm</strong> wide!
                    </li>
                    <li>
                      Inside a 60-bay 4U <strong>JBOD (Just a Bunch Of Disks)</strong> enclosure, 60 heavy VCM actuators
                      seeking simultaneously plus 15,000 RPM cooling fans inject acoustic and torsional{' '}
                      <strong>RV (Rotational Vibration)</strong> into every drive bay.
                    </li>
                    <li>
                      If the head drifts &gt;10% (~5 nm) off-track during a write, servo protection aborts the write to
                      protect neighbor tracks—wasting a full <strong>8.33 ms revolution</strong> to retry!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                <div className="panel-box-title">Enterprise Defenses: RVFF &amp; Dual-Stage Actuators</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <li>
                    <strong>RVFF (Rotational Vibration Feed-Forward):</strong> Enterprise nearline drives mount dual
                    piezoelectric accelerometers on the PCB to measure chassis twist and counter-steer the VCM before
                    off-track drift occurs. (Consumer desktop drives lack RVFF and collapse in multi-bay JBODs!)
                  </li>
                  <li>
                    <strong>Dual/Triple-Stage Piezo Micro-Actuators:</strong> Tiny piezoelectric actuators near the
                    head tip correct nanometer wobble 10× faster than swinging the entire VCM arm.
                  </li>
                  <li>
                    <strong>Acoustic Vibration Reality:</strong> In Brendan Gregg&apos;s famous 2008 datacenter test,
                    shouting next to an un-damped JBOD literally spiked disk write latency via sound-wave vibration!
                  </li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the critical difference between <strong>reads</strong> and <strong>writes</strong> under{' '}
                <strong>RV (Rotational Vibration)</strong>. During a read, slight off-track wobble only triggers an ECC
                retry or quick head re-center. During a <strong>write</strong>, energizing the magnetic write pole while
                drifted 10 nm sideways would overwrite and corrupt the adjacent track—so the servo firmware immediately
                inhibits the write gate and waits an entire <code>8.33 ms</code> platter turn to try that sector again.
              </p>
              <p>
                In production storage fleets, installing non-RVFF consumer drives inside dense 24- or 60-bay{' '}
                <strong>JBOD</strong> enclosures produces notorious performance cliffs: sequential writes cruise at 240
                MB/s on an idle rack, then suddenly collapse to 30–60 MB/s whenever chassis fans spin up or neighboring
                bays start a RAID rebuild!
              </p>
            </>
          ),
        },
        {
          id: 'check-zbr-rv',
          title: 'Retrieval Check: ZBR Geometry & Rotational Vibration',
          subtitle: 'Diagnose why outer-track benchmarks outperform nearly-full arrays and why dense racks stall.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A team benchmarks a fresh 20 TB 7200 RPM CMR HDD at LBA 0 and records 270 MB/s sequential writes. Six months later, at 88% disk utilization inside a crowded 60-bay 4U JBOD during a fan-speed spike, sequential writes drop to 75 MB/s with 0 smartctl media errors."
              prompt="Which combination of physical effects explains the 270 MB/s → 75 MB/s drop?"
              options={[
                {
                  id: 'a',
                  label: 'ZBR inner-zone track shrinkage cuts native bandwidth ~2× (~135 MB/s at 88% LBA), AND Rotational Vibration (RV) from the dense JBOD fans/drives triggers off-track write aborts requiring full 8.33 ms revolution retries',
                  detail: 'Inner diameter has ~0.5× sectors/rev; off-track write aborts lose entire platter revolutions',
                },
                {
                  id: 'b',
                  label: 'The spindle motor automatically steps down from 7200 RPM to 3600 RPM above 80% capacity',
                  detail: 'Drives spin slower on inner tracks',
                },
                {
                  id: 'c',
                  label: 'SATA/SAS controllers switch from NCQ to synchronous QD=1 polling past 16 TB',
                  detail: 'LBA addressing above 32 bits disables NCQ',
                },
                {
                  id: 'd',
                  label: 'The drive’s internal DRAM cache wore out and switched to 4 KiB random I/O',
                  detail: 'DRAM retention decays after 6 months',
                },
              ]}
              correctId="a"
              explanation="Two physical mechanisms compound here: (1) Because Zone Bit Recording keeps angular velocity constant (7200 RPM never slows down), writing at 88% LBA hits inner tracks with roughly half the circumference—cutting baseline sequential speed from ~270 MB/s to ~135 MB/s. (2) High chassis vibration from neighboring bays and high-RPM fans triggers off-track write protection aborts, burning full 8.33 ms revolutions per retry without logging permanent media errors."
            />
          ),
          terms: ['ZBR', 'Rotational Vibration', 'Write Abort', 'Off-Track'],
          notes: (
            <p>
              Takeaway for solo benchmarking and fleet validation: never judge an HDD from an empty-disk{' '}
              <code>LBA 0</code> run alone. Always measure across outer, middle, and inner ZBR zones (for example,{' '}
              <code>fio --offset=85%</code>) and validate write throughput inside a fully populated chassis with cooling
              fans at operational RPM so <strong>RV</strong> penalties appear before production deployment.
            </p>
          ),
        },
      ],
    },
  ],
};
