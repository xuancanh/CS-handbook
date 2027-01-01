import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { AsyncStateMachineLab } from './labs/AsyncStateMachineLab';

function CspVsActorsSvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Communicating Sequential Processes (CSP) anonymous processes over named channels and Actor Model addressed entities with private state and asynchronous mailboxes"
    >
      <defs>
        <marker id="csp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="act-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Left: Hoare CSP */}
      <rect x="12" y="10" width="400" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="26" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. CSP (Hoare 1978 · Go Channels)
      </text>
      <text x="26" y="49" fontSize="9.8" fill="var(--text-muted)">
        Anonymous processes; named, typed channel is the coupling point
      </text>

      <rect x="26" y="64" width="98" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="75" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Producer P1</text>
      <text x="75" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">ch &lt;- msg</text>

      <rect x="160" y="68" width="104" height="54" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="212" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">chan Msg</text>
      <text x="212" y="108" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">cap=0 (rendezvous)</text>

      <rect x="300" y="64" width="98" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="349" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Consumer C1</text>
      <text x="349" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">&lt;-ch</text>

      <line x1="124" y1="95" x2="156" y2="95" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#csp-arr)" />
      <line x1="264" y1="95" x2="296" y2="95" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#csp-arr)" />

      <rect x="26" y="142" width="372" height="60" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="162" fontSize="9.8" fontWeight="650" fill="var(--text)">
        • Sender does NOT know receiver’s identity (many-to-many via channel)
      </text>
      <text x="38" y="180" fontSize="9.8" fill="var(--text-secondary)">
        • Unbuffered send blocks until receiver arrives (built-in backpressure!)
      </text>
      <text x="38" y="196" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        • select {'{'} case &lt;-ch1: ... case &lt;-ch2: ... {'}'} multiplexes channels
      </text>

      {/* Right: Actor Model */}
      <rect x="428" y="10" width="400" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="442" y="32" fontSize="11.8" fontWeight="700" fill="var(--teal)">
        B. Actor Model (Hewitt 1973 · Erlang OTP)
      </text>
      <text x="442" y="49" fontSize="9.8" fill="var(--text-muted)">
        Addressed entities (PIDs); private state + async mailbox
      </text>

      <rect x="442" y="64" width="110" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="497" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Actor A (PID 1)</text>
      <text x="497" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Pid2 ! msg</text>

      <rect x="598" y="64" width="216" height="62" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="706" y="83" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">Actor B (PID 2)</text>
      <rect x="610" y="92" width="102" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="661" y="108" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">Mailbox [m1, m2]</text>
      <rect x="720" y="92" width="84" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="762" y="108" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Private Heap</text>

      <line x1="552" y1="95" x2="594" y2="95" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#act-arr)" />

      <rect x="442" y="142" width="372" height="60" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="454" y="162" fontSize="9.8" fontWeight="650" fill="var(--text)">
        • Sender addresses receiver’s PID directly; send never blocks caller
      </text>
      <text x="454" y="180" fontSize="9.8" fill="var(--text-secondary)">
        • Share-nothing private heap → zero shared-memory data races
      </text>
      <text x="454" y="196" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        • Unbounded mailbox hazard → requires supervision &amp; flow control
      </text>
    </svg>
  );
}

function OtpSupervisionSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Erlang OTP supervision tree isolating a crashing worker actor and restarting it cleanly under one_for_one vs one_for_all policies"
    >
      <defs>
        <marker id="otp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="otp-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Root Supervisor */}
      <rect x="280" y="10" width="280" height="48" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="420" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Root Supervisor (OTP)
      </text>
      <text x="420" y="48" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        strategy: one_for_one · max_restarts: 5 / 10s
      </text>

      {/* Links to mid-tier */}
      <line x1="350" y1="58" x2="210" y2="96" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#otp-arr)" />
      <line x1="490" y1="58" x2="630" y2="96" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#otp-arr)" />

      {/* Left Subtree: one_for_one */}
      <rect x="70" y="98" width="280" height="42" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="210" y="117" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        Conn Supervisor (one_for_one)
      </text>
      <text x="210" y="132" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Isolated fault blast radius
      </text>

      <line x1="150" y1="140" x2="96" y2="164" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="270" y1="140" x2="320" y2="164" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 2" />

      <rect x="24" y="164" width="146" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="97" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Worker W1 (OK)</text>
      <text x="97" y="198" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">heap untouched</text>

      <rect x="190" y="164" width="196" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="288" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">Worker W2 CRASHES!</text>
      <text x="288" y="198" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">EXIT signal → only W2 restarted</text>

      {/* Right Subtree: one_for_all */}
      <rect x="490" y="98" width="280" height="42" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="630" y="117" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Pipeline Sup (one_for_all)
      </text>
      <text x="630" y="132" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Coupled invariants reset together
      </text>

      <line x1="570" y1="140" x2="520" y2="164" stroke="var(--purple)" strokeWidth="1.4" />
      <line x1="690" y1="140" x2="736" y2="164" stroke="var(--purple)" strokeWidth="1.4" />

      <rect x="444" y="164" width="174" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="531" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">Parser Actor</text>
      <text x="531" y="198" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">restarted cleanly</text>

      <rect x="636" y="164" width="180" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="726" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">Sink Actor</text>
      <text x="726" y="198" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">restarted cleanly</text>
    </svg>
  );
}

function StackfulVsStacklessSvg() {
  return (
    <svg
      viewBox="0 0 840 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Stackful Go goroutine allocating a movable 2 KiB stack with register save/restore versus Rust stackless Future enum storing only live variables across await boundaries"
    >
      {/* Left: Stackful */}
      <rect x="12" y="10" width="400" height="156" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Stackful Coroutine (Go Goroutine / Virtual Thread)
      </text>
      <rect x="28" y="44" width="144" height="106" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="100" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2 KiB–8 MiB Stack
      </text>
      <rect x="38" y="72" width="124" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="100" y="86" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">frame 0: handle()</text>
      <rect x="38" y="96" width="124" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="100" y="110" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">frame 1: parse()</text>
      <rect x="38" y="120" width="124" height="20" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="100" y="134" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">frame 2: net.Read()</text>

      <text x="188" y="68" fontSize="9.8" fontWeight="650" fill="var(--text)">• Yields at any call depth</text>
      <text x="188" y="88" fontSize="9.5" fill="var(--text-secondary)">• Needs stack copy/chunking</text>
      <text x="188" y="108" fontSize="9.5" fill="var(--text-secondary)">• Saves CPU callee regs</text>
      <text x="188" y="128" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">• ~2 KiB min / task</text>

      {/* Right: Stackless */}
      <rect x="428" y="10" width="400" height="156" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="442" y="31" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        Stackless Future (Rust async/await · C++20 Coroutine)
      </text>
      <rect x="444" y="44" width="152" height="106" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="520" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        enum State (128 B)
      </text>
      <rect x="454" y="74" width="132" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="520" y="88" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">tag: u8 (WaitSock)</text>
      <rect x="454" y="98" width="132" height="42" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="520" y="114" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">union {'{'} live locals</text>
      <text x="520" y="130" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">across .await {'}'}</text>

      <text x="610" y="68" fontSize="9.8" fontWeight="650" fill="var(--text)">• Runs on caller’s OS stack</text>
      <text x="610" y="88" fontSize="9.5" fill="var(--text-secondary)">• Zero context-switch regs</text>
      <text x="610" y="108" fontSize="9.5" fill="var(--text-secondary)">• Exact union size at compile</text>
      <text x="610" y="128" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">• ~64–256 B / task (inlined)</text>
    </svg>
  );
}

const DESUGARED_FUTURE_CODE = `// Source async fn (two .await suspension points):
async fn fetch_and_store(sock: &mut TcpStream, db: &Db) -> Result<usize, Err> {
    let mut buf = [0u8; 64];               // live across await #1!
    let n = sock.read(&mut buf).await?;    // <-- Yield Point 1
    db.write(&buf[..n]).await?;            // <-- Yield Point 2
    Ok(n)
}

// Compiler-generated stackless state machine (simplified):
enum FetchAndStoreFuture<'a> {
    Start { sock: &'a mut TcpStream, db: &'a Db },
    WaitRead { db: &'a Db, buf: [u8; 64], fut: ReadFut<'a> },
    WaitDb   { n: usize, fut: DbWriteFut<'a> },
    Done,
}

impl Future for FetchAndStoreFuture<'_> {
    type Output = Result<usize, Err>;
    fn poll(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output> {
        loop {
            match unsafe { self.as_mut().get_unchecked_mut() } {
                Self::Start { sock, db } => {
                    let mut buf = [0u8; 64]; // rustc constructs in-place via NRVO/Pin
                    let fut = sock.read(&mut buf); // registers cx.waker() on Pending
                    *self = Self::WaitRead { db, buf, fut }; // real code initializes WaitRead directly!
                }
                Self::WaitRead { db, buf, fut } => match Pin::new_unchecked(fut).poll(cx) {
                    Poll::Pending => return Poll::Pending,
                    Poll::Ready(Ok(n)) => *self = Self::WaitDb { n, fut: db.write(&buf[..n]) },
                    Poll::Ready(Err(e)) => { *self = Self::Done; return Poll::Ready(Err(e)); }
                },
                Self::WaitDb { n, fut } => match Pin::new_unchecked(fut).poll(cx) {
                    Poll::Pending => return Poll::Pending,
                    Poll::Ready(res) => { *self = Self::Done; return Poll::Ready(res.map(|_| *n)); }
                },
                Self::Done => panic!("polled after completion"),
            }
        }
    }
}`;

export const cspActorsAndStacklessFuturesTopic: Topic = {
  id: 'csp-actors-and-stackless-futures',
  number: '9.1',
  title: 'CSP, Actors, Futures & Stackless State Machines',
  summary:
    'Formal message-passing models (Hoare CSP vs. Hewitt/Erlang Actors), zero-allocation stackless Future state machines, self-referential Pin<!Unpin> safety, and tokio::select! cancellation hazards.',
  status: 'ready',
  sections: [
    {
      id: 'csp-and-actor-foundations',
      number: '9.1.1',
      title: 'Message Passing Foundations: CSP vs. Actor Model',
      depth: 'concept',
      summary:
        'Replacing shared-memory lock graphs with isolated state and message passing: Hoare’s synchronous CSP channels vs. Hewitt/Erlang OTP addressed actors and supervision trees.',
      prerequisites: [
        'Chapters 1–8 (Happens-Before, Linearizability, wait-free SPSC rings, M:N scheduling, Go GMP)',
      ],
      terms: [
        'CSP (Communicating Sequential Processes)',
        'Rendezvous Channel',
        'Actor Model',
        'Mailbox',
        'Supervision Tree',
        'Let It Crash',
      ],
      slides: [
        {
          id: 'why-message-passing-and-csp',
          title: 'Two Message-Passing Paradigms: Hoare CSP vs. Hewitt Actors',
          subtitle: 'Eliminating shared-mutable-state data races by transferring ownership over channels or mailboxes',
          tag: 'Concept · Message Passing',
          fragments: 3,
          takeaway:
            'CSP couples anonymous processes through synchronous/buffered named channels, whereas Actors couple callers directly to receiver addresses (PIDs) with asynchronous mailboxes.',
          visual: (
            <div className="lab-card">
              <CspVsActorsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Why Leave Shared Locks?</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Chapters 1–7 showed how shared-memory locks suffer lock convoys, deadlocks, and{' '}
                      <code>64 B</code> cache-line RFO storms. Message passing localizes state so only one task mutates
                      each object.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Hoare CSP (1978)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Processes are anonymous; the <strong>channel</strong> is first-class. In Go, an unbuffered{' '}
                      <code>make(chan T)</code> enforces a <strong>rendezvous</strong>: send and receive wait for each
                      other to hand off ownership directly.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Hewitt / Erlang Actors</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Each <strong>Actor</strong> owns a private heap, sequential message loop, and unique{' '}
                      <code>PID</code>. Senders never block waiting for a consumer—pushing flow-control responsibility
                      onto bounded mailboxes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Principle vs. Runtime Implementation:</strong> Both CSP and the Actor Model share the axiom{' '}
                <em>&ldquo;do not communicate by sharing memory; instead, share memory by communicating.&rdquo;</em>{' '}
                Formally, Tony Hoare’s <strong>CSP (1978)</strong> models processes as algebraic terms synchronized by
                handshakes over named events/channels—processes have no addresses and cannot be serialized or sent over a
                wire, whereas channels can be passed between processes (especially in Milner’s <em>pi-calculus</em> and
                Go). By contrast, Carl Hewitt, Peter Bishop, and Richard Steiger (1973) and Gul Agha (1986) defined{' '}
                <strong>Actors</strong> around addressed mailboxes: upon receiving a message, an actor can only (1) send
                messages to known addresses, (2) spawn new actors, or (3) designate its replacement behavior for the next
                message.
              </p>
              <Callout kind="invariant" title="Memory-Model Bridge (Chapter 2 Closure)">
                In Go’s memory model and Rust’s <code>std::sync::mpsc</code> / Tokio channels, sending a value on a
                channel <strong>Synchronizes-With</strong> the corresponding receive completing—creating a formal{' '}
                <em>Happens-Before</em> edge so transferring pointer ownership requires zero extra locks.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Communicating Sequential Processes',
              authors: 'C. A. R. Hoare',
              venue: 'Communications of the ACM (CACM), Vol. 21, No. 8',
              year: 1978,
              note: 'Foundational process calculus for anonymous processes synchronized via input/output commands.',
            },
            {
              label: 'A Universal Modular ACTOR Formalism for Artificial Intelligence',
              authors: 'Carl Hewitt, Peter Bishop, Richard Steiger',
              venue: 'IJCAI',
              year: 1973,
              note: 'Original actor formalism introducing addressed asynchronous message passing and isolated state.',
            },
          ],
        },
        {
          id: 'csp-rendezvous-vs-buffered-select',
          title: 'CSP Channel Semantics: Rendezvous, Buffering & select',
          subtitle: 'Tracing the exact Happens-Before synchronization edge in unbuffered vs. buffered channels',
          tag: 'Concept · Channel Traces',
          takeaway:
            'An unbuffered channel (cap=0) makes send() block until recv() arrives—turning communication itself into an automatic 1:1 backpressure barrier.',
          visual: (
            <SequenceDiagram
              title="Go Unbuffered Rendezvous (cap = 0) vs. Buffered Channel & select"
              actors={[
                { id: 'prod', label: 'Goroutine G1', sublabel: 'Producer' },
                { id: 'chan', label: 'hchan (cap=0)', sublabel: 'Mutex + WaitQs' },
                { id: 'cons', label: 'Goroutine G2', sublabel: 'Consumer' },
              ]}
              steps={[
                {
                  from: 'prod',
                  to: 'chan',
                  label: 'ch <- req (send)',
                  cost: 'gopark()',
                  detail:
                    'No receiver is waiting in recvq; G1 enqueues its stack pointer onto sendq and calls gopark(), yielding its OS thread M to another goroutine.',
                },
                {
                  from: 'cons',
                  to: 'chan',
                  label: '<-ch (recv)',
                  cost: 'direct copy',
                  detail:
                    'G2 finds G1 waiting in sendq! Go runtime copies req directly from G1’s stack slot into G2’s stack slot (bypassing the ring buffer) and calls goready(G1).',
                },
                {
                  from: 'chan',
                  to: 'cons',
                  label: 'Synchronizes-With!',
                  kind: 'return',
                  cost: 'HB edge',
                  detail:
                    'Go Memory Model guarantee: a send on an unbuffered channel happens before the corresponding receive completes, AND a receive from an unbuffered channel happens before the corresponding send completes (in buffered cap=k, the i-th send HB the i-th recv, and the i-th recv HB the (i+k)-th send).',
                },
                {
                  from: 'prod',
                  to: 'chan',
                  label: 'select { case ch <- x: ... case <-ctx.Done(): }',
                  cost: 'PRNG poll',
                  detail:
                    'select evaluates all case channel expressions once, shuffles poll order via pseudo-random permutation to prevent starvation, and parks on ALL ready queues simultaneously if none are ready.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Runtime Internals (Go <code>runtime/chan.go</code>):</strong> Under the hood, a Go channel{' '}
                <code>hchan</code> is a bounded circular ring buffer guarded by an internal spin/futex lock plus two
                intrusive doubly-linked waiter queues (<code>sendq</code> and <code>recvq</code> of <code>sudog</code>{' '}
                descriptors). When <code>cap == 0</code> or a waiter is already parked, the runtime performs a{' '}
                <strong>direct stack-to-stack copy</strong> (<code>memmove</code>) from sender to receiver—cutting lock
                hold time and avoiding an extra buffer write!
              </p>
              <Callout kind="pitfall" title="select Priority Starvation & Unbuffered Mutex Inversion">
                Because Go’s <code>select</code> picks uniformly at random when multiple cases are simultaneously ready,
                it does <strong>not</strong> guarantee strict priority (e.g., checking <code>ctx.Done()</code> first
                requires a nested non-blocking <code>default</code> pre-check). Conversely, Rust’s{' '}
                <code>tokio::select!</code> defaults to random branch order unless <code>biased;</code> is specified.
              </Callout>
            </>
          ),
        },
        {
          id: 'actor-isolation-and-otp-supervision',
          title: 'Actor Isolation, Mailboxes & OTP Supervision Trees',
          subtitle: 'Why "Let It Crash" requires isolated actor heaps and explicit supervisor restart invariants',
          tag: 'Concept · Fault Tolerance',
          fragments: 3,
          takeaway:
            'Because each Actor owns an isolated heap with no shared pointers, a crashed actor leaves zero corrupted state for siblings—enabling deterministic supervisor restarts.',
          visual: (
            <div className="lab-card">
              <OtpSupervisionSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Private Heap Isolation</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In Erlang/BEAM, each actor (process) starts at <code>~309 words (~2.5 KiB)</code> with its own
                      stack, heap, and per-process GC—so crashing one worker never corrupts shared memory or triggers a
                      global GC pause.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Supervision Restart Strategies</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>one_for_one</code> restarts only the failed child (independent client sockets);{' '}
                      <code>one_for_all</code> resets an entire coupled pipeline so stale downstream actors cannot
                      observe torn protocol state.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">CSP vs. Actor Trade-off</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      CSP excels at local pipelines with synchronous backpressure; Actors excel at distributed
                      location-transparent RPC and fault containment—yet unbounded mailboxes invite OOM under load.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Joe Armstrong’s "Let It Crash" Philosophy (2003):</strong> Defensive exception-catching around
                every line of shared-memory code often leaves objects half-mutated after an unexpected error. Erlang/OTP
                inverts this: let individual workers fail fast on invariant violations, notify their linked{' '}
                <strong>Supervisor</strong> via an asynchronous <code>EXIT</code> message, and restore a known-good
                initial state—escalating up the supervision tree if crash intensity exceeds{' '}
                <code>MaxRestarts / MaxSeconds</code>.
              </p>
              <Callout kind="production" title="Production Mailbox OOM Trap (BEAM / Akka / Actix)">
                Because standard Actor sends are asynchronous and non-blocking, a fast producer sending to a slow actor
                grows the receiver’s mailbox until RAM exhausts—and in BEAM, selective receive scanning an oversized
                mailbox degrades from <code>O(1)</code> to <code>O(N)</code> per message! Always enforce bounded mailbox
                capacities or explicit request-reply acks in production actor systems.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Making reliable distributed systems in the presence of software errors',
              authors: 'Joe Armstrong',
              venue: 'PhD Thesis, Royal Institute of Technology (KTH)',
              year: 2003,
              note: 'Formalizes Erlang/OTP supervision trees, process isolation, and fail-fast error kernels.',
            },
          ],
        },
        {
          id: 'check-csp-vs-actor',
          title: 'Diagnostic Check: CSP Rendezvous vs. Actor Mailboxes',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.1',
          takeaway:
            'Unbuffered CSP channels block the sender to propagate backpressure and create a direct Happens-Before handoff, whereas default async Actor sends buffer in the receiver mailbox.',
          visual: (
            <CheckQuestion
              scenario="A high-throughput telemetry collector ingests 200,000 events/s from 64 network handlers and forwards them to a single database writer whose disk throughput caps at 50,000 events/s."
              prompt="How does switching from an unbounded Actor mailbox to an unbuffered (or small bounded) CSP channel change the failure mode?"
              options={[
                {
                  id: 'a',
                  label: 'Unbuffered CSP drops events silently when the writer falls behind',
                  detail: 'Channel send returns immediately with an error instead of waiting.',
                },
                {
                  id: 'b',
                  label: 'Unbuffered CSP blocks handlers on send, halting memory growth early',
                  detail: 'Backpressure stalls the 64 producers instead of queuing unbounded RAM.',
                },
                {
                  id: 'c',
                  label: 'Actor mailboxes guarantee zero latency spikes via lock-free drop',
                  detail: 'Private actor heaps automatically shed excess traffic before queueing.',
                },
                {
                  id: 'd',
                  label: 'Both models experience identical OOM failure on slow DB writers',
                  detail: 'Channels allocate hidden heap buffers when producers outpace consumers.',
                },
              ]}
              correctId="b"
              explanation="With an unbounded Actor mailbox, non-blocking sends succeed immediately at 200k/s while the writer drains only 50k/s, accumulating 150k events/s in RAM until OOM. With an unbuffered (cap=0) or small bounded CSP channel, send() blocks (or returns a full error via select/try_send) as soon as capacity is reached—propagating backpressure directly to the 64 handlers and capping memory."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Tracing the Memory vs. Latency Trade-Off:</strong> Look at the flow rates in the scenario:
                producers push <code>200,000 events/s</code> while the writer drains at <code>50,000 events/s</code>—a
                net surplus of <code>150,000 events/s</code>. An unbounded actor mailbox absorbs that surplus silently
                until RAM runs out (refuting Option C and Option D).
              </p>
              <p>
                Switching to an unbuffered (or small bounded) CSP channel makes <code>send()</code> block as soon as the
                writer falls behind (Option B, not dropping silently like Option A). Notice the exact operational
                trade-off: backpressure stops OOM, <em>but</em> blocking all 64 handlers pushes latency upstream to
                clients unless paired with timeouts or load shedding (covered in Section 9.2.1).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'stackless-futures-pin-cancellation',
      number: '9.1.2',
      title: 'Stackless Futures, Pin<P> & Cancellation Safety',
      depth: 'mechanism',
      summary:
        'Why stackless coroutines compile into fixed-size state-machine enums, how Future::poll and Waker multiplex I/O without stack copying, why self-referential frames need Pin<!Unpin>, and how tokio::select! drops partial work.',
      prerequisites: ['Section 9.1.1 (channels/actors)', 'Chapter 8 (M:N runtimes, Tokio work-stealing, epoll)'],
      terms: [
        'Stackless Future',
        'Future::poll',
        'Waker',
        'Coroutine Frame',
        'Pin<P> / !Unpin',
        'Cancellation Safety',
      ],
      slides: [
        {
          id: 'stackful-vs-stackless-memory-cost',
          title: 'Stackful Coroutines vs. Stackless State Machines',
          subtitle: 'Comparing per-task memory footprint and context-switch overhead at 100,000 concurrent sockets',
          tag: 'Mechanism · Footprint',
          takeaway:
            'Stackful runtimes reserve movable call stacks (~2 KiB+) so any nested function can yield; stackless runtimes compile async functions into flat state-machine enums (~64–256 B) with zero stack allocation.',
          visual: (
            <div className="lab-card">
              <StackfulVsStacklessSvg />
              <MetricChart
                title="Memory Reserved for 100,000 Concurrent Idle Tasks (Log₁₀ vs. Linear)"
                defaultScale="log"
                items={[
                  {
                    label: 'OS 1:1 Threads (pthreads)',
                    sublabel: 'Default 8 MiB virtual / ~64 KiB+ RSS stack + kernel task_struct',
                    value: 6400,
                    displayValue: '~6,400 MiB RSS (800 GiB virtual)',
                    tone: 'danger',
                  },
                  {
                    label: 'Go Goroutines (Stackful M:N)',
                    sublabel: '~2.0 KiB initial growable stack + g runtime struct',
                    value: 205,
                    displayValue: '~205 MiB',
                    tone: 'accent',
                  },
                  {
                    label: 'Rust Stackless Future (Tokio)',
                    sublabel: '~192 B fused Future enum + TaskHeader (no call stack)',
                    value: 22,
                    displayValue: '~22 MiB',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: Go stacks shrink back toward 2 KiB during GC if deep bursts subside; Rust stackless futures size statically to the largest state across all .await points (watch out for huge arrays inside deeply nested async fns!)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Principle vs. Implementation:</strong> Stackful coroutines (Go goroutines, Java Virtual Threads,
                Boost.Context) allocate a private call stack per task, allowing <em>any</em> nested helper function—even
                one behind a synchronous interface—to suspend cleanly. The cost is reserving/growing/copying stacks and
                spilling/restoring callee-saved CPU registers on context switch. Stackless coroutines (Rust{' '}
                <code>async/await</code>, C++20 <code>co_await</code>, Zig/Swift async) compile the suspension graph
                statically at compile time into a single state-machine struct holding <em>only</em> variables live across{' '}
                <code>.await</code> points—and execute directly on the worker OS thread’s stack.
              </p>
              <Callout kind="pitfall" title="Stackless Future Size Bloat Trap">
                Because a Rust <code>async fn</code>’s enum size equals the <em>sum/max</em> of live state across{' '}
                <code>.await</code> points recursively, putting a <code>[u8; 65536]</code> buffer across one{' '}
                <code>.await</code> inflates the entire future to 64 KiB—often blowing the OS worker’s 2–8 MiB stack
                during construction before boxing! Inspect frame sizes with{' '}
                <code>std::mem::size_of_val(&amp;fut)</code> or Clippy’s <code>large_futures</code> lint.
              </Callout>
            </>
          ),
        },
        {
          id: 'rust-future-desugaring-walkthrough',
          title: 'How async fn Compiles Into a Stackless State-Machine enum',
          subtitle: 'Tracing Future::poll, Context::waker(), and zero-allocation state transitions',
          tag: 'Mechanism · Compiler Lowering',
          takeaway:
            'Every .await point becomes one enum variant holding only live locals; poll() advances a switch loop until an inner future returns Poll::Pending after registering a Waker.',
          visual: (
            <CodeWalkthrough
              title="Compiler Desugaring: async fn → State Machine + poll()"
              filename="fetch_future.rs"
              language="rust"
              code={DESUGARED_FUTURE_CODE}
              steps={[
                {
                  title: 'Lazy Construction (Zero Execution)',
                  lines: [2, 3, 4, 5, 6, 11],
                  tag: 'Start State',
                  explanation:
                    'Calling fetch_and_store() executes zero lines of body code—it merely returns FetchAndStoreFuture::Start holding the function arguments.',
                },
                {
                  title: 'Live-Across-Await Spill (WaitRead)',
                  lines: [12, 22, 23, 24, 25],
                  tag: 'Variant 1',
                  explanation:
                    'At Poll #1, buf and db are still needed after Yield Point 1. Note: in real rustc MIR lowering, buf and fut are constructed directly in-place inside the pinned WaitRead enum slot (via in-place initialization / NRVO) so buf never moves after fut borrows &mut buf.',
                },
                {
                  title: 'Readiness Suspension via Waker',
                  lines: [26, 27, 28],
                  tag: 'Poll::Pending',
                  explanation:
                    'sock.read() checks the non-blocking fd; on EAGAIN it clones cx.waker() into the epoll reactor and returns Poll::Pending (line 28). The worker thread immediately runs other tasks.',
                },
                {
                  title: 'Resume & Shrink State (WaitDb → Done)',
                  lines: [29, 32, 34],
                  tag: 'Poll::Ready',
                  explanation:
                    'Once woken, poll() jumps directly to WaitRead, drops buf after db.write returns, transitions to WaitDb { n, fut } (line 29), polls WaitDb (line 32), and finishes at Done (line 34).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Pull-Based Readiness vs. Callback Hell:</strong> Unlike JavaScript Promises (eagerly launched,
                push-based heap closures per <code>.then()</code>), Rust’s <code>Future::poll</code> is{' '}
                <strong>pull-based and lazy</strong>. Composing 10 nested <code>.await</code> calls flattens into one
                nested <code>enum</code> with zero intermediate heap allocations and zero dynamic dispatch unless
                explicitly erased with <code>Box&lt;dyn Future&gt;</code>.
              </p>
              <Callout kind="invariant" title="The Waker Contract (Preventing Lost Wakeups)">
                A leaf future returning <code>Poll::Pending</code> <strong>must</strong> arrange for{' '}
                <code>cx.waker().wake_by_ref()</code> to be called once its readiness condition changes. Returning{' '}
                <code>Pending</code> without registering the latest <code>cx.waker()</code> permanently leaks the task in
                sleep state (a classic <em>Lost Wakeup</em> bug).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'RustBelt: Securing the Foundations of the Rust Programming Language',
              authors: 'Ralf Jung, Jacques-Henri Jourdan, Robbert Krebbers, Derek Dreyer',
              venue: 'POPL',
              year: 2018,
              note: 'Formal foundation for Rust ownership, aliasing, and interior-mutability invariants underpinning Pin.',
            },
          ],
        },
        {
          id: 'self-referential-pin-unpin-hazard',
          title: 'The Self-Referential Frame Hazard & Why Pin<P> Exists',
          subtitle: 'Worked hex trace: why bitwise moves break &buf borrows stored inside the same coroutine frame',
          tag: 'Mechanism · Pin & !Unpin',
          takeaway:
            'Because Rust moves values via bitwise memcpy without running move constructors, a coroutine storing a pointer into its own inline buffer must be pinned (!Unpin) before its first poll.',
          visual: (
            <StateTrace
              title="Self-Referential Coroutine Frame Move Bug (Hex Addresses)"
              columns={['Memory / Field', 'Value', 'Transition']}
              steps={[
                {
                  label: 'Create Start',
                  summary: 'fetch_and_store() placed in local slot f1 at 0x1000. No self-pointers exist yet.',
                  state: {
                    'Frame f1 Base Addr': '0x1000',
                    'f1.state': 'Start',
                    'f1.buf[64] Addr': '0x1008 (inline inside f1)',
                    'f1.fut.dst_ptr': 'uninitialized (NULL)',
                  },
                },
                {
                  label: 'First poll()',
                  summary: 'Start transitions to WaitRead: sock.read(&mut buf) stores &buf (0x1008) inside f1.fut!',
                  state: {
                    'Frame f1 Base Addr': '0x1000',
                    'f1.state': 'WaitRead (SELF-REFERENTIAL)',
                    'f1.buf[64] Addr': '0x1008',
                    'f1.fut.dst_ptr': '0x1008 (points into f1!)',
                  },
                },
                {
                  label: 'Bitwise Move (If Unpinned)',
                  summary: 'Without Pin/!Unpin, std::mem::swap(&mut f1, &mut f2) memcpies f1 from 0x1000 → 0x2000.',
                  status: 'fault',
                  state: {
                    'Frame f1 Base Addr': '0x2000 (MOVED!)',
                    'f1.state': 'WaitRead',
                    'f1.buf[64] Addr': '0x2008 (new buffer location)',
                    'f1.fut.dst_ptr': '0x1008 (DANGLING! Still points to old 0x1008)',
                  },
                },
                {
                  label: 'Pin<&mut F> + !Unpin Fix',
                  summary: 'Compiler marks generator !Unpin; Pin<&mut F> withholds &mut F so mem::swap fails to compile.',
                  status: 'ok',
                  state: {
                    'Frame f1 Base Addr': '0x1000 (PINNED until Drop)',
                    'f1.state': 'WaitRead',
                    'f1.buf[64] Addr': '0x1008',
                    'f1.fut.dst_ptr': '0x1008 (guaranteed valid!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why C++20 Doesn’t Have <code>Pin</code> (and What It Pays Instead):</strong> In C++20,
                coroutines normally heap-allocate their frame (<code>operator new</code>, unless HALO — Heap Allocation eLision Optimization — elides it) and
                expose an immovable <code>std::coroutine_handle&lt;&gt;</code>—so the frame never moves by value. Rust
                refused mandatory hidden heap allocations for every <code>async fn</code>; instead, it puts the state
                machine inline on the stack or inside a parent <code>Box</code>/<code>enum</code>, and enforces the{' '}
                <strong>Pin Drop Guarantee</strong>: once pinned, memory holding a <code>!Unpin</code> value cannot be
                repurposed or invalidated until <code>Drop::drop</code> finishes.
              </p>
              <Callout kind="invariant" title="Unpin vs. !Unpin Rule of Thumb">
                Ordinary structs without self-pointers implement the auto-trait <code>Unpin</code>, making{' '}
                <code>Pin&lt;&amp;mut T&gt;</code> transparent (you can still move them). Compiler-generated{' '}
                <code>async</code> state machines that hold borrows across <code>.await</code> automatically opt out (
                <code>!Unpin</code>), forbidding safe extraction of <code>&amp;mut T</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'tokio-select-cancellation-safety',
          title: 'Cancellation Safety Bugs in tokio::select!',
          subtitle: 'Why racing futures drops partial state on the losing branch—causing silent data loss in production',
          tag: 'Mechanism · Cancellation Hazard',
          takeaway:
            'Dropping a Future mid-flight is normal in Rust async, so any future holding partial progress inside itself (like read_line) loses data when cancelled by tokio::select!.',
          visual: (
            <SequenceDiagram
              title="Silent TCP Framing Data Loss in tokio::select! Loop"
              actors={[
                { id: 'sock', label: 'TCP Stream', sublabel: 'Bytes on Wire' },
                { id: 'sel', label: 'tokio::select!', sublabel: 'Loop Iter 1 & 2' },
                { id: 'buf', label: 'Future State', sublabel: 'read_line vs timer' },
              ]}
              steps={[
                {
                  from: 'sel',
                  to: 'buf',
                  label: 'Poll read_line(&mut tmp) vs sleep(50ms)',
                  cost: 'Iter 1',
                  detail:
                    'Loop iteration 1 constructs a fresh read_line future with an internal line-accumulation state, racing it against a 50ms heartbeat timer.',
                },
                {
                  from: 'sock',
                  to: 'buf',
                  label: 'Arrives: "{\"id\":99," (9 B, no \\n)',
                  cost: 'Pending',
                  detail:
                    'read_line drains 9 bytes from the kernel socket buffer into its local state, sees no newline yet, and returns Poll::Pending.',
                },
                {
                  from: 'buf',
                  to: 'sel',
                  label: '50ms Timer Wins → drop(read_line_fut)!',
                  kind: 'fault',
                  cost: 'DATA LOSS',
                  detail:
                    'select! runs the timer arm and immediately drops the losing read_line future. Those 9 bytes already drained from TCP are discarded if tmp was local or overwritten/unreturned!',
                },
                {
                  from: 'sel',
                  to: 'buf',
                  label: 'FIX: External Framed / tokio::pin! Reuse',
                  kind: 'return',
                  cost: 'Cancel-Safe',
                  detail:
                    'Use tokio::io::AsyncBufReadExt::read_line only with external persistent buffer & careful semantics, or better: tokio_util::codec::Framed (accumulates inside persistent codec state) or tokio::pin!(fut) polled across loop iterations.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Cancellation-Safe vs. Cancel-Unsafe APIs:</strong> A future is{' '}
                <strong>cancellation-safe</strong> if dropping it before <code>Poll::Ready</code> loses zero externally
                consumed work. For example, <code>tokio::sync::mpsc::Receiver::recv()</code> and{' '}
                <code>TcpListener::accept()</code> are cancellation-safe (they do not dequeue an item until they
                immediately return <code>Ready</code>). By contrast, <code>AsyncReadExt::read_exact</code>,{' '}
                <code>BufReader::read_line</code> (depending on internal buffer vs caller buffer nuances—note Tokio’s
                docs explicitly warn that <code>AsyncBufReadExt::read_line</code> <em>is</em> cancel-safe only if you
                don’t clear <code>buf</code>, whereas <code>read_exact</code> and <code>Lines::next_line</code> had
                subtle traps or wrapper state!), and <code>tokio::sync::Mutex::lock_owned</code> inside naive combinators
                require auditing! Even worse, <code>tokio::spawn</code> tasks keep running unless aborted, while{' '}
                <code>select!</code> synchronously drops losing branches.
              </p>
              <Callout kind="production" title="Rule for Loop-Level Multiplexing">
                Never construct a non-cancel-safe future <em>inside</em> a <code>loop {'{'} tokio::select! {'}'}</code>.
                Either pin the future outside the loop (<code>tokio::pin!(fut); loop {'{'} select! {'{'} _ = &amp;mut fut =&gt; ... {'}'} {'}'}</code>)
                or keep all partial framing buffers outside the futures (e.g., <code>FramedRead</code>).
              </Callout>
            </>
          ),
        },
        {
          id: 'async-state-machine-interactive-lab',
          title: 'Interactive Lab: Stackless Futures, Pin & Cancellation',
          subtitle: 'Predict → Observe → Explain across Poll/Waker, Pin/!Unpin hex moves, and select! drops',
          tag: 'Interactive Lab · Step-by-Step',
          takeaway:
            'Stepping through all three scenarios connects compiler enum lowering, 0x1000→0x2000 pointer dangling, and select! cancellation loss into one unified mental model.',
          visual: <AsyncStateMachineLab />,
          notes: (
            <>
              <p>Run these three Predict–Observe–Explain experiments:</p>
              <ol>
                <li>
                  <strong>1. Poll &amp; Waker:</strong> Step 0 → 3 and observe how the OS thread is freed immediately at
                  Step 1 (<code>Poll::Pending</code>) with zero stack save/restore.
                </li>
                <li>
                  <strong>2. Pin &amp; !Unpin:</strong> Toggle <em>Unchecked Move (UB)</em> and step to Step 2–3: watch{' '}
                  <code>slice_ptr</code> remain stuck at <code>0x1008</code> after the frame moves to{' '}
                  <code>0x2000</code>. Then toggle <em>Pin&lt;&amp;mut F&gt; (!Unpin)</em> back ON.
                </li>
                <li>
                  <strong>3. select! Cancel:</strong> Compare <em>Cancel-Unsafe</em> vs. <em>Cancel-Safe</em> at Step 2
                  to see why state owned inside a dropped future disappears permanently.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-pin-and-cancellation',
          title: 'Diagnostic Check: Pin<!Unpin> & select! Cancellation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.2',
          takeaway:
            'select! drops losing futures synchronously on completion of any winning arm, discarding any unyielded state held solely inside that dropped future.',
          visual: (
            <CheckQuestion
              scenario="A Rust service runs a loop containing tokio::select! racing fut_a = stream.read_exact(&mut [0u8; 64]) against fut_b = shutdown_rx.recv() or a 50ms tick."
              prompt="When the 50ms tick fires after 20 bytes have arrived on the TCP socket, what happens to those 20 bytes?"
              options={[
                {
                  id: 'a',
                  label: 'Tokio automatically rewinds the kernel TCP socket buffer by 20 bytes',
                  detail: 'Dropping the future pushes unread bytes back into the OS socket queue.',
                },
                {
                  id: 'b',
                  label: 'Pin<&mut F> prevents tokio::select! from dropping fut_a mid-flight',
                  detail: 'Pinned futures must run to Poll::Ready before any drop can execute.',
                },
                {
                  id: 'c',
                  label: 'select! drops fut_a immediately, silently losing the 20 read bytes',
                  detail: 'The partial buffer lived inside fut_a, leaving the TCP stream out of sync.',
                },
                {
                  id: 'd',
                  label: 'The worker thread blocks inside read_exact until all 64 bytes arrive',
                  detail: 'A timer branch cannot preempt an in-progress async read_exact call.',
                },
              ]}
              correctId="c"
              explanation="read_exact is NOT cancellation-safe: each poll() drains available bytes from the kernel socket into the buffer and returns Poll::Pending until all 64 bytes arrive. When the 50ms tick wins tokio::select!, select! immediately drops fut_a (Pin forbids moving, NOT dropping!). The 20 bytes already read from TCP are discarded, corrupting framing on the next iteration."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Separating Pinning from Dropping:</strong> Note the crucial distinction between memory location
                and object lifetime: <code>Pin&lt;&amp;mut F&gt;</code> guarantees a <code>!Unpin</code> future will
                not be <em>moved</em> in memory before its destructor runs (refuting Option B)—it does <strong>not</strong>{' '}
                prevent <code>tokio::select!</code> from calling <code>drop()</code> early when another branch wins!
              </p>
              <p>
                Because <code>read_exact</code> holds the 20 already-drained TCP bytes inside <code>fut_a</code>’s local
                state (the kernel TCP socket buffer never rewinds, refuting Option A, and <code>read_exact</code> yields
                via <code>Poll::Pending</code>, refuting Option D), dropping <code>fut_a</code> discards those 20 bytes
                and corrupts framing unless you keep state outside the future or pin it outside the loop.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
