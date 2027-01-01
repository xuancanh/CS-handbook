import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';
import { ConcurrencyModelCheckLab } from './labs/ConcurrencyModelCheckLab';

function DporPruningSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Full exponential thread interleaving tree collapsed by Dynamic Partial Order Reduction into Mazurkiewicz equivalence classes that branch only at conflicting shared atomic accesses"
    >
      <defs>
        <marker id="dp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dp-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Naive Exponential Tree */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.3" fontWeight="700" fill="var(--danger)">
        A. Brute-Force Interleaving Tree (Commuting Bloat)
      </text>
      <text x="26" y="47" fontSize="9.2" fill="var(--text-muted)">
        Branches at EVERY local op (a++, b++), exploding as (nk)! / (k!)ⁿ
      </text>

      {/* Tree nodes */}
      <circle cx="206" cy="68" r="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="198" y1="76" x2="120" y2="106" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="214" y1="76" x2="292" y2="106" stroke="var(--border-strong)" strokeWidth="1.4" />

      <circle cx="116" cy="112" r="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <circle cx="296" cy="112" r="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {[68, 116, 164, 248, 296, 344].map((x, idx) => (
        <g key={`leaf-${x}`}>
          <line x1={idx < 3 ? 116 : 296} y1="121" x2={x} y2="152" stroke="var(--border-strong)" strokeWidth="1.2" />
          <rect
            x={x - 19}
            y="154"
            width="38"
            height="20"
            rx="4"
            fill={idx === 2 || idx === 4 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
            stroke={idx === 2 || idx === 4 ? 'var(--danger)' : 'var(--border)'}
          />
          <text
            x={x}
            y="167"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
            fill={idx === 2 || idx === 4 ? 'var(--danger)' : 'var(--text-muted)'}
          >
            {idx === 2 || idx === 4 ? 'RACE' : `P${idx + 1}`}
          </text>
        </g>
      ))}
      <text x="26" y="196" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        a++; b++ and b++; a++ explored separately → redundant!
      </text>

      {/* Right: DPOR */}
      <rect x="416" y="10" width="412" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="430" y="31" fontSize="11.3" fontWeight="700" fill="var(--ok)">
        B. DPOR (Mazurkiewicz Equivalence Pruning)
      </text>
      <text x="430" y="47" fontSize="9.2" fill="var(--text-muted)">
        Branches ONLY when two transitions conflict (same addr, ≥1 write)
      </text>

      <rect x="436" y="64" width="160" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="516" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Run local a++; b++ (no branch)
      </text>

      <line x1="596" y1="80" x2="628" y2="80" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dp-arr)" />

      <rect x="632" y="62" width="176" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="720" y="79" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        2. Conflict on atomic X!
      </text>
      <text x="720" y="92" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Insert backtrack point here
      </text>

      <line x1="680" y1="98" x2="540" y2="132" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#dp-ok)" />
      <line x1="750" y1="98" x2="750" y2="132" stroke="var(--danger)" strokeWidth="1.8" />

      <rect x="436" y="136" width="180" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="526" y="152" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Class 1: T0 writes → T1 reads
      </text>
      <text x="526" y="165" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PASS (prunes all commuting paths)
      </text>

      <rect x="634" y="136" width="174" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="721" y="152" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Class 2: T1 reads → T0 writes
      </text>
      <text x="721" y="165" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        BUG CAUGHT (100% sound!)
      </text>

      <text x="430" y="196" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Optimal DPOR explores ≥1 trace per equivalence class — zero missed bugs
      </text>
    </svg>
  );
}

function DstArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Real-world nondeterministic execution vs Deterministic Simulation Testing virtualizing clock, PRNG, network, disk, and async runtime from a single u64 seed"
    >
      <defs>
        <marker id="dst-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Left: Real World Nondeterminism */}
      <rect x="12" y="10" width="320" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Real OS Chaos (Unreproducible)
      </text>
      {[
        { y: 46, txt: 'Wall Clock (CLOCK_MONOTONIC jitter)' },
        { y: 80, txt: 'OS Scheduler (CFS / interrupts)' },
        { y: 114, txt: 'Real TCP + Disk (drops / fsync stalls)' },
        { y: 148, txt: 'Random HashMap SipHash / thread_rng' },
      ].map((row) => (
        <g key={row.txt}>
          <rect x="26" y={row.y} width="292" height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x="172" y={row.y + 17} textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.txt}
          </text>
        </g>
      ))}
      <text x="26" y="194" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        3-week staging crash → cannot replay!
      </text>

      {/* Right: DST Engine */}
      <rect x="350" y="10" width="478" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="364" y="31" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        B. Deterministic Simulation Testing (FoundationDB · Turmoil · MadSim)
      </text>

      <rect x="364" y="46" width="124" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="426" y="74" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Single Seed
      </text>
      <text x="426" y="94" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0x9f3a_4102
      </text>
      <text x="426" y="116" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Drives ChaCha8Rng
      </text>
      <text x="426" y="132" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        for ALL choices
      </text>
      <text x="426" y="148" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        100% replayable!
      </text>

      <line x1="488" y1="103" x2="516" y2="103" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#dst-arr)" />

      {/* Virtual World Layers */}
      {[
        { y: 46, lbl: 'Virtual Clock', sub: 'sleep(5s) skips instantly → 1000 hrs in 10s', tone: 'var(--teal-soft)', bd: 'var(--teal)' },
        { y: 84, lbl: 'Deterministic Runtime', sub: 'Single-thread event loop polls seeded task order', tone: 'var(--purple-soft)', bd: 'var(--purple)' },
        { y: 122, lbl: 'Simulated Net & Disk', sub: 'Packets dropped/reordered, fsync torn, SIGKILL', tone: 'var(--warn-soft)', bd: 'var(--warn)' },
      ].map((layer) => (
        <g key={layer.lbl}>
          <rect x="520" y={layer.y} width="294" height="32" rx="6" fill={layer.tone} stroke={layer.bd} strokeWidth="1.3" />
          <text x="532" y={layer.y + 14} fontSize="9.4" fontWeight="700" fill="var(--text)">
            {layer.lbl}
          </text>
          <text x="532" y={layer.y + 26} fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {layer.sub}
          </text>
        </g>
      ))}

      <rect x="364" y="170" width="450" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="589" y="187" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Failure? Re-run `MADSIM_TEST_SEED=0x9f3a_4102` locally &amp; attach debugger!
      </text>
    </svg>
  );
}

function VerificationCliffsSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three production concurrency verification failure traps: TSan shadow OOM and uninstrumented io_uring FFI, loom branch explosion, and DST nondeterminism leaks"
    >
      {/* Cliff 1 */}
      <rect x="12" y="10" width="264" height="186" rx="9" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="24" y="31" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        1. TSan Shadow OOM &amp; FFI Blindness
      </text>
      <rect x="24" y="44" width="240" height="48" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="34" y="61" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        • 5–9× RAM hits 2 GiB cgroup → SIGKILL
      </text>
      <text x="34" y="79" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        • Unannotated asm / io_uring misses edges
      </text>
      <rect x="24" y="102" width="240" height="82" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="34" y="120" fontSize="9.3" fontWeight="700" fill="var(--ok)">Fix in CI:</text>
      <text x="34" y="138" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Size TSan pods ≥ 16 GiB RAM
      </text>
      <text x="34" y="155" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Call __tsan_acquire / _release at FFI
      </text>
      <text x="34" y="172" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • TSAN_OPTIONS=&quot;history_size=1&quot; (shrink RAM)
      </text>

      {/* Cliff 2 */}
      <rect x="288" y="10" width="264" height="186" rx="9" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="300" y="31" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        2. loom Combinatorial Explosion
      </text>
      <rect x="300" y="44" width="240" height="48" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="310" y="61" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        • 4 threads × 10 atomics &gt; 10⁷ paths
      </text>
      <text x="310" y="79" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        • Running full HTTP stack times out CI
      </text>
      <rect x="300" y="102" width="240" height="82" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="310" y="120" fontSize="9.3" fontWeight="700" fill="var(--ok)">Fix in CI:</text>
      <text x="310" y="138" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Isolate 50-line lock-free core (2–3 T)
      </text>
      <text x="310" y="155" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Set LOOM_MAX_PREEMPTIONS=3
      </text>
      <text x="310" y="172" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Graduate larger graphs to shuttle PCT
      </text>

      {/* Cliff 3 */}
      <rect x="564" y="10" width="264" height="186" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="576" y="31" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        3. DST Seed-Leak Nondeterminism
      </text>
      <rect x="576" y="44" width="240" height="48" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="586" y="61" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--purple)">
        • HashMap::new() uses random SipHash!
      </text>
      <text x="586" y="79" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--purple)">
        • SystemTime::now() / thread_rng leaks
      </text>
      <rect x="586" y="102" width="220" height="82" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="596" y="120" fontSize="9.3" fontWeight="700" fill="var(--ok)">Fix in CI:</text>
      <text x="596" y="138" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Use BTreeMap / deterministic Hasher
      </text>
      <text x="596" y="155" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Route all clocks/RNG via sim traits
      </text>
      <text x="596" y="172" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Verify same seed = identical trace hash
      </text>
    </svg>
  );
}

const LOOM_CODE = `#[cfg(loom)]
use loom::sync::atomic::{AtomicUsize, Ordering};
#[cfg(loom)]
use loom::thread;

#[test]
fn test_message_passing_under_c11() {
    loom::model(|| {
        let data = loom::sync::Arc::new(AtomicUsize::new(0));
        let flag = loom::sync::Arc::new(AtomicUsize::new(0));

        let (d0, f0) = (data.clone(), flag.clone());
        let t0 = thread::spawn(move || {
            d0.store(42, Ordering::Relaxed);
            f0.store(1, Ordering::Relaxed); // BUG: needs Release!
        });

        if flag.load(Ordering::Relaxed) == 1 { // BUG: needs Acquire!
            assert_eq!(data.load(Ordering::Relaxed), 42);
        }
        t0.join().unwrap();
    });
}`;

const TLA_PLUS_SPEC = `---- MODULE LostWakeup ----
EXTENDS Naturals
VARIABLES ready, checked, waiting, notified
vars == <<ready, checked, waiting, notified>>

Init == ready = FALSE /\\ checked = FALSE /\\ waiting = FALSE /\\ notified = FALSE

ConsumerCheck == /\\ ~checked /\\ ~ready
                 /\\ checked' = TRUE     \\* Observed ~ready; lock dropped!
                 /\\ UNCHANGED <<ready, waiting, notified>>

ProducerSet   == /\\ ~ready
                 /\\ ready' = TRUE
                 /\\ notified' = waiting \\* Edge-triggered: lost if ~waiting!
                 /\\ UNCHANGED <<checked, waiting>>

ConsumerSleep == /\\ checked /\\ ~waiting
                 /\\ waiting' = TRUE     \\* Enters sleep without re-checking!
                 /\\ UNCHANGED <<ready, checked, notified>>

ConsumerWake  == /\\ waiting /\\ notified
                 /\\ waiting' = FALSE
                 /\\ UNCHANGED <<ready, checked, notified>>

Next == ConsumerCheck \\/ ProducerSet \\/ ConsumerSleep \\/ ConsumerWake
Spec == Init /\\ [][Next]_vars /\\ WF_vars(ConsumerWake)

NoLostWakeup  == ~(ready /\\ waiting /\\ ~notified)
EventuallyRun == <>(ready /\\ ~waiting)    \\* Liveness checked by TLC!
====`;

export const dporTlaPlusAndDstTopic: Topic = {
  id: 'dpor-tla-plus-and-dst',
  number: '10.2',
  title: 'Systematic Model Checking, TLA+ & Deterministic Simulation Testing',
  summary:
    'Stateless Model Checking with Dynamic Partial Order Reduction (DPOR), C11 weak-memory checking in Rust loom & shuttle, MIRI Tree Borrows UB detection, TLA+ temporal invariants, Deterministic Simulation Testing (FoundationDB/Turmoil/MadSim/Antithesis), and CI fleet cliffs.',
  status: 'ready',
  sections: [
    {
      id: 'dpor-stateless-model-checking-and-miri',
      number: '10.2.1',
      title: 'Stateless Model Checking (DPOR), Loom & MIRI',
      depth: 'internals',
      summary:
        'Pruning commuting schedules via Mazurkiewicz traces (DPOR), modeling C11 reads-from graphs in Rust loom, PCT randomized bounds in shuttle, and MIRI Tree Borrows UB checking.',
      prerequisites: [
        'Topic 10.1: Vector Clocks, FastTrack, and why stress tests/HB detectors miss bugs',
        'Chapter 2: C++20/Rust memory orders (Relaxed, Release, Acquire, SeqCst), mo & rf',
        'Chapter 5: Lock-free stacks and ABA corruption',
      ],
      terms: [
        'Stateless Model Checking (SMC)',
        'Dynamic Partial Order Reduction (DPOR)',
        'Mazurkiewicz Trace',
        'Rust loom',
        'Probabilistic Concurrency Testing (PCT / shuttle)',
        'MIRI & Tree Borrows',
      ],
      slides: [
        {
          id: 'stateless-mc-and-dpor-theory',
          title: 'Dynamic Partial Order Reduction (DPOR): Pruning Redundant Schedules',
          subtitle: 'Exhaustive interleaving coverage without saving heap snapshots or exploring commuting paths',
          tag: 'Internals · DPOR Algorithm',
          fragments: 3,
          takeaway:
            'Stateless Model Checking + DPOR replays from main() and inserts backtrack branches ONLY at conflicting accesses—reducing exponential trees to Mazurkiewicz equivalence classes.',
          visual: (
            <div className="lab-card">
              <DporPruningSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">1. Stateless Replay</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instead of cloning multi-megabyte program heaps at every branch, a{' '}
                      <strong>Stateless Model Checker (SMC)</strong> intercepts thread primitives and deterministically
                      re-runs the test from entry, picking a different thread at each backtrack point.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">2. Independence &amp; Conflict</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Two operations are <strong>independent</strong> if they touch disjoint memory (or both are
                      reads). Flipping adjacent independent ops preserves the final state (one{' '}
                      <strong>Mazurkiewicz trace</strong>)—so DPOR skips the duplicate branch completely!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">3. Weak-Memory DPOR (C11)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Tools like <strong>GenMC</strong> (PLDI 2019), <strong>CDSChecker</strong>, and{' '}
                      <strong>Rust loom</strong> extend DPOR beyond Sequential Consistency: instead of interleaving
                      only writes globally, they branch on C11 <em>reads-from</em> (<code>rf</code>) edges!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Landmark Theory Lineage:</strong> Flanagan &amp; Godefroid (POPL 2005) introduced{' '}
                <em>Dynamic Partial-Order Reduction</em> so model checkers compute conflict dependencies dynamically at
                runtime rather than relying on overly conservative static alias analysis. Abdulla et al. (POPL 2014)
                formulated <em>Optimal DPOR</em> using wakeup trees, guaranteeing that at most one execution is explored
                per Mazurkiewicz equivalence class.
              </p>
              <Callout kind="research" title="Weak-Memory Model Checking (GenMC, PLDI 2019)">
                Sequential-Consistency DPOR is unsound for C++20/Rust <code>Relaxed</code> and{' '}
                <code>Acquire/Release</code>! Kokologiannakis et al. (<em>GenMC</em>, PLDI 2019) and Norris &amp;
                Demsky (<em>CDSChecker</em>, OOPSLA 2013) build the execution graph directly over <code>po</code>,{' '}
                <code>rf</code>, and <code>mo</code>, letting a <code>Relaxed</code> load read from earlier{' '}
                <code>mo</code> writes—which is how <code>loom</code> catches ARM64 bugs on an x86-64 laptop!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Dynamic Partial-Order Reduction for Model Checking Software',
              authors: 'Cormac Flanagan & Patrice Godefroid',
              venue: 'ACM SIGPLAN–SIGACT POPL',
              year: 2005,
              note: 'Foundational DPOR algorithm pruning equivalent interleavings dynamically.',
            },
            {
              label: 'Model Checking for Weakly Consistent Libraries (GenMC)',
              authors: 'Michalis Kokologiannakis, Azalea Raad & Viktor Vafeiadis',
              venue: 'ACM SIGPLAN PLDI',
              year: 2019,
              note: 'Stateless model checking directly over C11/RC11 execution graphs.',
            },
          ],
        },
        {
          id: 'rust-loom-shuttle-and-miri',
          title: 'Production Tooling: Rust loom, AWS shuttle & MIRI Tree Borrows',
          subtitle: 'Pairing exhaustive C11 DPOR (2–3 threads), PCT randomized scheduling (10+ tasks), and UB interpretation',
          tag: 'Internals · Rust & C++ Tooling',
          takeaway:
            'Use loom for exhaustive C11 atomic verification on small primitives, shuttle (PCT) for deep async/multi-thread interleavings, and MIRI to catch aliasing & pointer UB.',
          visual: (
            <CodeWalkthrough
              title="Catching a Relaxed Ordering Bug Locally with Rust loom"
              filename="tests/loom_mp.rs"
              language="rust"
              code={LOOM_CODE}
              steps={[
                {
                  title: 'Swap std::sync::atomic for loom Shims',
                  lines: [1, 2, 3, 4],
                  tag: 'Instrumentation',
                  explanation:
                    'Under --cfg loom, atomic types, Arc, and thread::spawn route into loom’s scheduler and C11 execution-graph tracker, recording every mo and rf choice.',
                },
                {
                  title: 'Exhaustive Model Entry Loop',
                  lines: [8, 9, 10],
                  tag: 'Stateless Replay',
                  explanation:
                    'loom::model resets and re-executes the closure across every Mazurkiewicz equivalence class and C11 weak-memory reads-from combination.',
                },
                {
                  title: 'Producer Relaxed Store Hazard',
                  lines: [13, 14, 15],
                  tag: 'Missing Release',
                  explanation:
                    'Because f0.store(1, Relaxed) creates no Synchronizes-With edge, loom tracks that data = 0 remains a valid reads-from candidate for any unsynchronized reader.',
                },
                {
                  title: 'Consumer Assertion Fires on x86-64!',
                  lines: [18, 19, 20],
                  tag: 'Bug Exposed',
                  explanation:
                    'Even on an x86-64 dev laptop, loom forces flag.load() == 1 while data.load() == 0 and fails assert_eq! with a reproducible preemption trace!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Choosing Between <code>loom</code>, <code>shuttle</code>, and <code>MIRI</code>:</strong>
              </p>
              <ul>
                <li>
                  <strong><code>loom</code> (Exhaustive C11 DPOR):</strong>{' '}
                  <code>RUSTFLAGS="--cfg loom" cargo test --release</code>. Ideal for 2–3 threads and &le; 8 atomic
                  operations (locks, Treiber stacks, SPSC rings, <code>Arc</code>).
                </li>
                <li>
                  <strong><code>shuttle</code> (AWS PCT Randomized Scheduler, Burckhardt et al. ASPLOS 2010):</strong>{' '}
                  Assigns random thread priorities with <span className="mono">d</span> scheduled preemption points.
                  Proven to find any depth-<span className="mono">d</span> concurrency bug with probability{' '}
                  <span className="mono">&ge; 1 / (n &middot; k<sup>d&minus;1</sup>)</span>—scaling cleanly to dozens of
                  Tokio tasks!
                </li>
                <li>
                  <strong><code>MIRI</code> (Abstract Machine Interpreter):</strong>{' '}
                  <code>MIRIFLAGS="-Zmiri-tree-borrows" cargo +nightly miri test</code>. Interprets Rust MIR directly
                  to detect out-of-bounds pointer arithmetic, provenance loss, data races, and{' '}
                  <strong>Stacked Borrows / Tree Borrows</strong> (Jung et al. POPL 2020; Villani et al. PLDI 2025)
                  aliasing UB inside <code>unsafe</code> lock-free code—even when hardware never crashes!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Randomized Scheduler with Probabilistic Guarantees of Finding Bugs (PCT)',
              authors: 'Sebastian Burckhardt, Pravesh Kothari, Madanlal Musuvathi & Santosh Nagarakatte',
              venue: 'ACM ASPLOS',
              year: 2010,
              note: 'Theoretical foundation of AWS shuttle for bug-depth bounded concurrency fuzzing.',
            },
            {
              label: 'Stacked Borrows: An Aliasing Model for Rust',
              authors: 'Ralf Jung, Hoang-Hai Dang, Jeehoon Kang & Derek Dreyer',
              venue: 'ACM SIGPLAN POPL',
              year: 2020,
              note: 'Stack-based pointer provenance and aliasing model enforced dynamically by MIRI.',
            },
            {
              label: 'Tree Borrows',
              authors: 'Neven Villani, Johannes Hostert, Derek Dreyer & Ralf Jung',
              venue: 'ACM SIGPLAN PLDI',
              year: 2025,
              note: 'Tree-structured aliasing relaxation replacing Stacked Borrows for cleaner unsafe raw-pointer patterns.',
            },
          ],
        },
        {
          id: 'concurrency-model-check-lab',
          title: 'Interactive Lab: Concurrency Model Checker (Stress vs. SC vs. DPOR)',
          subtitle: 'Predict whether Stress, SC Interleaving, or DPOR + C11 catches Lost RMW, Relaxed MP, and Pre-CAS ABA',
          tag: 'Internals · Interactive Lab',
          takeaway:
            'Test Relaxed Message Passing under SC Full Interleaving vs. DPOR + C11 (loom): SC passes 100% (false negative), while C11 reads-from exploration catches stale data = 0 immediately.',
          visual: <ConcurrencyModelCheckLab />,
          notes: (
            <>
              <p>
                <strong>Recommended POE Lab Exercises:</strong>
              </p>
              <ol>
                <li>
                  Select <strong>Message Passing (C11/ARM64)</strong> with <code>ORD = Relaxed (Buggy)</code> and{' '}
                  <strong>SC Full Interleaving</strong>. Predict Step 5 before stepping—notice why SC passes all 6
                  schedules yet ships a fatal ARM64 bug!
                </li>
                <li>
                  Switch the engine to <strong>DPOR + C11 (loom)</strong> and step through again: watch how{' '}
                  <code>rf(data)</code> explores the stale <code>0</code> entry in <code>mo(data)</code> because no{' '}
                  <code>Synchronizes-With</code> edge exists. Then flip <code>ORD</code> to{' '}
                  <strong>Release/Acquire (Fixed)</strong> to observe how <code>sw</code> prunes the stale read.
                </li>
                <li>
                  Compare <strong>Pre-CAS ABA / UAF</strong> under <strong>Random Stress</strong> vs.{' '}
                  <strong>DPOR</strong> to see how DPOR compresses 20 raw interleavings down to 3 equivalence classes!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-dpor-and-weak-memory',
          title: 'Diagnostic Check: Why SC Model Checking Misses Relaxed Bugs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.1',
          takeaway:
            'Sequential-Consistency interleaving forbids store/load reordering; catching Relaxed memory-order bugs requires tracking C11 reads-from and modification-order graphs.',
          visual: (
            <CheckQuestion
              scenario="An engineer tests a lock-free SPSC ring buffer written with Ordering::Relaxed head/tail atomics using a custom Sequentially Consistent (SC) thread-interleaving fuzzer for 10 million runs (0 failures), then hits corrupted ring payloads in production on AWS Graviton (ARM64)."
              prompt="Why did loom immediately fail the unit test locally on x86-64 while the 10-million-run SC interleaver passed?"
              options={[
                {
                  id: 'a',
                  label: 'SC assumes immediate global store visibility while Relaxed permits stale reads',
                  detail: 'loom models C11 reads-from graphs so a relaxed load can observe older values.',
                },
                {
                  id: 'b',
                  label: 'SC fuzzers disable LLVM optimizations that reorder non-atomic memory reads',
                  detail: 'Compiling with release flags removes Relaxed store buffers on x86-64 hosts.',
                },
                {
                  id: 'c',
                  label: 'DPOR converts relaxed atomics into seq_cst fences during tree backtracking',
                  detail: 'Adding seq_cst barriers exposes compiler register promotion across threads.',
                },
                {
                  id: 'd',
                  label: 'ARM64 hardware rejects Acquire loads unless paired with explicit DMB ISHLD',
                  detail: 'Sequential consistency fails whenever cache lines bounce across NUMA nodes.',
                },
              ]}
              correctId="a"
              explanation="An SC interleaver steps threads one instruction at a time against a single globally coherent memory array—so once the producer stores the payload before tail, every SC interleaving sees the payload. loom implements the C11 axiomatic model (mo + rf), explicitly allowing a Relaxed consumer to read the new tail alongside a stale payload entry until paired with Release/Acquire."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why SC Interleaving Misses Weak-Memory Bugs:</strong> In an SC interleaver, stepping threads
                one instruction at a time enforces global store visibility—so writing the payload before{' '}
                <code>tail</code> always makes the payload visible to any subsequent read. By contrast,{' '}
                <code>loom</code> builds the C11/RC11 <code>mo + rf</code> execution graph and explicitly tests stale{' '}
                <code>reads-from</code> edges allowed under <code>Relaxed</code> (Option A).
              </p>
              <p>
                Revisit Chapter 2 (<code>CppMemoryOrderLitmusLab</code>): on ARMv8/Graviton, a <code>Relaxed</code> load
                compiles to a plain <code>LDR</code> with no ordering against prior or subsequent loads, whereas{' '}
                <code>Acquire</code> compiles to <code>LDAR</code> / ARMv8.3 <code>LDAPR</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'tla-plus-deterministic-simulation-and-sota',
      number: '10.2.2',
      title: 'TLA+ Temporal Specs, Deterministic Simulation Testing & SOTA',
      depth: 'sota',
      summary:
        'Verifying Safety (□P) and Liveness (◇Q) protocol invariants with TLA+/TLC, virtualizing clocks/RNG/faults with Deterministic Simulation Testing (FoundationDB, Turmoil, MadSim, Antithesis), and CI verification sizing.',
      prerequisites: [
        'Section 10.2.1: Stateless model checking and DPOR limits',
        'Chapter 3: Condition variables & spurious/lost wakeups',
        'Chapter 9: Async task cancellation & bounded backpressure',
      ],
      terms: [
        'TLA+ (Temporal Logic of Actions)',
        'Safety Invariant (□P) vs. Liveness (◇Q)',
        'Deterministic Simulation Testing (DST)',
        'Turmoil / MadSim',
        'Antithesis',
      ],
      slides: [
        {
          id: 'tla-plus-safety-liveness-specs',
          title: 'Formal Protocol Design Before Code: TLA+ & TLC',
          subtitle: 'Separating Safety ("nothing bad happens") from Liveness ("progress eventually occurs") at design time',
          tag: 'State of the Art · Formal Methods',
          takeaway:
            'TLA+ verifies protocol designs (lost wakeups, SMR epoch safety, Raft leader leases) over every reachable state before a single line of production code is written.',
          visual: (
            <CodeWalkthrough
              title="TLA+ Spec Catching a Classic Condition-Variable Lost Wakeup"
              filename="LostWakeup.tla"
              language="c"
              code={TLA_PLUS_SPEC}
              steps={[
                {
                  title: 'State Space & Initial Predicate',
                  lines: [1, 3, 4, 6],
                  tag: 'State Variables',
                  explanation:
                    'A TLA+ specification models abstract protocol state (ready, checked, waiting, notified) via mathematical predicates rather than low-level memory addresses.',
                },
                {
                  title: 'Consumer Checks Predicate Before Entering Sleep',
                  lines: [8, 9, 10, 17, 18],
                  tag: 'Pre-Lock Gap',
                  explanation:
                    'Consumer checks ~ready (ConsumerCheck) and sets waiting = TRUE later (ConsumerSleep) without re-checking ready—leaving an interleaving window between check and sleep.',
                },
                {
                  title: 'Producer Signals Edge-Triggered Wakeup in the Gap',
                  lines: [12, 13, 14, 15],
                  tag: 'Lost Signal',
                  explanation:
                    'Producer sets ready = TRUE and fires notified\' = waiting. When waiting is still FALSE, the edge-triggered signal is lost before Consumer sleeps!',
                },
                {
                  title: 'Next/Spec & Safety (□) / Liveness (◇) Counterexample',
                  lines: [25, 26, 28, 29],
                  tag: 'Counterexample Trace',
                  explanation:
                    'Running TLC on Spec explores all reachable states and prints the exact 3-step counterexample (ConsumerCheck → ProducerSet → ConsumerSleep) violating NoLostWakeup (ready ∧ waiting ∧ ~notified) and EventuallyRun!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Formal Principle (Alpern &amp; Schneider, IPL 1985; Lamport 1994):</strong> Every temporal
                property decomposes into a <strong>Safety</strong> property (<code>□P</code>, "a bad state never occurs" —
                refutable by a finite prefix trace) and a <strong>Liveness</strong> property (<code>◇Q</code>, "a good
                state eventually occurs" — refutable only by an infinite cycle under fairness hypotheses{' '}
                <code>WF</code>/<code>SF</code>).
              </p>
              <Callout kind="production" title="Real Industry TLA+ Wins (AWS, MongoDB, CockroachDB)">
                AWS famously documented (Newcombe et al., CACM 2015) using TLA+ to uncover a subtle 35-step replication
                data-loss bug in DynamoDB and S3 lock/lease protocols that passed extensive integration tests. Modern
                teams pair <strong>TLC</strong> (explicit BFS state explorer) with <strong>Apalache</strong> (symbolic
                SMT-backed model checker) when state integers or sets grow large.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Temporal Logic of Actions (TLA) & Specifying Systems',
              authors: 'Leslie Lamport',
              venue: 'ACM TOPLAS (1994) / Addison-Wesley (2002)',
              year: 2002,
              note: 'Canonical specification language for concurrent and distributed state machines.',
            },
            {
              label: 'How Amazon Web Services Uses Formal Methods',
              authors: 'Chris Newcombe, Tim Rath, Fan Zhang, Bogdan Munteanu, Marc Brooker & Michael Deardeuff',
              venue: 'Communications of the ACM (Vol. 58, No. 4)',
              year: 2015,
              note: 'Empirical report on TLA+ catching deep concurrency/distributed bugs before implementation.',
            },
          ],
        },
        {
          id: 'deterministic-simulation-testing',
          title: 'Deterministic Simulation Testing (DST): Virtualizing Time & Chaos',
          subtitle: 'Reproducing 1-in-1,000,000 timer, network, disk, and async cancellation failures from a single u64 seed',
          tag: 'State of the Art · DST',
          fragments: 3,
          takeaway:
            'By replacing OS clocks, RNG, sockets, disk I/O, and thread scheduling with seeded deterministic simulators, DST compresses months of cluster chaos into seconds with 100% replay.',
          visual: (
            <div className="lab-card">
              <DstArchitectureSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">1. Virtual Clock Speedup</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When all simulated nodes block on timers (e.g., 30 s lease timeout), the simulator jumps virtual
                      time directly to the next event—testing <strong>1,000 hours of faults in seconds</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">2. Seeded Fault Injection</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      FoundationDB (2014), TigerBeetle (VOPR), Tokio <code>Turmoil</code>, and <code>MadSim</code>{' '}
                      inject asymmetric partitions, packet reordering, partial <code>write()</code>s, and{' '}
                      <code>SIGKILL</code> crashes driven solely by one <code>u64</code> seed.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">3. Antithesis (Hypervisor DST)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When refactoring existing multi-language binaries (Go/C++/JVM) is impractical,{' '}
                      <strong>Antithesis</strong> runs full Linux containers inside a deterministic x86-64 hypervisor—making
                      even unmodified OS threads and syscalls replayable!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How FoundationDB Revolutionized Systems Testing (Will Wilson, 2014):</strong> Instead of
                treating simulation as a toy mock, FoundationDB wrote an abstract I/O interface (<code>Flow</code>) so
                the <em>exact same C++ storage/consensus code</em> compiled against either real Linux epoll/POSIX or an
                in-memory deterministic simulator. Every night, fleets ran millions of simulated years with injected disk
                corruption and rack failures—turning week-long Heisenbugs into 5-second deterministic unit tests!
              </p>
            </>
          ),
          references: [
            {
              label: 'Testing Distributed Systems w/ Deterministic Simulation',
              authors: 'Will Wilson (FoundationDB)',
              venue: 'Strange Loop Conference',
              year: 2014,
              note: 'Pioneered virtualized time, network, disk, and seeded actor scheduling for distributed databases.',
            },
            {
              label: 'FoundationDB: A Distributed Unbundled Transactional Key Value Store',
              authors: 'Jingyu Zhou, Meng Xu, Alexander Shraer, et al.',
              venue: 'ACM SIGMOD',
              year: 2021,
              note: 'Documents FoundationDB’s Flow actor framework and simulation-driven correctness at scale.',
            },
          ],
        },
        {
          id: 'verification-scale-and-cost-comparison',
          title: 'The Concurrency Verification Matrix: Scope, Overhead & CLI Playbook',
          subtitle: 'Matching each bug class—data races, weak memory, UB aliasing, deadlocks, and async chaos—to the right tool',
          tag: 'State of the Art · Playbook',
          takeaway:
            'No single verifier catches all concurrency defects: pair TSan/lockdep on full builds, loom/MIRI on lock-free cores, TLA+ on protocols, and DST on distributed async flows.',
          visual: (
            <div className="lab-card">
              <MetricChart
                title="Typical Execution Overhead vs. Real-Time Speed (Log₁₀ Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'DST (Turmoil / MadSim)',
                    sublabel: 'Virtual clock skips sleeps → often FASTER than wall time for timer tests',
                    value: 1,
                    displayValue: '0.01×–1× (virtual time)',
                    tone: 'ok',
                  },
                  {
                    label: 'Linux lockdep (CONFIG_PROVE_LOCKING)',
                    sublabel: 'Lock-class graph check on every lock acquire/release',
                    value: 3.5,
                    displayValue: '~2×–5× (lock paths)',
                    tone: 'teal',
                  },
                  {
                    label: 'ThreadSanitizer (-fsanitize=thread / go -race)',
                    sublabel: 'FastTrack 64-bit shadow memory checks on every load/store',
                    value: 8,
                    displayValue: '~5×–10× CPU · 5–9× RAM',
                    tone: 'accent',
                  },
                  {
                    label: 'MIRI (-Zmiri-tree-borrows)',
                    sublabel: 'Full MIR abstract-machine interpretation + aliasing provenance',
                    value: 250,
                    displayValue: '~100×–500× (unit tests)',
                    tone: 'warn',
                  },
                  {
                    label: 'Rust loom (Exhaustive C11 DPOR)',
                    sublabel: 'Explores all Mazurkiewicz classes × C11 reads-from graphs',
                    value: 5000,
                    displayValue: 'Exponential (>4T explodes)',
                    tone: 'danger',
                  },
                ]}
                footnote="Use MIRI + loom on isolated 50-line primitives; run TSan/lockdep on integration suites; run DST (Turmoil/MadSim) for multi-node async chaos."
              />

              <div className="panel-box" style={{ padding: '0.55rem 0.75rem', overflowX: 'auto' }}>
                <table className="state-trace-table" style={{ fontSize: '0.76rem' }}>
                  <thead>
                    <tr>
                      <th>Bug Class</th>
                      <th>Best Verifier</th>
                      <th>Live CLI / Invocation</th>
                      <th>Blind Spot</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Unsynced R/W Data Race</td>
                      <td className="mono" style={{ fontWeight: 700 }}>TSan / go -race</td>
                      <td className="mono">clang++ -fsanitize=thread -g -O2</td>
                      <td>Misses unobserved branches &amp; incidental HB</td>
                    </tr>
                    <tr>
                      <td>AB–BA / IRQ Deadlock</td>
                      <td className="mono" style={{ fontWeight: 700 }}>Linux lockdep</td>
                      <td className="mono">CONFIG_PROVE_LOCKING=y (dmesg)</td>
                      <td>Requires lock paths to be executed once</td>
                    </tr>
                    <tr>
                      <td>C11 Relaxed / ABA Atomics</td>
                      <td className="mono" style={{ fontWeight: 700 }}>Rust loom / GenMC</td>
                      <td className="mono">RUSTFLAGS=&quot;--cfg loom&quot; cargo test --release</td>
                      <td>State explosion past ~3–4 threads</td>
                    </tr>
                    <tr>
                      <td>Pointer Aliasing / UB</td>
                      <td className="mono" style={{ fontWeight: 700 }}>MIRI</td>
                      <td className="mono">MIRIFLAGS=&quot;-Zmiri-tree-borrows&quot; cargo +nightly miri test</td>
                      <td>Cannot run external C FFI / syscalls</td>
                    </tr>
                    <tr>
                      <td>Async Select / Raft Timers</td>
                      <td className="mono" style={{ fontWeight: 700 }}>Turmoil / MadSim</td>
                      <td className="mono">MADSIM_TEST_SEED=0x9f3a cargo test</td>
                      <td>Leaks if unmocked HashMap/time used</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Principal Engineer Reference Rule:</strong> Notice how each layer plugs the exact blind spot of
                the others. <code>TSan</code> scales to million-line C++/Go services but misses <code>Relaxed</code>{' '}
                visibility anomalies that pass on x86; <code>loom</code> catches <code>Relaxed</code> bugs exhaustively
                but collapses beyond ~4 threads; <code>shuttle</code> (PCT) bridges medium-sized concurrent components;
                and <code>DST</code> + <code>TLA+</code> validate multi-node timers, cancellation safety (Chapter 9), and
                fault tolerance end-to-end!
              </p>
            </>
          ),
        },
        {
          id: 'production-tuning-cliffs-verification',
          title: 'Production Verification Cliffs: Shadow OOM, Loom Explosion & Seed Leaks',
          subtitle: 'Why verification pipelines silently fail or OOM in CI—and how Staff engineers harden them',
          tag: 'State of the Art · Production Cliffs',
          fragments: 3,
          takeaway:
            'Always size CI containers for TSan’s 5–9× shadow RAM, bound loom/shuttle to small kernels, and forbid unseeded HashMap/SystemTime calls inside DST suites.',
          visual: (
            <div className="lab-card">
              <VerificationCliffsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Cliff 1: TSan Shadow OOM &amp; FFI</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Running TSan inside default 2 GiB CI pods triggers cgroup OOM kills (<code>exit 137</code>). Worse,
                      custom kernel <code>io_uring</code> mmap rings or inline asm bypass TSan instrumentation unless
                      annotated with <code>__tsan_acquire</code>/<code>__tsan_release</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Cliff 2: Unbounded loom Tests</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Adding a 4th thread or 1 extra atomic loop iteration in <code>loom</code> can jump from 2,000 to
                      50M branches. Use <code>LOOM_MAX_PREEMPTIONS=3</code> + <code>LOOM_CHECKPOINT_FILE</code> in CI
                      and isolate primitives cleanly.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                    <div className="panel-box-title">Cliff 3: Hidden DST Seed Leaks</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      One stray <code>std::collections::HashMap</code> (random OS SipHash key!),{' '}
                      <code>SystemTime::now()</code>, or unmocked OS thread silently destroys DST determinism. Enforce a
                      CI canary test that runs the same seed twice and asserts byte-identical event logs!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of the Three Verification Cliffs:</strong> Look at the three failure modes in the
                diagram above: (1) <strong>TSan Shadow OOM &amp; FFI</strong> happens because TSan allocates 4–9× extra
                virtual/RSS shadow memory (crashing small 2 GiB CI pods) and is blind to kernel <code>io_uring</code>{' '}
                ring mmaps unless manually annotated; (2) <strong>Unbounded loom Tests</strong> suffer exponential state
                explosion past 3–4 threads unless bounded with <code>LOOM_MAX_PREEMPTIONS=3</code>; and (3){' '}
                <strong>Hidden DST Seed Leaks</strong> silently break replay whenever one unmocked{' '}
                <code>HashMap</code> (random SipHash seed) or <code>SystemTime::now()</code> slips into the codebase.
              </p>
              <Callout kind="production" title="CI Canary Pattern: Determinism Self-Check">
                A battle-tested DST discipline from FoundationDB and TigerBeetle: reserve a fast nightly CI check that
                executes a 60-second chaotic simulation twice with the exact same <code>seed</code> and compares the
                cryptographic hash of all state transitions. If the hashes diverge by even 1 bit, someone introduced a
                nondeterministic clock, RNG, pointer-address sort, or unseeded hash map—blocking merge immediately!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-tla-and-dst-sota',
          title: 'Diagnostic Check: Choosing the Right Verification Architecture',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.2.2',
          takeaway:
            'Deterministic Simulation Testing virtualizes clocks, PRNG, network/disk faults, and task polling under one seed to turn rare multi-node async bugs into instant CI replays.',
          visual: (
            <CheckQuestion
              scenario="A distributed storage team hits a once-per-month data-loss bug caused by the exact overlap of a Raft leader timeout, a slow NVMe fsync stall, and a dropped tokio::select! branch canceling an in-flight write."
              prompt="Which testing architecture provides deterministic, fast CI reproduction of this multi-node timer and async failure?"
              options={[
                {
                  id: 'a',
                  label: 'ThreadSanitizer (-fsanitize=thread) attached to a live Kubernetes staging pod',
                  detail: 'Shadow vector clocks replay network partitions and disk fsync timeouts.',
                },
                {
                  id: 'b',
                  label: 'Exhaustive DPOR via Rust loom across the entire distributed storage binary',
                  detail: 'Stateless model checking scales cleanly across 5 nodes and 10,000 messages.',
                },
                {
                  id: 'c',
                  label: 'Linux lockdep enabled with CONFIG_PROVE_LOCKING on the NVMe block driver',
                  detail: 'Lock-class cycle graphs prove Raft safety across async task cancellations.',
                },
                {
                  id: 'd',
                  label: 'Deterministic Simulation Testing virtualizing clocks, RNG, faults, and tasks',
                  detail: 'Controlling one seed reproduces multi-node timers and crashes 100% in CI.',
                },
              ]}
              correctId="d"
              explanation="Multi-node timer expirations, disk fsync stalls, and tokio::select! task interleavings span far more threads/steps than exhaustive DPOR (loom) can handle and are completely invisible to TSan or lockdep. Deterministic Simulation Testing (Turmoil, MadSim, FoundationDB, Antithesis) virtualizes time, PRNG, network/disk faults, and async polling under one seed so the failure replays 100% deterministically in seconds."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Chapter 10 Capstone Synthesis:</strong> Across Chapters 1–10, you progressed from formal{' '}
                <em>Linearizability</em> and <em>Herlihy’s Consensus Hierarchy</em> (Ch 1), to hardware/language{' '}
                <em>Memory Models</em> (Ch 2), <em>Scalable Locks</em> (Ch 3),{' '}
                <em>Transactional Memory &amp; Opacity</em> (Ch 4), <em>Lock-Free SMR</em> (Ch 5),{' '}
                <em>Elimination, Wait-Free Helping &amp; Durable Linearizability</em> (Ch 6),{' '}
                <em>Concurrent Indexes &amp; OLC</em> (Ch 7), <em>Concurrent Task Schedulers</em> (Ch 8),{' '}
                <em>Async I/O &amp; Thread-per-Core</em> (Ch 9), and now{' '}
                <em>Sanitizers, DPOR, TLA+, and Deterministic Simulation</em> (Ch 10) to verify every invariant in
                production. (Data-parallel scan/sort, GPU SIMT/Roofline, and MPI collectives are covered in the
                companion Parallel Computing handbook.)
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
