import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';
import { ObjectStoreS3TailLab } from './labs/ObjectStoreS3TailLab';

function PostmortemCascadeSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three real-world exabyte storage postmortem failure modes: firmware silent corruption, correlated SSD wear-out cliff, and cascading EC rebuild storm"
    >
      {/* Failure 1 */}
      <rect x="12" y="12" width="256" height="194" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="140" y="34" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        1. Firmware Silent Corruption
      </text>
      <rect x="26" y="46" width="228" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="140" y="64" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        Misdirected / Dropped FUA Write
      </text>
      <text x="140" y="80" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Controller ACKs write but drops sector
      </text>
      <text x="140" y="95" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        or writes LBA A into LBA B silently
      </text>
      <rect x="26" y="118" width="228" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="140" y="137" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        Defense-in-Depth Fix
      </text>
      <text x="140" y="154" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        • End-to-end CRC32C / BLAKE3 in parent
      </text>
      <text x="140" y="169" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        • T10-PI DIF/DIX metadata tags
      </text>
      <text x="140" y="184" fontSize="7.3" textAnchor="middle" fill="var(--text-secondary)">
        • Continuous background read scrubs
      </text>

      {/* Failure 2 */}
      <rect x="282" y="12" width="256" height="194" rx="9" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="410" y="34" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        2. Correlated SSD Wear-Out Cliff
      </text>
      <rect x="296" y="46" width="228" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="410" y="64" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--warn)">
        Identical Lot + Identical Uptime
      </text>
      <text x="410" y="80" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        1,000 SSDs hit 32,768h firmware assert
      </text>
      <text x="410" y="95" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        or identical TBW exhaustion within 6h!
      </text>
      <rect x="296" y="118" width="228" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="137" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        Procurement &amp; Ops Fix
      </text>
      <text x="410" y="154" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        • Multi-vendor / multi-lot chassis spread
      </text>
      <text x="410" y="169" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        • Staggered firmware canary rollouts
      </text>
      <text x="410" y="184" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        • Alert on SMART Percentage Used &gt;80%
      </text>

      {/* Failure 3 */}
      <rect x="552" y="12" width="256" height="194" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="680" y="34" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        3. Cascading EC Rebuild Storm
      </text>
      <rect x="566" y="46" width="228" height="62" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="680" y="64" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--purple)">
        10× Fan-In + Heartbeat Starvation
      </text>
      <text x="680" y="80" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        RS(10,4) rebuild chokes NICs/queues
      </text>
      <text x="680" y="95" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        → healthy nodes fail heartbeats → loop!
      </text>
      <rect x="566" y="118" width="228" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="680" y="137" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
        Stability Architecture Fix
      </text>
      <text x="680" y="154" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        • LRC / Clay codes (2× lower repair BW)
      </text>
      <text x="680" y="169" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        • Priority-isolated heartbeat + mClock QoS
      </text>
      <text x="680" y="184" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        • Grace delay (norebalance) on rack flap
      </text>
    </svg>
  );
}

export const tailRecoveryPostmortemsAndLabTopic: Topic = {
  id: 'tail-recovery-postmortems-and-s3-lab',
  number: '10.3',
  title: 'Storage Postmortems, Tail-Recovery Forensics & S3 Shard Lab',
  summary:
    'Analyze real-world catastrophic storage outages — silent firmware corruption, correlated SSD batch wear-out cliffs, and cascading erasure-coding rebuild storms — learn Staff/Principal triage playbooks, and experiment with the S3 Shard-Split & AI Checkpoint / EC Storm Lab.',
  status: 'ready',
  sections: [
    {
      id: 'exabyte-storage-postmortems',
      number: '10.3.1',
      title: 'Real Storage Postmortems: Silent Corruption, Correlated SSD Death & EC Storms',
      depth: 'sota',
      summary:
        'Why standard MTTDL independence assumptions break in real datacenters, how to stabilize an active EC rebuild tail-latency storm step by step, and how to synthesize multi-layer storage incident triage.',
      prerequisites: ['Topic 10.1', 'Topic 10.2', 'Chapter 1 (Reliability & MTTDL)'],
      terms: [
        'silent corruption',
        'correlated failure',
        'wear-out cliff',
        'EC rebuild storm',
        'LRC',
        'mClock QoS',
        'norebalance',
      ],
      slides: [
        {
          id: 'three-classic-storage-postmortems',
          title: 'Three Real-World Storage Postmortems That Break Naive MTTDL Math',
          subtitle: 'MTTDL models assume independent disk failures — production data-loss outages are almost always correlated.',
          tag: 'Postmortem Forensics',
          fragments: 3,
          takeaway:
            'Independent failure math predicts 10^-14 annual data loss, yet real outages stem from correlated defects: silent firmware/phantom writes, synchronized SSD hour/wear-out cliffs, and unthrottled EC rebuild storms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PostmortemCascadeSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Silent Corruption &amp; Phantom Writes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Drive firmware ACKs a Force Unit Access (<span className="mono">FUA</span>) write yet drops the
                      sector or writes LBA A into LBA B (misdirected write). Disk-internal ECC sees valid bits on the
                      wrong LBA! Defense: end-to-end <strong>CRC32C / BLAKE3</strong> verified by the parent storage
                      engine, <strong>T10-PI DIF/DIX</strong> tags, and continuous background read scrubs.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. The 32,768 h / 40,000 h SSD Cliffs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Enterprise SAS/NVMe drives shipped with firmware counter-overflow bugs that bricked drives
                      instantaneously at exact power-on hour thresholds (<span className="mono">32,768 h ≈ 3.74 yrs</span>{' '}
                      or <span className="mono">40,000 h</span>). Because racks are provisioned together, dozens of
                      drives across fault domains died within hours—shattering <span className="mono">RS(10,4)</span>{' '}
                      parity!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Cascading EC Rebuild Storms
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A 90 s Top-of-Rack switch reboot drops Rack B. Starting immediate{' '}
                      <span className="mono">RS(10,4)</span> rebuilds triggers <strong>10× read amplification</strong>{' '}
                      across surviving racks, saturating 100GbE NICs and starving control-plane heartbeats—so monitors
                      falsely evict healthy Racks C and D into a cluster-wide death spiral!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Classical Markov MTTDL calculations multiply tiny independent failure probabilities (assuming drive A
                failing tells you nothing about drive B). In exabyte production fleets, almost every catastrophic outage
                violates that independence assumption via a <strong>common-mode trigger</strong>:
              </p>
              <ul>
                <li>
                  <strong>Silent corruption / phantom writes:</strong> A misdirected write leaves perfectly valid
                  on-disk sector ECC, while containing stale or foreign data. Only an end-to-end parent-verified checksum
                  stored outside the payload (like ZFS Merkle trees, Ceph BlueStore CRC32C, or S3{' '}
                  <code>--checksum-algorithm SHA256/CRC32C</code>) catches it.
                </li>
                <li>
                  <strong>Correlated SSD cliffs:</strong> Identical hardware batch + identical turn-on date + identical
                  firmware bug = simultaneous multi-rack loss. Never place identical SSD vendor/lot/firmware revisions
                  across every parity shard of a single erasure stripe, and always canary firmware rollouts one fault
                  domain at a time with multi-week soak windows!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'rebuild-storm-containment-trace',
          title: 'Containing an EC Rebuild Storm: Triage State Machine & Runbook',
          subtitle: 'Exact sequence of interventions a Staff Storage SRE executes during an active cluster brownout.',
          tag: 'Production Triage',
          fragments: 1,
          takeaway:
            'Stabilize control-plane heartbeats first via admission control and pausing backfills (norebalance + delayed mark-out grace timers), throttle recovery below frontend SLAs with mClock QoS, and verify checksums before promoting shards.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Production EC Rebuild Storm Triage & Stabilization"
                columns={['Cluster Subsystem / Metric', 'Live Telemetry State', 'State Transition']}
                steps={[
                  {
                    label: '1. Initial Rack Flap',
                    status: 'normal',
                    summary: 'ToR switch in Rack 2 reboots for 90s; 12 storage nodes drop offline.',
                    state: {
                      'Degraded Stripes': '8% of cluster',
                      'Frontend p99': '45 ms → 180 ms',
                      'Control Plane': 'Healthy',
                      'Recovery Policy': 'Auto-rebuild active (30s grace)',
                    },
                  },
                  {
                    label: '2. Storm Ignition',
                    status: 'fault',
                    summary: '30s grace timer expires too fast: cluster launches unthrottled RS(10,4) rebuilds; 10× read fanout chokes 100GbE spine.',
                    state: {
                      'Degraded Stripes': '8% → 26% (false node timeouts!)',
                      'Frontend p99': '2,400 ms (503 errors)',
                      'Control Plane': 'Heartbeats dropping!',
                      'Recovery Policy': 'Unthrottled 10× storm',
                    },
                  },
                  {
                    label: '3. Circuit Break',
                    status: 'normal',
                    summary: 'SRE freezes rebalance (norebalance), extends mark-out grace timer to 600s, and isolates recovery QoS + heartbeat DSCP.',
                    state: {
                      'Degraded Stripes': 'Stabilized (no new false outs)',
                      'Frontend p99': '110 ms (recovering)',
                      'Control Plane': 'Heartbeats 100% healthy',
                      'Recovery Policy': 'norebalance + high_client_ops',
                    },
                  },
                  {
                    label: '4. Controlled LRC/QoS Recovery',
                    status: 'ok',
                    summary: 'Rack 2 rejoins; dirty-log incremental catch-up + mClock-capped recovery restores all stripes cleanly.',
                    state: {
                      'Degraded Stripes': '0% (100% clean)',
                      'Frontend p99': '38 ms (SLA met)',
                      'Control Plane': 'Steady state',
                      'Recovery Policy': 'QoS-throttled + checksum verified',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <CodeWalkthrough
                  title="Production Forensics: SMART Wear Audit, Rebuild Storm Brake & Checksum Guard"
                  filename="storage-sre-triage.sh"
                  language="bash"
                  code={`# 1. Audit NVMe wear-out & power-on hours across fleet (catch batch cliffs early!)
nvme smart-log /dev/nvme0n1 | grep -E "percentage_used|media_errors|unsafe_shutdowns|power_on_hours"

# 2. Emergency rebuild storm brake: halt backfill, raise mark-out grace, enforce client QoS
ceph osd set norebalance
ceph config set global mon_osd_down_out_interval 600
ceph config set osd osd_mclock_profile high_client_ops

# 3. Verify S3 / object integrity end-to-end with SHA-256 checksum header on upload/read
aws s3api put-object --bucket prod-lake --key shard_01.parquet \\
  --body shard_01.parquet --checksum-algorithm SHA256`}
                  steps={[
                    {
                      title: 'Fleet NVMe SMART Batch Audit',
                      lines: [2],
                      tag: 'Proactive Prevention',
                      explanation:
                        'Tracking percentage_used, power_on_hours, and media_errors across all hosts catches synchronized wear-out or counter-overflow cliffs weeks before simultaneous drive deaths strike.',
                    },
                    {
                      title: 'Storm Brake, Delayed Mark-Out & mClock QoS',
                      lines: [5, 6, 7],
                      tag: 'Incident Mitigation',
                      explanation:
                        'Setting norebalance stops new backfill immediately without blocking writes; raising down_out_interval to 600s absorbs transient ToR switch flaps; high_client_ops reserves IOPS/NIC budget for foreground SLAs.',
                    },
                    {
                      title: 'End-to-End Checksum Enforcement',
                      lines: [10, 11],
                      tag: 'Silent Corruption Guard',
                      explanation:
                        'Specifying --checksum-algorithm SHA256 (or CRC32C) ensures S3 verifies payload integrity end-to-end from client DRAM into EC shard persistence.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the 4-phase <code>StateTrace</code> above. Notice why the <strong>mark-out grace timer</strong>{' '}
                (<code>mon_osd_down_out_interval</code>) is such a high-leverage guardrail: a ToR switch reboot or kernel
                kexec lasts 60–120 seconds. If your cluster waits only 30 seconds before declaring those nodes permanently
                dead, it launches terabytes of <code>10×</code> erasure-coding rebuild traffic right before the rack
                comes back online! Extending the grace window to 10–15 minutes lets returning nodes catch up via compact
                dirty-write logs instead of full-stripe reconstruction.
              </p>
              <Callout kind="production" title="Architectural Fix: Locally Repairable Codes (LRC) + QoS Admission Control">
                Standard <code>RS(10,4)</code> requires reading 10 chunks across 10 racks to rebuild 1 failed chunk.
                Modern cloud object stores (Azure, Ceph, MinIO) deploy <strong>Locally Repairable Codes</strong> such as{' '}
                <code>LRC(12,2,2)</code>—adding 2 cheap local parity chunks so single-node repairs only read{' '}
                <code>6</code> local chunks instead of 10 or 12, cutting rebuild storm amplification roughly in half!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-staff-storage-capstone',
          title: 'Staff Capstone Check: Multi-Layer Exabyte Storage Triage',
          subtitle: 'Synthesize prefix shard limits, AI checkpoint burst math, and EC rebuild storm containment.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 1,024-GPU training job launches a 6 TiB checkpoint burst into s3://ckpt/run99/step_001/ using 16 MiB parts while the underlying RS(10,4) storage cluster suffers a 90-second Top-of-Rack switch reboot. Immediately, clients see HTTP 503 SlowDown AND surviving storage racks start dropping control-plane heartbeats as frontend p99 spikes to 2,800 ms."
              prompt="Which triage and remediation plan addresses BOTH independent root causes in the right operational order?"
              options={[
                {
                  id: 'a',
                  label: 'Immediately lower the mark-out grace timer from 300s to 10s so failed chunks rebuild faster, and enable S3 Eventual Consistency.',
                  detail: 'Aggressive rebuilds free space faster and eventual consistency skips Paxos.',
                },
                {
                  id: 'b',
                  label: 'First stabilize the storage fabric by setting norebalance / raising the mark-out grace timer + isolating heartbeats & mClock client QoS; then fix the client checkpoint path with 2-hex hash prefixes, 64–128 MiB Multipart parts, and AWS CRT VIP pooling.',
                  detail: 'Stop the cascading EC rebuild storm and protect heartbeats first, then eliminate the single-prefix 503 SlowDown bottleneck.',
                },
                {
                  id: 'c',
                  label: 'Transition the active checkpoint bucket to Glacier Deep Archive during the outage to save on metadata IOPS.',
                  detail: 'Deep Archive routes around the metadata index shard tree.',
                },
                {
                  id: 'd',
                  label: 'Disable client-side exponential backoff and set max_pool_connections=1 so S3 receives fewer concurrent sockets.',
                  detail: 'Tightening retry loops clears 503 SlowDown immediately.',
                },
              ]}
              correctId="b"
              explanation="Two orthogonal bottlenecks collided: (1) On the cluster fabric, the ToR flap triggered an unthrottled RS(10,4) 10× rebuild storm colliding with checkpoint ingress and starving control-plane heartbeats—requiring immediate norebalance + longer mark-out grace + QoS isolation; (2) On the S3 metadata index, dumping 16 MiB parts into a cold unhashed prefix (/run99/step_001/) exceeded 3,500 PUT/s before auto-splitting—requiring hash-prefix fan-out, 64–128 MiB parts, and CRT VIP pooling."
            />
          ),
          notes: (
            <p>
              This capstone ties together all three topics of Chapter 10: metadata keyspace partitioning (10.1), tier
              economics and checkpoint burst engineering (10.2), and correlated / tail-recovery stability controls
              (10.3). In live incidents, always <strong>protect control-plane heartbeats and stop cascading backfills first</strong>{' '}
              before tuning client-side batching or prefix schemas.
            </p>
          ),
        },
      ],
    },
    {
      id: 's3-shard-and-tail-lab-section',
      number: '10.3.2',
      title: 'Interactive Lab: S3 Prefix Shard-Split & AI Checkpoint / EC Storm Simulator',
      depth: 'sota',
      summary:
        'Trigger HTTP 503 SlowDown on monotonic prefixes vs. dynamic auto-splitting, and size a multi-terabyte AI training checkpoint burst against EC rebuild traffic.',
      prerequisites: ['Topic 10.1', 'Topic 10.2', 'Section 10.3.1'],
      terms: ['S3 shard split', '503 SlowDown', 'AI checkpoint', 'RS(10,4)', 'LRC(12,2,2)'],
      slides: [
        {
          id: 's3-shard-and-tail-lab-slide',
          title: 'Interactive Lab: S3 Prefix Shard-Split & AI Checkpoint / EC Rebuild Storm',
          subtitle: 'Compare monotonic vs. hashed S3 prefixes under bursts, then model EC repair fanout colliding with 100+ GiB/s AI checkpoints.',
          tag: 'Interactive Lab',
          takeaway:
            'Hashing or pre-splitting prefixes eliminates metadata 503 SlowDown bursts, while Locally Repairable Codes (LRC) and recovery QoS prevent EC rebuilds from colliding with heavy checkpoint ingress.',
          visual: <ObjectStoreS3TailLab />,
          notes: (
            <>
              <p>
                Run through these <strong>3 solo guided experiments</strong> using the interactive controls above (no
                external tools required):
              </p>
              <ol>
                <li>
                  <strong>Experiment 1 — Trigger &amp; Cure the Monotonic Hotspot (Tab 1: S3 Prefix Shard-Split):</strong>{' '}
                  Select <em>Keys: Monotonic Timestamp</em> and click <em>Dynamic Auto-Split: ON (2018+)</em> to toggle
                  it to <strong>OFF (Legacy)</strong>. Now click <em>+3,000 PUT/s Burst</em> twice to reach{' '}
                  <code>9,000 PUT/s</code>. Observe 100% of writes hammering <code>shard-0</code> past its{' '}
                  <code>3,500 PUT/s</code> ceiling (61% <code>HTTP 503 SlowDown</code>!). Next, toggle{' '}
                  <em>Dynamic Auto-Split</em> back ON or click <em>Keys: Hashed Hex Prefix</em>—watch traffic fan cleanly
                  across 4–8 independent shards (<code>[00..3f]..[c0..ff]</code>) dropping the <code>503</code> rate
                  to <strong>0%</strong>.
                </li>
                <li>
                  <strong>Experiment 2 — Verify Checkpoint Prefix Sizing Math (Tab 2: AI Checkpoint &amp; EC Storm):</strong>{' '}
                  Switch to the <em>AI Checkpoint &amp; EC Storm</em> tab. Drag <em>Checkpoint Size</em> to{' '}
                  <code>6 TiB</code>, <em>Checkpoint Window</em> to <code>30s</code>, and <em>Failed Storage Nodes</em>{' '}
                  to <code>0</code>. Verify the live calculator matches your hand math from Section 10.2.2:{' '}
                  <code>204.8 GiB/s</code> frontend PUT rate, <code>3,277 PUT/s</code> at 64 MiB Multipart parts, and
                  minimum partitioned prefix shards! Now halve the window to <code>15s</code> (<code>409.6 GiB/s</code>)
                  and observe how backend EC write amplification (<code>1.4×</code> for <code>RS(10,4)</code>) pushes
                  fabric demand past the <code>450 GiB/s</code> ceiling!
                </li>
                <li>
                  <strong>Experiment 3 — Induce &amp; Contain an EC Rebuild Storm (Tab 2):</strong> Reset{' '}
                  <em>Checkpoint Size</em> to <code>10 TiB</code>, <em>Checkpoint Window</em> to <code>30s</code>{' '}
                  (<code>341.3 GiB/s</code> frontend), select <code>RS(10,4) — 10x Repair</code>, and drag{' '}
                  <em>Failed Storage Nodes</em> up to <code>4</code>. Watch total backend fabric load (checkpoint write
                  fanout + <code>72.0 GiB/s</code> of 10× EC repair reads) smash through the <code>450 GiB/s</code> cap
                  into a <strong>REBUILD STORM COLLISION</strong>! Now click <code>LRC(12,2,2) — 6x Local Repair</code>:
                  notice how cutting repair read fanout from 10× to 6× (and lowering parity overhead from 1.4× to 1.33×)
                  pulls total fabric load back under the 450 GiB/s limit cleanly.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
