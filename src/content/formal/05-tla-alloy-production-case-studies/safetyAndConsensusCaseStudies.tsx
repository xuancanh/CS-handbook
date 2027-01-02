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
      <rect x="132" y="49" width="110" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="187" y="69" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Acquire (TTL 10s)
      </text>

      <rect x="250" y="49" width="400" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 2" />
      <text x="450" y="69" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        STOP-THE-WORLD GC PAUSE (12s) — process frozen after lock check!
      </text>

      <rect x="658" y="49" width="122" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="719" y="69" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Wakes: write(v1)
      </text>

      {/* Client 2 events */}
      <rect x="456" y="96" width="194" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="553" y="116" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Acquire expired -&gt; write(v2)
      </text>

      {/* Storage arrows & values */}
      <line x1="560" y1="128" x2="560" y2="140" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#lock-arr-ok)" />
      <rect x="496" y="143" width="128" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="560" y="162" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        data = v2 (valid)
      </text>

      <line x1="719" y1="81" x2="719" y2="139" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#lock-arr-err)" />
      <rect x="650" y="143" width="138" height="30" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="719" y="162" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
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

      <rect x="28" y="64" width="108" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="82" y="87" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        readIdx := cIdx
      </text>

      <line x1="136" y1="83" x2="162" y2="83" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#raft-arr)" />

      <rect x="168" y="64" width="116" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="226" y="80" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Heartbeat Quorum
      </text>
      <text x="226" y="94" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Proves no newer term!
      </text>

      <line x1="284" y1="83" x2="310" y2="83" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#raft-arr)" />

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
      <text x="545" y="85" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Old Leader L1 Lease (-ε slow)
      </text>

      <rect x="598" y="108" width="194" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="695" y="129" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        New Leader L2 (+ε fast)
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
  number: '8.1',
  title: 'Safety & Consensus Production Case Studies',
  summary:
    'Formalize and trace real-world Staff/Principal distributed correctness bugs: Distributed Lock Garbage Collection (GC) pause split-brain with Fencing Tokens, Raft Leader Read Leases vs. bounded clock drift, and Two-Phase Commit (2PC) coordinator-crash blocking.',
  status: 'ready',
  sections: [
    {
      id: 'distributed-locks-gc-fencing',
      number: '8.1.1',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {/* Capstone Key Terms Primer (Zero-External-Lookup) */}
              <div
                className="panel-box"
                style={{ padding: '0.6rem 0.75rem', borderColor: 'var(--accent-border)' }}
              >
                <div
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    color: 'var(--accent)',
                    marginBottom: '0.45rem',
                    letterSpacing: '0.02em',
                  }}
                >
                  Chapter 8 Capstone Key Terms Primer (Self-Contained Reference)
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '0.4rem 0.65rem',
                    fontSize: '0.72rem',
                    lineHeight: 1.4,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--text)' }}>Lease / TTL:</strong> time-bounded lock grant that
                    auto-expires so crashed clients cannot block peers forever.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--text)' }}>Stop-the-World GC Pause:</strong> runtime memory
                    collection freezing all app threads while real time keeps ticking.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--text)' }}>Split-Brain:</strong> two clients or leaders
                    simultaneously acting as exclusive owner, causing conflicting updates.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--text)' }}>Fencing Token:</strong> strictly increasing number
                    per lock grant; storage rejects any write with a stale token.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--text)' }}>Raft ReadIndex:</strong> 1-RTT quorum heartbeat check
                    proving leadership for linearizable reads without clock assumptions.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--text)' }}>Leader Lease:</strong> 0-RTT local read window that
                    trusts hardware clocks to expire before any new election succeeds.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--text)' }}>Bounded Clock Drift ε:</strong> max clock error vs.
                    real time (or drift rate ρ); skew above margin breaks lease safety.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--text)' }}>2PC:</strong> Two-Phase Commit atomic protocol: Phase 1
                    collects votes, Phase 2 broadcasts Commit or Abort.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--text)' }}>Participant Uncertainty:</strong> PREPARED state
                    after voting YES where a node cannot safely decide alone if the coordinator crashes.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--text)' }}>IAM Policy Diff:</strong> semantic proof checking
                    whether a refactored policy grants any new request or drops an existing one.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--text)' }}>Zelkova:</strong> AWS SMT analyzer compiling JSON
                    IAM/S3 policies into string and 32-bit IP mask formulas.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ color: 'var(--text)' }}>Stateright:</strong> Rust model checker that runs
                    real production Actor code under drops, reordering, and crashes.
                  </div>
                </div>
                <div
                  style={{
                    marginTop: '0.45rem',
                    paddingTop: '0.4rem',
                    borderTop: '1px solid var(--border)',
                    fontSize: '0.71rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.4,
                  }}
                >
                  <strong style={{ color: 'var(--text)' }}>Quick Tool Recap:</strong>{' '}
                  <strong>TLA+ / TLC</strong> models concurrent state transitions &amp; temporal safety/liveness by
                  exploring reachable interleavings · <strong>Alloy</strong> checks bounded relational graphs (cycles,
                  isolation) via SAT compilation · <strong>SMT / Z3</strong> decides formulas over infinite domains
                  (strings, regexes, 32-bit bitvectors, arithmetic).
                </div>
              </div>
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
                Welcome to the capstone synthesis chapter of Formal Methods. Rather than introducing a brand-new solver,
                this chapter brings together the three workhorse paradigms from earlier in the book—<strong>TLA+</strong>{' '}
                (a temporal logic language paired with the TLC explicit-state checker for concurrent protocols),{' '}
                <strong>Alloy</strong> (a relational logic that compiles bounded trust graphs down to SAT), and{' '}
                <strong>SMT</strong> (Satisfiability Modulo Theories solvers such as Z3 that reason over unbounded
                strings and fixed-width bitvectors)—and applies them to real Staff- and Principal-level outages.
              </p>
              <p>
                Trace the timeline diagram step by step from left to right. At <code>t = 0 s</code>, Client 1 obtains a
                10-second lease from a strongly consistent lock manager. At <code>t = 2 s</code>, right after checking
                that its lease is still valid, Client 1 enters a 12-second stop-the-world garbage collection pause that
                freezes every thread—including any background heartbeat thread. At <code>t = 10 s</code> the lock
                service rightly expires the silent lease, and by <code>t = 11 s</code> Client 2 acquires ownership and
                commits <code>v2</code> to storage. When Client 1 finally resumes at <code>t = 14 s</code>, it has no
                idea twelve seconds elapsed and sends its queued <code>write(v1)</code>, silently clobbering{' '}
                <code>v2</code>.
              </p>
              <Callout kind="pitfall" title="Lease-Only Locking Without Storage Verification">
                Even a perfectly linearizable lock service (ZooKeeper, etcd, or Consul) only guarantees that two clients
                never hold a <em>non-expired</em> lease at the same instant. It cannot reach out and cancel an already
                queued TCP packet leaving a paused process after expiry. The next slide shows how moving a single
                monotonic check into the storage layer closes this time-of-check-to-time-of-use gap permanently.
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
                Walk through the five rows of the <code>StateTrace</code> above to watch how a single integer turns an
                unfixable client-side timing bug into a crisp storage-layer invariant. At <code>Init</code>, the lock
                service sequencer starts at <code>nextToken = 1</code> while the storage server records{' '}
                <code>lastAppliedToken = 0</code>. During <code>Acquire(C1)</code>, Client 1 receives token{' '}
                <code>1</code> and then stalls in a garbage collection pause. Once its lease expires,{' '}
                <code>Expire &amp; Acquire(C2)</code> increments the sequencer and hands Client 2 the strictly larger
                token <code>2</code>.
              </p>
              <p>
                In step four, <code>Write(C2, &quot;v2&quot;, 2)</code> reaches storage, passes the guard{' '}
                <code>2 &gt; 0</code>, updates <code>storageVal</code> to <code>&quot;v2&quot;</code>, and atomically
                advances <code>lastAppliedToken</code> to <code>2</code>. When Client 1 finally wakes and transmits{' '}
                <code>StaleWrite(C1, &quot;v1&quot;, 1)</code>, storage evaluates <code>1 &gt; 2</code>, sees false,
                and drops the write without ever consulting the lock service. In TLA+, modeling <code>GCPause</code> as
                an unconstrained delay between acquiring a lock and sending the write causes TLC to immediately catch
                any design that omits <code>lastAppliedToken</code>.
              </p>
              <Callout kind="invariant" title="Fencing Token Safety Proof">
                A storage engine must reject any mutation carrying token{' '}
                <MathFormula tex="t \le \text{lastAppliedToken}" />. In production, tokens come from a consensus-backed
                monotonic counter such as ZooKeeper&apos;s <code>zxid</code> or <code>etcd</code>&apos;s{' '}
                <code>revision</code>, and <code>lastAppliedToken</code> must be updated atomically inside the same
                row, object, or partition transaction as the data mutation itself.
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
      number: '8.1.2',
      title: 'Raft Leader Read Leases vs. Bounded Clock Drift',
      depth: 'internals',
      summary:
        'Compare Raft ReadIndex quorum checks against local Leader Read Leases, derive the exact clock-skew inequality bounding linearizable read safety, and test edge cases under virtualization freezes.',
      prerequisites: ['Section 8.1.1 (Asynchrony & Split-Brain Traces)'],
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
                In Raft, winning an election once does not entitle a leader to answer reads from local memory forever.
                If a network partition isolates the old leader on the minority side, a majority quorum can elect a new
                leader in a higher term and commit newer writes without the old leader noticing. Compare the two panels
                above to see the classic latency-versus-assumption trade-off documented in Diego Ongaro&apos;s Raft
                dissertation (Section 6.4).
              </p>
              <p>
                Panel A illustrates <strong>ReadIndex</strong>. When a read arrives, the leader snapshots its current{' '}
                <code>commitIndex</code> into <code>readIdx</code>, sends a lightweight heartbeat to a majority quorum,
                and waits for replies. By quorum intersection, at least one responder belongs to any newer leader&apos;s
                quorum and would have already bumped its term—so receiving a majority of acks proves leadership with zero
                clock assumptions, even under arbitrary VM freezes or NTP jumps, at the cost of one network round-trip.
                Panel B illustrates a <strong>Leader Read Lease</strong>: it eliminates that round-trip by serving
                reads locally while the leader believes its lease is active, but the overlap band on the right reveals
                the price—if the old leader&apos;s clock runs slow while a follower&apos;s clock runs fast, both leaders
                can serve conflicting linearizable reads at the exact same instant.
              </p>
              <Callout kind="production" title="Production Rule: etcd & TiKV Default vs. LeaseRead">
                <code>etcd</code> defaults to <code>ReadIndex</code> because cloud Virtual Machines experience arbitrary
                hypervisor scheduling pauses that violate clock assumptions. High-throughput engines such as TiKV offer
                optional lease reads only for operators willing to monitor clock drift strictly and accept the
                calibrated synchrony risk.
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
                Step through the four derivation lines carefully, because every single factor reflects a physical
                adversary. First, a follower starts an election only after its local clock advances by{' '}
                <code>electionTimeout</code> (<MathFormula tex="\Delta_{\text{elec}}" />). If that follower&apos;s
                quartz oscillator runs fast by rate <MathFormula tex="(1 + \rho)" />, the earliest real wall-clock time
                it can elect a new leader is <MathFormula tex="\Delta_{\text{elec}} / (1 + \rho)" />. Second, if the
                old leader&apos;s clock runs slow by the same relative bound and its last heartbeat round-trip took up
                to <MathFormula tex="\text{RTT}_{\max}" />, its local lease can linger up to{' '}
                <MathFormula tex="\Delta_{\text{lease}}(1 + \rho) + \text{RTT}_{\max}" /> in real time.
              </p>
              <p>
                Step three combines those two extremes into the non-overlap inequality: the old lease must expire
                strictly before the earliest possible new election. Step four expresses the same condition in absolute
                uncertainty form—whenever every node&apos;s clock is guaranteed within{' '}
                <MathFormula tex="\pm \varepsilon" /> of real time (as in Google Spanner&apos;s TrueTime), the margin
                between lease expiry and follower election must exceed <MathFormula tex="2\varepsilon" />. When
                encoding this protocol in TLA+, always maintain a separate global <code>realTime</code> variable and
                skewed per-node <code>nodeClock[s]</code> values; collapsing both into a single shared{' '}
                <code>now</code> hides the exact dual-leader bug you wanted TLC to discover.
              </p>
              <Callout kind="invariant" title="Never Trust Monotonicity Assumptions Blindly">
                Always measure local lease durations with monotonic counters (<code>CLOCK_MONOTONIC_RAW</code>) rather
                than wall-clock <code>CLOCK_REALTIME</code> so NTP backward jumps cannot extend a lease. Remember also
                that hypervisor live migration can pause <em>even</em> monotonic clocks across VM snapshots!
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
          tag: 'Retrieval Check · Section 8.1.1–8.1.2',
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
                When checking a Leader Read Lease margin, always add the worst-case skew magnitudes on both sides rather
                than inspecting each node alone. Here the nominal gap is only{' '}
                <MathFormula tex="500 - 400 = 100\text{ ms}" />, while Leader L1 runs{' '}
                <MathFormula tex="-70\text{ ms}" /> slow and Follower F2 runs <MathFormula tex="+60\text{ ms}" /> fast—a
                combined divergence of <MathFormula tex="130\text{ ms}" />. At real{' '}
                <MathFormula tex="t = 440\text{ ms}" />, F2 believes 500 ms have passed and elects L2, whereas L1 waits
                until real <MathFormula tex="t = 470\text{ ms}" /> to expire its lease. That 30 ms overlap lets L1 serve
                stale local reads with no GC pause required, and fencing tokens cannot stop it because local reads
                never touch L2&apos;s storage path.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'two-phase-commit-blocking',
      number: '8.1.3',
      title: 'Two-Phase Commit (2PC) Coordinator-Crash Blocking States',
      depth: 'internals',
      summary:
        'Model Two-Phase Commit (2PC) in TLA+-style state transitions, trace the exact coordinator-crash blocking state where participants hold locks indefinitely, and evaluate Paxos/Raft-replicated coordinators vs. Three-Phase Commit (3PC).',
      prerequisites: ['Section 8.1.2 (Quorum Consensus & Failure Models)'],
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
                Follow the sequence diagram from top to bottom to see why Two-Phase Commit (2PC) separates{' '}
                <em>safety</em> from <em>liveness</em> so starkly. In Phase 1, the Coordinator sends{' '}
                <code>Prepare(tx=42)</code> to both participants. Once Participant 1 and Participant 2 flush{' '}
                <code>PREPARED</code> to their durable Write-Ahead Logs (WAL) and reply <code>Vote YES</code>, they
                have entered a binding promise: they guarantee they can commit if told to, and they surrender the right
                to decide unilaterally.
              </p>
              <p>
                The red fault steps expose the trap. If the Coordinator crashes before broadcasting{' '}
                <code>COMMIT</code> or <code>ABORT</code>, P1 and P2 can ask each other for status, only to discover
                that both are stuck in <code>PREPARED</code>. In Leslie Lamport&apos;s classic{' '}
                <code>TwoPhase.tla</code> specification, the safety invariant <code>[]Consistent</code> (meaning no
                participant is ever <code>committed</code> while another is <code>aborted</code>) still holds—precisely
                because the protocol refuses to guess—yet the liveness property <code>&lt;&gt;(AllDecided)</code> fails
                whenever the Coordinator stays down.
              </p>
              <Callout kind="production" title="2PC + Consensus = Non-Blocking Atomic Commit in Practice">
                Rather than swapping 2PC for Three-Phase Commit (3PC), which can split-brain during asynchronous
                network partitions, systems like Google Spanner and CockroachDB replicate each shard&apos;s Coordinator
                WAL across a Raft or Paxos group. When the leader Coordinator crashes, a surviving majority quorum
                elects a new Coordinator carrying the exact committed or aborted decision, unblocking participants
                without sacrificing atomicity.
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
          id: 'twopc-participant-uncertainty-trace',
          title: 'Worked Crash-Blocking Trace: Why Participant A Cannot Safely Time Out Alone',
          subtitle:
            'Two indistinguishable global histories after Participant A votes YES and the Coordinator crashes before delivering the final decision',
          tag: 'Worked Trace · Participant Uncertainty',
          fragments: 2,
          takeaway:
            'After flushing PREPARED to disk and voting YES, Participant A sees the exact same local trace whether the Coordinator already committed Participant B or died before deciding—forcing A to block until recovery.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="2-Participant Worked Trace: Participant A Enters the Uncertainty Window"
                columns={['TLA+ State Variable', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: 'Init',
                    summary: 'Coordinator and Participants A, B begin transaction tx=42 in working state.',
                    state: {
                      tmState: 'init',
                      rmState_A: 'working',
                      rmState_B: 'working',
                      A_knows: 'no decision yet',
                      safeTimeout_A: 'ABORT (ok before YES)',
                    },
                  },
                  {
                    label: 'Prepare(tx=42)',
                    summary: 'Coordinator sends Prepare to A and B. Neither has promised to commit yet.',
                    state: {
                      tmState: 'waiting',
                      rmState_A: 'working',
                      rmState_B: 'working',
                      A_knows: 'Prepare received',
                      safeTimeout_A: 'ABORT (still safe!)',
                    },
                  },
                  {
                    label: 'A Votes YES',
                    summary: 'Participant A flushes PREPARED to its WAL and sends Vote YES. Authority surrendered.',
                    status: 'fault',
                    state: {
                      tmState: 'waiting',
                      rmState_A: 'PREPARED (locks held)',
                      rmState_B: 'PREPARED (or unknown)',
                      A_knows: 'waiting for decision',
                      safeTimeout_A: 'NONE — must wait!',
                    },
                  },
                  {
                    label: 'Coordinator Crashes',
                    summary: 'No COMMIT or ABORT packet reaches A. Messages from B are also unreachable.',
                    status: 'fault',
                    state: {
                      tmState: 'CRASHED (hidden!)',
                      rmState_A: 'PREPARED (blocked)',
                      rmState_B: 'COMMITTED or ABORTED?',
                      A_knows: 'no decision received',
                      safeTimeout_A: 'UNSAFE to guess!',
                    },
                  },
                  {
                    label: 'A Queries Timeout',
                    summary: 'From A’s local state alone, History 1 (B committed) and History 2 (Abort) look identical!',
                    status: 'fault',
                    state: {
                      tmState: 'UNKNOWN',
                      rmState_A: 'PREPARED (holds locks)',
                      rmState_B: '??? (indistinguishable)',
                      A_knows: 'still only YES sent',
                      safeTimeout_A: 'BLOCK until recovery',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">History 1: Unilateral ABORT Breaks Atomicity</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Before crashing, the Coordinator received <code>YES</code> from both A and B, logged{' '}
                      <code>COMMIT</code>, and delivered <code>COMMIT</code> to B—then died before reaching A. If A
                      times out and aborts unilaterally, <strong>B committed while A aborted</strong> (corrupt ledger!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">History 2: Unilateral COMMIT Breaks Atomicity</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Alternatively, B voted <code>NO</code> (or never flushed <code>PREPARED</code>) and the Coordinator
                      logged <code>ABORT</code> and notified B—then died before reaching A. If A times out and commits
                      unilaterally, <strong>A committed while B aborted</strong> (equally corrupt!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever a distributed systems problem feels abstract, write down two indistinguishable histories from a
                single node&apos;s point of view—the exact proof technique formalized in model checking and FLP
                impossibility arguments. Step through the <code>StateTrace</code> above while putting yourself strictly
                inside Participant A&apos;s shoes. During <code>Init</code> and <code>Prepare(tx=42)</code>, A has not
                sent <code>Vote YES</code> yet, so timing out and aborting is completely safe: the Coordinator can never
                commit without A&apos;s affirmative vote.
              </p>
              <p>
                The moment step three completes—<code>A Votes YES</code> and flushes <code>PREPARED</code> to its
                Write-Ahead Log—everything flips. After the Coordinator crashes in step four, A receives silence. Look at
                the two highlight boxes below the trace: in History 1, the Coordinator already committed Participant B
                before dying, so A timing out to <code>ABORT</code> creates a torn transaction. In History 2, the
                Coordinator already aborted Participant B, so A timing out to <code>COMMIT</code> creates the mirror
                torn transaction. Because both histories produce the exact same bytes on A&apos;s disk and network
                socket, no clever timeout value can fix single-coordinator 2PC; only replicating the Coordinator&apos;s
                log with Raft or Paxos eliminates that single point of silence.
              </p>
            </>
          ),
          terms: ['Two-Phase Commit (2PC)', 'Participant Uncertainty', 'Prepared (Uncertain) State'],
          references: [
            {
              label: 'Notes on Data Base Operating Systems',
              authors: 'Jim Gray',
              venue: 'Operating Systems: An Advanced Course (Springer LNCS 60)',
              year: 1978,
            },
            {
              label: 'Specifying Systems (TwoPhase.tla & Consensus Refinement)',
              authors: 'Leslie Lamport',
              venue: 'Addison-Wesley',
              year: 2002,
            },
          ],
        },
        {
          id: 'check-twopc-blocking',
          title: 'Diagnostic Check: Two-Phase Commit (2PC) & Coordinator Failure',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 8.1.3',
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
                This check ties together every piece of Topic 8.1. First, option (d) captures both the failure mode and
                the production fix: once P1 and P2 flush <code>PREPARED</code> and vote <code>YES</code>, neither can
                safely guess Commit or Abort on its own without risking a torn transaction, so TLC flags a liveness
                violation whenever the single Coordinator crashes permanently. Option (a) breaks atomicity when the
                Coordinator committed one side before dying; option (b) ignores that Three-Phase Commit (3PC) can
                split-brain under asynchronous network partitions; and option (c) misapplies fencing tokens, which
                order stale writes at storage rather than recovering a lost Coordinator decision.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
