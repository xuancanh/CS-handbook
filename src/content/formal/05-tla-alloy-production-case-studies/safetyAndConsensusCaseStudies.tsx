import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function LockGcPauseSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Timeline showing Client 1 acquiring a 10-second lease, freezing in a 12-second Garbage Collection pause, Client 2 acquiring the expired lease and writing v2, and Client 1 waking up to overwrite storage with stale v1"
    >
      <defs>
        <marker id="lock-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="lock-arr-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="12" y="8" width="796" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why Distributed Lock Leases Break: Stop-the-World Garbage Collection (GC) Pause Split-Brain
      </text>

      {/* Time grid ticks */}
      {[
        { x: 140, label: 't=0s' },
        { x: 250, label: 't=2s' },
        { x: 450, label: 't=10s (TTL)' },
        { x: 560, label: 't=11s' },
        { x: 690, label: 't=14s' },
      ].map((tk) => (
        <g key={tk.label}>
          <line x1={tk.x} y1="44" x2={tk.x} y2="188" stroke="var(--border)" strokeDasharray="3 3" />
          <text x={tk.x} y="205" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {tk.label}
          </text>
        </g>
      ))}

      {/* Actor lanes */}
      {[
        { y: 66, label: 'Client 1' },
        { y: 112, label: 'Client 2' },
        { y: 158, label: 'Storage' },
      ].map((lane) => (
        <g key={lane.label}>
          <line x1="114" y1={lane.y} x2="788" y2={lane.y} stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="24" y={lane.y - 13} width="82" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="65" y={lane.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {lane.label}
          </text>
        </g>
      ))}

      {/* Client 1 events */}
      <rect x="134" y="49" width="106" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="187" y="69" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Acquire (TTL 10s)
      </text>

      <rect x="250" y="49" width="400" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 2" />
      <text x="450" y="69" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        STOP-THE-WORLD GC PAUSE (12s) — process frozen after lock check!
      </text>

      <rect x="658" y="49" width="122" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="719" y="69" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Wakes: write(v1)
      </text>

      {/* Client 2 events */}
      <rect x="456" y="96" width="194" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="553" y="116" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Acquire expired lock -&gt; write(v2)
      </text>

      {/* Storage arrows & values */}
      <line x1="560" y1="128" x2="560" y2="140" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#lock-arr-ok)" />
      <rect x="504" y="143" width="112" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="560" y="162" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        data = v2 (valid)
      </text>

      <line x1="719" y1="81" x2="719" y2="139" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#lock-arr-err)" />
      <rect x="652" y="143" width="134" height="30" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="719" y="162" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        OVERWRITES v2 -&gt; v1!
      </text>
    </svg>
  );
}

function RaftLeaseTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Raft ReadIndex quorum heartbeat verification versus local Leader Read Lease vulnerable to bounded clock skew"
    >
      <defs>
        <marker id="raft-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left Panel: ReadIndex */}
      <rect x="12" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        A. Raft ReadIndex (Zero Clock Assumptions, 1 RTT)
      </text>
      <text x="28" y="48" fontSize="9.6" fill="var(--text-muted)">
        Leader records commitIndex, exchanges heartbeat quorum, then reads locally
      </text>

      <rect x="28" y="64" width="102" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="79" y="87" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        readIdx := cIdx
      </text>

      <line x1="130" y1="83" x2="162" y2="83" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#raft-arr)" />

      <rect x="168" y="64" width="112" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="224" y="80" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Heartbeat Quorum
      </text>
      <text x="224" y="94" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Proves no newer term!
      </text>

      <line x1="280" y1="83" x2="310" y2="83" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#raft-arr)" />

      <rect x="316" y="64" width="68" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="350" y="87" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Serve
      </text>

      <rect x="28" y="122" width="356" height="76" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="206" y="144" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Safe even under arbitrary clock jumps or VM pauses!
      </text>
      <text x="206" y="162" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Quorum intersection guarantees any newer leader already bumped
      </text>
      <text x="206" y="177" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        term on at least one responder before heartbeats return.
      </text>

      {/* Right Panel: Leader Lease */}
      <rect x="422" y="10" width="386" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="438" y="32" fontSize="11.4" fontWeight="700" fill="var(--warn)">
        B. Leader Read Lease (0 Network RTT, Clock-Bound)
      </text>
      <text x="438" y="48" fontSize="9.6" fill="var(--text-muted)">
        Old leader serves locally until lease expires; skew breaks overlap bound
      </text>

      <rect x="438" y="64" width="214" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="545" y="85" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Old Leader L1 Lease (-epsilon slow)
      </text>

      <rect x="598" y="108" width="194" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="695" y="129" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        New Leader L2 (+epsilon fast)
      </text>

      <rect x="598" y="154" width="194" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="695" y="173" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        OVERLAP WINDOW -&gt; STALE READ
      </text>
      <text x="695" y="189" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        L1 reads X_old while L2 commits X_new
      </text>
    </svg>
  );
}

export const safetyAndConsensusCaseStudiesTopic: Topic = {
  id: 'safety-consensus-case-studies',
  number: '5.1',
  title: 'Safety & Consensus Production Case Studies',
  summary:
    'Formalize and trace real-world Staff/Principal distributed correctness bugs: Distributed Lock Garbage Collection (GC) pause split-brain with Fencing Tokens, Raft Leader Read Leases vs. bounded clock drift, and Two-Phase Commit (2PC) coordinator-crash blocking.',
  status: 'ready',
  sections: [
    {
      id: 'distributed-locks-gc-fencing',
      number: '5.1.1',
      title: 'Distributed Locks, GC Pause Split-Brain & Fencing Tokens',
      depth: 'concept',
      summary:
        'Start from lease-based distributed lock assumptions, trace why stop-the-world Garbage Collection (GC) pauses cause split-brain overwrites, and formalize monotonic Fencing Tokens in Temporal Logic of Actions Plus (TLA+).',
      terms: [
        'Distributed Lock Lease',
        'Time-To-Live (TTL)',
        'Garbage Collection (GC) Pause',
        'Fencing Token',
        'Storage-Layer Gatekeeper',
      ],
      slides: [
        {
          id: 'lock-lease-basics-and-gc-pause',
          title: 'Why Distributed Locks Fail: Lease Expiry & Garbage Collection (GC) Pauses',
          subtitle:
            'Even a Linearizable lock service with Time-To-Live (TTL) leases cannot prevent split-brain writes when a client process pauses in the Java Virtual Machine (JVM) or Kernel',
          tag: 'Basics -> Worked Failure Trace',
          fragments: 2,
          takeaway:
            'Checking "do I still hold the lock?" inside the client process is never atomic with the Remote Procedure Call (RPC) arriving at storage: an unbounded pause after the check allows an expired client to overwrite a newer lock holder.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LockGcPauseSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Time-of-Check to Time-of-Use Gap</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Client 1 acquires a lock with a 10-second <strong>Time-To-Live (TTL)</strong> lease, checks its
                      local clock (<code>now &lt; expiry</code>), and prepares a storage write. A 12-second stop-the-world{' '}
                      <strong>Garbage Collection (GC)</strong> pause freezes its Central Processing Unit (
                      <strong>CPU</strong>) threads right before sending the Remote Procedure Call (<strong>RPC</strong>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Why Bigger TTLs &amp; Heartbeat Threads Fail</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Raising TTL from 10 s to 60 s merely hides the bug until a major GC compaction, swap thrash, or
                      network packet delay exceeds 60 s. In an <em>asynchronous</em> network, no finite client timer can
                      guarantee mutual exclusion at an unguarded downstream storage node.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A common Staff-level architecture mistake is assuming that buying a strongly consistent lock manager
                (like ZooKeeper, etcd, or Consul) automatically makes downstream storage mutations mutually exclusive.
              </p>
              <Callout kind="pitfall" title="Redlock & Lease-Only Locking Without Storage Verification">
                As Martin Kleppmann demonstrated in his critique of distributed locks, even a perfect lock service only
                guarantees that two clients do not hold a <em>non-expired</em> lease simultaneously. It cannot stop a
                paused client from emitting a delayed TCP packet after its lease expires.
              </Callout>
            </>
          ),
          terms: ['Distributed Lock Lease', 'Time-To-Live (TTL)', 'Garbage Collection (GC) Pause'],
          references: [
            {
              label: 'Designing Data-Intensive Applications (Chapter 8: The Trouble with Distributed Systems)',
              authors: 'Martin Kleppmann',
              venue: "O'Reilly Media",
              year: 2017,
            },
          ],
        },
        {
          id: 'fencing-tokens-tla-state-machine',
          title: 'Formalizing Fencing Tokens in TLA+ & Storage-Layer Rejection',
          subtitle:
            'Using Temporal Logic of Actions Plus (TLA+) and the TLA+ Explicit-State Model Checker (TLC) to prove that monotonically increasing tokens eliminate stale overwrites',
          tag: 'Formal Theory -> Mechanisms & Internals',
          fragments: 2,
          takeaway:
            'Mutual exclusion across asynchronous pauses requires moving enforcement to the storage server via Compare-And-Swap (CAS) / monotonic gate: accept write(val, tok) iff tok > lastAppliedToken.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="TLC State-Machine Execution: Monotonic Fencing Token Rejects Stale GC Write"
                columns={['TLA+ State Variable', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: 'Init',
                    summary: 'Lock service starts at nextToken = 1; Storage starts at lastAppliedToken = 0.',
                    state: {
                      nextToken: '1',
                      lockOwner: 'NONE',
                      c1_token: '0 (idle)',
                      c2_token: '0 (idle)',
                      lastAppliedToken: '0',
                      storageVal: '"init"',
                    },
                  },
                  {
                    label: 'Acquire(C1)',
                    summary: 'Client 1 acquires lease and receives monotonic fencing token tok = 1.',
                    status: 'ok',
                    state: {
                      nextToken: '2',
                      lockOwner: 'C1',
                      c1_token: '1 (paused in GC)',
                      c2_token: '0 (idle)',
                      lastAppliedToken: '0',
                      storageVal: '"init"',
                    },
                  },
                  {
                    label: 'Expire & Acquire(C2)',
                    summary: 'C1 stalls in GC; lease expires; C2 acquires lease and receives tok = 2.',
                    state: {
                      nextToken: '3',
                      lockOwner: 'C2',
                      c1_token: '1 (still paused)',
                      c2_token: '2 (active)',
                      lastAppliedToken: '0',
                      storageVal: '"init"',
                    },
                  },
                  {
                    label: 'Write(C2, "v2", 2)',
                    summary: 'Storage checks 2 > lastAppliedToken (0): ACCEPTED, updates lastAppliedToken := 2.',
                    status: 'ok',
                    state: {
                      nextToken: '3',
                      lockOwner: 'C2',
                      c1_token: '1 (waking up)',
                      c2_token: '2 (done)',
                      lastAppliedToken: '2',
                      storageVal: '"v2"',
                    },
                  },
                  {
                    label: 'StaleWrite(C1, "v1", 1)',
                    summary: 'C1 wakes and sends tok = 1. Storage guard (1 > 2) fails -> REJECTED! Safety holds.',
                    status: 'ok',
                    state: {
                      nextToken: '3',
                      lockOwner: 'C2',
                      c1_token: '1 (REJECTED)',
                      c2_token: '2 (done)',
                      lastAppliedToken: '2',
                      storageVal: '"v2"',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. TLA+ State Invariant &amp; Monotonic Sources</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In TLA+, the safety invariant is{' '}
                      <MathFormula tex="\square(\text{StorageAccepts}(t) \implies t > \text{lastAppliedToken})" />.
                      Real clusters obtain strictly monotonic tokens from ZooKeeper&apos;s transaction ID (
                      <code>zxid</code>), <code>etcd</code>&apos;s global <code>revision</code>, or a Raft-backed{' '}
                      <strong>Compare-And-Swap (CAS)</strong> counter.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. What If Client 1 &amp; Client 2 Reorder on Storage?</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Even if Client 2 never wrote yet, or packets cross in flight, once Client 2&apos;s higher-token
                      write arrives, all lower-token writes are permanently fenced off. Notice this works even if the
                      storage server does <em>not</em> talk to the lock service at all!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly TLA+ exposes the true architectural requirement: when you model <code>GCPause</code> as
                an unconstrained stuttering/delay action on any client between <code>Acquire</code> and{' '}
                <code>StorageWrite</code>, <strong>TLC</strong> immediately falsifies any spec lacking{' '}
                <code>lastAppliedToken</code>.
              </p>
              <Callout kind="invariant" title="Fencing Token Safety Proof">
                A storage engine must reject any mutation carrying token{' '}
                <MathFormula tex="t \le \text{lastAppliedToken}" />. For multi-object storage, store{' '}
                <code>lastAppliedToken</code> atomically in the same row/partition transaction as the mutated data.
              </Callout>
            </>
          ),
          terms: ['Fencing Token', 'Storage-Layer Gatekeeper'],
          references: [
            {
              label: 'Designing Data-Intensive Applications (Fencing Tokens)',
              authors: 'Martin Kleppmann',
              venue: "O'Reilly Media",
              year: 2017,
            },
            {
              label: 'How Amazon Web Services Uses Formal Methods',
              authors: 'Chris Newcombe, Tim Rath, Fan Zhang, Bogdan Munteanu, Marc Brooker, Michael Deardeuff',
              venue: 'Communications of the ACM (CACM)',
              year: 2015,
            },
          ],
        },
      ],
    },
    {
      id: 'raft-leader-leases-clock-drift',
      number: '5.1.2',
      title: 'Raft Leader Read Leases vs. Bounded Clock Drift',
      depth: 'internals',
      summary:
        'Compare Raft ReadIndex quorum checks against local Leader Read Leases, derive the exact clock-skew inequality bounding linearizable read safety, and test edge cases under virtualization freezes.',
      prerequisites: ['Section 5.1.1 (Asynchrony & Split-Brain Traces)'],
      terms: [
        'Raft ReadIndex',
        'Leader Read Lease',
        'Bounded Clock Drift (rho)',
        'TrueTime Uncertainty (epsilon)',
      ],
      slides: [
        {
          id: 'raft-read-paths-and-lease-intuition',
          title: 'Raft Read Paths: Heartbeat Quorum (ReadIndex) vs. Local Leader Leases',
          subtitle:
            'Trading 1 Round-Trip Time (RTT) of network verification for physical clock assumptions measured against Network Time Protocol (NTP) or Global Positioning System (GPS) clocks',
          tag: 'Basics -> Internals',
          fragments: 2,
          takeaway:
            'ReadIndex proves leadership via quorum intersection with zero clock assumptions (costing 1 RTT); Leader Leases serve reads locally in 0 RTT only if the leader lease expires before any follower can elect a new leader.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RaftLeaseTimelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Local Reads Without Leases Are Stale</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In standard Raft, a partitioned old leader does not immediately know it was deposed. Serving a
                      read straight from its local state machine violates linearizability because a majority quorum may
                      have already elected a new leader and committed newer writes.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Where Clock Skew Enters Leader Leases</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      To meet aggressive tail-latency <strong>Service-Level Agreements (SLAs)</strong>, a Leader Read
                      Lease skips the heartbeat <strong>RTT</strong> by assuming physical clock drift between the old
                      leader and followers stays strictly below a calibrated margin.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Diego Ongaro&apos;s Raft dissertation (Section 6.4) contrasts both linearizable read strategies.{' '}
                <code>ReadIndex</code> is pure asynchronous consensus—safe on any hardware clock—whereas lease-based
                reads introduce a <strong>synchrony assumption</strong> on hardware crystal oscillators.
              </p>
              <Callout kind="production" title="Production Rule: etcd & TiKV Default vs. LeaseRead">
                <code>etcd</code> defaults to <code>ReadIndex</code> because cloud Virtual Machines experience arbitrary
                hypervisor scheduling pauses; high-throughput engines like TiKV offer optional lease reads only when
                operators enforce strict clock-drift bounds.
              </Callout>
            </>
          ),
          terms: ['Raft ReadIndex', 'Leader Read Lease'],
          references: [
            {
              label: 'In Search of an Understandable Consensus Algorithm',
              authors: 'Diego Ongaro, John Ousterhout',
              venue: 'USENIX ATC',
              year: 2014,
            },
            {
              label: 'Consensus: Bridging Theory and Practice (Section 6.4: Processing Read-Only Queries)',
              authors: 'Diego Ongaro',
              venue: 'Stanford University PhD Dissertation',
              year: 2014,
            },
          ],
        },
        {
          id: 'raft-lease-clock-skew-derivation',
          title: 'Deriving the Leader Lease Clock-Drift Safety Bound & TLA+ Model',
          subtitle:
            'Proving the exact inequality between lease duration, follower election timeout, bounded drift rate rho, and absolute uncertainty epsilon',
          tag: 'Formal Theory -> Staff Internals',
          fragments: 2,
          takeaway:
            'A Raft Leader Lease is safe only while leaderElapsed*(1 + rho) < electionTimeout/(1 + rho) - RTT_max (or with TrueTime uncertainty epsilon, t_lease + 2*epsilon < t_elec).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving the Mutual-Exclusion Bound for Raft Leader Read Leases"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Follower Election Invariant',
                    tex: '\\Delta_{\\text{real}}(\\text{NewLeader}) \\ge \\frac{\\Delta_{\\text{elec}}}{1 + \\rho}',
                    note: 'A follower refuses to start an election until its local clock advances by electionTimeout (Delta_elec) since the last leader heartbeat. If its crystal runs fast at rate (1 + rho), the minimum real wall-clock time elapsed is Delta_elec / (1 + rho).',
                  },
                  {
                    label: 'Old Leader Lease Expiry Upper Bound',
                    tex: '\\Delta_{\\text{real}}(\\text{LeaseEnd}) \\le \\Delta_{\\text{lease}} \\cdot (1 + \\rho) + \\text{RTT}_{\\max}',
                    note: 'If the old leader clock runs slow at rate 1/(1 + rho) and its heartbeat ack experienced network delay up to RTT_max, its lease lasts at most Delta_lease * (1 + rho) + RTT_max in real wall-clock time.',
                  },
                  {
                    label: 'Non-Overlap Inequality (Bounded Drift)',
                    tex: '\\Delta_{\\text{lease}} \\cdot (1 + \\rho) + \\text{RTT}_{\\max} < \\frac{\\Delta_{\\text{elec}}}{1 + \\rho}',
                    note: 'For linearizable reads, the old lease must expire strictly before any new leader can win a quorum and serve writes.',
                  },
                  {
                    label: 'Absolute Clock Uncertainty Form (TrueTime / NTP epsilon)',
                    tex: 't_{\\text{lease\\_end}} + \\varepsilon < t_{\\text{elec\\_earliest}} - \\varepsilon \\iff \\text{Margin} > 2\\varepsilon',
                    note: 'When clocks have bounded absolute error +/- epsilon relative to global real time (as in Google Spanner TrueTime with GPS + atomic clocks), the safety margin between lease expiry and follower election must exceed 2*epsilon.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. TLA+ Adversary: ClockJump &amp; VM Freeze</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Modeling Leader Leases in TLA+ requires an explicit <code>RealClock</code> variable plus skewed{' '}
                      <code>localClock[n]</code>. Adding a 1-line cloud reality action—<code>VMFreeze(leader)</code> or{' '}
                      <strong>NTP</strong> backward step—lets TLC synthesize a 4-step stale-read counterexample in seconds.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Staff Takeaway: Google Spanner TrueTime vs. Commodity NTP</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Commodity <strong>NTP</strong> gives no hard upper bound on <MathFormula tex="\varepsilon" /> under
                      asymmetric congestion or leap-second smearing. Spanner solves this in hardware using{' '}
                      <strong>GPS</strong> + rubidium atomic clocks to guarantee tight{' '}
                      <MathFormula tex="\varepsilon \approx 1\text{–}7\text{ ms}" /> intervals.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why TLA+ models of Raft leases must separate <code>realTime</code> (monotone global specification
                clock) from <code>nodeClock[s]</code>: if you accidentally model all nodes reading the same{' '}
                <code>now</code> variable, TLC will declare an unsafe lease implementation 100% bug-free!
              </p>
              <Callout kind="invariant" title="Never Trust Monotonicity Assumptions Blindly">
                Always read monotonic hardware counters (<code>CLOCK_MONOTONIC_RAW</code>) rather than wall-clock{' '}
                <code>CLOCK_REALTIME</code> for leases, and remember that hypervisor live migration pauses{' '}
                <code>CLOCK_MONOTONIC</code> too!
              </Callout>
            </>
          ),
          terms: ['Bounded Clock Drift (rho)', 'TrueTime Uncertainty (epsilon)'],
          references: [
            {
              label: 'Spanner: Google’s Globally-Distributed Database',
              authors: 'James C. Corbett, Jeffrey Dean, Michael Epstein, Andrew Fikes, Christopher Frost, et al.',
              venue: 'USENIX OSDI',
              year: 2012,
            },
            {
              label: 'Consensus: Bridging Theory and Practice',
              authors: 'Diego Ongaro',
              venue: 'Stanford University PhD Dissertation',
              year: 2014,
            },
          ],
        },
        {
          id: 'check-locks-and-raft-leases',
          title: 'Diagnostic Check: Fencing Tokens & Raft Leader Lease Bounds',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 5.1.1–5.1.2',
          fragments: 0,
          takeaway:
            'Fencing tokens protect against unbounded client pauses at the storage layer, whereas Raft leader leases remain vulnerable if clock skew or VM pauses exceed the margin between lease expiry and follower election.',
          visual: (
            <CheckQuestion
              scenario="A Raft cluster uses 400 ms Leader Read Leases and 500 ms follower election timeouts (100 ms nominal margin). Under heavy Network Time Protocol (NTP) slewing and hypervisor scheduling jitter, Leader L1 clock lags real time by -70 ms while Follower F2 clock runs +60 ms ahead."
              prompt="Can Leader L1 serve a stale linearizable read after Follower F2 elects a new leader L2 and commits a write?"
              options={[
                {
                  id: 'a',
                  label: 'No: because 400 ms is strictly less than 500 ms, leases never overlap',
                  detail: 'Comparing local durations ignores differential clock skew (70 + 60 = 130 ms) between L1 and F2.',
                },
                {
                  id: 'b',
                  label: 'Yes: combined skew (130 ms) exceeds the 100 ms margin, creating a 30 ms dual-leader read overlap',
                  detail: 'F2 hits 500 ms at real t = 440 ms and commits via L2, while L1 local clock only reaches 400 ms at real t = 470 ms.',
                },
                {
                  id: 'c',
                  label: 'No: attaching a Fencing Token to ReadIndex prevents L1 from reading its own memory',
                  detail: 'Read-only local reads on L1 do not pass through L2 storage; fencing tokens guard writes at storage, not stale local reads.',
                },
                {
                  id: 'd',
                  label: 'Yes, but only if a majority of followers also suffer a Garbage Collection (GC) pause',
                  detail: 'No follower pause is needed—differential clock skew alone makes F2 election fire before L1 lease expires.',
                },
              ]}
              correctId="b"
              explanation="Because F2 runs +60 ms fast, its 500 ms election timer expires at real t = 440 ms, allowing L2 to be elected and commit new values. Meanwhile L1 runs -70 ms slow, so its 400 ms lease does not expire until real t = 470 ms—leaving a 30 ms window where L1 serves stale linearizable reads locally."
            />
          ),
          notes: (
            <>
              <p>
                Always sum the worst-case skew magnitudes on both sides (or double <MathFormula tex="\varepsilon" />):
                when one clock is slow by <MathFormula tex="-70\text{ ms}" /> and the other is fast by{' '}
                <MathFormula tex="+60\text{ ms}" />, their relative divergence is <MathFormula tex="130\text{ ms}" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'two-phase-commit-blocking',
      number: '5.1.3',
      title: 'Two-Phase Commit (2PC) Coordinator-Crash Blocking States',
      depth: 'internals',
      summary:
        'Model Two-Phase Commit (2PC) in TLA+-style state transitions, trace the exact coordinator-crash blocking state where participants hold locks indefinitely, and evaluate Paxos/Raft-replicated coordinators vs. Three-Phase Commit (3PC).',
      prerequisites: ['Section 5.1.2 (Quorum Consensus & Failure Models)'],
      terms: [
        'Two-Phase Commit (2PC)',
        'Prepared (Uncertain) State',
        'Three-Phase Commit (3PC)',
        'Fischer-Lynch-Paterson (FLP)',
      ],
      slides: [
        {
          id: 'twopc-state-machine-blocking',
          title: 'Two-Phase Commit (2PC) Coordinator-Crash Blocking in TLA+',
          subtitle:
            'Why a single coordinator crash after Phase 1 traps every participant in the PREPARED (uncertain) state—forcing atomic-commit protocols to block until recovery',
          tag: 'Mechanisms & Internals -> Advanced Trade-Offs',
          fragments: 2,
          takeaway:
            'In 2PC, once a participant writes PREPARED to its Write-Ahead Log (WAL) and votes YES, it surrenders unilateral abort/commit authority; if the Coordinator crashes before broadcasting the decision, participants block holding locks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SequenceDiagram
                title="2PC TLA+ Counterexample Trace: Coordinator Crash Leaves Participants Blocked"
                actors={[
                  { id: 'coord', label: 'Coordinator', sublabel: 'TLA+ var: tmState' },
                  { id: 'p1', label: 'Participant 1', sublabel: 'rmState[P1]' },
                  { id: 'p2', label: 'Participant 2', sublabel: 'rmState[P2]' },
                ]}
                steps={[
                  {
                    from: 'coord',
                    to: 'p1',
                    label: 'Prepare(tx=42)',
                    detail: 'Phase 1: Coordinator sends Prepare to P1 and P2 while holding transaction locks.',
                  },
                  {
                    from: 'coord',
                    to: 'p2',
                    label: 'Prepare(tx=42)',
                    detail: 'Coordinator awaits YES/NO votes from every Resource Manager.',
                  },
                  {
                    from: 'p1',
                    to: 'coord',
                    label: 'Vote YES (WAL: PREPARED)',
                    kind: 'return',
                    detail: 'P1 flushes PREPARED to its Write-Ahead Log (WAL). From now on, P1 CANNOT unilaterally abort!',
                  },
                  {
                    from: 'p2',
                    to: 'coord',
                    label: 'Vote YES (WAL: PREPARED)',
                    kind: 'return',
                    detail: 'P2 also flushes PREPARED to WAL. Both participants could eventually either Commit or Abort.',
                  },
                  {
                    from: 'coord',
                    to: 'coord',
                    label: 'CRASH before decision!',
                    kind: 'fault',
                    detail: 'Coordinator crashes (tmState lost or disk unreachable) after deciding COMMIT or before writing WAL.',
                  },
                  {
                    from: 'p1',
                    to: 'p2',
                    label: 'QueryPeer? BOTH UNCERTAIN',
                    kind: 'fault',
                    detail: 'Blocking State Reached: P1 and P2 are both PREPARED. Neither knows whether the coordinator decided COMMIT or ABORT before crashing, so both hold row locks indefinitely!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Participants Cannot Unilaterally Decide</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Suppose P1 times out and unilaterally aborts while P2 crashed or was slow—or suppose the
                      coordinator already flushed <code>COMMIT</code> to its <strong>Write-Ahead Log (WAL)</strong> and
                      notified P2 before crashing. Any unilateral abort by P1 violates atomicity!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Why Paxos/Raft Beats Three-Phase Commit (3PC)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Three-Phase Commit (3PC)</strong> tries to eliminate blocking with a{' '}
                      <code>PreCommit</code> phase, but under asynchronous network partitions (bounded by{' '}
                      <strong>Fischer–Lynch–Paterson (FLP)</strong> impossibility), 3PC can split-brain commit on one
                      side and abort on the other. Modern systems (Spanner, CockroachDB) run <strong>2PC</strong> over a{' '}
                      <strong>Raft/Paxos-replicated</strong> coordinator instead!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Leslie Lamport&apos;s classic TLA+ specification <code>TwoPhase.tla</code> is the canonical teaching
                model for atomic commit: <code>Consistent</code> requires no participant is ever in{' '}
                <code>committed</code> while another is in <code>aborted</code>. Notice that <code>2PC</code> satisfies
                the safety invariant <code>[]Consistent</code>, yet fails the liveness property{' '}
                <code>&lt;&gt;(AllDecided)</code> if the coordinator crashes permanently!
              </p>
              <Callout kind="production" title="2PC + Consensus = Non-Blocking Atomic Commit in Practice">
                Instead of replacing 2PC with fragile 3PC, Spanner and CockroachDB replicate each shard&apos;s coordinator
                log across a Raft or Paxos group. Even if the leader coordinator crashes mid-protocol, a majority quorum
                elects a new coordinator with the exact WAL decision—eliminating single-node blocking!
              </Callout>
            </>
          ),
          terms: ['Two-Phase Commit (2PC)', 'Prepared (Uncertain) State', 'Three-Phase Commit (3PC)'],
          references: [
            {
              label: 'Notes on Data Base Operating Systems',
              authors: 'Jim Gray',
              venue: 'Operating Systems: An Advanced Course (Springer LNCS 60)',
              year: 1978,
            },
            {
              label: 'Nonblocking Commit Protocols',
              authors: 'Dale Skeen',
              venue: 'ACM SIGMOD',
              year: 1981,
            },
          ],
        },
        {
          id: 'check-twopc-blocking',
          title: 'Diagnostic Check: Two-Phase Commit (2PC) & Coordinator Failure',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 5.1.3',
          fragments: 0,
          takeaway:
            'In 2PC, participants stuck in PREPARED must block until the coordinator (or its replicated Raft/Paxos group) recovers, because unilateral decisions can violate atomic commit.',
          visual: (
            <CheckQuestion
              scenario="During a Two-Phase Commit (2PC) transaction across shards P1 and P2, both participants log PREPARED and reply YES. The Coordinator then crashes before broadcasting either Commit or Abort."
              prompt="Why does TLC flag a liveness violation here—and how do production databases like Google Spanner eliminate this blocking without Three-Phase Commit (3PC)?"
              options={[
                {
                  id: 'a',
                  label: 'P1 and P2 automatically abort after an election timeout, so 2PC never blocks in practice',
                  detail: 'A PREPARED participant cannot unilaterally abort because the coordinator may have already committed P2 before crashing.',
                },
                {
                  id: 'b',
                  label: 'Production databases use 3PC over asynchronous WAN links to guarantee non-blocking safety',
                  detail: '3PC is unsafe under arbitrary network partitions because partitioned quorums can diverge.',
                },
                {
                  id: 'c',
                  label: 'P1 and P2 attach Fencing Tokens to abort messages so the crashed coordinator ignores them',
                  detail: 'Fencing tokens order stale writes at storage; they do not reveal an un-broadcast 2PC coordinator decision.',
                },
                {
                  id: 'd',
                  label: '2PC stalls because PREPARED participants cannot decide safely alone; replicating the coordinator with Paxos/Raft ensures a surviving quorum recovers the decision',
                  detail: 'Replicating the coordinator log via consensus tolerates f minority crashes while keeping 2PC atomic safety.',
                },
              ]}
              correctId="d"
              explanation="Once a participant enters PREPARED, it must obey the coordinator's decision to preserve atomicity. If the coordinator is a single machine, crashing traps participants indefinitely. By replicating the coordinator state machine via Paxos or Raft (as in Spanner and CockroachDB), a surviving majority quorum reconstructs the exact commit/abort state and unblocks participants safely."
            />
          ),
          notes: (
            <>
              <p>
                Notice how Topic 5.1 connects three pillars of production distributed systems: (1) Fencing Tokens fix
                asynchronous client pauses at storage, (2) Leader Leases show where physical clock skew breaks
                consensus reads, and (3) Consensus-replicated 2PC fixes single-coordinator blocking!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
