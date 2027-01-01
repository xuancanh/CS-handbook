import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function EliminationSymmetrySvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Treiber stack single-CAS hotspot bottleneck versus side-array elimination cancelling push and pop without touching top"
    >
      <defs>
        <marker id="el-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="el-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Single CAS Hotspot */}
      <rect x="12" y="10" width="388" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="30" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        A. Treiber Stack: Single CAS Hotspot Collapse
      </text>

      {['T0 push(11)', 'T1 pop()', 'T2 push(42)', 'T3 pop()'].map((lbl, idx) => (
        <g key={lbl} transform={`translate(26, ${46 + idx * 32})`}>
          <rect x="0" y="0" width="110" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="55" y="15" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {lbl}
          </text>
          <path d="M 114 12 L 154 12" stroke="var(--danger)" strokeWidth="1.4" markerEnd="url(#el-arr-danger)" />
          <rect x="160" y="0" width="112" height="24" rx="4" fill={idx === 0 ? 'var(--ok-soft)' : 'var(--danger-soft)'} stroke={idx === 0 ? 'var(--ok)' : 'var(--danger-border)'} />
          <text x="216" y="15" textAnchor="middle" fontSize="7.8" fontWeight="650" fontFamily="var(--font-mono)" fill={idx === 0 ? 'var(--ok)' : 'var(--danger)'}>
            {idx === 0 ? 'CAS WINS' : 'CAS FAILS'}
          </text>
        </g>
      ))}

      <rect x="308" y="46" width="78" height="120" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="347" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        top
      </text>
      <text x="347" y="114" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 line
      </text>
      <text x="347" y="130" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        RFO ping
      </text>

      <rect x="26" y="178" width="360" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="206" y="195" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        At 64 cores: 1 op / cache-RTT, 63 wasted RFO invalidations
      </text>

      {/* Right: Elimination Backoff Array */}
      <rect x="416" y="10" width="412" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="430" y="30" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        B. Elimination Backoff: Opposite Ops Cancel Off-Path
      </text>

      {/* Top box unchanged */}
      <rect x="432" y="44" width="120" height="122" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="492" y="64" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        stack-&gt;top
      </text>
      <text x="492" y="84" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        T0 push(11)
      </text>
      <text x="492" y="100" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        only 1 hits top
      </text>
      <text x="492" y="128" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Others back off
      </text>
      <text x="492" y="144" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        to collision[]
      </text>

      {/* Side array slots */}
      <rect x="572" y="44" width="242" height="56" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="693" y="61" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        collision[2] (64 B padded)
      </text>
      <text x="693" y="77" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        T2 push(42) &lt;--&gt; T1 pop()
      </text>
      <text x="693" y="92" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        pop returns 42 · top untouched!
      </text>

      <rect x="572" y="110" width="242" height="56" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="693" y="127" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        collision[5] (disjoint cache line)
      </text>
      <text x="693" y="143" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        T3 pop() &lt;--&gt; T4 push(99)
      </text>
      <text x="693" y="158" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        pop returns 99 in parallel!
      </text>

      <rect x="432" y="178" width="382" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="623" y="195" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        push(x) linearizes just before pop() at side-slot swap!
      </text>
    </svg>
  );
}

function FastSlowHelpingSvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Kogan-Petrank Fast-Path Slow-Path wait-free construction with cache-padded state announcement array and periodic peer helping"
    >
      <defs>
        <marker id="wf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Step 1: Fast Path */}
      <rect x="12" y="12" width="244" height="188" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="134" y="32" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        1. Lock-Free Fast Path
      </text>
      <rect x="26" y="46" width="216" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="134" y="65" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        try 1..MAX_FAST_TRIES CAS
      </text>
      <text x="134" y="81" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ~98% ops finish w/o helping
      </text>
      <rect x="26" y="102" width="216" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="134" y="120" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        If CAS fails K times:
      </text>
      <text x="134" y="136" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Escalate to Slow Path
      </text>
      <text x="134" y="176" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Every K ops: check help()
      </text>

      {/* Step 2: Padded Announcement Array */}
      <rect x="282" y="12" width="276" height="188" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="420" y="32" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        2. Padded state[] Array
      </text>
      {[
        { tid: 'state[0] (64 B)', txt: 'NULL (idle)', tone: 'normal' },
        { tid: 'state[1] (64 B)', txt: 'NULL (idle)', tone: 'normal' },
        { tid: 'state[3] (64 B)', txt: '{phase:42, PUSH(X)}', tone: 'warn' },
      ].map((slot, idx) => (
        <g key={slot.tid} transform={`translate(296, ${46 + idx * 46})`}>
          <rect
            x="0"
            y="0"
            width="248"
            height="36"
            rx="5"
            fill={slot.tone === 'warn' ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
            stroke={slot.tone === 'warn' ? 'var(--warn)' : 'var(--border-strong)'}
          />
          <text x="12" y="15" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {slot.tid}
          </text>
          <text x="12" y="29" fontSize="7.6" fontFamily="var(--font-mono)" fill={slot.tone === 'warn' ? 'var(--warn)' : 'var(--text-muted)'}>
            {slot.txt}
          </text>
        </g>
      ))}
      <text x="420" y="188" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        alignas(64) prevents cross-core RFO thrashing
      </text>

      {/* Step 3: Timnat-Petrank Helping */}
      <rect x="584" y="12" width="244" height="188" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="706" y="32" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        3. Bounded Peer Helping
      </text>
      <rect x="598" y="46" width="216" height="46" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="706" y="65" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Peer T0 sees phase=42
      </text>
      <text x="706" y="81" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Helps oldest pending phase
      </text>
      <rect x="598" y="102" width="216" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="706" y="121" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        CAS(&amp;desc-&gt;pending, 1, 0)
      </text>
      <text x="706" y="137" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Exactly 1 helper commits op!
      </text>
      <text x="706" y="176" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        O(N) worst-case bound!
      </text>

      <path d="M 256 122 L 280 122" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#wf-arr)" />
      <path d="M 558 122 L 582 122" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#wf-arr)" />
    </svg>
  );
}

const ELIM_STACK_CODE = `struct alignas(64) ThreadInfo {
  int op;        // PUSH = 1, POP = 2
  int val;       // payload if PUSH
  atomic<int> state; // WAITING, BUSY, DONE
};
alignas(64) atomic<ThreadInfo*> collision[NUM_SLOTS];

bool try_collision(ThreadInfo* my, int slot) {
  ThreadInfo* peer = collision[slot].load(acquire);
  if (peer == nullptr) {
    // Offer self in empty slot, spin briefly for inverse op
    if (!collision[slot].compare_exchange_strong(peer, my, acq_rel))
      return false;
    spin_backoff(ELIM_WAIT_CYCLES);
    if (my->state.load(acquire) == DONE) return true; // Paired!
    // Timeout: retract offer before falling back to top
    if (collision[slot].compare_exchange_strong(my, nullptr, acq_rel))
      return false;
    return (my->state.load(acquire) == DONE); // Last-instant pair!
  }
  // Found waiting peer: check inverse operation (PUSH <-> POP)
  if (peer->op != my->op &&
      collision[slot].compare_exchange_strong(peer, nullptr, acq_rel)) {
    int expected = WAITING;
    if (peer->state.compare_exchange_strong(expected, DONE, acq_rel)) {
      if (my->op == POP) my->val = peer->val; // Linearize PUSH->POP!
      else peer->val = my->val;
      return true;
    }
  }
  return false;
}`;

const MCAS_CODE = `struct MCASDesc {
  int count;
  atomic<int> status; // UNDECIDED (0), SUCCEEDED (1), FAILED (2)
  Word* addr[K];      // Strictly sorted by virtual address!
  Word  expected[K];
  Word  new_val[K];
};

bool mcas_help(MCASDesc* d) {
  int phase1_status = SUCCEEDED;
  for (int i = 0; i < d->count; i++) {
    Word cur = ccas_install(d->addr[i], d->expected[i], tag_desc(d), &d->status);
    if (is_desc(cur) && untag(cur) != d) {
      mcas_help(untag(cur)); // Help conflicting MCAS first!
      i--; continue;
    }
    if (cur != d->expected[i] && cur != tag_desc(d)) {
      phase1_status = FAILED; break;
    }
  }
  // Linearization Point: exactly ONE status transition
  int exp = UNDECIDED;
  d->status.compare_exchange_strong(exp, phase1_status, seq_cst);
  bool ok = (d->status.load(acquire) == SUCCEEDED);
  for (int i = 0; i < d->count; i++) // Phase 3: restore values
    CAS(d->addr[i], tag_desc(d), ok ? d->new_val[i] : d->expected[i]);
  return ok;
}`;

export const eliminationAndWaitFreeConstructionsTopic: Topic = {
  id: 'elimination-wait-free-constructions',
  number: '6.1',
  title: 'Elimination Symmetry, Multi-Word CAS & Wait-Free Helping',
  summary:
    'Bypassing single-CAS hotspot collapse with off-path Elimination arrays and Combining Trees, building Multi-Word K-CAS (MCAS) from single-word CAS, and bounding tail latency via Kogan–Petrank Fast-Path/Slow-Path wait-free helping without global cache-line thrashing.',
  status: 'ready',
  sections: [
    {
      id: 'hotspot-collapse-and-elimination-symmetry',
      number: '6.1.1',
      title: 'Single-Hotspot Collapse, Combining Trees & Elimination Symmetry',
      depth: 'concept',
      summary:
        'Why Treiber stacks suffer retrograde scaling on one CAS line, how Combining Trees aggregate identical operations, and why inverse push+pop pairs cancel cleanly on a side elimination array.',
      prerequisites: [
        'Chapter 1: Linearizability, Wait-Free vs. Lock-Free, and CAS Consensus Number ∞',
        'Chapter 3: Universal Scalability Law (β coherence penalty) & Flat Combining',
        'Chapter 5: Treiber Lock-Free Stack & CAS retry loops',
      ],
      terms: [
        'Elimination Array',
        'Symmetric Cancellation',
        'Combining Tree',
        'Diffracting Tree',
        'Retrograde Scaling',
      ],
      slides: [
        {
          id: 'treiber-hotspot-collapse',
          title: 'Why Single-Word Lock-Free Stacks Collapse Under Load',
          subtitle: 'Every push and pop fighting over a single 64-byte cache line creates an RFO ceiling',
          tag: 'Concept · Contention Physics',
          fragments: 3,
          takeaway:
            'A Treiber stack is lock-free, yet at 32–128 cores every operation serializes on the single top cache line—degrading throughput below 1-core speed under Gunther’s β coherence penalty.',
          visual: (
            <div className="lab-card">
              <EliminationSymmetrySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">1. The Treiber Bottleneck</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In Chapter 5’s Treiber Stack, every <code>push()</code> and <code>pop()</code> must{' '}
                      <code>CAS(&amp;top)</code>. Hardware cache coherence grants exclusive <code>M</code> ownership to{' '}
                      <strong>one core at a time</strong>—every other core suffers an RFO invalidation and retries.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">2. Elimination Insight</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Think of a stack algebraically: if Thread A calls <code>push(42)</code> and concurrent Thread B
                      calls <code>pop()</code>, executing <code>push(42)</code> immediately followed by{' '}
                      <code>pop()</code> leaves the stack’s state <strong>completely unchanged</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">3. Horizontal Scaling</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      By routing failed <code>top</code> contenders to a randomized, cache-padded{' '}
                      <code>collision[slot]</code> array, disjoint <code>(push, pop)</code> pairs exchange payloads
                      in parallel across independent cache lines—never touching <code>top</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Chapter 5 introduced the Treiber Lock-Free Stack as our canonical lock-free structure: one{' '}
                <code>CAS(&amp;top, old, node)</code> linearizes every update. That simplicity is deceptive at high core
                counts. Under Gunther’s Universal Scalability Law (Chapter 3), a single contended cache line incurs cross-socket
                Read-For-Ownership (RFO) transfers (<span className="mono">~50–120 ns</span> per transition). With 64
                cores hammering <code>top</code>, 63 cores fail CAS per round-trip and spin—burning interconnect bandwidth
                while aggregate throughput actually <em>drops</em> as you add cores.
              </p>
              <Callout kind="invariant" title="Why Elimination Preserves Linearizability">
                Suppose <code>T2: push(42)</code> overlaps in real time with <code>T1: pop()</code>, and they rendezvous
                at <code>collision[2]</code> where <code>T1</code> claims <code>42</code>. Choose the shared{' '}
                <strong>linearization point</strong> at that exact swap instant, ordering <code>push(42)</code>{' '}
                immediately before <code>pop()</code>. In the sequential specification of a LIFO stack, pushing{' '}
                <code>42</code> and immediately popping returns <code>42</code> and leaves the rest of the stack
                identical—without ever modifying <code>stack-&gt;top</code>!
              </Callout>
            </>
          ),
        },
        {
          id: 'combining-trees-vs-elimination',
          title: 'Combining Trees vs. Elimination Symmetry: Algebraic Cancellation',
          subtitle: 'Same-operation aggregation (Fetch-and-Add) vs. inverse-operation annihilation (Stack Push/Pop)',
          tag: 'Theory · Algebraic Concurrency',
          fragments: 2,
          takeaway:
            'Combining Trees aggregate identical associative ops (e.g., increments) up a tree to cut root traffic, whereas Elimination annihilates inverse ops (push + pop) off-path in O(1) without traversing any shared root.',
          visual: (
            <div className="lab-card">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Combining &amp; Diffracting Trees</div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 0.45rem 0' }}>
                      Introduced by Yew, Tzeng &amp; Lawrie (1987) and refined into lock-free{' '}
                      <strong>Diffracting Trees</strong> (Shavit &amp; Touitou, 1995):
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Pairs same-type ops:</strong> Two concurrent <code>FAA(+1)</code> arriving at a tree node
                        merge into a single <code>FAA(+2)</code> sent upward; the parent returns base <code>v</code>,
                        and the node splits it into <code>v</code> and <code>v+1</code>.
                      </li>
                      <li>
                        <strong>Throughput:</strong> Reduces root contention from <MathFormula tex="O(N)" /> to{' '}
                        <MathFormula tex="O(1)" /> at the cost of <MathFormula tex="O(\log N)" /> tree-hop latency.
                      </li>
                      <li>
                        <strong>Limitation:</strong> Works naturally for associative reductions (counters, barriers), not
                        arbitrary LIFO payloads unless paired with a flat combiner (Ch 3).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Elimination Symmetry (Shavit &amp; Touitou / Hendler et al.)
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 0.45rem 0' }}>
                      Opposite-semantics operations annihilate directly at a local rendezvous prism:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Inverse algebra:</strong> <MathFormula tex="\text{pop}(\text{push}(S, x)) = (x, S)" />{' '}
                        for any stack state <MathFormula tex="S" />! Neither thread needs to know what{' '}
                        <code>top</code> currently holds.
                      </li>
                      <li>
                        <strong>Why not queues?</strong> In a FIFO queue, <code>enqueue(x)</code> +{' '}
                        <code>dequeue()</code> only cancel when the queue is <em>empty</em>; if older items exist, FIFO
                        forbids returning the brand-new <code>x</code>! (Stacks/bags allow LIFO/unordered cancellation.)
                      </li>
                      <li>
                        <strong>Asymmetric caveat:</strong> <code>push + push</code> cannot cancel—90% push workloads
                        still hit <code>top</code>.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Understanding the algebraic distinction between <strong>Combining</strong> and{' '}
                <strong>Elimination</strong> prevents a classic architecture mistake:
              </p>
              <ul>
                <li>
                  <strong>Why Elimination fails for non-empty FIFO queues:</strong> Suppose a FIFO queue already holds{' '}
                  <code>[A, B]</code>. If <code>T1</code> calls <code>enqueue(C)</code> and <code>T2</code> calls{' '}
                  <code>dequeue()</code> concurrently, linearizability requires <code>T2</code> to return{' '}
                  <code>A</code> (not <code>C</code>!), because <code>A</code> was enqueued strictly before{' '}
                  <code>dequeue()</code> began. Thus, standard FIFO queues cannot use simple <code>enqueue+dequeue</code>{' '}
                  elimination when non-empty; they use <code>FAA</code> ticket arrays (<code>LCRQ</code>/<code>FAAArrayQueue</code>{' '}
                  in Ch 5) or combining instead.
                </li>
                <li>
                  <strong>Why Stacks &amp; Pools excel with Elimination:</strong> In a LIFO stack, if{' '}
                  <code>push(C)</code> and <code>pop()</code> overlap in real time, <code>C</code> is legitimately the
                  most recently pushed item at the instant both linearize—so returning <code>C</code> is always legal
                  regardless of how deep the underlying stack is!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-elimination-symmetry',
          title: 'Concept Check: Elimination Linearizability & FIFO vs. LIFO',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          takeaway:
            'Elimination requires inverse operations whose sequential composition is state-independent; LIFO stacks satisfy this for any stack depth, whereas FIFO queues only satisfy it when empty.',
          visual: (
            <CheckQuestion
              scenario="A systems team replaces a contended MPMC FIFO queue (currently holding 10,000 queued jobs) with a side-array Elimination layer modeled on Hendler–Shavit–Yerushalmi so concurrent enqueue(J_new) and dequeue() threads swap J_new directly without touching head/tail."
              prompt="Which formal correctness axiom does this FIFO elimination optimization violate?"
              options={[
                {
                  id: 'a',
                  label: 'Lock-freedom: side-array swaps use a spin timeout that turns the queue blocking',
                  detail: 'Timeout loops wait forever if the partner thread is preempted by CFS.',
                },
                {
                  id: 'b',
                  label: 'Linearizability (FIFO order): dequeue() returns brand-new J_new before 10,000 older jobs',
                  detail: 'Real-time precedence requires returning the oldest item enqueued before dequeue() began.',
                },
                {
                  id: 'c',
                  label: 'Herlihy Consensus Hierarchy: side-array elimination only has Consensus Number 2',
                  detail: 'Swap slots cannot implement consensus among more than 2 threads.',
                },
                {
                  id: 'd',
                  label: 'SC-DRF: exchanging a pointer through a side slot introduces a C++20 data race',
                  detail: 'Acquire/release CAS on a side slot fails to establish Happens-Before.',
                },
              ]}
              correctId="b"
              explanation="In a FIFO queue with 10,000 older jobs already committed before dequeue() starts, Linearizability mandates that dequeue() must return the oldest head job—never a brand-new job J_new whose enqueue() started concurrently! That is why elimination works naturally for LIFO stacks (where J_new is legitimately at the top at the joint linearization instant) and unordered bags, whereas FIFO queues require Fetch-and-Add rings (LCRQ/FAAArrayQueue) or Combining."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Chapter 1’s Real-Time Precedence Rule Settles This:</strong> Look carefully at the scenario:
                10,000 older <code>enqueue()</code> calls already <em>completed</em> before <code>dequeue()</code> was
                even invoked. By Linearizability’s real-time precedence axiom (<code>op₁ ≺_H op₂</code>), every valid
                sequential witness must place those 10,000 enqueues ahead of <code>dequeue()</code>—so returning{' '}
                <code>J_new</code> violates FIFO correctness (Option B).
              </p>
              <p>
                Options A, C, and D misidentify the bug: the spin timeout falls back to the main queue (staying
                lock-free), a 2-thread swap slot works without solving <code>N</code>-thread consensus, and{' '}
                <code>acquire/release</code> CAS establishes valid Happens-Before. Only LIFO stacks (or unordered bags)
                allow an overlapping <code>push(J_new)</code> to linearize at the top immediately before <code>pop()</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'elimination-mcas-and-wait-free-helping',
      number: '6.1.2',
      title: 'Elimination Stack, Multi-Word K-CAS (MCAS) & Fast-Path Wait-Freedom',
      depth: 'mechanism',
      summary:
        'Implementing the Hendler–Shavit–Yerushalmi Elimination Backoff Stack, building atomic K-word CAS (MCAS) out of single-word CAS descriptors, and guaranteeing O(N) wait-free bounds via Kogan–Petrank Fast-Path/Slow-Path without array cache-line thrashing.',
      prerequisites: [
        'Section 6.1.1 (Treiber hotspot collapse & elimination symmetry)',
        'Chapter 2 (seq_cst / acq_rel Happens-Before)',
        'Chapter 5 (Hazard Pointers / EBR for descriptor reclamation)',
      ],
      terms: [
        'Elimination Backoff Stack',
        'Multi-Word K-CAS (MCAS)',
        'CCAS (Conditional CAS)',
        'Fast-Path / Slow-Path',
        'Helping Invariant',
        'Announcement Array False Sharing',
      ],
      slides: [
        {
          id: 'hendler-elimination-backoff-stack',
          title: 'The Elimination Backoff Stack (Hendler, Shavit, Yerushalmi — SPAA 2004)',
          subtitle: 'Two-level protocol: try Treiber top first, then collide on a padded side array with bounded spin',
          tag: 'Mechanism · SPAA 2004',
          takeaway:
            'Every thread tries CAS(&top) once; on contention, it enters the elimination layer using a single-writer ThreadInfo slot and collision[] pointers—falling back to top if no inverse op matches within a bounded spin.',
          visual: (
            <CodeWalkthrough
              title="Elimination Layer Protocol (Hendler–Shavit–Yerushalmi)"
              filename="elim_stack.c"
              language="c"
              code={ELIM_STACK_CODE}
              steps={[
                {
                  title: '1. Cache-padded ThreadInfo & collision[] slots',
                  lines: [1, 2, 3, 4, 5, 6],
                  tag: 'Layout',
                  explanation:
                    'Each thread owns an alignas(64) ThreadInfo descriptor, and collision[] slots are spaced onto separate 64 B cache lines so disjoint pairs never false-share.',
                },
                {
                  title: '2. Passive offer & bounded spin on an empty slot',
                  lines: [8, 9, 10, 11, 12, 13, 14, 15],
                  tag: 'Offer Path',
                  explanation:
                    'If collision[slot] is NULL, the thread publishes its ThreadInfo* and spins briefly. If a partner claims it (state == DONE), elimination succeeded! On timeout, it CAS-retracts its pointer from collision[slot] (and checks DONE once more in case a partner raced right at timeout).',
                },
                {
                  title: '3. Active matching on an occupied slot',
                  lines: [19, 20, 21, 22, 23, 24, 25, 26],
                  tag: 'Match & Linearize',
                  explanation:
                    'If collision[slot] holds an opposite op (PUSH vs POP), the active collider atomically pops the slot pointer (CAS peer->NULL) and transitions peer->state from WAITING to DONE. That single state CAS linearizes both ops!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Adaptive Backoff &amp; Range Sizing:</strong> How large should the active slice of{' '}
                <code>collision[0..range-1]</code> be? If <code>range</code> is too wide (e.g., 64 slots for 4 threads),
                threads miss each other in empty slots and fall back to <code>top</code>. If <code>range</code> is too
                narrow (2 slots for 64 threads), threads collide on the same slots and fail CAS. Production variants use an
                adaptive backoff controller that widens <code>range</code> on <code>collision[]</code> CAS failures and
                narrows <code>range</code> on timeouts.
              </p>
              <Callout kind="pitfall" title="SMR Rule on ThreadInfo Descriptors">
                Because an active collider dereferences <code>peer-&gt;op</code> and <code>peer-&gt;state</code> after
                loading <code>peer</code> from <code>collision[slot]</code>, <code>ThreadInfo</code> structs must NEVER
                be stack-allocated and destroyed while a thread exits! Allocate <code>ThreadInfo</code> in a static
                thread-registry array or retire via Hazard Pointers / EBR (Chapter 5).
              </Callout>
            </>
          ),
        },
        {
          id: 'multi-word-kcas-mcas',
          title: 'Multi-Word K-CAS (MCAS): Atomically Updating K Discontiguous Words',
          subtitle: 'Harris, Fraser & Pratt (DISC 2002): replacing elusive hardware DCAS with descriptor helping',
          tag: 'Mechanism · DISC 2002',
          fragments: 2,
          takeaway:
            'MCAS atomically compares-and-swaps K independent memory words using single-word CAS by installing descriptor pointers in sorted address order, linearizing on one status CAS, and letting peers help.',
          visual: (
            <div className="lab-card">
              <CodeWalkthrough
                title="Harris–Fraser–Pratt Multi-Word CAS (MCAS) Core"
                filename="mcas_hfp.c"
                language="c"
                code={MCAS_CODE}
                steps={[
                  {
                    title: '1. Address-sorted descriptor prevents helping livelock',
                    lines: [1, 2, 3, 4, 5, 6, 7],
                    tag: 'Deadlock/Livelock Free',
                    explanation:
                      'All K target addresses addr[0..K-1] MUST be sorted in strict ascending virtual-address order. Without sorting, T1 (holding A, wanting B) and T2 (holding B, wanting A) could mutually abort and help in an infinite livelock cycle!',
                  },
                  {
                    title: '2. Phase 1: Install tagged descriptor pointers (via CCAS)',
                    lines: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
                    tag: 'Acquire Words',
                    explanation:
                      'For each word, Conditional CAS (CCAS) swaps expected[i] -> tag_desc(d) ONLY IF d->status == UNDECIDED. If another MCAS descriptor cur is already installed, this thread helps cur finish first before retrying!',
                  },
                  {
                    title: '3. Phase 2 & 3: Single status CAS linearizes, then restore words',
                    lines: [21, 22, 23, 24, 25, 26],
                    tag: 'Linearize & Clean',
                    explanation:
                      'The CAS on d->status from UNDECIDED to SUCCEEDED or FAILED is the exact linearization point of all K updates simultaneously. Phase 3 then swaps tagged descriptor pointers to new_val[i] (or rolls back to expected[i]).',
                  },
                ]}
              />
              <div className="lab-grid-2" style={{ marginTop: '0.6rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title">Why CCAS Is Needed in Phase 1</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Suppose helper H1 stalls inside Phase 1 while the main thread already flipped{' '}
                      <code>d-&gt;status = FAILED</code> and rolled back word <code>i</code>. If H1 woke up and ran
                      raw <code>CAS</code>, it could re-install a stale descriptor! <strong>CCAS</strong> checks{' '}
                      <code>d-&gt;status == UNDECIDED</code> using its own miniature 2-word descriptor (or descriptor-tagged
                      read) so stale helpers never corrupt finished ops.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title">Reader Helping &amp; Bit-Tagging</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Normal <code>MCASRead(addr)</code> cannot read a word blindly—it may hold a tagged{' '}
                      <code>MCASDesc*</code>! Readers inspect LSB tag bits (just like Harris mark bits in Ch 5): if{' '}
                      <code>is_desc(v)</code>, the reader calls <code>mcas_help(untag(v))</code> before re-reading the
                      true scalar/pointer value.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Hardware engineers occasionally ask why modern CPUs lack a multi-word <code>DCAS</code> (discontiguous
                two-address CAS) instruction, offering only single-word <code>CAS</code> or adjacent 16-byte{' '}
                <code>CMPXCHG16B</code>. Two distinct cache lines mean two separate MESI coherence ownership transactions—no
                CPU store buffer can lock two arbitrary cache lines without risking coherence deadlocks or hardware TM
                machinery (Chapter 4). Harris, Fraser, and Pratt (DISC 2002) proved software <strong>MCAS</strong>{' '}
                achieves arbitrary <MathFormula tex="K" />-word atomicity using standard 64-bit <code>CAS</code>!
              </p>
              <Callout kind="research" title="Brown et al. (PPoPP 2020) Lock-Free Trees via LLX/SCX & K-CAS">
                Modern lock-free search trees (like Brown’s ABTree / chromatic trees) replace ad-hoc hand-rolled pointer
                state machines with reusable <code>K-CAS</code> or <code>LLX/SCX</code> primitives, amortizing descriptor
                allocation via epoch-based reclamation (Ch 5) and descriptor reuse per thread.
              </Callout>
            </>
          ),
        },
        {
          id: 'kogan-petrank-fast-slow-wait-free',
          title: 'Fast-Path / Slow-Path Wait-Free Constructions (Kogan–Petrank & Timnat–Petrank)',
          subtitle: 'Getting lock-free common-case speed AND strict O(N) wait-free tail bounds',
          tag: 'Mechanism · PPoPP 2012 / 2014',
          fragments: 2,
          takeaway:
            'Kogan–Petrank runs a cheap lock-free fast path and only announces an OpDesc into state[] after MAX_FAST_TRIES failures; Timnat–Petrank formalizes the single-winner helping invariants that keep concurrent helpers from duplicating work.',
          visual: (
            <div className="lab-card">
              <FastSlowHelpingSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem', marginTop: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Kogan–Petrank Fast-Path / Slow-Path (PPoPP 2012)</div>
                    <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Fast Path:</strong> Execute standard lock-free algorithm (e.g., MS-Queue or Linked List)
                        for up to <code>MAX_FAST_TRIES</code> (typically 4–8) attempts. Zero descriptor allocation!
                      </li>
                      <li>
                        <strong>Periodic Help Check:</strong> Every <code>HELP_DELAY</code> fast-path ops (e.g., 1 in 64),
                        scan one circular slot <code>state[help_idx]</code> and help if an op is pending.
                      </li>
                      <li>
                        <strong>Slow Path Escalation:</strong> Only starved threads allocate an <code>OpDesc</code>{' '}
                        with a global monotonic <code>phase</code> and publish it in <code>state[tid]</code>.
                      </li>
                    </ol>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Timnat–Petrank Helping Invariants (PPoPP 2014)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Invariant 1 (Priority by Phase):</strong> Helpers scan <code>state[]</code> and assist the
                        lowest active <code>phase</code> so older stalled operations can never be starved by newer arrivals.
                      </li>
                      <li>
                        <strong>Invariant 2 (Idempotent Single-Commit):</strong> Before any helper modifies the shared
                        data structure for <code>OpDesc</code>, the target slot/node links back to <code>OpDesc</code>{' '}
                        (or checks <code>desc-&gt;pending</code>) so 2 helpers cannot push/pop the same request twice!
                      </li>
                      <li>
                        <strong>Invariant 3 (Bounded Steps):</strong> Once announced, at most <MathFormula tex="N" />{' '}
                        newer phases can complete ahead of it → strict <MathFormula tex="O(N)" /> wait-free bound.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 1, we saw Herlihy’s <strong>Universal Construction</strong>: in principle, any sequential object
                can be made wait-free by having every thread announce its operation and replay a shared consensus log. In
                practice, Herlihy’s construction executes <MathFormula tex="O(N)" /> helping work on <em>every single operation</em>,
                making it 10–50× slower than a simple lock-free algorithm on the uncontended path.
              </p>
              <p>
                Kogan &amp; Petrank (PPoPP 2012) broke this trade-off with the <strong>Fast-Path / Slow-Path</strong>{' '}
                methodology: 98%+ of operations stay on the zero-overhead lock-free fast path, while the rare thread
                starved by heavy contention or OS preemption escalates to the slow path and gets carried across the finish
                line by peer helpers within a strict worst-case step bound.
              </p>
            </>
          ),
        },
        {
          id: 'helping-array-cache-line-thrashing',
          title: 'Scaling Wall: Cache-Line Thrashing in Global Helping Arrays',
          subtitle: 'Why naive wait-free helping arrays collapse faster than the lock-free structures they protect',
          tag: 'Advanced · Cache Coherence Trap',
          fragments: 2,
          takeaway:
            'Storing OpDesc* slots packed 8-per-cache-line or scanning state[] on every fast-path op turns wait-free helping into a global RFO storm; pad slots to 64 B and amortize helping checks per K operations.',
          visual: (
            <div className="lab-card">
              <MetricChart
                title="64-Core Throughput: Effect of Helping Array Padding & Amortized Help Checks"
                defaultScale="linear"
                items={[
                  {
                    label: 'Wait-Free (Unpadded state[] + Eager Help)',
                    sublabel: 'Every op reads/writes shared 64 B state[] lines',
                    value: 14,
                    displayValue: '14 Mops/s (RFO collapse)',
                    tone: 'danger',
                  },
                  {
                    label: 'Treiber Lock-Free Stack (No Elimination)',
                    sublabel: 'Single top cache-line serialization',
                    value: 22,
                    displayValue: '22 Mops/s',
                    tone: 'warn',
                  },
                  {
                    label: 'Wait-Free Fast/Slow (alignas(64) + Periodic Help)',
                    sublabel: '1 help check / 64 fast ops, 64 B padded slots',
                    value: 86,
                    displayValue: '86 Mops/s (bounded tail)',
                    tone: 'accent',
                  },
                  {
                    label: 'Elimination Backoff Stack (50/50 Push/Pop)',
                    sublabel: 'Padded collision[] off-path swaps',
                    value: 195,
                    displayValue: '195 Mops/s',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative 64-core multicore scaling relationship comparing RFO-bound global helping vs. padded/amortized Kogan–Petrank fast-slow and symmetric Elimination."
              />
              <div className="lab-grid-2" style={{ marginTop: '0.6rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Trap 1: Unpadded Announcement Array
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      An array <code>atomic&lt;OpDesc*&gt; state[64]</code> packs 8 slots into each 64 B cache line.
                      Whenever Thread 3 announces or clears its slow-path op, all 7 neighbors sharing that line suffer
                      L1d invalidations—even if none of them ever entered the slow path! Fix:{' '}
                      <code>struct alignas(64) Slot &#123; atomic&lt;OpDesc*&gt; ptr; &#125;</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Trap 2: Eager Full-Array Scanning &amp; Global Phase RFO
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Scanning all <MathFormula tex="N" /> slots of <code>state[]</code> or incrementing a global{' '}
                      <code>phase</code> counter on every fast-path op adds <MathFormula tex="O(N)" /> cache reads or a
                      second RFO hotspot! Instead, increment <code>phase</code> <em>only on slow-path entry</em> and
                      inspect one rotating <code>state[thread_cursor]</code> slot once every <MathFormula tex="K" />{' '}
                      fast-path ops.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking Through the 64-Core Chart:</strong> Compare the top two bars against the bottom two:
                naive wait-free helping (<code>14 Mops/s</code>) actually underperforms a plain Treiber stack (
                <code>22 Mops/s</code>) because packing 8 announcement pointers onto one 64-byte cache line and scanning{' '}
                <code>state[]</code> on every operation triggers cross-core RFO invalidations across all 64 cores even
                when nobody is stalled!
              </p>
              <p>
                Isolating each thread’s slot onto its own <code>alignas(64)</code> cache line, allocating monotonic{' '}
                <code>phase</code> numbers <em>only</em> when entering the slow path, and checking one rotating{' '}
                <code>state[cursor]</code> slot every <code>K</code> fast ops jumps throughput 6× to{' '}
                <code>86 Mops/s</code> while still guaranteeing bounded wait-free completion—and balanced 50/50
                elimination scales further to <code>195 Mops/s</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Scalable Lock-Free Stack Algorithm (Elimination Backoff Stack)',
              authors: 'Danny Hendler, Nir Shavit & Lena Yerushalmi',
              venue: 'ACM SPAA',
              year: 2004,
            },
            {
              label: 'A Practical Multi-Word Compare-and-Swap Operation (MCAS)',
              authors: 'Timothy L. Harris, Keir Fraser & Ian A. Pratt',
              venue: 'DISC (LNCS 2508)',
              year: 2002,
            },
            {
              label: 'A Methodology for Creating Fast Wait-Free Data Structures',
              authors: 'Alex Kogan & Erez Petrank',
              venue: 'ACM PPoPP',
              year: 2012,
            },
          ],
        },
        {
          id: 'check-mcas-and-waitfree',
          title: 'Mechanism Check: MCAS Ordering & Fast-Path/Slow-Path Helping',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          takeaway:
            'MCAS sorts target addresses to prevent mutual helping cycles, and Kogan–Petrank/Timnat–Petrank isolate announcement slots on 64 B lines with single-winner completion CAS.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements Harris–Fraser–Pratt MCAS(addr[], expected[], new_val[]) to atomically move an item between two buckets A and B, but passes bucket pointers in caller argument order (Thread 1 passes [A, B]; Thread 2 passes [B, A]) without sorting addresses."
              prompt="What failure mode occurs when Thread 1 and Thread 2 run concurrently?"
              options={[
                {
                  id: 'a',
                  label: 'Silent data corruption: Thread 1 overwrites B without checking expected[B]',
                  detail: 'Phase 2 commits SUCCEEDED before Phase 1 checks all K addresses.',
                },
                {
                  id: 'b',
                  label: 'ABA pointer reuse in Phase 3 frees descriptor memory while readers scan it',
                  detail: 'Unsorted addresses break Hazard Pointer validation fences.',
                },
                {
                  id: 'c',
                  label: 'Infinite helping cycle / livelock: T1 tries to help T2 at B while T2 tries to help T1 at A',
                  detail: 'Mutual recursive helping between unsorted descriptors prevents progress.',
                },
                {
                  id: 'd',
                  label: 'False sharing on collision[] slots turns inverse ops into same-op combining',
                  detail: 'Bucket transfers cancel out on the side array instead of updating memory.',
                },
              ]}
              correctId="c"
              explanation="Harris–Fraser–Pratt MCAS requires target addresses to be sorted in strict ascending virtual-address order! If Thread 1 acquires A then sees Thread 2's descriptor at B, while Thread 2 acquires B then sees Thread 1's descriptor at A, T1 calls mcas_help(D2) which tries to acquire A and sees D1, calling mcas_help(D1)—creating an infinite mutual recursion / livelock cycle (stack overflow or non-termination). Total address ordering breaks the cycle identically to canonical lock ordering!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Total Address Ordering Prevents Helping Cycles:</strong> In Harris–Fraser–Pratt MCAS, any
                thread discovering another descriptor <code>D2</code> occupying a word it needs must call{' '}
                <code>mcas_help(D2)</code> first so <code>D2</code> finishes and releases the slot. If <code>T1</code>{' '}
                installed <code>D1</code> at <code>A</code> and asks for <code>B</code> while <code>T2</code> installed{' '}
                <code>D2</code> at <code>B</code> and asks for <code>A</code>, <code>T1</code> helps <code>D2</code>{' '}
                which immediately tries to help <code>D1</code>—causing unbounded mutual recursion and livelock (Option C).
              </p>
              <p>
                Notice the unifying systems principle: sorting target addresses in strict ascending order eliminates
                mutual helping cycles in <strong>non-blocking MCAS descriptors</strong> for the exact same topological
                reason canonical lock ordering prevents AB–BA deadlocks in <strong>blocking locks</strong> (Chapter 3).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
