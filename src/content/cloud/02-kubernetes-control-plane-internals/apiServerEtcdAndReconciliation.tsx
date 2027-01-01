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

function EdgeVsLevelTriggeredSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of fragile edge-triggered event handlers dropping state changes versus Kubernetes level-triggered Spec vs Status reconciliation loops"
    >
      <defs>
        <marker id="k8s-reconcile-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="k8s-reconcile-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: Edge-Triggered */}
      <rect x="14" y="12" width="388" height="224" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="32" y="36" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. Edge-Triggered (React Only to Transitions)
      </text>
      <text x="32" y="54" fontSize="10" fill="var(--text-muted)">
        Drops or crashes during an event cause permanent cluster drift
      </text>

      <rect x="30" y="74" width="114" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="87" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Event: PodDied
      </text>
      <text x="87" y="114" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        transient blip
      </text>

      <line x1="144" y1="100" x2="216" y2="100" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#k8s-reconcile-warn)" />
      <rect x="148" y="69" width="64" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="180" y="83" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        DROPPED
      </text>

      <rect x="222" y="74" width="164" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="304" y="96" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2 / 3 Replicas
      </text>
      <text x="304" y="114" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        No retry without full state
      </text>

      <rect x="30" y="148" width="356" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="208" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Why Edge Triggers Fail at Fleet Scale
      </text>
      <text x="208" y="191" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Network partitions, Out-of-Memory (OOM) restarts, or lost
      </text>
      <text x="208" y="206" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        webhooks silently leave Spec and cluster state diverged.
      </text>

      {/* Right Panel: Level-Triggered */}
      <rect x="422" y="12" width="404" height="224" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="440" y="36" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Level-Triggered (Observe Current State vs. Spec)
      </text>
      <text x="440" y="54" fontSize="10" fill="var(--text-muted)">
        Reconciler inspects full world state on every wakeup or resync
      </text>

      <rect x="438" y="72" width="114" height="50" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="495" y="94" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Spec (3)
      </text>
      <text x="495" y="110" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Desired intent
      </text>

      <rect x="572" y="72" width="114" height="50" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="629" y="94" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Status (2)
      </text>
      <text x="629" y="110" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Observed reality
      </text>

      <line x1="686" y1="97" x2="722" y2="97" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#k8s-reconcile-ok)" />

      <rect x="728" y="72" width="84" height="50" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="770" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Act
      </text>
      <text x="770" y="110" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        +1 Pod
      </text>

      <rect x="438" y="148" width="374" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="625" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Self-Healing &amp; Idempotent Convergence
      </text>
      <text x="625" y="191" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Even if 100 events coalesce or the controller restarts,
      </text>
      <text x="625" y="206" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Reconcile(key) reads live Status != Spec and converges to 3 / 3.
      </text>
    </svg>
  );
}

function AdmissionPipelineSvg() {
  const stages = [
    { x: 16, w: 132, title: '1. AuthN + AuthZ', sub: 'mTLS / RBAC', tone: 'accent' as const },
    { x: 174, w: 144, title: '2. Mutating', sub: 'Sequential Webhooks', tone: 'purple' as const },
    { x: 344, w: 128, title: '3. Schema', sub: 'OpenAPI / CRD', tone: 'teal' as const },
    { x: 498, w: 150, title: '4. Validating', sub: 'Parallel Webhooks', tone: 'warn' as const },
    { x: 674, w: 150, title: '5. etcd Commit', sub: 'Protobuf + Raft', tone: 'ok' as const },
  ];

  const toneMap = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 840 170"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="kube-apiserver request pipeline from Authentication and RBAC Authorization through sequential Mutating Admission, Schema Validation, parallel Validating Admission, to etcd Raft commit"
    >
      <defs>
        <marker id="k8s-adm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="154" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        kube-apiserver Mutating &amp; Validating Admission Pipeline (All Pre-Persistence Stages Run Before etcd Write)
      </text>

      {stages.map((st, idx) => {
        const colors = toneMap[st.tone];
        const next = stages[idx + 1];
        return (
          <g key={st.title}>
            <rect x={st.x} y="48" width={st.w} height="74" rx="8" fill={colors.fill} stroke={colors.stroke} strokeWidth="1.6" />
            <text x={st.x + st.w / 2} y="78" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {st.title}
            </text>
            <text x={st.x + st.w / 2} y="99" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
              {st.sub}
            </text>
            {next && (
              <line
                x1={st.x + st.w}
                y1="85"
                x2={next.x - 4}
                y2="85"
                stroke="var(--accent)"
                strokeWidth="2"
                markerEnd="url(#k8s-adm-arr)"
              />
            )}
          </g>
        );
      })}

      <text x="420" y="146" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Latency cliff: External webhook HTTPS round-trips sit synchronously inside the apiserver write budget (10s default timeout)
      </text>
    </svg>
  );
}

function EtcdBoltDbMvccSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="etcd MVCC keyspace mapping keys to CreateRevision and ModRevision stored in BoltDB Copy-on-Write B+tree pages up to the 8 GiB space quota"
    >
      <defs>
        <marker id="k8s-etcd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: MVCC Logical Keyspace */}
      <rect x="14" y="12" width="386" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="35" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. MVCC Logical Revision History (Append-Only Keys)
      </text>
      <text x="30" y="52" fontSize="9.6" fill="var(--text-muted)">
        Every Pod/Lease update creates a new (mainRev, subRev) entry
      </text>

      {[
        { rev: 'rev 401', key: '/registry/leases/kube-node-lease/n1', state: 'historical', tone: 'var(--text-muted)', bg: 'var(--bg-subtle)' },
        { rev: 'rev 402', key: '/registry/leases/kube-node-lease/n1', state: 'historical', tone: 'var(--text-muted)', bg: 'var(--bg-subtle)' },
        { rev: 'rev 403', key: '/registry/leases/kube-node-lease/n1', state: 'LIVE HEAD', tone: 'var(--ok)', bg: 'var(--ok-soft)' },
      ].map((row, idx) => {
        const y = 68 + idx * 44;
        return (
          <g key={row.rev}>
            <rect x="26" y={y} width="362" height="36" rx="6" fill={row.bg} stroke="var(--border-strong)" />
            <text x="39" y={y + 22} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={row.tone}>
              {row.rev}
            </text>
            <text x="98" y={y + 22} fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
              {row.key}
            </text>
            <text x="375" y={y + 22} textAnchor="end" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={row.tone}>
              {row.state}
            </text>
          </g>
        );
      })}

      {/* Connector */}
      <line x1="400" y1="116" x2="444" y2="116" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#k8s-etcd-arr)" />

      {/* Right: bbolt CoW B+tree & 8 GiB Quota */}
      <rect x="450" y="12" width="376" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="466" y="35" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        B. BoltDB (bbolt) CoW B+tree Pages &amp; 8 GiB Ceiling
      </text>
      <text x="466" y="52" fontSize="9.4" fill="var(--text-muted)">
        Writes CoW-copy B+tree pages; old pages await compact + defrag
      </text>

      <rect x="466" y="68" width="164" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="548" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Live B+tree Pages
      </text>
      <text x="548" y="108" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Current cluster objects
      </text>
      <text x="548" y="124" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (~1.2–2.0 GiB typical)
      </text>

      <rect x="644" y="68" width="166" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="727" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Stale MVCC / Freelist
      </text>
      <text x="727" y="108" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Grows until compact + defrag
      </text>
      <text x="727" y="124" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        2 GiB default · 8 GiB max
      </text>

      <rect x="462" y="154" width="352" height="50" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="638" y="175" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        dbSize &gt;= --quota-backend-bytes -&gt; NOSPACE Alarm!
      </text>
      <text x="638" y="193" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Cluster goes read-only until compact + defrag + alarm disarm
      </text>
    </svg>
  );
}

export const controlPlaneCoreTopic: Topic = {
  id: 'control-plane-core',
  number: '7.1',
  title: 'Control Plane Core: Reconciliation, API Server & etcd MVCC',
  summary:
    'Understand how Kubernetes converges cluster state using level-triggered controllers, SharedInformer caches, kube-apiserver optimistic concurrency and admission webhooks, and etcd Raft + BoltDB MVCC storage.',
  status: 'ready',
  sections: [
    {
      id: 'declarative-reconciliation-model',
      number: '7.1.1',
      title: 'Declarative State, Spec vs. Status & Level-Triggered Loops',
      depth: 'concept',
      summary:
        'Why Kubernetes controllers decouple Desired Specification (Spec) from Observed Status (Status) and converge via level-triggered SharedInformer reconciliation loops.',
      prerequisites: [
        'cloud-04-foundations (Ch 1: Control vs. Data Plane Isolation)',
        'cloud-01-nitro-vpc (Ch 2: VPC SDN & ENI Routing)',
      ],
      terms: ['Level-Triggered Reconciliation', 'Spec vs. Status', 'SharedInformer', 'DeltaFIFO'],
      slides: [
        {
          id: 'spec-vs-status-reconciliation',
          title: 'Declarative Reconciliation: Spec vs. Status & Level-Triggered Loops',
          subtitle:
            'Kubernetes (K8s) API objects separate Desired Specification (Spec) from Observed Status (Status) for self-healing loops',
          tag: 'Concept · Control Loops',
          fragments: 2,
          takeaway:
            'Level-triggered controllers continuously compare current observed Status against desired Spec—making missed events, restarts, and network blips self-healing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.7rem 0.9rem', borderLeft: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.4rem' }}>
                  Zero-Jargon Chapter 7 Vocabulary Primer
                </div>
                <div className="lab-grid-2" style={{ gap: '0.45rem 0.9rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <div>
                    <strong>K8s (Kubernetes):</strong> Container orchestration platform whose control plane continuously drives cluster reality toward declared YAML/JSON intent.
                  </div>
                  <div>
                    <strong>Control Loop:</strong> Non-terminating feedback loop (like a thermostat) that observes live state, compares it to desired state, and acts to close the gap.
                  </div>
                  <div>
                    <strong>Spec vs. Status:</strong> <code>spec</code> records desired user/controller intent; <code>status</code> records observed cluster reality reported by agents.
                  </div>
                  <div>
                    <strong>SharedInformer:</strong> Client-side caching library that keeps an in-memory replica of API objects via one shared <code>LIST</code>+<code>WATCH</code> stream.
                  </div>
                  <div>
                    <strong>etcd:</strong> Distributed Raft-consensus key-value store backing every Kubernetes object, watch stream, and cluster lease.
                  </div>
                  <div>
                    <strong>OCC (Optimistic Concurrency Control):</strong> Lock-free write safety using <code>resourceVersion</code> compare-and-swap (rejecting stale writes with HTTP <code>409 Conflict</code>).
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <strong>MVCC (Multi-Version Concurrency Control):</strong> Append-only revision history in <code>etcd</code> where each mutation stamps a new monotonic revision, letting Watchers stream exact deltas without blocking writers.
                  </div>
                </div>
              </div>
              <EdgeVsLevelTriggeredSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Ownership Split: Spec vs. Status</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Users and higher-level controllers write <code>spec</code> (desired replicas, container image,
                      ports). Agents and lower-level controllers write the <code>/status</code> subresource (ready
                      replicas, Pod IP, conditions) without overwriting user intent.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Idempotency &amp; Coalesced Wakeups
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A controller receives only a namespaced key (<code>default/web</code>), never the old event
                      payload. Multiple rapid updates collapse into one key in the workqueue, and every{' '}
                      <code>Reconcile(key)</code> must be safe to re-run repeatedly.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels in the diagram above from left to right. In <strong>Panel A (Edge-Triggered)</strong>,
                a system reacts solely to transient transition notifications such as <code>Event: PodDied</code>. If a
                network blip, Out-of-Memory (OOM) crash, or dropped webhook causes that single event to vanish, the
                system remains stuck at <code>2 / 3 Replicas</code> forever because nothing re-checks reality.
              </p>
              <p>
                In <strong>Panel B (Level-Triggered)</strong>, Kubernetes models controllers like a thermostat: every
                wakeup reads the full current level from its local cache—step <strong>1. Spec (3)</strong> versus step{' '}
                <strong>2. Status (2)</strong>—and executes step <strong>3. Act (+1 Pod)</strong>. Even if 100 events
                coalesce or the controller restarts mid-crash, the next <code>Reconcile(key)</code> immediately sees{' '}
                <code>2 != 3</code> and converges cleanly.
              </p>
              <Callout kind="invariant" title="Subresource Isolation (/status & /scale)">
                In Kubernetes, updating <code>status</code> hits a distinct <code>/status</code> REST subresource with
                separate Role-Based Access Control (RBAC) permissions and does <em>not</em> bump{' '}
                <code>metadata.generation</code>, preventing infinite feedback loops between user edits and status
                reporters.
              </Callout>
            </>
          ),
          terms: ['Level-Triggered Reconciliation', 'Spec vs. Status'],
          references: [
            {
              label: 'Kubernetes Controllers Architecture',
              authors: 'Kubernetes Authors',
              venue: 'kubernetes.io/docs/concepts/architecture/controller/',
            },
          ],
        },
        {
          id: 'informer-reflector-workqueue',
          title: 'SharedInformer Pipeline: Reflector, DeltaFIFO & Rate-Limited Workqueues',
          subtitle:
            'Maintaining an in-memory FIFO delta cache over HTTP/2 LIST and WATCH without overloading kube-apiserver',
          tag: 'Concept · Informer Cache',
          fragments: 0,
          takeaway:
            'SharedInformers share one LIST+WATCH HTTP stream per resource type across all controllers in a binary, feeding a local Indexer store and deduplicating workqueue.',
          visual: (
            <SequenceDiagram
              title="client-go SharedInformer & Controller Reconciliation Dataflow"
              actors={[
                { id: 'api', label: 'kube-apiserver', sublabel: 'HTTP/2 LIST + WATCH' },
                { id: 'ref', label: 'Reflector', sublabel: 'Tracks resourceVersion (RV)' },
                { id: 'fifo', label: 'DeltaFIFO', sublabel: 'Per-object delta queue' },
                { id: 'idx', label: 'Indexer Store', sublabel: 'Thread-safe RAM cache' },
                { id: 'wq', label: 'Workqueue + Worker', sublabel: 'Deduplicated keys' },
              ]}
              steps={[
                {
                  from: 'ref',
                  to: 'api',
                  label: 'GET /api/v1/pods (Initial LIST)',
                  cost: 'RV = 50210',
                  detail:
                    'On startup, the Reflector executes a paginated LIST to hydrate all existing objects and captures the cluster-wide metadata.resourceVersion (RV) snapshot.',
                },
                {
                  from: 'api',
                  to: 'ref',
                  label: 'WATCH ?watch=1&resourceVersion=50210',
                  cost: 'Chunked stream',
                  kind: 'return',
                  detail:
                    'Reflector opens a long-lived HTTP/2 WATCH stream starting at RV 50210 so zero updates are missed between the LIST snapshot and the WATCH stream.',
                },
                {
                  from: 'ref',
                  to: 'fifo',
                  label: 'Push Added / Updated / Deleted Deltas',
                  detail:
                    'Incoming watch events are appended into DeltaFIFO keyed by namespace/name, preserving exact per-object state transitions.',
                },
                {
                  from: 'fifo',
                  to: 'idx',
                  label: 'Pop() -> Update Local Indexer Cache',
                  detail:
                    'The Informer pops deltas in order, atomically updates the in-memory Indexer hash/B-tree store, and notifies registered ResourceEventHandlers.',
                },
                {
                  from: 'idx',
                  to: 'wq',
                  label: 'Enqueue("default/web") -> Reconcile()',
                  cost: 'Exponential backoff',
                  detail:
                    'Handlers enqueue only the object key into a rate-limiting Workqueue. Multiple mutations to the same key coalesce into one entry; worker goroutines read fresh state from the Indexer (never hitting apiserver for reads!).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Follow the 5-step sequence diagram from top to bottom. First, the <strong>Reflector</strong> executes an
                initial <code>LIST</code> (<code>GET /api/v1/pods</code>) and receives the snapshot’s{' '}
                <code>metadata.resourceVersion</code> (here <code>RV = 50210</code>). Second, it immediately opens an
                HTTP/2 <code>WATCH</code> pinned at <code>resourceVersion=50210</code> so any mutation occurring during
                the <code>LIST</code> is replayed seamlessly without gaps.
              </p>
              <p>
                Third and fourth, incoming <code>Added</code>, <code>Updated</code>, and <code>Deleted</code> events flow
                into <strong>DeltaFIFO</strong> (a First-In, First-Out queue grouped by object key) and are popped into
                the thread-safe <strong>Indexer</strong> RAM cache. Fifth, event handlers push only the string key (
                <code>"default/web"</code>) into a rate-limiting <strong>Workqueue</strong>—coalescing bursts so worker
                goroutines read fresh snapshots from RAM via <code>lister.Pods(ns).Get(name)</code> in ~100 nanoseconds
                instead of hammering <code>kube-apiserver</code>.
              </p>
              <ul>
                <li>
                  <strong>SharedInformerFactory:</strong> Inside <code>kube-controller-manager</code>, dozens of
                  controllers share <strong>one</strong> Reflector per Group-Version-Kind.
                </li>
                <li>
                  <strong>Resync Period Safety:</strong> Periodic local resyncs re-enqueue cached keys without network
                  traffic so transient downstream errors still heal.
                </li>
              </ul>
              <Callout kind="pitfall" title="Never Mutate Objects Returned by an Informer Lister">
                Objects read from the local <code>Indexer</code> share pointers across all handlers in the process.
                Always call <code>obj.DeepCopy()</code> before modifying fields locally—mutating the shared cache
                corrupts every controller’s view of cluster state!
              </Callout>
            </>
          ),
          terms: ['SharedInformer', 'DeltaFIFO'],
          references: [
            {
              label: 'Kubernetes client-go Controllers & Informer Architecture',
              authors: 'Kubernetes SIG API Machinery',
              venue: 'github.com/kubernetes/client-go',
            },
          ],
        },
        {
          id: 'check-level-triggered-reconcile',
          title: 'Diagnostic Check: Level-Triggered Reconciliation & Edge Loss',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'Level-triggered Reconcile(key) inspects the full Indexer snapshot rather than raw delta payloads, so coalesced or dropped notifications never cause permanent drift.',
          visual: (
            <CheckQuestion
              scenario="A ReplicaSet controller reconciles a Deployment scaled to 5 replicas. While the controller pod restarts for 12 seconds, 2 Pods crash and 3 rapid Spec edits happen (5 -> 8 -> 6 replicas)."
              prompt="When the restarted controller reconnects its SharedInformer and processes its workqueue, how does it recover the exact replica count?"
              options={[
                {
                  id: 'a',
                  label: 'Replays every missed Pod crash event from etcd log',
                  detail: 'Controllers reconstruct state by re-executing every missed edge event.',
                },
                {
                  id: 'b',
                  label: 'Hydrates Indexer via LIST+WATCH and diffs Status vs Spec',
                  detail: 'Level-triggered Reconcile compares 3 live Pods against Spec=6.',
                },
                {
                  id: 'c',
                  label: 'Pauses writes until all nodes resubmit status heartbeats',
                  detail: 'apiserver blocks Spec updates whenever controller watches reset.',
                },
                {
                  id: 'd',
                  label: 'Rolls Spec back to the last checkpointed replica count',
                  detail: 'DeltaFIFO discards unacknowledged Spec mutations on restart.',
                },
              ]}
              correctId="b"
              explanation="On restart, the SharedInformer Reflector runs LIST+WATCH to hydrate the latest object snapshots in the Indexer (seeing Spec=6 and 3 surviving Pods), then enqueues the ReplicaSet key. Reconcile() evaluates current Status (3) against desired Spec (6) and creates 3 new Pods without needing to replay intermediate 5 -> 8 -> 6 transitions."
            />
          ),
          notes: (
            <>
              <p>
                Trace the cluster state during the 12-second controller outage: 5 Pods started running, 2 crashed
                (leaving 3 live Pods), and the desired replica count moved <code>5 -&gt; 8 -&gt; 6</code> in{' '}
                <code>etcd</code>. Because the controller holds no durable local log of past events, its restarted{' '}
                <code>SharedInformer</code> simply executes a fresh <code>LIST+WATCH</code> against{' '}
                <code>kube-apiserver</code>.
              </p>
              <ul>
                <li>
                  <strong>Why A is wrong:</strong> Controllers are <em>level-triggered</em>, not event-sourced edge
                  replayers. Replaying <code>5 -&gt; 8 -&gt; 6</code> would wastefully create 5 Pods only to immediately
                  delete 2 of them.
                </li>
                <li>
                  <strong>Why B is right:</strong> Hydrating the <code>Indexer</code> reveals the latest authoritative
                  level—<code>spec.replicas = 6</code> and 3 surviving Pods—so a single <code>Reconcile(key)</code>{' '}
                  creates exactly <code>6 - 3 = 3</code> replacement Pods.
                </li>
                <li>
                  <strong>Why C is wrong:</strong> <code>kube-apiserver</code> is decoupled from controller restarts and
                  never blocks client <code>Spec</code> writes while an Informer reconnects.
                </li>
                <li>
                  <strong>Why D is wrong:</strong> <code>DeltaFIFO</code> is an ephemeral in-memory queue inside the
                  controller process; authoritative <code>Spec</code> lives durably in <code>etcd</code> and is never
                  rolled back by a controller restart.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'apiserver-occ-webhooks-and-watch-cache',
      number: '7.1.2',
      title: 'kube-apiserver: Optimistic Concurrency, Admission & Watch Bookmarks',
      depth: 'mechanism',
      summary:
        'Dissect kube-apiserver optimistic concurrency control (resourceVersion / 409 Conflict), Mutating & Validating Admission webhook latency cliffs, Protobuf encoding, and Watch Bookmarks.',
      prerequisites: ['Section 7.1.1 (Declarative State & SharedInformers)'],
      terms: [
        'Optimistic Concurrency Control (OCC)',
        'resourceVersion',
        'Admission Webhook',
        'Watch Bookmark',
        'API Priority and Fairness (APF)',
      ],
      slides: [
        {
          id: 'optimistic-concurrency-resource-version',
          title: 'Optimistic Concurrency Control (OCC) via resourceVersion',
          subtitle:
            'Preventing lost updates across concurrent controllers via Compare-And-Swap (CAS) on etcd MVCC revisions',
          tag: 'Mechanism · API Consistency',
          fragments: 0,
          takeaway:
            'Every Kubernetes object carries metadata.resourceVersion backed by etcd ModRevision; kube-apiserver turns PUT/PATCH into an atomic etcd transaction that rejects stale writers with HTTP 409 Conflict.',
          visual: (
            <StateTrace
              title="Concurrent Update Race on Deployment/web (OCC via resourceVersion)"
              columns={['System Field', 'Current State', 'Transition']}
              steps={[
                {
                  label: '1. Both Read RV=8410',
                  summary:
                    'HPA and Deployment Controller both read Deployment/web at metadata.resourceVersion = "8410" (3 replicas, image v1).',
                  state: {
                    'spec.replicas': '3',
                    'spec.image': 'app:v1',
                    'metadata.resourceVersion': '"8410"',
                    'etcd.ModRevision': '8410',
                    'Last HTTP Status': '200 OK (GET)',
                  },
                },
                {
                  label: '2. HPA Commits Scale=6',
                  summary:
                    'HPA sends PUT with resourceVersion="8410" and replicas=6. etcd executes atomic txn: IF ModRevision == 8410 THEN Put(replicas=6) -> commits at revision 8415.',
                  status: 'ok',
                  state: {
                    'spec.replicas': '6',
                    'spec.image': 'app:v1',
                    'metadata.resourceVersion': '"8415"',
                    'etcd.ModRevision': '8415',
                    'Last HTTP Status': '200 OK (HPA PUT)',
                  },
                },
                {
                  label: '3. Stale Controller PUT',
                  summary:
                    'Deployment Controller (still holding RV="8410") sends a full PUT updating image=app:v2 and stale replicas=3. etcd sees ModRevision 8415 != 8410 and aborts!',
                  status: 'fault',
                  state: {
                    'spec.replicas': '6 (preserved!)',
                    'spec.image': 'app:v1 (unmodified)',
                    'metadata.resourceVersion': '"8415"',
                    'etcd.ModRevision': '8415',
                    'Last HTTP Status': '409 Conflict (OCC Abort)',
                  },
                },
                {
                  label: '4. RetryOnConflict Succeeds',
                  summary:
                    'Controller re-fetches fresh RV="8415" (keeping replicas=6), applies image=app:v2, and commits cleanly at RV="8421"—zero lost HPA scaling!',
                  status: 'ok',
                  state: {
                    'spec.replicas': '6',
                    'spec.image': 'app:v2',
                    'metadata.resourceVersion': '"8421"',
                    'etcd.ModRevision': '8421',
                    'Last HTTP Status': '200 OK (Retry Commit)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the 4-stage <code>StateTrace</code> above to see how Kubernetes maintains consistency with{' '}
                <strong>zero distributed locks</strong>:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Concurrent Read):</strong> Both the Horizontal Pod Autoscaler (HPA) and Deployment
                  controller read <code>Deployment/web</code> at <code>resourceVersion = "8410"</code> (which maps
                  directly to <code>etcd.ModRevision = 8410</code>).
                </li>
                <li>
                  <strong>Step 2 (HPA Wins CAS):</strong> The HPA submits a <code>PUT</code> carrying{' '}
                  <code>resourceVersion="8410"</code>. <code>kube-apiserver</code> compiles this into an atomic{' '}
                  <code>etcd</code> transaction: <code>If(ModRevision == 8410).Then(Put(replicas=6))</code>. The write
                  commits and bumps the revision to <code>8415</code>.
                </li>
                <li>
                  <strong>Step 3 (409 Conflict Guard):</strong> Moments later, the Deployment controller sends its{' '}
                  <code>PUT</code> updating the container image while still carrying stale <code>RV="8410"</code> and{' '}
                  <code>replicas=3</code>. Because <code>8415 != 8410</code>, <code>etcd</code> aborts the transaction and{' '}
                  <code>kube-apiserver</code> returns <code>HTTP 409 Conflict</code>—protecting <code>replicas=6</code>{' '}
                  from being silently clobbered.
                </li>
                <li>
                  <strong>Step 4 (RetryOnConflict):</strong> Using <code>client-go</code>’s{' '}
                  <code>RetryOnConflict</code> helper, the controller re-reads fresh <code>RV="8415"</code>, applies{' '}
                  <code>app:v2</code> on top of <code>replicas=6</code>, and commits cleanly at <code>RV="8421"</code>.
                </li>
              </ol>
              <Callout kind="production" title="Server-Side Apply (SSA) & Field Managers">
                When two controllers legitimately own different fields of the same object (for example, HPA owns{' '}
                <code>spec.replicas</code> while Argo CD owns <code>spec.template</code>),{' '}
                <strong>Server-Side Apply</strong> tracks per-field ownership via <code>managedFields</code> so partial
                patches merge cleanly instead of throwing <code>409 Conflict</code> loops.
              </Callout>
            </>
          ),
          terms: ['Optimistic Concurrency Control (OCC)', 'resourceVersion'],
          references: [
            {
              label: 'Kubernetes API Concepts: Resource Versions & Optimistic Concurrency',
              authors: 'Kubernetes Authors',
              venue: 'kubernetes.io/docs/reference/using-api/api-concepts/',
            },
          ],
        },
        {
          id: 'admission-pipeline-and-webhook-cliffs',
          title: 'Admission Control Pipeline: Mutating, Validating & Webhook Deadlocks',
          subtitle:
            'Authentication, RBAC authorization, schema validation, and mutating or validating webhook failure traps',
          tag: 'Mechanism · Admission Control',
          fragments: 2,
          takeaway:
            'Mutating webhooks run sequentially before schema validation (and may re-invoke), whereas Validating webhooks run in parallel—misconfigured failurePolicy: Fail can brick cluster recovery.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AdmissionPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Two-Phase Ordering &amp; Re-invocation</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Mutating</strong> webhooks execute <em>serially</em> (order matters: sidecar injection
                      alters Pod containers) and trigger <code>reinvocationPolicy: IfNeeded</code> if a later plugin
                      mutates the object. <strong>Validating</strong> webhooks run <em>concurrently</em> after all
                      mutations finish.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Self-Deadlock &amp; failurePolicy Cliffs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If a webhook Pod crashes while configured with <code>failurePolicy: Fail</code> and intercepts{' '}
                      <code>kube-system</code> Pods or <code>Lease</code> heartbeats, Kubernetes blocks creating the
                      very replacement webhook Pod needed to recover—hard-locking the cluster!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the 5-stage pipeline left-to-right. Before any write reaches <code>etcd</code> (Stage 5),{' '}
                <code>kube-apiserver</code> verifies identity and permissions in Stage 1 (mTLS Authentication + RBAC
                Authorization), runs <strong>Mutating</strong> plugins sequentially in Stage 2 (e.g., injecting service-mesh
                sidecars or setting default storage classes), checks OpenAPI/CRD types in Stage 3, and runs{' '}
                <strong>Validating</strong> plugins concurrently in Stage 4.
              </p>
              <p>
                Notice the synchronous latency cliff annotated at the bottom of the diagram: every external webhook
                triggers an HTTPS round-trip inside the <code>kube-apiserver</code> write handler budget. During Pod
                autoscaling storms, slow or unresponsive webhook endpoints stall apiserver goroutines and exhaust{' '}
                <strong>API Priority and Fairness (APF)</strong> concurrency seats—or worse, cause a self-deadlock if{' '}
                <code>failurePolicy: Fail</code> blocks <code>kube-system</code> control-plane Pods from starting.
              </p>
              <Callout kind="pitfall" title="Production Guardrails for Admission Webhooks">
                Always exclude <code>kube-system</code> via <code>namespaceSelector</code> on Pod/Lease webhooks, keep{' '}
                <code>timeoutSeconds</code> tight (1–5s instead of 10–30s), scope <code>rules</code> narrowly to the
                exact resources needed, and consider in-process Common Expression Language (CEL) policies instead of
                out-of-process webhook servers.
              </Callout>
            </>
          ),
          terms: ['Admission Webhook', 'API Priority and Fairness (APF)'],
          references: [
            {
              label: 'Dynamic Admission Control & Webhook Best Practices',
              authors: 'Kubernetes Authors',
              venue: 'kubernetes.io/docs/reference/access-authn-authz/extensible-admission-controllers/',
            },
          ],
        },
        {
          id: 'protobuf-watch-cache-bookmarks',
          title: 'Protobuf Wire Format, Watch Cache (Cacher) & Watch Bookmarks',
          subtitle:
            'Cutting JSON garbage-collection pauses with Protobuf and preventing 410 Gone watch relist storms',
          tag: 'Mechanism · Watch Scaling',
          fragments: 2,
          takeaway:
            'kube-apiserver serves thousands of watches from an in-memory B-tree cacher (not directly from etcd), and Watch Bookmarks advance filtered clients’ resourceVersion past etcd compaction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Control-Plane Cost per 5,000-Node Watch Fan-Out / Reconnect (Illustrative)"
                defaultScale="log"
                items={[
                  {
                    label: '5,000 × Uncached JSON LIST',
                    sublabel: '50 MB Pod list × 5,000 nodes -> Out-of-Memory (OOM) / API Priority & Fairness (APF) 429',
                    value: 250000,
                    displayValue: '~250 GB wire + GC',
                    tone: 'danger',
                  },
                  {
                    label: 'Protobuf Encoding (Internal)',
                    sublabel: 'application/vnd.kubernetes.protobuf vs JSON reflection',
                    value: 45000,
                    displayValue: '~3-5× lower CPU',
                    tone: 'warn',
                  },
                  {
                    label: 'Watch Cache (Cacher) Fan-out',
                    sublabel: '1 etcd Watch -> in-memory ring/B-tree serving 5,000 clients',
                    value: 120,
                    displayValue: '1 etcd stream',
                    tone: 'accent',
                  },
                  {
                    label: 'Watch Bookmark Resume',
                    sublabel: 'allowWatchBookmarks=true prevents 410 Gone relist',
                    value: 4,
                    displayValue: 'O(1) resume',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: Log10 scale highlights the multi-order-of-magnitude amplification when 5,000 kubelets fall back from Watch to full LIST."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The In-Memory Watch Cache (Cacher)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <code>kube-apiserver</code> maintains a single Watch per resource into <code>etcd</code> and
                      populates an in-memory sliding ring buffer plus B-tree index (<code>--watch-cache=true</code>).
                      Watchers and <code>resourceVersionMatch=NotOlderThan</code> reads serve from RAM without touching{' '}
                      <code>etcd</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Watch Bookmarks Stop 410 Gone Storms
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A kubelet watching <em>only its own node’s Pods</em> sees zero events when its node is idle—so its
                      stored <code>resourceVersion</code> freezes and expires after <code>etcd</code> compacts! Enabling{' '}
                      <code>allowWatchBookmarks=true</code> sends periodic empty <code>BOOKMARK</code> events carrying the
                      latest cluster <code>resourceVersion</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the 4 bars on the log-scale chart above. At the top (danger), 5,000 nodes simultaneously executing
                uncached 50 MB JSON <code>LIST</code> calls generate ~250 GB of wire serialization and Go Garbage
                Collection (GC) pressure, triggering Out-of-Memory (OOM) crashes and API Priority and Fairness (APF){' '}
                <code>429 Too Many Requests</code> shedding.
              </p>
              <p>
                Three stacked mechanisms eliminate that cliff: (1) built-in Kubernetes types negotiate{' '}
                <code>application/vnd.kubernetes.protobuf</code> between system controllers and{' '}
                <code>kube-apiserver</code> to cut serialization CPU 3–5× (note that Custom Resource Definitions [CRDs]
                still default to JSON); (2) the in-memory <strong>Watch Cache (Cacher)</strong> multiplexes a single{' '}
                <code>etcd</code> watch stream across thousands of clients in RAM; and (3) <strong>Watch Bookmarks</strong>{' '}
                keep idle filtered streams advancing so reconnects resume in <code>O(1)</code> rather than failing with{' '}
                <code>410 Gone</code>.
              </p>
              <Callout kind="invariant" title="Watch Progress Notify for Stale Filtered Streams">
                Even if zero Pods change across a filtered watch, Watch Bookmarks allow <code>client-go</code>{' '}
                Reflectors to advance their checkpointed <code>resourceVersion</code>, turning a potential{' '}
                <code>410 Gone</code> cluster-wide LIST thundering herd after apiserver rolling upgrades into seamless
                incremental watch resumptions.
              </Callout>
            </>
          ),
          terms: ['Watch Bookmark'],
          references: [
            {
              label: 'Kubernetes API Concepts: Watch Bookmarks & Efficient Detection of Changes',
              authors: 'Kubernetes Authors',
              venue: 'kubernetes.io/docs/reference/using-api/api-concepts/',
            },
          ],
        },
      ],
    },
    {
      id: 'etcd-raft-boltdb-and-compaction',
      number: '7.1.3',
      title: 'etcd Internals: Raft Quorum, BoltDB MVCC & the 8 GiB Quota Wall',
      depth: 'internals',
      summary:
        'Derive etcd Raft quorum fault tolerance, Write-Ahead Log fsync latency sensitivity, BoltDB Copy-on-Write B+tree compaction, and the 8 GiB space quota NOSPACE recovery playbook.',
      prerequisites: ['Section 7.1.2 (kube-apiserver OCC & Watch Cache)'],
      terms: ['etcd Raft Quorum', 'WAL fsync', 'BoltDB (bbolt)', 'MVCC Compaction', '8 GiB Space Quota'],
      slides: [
        {
          id: 'etcd-raft-wal-fsync',
          title: 'etcd Raft Consensus: Quorum Math & WAL fsync Tail Latency',
          subtitle:
            'Why Write-Ahead Log (WAL) fsync latency on NVMe drives dominates cluster-wide write throughput and availability',
          tag: 'Internals · Raft & Disk',
          fragments: 0,
          takeaway:
            'Every mutating Kubernetes API call blocks until a Raft quorum Q = floor(N/2) + 1 flushes its sequential WAL to disk via fsync—making dedicated low-latency NVMe storage non-negotiable.',
          visual: (
            <Derivation
              title="Raft Quorum Size, Fault Tolerance & Write Tail Latency"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Majority Quorum Requirement',
                  tex: 'Q = \\lfloor N / 2 \\rfloor + 1, \\qquad f = N - Q = \\lfloor (N - 1) / 2 \\rfloor',
                  note: 'Any two quorums must intersect in at least one node so linearizable leader elections never split-brain. N=3 tolerates f=1 failure (Q=2); N=5 tolerates f=2 failures (Q=3).',
                },
                {
                  label: 'Even Cluster Sizes Waste Fault Tolerance',
                  tex: 'N = 4 \\implies Q = 3,\\; f = 1 \\quad (\\text{same } f \\text{ as } N=3, \\text{ worse quorum probability!})',
                  note: 'Moving from N=3 to N=4 increases required acks from 2 to 3 while still tolerating only 1 crash—always deploy odd cluster sizes (3 or 5).',
                },
                {
                  label: 'Why N = 7 Rarely Helps Kubernetes',
                  tex: 'T_{\\text{commit}} \\approx \\text{RTT}_{\\text{leader} \\leftrightarrow Q\\text{-th}} + \\max_{i \\in Q} T_{\\text{fsync}}(i)',
                  note: 'Every Put replicates to all peers and awaits the Q-th fastest WAL fsync. Beyond 5 nodes, heartbeat fan-out and cross-AZ RTT tails degrade write throughput.',
                },
                {
                  label: 'etcd p99 fsync Service Level Objective (SLO)',
                  tex: 'T_{\\text{wal\\_fsync}}^{p99} < 10\\text{ ms} \\quad (\\text{Leader election timeout } \\approx 1000\\text{ ms})',
                  note: 'Shared noisy-neighbor EBS or network storage stalls fsync() past 100–1000 ms, triggering missed Raft heartbeats (100 ms), spurious leader elections, and apiserver timeouts.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through each step of the derivation above:
              </p>
              <ol>
                <li>
                  <strong>Quorum Intersection (Step 1):</strong> Because <code>Q = floor(N/2) + 1</code>, any two
                  majorities share at least one voter, guaranteeing at most one Raft leader per term. <code>N = 3</code>{' '}
                  survives <code>f = 1</code> node loss; <code>N = 5</code> survives <code>f = 2</code>.
                </li>
                <li>
                  <strong>Odd-Size Rule (Step 2):</strong> Deploying <code>N = 4</code> requires 3 acknowledgments just
                  like <code>N = 5</code>, yet still only tolerates <code>4 - 3 = 1</code> failure—purely worse
                  availability than <code>N = 3</code>.
                </li>
                <li>
                  <strong>Commit Latency Formula (Step 3):</strong> Every Kubernetes write replicates to all peers and
                  blocks on the <code>Q</code>-th fastest network round-trip plus sequential{' '}
                  <code>fdatasync</code>/<code>fsync</code> to the Write-Ahead Log (WAL).
                </li>
                <li>
                  <strong>fsync Tail SLO (Step 4):</strong> Keeping <code>p99</code> WAL <code>fsync</code> under{' '}
                  <code>10 ms</code> protects the <code>100 ms</code> Raft heartbeat interval and{' '}
                  <code>1000 ms</code> election timeout; noisy-neighbor disk stalls trigger spurious leader elections.
                </li>
              </ol>
              <Callout kind="production" title="Isolate etcd WAL From Container Image Pulls">
                Never place <code>/var/lib/etcd</code> on the same OS root disk where <code>containerd</code> unpacks
                gigabyte container layers or writes pod logs—page-cache dirty writeback stalls <code>etcd</code>{' '}
                <code>fsync()</code> and drops Raft leadership.
              </Callout>
            </>
          ),
          terms: ['etcd Raft Quorum', 'WAL fsync'],
          references: [
            {
              label: 'In Search of an Understandable Consensus Algorithm (Raft)',
              authors: 'Diego Ongaro & John Ousterhout',
              venue: 'USENIX ATC',
              year: 2014,
            },
            {
              label: 'etcd Hardware Recommendations & Tuning Guide',
              authors: 'etcd Authors (CNCF)',
              venue: 'etcd.io/docs/',
            },
          ],
        },
        {
          id: 'boltdb-mvcc-compaction-quota',
          title: 'BoltDB CoW B+tree, MVCC Revisions & the 8 GiB Quota Alarm',
          subtitle:
            'How BoltDB Copy-on-Write pages and MVCC history hit the 8 GiB ceiling, and the 3-step recovery sequence',
          tag: 'Internals · Storage Engine',
          fragments: 2,
          takeaway:
            'bbolt stores every Multi-Version Concurrency Control (MVCC) revision as shadow-copied B+tree pages; hitting --quota-backend-bytes triggers NOSPACE read-only lockup until compact + defrag + alarm disarm.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <EtcdBoltDbMvccSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Auto-Compaction &amp; bbolt Freelist</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because <code>etcd</code> retains every historical key revision for Watchers, high-churn Leases or
                      Secrets balloon disk usage unless <code>--auto-compaction-retention=5m</code> (or{' '}
                      <code>1h</code>) runs periodically. Compaction discards old keys into <code>bbolt</code>’s
                      internal freelist, but does <em>not</em> shrink the OS file size on disk.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. The 2 GiB Default / 8 GiB Ceiling Recovery
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <code>--quota-backend-bytes</code> defaults to <code>2 GiB</code> (recommended max{' '}
                      <code>8 GiB</code> because <code>mmap</code> snapshots &amp; leader transfers stall above 8 GiB).
                      Once <code>NOSPACE</code> fires, execute sequentially: <code>etcdctl compact &lt;rev&gt;</code>{' '}
                      → <code>etcdctl defrag</code> (one member at a time!) → <code>etcdctl alarm disarm</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the diagram from <strong>Panel A</strong> to <strong>Panel B</strong>. In Panel A, every update to{' '}
                <code>/registry/leases/kube-node-lease/n1</code> appends a brand-new logical revision (<code>rev 401</code>{' '}
                → <code>402</code> → <code>403</code>) rather than overwriting in place, so Watchers can stream historical
                changes. In Panel B, BoltDB (<code>bbolt</code>) maps those revisions onto Copy-on-Write (CoW) B+tree pages
                inside <code>member/snap/db</code>.
              </p>
              <p>
                Notice the split inside Panel B: live objects may occupy only ~1.2–2.0 GiB while stale MVCC revisions
                and freelist pages grow until <code>dbSize &gt;= --quota-backend-bytes</code> (2 GiB default, 8 GiB max
                recommended because <code>bbolt</code> <code>mmap</code> snapshots stall Raft transfers above 8 GiB).
                Once the <code>NOSPACE</code> alarm triggers, the cluster rejects writes until you run{' '}
                <code>compact</code> (logical free), <code>defrag</code> (physical file shrink), and{' '}
                <code>alarm disarm</code> in that exact order.
              </p>
              <Callout kind="pitfall" title="Never Run etcdctl defrag on All Quorum Members Simultaneously">
                <code>etcdctl defrag</code> locks the member’s <code>bbolt</code> database while rewriting a compact
                B+tree copy, stalling Raft heartbeats on that node. Defragment followers one by one and defragment the
                leader last after stepping down or verifying quorum health!
              </Callout>
            </>
          ),
          terms: ['BoltDB (bbolt)', 'MVCC Compaction', '8 GiB Space Quota'],
          references: [
            {
              label: 'etcd Space Quota, Compaction & Defragmentation Guide',
              authors: 'etcd Authors (CNCF)',
              venue: 'etcd.io/docs/',
            },
            {
              label: 'bbolt: Embedded Copy-on-Write B+tree Database for Go',
              authors: 'etcd-io',
              venue: 'github.com/etcd-io/bbolt',
            },
          ],
        },
        {
          id: 'check-etcd-mvcc-compaction',
          title: 'Diagnostic Check: etcd Quota Alarms & bbolt Recovery',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.3',
          fragments: 0,
          takeaway:
            'Compaction frees logical MVCC revisions into bbolt’s internal freelist without shrinking file size; defragmentation rewrites the file and alarm disarm clears NOSPACE.',
          visual: (
            <CheckQuestion
              scenario="A 3-node etcd cluster configured with --quota-backend-bytes=8GiB hits 8.0 GiB due to an orphaned controller churning Secrets. All mutating kubectl apply calls fail with 'etcdserver: mvcc: database space exceeded'."
              prompt="An operator runs etcdctl compact 912000, confirms compaction succeeded, yet kube-apiserver writes STILL fail with the same error. Why?"
              options={[
                {
                  id: 'a',
                  label: 'compact only updates bbolt freelist; defrag + alarm disarm are still required',
                  detail: 'Physical dbSize remains at the 8 GiB quota and NOSPACE stays armed.',
                },
                {
                  id: 'b',
                  label: 'compact must run on kube-apiserver watch cache before etcd accepts writes',
                  detail: 'apiserver caches hold locks on historical revisions inside BoltDB.',
                },
                {
                  id: 'c',
                  label: 'etcd requires an even number of nodes (4) to replicate compacted B+trees',
                  detail: 'Quorum writes pause unless a fourth learner node joins during recovery.',
                },
                {
                  id: 'd',
                  label: 'WAL fsync automatically replays deleted revisions back into BoltDB pages',
                  detail: 'Replaying the Write-Ahead Log restores old versions until reboot.',
                },
              ]}
              correctId="a"
              explanation="Running etcdctl compact drops older MVCC revisions logically and returns their bbolt pages to the internal freelist, so the physical file size remains 8.0 GiB and the cluster-wide NOSPACE alarm stays armed. You must run etcdctl defrag (one node at a time) to reclaim file size on disk, and then run etcdctl alarm disarm to resume writes."
            />
          ),
          notes: (
            <>
              <p>
                Walk through why each option succeeds or fails when recovering an <code>etcd</code> cluster that hit{' '}
                <code>--quota-backend-bytes=8GiB</code>:
              </p>
              <ul>
                <li>
                  <strong>Why A is right:</strong> <code>etcdctl compact</code> only marks obsolete MVCC keys deleted
                  and returns their B+tree pages to <code>bbolt</code>’s internal freelist. The physical{' '}
                  <code>member/snap/db</code> file stays at <code>8.0 GiB</code> and the <code>NOSPACE</code> alarm
                  remains armed until you run <code>etcdctl defrag</code> (one member at a time) and{' '}
                  <code>etcdctl alarm disarm</code>.
                </li>
                <li>
                  <strong>Why B is wrong:</strong> <code>kube-apiserver</code>’s Watch Cache is a read-only RAM mirror
                  of <code>etcd</code>; it holds zero locks inside <code>bbolt</code> and needs no compaction step.
                </li>
                <li>
                  <strong>Why C is wrong:</strong> Even cluster sizes (like 4 nodes) worsen quorum overhead without adding
                  fault tolerance; 3-node Raft quorums compact and defragment independently per member.
                </li>
                <li>
                  <strong>Why D is wrong:</strong> Compaction records the compacted revision durably in Raft/WAL; WAL
                  replay never resurrects revisions older than the compaction watermark.
                </li>
              </ul>
              <p>
                In production, pair <code>--auto-compaction-retention</code> with Prometheus alerts comparing{' '}
                <code>etcd_mvcc_db_total_size_in_bytes</code> against <code>etcd_server_quota_backend_bytes</code>{' '}
                (alerting at 70%) so you never hit the hard <code>NOSPACE</code> cliff.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
