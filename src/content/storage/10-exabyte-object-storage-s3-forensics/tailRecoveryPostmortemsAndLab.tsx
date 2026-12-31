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
        'Why standard MTTDL independence assumptions fail in real datacenters, and how to engineer storage fleets to survive correlated hardware bugs and recovery storms.',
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
          subtitle: 'MTTDL models assume independent disk failures — production outages are almost always correlated.',
          tag: 'Postmortem Forensics',
          fragments: 1,
          takeaway:
            'Independent failure math predicts 10^-14 annual data loss, yet real outages stem from correlated defects: firmware silent corruption, identical-batch SSD wear-out/timer cliffs, and unthrottled EC rebuild storms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <PostmortemCascadeSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Case Study: The 32,768-Hour &amp; 40,000-Hour SSD Cliffs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Multiple enterprise SAS/NVMe SSD lines shipped with firmware counter-overflow bugs that bricked
                      drives instantaneously at exact power-on hour thresholds (<code>32,768 h ≈ 3.74 yrs</code> or{' '}
                      <code>40,000 h</code>). Because clusters are provisioned in full racks on the same day, dozens of
                      drives across every rack bricked simultaneously — shattering <code>RS(10,4)</code> parity!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Case Study: Cascading Erasure-Coding Rebuild Storms
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When a ToR switch reboot drops Rack B briefly, starting immediate <code>RS(10,4)</code> rebuilds
                      generates <code>10×</code> read-fanout traffic across the cluster. That traffic saturates NICs and
                      starves control-plane heartbeats, tricking the cluster monitor into marking healthy Racks C and D
                      dead too — triggering an exponential death spiral!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <Callout kind="pitfall" title="Never Deploy Identical SSD Firmware Simultaneously Across All Failure Domains">
              Every major cloud provider enforces <strong>canaried hardware/firmware diversity</strong>: never put the
              exact same SSD vendor, firmware revision, and manufacturing week across all parity shards of a single stripe!
              Even when deploying uniform servers, stagger firmware upgrades one fault domain at a time with multi-week
              soak periods.
            </Callout>
          ),
        },
        {
          id: 'rebuild-storm-containment-trace',
          title: 'Containing an EC Rebuild Storm: Triage State Machine & Runbook',
          subtitle: 'Exact sequence of interventions a Staff Storage SRE executes during an active cluster brownout.',
          tag: 'Production Triage',
          takeaway:
            'Stabilize control-plane heartbeats first by pausing non-critical backfills (norebalance), throttle recovery bandwidth below frontend SLAs via QoS (mClock), and verify checksums before promoting repaired shards.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="Production EC Rebuild Storm Triage & Stabilization"
                columns={['Phase', 'Cluster Behavior', 'SRE Action / Guardrail']}
                steps={[
                  {
                    label: '1. Initial Rack Flap',
                    status: 'normal',
                    summary: 'ToR switch in Rack 2 reboots for 90s; 12 storage nodes drop offline.',
                    state: {
                      'Degraded Stripes': '8% of cluster',
                      'Frontend p99': '45 ms → 180 ms',
                      'Control Plane': 'Healthy',
                    },
                  },
                  {
                    label: '2. Storm Ignition',
                    status: 'fault',
                    summary: 'Grace timer too short (30s): cluster starts aggressive RS(10,4) rebuilds; 10× read amplification saturates 100GbE spine.',
                    state: {
                      'Degraded Stripes': '8% → 26% (false node timeouts!)',
                      'Frontend p99': '2,400 ms (503 errors)',
                      'Control Plane': 'Heartbeats dropping!',
                    },
                  },
                  {
                    label: '3. Circuit Break',
                    status: 'normal',
                    summary: 'SRE freezes non-urgent data movement (norebalance / down_out grace) and isolates recovery QoS priority.',
                    state: {
                      'Degraded Stripes': 'Stabilized (no new false outs)',
                      'Frontend p99': '110 ms (recovering)',
                      'Control Plane': 'Heartbeats 100% healthy',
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
                    },
                  },
                ]}
              />
              <CodeWalkthrough
                title="Production Forensics: SMART Wear Audit, Silent Bit-Rot Check & Rebuild Throttling"
                filename="storage-sre-triage.sh"
                language="bash"
                code={`# 1. Audit NVMe wear-out & unsafe shutdowns across fleet (catch batch cliffs early!)
nvme smart-log /dev/nvme0n1 | grep -E "percentage_used|media_errors|unsafe_shutdowns|power_on_hours"

# 2. Ceph emergency rebuild storm brake: halt rebalancing while Rack 2 ToR recovers
ceph osd set norebalance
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
                      'Tracking percentage_used, power_on_hours, and media_errors across all hosts catches synchronized wear-out cliffs weeks before simultaneous drive failures strike.',
                  },
                  {
                    title: 'Emergency Storm Brake & mClock Client QoS',
                    lines: [5, 6],
                    tag: 'Incident Mitigation',
                    explanation:
                      'Setting norebalance stops new backfill data movement immediately without blocking writes; high_client_ops reserves IOPS/bandwidth for production reads/writes over background recovery.',
                  },
                  {
                    title: 'End-to-End Checksum Enforcement',
                    lines: [9, 10],
                    tag: 'Silent Corruption Guard',
                    explanation:
                      'Specifying --checksum-algorithm SHA256 (or CRC32C) ensures S3 verifies the hash end-to-end from client memory into EC shard persistence.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <CheckQuestion
              prompt="During a brief 90-second top-of-rack switch reboot in an erasure-coded object cluster, why can launching immediate unthrottled RS(10,4) rebuilds cause a multi-hour cluster-wide outage?"
              options={[
                { id: 'a', label: 'RS(10,4) cannot rebuild from 10 surviving chunks.' },
                { id: 'b', label: 'RS(10,4) amplifies every byte rebuilt by 10× across surviving nodes, saturating NICs/queues so healthy nodes miss heartbeats and get falsely evicted in a cascading storm.' },
                { id: 'c', label: 'Switch reboots permanently erase NVMe namespaces.' },
                { id: 'd', label: 'Witness quorums lock all reads for 24 hours whenever any node restarts.' },
              ]}
              correctId="b"
              explanation="Unthrottled RS(10,4) reconstruction reads 10× as much data as it recovers across surviving racks, starving NIC queues and control-plane heartbeats — causing healthy nodes to be falsely marked dead and triggering cascading rebuilds."
            />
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
              <p>Experiment with both tabs of the capstone simulator:</p>
              <ol>
                <li>
                  <strong>S3 Prefix Shard-Split:</strong> Toggle <em>Dynamic Auto-Split: OFF (Legacy)</em> with{' '}
                  <em>Monotonic Timestamp</em> keys and click <em>+3,000 PUT/s Burst</em> — observe 100% of traffic
                  crushing the single tail shard past 3,500 PUT/s into <code>503 SlowDown</code>. Now switch to{' '}
                  <em>Hashed Hex Prefix</em> or turn <em>Dynamic Auto-Split ON</em> and watch load rebalance cleanly!
                </li>
                <li>
                  <strong>AI Checkpoint &amp; EC Storm:</strong> Push Checkpoint Size to <code>12 TiB</code> in{' '}
                  <code>30s</code> (409.6 GiB/s frontend!), select <code>RS(10,4)</code>, and simulate{' '}
                  <code>4 Failed Storage Nodes</code> — watch backend fabric demand exceed capacity into a rebuild
                  storm! Switch to <code>LRC(12,2,2)</code> and observe how local parity cuts repair fanout in half.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
