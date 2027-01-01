import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function HpaControlLoopSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Horizontal Pod Autoscaler control loop showing cAdvisor scrape lag, Metrics Server 15-second sync, container cold-start delay, and stabilizationWindowSeconds hysteresis"
    >
      <defs>
        <marker id="c3-hpa-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="c3-hpa-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="c3-hpa-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="820" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Horizontal Pod Autoscaler (HPA) Feedback Loop: Phase Lag Sources &amp; Stabilization Hysteresis
      </text>

      {/* Box 1: kubelet + cAdvisor */}
      <rect x="24" y="54" width="170" height="106" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="109" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. kubelet / cAdvisor
      </text>
      <text x="109" y="95" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Container CPU window
      </text>
      <rect x="36" y="110" width="146" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="109" y="132" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Scrape lag: 15s–60s
      </text>

      {/* Connector 1 -> 2 */}
      <line x1="194" y1="107" x2="226" y2="107" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#c3-hpa-arr)" />

      {/* Box 2: Metrics Server */}
      <rect x="232" y="54" width="164" height="106" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="314" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Metrics Server
      </text>
      <text x="314" y="95" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        metrics.k8s.io memory
      </text>
      <rect x="244" y="110" width="140" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="314" y="132" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sync period: 15s
      </text>

      {/* Connector 2 -> 3 */}
      <line x1="396" y1="107" x2="428" y2="107" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#c3-hpa-arr)" />

      {/* Box 3: HPA Controller */}
      <rect x="434" y="54" width="190" height="106" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="529" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        3. HPA Controller
      </text>
      <text x="529" y="95" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        10% tolerance + 300s window
      </text>
      <rect x="446" y="110" width="166" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="529" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ceil[R * (cur / target)]
      </text>

      {/* Connector 3 -> 4 */}
      <line x1="624" y1="107" x2="660" y2="107" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#c3-hpa-ok)" />

      {/* Box 4: ReplicaSet / Pods */}
      <rect x="666" y="54" width="150" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="741" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4. ReplicaSet
      </text>
      <text x="741" y="95" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Image pull + warmup
      </text>
      <rect x="678" y="110" width="126" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="741" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Cold start: 20–90s
      </text>

      {/* Feedback return arrow */}
      <path
        d="M 741 160 L 741 196 L 109 196 L 109 166"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="1.8"
        strokeDasharray="5 3"
        markerEnd="url(#c3-hpa-warn)"
      />
      <rect x="195" y="183" width="450" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="420" y="199" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Total Loop Lag = Scrape (30s) + Sync (15s) + Cold Start (45s) ≈ 90s
      </text>
    </svg>
  );
}

function CaVsKarpenterSvg() {
  return (
    <svg
      viewBox="0 0 840 258"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Cluster Autoscaler polling homogeneous Auto Scaling Groups versus Karpenter Just-In-Time bin-packing calling EC2 Fleet directly"
    >
      <defs>
        <marker id="c3-ca-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="c3-karp-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Row: Cluster Autoscaler */}
      <rect x="12" y="12" width="816" height="108" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="28" y="34" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Cluster Autoscaler (CA): Homogeneous Auto Scaling Group (ASG) Polling (~60–120s)
      </text>

      {[
        { x: 28, w: 150, t: 'Pending Pods', s: '2x 3 vCPU / 4 GiB' },
        { x: 218, w: 176, t: 'CA 10s Poll + Sim', s: 'Matches fixed ASG template' },
        { x: 434, w: 176, t: 'ASG Desired += 1', s: 'Cloud API -> Launch Node' },
        { x: 650, w: 162, t: 'm5.2xlarge (8C/32G)', s: '24 GiB RAM stranded!' },
      ].map((box, idx, arr) => {
        const next = arr[idx + 1];
        return (
          <g key={box.t}>
            <rect x={box.x} y="48" width={box.w} height="54" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
            <text x={box.x + box.w / 2} y="70" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {box.t}
            </text>
            <text x={box.x + box.w / 2} y="88" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {box.s}
            </text>
            {next && (
              <line
                x1={box.x + box.w}
                y1="75"
                x2={next.x - 4}
                y2="75"
                stroke="var(--warn)"
                strokeWidth="2"
                markerEnd="url(#c3-ca-warn)"
              />
            )}
          </g>
        );
      })}

      {/* Bottom Row: Karpenter JIT */}
      <rect x="12" y="136" width="816" height="108" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="158" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Karpenter Just-In-Time (JIT) Provisioning: Direct NodePool Knapsack + Consolidation (~30–40s)
      </text>

      {[
        { x: 28, w: 150, t: 'Pending Pods', s: '2x 3 vCPU / 4 GiB' },
        { x: 218, w: 182, t: 'Karpenter Watch', s: 'Batches Pods in 1s–10s' },
        { x: 438, w: 174, t: 'EC2 Fleet::Create', s: 'Picks cheapest fit of 40+' },
        { x: 650, w: 164, t: 'c6i.2xlarge (8C/16G)', s: '90%+ density · Spot ready' },
      ].map((box, idx, arr) => {
        const next = arr[idx + 1];
        return (
          <g key={box.t}>
            <rect x={box.x} y="172" width={box.w} height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x={box.x + box.w / 2} y="194" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {box.t}
            </text>
            <text x={box.x + box.w / 2} y="212" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {box.s}
            </text>
            {next && (
              <line
                x1={box.x + box.w}
                y1="199"
                x2={next.x - 4}
                y2="199"
                stroke="var(--ok)"
                strokeWidth="2"
                markerEnd="url(#c3-karp-ok)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export const autoscalingAndNodeProvisioningTopic: Topic = {
  id: 'autoscaling-and-node-provisioning',
  number: '10.1',
  title: 'Workload Autoscaling, Karpenter JIT & Spot Fleet Drains',
  summary:
    'Analyze feedback control lag in Horizontal Pod Autoscalers (HPA), in-place Vertical Pod Autoscaler (VPA) resizing, event-driven KEDA queue scaling, Karpenter bin-packing, and 2-minute Spot drains.',
  status: 'ready',
  sections: [
    {
      id: 'workload-autoscaling-hpa-vpa-keda',
      number: '10.1.1',
      title: 'HPA Feedback Loops, Cold-Start Hysteresis, VPA & KEDA',
      depth: 'concept',
      summary:
        'Understand why CPU-based feedback loops oscillate under cold-start latency, how stabilization windows damp thrashing, and when VPA in-place resize or KEDA queue triggers beat reactive scaling.',
      prerequisites: [
        'cloud-02-k8s-control-plane (Ch 7: kube-apiserver, kubelet, cgroups & kube-scheduler)',
        'cloud-07-serverless-gpu (Ch 6: Cold-Start Hysteresis & Little’s Law)',
        'cloud-08-iac-obs (Ch 8: Telemetry & SLOs)',
        'cloud-10-landing-zones-obs (Ch 9: Fleet Observability & Cardinality Bounds)',
      ],
      terms: [
        'Horizontal Pod Autoscaler (HPA)',
        'stabilizationWindowSeconds',
        'Vertical Pod Autoscaler (VPA)',
        'In-Place Pod Resize (KEP-1287)',
        'Kubernetes Event-driven Autoscaling (KEDA)',
      ],
      slides: [
        {
          id: 'hpa-feedback-loop-and-lag',
          title: 'Horizontal Pod Autoscaler (HPA): Feedback Loop, Lag & Oscillation',
          subtitle:
            'Why metric scrape lag, 15-second sync intervals, and container cold starts make reactive CPU autoscaling overshoot bursty traffic',
          tag: 'Concept · Feedback Control',
          fragments: 2,
          takeaway:
            'HPA is a discrete feedback controller whose total actuation delay equals scrape lag + sync period + container warmup—making unbuffered CPU scaling overshoot bursty traffic.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <div className="panel-box-title">Key Terms Before We Begin (Plain-English Primer)</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                    gap: '0.35rem 0.9rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div>
                    <strong>HPA (Horizontal Pod Autoscaler):</strong> Controller that adds or removes Pod replicas based
                    on CPU, memory, or custom metrics.
                  </div>
                  <div>
                    <strong>VPA (Vertical Pod Autoscaler):</strong> Controller that resizes a single Pod’s CPU and
                    memory requests/limits up or down.
                  </div>
                  <div>
                    <strong>KEDA (Kubernetes Event-driven Autoscaling):</strong> Add-on that scales Pods{' '}
                    <code>0 → N</code> directly from queue depth or event streams before CPU climbs.
                  </div>
                  <div>
                    <strong>cAdvisor (Container Advisor):</strong> Built-in <code>kubelet</code> agent that samples
                    per-container CPU and memory usage from Linux cgroups.
                  </div>
                  <div>
                    <strong>stabilizationWindowSeconds:</strong> Lookback cooldown (default <code>300s</code> on
                    scale-down) holding the peak recent recommendation to prevent thrashing.
                  </div>
                  <div>
                    <strong>Cold Start:</strong> Startup delay after scheduling a Pod (image pull, runtime init, cache
                    warmup, and passing <code>readinessProbe</code>) before it serves traffic.
                  </div>
                </div>
              </div>
              <HpaControlLoopSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Tolerance Deadband &amp; Aggregation Lag</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every <code>15s</code>, <strong>HPA</strong> queries <code>metrics.k8s.io</code>. By default it
                      ignores ratio swings inside a <strong>±10% tolerance band</strong> (<code>0.9–1.1</code>) to avoid
                      chasing noisy CPU spikes. Yet <code>cAdvisor</code> usage windows already lag real traffic by{' '}
                      <code>15–60s</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Scale-Down Hysteresis (300s Window)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If scale-down acts immediately after a burst dips, Pods terminate right before the next request
                      wave. HPA’s default <code>stabilizationWindowSeconds: 300</code> keeps the <strong>highest</strong>{' '}
                      recommendation from the last 5 minutes—asymmetric hysteresis (fast scale-up, slow scale-down).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the four boxes in the diagram above to see why Kubernetes{' '}
                <strong>HPA</strong> behaves like a sampled-data feedback controller rather than an instant switch:
              </p>
              <ol>
                <li>
                  <strong>Box 1 (kubelet / cAdvisor):</strong> <code>cAdvisor</code> reads container CPU ticks from Linux
                  cgroups and exposes rolling windows that already trail live request bursts by <code>15–60s</code>.
                </li>
                <li>
                  <strong>Box 2 (Metrics Server):</strong> <code>metrics-server</code> scrapes nodes and refreshes{' '}
                  <code>metrics.k8s.io</code> in memory every <code>15s</code>.
                </li>
                <li>
                  <strong>Box 3 (HPA Controller):</strong> Every sync tick, HPA compares current usage to target, skips
                  small swings inside the <strong>±10% deadband</strong> (Fragment 1), and applies{' '}
                  <code>stabilizationWindowSeconds: 300</code> on scale-down (Fragment 2) so transient dips do not kill
                  warm Pods.
                </li>
                <li>
                  <strong>Box 4 &amp; Dashed Return Loop (ReplicaSet Cold Start):</strong> Even after HPA raises{' '}
                  <code>desiredReplicas</code>, pulling container images, initializing a JVM or ML runtime, and passing{' '}
                  <code>readinessProbe</code> adds <code>20–90s</code> of <strong>Cold Start</strong>—giving a total
                  closed-loop lag around <code>90s</code>.
                </li>
              </ol>
              <p>
                <strong>CPU-as-proxy flaw:</strong> If a downstream database stalls or locks up, threads block waiting on
                I/O, Pod CPU drops toward zero, and latency explodes—meaning CPU-only HPA can actually{' '}
                <em>scale down</em> replicas during an outage.
              </p>
              <Callout kind="invariant" title="Asymmetric Hysteresis Principle">
                Scale out rapidly to protect tail latency; scale in conservatively over a multi-minute{' '}
                <code>stabilizationWindowSeconds</code> so transient troughs do not trigger Pod eviction thrashing.
              </Callout>
            </>
          ),
          terms: ['Horizontal Pod Autoscaler (HPA)', 'stabilizationWindowSeconds'],
          references: [
            {
              label: 'Horizontal Pod Autoscaling Algorithm & Stabilization Window',
              authors: 'Kubernetes Authors',
              venue: 'kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/',
            },
          ],
        },
        {
          id: 'hpa-scale-formula-and-hysteresis',
          title: 'Horizontal Pod Autoscaler (HPA) Control Law & Unready Pod Skew',
          subtitle:
            'Deriving desiredReplicas, the 10% tolerance deadband, and why booting Pods skew Ready-Pod CPU averages',
          tag: 'Concept · Mathematical Model',
          fragments: 0,
          takeaway:
            'During scale-up, unready Pods are excluded from CPU averages while existing Ready Pods carry 100% of load—causing successive HPA cycles to over-provision.',
          visual: (
            <Derivation
              title="HPA Scale Ratio, Deadband & Cold-Start Overshoot"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Proportional Replica Ratio',
                  tex: 'R_{\\text{desired}} = \\left\\lceil R_{\\text{current}} \\times \\frac{\\bar{m}_{\\text{current}}}{m_{\\text{target}}} \\right\\rceil',
                  note: 'Where R_desired is the new target replica count, R_current is current replicas, m_bar_current is the observed average Pod metric (e.g., 85% CPU), and m_target is the desired setpoint (e.g., 50%). HPA rounds up with ceil().',
                },
                {
                  label: '10% Tolerance Deadband',
                  tex: '\\left| \\frac{\\bar{m}_{\\text{current}}}{m_{\\text{target}}} - 1 \\right| \\le 0.10 \\implies \\Delta R = 0',
                  note: 'Here Delta R is the replica change and 0.10 is the default 10% tolerance. Whenever m_bar_current / m_target stays inside [0.90, 1.10], HPA suppresses scaling to ignore noisy single-core spikes.',
                },
                {
                  label: 'Unready Pod Denominator Skew',
                  tex: '\\bar{m}_{\\text{ready}} = \\frac{\\sum_{i \\in \\text{Ready}} m_i}{|\\text{Ready}|} \\quad (\\text{new booting Pods } \\notin \\text{Ready})',
                  note: 'Here m_bar_ready is the metric mean computed strictly over Ready Pods, m_i is Pod i’s usage, and |Ready| is the count of Ready Pods. New booting Pods are excluded while warming up, so existing Ready Pods stay near 95% CPU and trigger repeated over-scaling.',
                },
                {
                  label: 'cpu-initialization-period Guard',
                  tex: 't_{\\text{age}} < \\text{cpu-init-period (5m)} \\;\\land\\; \\neg\\text{Ready} \\implies \\text{ignored on scale-up}',
                  note: 'Where t_age is seconds since Pod creation, cpu-init-period is --horizontal-pod-autoscaler-cpu-initialization-period (default 5m), and not-Ready means readinessProbe has not passed. This stops startup JIT/compile CPU spikes from inflating scale-up ratios.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Trace the four derivation steps above with concrete numbers to see how cold-start overshoot happens:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Proportional Ratio):</strong> Suppose <code>R_current = 4</code> Ready Pods sit at{' '}
                  <code>95%</code> CPU against a <code>50%</code> target. HPA computes{' '}
                  <code>ceil(4 × 95 / 50) = ceil(7.6) = 8</code> replicas and creates 4 new Pods.
                </li>
                <li>
                  <strong>Step 2 (10% Deadband):</strong> If load later wobbles between <code>45%</code> and{' '}
                  <code>55%</code> (ratio <code>0.90–1.10</code>), <code>ΔR = 0</code> keeps replica count steady.
                </li>
                <li>
                  <strong>Step 3 (Denominator Skew Trap):</strong> While the 4 new Pods take 60 seconds to warm up, they
                  are <code>NotReady</code>, so Kubernetes Services route 100% of traffic to the original 4 Pods—keeping{' '}
                  <code>|Ready| = 4</code> and <code>m_bar_ready = 95%</code>. Fifteen seconds later, HPA computes{' '}
                  <code>ceil(8 × 95 / 50)</code> or keeps adding replicas unless capped by{' '}
                  <code>behavior.scaleUp.policies</code> (rate-limiting max Pods added per minute).
                </li>
                <li>
                  <strong>Step 4 (Init Guard):</strong> Excluding unready Pods younger than{' '}
                  <code>cpu-init-period</code> ensures container boot spikes do not trigger extra scale-out waves once
                  new replicas finally become Ready.
                </li>
              </ol>
              <Callout kind="pitfall" title="Missing Startup Probes">
                Without a <code>startupProbe</code>, a slow container startup can trigger premature{' '}
                <code>livenessProbe</code> kills, creating a <code>CrashLoopBackOff</code> cycle that permanently starves
                available replicas.
              </Callout>
            </>
          ),
          terms: ['Horizontal Pod Autoscaler (HPA)'],
          references: [
            {
              label: 'Kubernetes HPA Configurable Scaling Behavior & Sync Flags',
              authors: 'Kubernetes SIG Autoscaling',
              venue: 'kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/#configurable-scaling-behavior',
            },
          ],
        },
        {
          id: 'vpa-inplace-resize-and-keda',
          title: 'Vertical Pod Autoscaler (VPA) In-Place Resize & Event-Driven KEDA',
          subtitle:
            'Scaling 0-to-N from queue depth with KEDA and resizing Pod CPU live without restarts using Kubernetes In-Place Resize',
          tag: 'Concept · Vertical & Event-Driven',
          fragments: 0,
          takeaway:
            'KEDA provides feed-forward scaling on queue lag (0 -> N) before CPU saturates, while KEP-1287 In-Place Resize updates CPU cgroups live without evicting stateful Pods.',
          visual: (
            <StateTrace
              title="KEDA Queue Burst + VPA In-Place Pod Resize Lifecycle"
              columns={['Subsystem / Field', 'State', 'Mechanism']}
              steps={[
                {
                  label: 'Idle Baseline',
                  summary:
                    'Queue depth is 0; KEDA holds Deployment at 0 replicas (scale-to-zero) while VPA Recommender tracks historical p95 usage.',
                  state: {
                    'SQS Queue Depth': '0 messages',
                    'KEDA ScaledObject': '0 / 20 replicas (Idle)',
                    'Pod CPU Request/Limit': '250m / 500m',
                    'Linux cgroup cpu.max': 'N/A (scaled to zero)',
                    'VPA Action': 'Observing Prometheus history',
                  },
                },
                {
                  label: 'KEDA 0->N Wakeup',
                  summary:
                    '1,200 messages arrive in Amazon Simple Queue Service (SQS). KEDA ScaledObject scales 0 -> 6 replicas in 5s without waiting for CPU metrics.',
                  status: 'ok',
                  state: {
                    'SQS Queue Depth': '1,200 messages',
                    'KEDA ScaledObject': '6 / 20 replicas (Active)',
                    'Pod CPU Request/Limit': '250m / 500m',
                    'Linux cgroup cpu.max': '50000 100000 (500m)',
                    'VPA Action': 'Detects CPU throttling at 500m',
                  },
                },
                {
                  label: 'VPA In-Place CPU',
                  summary:
                    'Using KEP-1287 InPlaceOrRecreate, Pod spec.containers[].resources updates to 1000m CPU; kubelet adjusts cgroup cpu.max live with zero restart.',
                  status: 'ok',
                  state: {
                    'SQS Queue Depth': '640 messages (draining)',
                    'KEDA ScaledObject': '6 / 20 replicas (Active)',
                    'Pod CPU Request/Limit': '1000m / 1500m (In-Place)',
                    'Linux cgroup cpu.max': '150000 100000 (No restart!)',
                    'VPA Action': 'Resized CPU live (resizePolicy: NotRequired)',
                  },
                },
                {
                  label: 'Memory / Heap Catch',
                  summary:
                    'Raising memory or Java Virtual Machine (JVM) -Xmx still requires RestartContainer so the runtime reallocates heap without Out-of-Memory (OOM) kills.',
                  status: 'fault',
                  state: {
                    'SQS Queue Depth': '120 messages',
                    'KEDA ScaledObject': '2 / 20 replicas',
                    'Pod CPU Request/Limit': '1000m / 1500m + 4 GiB RAM',
                    'Linux cgroup cpu.max': 'Restarted for 4 GiB heap',
                    'VPA Action': 'RestartContainer (memory policy)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the four states of the trace above to see how horizontal event scaling and vertical
                in-place resizing complement one another:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Idle Baseline):</strong> Standard HPA cannot scale a Deployment down to zero because
                  zero Pods emit zero CPU metrics. <strong>KEDA</strong> bridges that gap by polling external queues
                  while holding replicas at <code>0</code>.
                </li>
                <li>
                  <strong>Step 2 (KEDA 0→N Wakeup):</strong> As soon as 1,200 messages hit Amazon SQS, KEDA’s
                  <code>ScaledObject</code> acts as a Kubernetes External Metrics adapter and activates 6 Pods in 5
                  seconds—<strong>feed-forward scaling</strong> before worker CPU ever climbs.
                </li>
                <li>
                  <strong>Step 3 (VPA In-Place CPU):</strong> Legacy VPA had to evict and recreate Pods to apply new
                  requests, severing open connections. With <strong>KEP-1287 In-Place Pod Resize</strong> and{' '}
                  <code>resizePolicy: NotRequired</code>, <code>kubelet</code> updates Linux <code>cgroup cpu.max</code>{' '}
                  from <code>50000 100000</code> (0.5 cores) to <code>150000 100000</code> (1.5 cores) with zero
                  process restart.
                </li>
                <li>
                  <strong>Step 4 (Memory / Heap Catch):</strong> Unlike CPU bandwidth, language runtimes like the JVM
                  size heap pools at startup (<code>-Xmx</code>) and rarely release or expand them smoothly on live
                  cgroup edits—so memory resizes still configure <code>RestartContainer</code> to avoid OOM kills.
                </li>
              </ol>
              <Callout kind="production" title="Never Pair HPA & VPA on the Same CPU Metric">
                Running HPA (CPU target) and VPA (Auto CPU) on the same Deployment creates a destructive tug-of-war:
                VPA raises CPU requests, percentage utilization drops, and HPA immediately scales replicas down—until VPA
                shrinks requests again.
              </Callout>
            </>
          ),
          terms: [
            'Vertical Pod Autoscaler (VPA)',
            'In-Place Pod Resize (KEP-1287)',
            'Kubernetes Event-driven Autoscaling (KEDA)',
          ],
          references: [
            {
              label: 'KEDA: Kubernetes Event-driven Autoscaling Architecture',
              authors: 'CNCF KEDA Maintainers',
              venue: 'keda.sh/docs/concepts/',
            },
            {
              label: 'KEP-1287: In-Place Update of Pod Resources',
              authors: 'Kubernetes SIG Node',
              venue: 'github.com/kubernetes/enhancements/tree/master/keps/sig-node/1287-in-place-update-pod-resources',
            },
          ],
        },
        {
          id: 'check-hpa-vpa-keda',
          title: 'Diagnostic Check: HPA vs. VPA Oscillation Hazard',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.1.1',
          fragments: 0,
          takeaway:
            'Never point HPA and VPA Auto mode at the same CPU resource metric; separate concerns (e.g., KEDA/RPS HPA + VPA memory-only or Off/Recommender mode).',
          visual: (
            <CheckQuestion
              scenario="A stateless service runs both a Central Processing Unit (CPU)-targeting Horizontal Pod Autoscaler (HPA, target 60%) and a Vertical Pod Autoscaler (VPA, Auto mode on CPU and Memory). Under sustained load, VPA bumps CPU requests up, followed shortly by unexpected scale-ins and oscillation."
              prompt="Why do HPA and VPA fight each other in this configuration?"
              options={[
                {
                  id: 'a',
                  label: 'VPA raises CPU requests, lowering utilization % so HPA scales down',
                  detail: 'Higher denominator m_request shrinks current CPU% below the 60% target.',
                },
                {
                  id: 'b',
                  label: 'HPA sets cgroup memory limits below Out-of-Memory (OOM) headroom',
                  detail: 'Horizontal autoscalers rewrite container Memory limits on each sync.',
                },
                {
                  id: 'c',
                  label: 'Metrics Server caches stale Pod addresses after VPA mutates probes',
                  detail: 'Readiness probes disable cAdvisor scraping during vertical updates.',
                },
                {
                  id: 'd',
                  label: 'Kubernetes Event-driven Autoscaling overrides HPA minReplicas at zero',
                  detail: 'External metrics adapters delete HorizontalPodAutoscaler objects.',
                },
              ]}
              correctId="a"
              explanation="HPA calculates CPU utilization as (actual CPU usage / Pod CPU request). When VPA increases a Pod's CPU request while actual load stays constant, the reported utilization percentage drops—tricking HPA into scaling replicas down, which then spikes per-Pod load and repeats the oscillation. Use VPA in Off/Recommender mode or restrict VPA to Memory while HPA scales on custom RPS/KEDA queue metrics."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the HPA utilization formula <code>CPU% = actual_usage / CPU_request</code> to evaluate each
                option in the question above:
              </p>
              <ul>
                <li>
                  <strong>(a) Correct:</strong> Suppose a Pod consumes <code>450m</code> CPU with a <code>500m</code>{' '}
                  request (<code>90%</code> utilization, above the <code>60%</code> target). When VPA raises the request
                  to <code>1000m</code> while traffic stays constant, HPA suddenly computes <code>450m / 1000m = 45%</code>
                  —below <code>60%</code>—and scales replicas <em>down</em>. Fewer Pods then absorb the same traffic,
                  CPU spikes again, and the oscillation repeats indefinitely.
                </li>
                <li>
                  <strong>(b) False:</strong> HPA only updates the workload controller’s <code>replicas</code> field; it
                  never edits container <code>resources.limits.memory</code> or Linux cgroup memory bounds.
                </li>
                <li>
                  <strong>(c) False:</strong> <code>cAdvisor</code> scrapes container cgroups by Pod UID/cgroup path
                  regardless of readiness probes, and VPA mutates resource requests rather than probe endpoints.
                </li>
                <li>
                  <strong>(d) False:</strong> KEDA is not even deployed in this scenario, and KEDA creates/drives an HPA
                  object rather than deleting it.
                </li>
              </ul>
              <p>
                <strong>Production fix (Multidimensional Autoscaling):</strong> Scale horizontally via{' '}
                <code>KEDA</code> or Requests-Per-Second (RPS) custom metrics, and either run <code>VPA</code> in{' '}
                <code>Off</code> (recommendation-only) mode or restrict <code>VPA</code> to Memory only.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'node-provisioning-karpenter-spot-pdb',
      number: '10.1.2',
      title: 'Karpenter JIT Bin-Packing, Spot 2-Minute Drains & PDBs',
      depth: 'mechanism',
      summary:
        'Compare Cluster Autoscaler Node Groups against Karpenter Just-In-Time (JIT) provisioning, trace the 120-second Spot reclaim race with EndpointSlice and ELB draining, and prevent PDB deadlocks.',
      prerequisites: ['Section 10.1.1 (HPA, VPA & KEDA)'],
      terms: [
        'Cluster Autoscaler (CA)',
        'Karpenter Just-In-Time (JIT)',
        'PodDisruptionBudget (PDB)',
        'EC2 Spot Interruption Notice',
        'EndpointSlice Drain Race',
      ],
      slides: [
        {
          id: 'ca-vs-karpenter-jit-binpacking',
          title: 'Cluster Autoscaler (CA) vs. Karpenter Just-In-Time (JIT) Bin-Packing',
          subtitle:
            'Why rigid Auto Scaling Groups strand CPU and memory while Karpenter packs pending Pods directly onto optimal cloud instances',
          tag: 'Mechanism · Node Provisioning',
          fragments: 2,
          takeaway:
            'Cluster Autoscaler scales rigid pre-defined Node Groups through polling indirection, whereas Karpenter inspects Pending Pod constraints directly and bin-packs heterogeneous instances in ~35s.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                <div className="panel-box-title">Key Terms for Node Provisioning</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '0.35rem 0.9rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div>
                    <strong>ASG (Auto Scaling Group):</strong> Cloud VM pool stamped from a fixed instance template
                    (all nodes share one CPU/RAM shape).
                  </div>
                  <div>
                    <strong>Karpenter:</strong> Open-source Kubernetes node provisioner that watches unschedulable Pods
                    and calls cloud fleet APIs directly.
                  </div>
                  <div>
                    <strong>JIT (Just-In-Time) Bin-Packing:</strong> Choosing the tightest, cheapest mix of VM shapes
                    to fit pending Pods in real time.
                  </div>
                  <div>
                    <strong>Spot Instance:</strong> Spare cloud compute sold at up to ~70% off On-Demand, subject to
                    reclamation on a 2-minute notice.
                  </div>
                </div>
              </div>
              <CaVsKarpenterSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Rigid ASG Templates Waste Capacity</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Cluster Autoscaler (CA)</strong> relies on pre-baked <code>ASG</code> / Managed Instance
                      Group templates. If an accelerator Pod, a 16-GiB memory-heavy Pod, and a tiny 250m worker arrive,
                      CA must maintain dozens of separate node groups—or strand 30–40% of <code>vCPU</code>/
                      <code>RAM</code> inside oversized generic instances.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Karpenter Knapsack &amp; Consolidation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Karpenter</strong> watches <code>Pending</code> Pods directly, evaluates{' '}
                      <code>NodePool</code> limits and <code>topologySpreadConstraints</code>, selects the lowest-cost
                      instance shape from 40+ EC2 families via <code>Fleet::Create</code>, and continuously{' '}
                      <strong>consolidates</strong> fragmented nodes onto smaller or fewer nodes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Row A and Row B in the diagram above to see why Karpenter cuts both provisioning latency and
                wasted cloud spend:
              </p>
              <ol>
                <li>
                  <strong>Row A (Cluster Autoscaler + ASG Indirection):</strong> Two pending Pods each need{' '}
                  <code>3 vCPU / 4 GiB</code> (<code>6 vCPU / 8 GiB</code> total). Cluster Autoscaler polls every 10s,
                  simulates scheduling against static <code>ASG</code> templates, increments the ASG desired count, and
                  launches a fixed <code>m5.2xlarge (8C/32G)</code>—stranding <strong>24 GiB RAM</strong> unused in ~60–120s.
                </li>
                <li>
                  <strong>Row B (Karpenter JIT + Consolidation):</strong> Karpenter watches <code>Pending</code> Pods
                  in real time, batches them over a 1–10s window, solves a knapsack bin-packing constraint across 40+
                  instance types, and calls <code>EC2 Fleet::Create</code> directly for a right-sized{' '}
                  <code>c6i.2xlarge (8C/16G)</code>—reaching &gt;90% packing density in ~30–40s while diversifying Spot
                  pools automatically.
                </li>
              </ol>
              <Callout kind="production" title="Karpenter Disruption Budgets">
                Just as Pods use <code>PodDisruptionBudget</code>, Karpenter <code>NodePool.spec.disruption.budgets</code>{' '}
                caps how many nodes consolidation or drift-replacement can drain concurrently (e.g.,{' '}
                <code>nodes: 10%</code>), preventing cluster-wide churn during off-peak hours.
              </Callout>
            </>
          ),
          terms: ['Cluster Autoscaler (CA)', 'Karpenter Just-In-Time (JIT)'],
          references: [
            {
              label: 'Karpenter Scheduling & Disruption Consolidation Concepts',
              authors: 'Karpenter Maintainers (CNCF / AWS)',
              venue: 'karpenter.sh/docs/concepts/scheduling/',
            },
          ],
        },
        {
          id: 'spot-2min-reclaim-and-drain-race',
          title: 'Amazon EC2 Spot 2-Minute Interruption & Graceful Drain Sequence',
          subtitle:
            'Coordinating 120-second Spot reclaim warnings, load balancer draining, EndpointSlice updates, and preStop hooks for zero-drop shutdowns',
          tag: 'Mechanism · Spot Lifecycle',
          fragments: 0,
          takeaway:
            'EC2 Spot gives a hard 120-second deadline (not extendable by PDBs); zero-drop drains require preStop sleep so EndpointSlice + ELB deregister before the Pod closes its socket.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem' }}>
                <div className="panel-box-title">Key Drain &amp; Spot Terms</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '0.35rem 0.9rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div>
                    <strong>IMDS (Instance Metadata Service):</strong> Local VM endpoint (<code>169.254.169.254</code>)
                    where AWS posts the 2-minute Spot interruption notice.
                  </div>
                  <div>
                    <strong>NTH (Node Termination Handler):</strong> Daemon/controller (or built-in Karpenter handler)
                    that watches Spot warnings and cordons/drains the dying node.
                  </div>
                  <div>
                    <strong>PDB (PodDisruptionBudget):</strong> Policy limiting how many Pods may be evicted{' '}
                    <em>voluntarily</em> at once (cannot stop involuntary cloud Spot reclaims).
                  </div>
                  <div>
                    <strong>EndpointSlice:</strong> Kubernetes API object tracking healthy Pod IPs for a Service,
                    watched by <code>kube-proxy</code>, Cilium eBPF, and load balancers.
                  </div>
                </div>
              </div>
              <SequenceDiagram
                title="120-Second Spot Reclaim & Parallel Deregistration Race"
                actors={[
                  { id: 'ec2', label: 'EC2 / IMDS', sublabel: 'Hypervisor + Simple Queue (SQS)' },
                  { id: 'karp', label: 'Karpenter / NTH', sublabel: 'Node Controller' },
                  { id: 'api', label: 'API + ELB', sublabel: 'EndpointSlice / Load Balancer' },
                  { id: 'klt', label: 'kubelet + Pod', sublabel: 'preStop + SIGTERM' },
                ]}
                steps={[
                  {
                    from: 'ec2',
                    to: 'karp',
                    label: '1. Spot Interruption Notice (t = -120s)',
                    cost: 'Hard 2m clock',
                    detail:
                      'Cloud emits EC2 Spot Instance Interruption Warning via IMDS (/latest/meta-data/spot/instance-action) and EventBridge/SQS. Optional Rebalance Recommendation may arrive minutes earlier.',
                  },
                  {
                    from: 'karp',
                    to: 'api',
                    label: '2. Cordon Dying Node + Launch Replacement',
                    cost: '~35s boot',
                    detail:
                      'Karpenter marks the Spot Node Unschedulable (cordon) and immediately provisions a replacement node from a diverse fallback instance pool.',
                  },
                  {
                    from: 'karp',
                    to: 'klt',
                    label: '3. Eviction API -> Set Pod deletionTimestamp',
                    detail:
                      'Controller evicts Pods respecting PodDisruptionBudget for voluntary drains (though Spot itself will still terminate at t = 0s regardless of PDB!).',
                  },
                  {
                    from: 'api',
                    to: 'api',
                    label: '4a. Async EndpointSlice + ELB Target Drain',
                    cost: '3s–10s lag',
                    kind: 'return',
                    detail:
                      'EndpointSlice controller removes Pod IP and signals kube-proxy / Cilium eBPF / AWS ELB to stop sending new requests—happening asynchronously in parallel with Pod shutdown.',
                  },
                  {
                    from: 'klt',
                    to: 'klt',
                    label: '4b. Trap without preStop -> 502 Bad Gateway!',
                    kind: 'fault',
                    detail:
                      'If kubelet sends SIGTERM immediately and the app exits in 50ms, in-flight ELB/kube-proxy traffic still arrives for 3–8 seconds and hits connection refused (HTTP 502).',
                  },
                  {
                    from: 'klt',
                    to: 'ec2',
                    label: '5. Fix: preStop sleep 10s + gracePeriod <= 90s',
                    cost: 'Zero-drop',
                    detail:
                      'preStop sleeps 10s keeping the listening socket open while EndpointSlice/ELB drain completes; app drains active requests on SIGTERM and exits well before the t = 0s SIGKILL/instance stop.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the five timeline steps in the sequence diagram above—the critical insight is that{' '}
                <strong>Steps 4a and 4b race in parallel</strong>:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (t = -120s):</strong> AWS posts a Spot Interruption Notice on <code>IMDS</code> and
                  EventBridge/SQS. That 2-minute countdown is hard and non-negotiable.
                </li>
                <li>
                  <strong>Steps 2–3 (Cordon &amp; Eviction):</strong> Karpenter / NTH marks the node{' '}
                  <code>Unschedulable</code> (so no new Pods land on it), launches a replacement VM (~35s), and sets{' '}
                  <code>deletionTimestamp</code> on each Pod.
                </li>
                <li>
                  <strong>Steps 4a vs. 4b (The 502 Race):</strong> As soon as <code>deletionTimestamp</code> is set,{' '}
                  <code>EndpointSlice</code> removal + ELB deregistration (4a, taking <code>3–10s</code> across load
                  balancer targets and <code>kube-proxy</code> iptables/eBPF maps) happen <em>concurrently</em> with{' '}
                  <code>kubelet</code> stopping the container (4b). If the app exits on <code>SIGTERM</code> in 50ms,
                  packets still routed during that 3–8s window hit a closed port and return <code>HTTP 502</code>.
                </li>
                <li>
                  <strong>Step 5 (Zero-Drop Fix):</strong> Adding <code>lifecycle.preStop: sleep 10</code> delays{' '}
                  <code>SIGTERM</code> so the listening socket stays open until routing converges, while keeping{' '}
                  <code>terminationGracePeriodSeconds &lt;= 90</code> guarantees clean exit before the{' '}
                  <code>120s</code> VM power-off.
                </li>
              </ol>
            </>
          ),
          terms: ['EC2 Spot Interruption Notice', 'EndpointSlice Drain Race', 'PodDisruptionBudget (PDB)'],
          references: [
            {
              label: 'Amazon EC2 Spot Instance Interruptions & 2-Minute Notices',
              authors: 'AWS EC2 Documentation',
              venue: 'docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-interruptions.html',
            },
          ],
        },
        {
          id: 'pdb-deadlocks-and-topology-spread',
          title: 'PodDisruptionBudget (PDB) Deadlocks & Topology Spread Costs',
          subtitle:
            'How zero-slack disruption budgets freeze cluster upgrades and how cross-zone spread constraints trade packing density for resilience',
          tag: 'Mechanism · Guardrails & Packing',
          fragments: 0,
          takeaway:
            'Setting PDB minAvailable: 100% (or maxUnavailable: 0) deadlocks voluntary node drains and cluster upgrades while offering zero protection against involuntary Spot reclaims.',
          visual: (
            <MetricChart
              title="Node Provisioning & Voluntary Drain Behavior (Latency / Block Risk)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                {
                  label: 'Safe PDB (maxUnavailable: 1) + preStop',
                  sublabel: 'Karpenter drains & consolidates cleanly',
                  value: 18,
                  displayValue: '18 s drain · 0 dropped',
                  tone: 'ok',
                },
                {
                  label: 'Karpenter JIT (Diverse Spot NodePool)',
                  sublabel: 'Just-In-Time EC2 Fleet API across 40+ shapes',
                  value: 35,
                  displayValue: '35 s node ready · ~91% packed',
                  tone: 'teal',
                },
                {
                  label: 'Cluster Autoscaler (Fixed ASG Pool)',
                  sublabel: '10s poll + Auto Scaling Group scale + rigid shape',
                  value: 95,
                  displayValue: '95 s node ready · ~64% packed',
                  tone: 'warn',
                },
                {
                  label: 'PDB minAvailable: 100% / maxUnavail: 0',
                  sublabel: 'Blocks voluntary drains & Kubernetes upgrades',
                  value: 600,
                  displayValue: 'DEADLOCK (Eviction 429)',
                  tone: 'danger',
                },
              ]}
              footnote="PDBs protect only against voluntary Eviction API calls (kubectl drain, Karpenter consolidation, upgrades)—never against Out-of-Memory (OOM) kills, hardware failures, or 2-minute Amazon EC2 Spot reclaims."
            />
          ),
          notes: (
            <>
              <p>
                Read the four bars in the chart above from top to bottom as an operational checklist for fleet velocity:
              </p>
              <ol>
                <li>
                  <strong>Bar 1 (Safe PDB + preStop, 18s):</strong> Allowing <code>maxUnavailable: 1</code> (or{' '}
                  <code>25%</code>) lets the Eviction API drain one Pod at a time while <code>preStop</code> prevents
                  dropped requests—enabling automated security patching and node consolidation.
                </li>
                <li>
                  <strong>Bars 2 vs. 3 (Karpenter 35s / 91% vs. CA 95s / 64%):</strong> Direct cloud fleet selection
                  nearly triples provisioning speed and raises resource packing efficiency from ~64% to ~91%.
                </li>
                <li>
                  <strong>Bar 4 (Zero-Budget PDB Deadlock, 429):</strong> Setting <code>maxUnavailable: 0</code> or{' '}
                  <code>minAvailable: 100%</code> (or <code>minAvailable: 1</code> on a 1-replica Deployment) forces the
                  Eviction API to reject drains with <code>429 Too Many Requests</code> forever—halting cluster upgrades
                  while providing zero defense against involuntary Spot reclaims or OOM kills.
                </li>
              </ol>
              <p>
                <strong>Topology Spread vs. Packing:</strong> Requiring strict{' '}
                <code>topologySpreadConstraints</code> (<code>maxSkew: 1</code> across 3 Availability Zones with{' '}
                <code>DoNotSchedule</code>) guarantees zone resilience, but prevents Karpenter from consolidating tiny
                services onto fewer nodes and increases cross-zone network hops if traffic is chatty.
              </p>
            </>
          ),
          terms: ['PodDisruptionBudget (PDB)'],
          references: [
            {
              label: 'Specifying a Disruption Budget for Your Application',
              authors: 'Kubernetes Authors',
              venue: 'kubernetes.io/docs/tasks/run-application/configure-pdb/',
            },
          ],
        },
        {
          id: 'check-karpenter-spot-pdb',
          title: 'Diagnostic Check: Spot 2-Minute Drain & EndpointSlice Race',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.1.2',
          fragments: 0,
          takeaway:
            'Pod graceful shutdown runs concurrently with EndpointSlice and load balancer target deregistration; preStop sleep prevents premature socket closure.',
          visual: (
            <CheckQuestion
              scenario="A Deployment with 10 replicas runs on Amazon Elastic Compute Cloud (EC2) Spot nodes with a PodDisruptionBudget (PDB) of minAvailable: 10 and terminationGracePeriodSeconds: 30 (no preStop hook). Whenever AWS reclaims a Spot node, clients observe brief bursts of Hypertext Transfer Protocol (HTTP) 502 Bad Gateway errors."
              prompt="What is the primary cause of the HTTP 502 burst during Spot node termination?"
              options={[
                {
                  id: 'a',
                  label: 'PDB minAvailable: 10 paused kubelet until a new Spot node booted',
                  detail: 'The Eviction API delayed SIGTERM past the 120-second Spot deadline.',
                },
                {
                  id: 'b',
                  label: 'SIGTERM exited the process before EndpointSlice + ELB drained',
                  detail: 'Traffic hit a closed socket during Elastic Load Balancer deregistration.',
                },
                {
                  id: 'c',
                  label: 'Karpenter skipped NodePool taints and routed Pods to dying nodes',
                  detail: 'kube-scheduler placed brand-new Pods onto the cordoned Spot host.',
                },
                {
                  id: 'd',
                  label: 'terminationGracePeriodSeconds: 30 extended Spot reclaim to 150s',
                  detail: 'Instance Metadata Service waits for grace periods before reclaiming hosts.',
                },
              ]}
              correctId="b"
              explanation="When a Pod enters Terminating, kubelet immediately sends SIGTERM in parallel with EndpointSlice and Elastic Load Balancer (ELB) target removal. Because LB/kube-proxy propagation takes several seconds, an app that exits immediately on SIGTERM drops live traffic with HTTP 502. Adding preStop: sleep 10s keeps the socket alive until routing converges—while note that minAvailable: 10 blocks voluntary drains, not involuntary cloud Spot reclaims!"
            />
          ),
          notes: (
            <>
              <p>
                Trace the 120-second Spot drain timeline to evaluate every choice in this diagnostic check:
              </p>
              <ul>
                <li>
                  <strong>(b) Correct:</strong> Because there is no <code>preStop</code> hook, <code>kubelet</code> sends{' '}
                  <code>SIGTERM</code> to the container at the exact same moment the control plane begins removing the
                  Pod’s IP from <code>EndpointSlice</code> and deregistering it from the Elastic Load Balancer (ELB).
                  The process exits in milliseconds while ELB and <code>kube-proxy</code> still forward packets for 3–8
                  seconds—producing <code>HTTP 502 Bad Gateway</code> errors. Adding <code>preStop: sleep 10</code>{' '}
                  closes that race window.
                </li>
                <li>
                  <strong>(a) False:</strong> A <code>PodDisruptionBudget</code> only governs <em>voluntary</em> Eviction
                  API calls (like <code>kubectl drain</code> or Karpenter consolidation). When AWS reclaims a Spot VM,
                  it is an <em>involuntary</em> termination—AWS powers off the instance at 120s regardless of PDBs.
                </li>
                <li>
                  <strong>(c) False:</strong> On Spot interruption notice, Karpenter immediately cordons (marks{' '}
                  <code>Unschedulable</code>) and taints the dying node so <code>kube-scheduler</code> stops placing
                  new Pods onto it.
                </li>
                <li>
                  <strong>(d) False:</strong> Kubernetes <code>terminationGracePeriodSeconds</code> cannot override or
                  extend EC2’s hard 2-minute hypervisor reclamation timer.
                </li>
              </ul>
              <p>
                <strong>Hidden second bug:</strong> Although <code>minAvailable: 10</code> on a 10-replica Deployment did
                not prevent the Spot reclaim, it <em>will</em> deadlock voluntary Karpenter consolidation and Kubernetes
                node upgrades with <code>429 Too Many Requests</code>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
