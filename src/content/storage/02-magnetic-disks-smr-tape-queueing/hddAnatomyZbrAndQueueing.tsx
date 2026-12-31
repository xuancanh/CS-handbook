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
        TMR Head (~5nm fly height)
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
      <rect x="376" y="92" width="190" height="16" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="471" y="103" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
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
        T_rot  = 0.5 × (60s / 7200) = 4.17 ms (mean half-revolution)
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
        'Break down voice-coil actuator seek, rotational latency at 7200 RPM, and head settle time to prove why interface speed (6G SATA vs 12G SAS) cannot fix random HDD IOPS.',
      terms: ['Platter', 'Voice-Coil Actuator', 'Seek Time', 'Rotational Latency', '7200 RPM'],
      slides: [
        {
          id: 'hdd-mechanics-anatomy',
          title: 'Inside a Spinning Hard Drive: Why Random IOPS Caps at ~100–200',
          subtitle: 'Moving a physical arm and waiting for a platter to spin takes milliseconds—100× slower than NAND.',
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
                      label: 'Rotational Period & Expected Half-Rotation Delay',
                      tex: 'T_{\\text{rev}} = \\frac{60}{\\text{RPM}}, \\quad \\mathbb{E}[T_{\\text{rot}}] = \\frac{T_{\\text{rev}}}{2} = \\frac{60}{2 \\times 7200} = 4.17\\text{ ms}',
                      note: 'Even at 15,000 RPM, E[T_rot] only drops to 2.00 ms; modern nearline helium drives (18–30 TB) standardize on 7200 RPM for power/thermal stability.',
                    },
                    {
                      label: 'Total Service Time for Request Size S',
                      tex: 'T_{\\text{I/O}}(S) = T_{\\text{seek}} + T_{\\text{rot}} + \\frac{S}{BW_{\\text{zone}}}',
                      note: 'For S = 4 KiB at 250 MB/s, transfer time is just 16 μs—99.8% of the latency is mechanical seek + rotation!',
                    },
                    {
                      label: 'Why Large Sequential I/Os Amortize Mechanics',
                      tex: '\\text{Eff\\_BW}(S) = \\frac{S}{T_{\\text{seek}} + T_{\\text{rot}} + S / BW_{\\text{zone}}}',
                      note: 'To achieve ≥ 90% of peak platter bandwidth (BW_zone = 250 MB/s) when T_mech = 10 ms, each contiguous I/O must be S ≥ 9 × 250 MB/s × 10 ms = 22.5 MB!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A modern nearline enterprise HDD packs 9–11 glass/aluminum platters spinning in sealed{' '}
                <strong>helium</strong> (reducing aerodynamic drag and flutter so thinner platters fit inside the 1-inch
                3.5&rdquo; form factor) on a single rigid spindle motor, serviced by a single{' '}
                <strong>voice-coil motor (VCM)</strong> actuator holding 18–22 <strong>TMR (Tunnel Magnetoresistive)</strong>{' '}
                heads flying ~5 nm above the magnetic film.
              </p>
              <p>
                Notice the crucial consequence of <strong>single-actuator physics</strong>: all 20 heads move together
                like a comb! Although the drive has 20 surfaces, only <em>one</em> head reads or writes at any microsecond
                (unless it is a specialized dual-actuator drive like Seagate MACH.2). Therefore, the physical IOPS ceiling
                is locked by <code>1 / (T_seek + T_rot) ≈ 1 / 0.010 s ≈ 100–150 IOPS</code>.
              </p>
              <Callout kind="invariant" title="Write Seek Penalty">
                Random <strong>writes</strong> on an HDD are slightly slower than random reads (~8–10 ms vs. ~7–8 ms
                seek) because the servo loop must settle within stricter off-track tolerances before energizing the write
                pole—otherwise it could corrupt adjacent tracks!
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
        'Understand why outer LBAs stream 2× faster than inner LBAs, how NCQ/SPTF reorders requests in 2D (track + angle), and why chassis vibration kills dense JBOD performance.',
      terms: ['Zone Bit Recording', 'Short-Stroking', 'NCQ', 'SPTF', 'Rotational Vibration'],
      slides: [
        {
          id: 'zbr-and-short-stroking',
          title: 'Zone Bit Recording (ZBR) & The Outer-vs.-Inner 2× Cliff',
          subtitle: 'Outer tracks have ~2× circumference at the same angular velocity, doubling bits passed per millisecond.',
          tag: 'Disk Geometry',
          fragments: 2,
          takeaway:
            'ZBR groups concentric tracks into zones of constant bit-density: LBA 0 (outer diameter) delivers ~2× the MB/s of max LBA (inner diameter), which is why benchmarks on empty drives mislead and short-stroking works.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Why ZBR Drops 2× Across the LBA Space</div>
                  <MathFormula tex="BW(r) = \omega \cdot (2\pi r) \cdot \rho_{\text{linear}} \propto r" display />
                  <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      Spindle angular velocity <span className="mono">ω</span> is constant (CAV), and maximum linear
                      flux density <span className="mono">ρ_linear</span> (bits/inch) is physically fixed by media grain
                      size.
                    </li>
                    <li>
                      Outer radius (<span className="mono">r ≈ 45 mm</span>) has ~2.1× the circumference of inner radius (
                      <span className="mono">r ≈ 21 mm</span>) → <strong>~265 MB/s outer vs. ~125 MB/s inner</strong>.
                    </li>
                    <li>
                      <strong>Pitfall:</strong> Filesystems fill LBA 0 upward—as a disk fills past 80%, tail throughput
                      drops in half!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Short-Stroking &amp; NCQ / SPTF Scheduling</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong>Short-Stroking:</strong> Partitioning only the outer 15–20% of LBAs cuts peak{' '}
                      <code>BW</code> drop to &lt;10% <em>and</em> shrinks max actuator travel, cutting seek time from
                      ~8 ms to ~3.5 ms (boosting random IOPS from ~110 to ~220!).
                    </li>
                    <li>
                      <strong>NCQ (Native Command Queueing, QD ≤ 32):</strong> Lets the drive firmware pick the next
                      command using <strong>SPTF (Shortest Positioning Time First)</strong>—minimizing{' '}
                      <span className="mono">T_seek + T_rot</span> in 2D (cylinder + angular angle), unlike OS-level 1D{' '}
                      <code>SCAN/C-SCAN</code> elevator algorithms which don’t know real-time platter phase!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Early OS textbooks taught the <strong>Elevator Algorithm (SCAN / C-SCAN)</strong> inside the OS kernel
                because old disks lacked internal command queues. Modern SATA (<strong>NCQ</strong>, up to 32 commands)
                and SAS (<strong>TCQ</strong>, up to 256+ commands) push scheduling into the drive’s own microcontroller,
                which knows exact <strong>rotational phase</strong> and track skew—making hardware{' '}
                <strong>SPTF</strong> consistently beat kernel LBA-sorted elevators.
              </p>
              <Callout kind="pitfall" title="NCQ Starvation & Host Timeout Traps">
                Aggressive hardware SPTF can starve a lonely request on an inner track while servicing a hot cluster of
                outer-track requests. That’s why SATA/SAS supports <strong>NCQ Priority / Deadline</strong> hints and
                Linux <code>bfq</code>/<code>mq-deadline</code> caps batch starvation before handing I/Os to the HBA.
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
                  <div className="panel-box-title">Why Dense Chassis Vibrate Drives Off-Track</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      Modern 24 TB drives pack <strong>&gt;500,000 tracks per inch (TPI)</strong>—a single track is{' '}
                      <strong>&lt;50 nm</strong> wide!
                    </li>
                    <li>
                      When 60 drives in a 4U JBOD seek simultaneously (plus 15,000 RPM cooling fans!), acoustic &amp;
                      torsional vibration shakes neighboring chassis bays.
                    </li>
                    <li>
                      If the head drifts &gt;10% off-track during a write, the drive aborts the write to avoid
                      clobbering adjacent tracks and waits a full <strong>8.33 ms revolution</strong> to retry!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                <div className="panel-box-title">Enterprise Defenses: RVFF &amp; Dual-Stage Actuators</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <li>
                    <strong>RVFF (Rotational Vibration Feed-Forward):</strong> Enterprise nearline drives mount dual
                    piezoelectric accelerometers on the PCB to sense chassis torque and counter-steer before the head
                    drifts. (Cheap consumer desktop drives lack RVFF and collapse inside multi-bay NAS/JBODs!)
                  </li>
                  <li>
                    <strong>Dual/Triple-Stage Piezo Micro-Actuators:</strong> Secondary micro-actuators near the head
                    tip correct nanometer wobble 10× faster than the heavy VCM arm.
                  </li>
                  <li>
                    <strong>Shout-in-the-Datacenter Effect:</strong> Remember Brendan Gregg’s famous 2008 video—shouting
                    loudly next to an un-damped JBOD literally spiked write latency via acoustic vibration!
                  </li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <p>
              In production storage engineering, putting non-RV-rated consumer drives into a 24- or 60-bay chassis leads
              to baffling <em>cliff</em> incidents where sequential writes drop from 240 MB/s to 30 MB/s only when
              cooling fans ramp up or neighboring bays rebuild!
            </p>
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
              Always benchmark HDDs across <strong>outer, middle, and inner zones</strong> (e.g.,{' '}
              <code>fio --offset=85%</code>) and test under full-chassis load with all fans at operational RPM!
            </p>
          ),
        },
      ],
    },
  ],
};
