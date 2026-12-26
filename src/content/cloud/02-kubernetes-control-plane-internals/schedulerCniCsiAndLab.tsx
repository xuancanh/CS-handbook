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
        Compute/Mem/Taint
      </text>

      <line x1="390" y1="73" x2="404" y2="73" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#k8s-sched-arr)" />

      <rect x="408" y="50" width="88" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="452" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Score
      </text>
      <text x="452" y="85" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Spread/Binpack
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
      <text x="446" y="126" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        If Filter finds 0 nodes -&gt; PostFilter (Preemption / PDB check)
      </text>
      <text x="446" y="140" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Marks nominatedNodeName or pushes Pod to unschedulablePods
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
            <rect x="666" y={y} width="146" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text x="676" y={y + 14} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {st.title}
            </text>
            <text x="676" y={y + 26} fontSize="8.4" fill="var(--text-muted)">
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
      <rect x="330" y="180" width="218" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="439" y="195" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        On Bind/PreBind error -&gt; Unreserve &amp; backoffQ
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
  number: '6.2',
  title: 'Scheduling, Networking (CNI / eBPF), Storage (CSI) & Interactive Lab',
  summary:
    'Trace kube-scheduler filter/score queues, Container Network Interface (CNI) iptables vs. Cilium eBPF dataplanes, Container Storage Interface (CSI) attach/mount states, and explore live failure scenarios in K8sControlPlaneLab.',
  status: 'ready',
  sections: [
    {
      id: 'kube-scheduler-framework',
      number: '6.2.1',
      title: 'kube-scheduler: Dual-Queue Pipeline & Filter/Score Plugins',
      depth: 'mechanism',
      summary:
        'Explore how kube-scheduler orders Pods across activeQ, backoffQ, and unschedulablePods, runs serial Filter/Score/Reserve cycles against an optimistic cache, and binds asynchronously.',
      prerequisites: ['Topic 6.1 (Control Plane Core & Informers)'],
      terms: ['Scheduling Cycle', 'Binding Cycle', 'percentageOfNodesToScore', 'Pod Disruption Budget (PDB)'],
      slides: [
        {
          id: 'scheduler-queues-and-cycles',
          title: 'Scheduler Queues (activeQ, backoffQ, unschedulablePods) & Dual Cycles',
          subtitle:
            'Separating the serial in-memory Scheduling Cycle (Filter, PostFilter Pod Disruption Budget [PDB] preemption, Score, Reserve) from the async Binding Cycle',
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
                Notice the role of <strong>PostFilter preemption</strong>: when zero nodes pass <code>Filter</code>,
                <code>kube-scheduler</code> simulates evicting lower-priority Pods per node while respecting{' '}
                <strong>Pod Disruption Budgets (PDBs)</strong>, sets <code>status.nominatedNodeName</code>, and initiates
                graceful termination—without bypassing the queue for the pending Pod.
              </p>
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
            'Bounding Central Processing Unit (CPU) scheduling latency on 5,000-node clusters and rolling back Assume() reservations if Bind fails',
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
                  note: 'By default, kube-scheduler stops evaluating nodes once it finds 50% feasible nodes at N<=100, scaling linearly down to 5% (min 50 nodes) at N=5,000—rotating its starting cursor every cycle.',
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
                Rotating the node-inspection cursor across scheduling cycles ensures the same 5% of nodes do not absorb
                all scheduling attempts. On heterogeneous clusters with rare GPU nodes, remember that{' '}
                <code>Filter</code> still inspects nodes until <em>feasible</em> count reaches{' '}
                <code>percentageOfNodesToScore</code>—so if only 4 nodes have GPUs, <code>Filter</code> scans all nodes
                and scores all 4.
              </p>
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
      ],
    },
    {
      id: 'cni-ebpf-and-csi-lifecycle',
      number: '6.2.2',
      title: 'CNI Dataplanes (iptables vs. Cilium eBPF) & CSI Volume Lifecycle',
      depth: 'internals',
      summary:
        'Compare Container Network Interface (CNI) veth + iptables O(N) chains against Cilium extended Berkeley Packet Filter (eBPF) O(1) hash maps, and trace Container Storage Interface (CSI) attach/mount states.',
      prerequisites: [
        'Section 6.2.1 (kube-scheduler Framework)',
        'cloud-05-storage (Ch 3: EBS Block Storage & AZ Pinning)',
        'cloud-06-networking-mesh (Ch 4: L4/L7 Load Balancers & eBPF Mesh)',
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
            'Container Network Interface (CNI) virtual Ethernet (veth) pairs + Linux network namespace (netns) Virtual IP (VIP) Destination NAT (DNAT) vs. extended Berkeley Packet Filter (eBPF) XDP/TC & Network Interface Card (NIC) bypass',
          tag: 'Internals · CNI Dataplane',
          fragments: 2,
          takeaway:
            'kube-proxy iptables walks O(N) netfilter rules per packet and holds global locks on updates, whereas Cilium eBPF hooks socket connect() via bpf_sock_ops with O(1) BPF hash maps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CniIptablesVsEbpfSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Pod netns, veth &amp; iptables O(N)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every Pod runs inside an isolated Linux <code>netns</code> bridged to the host via a{' '}
                      <code>veth</code> pair. In <code>iptables</code> mode, packets traverse host{' '}
                      <code>netfilter</code> hooks walking sequential <code>KUBE-SERVICES</code> and{' '}
                      <code>KUBE-SVC-*</code> rules for Destination Network Address Translation (DNAT) to a Virtual IP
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
                      With <strong>Cilium eBPF</strong> <code>kube-proxy</code> replacement, kernel{' '}
                      <code>cgroup/sock_addr</code> and <code>bpf_sock_ops</code> programs intercept{' '}
                      <code>connect()</code> and <code>sendmsg()</code>, translating VIP → Pod IP once in an{' '}
                      <strong>O(1) BPF hash map</strong>, while Traffic Control (TC) / eXpress Data Path (XDP) hooks
                      route packets directly across interfaces.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why socket-level eBPF load balancing is fundamentally faster than packet-level NAT: for an entire
                long-lived TCP or gRPC stream, <code>connect()</code> runs the Service map lookup <strong>once</strong>,
                and subsequent packets flow directly to the backend Pod IP without per-packet NAT rewrites or{' '}
                <code>conntrack</code> lock contention.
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
            'Comparing IP Virtual Server (IPVS) hash tables against iptables-restore lock contention and eBPF Requests Per Second (RPS) scaling',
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
                In modern Kubernetes deployments, <code>EndpointSlice</code> objects shard endpoints (100 endpoints per
                slice by default) so the <em>control plane</em> avoids shipping 10 MB <code>Endpoints</code> blobs on
                every Pod churn. Pairing <code>EndpointSlice</code> with <code>Cilium eBPF</code> eliminates the{' '}
                <em>node dataplane</em> bottleneck as well.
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
            'Container Storage Interface (CSI) PersistentVolumeClaim (PVC) -> PersistentVolume (PV) -> Elastic Block Store (EBS) / Non-Volatile Memory Express (NVMe) attach & ReadWriteOnce (RWO) fencing',
          tag: 'Internals · CSI Storage',
          fragments: 0,
          takeaway:
            'CSI splits volume attachment into a cloud-level ControllerPublishVolume (VolumeAttachment) and two node-level kubelet RPCs: NodeStageVolume (format + global mount) and NodePublishVolume (Pod bind mount).',
          visual: (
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
          ),
          notes: (
            <>
              <p>
                Why does Kubernetes separate <code>NodeStageVolume</code> from <code>NodePublishVolume</code>? Because
                multiple Pods on the <em>same</em> node can mount the same <code>PVC</code>: formatting and mounting the
                underlying block device happens <strong>once</strong> in <code>NodeStageVolume</code>, and each Pod
                receives a lightweight Linux bind mount via <code>NodePublishVolume</code>.
              </p>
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
          tag: 'Retrieval Check · Section 6.2.2',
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
                Kubernetes added <strong>Non-Graceful Node Shutdown</strong> (<code>node.kubernetes.io/out-of-service</code>{' '}
                taint) specifically so operators or external node-health controllers can safely fence a dead node and
                trigger <code>ControllerUnpublishVolume</code> immediately.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'k8s-control-plane-lab-and-sota',
      number: '6.2.3',
      title: 'Interactive Control-Plane Simulator, Production Cliffs & SOTA',
      depth: 'sota',
      summary:
        'Survey 2024–2026 Kubernetes control-plane State of the Art (SOTA), predict and observe etcd/Watch/eBPF dynamics in K8sControlPlaneLab, and synthesize end-to-end failure diagnostics.',
      prerequisites: ['Sections 6.1.1–6.2.2 (API Server, etcd, Scheduler, CNI, CSI)'],
      terms: [
        'ValidatingAdmissionPolicy (CEL)',
        'ConsistentListFromCache',
        'Gateway API',
        'APF Priority Shedding',
      ],
      slides: [
        {
          id: 'k8s-sota-control-plane-frontiers',
          title: '2024–2026 Control-Plane SOTA: CEL Policies, Cache Reads & Gateway API',
          subtitle:
            'Moving Common Expression Language (CEL) admission in-process, serving consistent LISTs from Watch Cache, and replacing ingress/iptables with eBPF + Gateway API',
          tag: 'SOTA · Modern Control Planes',
          fragments: 3,
          takeaway:
            'Modern Kubernetes removes external webhook hops via in-process CEL ValidatingAdmissionPolicy, serves consistent LISTs from kube-apiserver RAM, and unifies L4/L7 routing under Gateway API + eBPF.',
          visual: (
            <div className="lab-grid-3">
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
            </div>
          ),
          notes: (
            <>
              <p>
                Together, these production evolutions attack the exact three scaling cliffs covered in Chapter 6:
              </p>
              <ul>
                <li>
                  <strong>Admission Cliff:</strong> Out-of-process webhook tail latency → in-process CEL evaluation.
                </li>
                <li>
                  <strong>etcd Memory/Read Cliff:</strong> Large paginated LISTs hitting <code>bbolt</code> →{' '}
                  <code>ConsistentListFromCache</code> + Watch Bookmarks.
                </li>
                <li>
                  <strong>Node Dataplane Cliff:</strong> <code>O(N)</code> <code>iptables</code> reloads →{' '}
                  <code>O(1)</code> <code>eBPF</code> maps + <code>Gateway API</code>.
                </li>
              </ul>
            </>
          ),
          terms: ['ValidatingAdmissionPolicy (CEL)', 'ConsistentListFromCache', 'Gateway API'],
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
                Use this Predict → Observe → Explain lab to test your mental model on three classic Kubernetes staff-level
                incident patterns:
              </p>
              <ol>
                <li>
                  <strong>etcd 8 GiB Quota Wall:</strong> Observe why <code>etcdctl compact</code> alone leaves the{' '}
                  <code>bbolt</code> file at 8.0 GiB until <code>defrag</code> + <code>alarm disarm</code> complete.
                </li>
                <li>
                  <strong>Watch Bookmark &amp; 410 Storm:</strong> Toggle Watch Bookmarks to see how idle filtered
                  kubelet streams avoid <code>410 Gone</code> full-cluster <code>LIST</code> thundering herds.
                </li>
                <li>
                  <strong>Cilium eBPF vs. iptables:</strong> Scale Services from 100 to 10,000 and compare{' '}
                  <code>O(N)</code> netfilter traversal against <code>O(1)</code> socket-level eBPF hash maps.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-k8s-control-plane-synthesis',
          title: 'Diagnostic Check: End-to-End Control-Plane Failure Synthesis',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.3',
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
                Notice how every component in Chapter 6 interacts as one coupled control system: <code>etcd</code>{' '}
                compaction windows affect <code>kube-apiserver</code> watch resumption, webhook latency consumes{' '}
                <code>APF</code> concurrency seats, and <code>kube-scheduler</code>/<code>CNI</code>/<code>CSI</code>{' '}
                all depend on healthy watch streams to converge cluster state.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
