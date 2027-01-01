import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function FlakyCiCausesSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of non-deterministic host inputs in Continuous Integration versus deterministic replay"
    >
      <defs>
        <marker id="flaky-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="flaky-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Wall-Clock CI */}
      <rect x="14" y="10" width="388" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. Real Wall-Clock Continuous Integration (CI)
      </text>
      <text x="30" y="50" fontSize="9.8" fill="var(--text-muted)">
        Uncontrolled Operating System (OS) &amp; hardware entropy
      </text>

      <rect x="28" y="64" width="168" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="112" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        OS Scheduler + GC Pause
      </text>

      <rect x="28" y="104" width="168" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="112" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Wall Clock + NTP Skew
      </text>

      <rect x="28" y="144" width="168" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
      <text x="112" y="164" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Socket Jitter + Hash Seed
      </text>

      <line x1="196" y1="80" x2="238" y2="112" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#flaky-arr)" />
      <line x1="196" y1="120" x2="238" y2="120" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#flaky-arr)" />
      <line x1="196" y1="160" x2="238" y2="128" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#flaky-arr)" />

      <rect x="242" y="84" width="146" height="72" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="315" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Heisenbug (1 in 500)
      </text>
      <text x="315" y="123" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Local: 1,000x PASS
      </text>
      <text x="315" y="139" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        CI: Re-run hides bug!
      </text>

      <text x="208" y="201" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        GC pauses &amp; NTP clock shifts vanish on retry
      </text>

      {/* Right: Empirical Root Causes + Cost */}
      <rect x="418" y="10" width="388" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="434" y="33" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        B. Empirical Flaky Test Taxonomy (Luo et al.)
      </text>
      <text x="434" y="50" fontSize="9.8" fill="var(--text-muted)">
        201 flaky commits across 51 open-source projects
      </text>

      {/* Horizontal bars inside SVG */}
      <text x="434" y="79" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Async Wait (sleep / timeout)
      </text>
      <rect x="434" y="86" width="260" height="16" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="704" y="98" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        45%
      </text>

      <text x="434" y="121" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Concurrency (thread races)
      </text>
      <rect x="434" y="128" width="130" height="16" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="574" y="140" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        20%
      </text>

      <text x="434" y="163" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Test Order Dependency (leaked state)
      </text>
      <rect x="434" y="170" width="84" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="528" y="182" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        12%
      </text>

      <text x="612" y="203" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="var(--ok)">
        77% stem from timing, races &amp; shared state!
      </text>
    </svg>
  );
}

function RealVsDstArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Real distributed cluster with unvirtualized OS threads, sockets, and disks versus Deterministic Simulation Testing running inside one deterministic event loop"
    >
      {/* Left: Real Cluster */}
      <rect x="14" y="10" width="386" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.7" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--warn)">
        A. Real Multi-Node Cluster (Non-Deterministic)
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Multiple OS threads + Portable Operating System Interface (POSIX) Input/Output (I/O)
      </text>

      <rect x="30" y="64" width="106" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="83" y="85" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Node 1 (Process ID)
      </text>
      <text x="83" y="103" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Kernel Clock
      </text>

      <rect x="154" y="64" width="106" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="207" y="85" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Node 2 (PID)
      </text>
      <text x="207" y="103" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Real Sockets
      </text>

      <rect x="278" y="64" width="106" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="331" y="85" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Node 3 (PID)
      </text>
      <text x="331" y="103" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Real Disk I/O
      </text>

      <rect x="30" y="132" width="354" height="36" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="207" y="154" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        10s timeout = 10s wall clock · Crash cannot be replayed
      </text>

      <text x="207" y="196" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Cannot deterministically bisect a race across 3 OS processes
      </text>

      {/* Right: DST */}
      <rect x="420" y="10" width="386" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="32" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Deterministic Simulation Testing (DST)
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        1 OS thread · FoundationDB (FDB) Flow / TigerBeetle style
      </text>

      <rect x="436" y="62" width="168" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="520" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Seeded PRNG (64-bit)
      </text>
      <text x="520" y="96" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        All jitter, drops &amp; Pseudorandom Number Generator (PRNG)
      </text>

      <rect x="622" y="62" width="168" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="706" y="81" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Virtual Clock Queue
      </text>
      <text x="706" y="96" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Jumps straight to next event
      </text>

      <rect x="436" y="118" width="354" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="613" y="136" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        SimNode1 + SimNode2 + SimNode3 + SimNet + SimDisk
      </text>
      <text x="613" y="151" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        Same binary state machine as production; only I/O traits swapped
      </text>

      <rect x="436" y="172" width="354" height="38" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="195" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        seed=0x9A4F ⇒ 100% Bit-Exact Replay Forever
      </text>
    </svg>
  );
}

const DST_SCHEDULER_CODE = `struct SimRuntime {
    now_ns: u64,
    next_seq: u64,
    rng: SplitMix64,                 // single deterministic PRNG
    pq: BinaryHeap<Reverse<SimEvent>>, // ordered by (at_ns, seq)
}

impl SimRuntime {
    fn send_packet(&mut self, from: NodeId, to: NodeId, msg: Msg) {
        if self.rng.chance(self.faults.drop_prob) {
            return; // simulated packet loss
        }
        let jitter = self.rng.range_ns(1_000_000, 45_000_000);
        let seq = self.next_seq;
        self.next_seq += 1;
        self.pq.push(Reverse(SimEvent {
            at_ns: self.now_ns + jitter,
            seq,
            kind: EventKind::Deliver { from, to, msg },
        }));
    }

    fn run_until(&mut self, max_ns: u64, cluster: &mut Cluster) {
        while let Some(Reverse(ev)) = self.pq.pop() {
            if ev.at_ns > max_ns { break; }
            self.now_ns = ev.at_ns; // virtual time teleports!
            cluster.step(ev.kind, self);
            cluster.check_linearizability(); // oracle after every step
        }
    }
}`;

export const flakyCiAndDeterministicSimulationTopic: Topic = {
  id: 'flaky-ci-and-dst',
  number: '6.1',
  title: 'Flaky CI, Async Races & Deterministic Simulation Testing (DST)',
  summary:
    'Why wall-clock sleeps and OS thread scheduling create non-reproducible CI flakes, and how Deterministic Simulation Testing (FoundationDB Flow, TigerBeetle VOPR) virtualizes time, PRNG, network, and disk I/O for 100% seed-replayable distributed verification.',
  status: 'ready',
  sections: [
    {
      id: 'flaky-ci-wall-clock-races',
      number: '6.1.1',
      title: 'Why CI Flakes: Non-Determinism, Sleeps & Async Races',
      depth: 'concept',
      summary:
        'Unpack why asynchronous waits, OS thread interleavings, GC pauses, and wall-clock timeouts pass 1,000 times locally yet fail unpredictably in Continuous Integration.',
      prerequisites: ['testing-01-pyramids', 'testing-02-pbt-fuzzing'],
      terms: ['Flaky Test', 'Heisenbug', 'Wall-Clock Coupling', 'Async Wait', 'Time-Coupled Timeout'],
      slides: [
        {
          id: 'flaky-ci-heisenbugs',
          title: 'The Flaky Continuous Integration (CI) Tax & Heisenbugs',
          subtitle: 'Why re-running failing pipelines destroys trust and masks real race conditions',
          tag: 'Concept · Section 6.1.1',
          fragments: 2,
          takeaway:
            'A test that passes 99% of runs is not "99% reliable"—at 100 tests per Pull Request (PR), suite flakiness reaches 63%, training engineers to click Re-run until genuine concurrency bugs ship to production.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <FlakyCiCausesSvg />

              <Fragment index={1}>
                <Callout kind="pitfall" title="The Re-Run Normalization Trap">
                  If each test has a tiny <code>0.5%</code> flake rate and a suite runs <code>100</code> such tests per
                  commit, the probability of a clean build drops to{' '}
                  <code>(0.995)^100 = 60.6%</code>. Engineers learn to hit &ldquo;Re-run CI&rdquo; instead of
                  investigating—turning real production data-race warnings into ignored background noise.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Determinism Rule #1: Never Fix a Flake With a Longer Sleep">
                  Bumping <code>sleep(100ms)</code> to <code>sleep(2000ms)</code> slows the suite by 20x while leaving
                  the race condition alive: under container CPU throttling or Garbage Collection (GC) stop-the-world
                  pauses, a 2-second budget can still be breached.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Luo et al. (FSE 2014) analyzed 201 flaky-test commits across 51 open-source repositories and found that
                <strong>Async Wait</strong> (45%), <strong>Concurrency</strong> (20%), and{' '}
                <strong>Test Order Dependency</strong> (12%) account for over three-quarters of all flaky failures.
              </p>
              <p>
                These failures are classic <em>Heisenbugs</em>: attaching a debugger, adding print logging, or running on
                an unloaded developer laptop shifts timing just enough that the race disappears—making post-mortem
                reproduction nearly impossible without controlling time and scheduling.
              </p>
            </>
          ),
          references: [
            {
              label: 'An Empirical Analysis of Flaky Tests',
              authors: 'Q. Luo, F. Hariri, L. Eloussi, D. Marinov',
              venue: 'ACM SIGSOFT FSE',
              year: 2014,
            },
            {
              label: 'Eradicating Non-Determinism in Tests',
              authors: 'Martin Fowler',
              venue: 'martinfowler.com',
              year: 2011,
            },
          ],
        },
        {
          id: 'async-wall-clock-races',
          title: 'Anatomy of an Async Wall-Clock Race & Time-Coupled Deadlines',
          subtitle: 'How shared CI container CPU throttling breaks Time-to-Live (TTL) & Remote Procedure Call (RPC) timeouts',
          tag: 'Concept · Section 6.1.1',
          fragments: 2,
          takeaway:
            'Whenever test correctness depends on real wall-clock sleep() racing against background Central Processing Unit (CPU) work, container scheduling jitter will eventually invert the race.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="Flaky Lease Test Under Container CPU Contention (TTL = 50 ms)"
                actors={[
                  { id: 'test', label: 'Test Driver', sublabel: 'sleep(30ms)' },
                  { id: 'kernel', label: 'Host OS', sublabel: 'Noisy CI Runner' },
                  { id: 'store', label: 'Lease Store', sublabel: 'TTL = 50 ms' },
                ]}
                steps={[
                  {
                    from: 'test',
                    to: 'store',
                    label: 'acquire_lease(key, ttl=50ms)',
                    detail: 'Lease granted at t_wall = 0 ms; expires at t_wall = 50 ms.',
                    cost: 't=0 ms',
                  },
                  {
                    from: 'test',
                    to: 'kernel',
                    label: 'sleep(30ms) + async RPC',
                    detail: 'Test expects to wake at 30 ms—well before the 50 ms TTL—and assert lease is still valid.',
                    cost: 't=0..30 ms',
                  },
                  {
                    from: 'kernel',
                    to: 'test',
                    label: 'Completely Fair Scheduler (CFS) throttle / GC pause (+35 ms)',
                    detail: 'Host CI runner schedules 4 sibling Docker containers; Test Driver does not resume until t_wall = 65 ms!',
                    kind: 'fault',
                    cost: 't=65 ms',
                  },
                  {
                    from: 'test',
                    to: 'store',
                    label: 'assert_valid(lease) -> FAIL!',
                    detail: 'Store already expired lease at 50 ms. Local laptop passed 1,000x; CI failed once and vanished on retry.',
                    kind: 'fault',
                    cost: 'FLAKE!',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="Two Remedies Depending on Scope">
                  For <strong>single-process async code</strong>, replace <code>sleep()</code> with event barriers
                  (channels, condition variables, or deterministic mock clocks like Tokio&rsquo;s{' '}
                  <code>time::pause()</code>). For <strong>distributed consensus &amp; storage protocols</strong>, lift the
                  entire cluster into a single-threaded discrete-event simulator.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="research" title="Google-Scale Continuous Testing Data">
                  At Google&rsquo;s scale, Memon et al. (ICSE-SEIP 2017) documented that &gt;16% of test failures on
                  green builds are flaky reruns—forcing automated quarantine pipelines and deterministic hermetic
                  sandboxing.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle difference between <em>testing that a timeout fires</em> and{' '}
                <em>using a sleep to wait for an async side effect</em>. Using <code>sleep(100ms)</code> to wait for a
                background worker commits a classic timing assumption: you are betting your CI runner&rsquo;s Linux
                Completely Fair Scheduler (CFS) never preempts your process for 100 ms.
              </p>
              <p>
                Even polling loops (<code>eventually(timeout=5s)</code>) still fail when an underlying protocol race
                requires a specific packet reordering or stale-clock skew to surface—and polling never gives you a{' '}
                <strong>reproducible seed</strong> when a race triggers.
              </p>
            </>
          ),
          references: [
            {
              label: 'Taming Google-Scale Continuous Testing',
              authors: 'A. Memon, Z. Gao, B. Nguyen, S. Dhanda, E. Nickell, R. Siemborski, J. Micco',
              venue: 'IEEE/ACM ICSE-SEIP',
              year: 2017,
            },
          ],
        },
        {
          id: 'fixing-async-wall-clock-code',
          title: 'Worked Fix: Replacing sleep() With Causal Barriers & Virtual Clocks',
          subtitle: 'Hand-tracing how event synchronization and paused async clocks eliminate timing flakes',
          tag: 'Concept · Worked Example',
          fragments: 0,
          takeaway:
            'Replace arbitrary sleep() polls with explicit completion events (for single-process async work) or a deterministic virtual clock (for timer expiry tests).',
          visual: (
            <CodeWalkthrough
              title="Flaky Wall-Clock Sleep vs. Causal Event Barrier & Virtual Clock"
              filename="test_async_worker.py"
              language="python"
              code={`import asyncio

# FLAKY: bets on background worker finishing inside 50 ms wall-clock time
async def test_job_flaky(queue):
    queue.push("invoice_42")
    await asyncio.sleep(0.05)          # Fails under CI CPU throttling!
    assert queue.status("invoice_42") == "DONE"

# DETERMINISTIC FIX: wait on explicit causal completion barrier
async def test_job_deterministic(queue):
    done = asyncio.Event()
    queue.on_complete("invoice_42", done.set)
    queue.push("invoice_42")
    await asyncio.wait_for(done.wait(), timeout=2.0)  # Returns in ~0.2 ms!
    assert queue.status("invoice_42") == "DONE"`}
              steps={[
                {
                  title: '1. Why sleep(0.05) Is a Two-Way Trap',
                  lines: [4, 5, 6, 7],
                  tag: 'Timing Coupling',
                  explanation:
                    'When the worker finishes in 1 ms, sleep(0.05) wastes 49 ms idle. When a noisy CI host stalls the worker for 65 ms, the assertion fails spuriously!',
                },
                {
                  title: '2. Subscribe to an Explicit Causal Signal',
                  lines: [10, 11, 12, 13],
                  tag: 'Causal Barrier',
                  explanation:
                    'Attaching an asyncio.Event (or channel/condition variable) BEFORE pushing the job makes completion directly observable—no guessing execution duration.',
                },
                {
                  title: '3. Fast on Green Runs, Resilient Under Load',
                  lines: [14, 15],
                  tag: 'Zero Flake',
                  explanation:
                    'done.wait() wakes up the exact microsecond the worker finishes (~0.2 ms), while the generous 2.0 s safeguard timeout prevents hanging forever if a real deadlock occurs.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Compare lines 6 and 14 closely: <code>asyncio.sleep(0.05)</code> couples correctness to wall-clock speed,
                whereas <code>done.wait()</code> couples correctness to causal completion. When testing{' '}
                <em>expiration</em> (e.g., proving a 30-minute lease expires), use a virtualized clock such as
                Rust&apos;s <code>tokio::time::pause()</code> + <code>advance()</code>—or lift the entire protocol into
                a <strong>Deterministic Simulation Testing (DST)</strong> loop as shown in Topic 6.1.2.
              </p>
            </>
          ),
        },
        {
          id: 'check-flaky-ci-races',
          title: 'Diagnostic Check: Diagnosing & Eliminating Async CI Flakiness',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Eliminate wall-clock assumptions by synchronizing on explicit causal events (barriers/channels) or virtualizing the clock rather than inflating sleep durations.',
          visual: (
            <CheckQuestion
              scenario="An integration test spawns an in-memory worker, writes a job to a queue, calls `time.sleep(0.05)` (50 ms), and asserts `job.status == 'DONE'`. It passes 500 times on your M3 MacBook, but fails on 3% of GitHub Actions Linux builds with `AssertionError: 'PENDING' != 'DONE'`."
              prompt="Which fix permanently eliminates the timing race without sacrificing test speed or hiding concurrency bugs?"
              options={[
                {
                  id: 'a',
                  label: 'Increase `time.sleep(0.05)` to `time.sleep(2.0)` and configure CI to auto-retry failed jobs 3 times',
                  detail: 'Adds 2 seconds per test and masks rare races behind automatic retries.',
                },
                {
                  id: 'b',
                  label: 'Replace `time.sleep(0.05)` with an explicit synchronization barrier (`asyncio.Event` / completion future) or a virtualized clock',
                  detail: 'Decouples correctness from host OS scheduler jitter so the assertion waits causally on job completion (or advances virtual time deterministically).',
                },
                {
                  id: 'c',
                  label: 'Pin the CI runner to a single virtual CPU (vCPU) and disable Garbage Collection during the test run',
                  detail: 'Still exposes the test to host hypervisor preemption and modifies runtime behavior away from production.',
                },
                {
                  id: 'd',
                  label: 'Mark the test `@pytest.mark.flaky` and skip it on Linux CI containers',
                  detail: 'Deletes coverage on the target deployment OS.',
                },
              ]}
              correctId="b"
              explanation="The root cause is coupling test correctness to wall-clock execution speed (`sleep(0.05)`). Under shared CI container contention, the worker thread may not run within 50 ms. Option B fixes the causal contract by awaiting an explicit completion event/barrier (instantaneous when fast, immune to OS preemption when slow) or driving timers through a virtual clock. Options A, C, and D merely mask or delay the symptom."
            />
          ),
          notes: (
            <>
              <p>
                Notice that explicit barriers make tests <strong>both faster and more reliable</strong>: if the worker
                finishes in 0.2 ms, the test proceeds immediately instead of wasting 50 ms (or 2,000 ms) sleeping.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dst-virtual-time-and-faults',
      number: '6.1.2',
      title: 'Deterministic Simulation Testing (DST): Virtual Time, PRNG & Fault Injection',
      depth: 'mechanism',
      summary:
        'See how FoundationDB Flow and TigerBeetle VOPR run an entire distributed cluster inside one single-threaded discrete-event loop driven by a seeded PRNG and simulated network/disk traits.',
      prerequisites: ['testing-01-pyramids', 'testing-02-pbt-fuzzing'],
      terms: [
        'Deterministic Simulation Testing (DST)',
        'Virtual Clock',
        'Discrete-Event Simulation',
        'FoundationDB Flow',
        'TigerBeetle VOPR',
        'Swarm Testing',
        'Time Dilation',
      ],
      slides: [
        {
          id: 'dst-discrete-event-universe',
          title: 'From Physical Reality to a Hermetic Discrete-Event Universe',
          subtitle: 'Deterministic Simulation Testing (DST) turns distributed Heisenbugs into 64-bit reproducible seeds',
          tag: 'Mechanism · Section 6.1.2',
          fragments: 2,
          takeaway:
            'If every node runs inside a single-threaded event loop whose time, Pseudorandom Number Generator (PRNG), network, and disk Input/Output (I/O) are injected abstractions, any multi-node crash reproduces bit-for-bit from one integer seed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <RealVsDstArchitectureSvg />

              <Fragment index={1}>
                <Callout kind="invariant" title="The Four Non-Determinism Boundaries">
                  To make production code deterministic in simulation, abstract four boundaries behind traits/interfaces:
                  (1) <strong>Time</strong> (virtual monotonic clock instead of <code>clock_gettime</code>), (2)
                  <strong>Randomness</strong> (one seeded PRNG passed down), (3) <strong>Network</strong> (in-memory
                  packet queue), and (4) <strong>Storage</strong> (simulated block/VFS layer).
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Production Code == Simulated Code">
                  Unlike toy models in TLA+ that can drift from the real implementation, FoundationDB (FDB) and
                  TigerBeetle run the <strong>exact same compiled state-machine code</strong> in both simulation and
                  production—swapping only the thin I/O adapter layer.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Will Wilson&rsquo;s landmark 2014 Strange Loop talk revealed how FoundationDB achieved legendary
                reliability: before shipping a single byte to customers, FDB built the simulation engine <em>first</em>{' '}
                using their custom actor language (<code>Flow</code>).
              </p>
              <p>
                Because the simulator executes on a single OS thread as a deterministic state machine, there are zero
                OS thread scheduling races inside the simulator itself—yet the simulated nodes still experience
                arbitrary message reorderings, asymmetric partitions, clock skew, and process reboots controlled by the
                PRNG seed.
              </p>
            </>
          ),
          references: [
            {
              label: 'Testing Distributed Systems w/ Deterministic Simulation',
              authors: 'Will Wilson',
              venue: 'Strange Loop (FoundationDB)',
              year: 2014,
            },
            {
              label: 'FoundationDB: A Distributed Unbundled Transactional Key-Value Store',
              authors: 'J. Zhou, M. Xu, A. Shraer, B. Namasivayam, A. Miller, E. Tschannen, et al.',
              venue: 'ACM SIGMOD',
              year: 2021,
            },
          ],
        },
        {
          id: 'fdb-flow-tigerbeetle-vopr',
          title: 'FoundationDB Flow & TigerBeetle VOPR: Inside the Event Scheduler',
          subtitle: 'Viewstamped Operation Replicator (VOPR), Viewstamped Replication (VSR), Priority Queue (PQ) & Transmission Control Protocol (TCP) simulation',
          tag: 'Mechanism · Section 6.1.2',
          fragments: 1,
          takeaway:
            'A Priority Queue (PQ) keyed by (virtual_timestamp, deterministic_sequence_id) lets virtual time teleport across idle intervals while preserving total deterministic event ordering.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Minimal Deterministic Simulation Scheduler (Rust)"
                filename="sim_runtime.rs"
                language="rust"
                code={DST_SCHEDULER_CODE}
                steps={[
                  {
                    title: '1. Single-Threaded State & Seeded PRNG',
                    lines: [1, 2, 3, 4, 5, 6],
                    tag: 'Core Struct',
                    explanation:
                      'One `now_ns` virtual clock, one `SplitMix64` PRNG, and one min-heap Priority Queue (`BinaryHeap<Reverse<SimEvent>>`) ordered by `(at_ns, seq)` so equal-timestamp ties break deterministically.',
                  },
                  {
                    title: '2. Simulated Packet Loss & Latency Jitter',
                    lines: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
                    tag: 'SimNet',
                    explanation:
                      'Instead of kernel Transmission Control Protocol (TCP) sockets, `send_packet` flips a seeded coin for packet drop, draws deterministic latency jitter, and enqueues delivery into the PQ.',
                  },
                  {
                    title: '3. Instant Virtual-Time Teleport & Oracle Check',
                    lines: [23, 24, 25, 26, 27, 28, 29, 30],
                    tag: 'Event Loop',
                    explanation:
                      'Popping the earliest event sets `now_ns = ev.at_ns` instantaneously—skipping dead wait time—steps the cluster state machine, and validates safety invariants after every transition.',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="research" title="FoundationDB Flow vs. TigerBeetle VOPR">
                  <strong>FoundationDB Flow</strong> compiles C++ actor coroutines (<code>state</code>,{' '}
                  <code>wait()</code>) down to deterministic C++ state machines multiplexed on one simulated network/disk
                  loop. <strong>TigerBeetle&rsquo;s VOPR</strong> (Viewstamped Operation Replicator) drives a 6-node
                  Viewstamped Replication (VSR) cluster with static memory allocation and simulated{' '}
                  <code>io_uring</code> storage—running thousands of simulated crashes per second in CI.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pay close attention to the tie-breaker <code>seq</code> in <code>(at_ns, seq)</code>! If two simulated
                events land on the exact same virtual nanosecond and your priority queue breaks ties by heap memory
                address or arbitrary Rust <code>BinaryHeap</code> ordering without a monotonic sequence number, subtle
                code refactors or pointer layout changes could reorder events.
              </p>
              <p>
                In TigerBeetle&rsquo;s VOPR, even simulated TCP streams model partial reads, out-of-order segment arrival,
                and asymmetric half-open partitions—all deterministically driven by a single 64-bit seed.
              </p>
            </>
          ),
          references: [
            {
              label: 'TigerBeetle VOPR & Deterministic Simulation Testing',
              authors: 'Joran Dirk Greef & TigerBeetle Engineering',
              venue: 'docs.tigerbeetle.com',
              year: 2024,
            },
          ],
        },
        {
          id: 'dst-fault-injection-gray-failures',
          title: 'Simulated Fault Injection: Gray Failures, Torn Disk Writes & Time Dilation',
          subtitle: 'Write-Ahead Log (WAL) crashes, I/O Error (EIO) traps, Cyclic Redundancy Check (CRC) validation & Swarm profiles',
          tag: 'Mechanism · Section 6.1.2',
          fragments: 2,
          takeaway:
            'Real outages rarely look like clean process exits—DST injects torn 4 KB disk writes, misdirected sectors, asymmetric partitions, and Swarm-sampled clock dilation to uncover gray-failure corruption.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StateTrace
                title="Simulated Storage + Consensus Fault Trace (Seed 0x4E11_A002)"
                columns={['Subsystem', 'Simulated State', 'Fault / Check']}
                steps={[
                  {
                    label: '1. Healthy Quorum',
                    summary: '3-node VSR/Raft cluster commits entries #1..#10 cleanly with CRC32C checksums on disk.',
                    status: 'ok',
                    state: {
                      Network: 'Symmetric (Round-Trip Time, RTT 2 ms)',
                      ClockSkew: '0 ms drift across N1..N3',
                      WALStorage: 'Entries #1..#10 fsynced (CRC OK)',
                      Oracle: 'Linearizable ✓',
                    },
                  },
                  {
                    label: '2. Asymmetric Cut + Time Dilation',
                    summary: 'PRNG cuts N1→N3 packets and slows N1 clock by 3x (time dilation) so N1 keeps old lease.',
                    status: 'fault',
                    state: {
                      Network: 'N1↛N3 100% drop; N2↔N3 live',
                      ClockSkew: 'N1 clock 3x slow (time dilation)',
                      WALStorage: 'N2+N3 elect View 4; fence N1',
                      Oracle: 'Stale N1 read rejected ✓',
                    },
                  },
                  {
                    label: '3. Torn Write + EIO Mid-fsync',
                    summary: 'N2 crashes mid-8 KB WAL append before fsync: 4 KB new + 4 KB stale sector + EIO on sector 9.',
                    status: 'fault',
                    state: {
                      Network: 'N2 rebooting (recovery)',
                      ClockSkew: 'N2 clock jumps +400 ms on boot',
                      WALStorage: 'Torn #11 (CRC fail) + sector EIO',
                      Oracle: 'Must truncate #11 safely',
                    },
                  },
                  {
                    label: '4. Quorum Repair & Seed Replay',
                    summary: 'N2 discards torn #11 via CRC check, fetches #11 from N3 quorum, and matches reference model.',
                    status: 'ok',
                    state: {
                      Network: 'Partition healed (View 4)',
                      ClockSkew: 'Synced via view commit',
                      WALStorage: 'Entries #1..#11 intact on 2/3',
                      Oracle: 'State == Model (0x4E11_A002 ✓)',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Clean kill -9 Misses Storage Corruption">
                  Ganesan et al. (FAST 2017) showed that distributed storage systems often handle clean node crashes yet
                  corrupt data or lose availability under single-sector I/O errors (<code>EIO</code>), bit-rot, or
                  un-fsynced torn pages. Simulated disks intentionally reorder un-flushed writes and tear 8 KB buffers
                  at 512 B / 4 KB boundaries.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="research" title="Swarm Testing: Per-Seed Fault Profiles">
                  Groce et al. (ISSTA 2012) proved that enabling every fault at fixed uniform rates (e.g. 5% each)
                  starves extreme regimes. <strong>Swarm Testing</strong> randomizes the <em>probability profile itself</em>{' '}
                  per seed—so one seed stresses 40% packet drop with healthy disks, while the next runs 0% network drop
                  with aggressive clock jumps and disk corruption.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step <code>StateTrace</code> above for seed <code>0x4E11_A002</code>: Step 1 starts
                with 3 healthy replicas holding <code>CRC32C</code>-protected entries <code>#1..#10</code>. Step 2 injects
                an asymmetric partition plus 3x <strong>Time Dilation</strong> on <code>N1</code> (modeling a VM live
                migration freeze or GC pause where one node&apos;s clock runs slow relative to peers), verifying that
                quorum view fencing blocks stale reads from <code>N1</code>. Step 3 crashes <code>N2</code> mid-write to
                create an un-<code>fsync</code>&apos;d torn 8 KB WAL frame plus a sector <code>EIO</code>, and Step 4
                confirms <code>N2</code> truncates the bad frame via checksum validation and repairs from quorum.
              </p>
            </>
          ),
          references: [
            {
              label: 'Swarm Testing',
              authors: 'Alex Groce, Chaoqiang Zhang, Eric Eide, Yang Chen, John Regehr',
              venue: 'ACM ISSTA',
              year: 2012,
            },
            {
              label: 'Redundancy Does Not Imply Fault Tolerance: Analysis of Distributed Storage Reactions to Single Errors and Corruptions',
              authors: 'A. Ganesan, R. Alagappan, A. C. Arpaci-Dusseau, R. H. Arpaci-Dusseau',
              venue: 'USENIX FAST',
              year: 2017,
            },
          ],
        },
        {
          id: 'virtual-time-compression-speedup',
          title: 'Virtual Time Compression & Bug-Discovery Throughput',
          subtitle: 'Why skipping idle timer intervals yields 100x–1,000x faster fault exploration than Docker clusters',
          tag: 'Mechanism · Section 6.1.2',
          fragments: 1,
          takeaway:
            'Because virtual clocks jump directly from event to event without sleeping, 10 simulated minutes of timeouts, elections, and recoveries compress into milliseconds of Central Processing Unit (CPU) execution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="Deriving DST Time-Compression Speedup"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Real-cluster fault cycle cost',
                    tex: 'T_{\\text{real}} = T_{\\text{boot}} + T_{\\text{election}} + T_{\\text{partition}} + T_{\\text{heal}} \\approx 120\\text{ s}',
                    note: 'A single 2-minute real chaos test on Docker/Kubernetes must physically wait out heartbeat timeouts and lease TTLs.',
                  },
                  {
                    label: '2. Virtual-clock CPU event cost',
                    tex: 'T_{\\text{DST}} = \\sum_{i=1}^{N_{\\text{events}}} c_{\\text{step}} \\approx 15{,}000 \\times 0.4\\,\\mu\\text{s} = 6\\text{ ms}',
                    note: 'With ~15,000 state-machine steps across 120 simulated seconds, the CPU never idles during 5-second or 60-second timers.',
                  },
                  {
                    label: '3. Simulation acceleration factor',
                    tex: '\\text{Speedup} = \\frac{T_{\\text{real}}}{T_{\\text{DST}}} = \\frac{120{,}000\\text{ ms}}{6\\text{ ms}} = 20{,}000\\times',
                    note: 'Idle-dominated timeout scenarios accelerate by 10^3x–10^4x; CPU-bound crypto/compaction steps still compress 10x–100x via smaller simulated page sizes.',
                  },
                ]}
              />

              <Fragment index={1}>
                <MetricChart
                  title="Fault-Cycle Exploration Throughput (Simulated Fault Hours / Wall Hour)"
                  defaultScale="log"
                  allowScaleToggle={true}
                  items={[
                    {
                      label: 'Real Virtual Machines (VMs) / Jepsen Cluster',
                      sublabel: 'Real wall-clock sleeps, real disk fsyncs & OS reboots',
                      value: 1,
                      displayValue: '1 sim-hr / hr (1x)',
                      tone: 'warn',
                    },
                    {
                      label: 'In-Process Container Chaos',
                      sublabel: 'Faster boot, still bound by real timer sleeps',
                      value: 8,
                      displayValue: '~8 sim-hr / hr',
                      tone: 'accent',
                    },
                    {
                      label: 'Deterministic Simulation (DST)',
                      sublabel: 'Virtual clock + in-memory SimNet/SimDisk (Flow / VOPR)',
                      value: 10000,
                      displayValue: '10,000+ sim-hr / hr',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Illustrative order-of-magnitude comparison: exact factor depends on state-machine CPU density vs. timer idle ratio."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the 3-step Derivation and logarithmic <code>MetricChart</code> above: a 2-minute distributed
                fault scenario on real containers (<MathFormula tex="T_{\text{real}} = 120\text{ s}" />) spends almost
                all its time sleeping through heartbeat intervals and lease timeouts. Because DST&apos;s priority queue
                teleports virtual time straight to the next scheduled event, those 15,000 state-machine transitions
                execute in ~6 ms of CPU time—a <MathFormula tex="20{,}000\times" /> speedup! Real-cluster black-box
                frameworks like <strong>Jepsen</strong> remain essential for testing unmodified binaries on real Linux
                kernels, while DST explores 3–4 orders of magnitude more fault seeds pre-merge.
              </p>
            </>
          ),
          references: [
            {
              label: 'Jepsen: Distributed Systems Safety Research',
              authors: 'Kyle Kingsbury',
              venue: 'jepsen.io',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-dst-architecture-determinism',
          title: 'Diagnostic Check: Protecting Bit-Exact Replay in a DST Harness',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Any unvirtualized source of host entropy—especially randomized hash-map iteration, wall-clock reads, or auxiliary OS threads—breaks bit-exact seed replay.',
          visual: (
            <CheckQuestion
              scenario="You build a Rust DST harness for a 3-node Raft engine using a single-threaded `BinaryHeap` event loop, a seeded `SplitMix64` PRNG, and simulated network/disk traits. CI reports a linearizability violation under `seed = 0x8F12_004A`, but when you run `cargo test -- seed=0x8F12_004A` locally, it passes cleanly."
              prompt="Which oversight inside the Raft engine or harness most likely broke bit-exact seed reproducibility?"
              options={[
                {
                  id: 'a',
                  label: 'Breaking equal-timestamp event ties in the `BinaryHeap` using a monotonic `u64` sequence counter',
                  detail: 'A monotonic sequence counter makes tie-breaking 100% deterministic.',
                },
                {
                  id: 'b',
                  label: 'Shrinking simulated disk page size from 64 KB to 4 KB during simulation runs',
                  detail: 'Smaller page sizes speed up torn-write coverage while remaining deterministic.',
                },
                {
                  id: 'c',
                  label: 'Iterating over a standard `std::collections::HashMap` (randomized per-process SipHash seed) when broadcasting heartbeats, or reading `std::time::Instant::now()` inside a timer check',
                  detail: 'Both inject OS-provided per-process entropy, altering broadcast/PRNG draw order between CI and local runs.',
                },
                {
                  id: 'd',
                  label: 'Using Swarm Testing to pick the fault probability vector from the 64-bit `seed` at startup',
                  detail: 'Deriving fault probabilities from the seed itself is still completely deterministic for that seed.',
                },
              ]}
              correctId="c"
              explanation="Rust's `std::collections::HashMap` (like Python's salted dict/set hashes or Go's randomized map iteration) seeds its hasher from OS `/dev/urandom` per process to prevent Hash Denial-of-Service (HashDoS). Iterating peers in a `HashMap` reverses broadcast order across runs, desynchronizing every downstream PRNG draw! Reading `Instant::now()` similarly leaks wall-clock timing. Use `BTreeMap` / sorted `Vec` and virtual clocks, and verify determinism by asserting identical trace hashes across two runs of the same seed."
            />
          ),
          notes: (
            <>
              <p>
                Go intentionally randomizes map iteration starting offsets on every loop specifically to prevent callers
                from depending on order; in a DST harness, that design feature becomes a hidden non-determinism hazard
                unless you sort keys before iterating!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
