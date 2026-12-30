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
      <rect x="26" y="54" width="174" height="106" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="113" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. kubelet / cAdvisor
      </text>
      <text x="113" y="95" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Container CPU window
      </text>
      <rect x="38" y="110" width="150" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="113" y="132" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Scrape lag: 15s–60s
      </text>

      {/* Connector 1 -> 2 */}
      <line x1="200" y1="107" x2="236" y2="107" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#c3-hpa-arr)" />

      {/* Box 2: Metrics Server */}
      <rect x="242" y="54" width="166" height="106" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="325" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Metrics Server
      </text>
      <text x="325" y="95" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        metrics.k8s.io memory
      </text>
      <rect x="254" y="110" width="142" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="325" y="132" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sync period: 15s
      </text>

      {/* Connector 2 -> 3 */}
      <line x1="408" y1="107" x2="444" y2="107" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#c3-hpa-arr)" />

      {/* Box 3: HPA Controller */}
      <rect x="450" y="54" width="186" height="106" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="543" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        3. HPA Controller
      </text>
      <text x="543" y="95" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        10% tolerance + 300s window
      </text>
      <rect x="462" y="110" width="162" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="543" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ceil[R * (cur / target)]
      </text>

      {/* Connector 3 -> 4 */}
      <line x1="636" y1="107" x2="672" y2="107" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#c3-hpa-ok)" />

      {/* Box 4: ReplicaSet / Pods */}
      <rect x="678" y="54" width="136" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="746" y="76" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4. ReplicaSet
      </text>
      <text x="746" y="95" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Image pull + warmup
      </text>
      <rect x="690" y="110" width="112" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="746" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Cold start: 20–90s
      </text>

      {/* Feedback return arrow */}
      <path
        d="M 746 160 L 746 196 L 113 196 L 113 166"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="1.8"
        strokeDasharray="5 3"
        markerEnd="url(#c3-hpa-warn)"
      />
      <rect x="242" y="183" width="356" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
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
        { x: 218, w: 186, t: 'Karpenter Watch', s: 'Batches Pods in 1s–10s' },
        { x: 444, w: 176, t: 'EC2 Fleet::Create', s: 'Picks cheapest fit of 40+' },
        { x: 660, w: 152, t: 'c6i.2xlarge (8C/16G)', s: '90%+ density · Spot ready' },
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
            'Why Central Processing Unit (CPU) polling via Container Advisor (cAdvisor), Metrics Server 15-second sync intervals, and container cold starts create control-loop phase lag',
          tag: 'Concept · Feedback Control',
          fragments: 2,
          takeaway:
            'HPA is a discrete feedback controller whose total actuation delay equals scrape lag + sync period + container warmup—making unbuffered CPU scaling overshoot bursty traffic.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                Treat the Kubernetes <strong>Horizontal Pod Autoscaler (HPA)</strong> as a sampled-data feedback loop,
                not an instantaneous switch:
              </p>
              <ul>
                <li>
                  <strong>Actuation latency:</strong> Pulling container images, initializing a Java Virtual Machine (JVM)
                  or machine-learning weights, and passing <code>readinessProbe</code> often takes 20–90 seconds.
                </li>
                <li>
                  <strong>CPU-as-proxy flaw:</strong> Downstream lock contention or database stalls lower Pod CPU while
                  request latency explodes—making CPU-only HPA shrink replicas during an outage!
                </li>
              </ul>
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
            'Deriving desiredReplicas, the ±10% deadband threshold, and why unready warming Pods inflate Ready-Pod Central Processing Unit (CPU) averages',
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
                  note: 'HPA computes the ratio of current average pod metric m_current to desired target m_target (e.g., 85% / 50% = 1.7x) and rounds up with ceil().',
                },
                {
                  label: '10% Tolerance Deadband',
                  tex: '\\left| \\frac{\\bar{m}_{\\text{current}}}{m_{\\text{target}}} - 1 \\right| \\le 0.10 \\implies \\Delta R = 0',
                  note: 'If the ratio sits inside [0.90, 1.10], HPA suppresses scaling completely—preventing single-replica jitter from metric noise.',
                },
                {
                  label: 'Unready Pod Denominator Skew',
                  tex: '\\bar{m}_{\\text{ready}} = \\frac{\\sum_{i \\in \\text{Ready}} m_i}{|\\text{Ready}|} \\quad (\\text{new booting Pods } \\notin \\text{Ready})',
                  note: 'Pods still booting (or failing readiness) are excluded from the Ready average during scale-up; existing Ready Pods stay at 95% CPU for 60s, causing loop 2 and 3 to request extra replicas!',
                },
                {
                  label: 'cpu-initialization-period Guard',
                  tex: 't_{\\text{age}} < \\text{cpu-init-period (5m)} \\;\\land\\; \\neg\\text{Ready} \\implies \\text{ignored on scale-up}',
                  note: 'Tuning --horizontal-pod-autoscaler-cpu-initialization-period and readiness delay stops runtime startup CPU spikes from inflating scale-up calculations.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice step 3’s subtle feedback trap: when 4 Ready Pods are saturated at <code>95%</code> CPU and HPA adds
                4 new Pods that take 60 seconds to become Ready, the Kubernetes Service still sends all incoming traffic
                to the original 4 Pods. Fifteen seconds later, HPA inspects the Ready Pods again, still sees{' '}
                <code>95%</code>, and schedules even more replicas unless bounded by <code>behavior.scaleUp.policies</code>{' '}
                (rate-limiting max Pods added per minute).
              </p>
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
            'Kubernetes Event-driven Autoscaling (KEDA) for Amazon Simple Queue Service (SQS) lag scaling and VPA In-Place Pod Resize (Kubernetes Enhancement Proposal 1287) for Central Processing Unit (CPU) and Random Access Memory (RAM)',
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
                Horizontal and vertical scaling solve orthogonal dimensions:
              </p>
              <ul>
                <li>
                  <strong>KEDA (Feed-Forward):</strong> Polls external event sources (Amazon SQS, Apache Kafka consumer
                  lag, Prometheus queries) and acts as a Kubernetes External Metrics adapter driving HPA from{' '}
                  <code>0 → N</code> before worker CPU ever climbs.
                </li>
                <li>
                  <strong>VPA + KEP-1287 In-Place Resize:</strong> Traditional VPA had to evict and recreate Pods via an
                  Admission Webhook to apply new CPU/RAM requests—disrupting long-lived connections or caches. In-Place
                  Pod Vertical Scaling lets <code>kubelet</code> rewrite <code>cgroup</code> CPU quotas live when{' '}
                  <code>resizePolicy</code> is <code>NotRequired</code>.
                </li>
              </ul>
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
                A clean production pattern is <strong>Multidimensional Pod Autoscaling</strong>: scale horizontally via{' '}
                <code>KEDA</code> or Requests-Per-Second (RPS) custom metrics, and either run <code>VPA</code> in{' '}
                <code>Off</code> (recommendation-only) mode or manage only Memory via <code>VPA</code>.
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
            'Why homogeneous Auto Scaling Groups (ASGs) strand Virtual Central Processing Unit (vCPU) and Random Access Memory (RAM) while Karpenter calls the Amazon Elastic Compute Cloud (EC2) Fleet Application Programming Interface (API) directly',
          tag: 'Mechanism · Node Provisioning',
          fragments: 2,
          takeaway:
            'Cluster Autoscaler scales rigid pre-defined Node Groups through polling indirection, whereas Karpenter inspects Pending Pod constraints directly and bin-packs heterogeneous instances in ~35s.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                Notice the architectural simplification: Cluster Autoscaler simulates scheduling against static cloud
                autoscaling groups, increments an ASG counter, and waits for the ASG controller to launch a VM. Karpenter
                is both scheduler-aware and cloud-API-direct—cutting cold node join times roughly in half while supporting
                Spot instance diversification across dozens of instance families automatically.
              </p>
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
            'Coordinating Amazon Elastic Compute Cloud (EC2) Instance Metadata Service (IMDS) warnings, Node Termination Handler (NTH), PodDisruptionBudgets (PDBs), Elastic Load Balancer (ELB) draining, EndpointSlice updates, and SIGTERM',
          tag: 'Mechanism · Spot Lifecycle',
          fragments: 0,
          takeaway:
            'EC2 Spot gives a hard 120-second deadline (not extendable by PDBs); zero-drop drains require preStop sleep so EndpointSlice + ELB deregister before the Pod closes its socket.',
          visual: (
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
          ),
          notes: (
            <>
              <p>
                Two non-obvious truths govern production Spot clusters:
              </p>
              <ul>
                <li>
                  <strong>Asynchrony of shutdown vs. routing:</strong> Kubernetes runs{' '}
                  <code>EndpointSlice</code> removal and Pod container <code>SIGTERM</code> in parallel—not sequentially.
                  A <code>lifecycle.preStop</code> hook (<code>sleep 10</code>) bridges the control-plane propagation gap.
                </li>
                <li>
                  <strong><code>terminationGracePeriodSeconds</code> ceiling:</strong> Keep grace periods ≤ <code>90s</code>{' '}
                  for Spot workloads so Pods finish flushing buffers before the hypervisor pulls power at{' '}
                  <code>120s</code>.
                </li>
              </ul>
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
            'How misconfigured PDBs freeze node upgrades and consolidation, and comparing Availability Zone (AZ) resilience vs. bin-packing efficiency',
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
                Two classic production anti-patterns cause fleet stalls:
              </p>
              <ol>
                <li>
                  <strong>Zero-budget PDBs:</strong> Setting <code>maxUnavailable: 0</code> or{' '}
                  <code>minAvailable: 100%</code> (or <code>minAvailable: 1</code> on a 1-replica Deployment) causes the
                  Eviction API to return <code>429 Too Many Requests</code> forever—halting security patching and
                  Karpenter consolidation.
                </li>
                <li>
                  <strong>Topology Spread vs. Packing:</strong> Requiring strict{' '}
                  <code>topologySpreadConstraints</code> (<code>maxSkew: 1</code> across 3 AZs with{' '}
                  <code>DoNotSchedule</code>) forces Pods across zones—excellent for AZ fault tolerance, but increases
                  node fragmentation if traffic is tiny or cross-AZ RPCs are chatty.
                </li>
              </ol>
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
                Notice how two subtle bugs were hidden in that manifest: the missing <code>preStop</code> hook caused the
                502s during Spot reclaims, <em>and</em> <code>minAvailable: 10</code> on a 10-replica Deployment will also
                block voluntary Karpenter consolidation and Kubernetes node upgrades!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
