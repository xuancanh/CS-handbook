import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { K8sControlPlaneLab } from './labs/K8sControlPlaneLab';

function SchedulerPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="kube-scheduler architecture showing activeQ, backoffQ, and unschedulablePods feeding the serial Scheduling Cycle and asynchronous Binding Cycle"
    >
      <defs>
        <marker id="k8s-sched-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="k8s-sched-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="k8s-sched-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Three Priority Queues */}
      <rect x="14" y="14" width="214" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="121" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Scheduling Queues
      </text>

      <rect x="28" y="52" width="186" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="121" y="71" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        activeQ (Priority Heap)
      </text>
      <text x="121" y="87" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Ready for immediate pop()
      </text>

      <rect x="28" y="108" width="186" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="121" y="127" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        backoffQ (Exponential)
      </text>
      <text x="121" y="143" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1s -&gt; 2s -&gt; 10s retry cap
      </text>

      <rect x="28" y="164" width="186" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="121" y="183" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        unschedulablePods
      </text>
      <text x="121" y="199" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Woken by Node/Storage/Pod events
      </text>

      {/* Connector Queue -> Scheduling Cycle */}
      <line x1="228" y1="74" x2="278" y2="74" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#k8s-sched-arr)" />

      {/* Center: Serial Scheduling Cycle */}
      <rect x="284" y="14" width="322" height="146" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="445" y="37" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Scheduling Cycle (Serial, In-Memory Cache)
      </text>

      <rect x="298" y="50" width="92" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="344" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Filter
      </text>
      <text x="344" y="85" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        CPU/Mem/Taint
      </text>

      <line x1="390" y1="73" x2="404" y2="73" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#k8s-sched-arr)" />

      <rect x="408" y="50" width="88" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="452" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Score
      </text>
      <text x="452" y="85" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Spread / Pack
      </text>

      <line x1="496" y1="73" x2="510" y2="73" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#k8s-sched-arr)" />

      <rect x="514" y="50" width="80" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="554" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Reserve
      </text>
      <text x="554" y="85" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Assume(node)
      </text>

      <rect x="298" y="108" width="296" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="446" y="126" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        0 nodes -&gt; PostFilter (Preemption / PDB)
      </text>
      <text x="446" y="140" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Sets nominatedNodeName or parks in unschedulablePods
      </text>

      {/* Connector Scheduling Cycle -> Binding Cycle */}
      <line x1="606" y1="73" x2="646" y2="73" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#k8s-sched-ok)" />

      {/* Right: Async Binding Cycle */}
      <rect x="652" y="14" width="174" height="218" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="739" y="37" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Binding Cycle (Async)
      </text>
      <text x="739" y="54" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Goroutine per Pod
      </text>

      {[
        { title: '1. Permit', sub: 'WaitOnPermit / Gang' },
        { title: '2. PreBind', sub: 'CSI Volume / Wait' },
        { title: '3. Bind', sub: 'POST /binding -> API' },
        { title: '4. PostBind', sub: 'Metrics & Cleanup' },
      ].map((st, idx) => {
        const y = 68 + idx * 40;
        return (
          <g key={st.title}>
            <rect x="664" y={y} width="150" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text x="678" y={y + 14} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {st.title}
            </text>
            <text x="678" y={y + 26} fontSize="8.4" fill="var(--text-muted)">
              {st.sub}
            </text>
          </g>
        );
      })}

      {/* Failure return path */}
      <path
        d="M 652 192 L 248 192 L 248 130 L 220 130"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="1.8"
        strokeDasharray="4 3"
        markerEnd="url(#k8s-sched-warn)"
      />
      <rect x="306" y="179" width="266" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="439" y="195" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Bind/PreBind fail -&gt; Unreserve &amp; backoffQ
      </text>
    </svg>
  );
}

function CniIptablesVsEbpfSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Packet traversal comparison between kube-proxy iptables O(N) chains through netfilter and conntrack versus Cilium eBPF O(1) socket hook and hash map direct bypass"
    >
      <defs>
        <marker id="k8s-cni-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="k8s-cni-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Row: Traditional veth + iptables */}
      <rect x="14" y="12" width="812" height="104" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="34" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Traditional kube-proxy iptables Mode: Per-Packet O(N) Chain Walk + netfilter conntrack
      </text>

      {[
        { x: 28, w: 128, t: 'Pod netns', s: 'connect(VIP)' },
        { x: 184, w: 130, t: 'veth0 -> Host', s: 'bridge / L2' },
        { x: 342, w: 176, t: 'PREROUTING Chain', s: 'O(N) KUBE-SVC-*' },
        { x: 546, w: 132, t: 'conntrack DNAT', s: 'Hash + lock' },
        { x: 706, w: 106, t: 'Backend Pod', s: 'veth / NIC' },
      ].map((box, idx, arr) => {
        const next = arr[idx + 1];
        return (
          <g key={box.t}>
            <rect x={box.x} y="48" width={box.w} height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
            <text x={box.x + box.w / 2} y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {box.t}
            </text>
            <text x={box.x + box.w / 2} y="87" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {box.s}
            </text>
            {next && (
              <line
                x1={box.x + box.w}
                y1="74"
                x2={next.x - 4}
                y2="74"
                stroke="var(--danger)"
                strokeWidth="1.9"
                markerEnd="url(#k8s-cni-danger)"
              />
            )}
          </g>
        );
      })}

      {/* Bottom Row: Cilium eBPF */}
      <rect x="14" y="132" width="812" height="104" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="154" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Cilium eBPF Socket Load Balancing: O(1) Map Lookup at connect() + Direct TC/XDP Path
      </text>

      {[
        { x: 28, w: 148, t: 'Pod connect()', s: 'cgroup/sock_addr' },
        { x: 214, w: 204, t: 'eBPF Hash Map (O(1))', s: 'VIP -> Pod IP at syscall' },
        { x: 456, w: 196, t: 'bpf_sock_ops / TC-BPF', s: 'Bypasses host netfilter' },
        { x: 690, w: 122, t: 'Backend Pod', s: 'Direct sock/NIC' },
      ].map((box, idx, arr) => {
        const next = arr[idx + 1];
        return (
          <g key={box.t}>
            <rect x={box.x} y="168" width={box.w} height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x={box.x + box.w / 2} y="190" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {box.t}
            </text>
            <text x={box.x + box.w / 2} y="207" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {box.s}
            </text>
            {next && (
              <line
                x1={box.x + box.w}
                y1="194"
                x2={next.x - 4}
                y2="194"
                stroke="var(--ok)"
                strokeWidth="2"
                markerEnd="url(#k8s-cni-ok)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export const schedulingNetworkingStorageTopic: Topic = {
  id: 'scheduling-networking-storage',
  number: '7.2',
  title: 'Scheduling, Networking (CNI / eBPF), Storage (CSI) & Interactive Lab',
  summary:
    'Trace kube-scheduler filter/score queues, Container Network Interface (CNI) iptables vs. Cilium eBPF dataplanes, Container Storage Interface (CSI) attach/mount states, and explore live failure scenarios in K8sControlPlaneLab.',
  status: 'ready',
  sections: [
    {
      id: 'kube-scheduler-framework',
      number: '7.2.1',
      title: 'kube-scheduler: Dual-Queue Pipeline & Filter/Score Plugins',
      depth: 'mechanism',
      summary:
        'Explore how kube-scheduler orders Pods across activeQ, backoffQ, and unschedulablePods, runs serial Filter/Score/Reserve cycles against an optimistic cache, and binds asynchronously.',
      prerequisites: ['Topic 7.1 (Control Plane Core & Informers)'],
      terms: ['Scheduling Cycle', 'Binding Cycle', 'percentageOfNodesToScore', 'Pod Disruption Budget (PDB)'],
      slides: [
        {
          id: 'scheduler-queues-and-cycles',
          title: 'Scheduler Queues (activeQ, backoffQ, unschedulablePods) & Dual Cycles',
          subtitle:
            'Separating the serial in-memory Scheduling Cycle (Filter, Score, Reserve) from the asynchronous Binding Cycle',
          tag: 'Mechanism · Scheduling',
          fragments: 2,
          takeaway:
            'kube-scheduler pops one Pod at a time through Filter -> Score -> Reserve in memory, then hands off network Bind/PreBind calls to async goroutines so slow API writes never stall scheduling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SchedulerPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Three-Queue Wakeup Discipline</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unschedulable Pods do <em>not</em> busy-poll <code>activeQ</code>! Failed Pods move to{' '}
                      <code>unschedulablePods</code> until an Informer event (<code>NodeAdd</code>,{' '}
                      <code>PodDelete</code>, <code>PVCUpdate</code>) matches a registered{' '}
                      <code>QueueingHint</code> and moves them via <code>backoffQ</code> back to <code>activeQ</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Serial Scheduling vs. Async Binding
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Running <code>Filter</code> and <code>Score</code> serially on an in-memory snapshot prevents two
                      Pods from racing for the last CPU on Node A. Calling <code>Reserve</code> marks Node A’s
                      resources claimed immediately while <code>Bind</code> persists to <code>kube-apiserver</code>{' '}
                      asynchronously.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the pipeline from left to right across three stages:
              </p>
              <ol>
                <li>
                  <strong>Scheduling Queues (Left):</strong> Pods ready to place sit in the priority-ordered{' '}
                  <code>activeQ</code> heap. Pods that fail transient preconditions wait in <code>backoffQ</code>{' '}
                  (1s → 2s → 10s cap), while Pods that cannot fit anywhere park in <code>unschedulablePods</code> until
                  an Informer event matching a <code>QueueingHint</code> wakes them up.
                </li>
                <li>
                  <strong>Serial Scheduling Cycle (Center):</strong> One Pod at a time runs <code>Filter</code>{' '}
                  (hard predicates like CPU, memory, taints/tolerations), then <code>Score</code> (soft preferences like
                  topology spread or binpacking), then <code>Reserve</code> (<code>Assume(node)</code> in RAM). If{' '}
                  <code>Filter</code> returns 0 feasible nodes, <code>PostFilter</code> checks whether evicting
                  lower-priority Pods respects <strong>Pod Disruption Budgets (PDBs)</strong> and sets{' '}
                  <code>status.nominatedNodeName</code>.
                </li>
                <li>
                  <strong>Async Binding Cycle (Right):</strong> Separate goroutines run <code>1. Permit</code>,{' '}
                  <code>2. PreBind</code> (such as waiting for CSI volume attach), <code>3. Bind</code> (writing{' '}
                  <code>POST /binding</code> to <code>kube-apiserver</code>), and <code>4. PostBind</code>. Any error
                  follows the dashed return path to <code>Unreserve</code> and re-queues the Pod in <code>backoffQ</code>.
                </li>
              </ol>
              <Callout kind="invariant" title="Permit & PreBind Keep Slow I/O Out of the Critical Section">
                Plugins such as VolumeBinding (waiting for cloud disk provisioning) or gang schedulers block inside{' '}
                <code>Permit</code> or <code>PreBind</code> goroutines during the Binding Cycle rather than freezing the
                serial Scheduling Cycle for unrelated Pods.
              </Callout>
            </>
          ),
          terms: ['Scheduling Cycle', 'Binding Cycle', 'Pod Disruption Budget (PDB)'],
          references: [
            {
              label: 'Kubernetes Scheduling Framework Architecture',
              authors: 'Kubernetes SIG Scheduling',
              venue: 'kubernetes.io/docs/concepts/scheduling-eviction/scheduling-framework/',
            },
          ],
        },
        {
          id: 'scheduler-sampling-and-optimistic-cache',
          title: 'Node Sampling (percentageOfNodesToScore) & Optimistic Cache Assumptions',
          subtitle:
            'Bounding scheduling latency on 5,000-node clusters and rolling back optimistic reservations when binding fails',
          tag: 'Mechanism · Scale & Rollback',
          fragments: 0,
          takeaway:
            'Adaptive node sampling stops Filter once enough feasible nodes are found, while Reserve/Assume maintains an optimistic local cache that cleanly rolls back via Unreserve on Bind failure.',
          visual: (
            <Derivation
              title="Scheduling Complexity & Adaptive percentageOfNodesToScore"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Brute-Force Scoring Cost',
                  tex: 'T_{\\text{pod}} = O(N_{\\text{nodes}} \\cdot (C_{\\text{filter}} + C_{\\text{score}} + M_{\\text{pods/node}}))',
                  note: 'Scoring all 5,000 nodes (with topology spread & inter-pod affinity) for every Pod caps throughput far below 50 Pods/sec.',
                },
                {
                  label: 'Adaptive Feasible-Node Cutoff',
                  tex: 'k_{\\text{min}}(N) = \\max\\!\\left(50,\\; N \\cdot \\text{pct}(N)\\right), \\quad \\text{pct}(N) = \\text{clamp}\\!\\left(50\\% - \\frac{N}{125}\\%,\\; 5\\%,\\; 50\\%\\right)',
                  note: 'By default, kube-scheduler stops scanning once it finds 50% feasible nodes at N<=100, scaling linearly to 10% (500 feasible nodes) at N=5,000 and clamping at the 5% floor above 5,625 nodes (min 50 nodes)—rotating its starting cursor every cycle.',
                },
                {
                  label: 'Optimistic Assume() & ForgetPod Rollback',
                  tex: '\\text{Reserve: } \\text{Cache}[node].\\text{CPU} \\mathrel{-}= \\text{req} \\xrightarrow{\\text{Bind fails}} \\text{Unreserve: } \\text{Cache}[node].\\text{CPU} \\mathrel{+}= \\text{req}',
                  note: 'Scheduler optimistically assumes the Pod is bound before the API POST returns. If etcd rejects or PreBind times out, Unreserve reverts cached node capacity and sends the Pod to backoffQ.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the three derivation steps carefully:
              </p>
              <ol>
                <li>
                  <strong>Brute-Force Cost (Step 1):</strong> Evaluating expensive inter-pod affinity and topology spread
                  across every node scales linearly with <code>N_nodes × M_pods/node</code>, bottlenecking large clusters.
                </li>
                <li>
                  <strong>Adaptive Feasible-Node Cutoff (Step 2):</strong> Plug in <code>N = 5,000</code> into{' '}
                  <code>pct(N) = clamp(50% - N/125%, 5%, 50%)</code>: <code>50% - 5000/125% = 10%</code>, giving{' '}
                  <code>k_min = 500</code> feasible nodes (and hitting the <code>5%</code> floor at{' '}
                  <code>N &gt;= 5,625</code>). Crucially, <code>Filter</code> counts <em>feasible</em> nodes—not total
                  nodes visited—so on a heterogeneous cluster with only 4 GPU nodes, <code>Filter</code> scans all 5,000
                  nodes and passes all 4 GPU nodes to <code>Score</code>. Rotating the starting cursor each cycle keeps
                  load spread fairly across nodes.
                </li>
                <li>
                  <strong>Optimistic Reserve &amp; Unreserve (Step 3):</strong> Updating the in-memory cache immediately
                  via <code>Assume()</code> keeps the serial Scheduling Cycle lock-free across slow API writes; if{' '}
                  <code>PreBind</code> or <code>Bind</code> later fails, <code>Unreserve</code> restores the subtracted
                  CPU/memory and pushes the Pod into <code>backoffQ</code>.
                </li>
              </ol>
              <Callout kind="production" title="Scheduler QPS Limits vs. Large Batch Bursts">
                Raising <code>kubeAPIQPS</code> and <code>kubeAPIBurst</code> on <code>kube-scheduler</code> (defaults
                are conservative, e.g., 50 QPS / 100 burst) prevents <code>POST /binding</code> goroutines from
                client-side throttling during 10,000-Pod batch job launches.
              </Callout>
            </>
          ),
          terms: ['percentageOfNodesToScore'],
          references: [
            {
              label: 'Scheduler Performance Tuning (percentageOfNodesToScore)',
              authors: 'Kubernetes SIG Scheduling',
              venue: 'kubernetes.io/docs/concepts/scheduling-eviction/scheduler-perf-tuning/',
            },
          ],
        },
        {
          id: 'check-kube-scheduler-framework',
          title: 'Diagnostic Check: Scheduler Queues, Sampling & Optimistic Rollback',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'percentageOfNodesToScore counts feasible nodes (scanning all nodes if scarce like GPUs), and PreBind/Bind errors run Unreserve to free cached node capacity before retrying in backoffQ.',
          visual: (
            <CheckQuestion
              scenario="A 5,000-node cluster has only 4 GPU nodes (and 4,996 CPU-only nodes). A Pod requesting 1 GPU pops from activeQ, passes Filter on Node-GPU-2, enters Reserve (Assume), and enters the async Binding Cycle—where PreBind fails due to a CSI volume timeout."
              prompt="What happens to (1) the GPU node inspection scope during Filter and (2) the failed Pod's cached reservation and retry queue?"
              options={[
                {
                  id: 'a',
                  label: 'Filter stops after 500 random nodes; on failure the Pod stays in activeQ',
                  detail: 'percentageOfNodesToScore caps total nodes visited and activeQ retries immediately.',
                },
                {
                  id: 'b',
                  label: 'Filter scans all 5,000 nodes (4 < 500); Unreserve frees Node-GPU-2 and moves Pod to backoffQ',
                  detail: 'Cutoff counts feasible nodes, and Unreserve reverts the optimistic Assume() cache.',
                },
                {
                  id: 'c',
                  label: 'Scheduler holds a cluster lock on Node-GPU-2 until PreBind succeeds or Pod deletes',
                  detail: 'Serial Scheduling Cycle pauses all other Pods until CSI attach finishes.',
                },
                {
                  id: 'd',
                  label: 'Score picks the top 10% nodes first; on failure the Pod moves to unschedulablePods forever',
                  detail: 'Binding failures bypass backoffQ and wait indefinitely in unschedulablePods.',
                },
              ]}
              correctId="b"
              explanation="At N=5,000, pct(5000) = 50% - 5000/125% = 10% (k_min = 500 feasible nodes). Because only 4 nodes pass the GPU Filter predicate (4 < 500), Filter inspects all 5,000 nodes and passes all 4 feasible nodes to Score. After Reserve optimistically deducts GPU capacity on Node-GPU-2, the async PreBind failure triggers Unreserve (restoring Node-GPU-2's cached GPU) and returns the Pod to backoffQ with exponential backoff."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the numbers and state transitions step by step:
              </p>
              <ul>
                <li>
                  <strong>Sampling Calculation:</strong> Using the adaptive formula{' '}
                  <code>pct(N) = clamp(50% - N/125%, 5%, 50%)</code> at <code>N = 5,000</code> gives{' '}
                  <code>50% - 40% = 10%</code>, so <code>k_min = 500</code> <em>feasible</em> nodes. Since only 4
                  nodes have GPUs, <code>Filter</code> never hits 500 feasible nodes and therefore scans the entire
                  5,000-node fleet before passing those 4 nodes to <code>Score</code>.
                </li>
                <li>
                  <strong>Why A is wrong:</strong> <code>percentageOfNodesToScore</code> caps <em>feasible</em> nodes
                  found, not total nodes visited—otherwise GPU Pods would randomly miss scarce GPU nodes! Also, failed
                  bindings go to <code>backoffQ</code>, not directly back to <code>activeQ</code>, to prevent tight CPU
                  retry loops.
                </li>
                <li>
                  <strong>Why B is right:</strong> All 5,000 nodes are checked by <code>Filter</code>,{' '}
                  <code>Reserve</code> updates the in-memory cache optimistically, and when <code>PreBind</code> fails,{' '}
                  <code>Unreserve</code> restores Node-GPU-2’s capacity and moves the Pod to <code>backoffQ</code>.
                </li>
                <li>
                  <strong>Why C is wrong:</strong> The Scheduling Cycle is serial only for in-memory{' '}
                  <code>Filter -&gt; Score -&gt; Reserve</code>; <code>PreBind</code> runs asynchronously in a separate
                  goroutine without stalling other Pods.
                </li>
                <li>
                  <strong>Why D is wrong:</strong> <code>Filter</code> always runs before <code>Score</code>, and{' '}
                  <code>PreBind</code>/<code>Bind</code> errors retry via <code>backoffQ</code> (whereas{' '}
                  <code>unschedulablePods</code> is for Pods with 0 feasible nodes during <code>Filter</code>).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'cni-ebpf-and-csi-lifecycle',
      number: '7.2.2',
      title: 'CNI Dataplanes (iptables vs. Cilium eBPF) & CSI Volume Lifecycle',
      depth: 'internals',
      summary:
        'Compare Container Network Interface (CNI) veth + iptables O(N) chains against Cilium extended Berkeley Packet Filter (eBPF) O(1) hash maps, and trace Container Storage Interface (CSI) attach/mount states.',
      prerequisites: [
        'Section 7.2.1 (kube-scheduler Framework)',
        'cloud-05-storage (Ch 3: EBS Block Storage & AZ Pinning)',
        'cloud-06-networking-mesh (Ch 5: L4/L7 Load Balancers & eBPF Mesh)',
      ],
      terms: [
        'Container Network Interface (CNI)',
        'Cilium eBPF',
        'iptables O(N) Chain',
        'Container Storage Interface (CSI)',
        'VolumeAttachment',
      ],
      slides: [
        {
          id: 'cni-veth-iptables-vs-ebpf',
          title: 'CNI Packet Path: veth + iptables O(N) vs. Cilium eBPF O(1) Maps',
          subtitle:
            'Comparing Pod virtual Ethernet and iptables NAT packet chains against Cilium eBPF socket and XDP bypass',
          tag: 'Internals · CNI Dataplane',
          fragments: 2,
          takeaway:
            'kube-proxy iptables walks O(N) netfilter rules per packet and holds global locks on updates, whereas Cilium eBPF hooks socket connect() via bpf_sock_ops with O(1) BPF hash maps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem', borderLeft: '3px solid var(--teal)' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.35rem' }}>
                  On-Canvas Networking &amp; Kernel Acronym Primer
                </div>
                <div className="lab-grid-2" style={{ gap: '0.4rem 0.85rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <div>
                    <strong>CNI (Container Network Interface):</strong> Plugin spec that allocates Pod IP addresses and wires Pod interfaces at container creation.
                  </div>
                  <div>
                    <strong>netns (Linux Network Namespace):</strong> Isolated kernel network stack (interfaces, routes, sockets) owned by each Pod.
                  </div>
                  <div>
                    <strong>veth (Virtual Ethernet):</strong> Virtual network cable pair connecting a Pod’s <code>netns</code> to the host kernel stack.
                  </div>
                  <div>
                    <strong>DNAT (Destination Network Address Translation):</strong> Rewriting a packet’s destination Service Virtual IP (VIP) to a live backend Pod IP.
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <strong>eBPF (extended Berkeley Packet Filter):</strong> Sandboxed, verified bytecode running inside the Linux kernel on socket, Traffic Control (TC), and eXpress Data Path (XDP) hooks without kernel modules.
                  </div>
                </div>
              </div>
              <CniIptablesVsEbpfSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Pod netns, veth &amp; iptables O(N)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every Pod runs inside an isolated Linux <code>netns</code> (Linux Network Namespace) bridged to
                      the host via a <code>veth</code> (Virtual Ethernet) pair. In <code>iptables</code> mode, packets
                      traverse host <code>netfilter</code> hooks walking sequential <code>KUBE-SERVICES</code> and{' '}
                      <code>KUBE-SVC-*</code> rules for DNAT (Destination Network Address Translation) to a Virtual IP
                      (VIP) backend.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Cilium eBPF Socket &amp; TC/XDP Bypass
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With <strong>Cilium eBPF</strong> (extended Berkeley Packet Filter) <code>kube-proxy</code>{' '}
                      replacement, kernel <code>cgroup/sock_addr</code> and <code>bpf_sock_ops</code> programs
                      intercept <code>connect()</code> and <code>sendmsg()</code>, translating VIP → Pod IP once in an{' '}
                      <strong>O(1) BPF hash map</strong>, while TC / XDP hooks route packets directly across interfaces.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace both packet pipelines in the diagram from left to right. In <strong>Row A (iptables)</strong>,
                every packet leaves the Pod <code>netns</code> across <code>veth0</code> into the host kernel’s{' '}
                <code>netfilter PREROUTING</code> chain, linearly scanning <code>O(N)</code> <code>KUBE-SVC-*</code>{' '}
                rules and inserting/updating a locked <code>conntrack</code> entry for DNAT before reaching the backend
                Pod.
              </p>
              <p>
                In <strong>Row B (Cilium eBPF)</strong>, the translation happens once at socket syscall time (
                <code>connect()</code> via <code>cgroup/sock_addr</code>): an <code>O(1)</code> eBPF hash map resolves
                the Service VIP directly to the backend Pod IP, and <code>bpf_sock_ops</code> / TC-BPF short-circuits
                host <code>netfilter</code> completely for every subsequent packet on that TCP or gRPC stream.
              </p>
              <Callout kind="production" title="When conntrack Table Exhaustion Strikes">
                Under <code>iptables</code> mode, every Service packet creates a kernel <code>nf_conntrack</code> entry.
                High short-lived connection churn (e.g., UDP DNS queries or unpooled HTTP) fills{' '}
                <code>nf_conntrack_max</code> and silently drops packets even when CPU and NIC bandwidth look idle.
              </Callout>
            </>
          ),
          terms: ['Container Network Interface (CNI)', 'Cilium eBPF', 'iptables O(N) Chain'],
          references: [
            {
              label: 'Cilium eBPF Datapath & kube-proxy Replacement Architecture',
              authors: 'Cilium Authors (CNCF)',
              venue: 'docs.cilium.io',
            },
          ],
        },
        {
          id: 'cni-service-scaling-cliffs',
          title: 'Service Lookup Scaling: iptables vs. IPVS vs. Cilium eBPF Socket LB',
          subtitle:
            'Comparing iptables-restore lock stalls, IPVS kernel hash tables, and Cilium eBPF incremental map updates',
          tag: 'Internals · Dataplane Cost',
          fragments: 2,
          takeaway:
            'At 10,000 Services, iptables rule reloads stall for seconds under the xtables lock; IPVS fixes data-path lookup via O(1) hashing, while eBPF fixes both lookup and netfilter bypass.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Service Dataplane Sync & Per-Lookup Cost at 10,000 Services (Illustrative)"
                defaultScale="log"
                items={[
                  {
                    label: 'iptables (10,000 Services)',
                    sublabel: '~40,000+ sequential rules; full iptables-restore lock on churn',
                    value: 4200,
                    displayValue: '~4.2 s sync / ~215 us',
                    tone: 'danger',
                  },
                  {
                    label: 'iptables (100 Services)',
                    sublabel: 'Small cluster baseline (~650 rules)',
                    value: 18,
                    displayValue: '~18 ms sync / ~6.5 us',
                    tone: 'warn',
                  },
                  {
                    label: 'IPVS Mode (10,000 Services)',
                    sublabel: 'O(1) kernel hash lookup; still traverses netfilter + ipset sync',
                    value: 14,
                    displayValue: '~14 ms sync / ~4 us',
                    tone: 'accent',
                  },
                  {
                    label: 'Cilium eBPF Socket LB',
                    sublabel: 'Incremental O(1) BPF map syscall; zero netfilter/iptables',
                    value: 1.4,
                    displayValue: '< 0.1 ms sync / ~1.4 us',
                    tone: 'ok',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Monolithic iptables-restore Cliff</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because <code>kube-proxy</code> in <code>iptables</code> mode serializes the entire cluster
                      Service table into one text stream and invokes <code>iptables-restore</code>, adding one Pod
                      endpoint at 10,000 Services rewrites ~40,000+ rules under a global kernel lock.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. IPVS Hash vs. eBPF Incremental Maps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <code>IPVS</code> replaces linear packet matching with an <MathFormula tex="O(1)" /> kernel hash table, yet packets
                      still traverse host <code>netfilter</code> and <code>veth</code> layers. <code>Cilium eBPF</code>{' '}
                      updates only the changed map key in microseconds and bypasses <code>netfilter</code> completely.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 bars in the log-scale chart to separate <strong>rule-sync overhead</strong> from{' '}
                <strong>per-packet lookup overhead</strong>:
              </p>
              <ul>
                <li>
                  <strong>100 vs. 10,000 Services (iptables):</strong> At 100 Services (~650 rules),{' '}
                  <code>iptables-restore</code> finishes in ~18 ms. At 10,000 Services (~40,000+ rules), every single
                  Pod endpoint change re-uploads the entire table under the kernel’s global <code>xtables</code> lock,
                  stalling syncs for ~4.2 seconds while packets pay ~215 µs walking linear chains.
                </li>
                <li>
                  <strong>IPVS Mode:</strong> IP Virtual Server (IPVS) hashes Service VIPs in <code>O(1)</code> (~4 µs
                  lookup and ~14 ms incremental netlink updates), yet packets still pay full <code>netfilter</code> and{' '}
                  <code>conntrack</code> traversal costs.
                </li>
                <li>
                  <strong>Cilium eBPF Socket LB:</strong> Updates only the changed BPF map key via a sub-millisecond
                  syscall and resolves Services at <code>connect()</code>, cutting per-lookup latency to ~1.4 µs.
                </li>
              </ul>
              <p>
                On the control-plane side, modern Kubernetes also pairs this with <code>EndpointSlice</code> objects
                (sharding 100 endpoints per slice by default) so <code>kube-apiserver</code> avoids shipping 10 MB{' '}
                <code>Endpoints</code> blobs on every Pod churn.
              </p>
            </>
          ),
          terms: ['Cilium eBPF', 'iptables O(N) Chain'],
          references: [
            {
              label: 'Kubernetes Service Proxy Modes (iptables vs. IPVS) & EndpointSlices',
              authors: 'Kubernetes SIG Network',
              venue: 'kubernetes.io/docs/concepts/services-networking/service/',
            },
          ],
        },
        {
          id: 'csi-attach-stage-publish',
          title: 'CSI Volume Lifecycle: ControllerPublish -> NodeStage -> NodePublish',
          subtitle:
            'Tracing block storage from PVC creation through cloud disk attach, node staging, and Pod bind mounts',
          tag: 'Internals · CSI Storage',
          fragments: 0,
          takeaway:
            'CSI splits volume attachment into a cloud-level ControllerPublishVolume (VolumeAttachment) and two node-level kubelet RPCs: NodeStageVolume (format + global mount) and NodePublishVolume (Pod bind mount).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem', borderLeft: '3px solid var(--purple)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.35rem' }}>
                  On-Canvas Storage Acronym Primer
                </div>
                <div className="lab-grid-3" style={{ gap: '0.45rem 0.85rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <div>
                    <strong>CSI (Container Storage Interface):</strong> Standard gRPC plugin API separating cloud volume
                    attachment from node-level formatting and mounting.
                  </div>
                  <div>
                    <strong>PVC / PV (PersistentVolumeClaim / PersistentVolume):</strong> A <code>PVC</code> is a Pod’s
                    storage request (capacity + access mode like <code>ReadWriteOnce</code> [RWO]); a <code>PV</code> is
                    the bound backing disk resource.
                  </div>
                  <div>
                    <strong>VolumeAttachment:</strong> Cluster-scoped API record tracking which worker node currently
                    has a block volume attached.
                  </div>
                </div>
              </div>
              <SequenceDiagram
                title="CSI Dynamic Provisioning, Attach, Stage & Pod Bind-Mount Lifecycle"
                actors={[
                  { id: 'ctrl', label: 'CSI Provisioner / Attacher', sublabel: 'Control plane sidecars' },
                  { id: 'api', label: 'kube-apiserver', sublabel: 'PVC / PV / VolumeAttachment' },
                  { id: 'cloud', label: 'Cloud Storage API', sublabel: 'e.g., AWS EBS Control Plane' },
                  { id: 'klt', label: 'kubelet + CSI Node', sublabel: 'Target worker node' },
                ]}
                steps={[
                  {
                    from: 'ctrl',
                    to: 'cloud',
                    label: '1. CreateVolume (StorageClass)',
                    cost: 'Provision',
                    detail:
                      'external-provisioner watches unbound PVC (with WaitForFirstConsumer after Pod scheduling picks an Availability Zone), calls CSI CreateVolume, and binds a new PV object.',
                  },
                  {
                    from: 'ctrl',
                    to: 'api',
                    label: '2. attachdetach-controller -> VolumeAttachment',
                    detail:
                      'Once kube-scheduler assigns the Pod to Node-7, attachdetach-controller creates a VolumeAttachment linking PV -> Node-7.',
                  },
                  {
                    from: 'ctrl',
                    to: 'cloud',
                    label: '3. ControllerPublishVolume(volId, nodeId)',
                    cost: 'EBS Attach -> NVMe',
                    detail:
                      'external-attacher invokes CSI ControllerPublishVolume; cloud API attaches the block volume to Node-7 (appearing as /dev/nvme1n1).',
                  },
                  {
                    from: 'klt',
                    to: 'klt',
                    label: '4. NodeStageVolume -> mkfs + Global Mount',
                    cost: '1x per node',
                    detail:
                      'kubelet sees VolumeAttachment.Status.Attached=true and calls CSI NodeStageVolume to format (if empty) and mount the block device at a global node staging path.',
                  },
                  {
                    from: 'klt',
                    to: 'klt',
                    label: '5. NodePublishVolume -> Pod Bind Mount',
                    cost: 'Per Pod mount',
                    kind: 'return',
                    detail:
                      'kubelet calls CSI NodePublishVolume to bind-mount the staged filesystem into /var/lib/kubelet/pods/<uid>/volumes/kubernetes.io~csi/.../mount before starting the container.',
                  },
                  {
                    from: 'ctrl',
                    to: 'cloud',
                    label: 'Trap: Ungraceful Node Loss -> RWO Multi-Attach',
                    kind: 'fault',
                    detail:
                      'If Node-7 partitions or kernel-panics, VolumeAttachment stays bound until NodeLease expires + pod-eviction + CSI ControllerUnpublishVolume—blocking RWO Pod reschedule!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the 5-step CSI sequence diagram top to bottom to see why cloud block storage requires distinct
                control-plane and node-level RPC phases:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Provision):</strong> With <code>WaitForFirstConsumer</code>,{' '}
                  <code>external-provisioner</code> waits until <code>kube-scheduler</code> picks a node’s Availability
                  Zone (AZ) before calling <code>CreateVolume</code> and binding the <code>PVC</code> to a{' '}
                  <code>PV</code>.
                </li>
                <li>
                  <strong>Steps 2–3 (Attach):</strong> <code>attachdetach-controller</code> writes a{' '}
                  <code>VolumeAttachment</code> object, prompting <code>external-attacher</code> to call{' '}
                  <code>ControllerPublishVolume</code> against the cloud API so the disk appears as{' '}
                  <code>/dev/nvme1n1</code> on Node-7.
                </li>
                <li>
                  <strong>Steps 4–5 (Stage &amp; Publish):</strong> On Node-7, <code>kubelet</code> calls{' '}
                  <code>NodeStageVolume</code> <em>once per node</em> to run <code>mkfs</code> and mount the device at a
                  global staging directory, then calls <code>NodePublishVolume</code> <em>per Pod</em> to create a
                  lightweight Linux bind mount into the container’s filesystem.
                </li>
                <li>
                  <strong>Fault Trap:</strong> If Node-7 crashes ungracefully, the <code>VolumeAttachment</code> stays
                  pinned to Node-7 until fencing/eviction completes, stalling any rescheduled ReadWriteOnce (RWO) Pod.
                </li>
              </ol>
              <Callout kind="pitfall" title="fsGroup Recursive chown & Non-Graceful Node Shutdown">
                <ul>
                  <li>
                    <strong>Startup Stall:</strong> Setting <code>securityContext.fsGroup</code> forces{' '}
                    <code>kubelet</code> to recursively <code>chown</code>/<code>chmod</code> every file on the volume
                    before starting the container—stalling multi-million-file ML/DB volumes for 20+ minutes unless{' '}
                    <code>fsGroupChangePolicy: OnRootMismatch</code> is set.
                  </li>
                  <li>
                    <strong>RWO Multi-Attach Deadlock:</strong> A partitioned node cannot confirm{' '}
                    <code>NodeUnpublishVolume</code>, so <code>attachdetach-controller</code> refuses to detach the
                    ReadWriteOnce (RWO) disk until the node is gracefully drained, tainted with{' '}
                    <code>node.kubernetes.io/out-of-service</code>, or forcefully fenced.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Container Storage Interface (CSI)', 'VolumeAttachment'],
          references: [
            {
              label: 'Container Storage Interface (CSI) Specification',
              authors: 'Kubernetes / CNCF Storage SIG',
              venue: 'github.com/container-storage-interface/spec',
            },
          ],
        },
        {
          id: 'check-cni-csi-internals',
          title: 'Diagnostic Check: eBPF Socket Bypass & CSI Multi-Attach Stalls',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Cilium eBPF resolves ClusterIPs at connect() via O(1) hash maps, while a ReadWriteOnce CSI volume cannot safely re-attach until ControllerUnpublishVolume completes.',
          visual: (
            <CheckQuestion
              scenario="A StatefulSet Pod using an AWS EBS ReadWriteOnce (RWO) CSI volume sits in ContainerCreating for 10 minutes on Node-B after Node-A suffered a sudden power loss (kubelet stopped heartbeating)."
              prompt="Why does kubelet on Node-B fail with FailedAttachVolume (Multi-Attach error) instead of immediately running NodeStageVolume?"
              options={[
                {
                  id: 'a',
                  label: 'Cilium eBPF socket maps lock the EBS NVMe path on Node-A',
                  detail: 'CNI bpf_sock_ops programs own block device attach handles.',
                },
                {
                  id: 'b',
                  label: 'kube-scheduler skipped Filter checks on Node-B during scoring',
                  detail: 'percentageOfNodesToScore ignored CSI capacity limits.',
                },
                {
                  id: 'c',
                  label: 'NodePublishVolume cannot bind-mount until Node-B runs mkfs',
                  detail: 'kubelet waits for local filesystem formatting before attaching.',
                },
                {
                  id: 'd',
                  label: 'VolumeAttachment remains bound until ControllerUnpublishVolume',
                  detail: 'Without graceful detach or out-of-service taint, RWO stays fenced.',
                },
              ]}
              correctId="d"
              explanation="When Node-A loses power ungracefully, kubelet on Node-A never completes NodeUnpublishVolume/NodeUnstageVolume. To prevent dual-writer filesystem corruption on a ReadWriteOnce block disk, attachdetach-controller keeps the VolumeAttachment bound to Node-A and refuses ControllerPublishVolume on Node-B until Node-A recovers, is marked out-of-service, or its force-deleted Pod clears safely."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the CSI state machine during an ungraceful node power loss:
              </p>
              <ul>
                <li>
                  <strong>Why A is wrong:</strong> <code>Cilium eBPF</code> (<code>bpf_sock_ops</code>) handles Pod
                  network socket routing inside CNI; it has nothing to do with CSI block storage attachment locks.
                </li>
                <li>
                  <strong>Why B is wrong:</strong> <code>kube-scheduler</code> already placed the Pod onto Node-B; the
                  Pod is stuck later in the lifecycle inside <code>attachdetach-controller</code> before{' '}
                  <code>kubelet</code> on Node-B ever sees the disk.
                </li>
                <li>
                  <strong>Why C is wrong:</strong> <code>NodeStageVolume</code> (which runs <code>mkfs</code> and the
                  global mount) can only run <em>after</em> <code>ControllerPublishVolume</code> attaches the EBS block
                  device to Node-B, not before.
                </li>
                <li>
                  <strong>Why D is right:</strong> Because Node-A died silently without confirming{' '}
                  <code>NodeUnpublishVolume</code>, <code>attachdetach-controller</code> refuses to risk split-brain
                  corruption on a ReadWriteOnce (RWO) filesystem and keeps the <code>VolumeAttachment</code> pinned to
                  Node-A.
                </li>
              </ul>
              <p>
                Kubernetes introduced <strong>Non-Graceful Node Shutdown</strong> (applying the{' '}
                <code>node.kubernetes.io/out-of-service</code> taint) so operators or node-health controllers can safely
                fence an unreachable node and trigger <code>ControllerUnpublishVolume</code> immediately.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'k8s-control-plane-lab-and-sota',
      number: '7.2.3',
      title: 'Interactive Control-Plane Simulator, Production Cliffs & SOTA',
      depth: 'sota',
      summary:
        'Survey 2024–2026 Kubernetes control-plane State of the Art (SOTA), predict and observe etcd/Watch/eBPF dynamics in K8sControlPlaneLab, and synthesize end-to-end failure diagnostics.',
      prerequisites: ['Sections 7.1.1–7.2.2 (API Server, etcd, Scheduler, CNI, CSI)'],
      terms: [
        'ValidatingAdmissionPolicy (CEL)',
        'ConsistentListFromCache',
        'Gateway API',
        'IRSA (IAM Roles for Service Accounts)',
        'APF Priority Shedding',
      ],
      slides: [
        {
          id: 'k8s-sota-control-plane-frontiers',
          title: '2024–2026 Control-Plane SOTA: CEL, Cache Reads, Gateway API & IRSA',
          subtitle:
            'In-process CEL admission, consistent watch-cache reads, eBPF Gateway API routing, and IRSA or Pod Identity',
          tag: 'SOTA · Modern Control Planes',
          fragments: 4,
          takeaway:
            'Modern Kubernetes removes external webhook hops via in-process CEL, serves consistent LISTs from apiserver RAM, routes L4/L7 via Gateway API + eBPF, and scopes IAM per Pod via IRSA or EKS Pod Identity.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. In-Process CEL Admission</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <code>ValidatingAdmissionPolicy</code> compiles sandboxed Common Expression Language (CEL) rules
                    directly inside <code>kube-apiserver</code>—eliminating external webhook HTTPS round-trips, TLS
                    cert rotation outages, and <code>kube-system</code> self-deadlocks.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. Consistent Cache Reads &amp; KMS v2</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <code>ConsistentListFromCache</code> verifies the latest <code>etcd</code> revision via a tiny
                    progress-check and streams consistent snapshots from <code>kube-apiserver</code>’s B-tree cacher
                    instead of <code>etcd</code>, while Key Management Service (KMS) v2 caches local Data Encryption Keys
                    (DEKs) for fast Secret envelope encryption.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Cilium eBPF + Gateway API + CSI Fencing
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Layer 4 / Layer 7 (L4/L7) traffic converges on <strong>Gateway API</strong> backed by Cilium{' '}
                    <code>eBPF</code> dataplanes (with zero <code>iptables</code>), while CSI adds{' '}
                    <code>ReadWriteOncePod</code> strict single-Pod exclusivity and non-graceful node shutdown fencing.
                  </p>
                </div>
              </Fragment>
              <Fragment index={4} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    4. Workload Identity: IRSA &amp; EKS Pod Identity
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>IRSA (IAM Roles for Service Accounts)</strong> projects short-lived OpenID Connect (OIDC)
                    ServiceAccount tokens into Pods so AWS STS <code>AssumeRoleWithWebIdentity</code> issues per-Pod
                    IAM credentials—eliminating shared EC2 Instance Metadata Service (IMDS) node roles.{' '}
                    <strong>EKS Pod Identity</strong> streamlines this via a node-local agent endpoint (
                    <code>169.254.170.23</code>), removing per-cluster OIDC trust sprawl.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Review how these four modern production evolutions directly eliminate Chapter 7’s core control-plane,
                dataplane, and security boundaries:
              </p>
              <ul>
                <li>
                  <strong>1. Admission Cliff (CEL):</strong> Moving policy checks from out-of-process HTTPS webhooks to
                  in-process <code>ValidatingAdmissionPolicy</code> removes TLS certificate outages and{' '}
                  <code>kube-system</code> deadlock hazards.
                </li>
                <li>
                  <strong>2. etcd Read Cliff (ConsistentListFromCache + KMS v2):</strong> Verifying the latest revision
                  via a single lightweight check lets <code>kube-apiserver</code> serve strongly consistent{' '}
                  <code>LIST</code> snapshots from its B-tree RAM cacher while KMS v2 caches local DEKs.
                </li>
                <li>
                  <strong>3. Dataplane &amp; Storage Cliff (eBPF + Gateway API + CSI Fencing):</strong> Cilium eBPF +
                  Gateway API removes <code>iptables</code> bottlenecks, while <code>ReadWriteOncePod</code> and
                  non-graceful shutdown fencing prevent multi-attach corruption.
                </li>
                <li>
                  <strong>4. Workload Identity Boundary (IRSA &amp; EKS Pod Identity):</strong> Without{' '}
                  <strong>IRSA (IAM Roles for Service Accounts)</strong>, every Pod on a worker node inherits the EC2
                  node’s broad IAM role over IMDS. IRSA binds a Kubernetes <code>ServiceAccount</code> annotation to an
                  IAM role via OIDC JWT projection, and <strong>EKS Pod Identity</strong> replaces per-cluster OIDC
                  trust policies with a cluster-agnostic node agent for rapid credential rotation across fleets.
                </li>
              </ul>
            </>
          ),
          terms: [
            'ValidatingAdmissionPolicy (CEL)',
            'ConsistentListFromCache',
            'Gateway API',
            'IRSA (IAM Roles for Service Accounts)',
          ],
          references: [
            {
              label: 'Kubernetes ValidatingAdmissionPolicy (CEL) & Gateway API Docs',
              authors: 'Kubernetes Authors',
              venue: 'kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/',
            },
          ],
        },
        {
          id: 'k8s-control-plane-interactive-lab',
          title: 'Interactive Lab: etcd Quota, Watch Bookmarks & eBPF Dataplane',
          subtitle:
            'Predict → Observe → Explain across three production control-plane & dataplane failure modes',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Diagnose etcd’s 8 GiB bbolt freelist trap, 5,000-node 410 Gone LIST storms without Watch Bookmarks, and O(N) iptables vs. O(1) Cilium eBPF lookup scaling.',
          visual: <K8sControlPlaneLab />,
          notes: (
            <>
              <p>
                Work through all three interactive presets using the <strong>Predict → Observe → Explain</strong> loop
                before revealing each verdict:
              </p>
              <ol>
                <li>
                  <strong>1. etcd 8 GiB Quota Wall:</strong> Lock in your prediction first, then toggle between{' '}
                  <code>compact only</code> and <code>compact + defrag + alarm disarm</code> to observe why physical{' '}
                  <code>dbSize</code> stays pinned at 8.0 GiB (and <code>NOSPACE</code> remains armed) until{' '}
                  <code>defrag</code> rewrites the <code>bbolt</code> file.
                </li>
                <li>
                  <strong>2. Watch Bookmark &amp; 410 Storm:</strong> Compare 5,000 reconnecting kubelets with{' '}
                  <code>allowWatchBookmarks</code> disabled versus enabled, watching how unadvanced filtered watches
                  trigger <code>410 Gone</code> full-cluster <code>LIST</code> saturation on <code>kube-apiserver</code>.
                </li>
                <li>
                  <strong>3. Cilium eBPF vs. iptables:</strong> Step Services from 100 up to 10,000 and observe how{' '}
                  <code>iptables-restore</code> sync stalls and <code>O(N)</code> rule chains explode compared to{' '}
                  <code>O(1)</code> socket-level eBPF hash maps.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-k8s-control-plane-synthesis',
          title: 'Diagnostic Check: End-to-End Control-Plane Failure Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.3',
          fragments: 0,
          takeaway:
            'Combining Watch Bookmarks, API Priority and Fairness (APF), and in-process/non-self-blocking admission protects etcd and kube-apiserver against cascading reconnect storms.',
          visual: (
            <CheckQuestion
              scenario="During a cluster upgrade, kube-apiserver restarts cleanly. Immediately after, 3,000 idle-node kubelets fail with 410 Gone and issue full Pod LISTs while a MutatingWebhook (failurePolicy: Fail, covering all Namespaces) intercepts Pod updates."
              prompt="Which combination best explains the cascading outage—and resolves both the LIST thundering herd and recovery deadlock?"
              options={[
                {
                  id: 'a',
                  label: 'kube-scheduler activeQ stalled; raise percentageOfNodesToScore to 100%',
                  detail: 'Scoring every node synchronously prevents Pod status updates from timing out.',
                },
                {
                  id: 'b',
                  label: 'bbolt hit 2 GiB freelist; switch kube-proxy to IPVS mode on all nodes',
                  detail: 'Replacing iptables chains lowers kube-apiserver JSON LIST memory usage.',
                },
                {
                  id: 'c',
                  label: 'Missing Watch Bookmarks + webhook deadlock; exempt kube-system & use Bookmarks',
                  detail: 'Bookmarks prevent 410 relists while namespaceSelector protects control-plane Pods.',
                },
                {
                  id: 'd',
                  label: 'CSI NodeStageVolume timed out; disable resourceVersion checks on PUTs',
                  detail: 'Skipping optimistic concurrency lets controllers overwrite stale Pod specs safely.',
                },
              ]}
              correctId="c"
              explanation="Without Watch Bookmarks, idle-node kubelets hold stale resourceVersions older than etcd compaction, triggering 410 Gone and 3,000 simultaneous full LISTs that saturate kube-apiserver APF queues and CPU. Meanwhile, a failurePolicy: Fail webhook intercepting all namespaces (including kube-system) cannot be repaired if its own Pods need scheduling/updates. Enabling allowWatchBookmarks=true and excluding kube-system (or migrating to in-process CEL) eliminates both hazards."
            />
          ),
          notes: (
            <>
              <p>
                Decompose the cascading outage into its two coupled failure loops and verify why each option works or
                fails:
              </p>
              <ul>
                <li>
                  <strong>Why A is wrong:</strong> <code>kube-scheduler</code> does not process kubelet{' '}
                  <code>LIST</code> calls or Pod status updates, and raising <code>percentageOfNodesToScore</code> to
                  100% would worsen CPU latency rather than fixing <code>410 Gone</code> watch resets.
                </li>
                <li>
                  <strong>Why B is wrong:</strong> Switching <code>kube-proxy</code> to <code>IPVS</code> optimizes
                  Service VIP packet routing on worker nodes; it does not reduce <code>kube-apiserver</code> JSON{' '}
                  <code>LIST</code> memory pressure or resolve webhook deadlocks.
                </li>
                <li>
                  <strong>Why C is right:</strong> Idle-node kubelets without <code>allowWatchBookmarks=true</code>{' '}
                  expire past <code>etcd</code> compaction and flood <code>kube-apiserver</code> with 3,000 full{' '}
                  <code>LIST</code>s on restart, while a <code>failurePolicy: Fail</code> webhook covering all
                  namespaces self-deadlocks recovery of <code>kube-system</code> Pods. Exempting{' '}
                  <code>kube-system</code> (or moving to CEL) plus Watch Bookmarks resolves both failures.
                </li>
                <li>
                  <strong>Why D is wrong:</strong> Disabling <code>resourceVersion</code> OCC checks breaks concurrent
                  write safety (causing silent lost updates) and has no effect on watch <code>410 Gone</code> storms or
                  admission webhooks.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
