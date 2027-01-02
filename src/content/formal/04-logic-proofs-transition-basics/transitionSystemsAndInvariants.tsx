import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { TransitionInvariantLab } from './labs/TransitionInvariantLab';

function TransitionSystemTupleSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Transition system tuple (S, S0, ->) showing initial state s0, reachable transitions to s1, s2, s3, an unreachable state u0, and execution traces"
    >
      <defs>
        <marker id="ts4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ts4-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: State Space & Transitions */}
      <rect x="14" y="10" width="484" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Transition System (S, S0, →)
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        State space S · Initial states S0 ⊆ S · Transition relation → ⊆ S × S
      </text>

      {/* s0 (Init) */}
      <circle cx="82" cy="126" r="28" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="82" y="123" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s0 ∈ S0
      </text>
      <text x="82" y="137" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        idle, 0
      </text>

      {/* s1 */}
      <circle cx="204" cy="88" r="26" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="204" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s1
      </text>
      <text x="204" y="99" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        lock, 1
      </text>

      {/* s2 */}
      <circle cx="204" cy="166" r="26" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="204" y="163" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s2
      </text>
      <text x="204" y="177" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        wait, 0
      </text>

      {/* s3 */}
      <circle cx="326" cy="126" r="26" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="326" y="123" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        s3
      </text>
      <text x="326" y="137" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        done, 0
      </text>

      {/* Unreachable zone */}
      <rect x="382" y="64" width="104" height="128" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="434" y="82" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">
        Unreachable
      </text>
      <circle cx="434" cy="126" r="26" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="434" y="123" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        u0 ∈ S
      </text>
      <text x="434" y="137" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        done, 1
      </text>
      <text x="434" y="176" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        no path from S0
      </text>

      {/* Transitions */}
      <line x1="109" y1="116" x2="174" y2="95" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ts4-arr)" />
      <line x1="109" y1="136" x2="174" y2="157" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ts4-arr)" />
      <line x1="230" y1="95" x2="296" y2="116" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ts4-arr)" />
      <path d="M 204 140 L 204 118" fill="none" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#ts4-arr-ok)" />
      <path d="M 326 152 Q 204 202 88 156" fill="none" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#ts4-arr-ok)" />

      {/* Right: Execution Traces */}
      <rect x="514" y="10" width="292" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="530" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        B. Execution Traces σ
      </text>
      <text x="530" y="49" fontSize="9.8" fill="var(--text-muted)">
        Paths starting in S0 following → step by step
      </text>

      <rect x="530" y="64" width="260" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="542" y="83" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Trace σ₁ (Direct Acquire)
      </text>
      <text x="542" y="101" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        s0 → s1 → s3 → s0 → ...
      </text>
      <text x="542" y="114" fontSize="9" fill="var(--text-muted)">
        Every step satisfies (s_i, s_&#123;i+1&#125;) ∈ →
      </text>

      <rect x="530" y="134" width="260" height="60" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="542" y="153" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Trace σ₂ (Contention Path)
      </text>
      <text x="542" y="171" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        s0 → s2 → s1 → s3 → ...
      </text>
      <text x="542" y="185" fontSize="9" fill="var(--text-muted)">
        Non-determinism branches at s0!
      </text>
    </svg>
  );
}

function ReachabilityBfsTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Breadth-First Search reachability exploration by depth level discovering a shortest counterexample trace s0 to s1 to s4"
    >
      <defs>
        <marker id="bfs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="bfs-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="486" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--text)">
        A. Breadth-First Search (BFS) Reachability Tree
      </text>

      {/* Depth labels */}
      <text x="72" y="56" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">Depth 0</text>
      <text x="208" y="56" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">Depth 1</text>
      <text x="394" y="56" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">Depth 2</text>

      {/* Nodes */}
      <rect x="34" y="102" width="76" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="72" y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">s0 (Init)</text>

      <rect x="166" y="72" width="84" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="208" y="94" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">s1 (try)</text>

      <rect x="166" y="136" width="84" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="208" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">s2 (ok)</text>

      <rect x="336" y="72" width="128" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="400" y="94" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">s4: BUG (¬P)!</text>

      <rect x="336" y="136" width="128" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="400" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">s3: Safe Done</text>

      {/* Arrows */}
      <line x1="110" y1="112" x2="162" y2="92" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bfs-arr)" />
      <line x1="110" y1="128" x2="162" y2="152" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bfs-arr)" />
      <line x1="250" y1="90" x2="332" y2="90" stroke="var(--danger)" strokeWidth="2.1" markerEnd="url(#bfs-arr-danger)" />
      <line x1="250" y1="154" x2="332" y2="154" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bfs-arr)" />

      {/* Right Summary Box */}
      <rect x="514" y="10" width="292" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="530" y="32" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        B. Shortest Counterexample Trace
      </text>
      <rect x="530" y="48" width="260" height="58" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="542" y="68" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Witness: s0 → s1 → s4
      </text>
      <text x="542" y="88" fontSize="9.4" fill="var(--text-secondary)">
        BFS guarantees the minimal step count to ¬P.
      </text>
      <rect x="530" y="118" width="260" height="64" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="542" y="138" fontSize="10" fontWeight="700" fill="var(--text)">
        Reachability vs. State Explosion
      </text>
      <text x="542" y="155" fontSize="9.2" fill="var(--text-secondary)">
        k 32-bit ints = 2^(32k) states! When graphs
      </text>
      <text x="542" y="170" fontSize="9.2" fill="var(--text-secondary)">
        outgrow memory, we prove invariants inductively.
      </text>
    </svg>
  );
}

function InductiveStrengtheningVennSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Set diagram showing Reachable states R inside Strengthened Inductive Invariant I inside Safety Property P, and an unreachable Counterexample to Induction u0 in P minus I transitioning out of P to u1"
    >
      <defs>
        <marker id="venn-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Universe S */}
      <rect x="14" y="10" width="516" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Full State Space S (All Variable Assignments)
      </text>

      {/* Safety Property P */}
      <rect x="26" y="44" width="376" height="152" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="38" y="63" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Safety Property P (True on Reachable, NOT Inductive!)
      </text>

      {/* Strengthened Inductive Invariant I */}
      <rect x="38" y="74" width="240" height="110" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="50" y="93" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Strengthened I (Closed under →)
      </text>

      {/* Reachable States R */}
      <rect x="52" y="104" width="160" height="66" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="132" y="128" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Reachable R (from S0)
      </text>
      <text x="132" y="146" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        S0 ⊆ R ⊆ I ⊆ P
      </text>

      {/* CTI u0 inside P \ I */}
      <rect x="292" y="98" width="98" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="341" y="117" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        u0 ∈ P \ I
      </text>
      <text x="341" y="132" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Unreachable CTI
      </text>

      {/* Bad State u1 outside P */}
      <rect x="416" y="118" width="102" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="467" y="137" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        u1 ∉ P
      </text>
      <text x="467" y="152" textAnchor="middle" fontSize="8.6" fill="var(--danger)">
        Breaks Safety!
      </text>

      {/* Escape Arrow */}
      <line x1="390" y1="122" x2="414" y2="134" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#venn-arr-danger)" />

      {/* Right Explanation Box */}
      <rect x="544" y="10" width="262" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="560" y="33" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why Strengthening Works
      </text>
      <rect x="560" y="48" width="230" height="68" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="572" y="67" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        1. Why P Fails Direct Induction
      </text>
      <text x="572" y="84" fontSize="9.2" fill="var(--text-secondary)">
        1-step induction tests ALL states in P,
      </text>
      <text x="572" y="99" fontSize="9.2" fill="var(--text-secondary)">
        so unreachable u0 leaks to u1 ∉ P!
      </text>

      <rect x="560" y="126" width="230" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="572" y="145" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        2. How I Fixes It
      </text>
      <text x="572" y="162" fontSize="9.2" fill="var(--text-secondary)">
        Carve away u0 (I excludes CTIs) while
      </text>
      <text x="572" y="177" fontSize="9.2" fill="var(--text-secondary)">
        keeping R ⊆ I so no step ever exits I.
      </text>
    </svg>
  );
}

const LOOP_INVARIANT_RUST = `/// Pre-condition {P}: arr is sorted ascending; lo <= hi <= arr.len()
/// Post-condition {Q}: returns Some(idx) iff arr[idx] == target
fn binary_search(arr: &[i32], target: i32) -> Option<usize> {
    let mut lo: usize = 0;
    let mut hi: usize = arr.len(); // half-open interval [lo, hi)

    // Loop Invariant {I}:
    //   0 <= lo <= hi <= arr.len() AND
    //   if target exists in arr, its index lies inside [lo, hi)
    while lo < hi {
        let mid = lo + (hi - lo) / 2; // prevents (lo + hi) overflow!
        if arr[mid] == target {
            return Some(mid);
        } else if arr[mid] < target {
            lo = mid + 1; // preserves I: arr[0..=mid] < target
        } else {
            hi = mid;     // preserves I: arr[mid..hi] > target
        }
    }
    None // Termination (lo == hi => [lo, hi) empty) + I => target absent!
}`;

export const transitionSystemsAndInvariantsTopic: Topic = {
  id: 'transition-systems-and-invariants',
  number: '1.2',
  title: 'Transition Systems, Kripke Structures & Loop/State Invariants',
  summary:
    'Formalize programs and distributed protocols as transition systems and Kripke structures, trace reachability graphs, prove loop contracts via Hoare triples, master inductive invariant strengthening against Counterexamples to Induction (CTI), and explore 2024–2026 automated verification and Staff/Principal production workflows.',
  status: 'ready',
  sections: [
    {
      id: 'state-space-transition-relations-kripke',
      number: '1.2.1',
      title: 'Transition Systems, Kripke Structures & Reachability Graphs',
      depth: 'mechanism',
      summary:
        'Model stateful software as (S, S0, ->), attach logical labels via Kripke structures (S, S0, ->, AP, L), step through a hand-traceable lease transition trace, and understand Breadth-First Search (BFS) counterexample discovery.',
      prerequisites: ['Topic 1.1 (Propositional & Predicate Logic)'],
      terms: [
        'Transition System (S, S0, ->)',
        'Execution Trace',
        'Kripke Structure',
        'Atomic Propositions (AP)',
        'Reachability Graph',
      ],
      slides: [
        {
          id: 'transition-system-tuple-and-traces',
          title: 'Transition Systems (S, S0, →) & Execution Traces',
          subtitle: 'Every protocol, state machine, or loop boils down to states, starting states, and legal one-step moves',
          tag: 'Mechanism · State Machines',
          fragments: 2,
          takeaway:
            'A Transition System (S, S0, →) defines ALL possible behaviors of a system mathematically—distinguishing reachable paths from unreachable variable combinations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TransitionSystemTupleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Three Mathematical Ingredients</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>State Space <MathFormula tex="S" />:</strong> Cartesian product of every variable&apos;s
                      type (e.g., <MathFormula tex="\text{pc} \times \text{lock}" />).{' '}
                      <strong>Initial States <MathFormula tex="S_0 \subseteq S" />:</strong> Legal starting
                      configurations. <strong>Transition Relation <MathFormula tex="\to \;\subseteq S \times S" />:</strong>{' '}
                      Allowed single atomic steps <MathFormula tex="(s, s') \in \;\to" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Non-Determinism &amp; Execution Traces</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A single state <MathFormula tex="s_0" /> may have <em>multiple</em> outgoing arrows (which thread
                      runs next? does a packet drop?). An <strong>execution trace</strong>{' '}
                      <MathFormula tex="\sigma = s_0 \to s_1 \to s_2 \to \dots" /> is any valid sequence starting in{' '}
                      <MathFormula tex="S_0" /> where every hop belongs to <MathFormula tex="\to" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Everything you sketched informally on Slide 1—circles for the traffic light and boxes for the 2-process
                mutex—now gets its universal mathematical name: a <strong>Transition System</strong>{' '}
                <MathFormula tex="(S, S_0, \to)" />. Look at Panel A above. The state space <MathFormula tex="S" /> is
                every conceivable assignment to all modeled variables (such as program counters, locks, queues, and
                clocks). The starting subset <MathFormula tex="S_0 \subseteq S" /> pins down legal boot states (here{' '}
                <code>s0</code>, where the process is <code>idle</code> and the lock is <code>0</code>). And the
                transition relation <MathFormula tex="\to \;\subseteq S \times S" /> lists every legal single-step hop{' '}
                <MathFormula tex="(s, s')" />.
              </p>
              <p>
                Notice the dashed box labeled &quot;Unreachable&quot; on the right side of Panel A. State{' '}
                <code>u0 = (done, 1)</code> belongs to the Cartesian product <MathFormula tex="S" />—nothing stops you
                from plugging those values into the struct fields—yet no chain of arrows starting at <code>s0</code> can
                ever reach it. We define the <strong>reachable set <MathFormula tex="R" /></strong> inductively: every
                state in <MathFormula tex="S_0" /> is in <MathFormula tex="R" />, and whenever{' '}
                <MathFormula tex="s \in R" /> and <MathFormula tex="s \to s'" />, the successor{' '}
                <MathFormula tex="s'" /> joins <MathFormula tex="R" /> as well.
              </p>
              <p>
                Panel B shows how non-determinism produces branching execution traces from the exact same starting
                state. At <code>s0</code>, the system can either acquire the lock directly (<MathFormula tex="\sigma_1" />)
                or take a contention path first (<MathFormula tex="\sigma_2" />). Whether you are modeling a hardware
                pipeline, an Operating System (OS) scheduler, or a consensus cluster, this single three-part tuple lets
                us describe <em>all</em> valid behaviors without committing to any single test schedule.
              </p>
            </>
          ),
          terms: ['Transition System (S, S0, ->)', 'Execution Trace'],
          references: [
            {
              label: 'Principles of Model Checking',
              authors: 'Baier, C., & Katoen, J.-P.',
              venue: 'MIT Press',
              year: 2008,
            },
          ],
        },
        {
          id: 'kripke-structures-and-reachability-trace',
          title: 'Kripke Structures (S, S0, →, AP, L) & Hand-Traceable Execution',
          subtitle: 'Attaching Atomic Propositions (AP) via labeling L(s) turns raw memory snapshots into logical claims',
          tag: 'Mechanism · Kripke Semantics',
          fragments: 2,
          takeaway:
            'A Kripke Structure augments (S, S0, →) with Atomic Propositions AP and a labeling map L: S → 2^AP, letting logic predicates inspect each state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Hand-Traceable Lease Protocol Execution (Kripke Labeling)"
                columns={['State Field / AP', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: 's0 (Init ∈ S0)',
                    summary: 'Initial state: neither client holds the lease; fence_epoch = 1.',
                    status: 'ok',
                    state: {
                      'c0_state': 'IDLE',
                      'c1_state': 'IDLE',
                      'lease_owner': 'NONE',
                      'fence_epoch': '1',
                      'L(s) [True APs]': '{safe_mutex}',
                    },
                  },
                  {
                    label: 's1 (c0 Acquires)',
                    summary: 'Client 0 acquires lease at epoch 1; Kripke label adds {c0_active}.',
                    status: 'normal',
                    state: {
                      'c0_state': 'ACTIVE',
                      'c1_state': 'IDLE',
                      'lease_owner': 'C0',
                      'fence_epoch': '1',
                      'L(s) [True APs]': '{c0_active, safe_mutex}',
                    },
                  },
                  {
                    label: 's2 (TTL Expires, Bug!)',
                    summary: 'Lease Time-To-Live (TTL) expires without fencing Client 0; Client 1 acquires at epoch 2!',
                    status: 'fault',
                    state: {
                      'c0_state': 'ACTIVE (stale!)',
                      'c1_state': 'ACTIVE',
                      'lease_owner': 'C1',
                      'fence_epoch': '2',
                      'L(s) [True APs]': '{c0_active, c1_active} -> ¬safe_mutex!',
                    },
                  },
                  {
                    label: 's3 (Fenced Rejection)',
                    summary: 'With storage fencing check (req_epoch == fence_epoch), stale C0 write is rejected safely.',
                    status: 'ok',
                    state: {
                      'c0_state': 'STALE_REJECTED',
                      'c1_state': 'ACTIVE',
                      'lease_owner': 'C1',
                      'fence_epoch': '2',
                      'L(s) [True APs]': '{c1_active, safe_mutex}',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Labeling Function L: S → 2^AP</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Logic doesn&apos;t know what a struct field means until <strong>Atomic Propositions (AP)</strong>{' '}
                      project raw state into Booleans: e.g., <code>c0_active &lt;=&gt; (c0_state == ACTIVE)</code>,{' '}
                      <code>safe_mutex &lt;=&gt; !(c0_active /\ c1_active)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Left-Total Requirement in Classic Kripke</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Classic Kripke structures assume every state has at least one outgoing transition (
                      <MathFormula tex="\forall s \in S,\, \exists s' \in S: s \to s'" />)—adding self-loops{' '}
                      <MathFormula tex="s \to s" /> on halted states so traces remain infinite (stuttering).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A raw transition system knows how variables change, yet logical formulas like{' '}
                <code>safe_mutex</code> speak in terms of named Boolean facts rather than raw struct fields. Adding a
                set of <strong>Atomic Propositions (AP)</strong> and a labeling function{' '}
                <MathFormula tex="L: S \to 2^{\text{AP}}" /> produces a <strong>Kripke Structure</strong>, giving every
                state snapshot a precise logical badge. Notice how clean this abstraction is: two distinct concrete
                states with different epoch numbers—say <code>fence_epoch = 2</code> versus{' '}
                <code>fence_epoch = 99</code>—can share the exact same Kripke label{' '}
                <code>&#123;c1_active, safe_mutex&#125;</code>, letting temporal logics such as Linear Temporal Logic
                (LTL) and Temporal Logic of Actions Plus (TLA+) reason cleanly without getting bogged down in low-level
                encodings.
              </p>
              <p>
                Click through the four lease-protocol steps in the trace above and watch the <code>L(s)</code> row. At{' '}
                <code>s0</code>, neither client is active so <code>safe_mutex</code> holds vacuously. At <code>s1</code>,
                Client 0 acquires the lease at epoch 1. Then <code>s2</code> shows the classic distributed Time-To-Live
                (TTL) bug: Client 0 stalls long enough for the lease to expire, Client 1 acquires epoch 2, and both
                clients believe they own the resource—<code>L(s2)</code> flips to{' '}
                <code>&#123;c0_active, c1_active&#125;</code>, breaking <code>safe_mutex</code>! Step <code>s3</code>{' '}
                shows the fix: enforcing monotonic fencing tokens lets storage reject the stale epoch-1 write safely and
                restore the invariant.
              </p>
            </>
          ),
          terms: ['Kripke Structure', 'Atomic Propositions (AP)'],
          references: [
            {
              label: 'Model Checking (2nd ed.)',
              authors: 'Clarke, E. M., Grumberg, O., Kroening, D., Peled, D., & Veith, H.',
              venue: 'MIT Press',
              year: 2018,
            },
          ],
        },
        {
          id: 'reachability-graph-and-counterexample-witness',
          title: 'Reachability Graphs, Safety Properties & Finite Counterexamples',
          subtitle: 'How Breadth-First Search (BFS) finds shortest bug traces—and why state explosion forces induction',
          tag: 'Mechanism · Model Exploration',
          fragments: 2,
          takeaway:
            'Breadth-First Search (BFS) over the reachability graph finds the shortest counterexample trace to any safety violation—but exponential state explosion limits brute-force search.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ReachabilityBfsTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Safety = &quot;Nothing Bad Ever Happens&quot;</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A <strong>safety invariant</strong> <MathFormula tex="P \subseteq S" /> holds iff every reachable
                      state lies inside <MathFormula tex="P" /> (<MathFormula tex="R \subseteq P" />). Because failure
                      is witnessed by hitting ONE bad state <MathFormula tex="s_k \notin P" />, every safety bug has a{' '}
                      <strong>finite counterexample trace</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Reachability Alone Hits a Wall
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Four 64-bit integer variables already yield <MathFormula tex="2^{256}" /> states—more than atoms
                      in the observable universe. Explicit Breadth-First Search (BFS) cannot enumerate unbounded states,
                      motivating <strong>inductive invariants</strong> in Section 1.2.2!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Once a system is encoded as a transition graph, the most direct way to check a safety property{' '}
                <MathFormula tex="P" /> (&quot;nothing bad ever happens&quot;) is to explore every reachable state from{' '}
                <code>s0</code>. Look at Panel A above: <strong>Breadth-First Search (BFS)</strong> expands depth 0, then
                depth 1, then depth 2 layer by layer. That layer-by-layer order gives model checkers a superpower when
                things go wrong. The moment BFS lands on a bad state like <code>s4: BUG (¬P)</code>, it is guaranteed to
                hand you a <em>minimal-length counterexample trace</em>—here <code>s0 → s1 → s4</code> in two hops—rather
                than a sprawling 400-step wandering path that Depth-First Search (DFS) might stumble into.
              </p>
              <p>
                Explicit graph exploration also catches a second class of failure for free: <strong>deadlocks</strong>.
                Whenever BFS discovers a reachable state with zero outgoing non-stuttering transitions (and it is not an
                intentionally halted end state), the system has jammed with no legal next move.
              </p>
              <p>
                Unfortunately, explicit BFS runs head-first into <strong>state-space explosion</strong>. Just four
                64-bit integer variables span <MathFormula tex="2^{256}" /> possible states—far beyond all memory on
                Earth. That hard ceiling explains why we do not stop at graph search: whenever reachable graphs outgrow
                RAM, we switch to <strong>inductive proofs</strong> in the very next section to establish safety over
                unbounded or astronomical state spaces in a single step.
              </p>
            </>
          ),
          terms: ['Reachability Graph'],
        },
        {
          id: 'check-kripke-reachability',
          title: 'Diagnostic Check: Reachable vs. Unreachable States in Transition Systems',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            'Safety correctness requires P to hold on all REACHABLE states R from S0—an unreachable state violating P is NOT a bug in the transition system.',
          visual: (
            <CheckQuestion
              scenario="Consider transition system T = (S, S0, ->) with Boolean variables (a, b) so |S| = 4. Initial state is S0 = {(0, 0)}. Only two transitions exist: (0, 0) -> (1, 0) and (1, 0) -> (1, 1)."
              prompt="Which statement about safety property P: !(a == 0 && b == 1) is TRUE?"
              options={[
                {
                  id: 'a',
                  label: 'P is violated because state (0, 1) belongs to S and breaks P',
                  detail: 'Any state in the Cartesian product S counts as a counterexample.',
                },
                {
                  id: 'b',
                  label: 'P fails because T is not left-total at state (1, 1)',
                  detail: 'Halting at (1, 1) automatically falsifies safety invariants.',
                },
                {
                  id: 'c',
                  label: 'P holds on T because (0, 1) is unreachable from S0 along ->',
                  detail: 'Reachable set R = {(0,0), (1,0), (1,1)} lies entirely inside P.',
                },
                {
                  id: 'd',
                  label: 'P is vacuously True because S0 is empty',
                  detail: 'Initial state (0, 0) makes all transitions impossible.',
                },
              ]}
              correctId="c"
              explanation="The reachable states from S0 = {(0,0)} are R = {(0,0), (1,0), (1,1)}. State (0,1) exists in the syntactic state space S = {0,1}x{0,1}, yet no execution trace from S0 can ever enter it—so P holds on every reachable trace!"
            />
          ),
          notes: (
            <>
              <p>
                Start at <code>S0 = &#123;(0, 0)&#125;</code> and follow every outgoing transition to compute the exact
                reachable set: <code>(0, 0) → (1, 0) → (1, 1)</code>, and then it stops. That means{' '}
                <MathFormula tex="R = \{(0, 0), (1, 0), (1, 1)\}" />. Every single state in <MathFormula tex="R" />{' '}
                satisfies <code>!(a == 0 &amp;&amp; b == 1)</code>, so safety property <MathFormula tex="P" /> holds!
                State <code>(0, 1)</code> is a red herring inside the raw Cartesian product <MathFormula tex="S" />—Option
                A confuses syntactic states with reachable behaviors. In Section 1.2.2, you will see how unreachable
                states like <code>(0, 1)</code> come back to bite 1-step <em>inductive</em> proofs unless we strengthen
                our invariant to exclude them.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'hoare-contracts-loop-invariants-strengthening',
      number: '1.2.2',
      title: 'Hoare Contracts, Loop Invariants & Inductive Strengthening',
      depth: 'internals',
      summary:
        'Prove imperative loops using Floyd–Hoare pre-conditions, loop invariants, and post-conditions; diagnose why true safety invariants fail 1-step induction via Counterexamples to Induction (CTI); strengthen P to inductive I; and debug state machines cleanly before touching Temporal Logic of Actions Plus (TLA+) or Alloy.',
      prerequisites: ['Section 1.2.1 (Transition Systems & Reachability)'],
      terms: [
        'Hoare Triple ({P} C {Q})',
        'Loop Invariant',
        'Inductive Invariant',
        'Counterexample to Induction (CTI)',
        'Inductive Strengthening',
      ],
      slides: [
        {
          id: 'pre-post-conditions-and-loop-invariants',
          title: 'Pre-Conditions, Post-Conditions & Loop Invariants',
          subtitle: 'Proving unbounded loops in 3 finite checks: Initialization, Maintenance, and Termination',
          tag: 'Internals · Hoare Logic',
          fragments: 2,
          takeaway:
            'A Hoare triple {P} C {Q} and loop invariant I replace infinite path tracing with three local checks: Init (P ⇒ I), Maintenance ({I ∧ guard} body {I}), and Exit (I ∧ ¬guard ⇒ Q).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Binary Search Proof via Loop Invariant {I}"
                filename="binary_search.rs"
                language="rust"
                code={LOOP_INVARIANT_RUST}
                steps={[
                  {
                    title: '1. Initialization (Pre-condition P ⇒ Invariant I)',
                    lines: [4, 5],
                    explanation:
                      'Setting lo = 0 and hi = arr.len() guarantees 0 <= lo <= hi <= arr.len(), and [0, arr.len()) spans the entire slice.',
                    tag: 'Init',
                  },
                  {
                    title: '2. Maintenance ({I ∧ (lo < hi)} body {I})',
                    lines: [10, 11, 12, 13, 14, 15, 16, 17, 18],
                    explanation:
                      'Because arr is sorted, if arr[mid] < target then target cannot be in [0..=mid], so lo = mid + 1 shrinks [lo, hi) strictly while preserving I!',
                    tag: 'Maintain',
                  },
                  {
                    title: '3. Termination (I ∧ !(lo < hi) ⇒ Post-condition Q)',
                    lines: [20],
                    explanation:
                      'On exit, I gives lo <= hi and !(lo < hi) gives lo >= hi, forcing lo == hi. Empty interval [lo, lo) cannot contain target, proving None is exact.',
                    tag: 'Exit',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Partial vs. Total Correctness</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Hoare triple <MathFormula tex="\{P\}\; C \;\{Q\}" /> states <em>partial correctness</em>: if{' '}
                      <MathFormula tex="P" /> holds before <MathFormula tex="C" /> and <MathFormula tex="C" /> halts,{' '}
                      <MathFormula tex="Q" /> holds. Adding a decreasing non-negative <strong>loop variant</strong> (here{' '}
                      <code>hi - lo</code>) proves <em>total correctness</em> (termination!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Notice the Half-Open Interval Trick</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Using half-open <code>[lo, hi)</code> with unsigned <code>usize</code> avoids underflow when{' '}
                      <code>arr.len() == 0</code> or <code>mid == 0</code>—a classic binary-search bug caught instantly
                      when checking Maintenance!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of a loop invariant as a state-machine inductive invariant in disguise: every iteration of the{' '}
                <code>while</code> loop is simply one transition <MathFormula tex="s \to s'" /> updating local variables{' '}
                <code>lo</code> and <code>hi</code>. Step through the three highlights in <code>binary_search.rs</code>{' '}
                above. At <strong>Initialization</strong> (lines 4–5), setting <code>lo = 0</code> and{' '}
                <code>hi = arr.len()</code> establishes the half-open slice <code>[0, arr.len())</code>, which contains
                every index of <code>arr</code>—including empty arrays where <code>lo == hi == 0</code>.
              </p>
              <p>
                At <strong>Maintenance</strong> (lines 10–18), assume the invariant holds at the top of the loop and
                that <code>lo &lt; hi</code>. Computing <code>mid = lo + (hi - lo) / 2</code> avoids integer overflow
                on huge slices. If <code>arr[mid] == target</code>, we return immediately; if{' '}
                <code>arr[mid] &lt; target</code>, sortedness guarantees the target cannot sit in{' '}
                <code>[0..=mid]</code>, so moving <code>lo = mid + 1</code> preserves the invariant; otherwise moving{' '}
                <code>hi = mid</code> preserves it on the left half.
              </p>
              <p>
                Finally, at <strong>Exit</strong> (line 20), the invariant guarantees <code>lo &lt;= hi</code> while the
                negated loop guard guarantees <code>lo &gt;= hi</code>, forcing <code>lo == hi</code>. Because the
                half-open interval <code>[lo, lo)</code> is empty, the target cannot exist anywhere in <code>arr</code>,
                proving <code>None</code> is exact. Notice that <code>hi - lo</code> is a non-negative integer that
                shrinks strictly on every non-returning iteration, supplying the <em>termination variant</em> that turns
                partial correctness into total correctness.
              </p>
              <Callout kind="invariant" title="Three-Legged Stool of Loop Proofs">
                (1) <strong>Initialization:</strong> Holds before the first check; (2) <strong>Maintenance:</strong> If it
                holds before an iteration and the guard is true, it holds after; (3) <strong>Termination:</strong>{' '}
                Invariant plus negated guard implies the desired post-condition. Skip any leg and off-by-one bugs sneak
                through.
              </Callout>
            </>
          ),
          terms: ['Hoare Triple ({P} C {Q})', 'Loop Invariant'],
          references: [
            {
              label: 'An Axiomatic Basis for Computer Programming',
              authors: 'Hoare, C. A. R.',
              venue: 'Communications of the ACM, 12(10), pp. 576–580',
              year: 1969,
            },
            {
              label: 'Assigning Meanings to Programs',
              authors: 'Floyd, R. W.',
              venue: 'Proceedings of Symposia in Applied Mathematics, 19, pp. 19–32',
              year: 1967,
            },
          ],
        },
        {
          id: 'why-true-safety-fails-direct-induction',
          title: 'Why True Safety Properties Fail Direct Induction (CTIs)',
          subtitle: '1-step induction inspects ALL states satisfying P—including unreachable states that leak out of P',
          tag: 'Advanced Trade-Off · Induction Gap',
          fragments: 2,
          takeaway:
            'A true safety property P can fail direct 1-step induction because P ∧ → ⇒ P\' tests unreachable P-states (Counterexamples to Induction, CTIs) that transition outside P.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <InductiveStrengtheningVennSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Counterexample to Induction (CTI)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A <strong>Counterexample to Induction (CTI)</strong> is a pair <MathFormula tex="(u_0, u_1)" />{' '}
                      with <MathFormula tex="u_0 \in P" />, <MathFormula tex="u_0 \to u_1" />, and{' '}
                      <MathFormula tex="u_1 \notin P" />. If <MathFormula tex="u_0" /> is <em>reachable</em>, you found
                      a real bug! If <MathFormula tex="u_0" /> is <em>unreachable</em>, <MathFormula tex="P" /> is merely
                      too weak!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Concrete Example: Mutex Ownership
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="P = \neg(\text{CS}_0 \land \text{CS}_1)" />. State{' '}
                      <MathFormula tex="u_0 = (\text{CS}, \text{idle}, \text{lock}=0)" /> satisfies{' '}
                      <MathFormula tex="P" />, yet lets Thread 1 acquire <code>lock</code> and enter{' '}
                      <MathFormula tex="(\text{CS}, \text{CS}, \text{lock}=1) \notin P" />! <MathFormula tex="P" /> forgot
                      to say <code>lock == 1</code> whenever a thread is in the Critical Section.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is the single biggest conceptual hurdle between beginners and principal verification engineers—and
                the Venn diagram above makes it crystal clear. Remember why we wanted <strong>1-step induction</strong>
                in the first place: enumerating the exact reachable set <MathFormula tex="R" /> fails on huge or
                unbounded state spaces, whereas checking a single step (<MathFormula tex="P(s) \land s \to s' \Rightarrow P(s')" />)
                never unrolls long traces at all.
              </p>
              <p>
                The catch is that 1-step induction is <em>blind to reachability</em>. It drops you into{' '}
                <strong>any</strong> state inside the blue box <MathFormula tex="P" /> and asks whether one legal step
                can carry you outside <MathFormula tex="P" />. Look at the yellow state{' '}
                <code>u0 ∈ P \ I</code>: even though no real run starting from <MathFormula tex="S_0" /> can ever reach{' '}
                <code>u0</code>, it still satisfies <MathFormula tex="P" />, and one step pushes it across the red arrow
                to <code>u1 ∉ P</code>. That pair <MathFormula tex="(u_0, u_1)" /> is a{' '}
                <strong>Counterexample to Induction (CTI)</strong>.
              </p>
              <p>
                On our fixed atomic Compare-and-Swap (CAS) mutex, the safety property{' '}
                <MathFormula tex="P = \neg(\text{CS}_0 \land \text{CS}_1)" /> is 100% true on every real execution, yet
                direct induction rejects it with <code>u0 = (CS, idle, lock=0)</code>! Why? Because{' '}
                <MathFormula tex="P" /> never mentioned <code>lock</code>, so the solver was free to invent an
                impossible state where Thread 0 is in the critical section while the lock reads zero—allowing Thread 1 to
                enter too. To finish the proof, we carve away those unreachable states using a tighter green box{' '}
                <MathFormula tex="I" /> obeying <MathFormula tex="S_0 \subseteq R \subseteq I \subseteq P" />.
              </p>
            </>
          ),
          terms: ['Inductive Invariant', 'Counterexample to Induction (CTI)'],
        },
        {
          id: 'inductive-invariant-strengthening-derivation',
          title: 'Inductive Strengthening (I ⊆ P): The 3-Step Proof Recipe',
          subtitle: 'Conjoin auxiliary state-relationship clauses until every unreachable CTI is excluded',
          tag: 'Theory · Inductive Proofs',
          fragments: 2,
          takeaway:
            'Strengthening replaces P with I = P ∧ Aux so that (1) S0 ⊆ I, (2) I ∧ → ⇒ I\', and (3) I ⊆ P—establishing unbounded safety in one transition step.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Strengthening Mutex Safety P into Inductive Invariant I"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Safety Goal P (Too Weak Alone)',
                    tex: 'P(s) \\;\\equiv\\; \\neg(\\text{pc}_0 = \\text{CS} \\;\\land\\; \\text{pc}_1 = \\text{CS})',
                    note: 'Counterexample to Induction (CTI) u0 = (CS, idle, lock=0) satisfies P, yet steps via T1_CAS (Compare-and-Swap) to (CS, CS, lock=1) ∉ P.',
                  },
                  {
                    label: 'Strengthen with Ownership Clause (Aux)',
                    tex: 'I(s) \\;\\equiv\\; P(s) \\;\\land\\; ((\\text{pc}_0 = \\text{CS} \\;\\lor\\; \\text{pc}_1 = \\text{CS}) \\;\\Rightarrow\\; \\text{lock} = 1)',
                    note: 'Aux excludes u0 because pc0 = CS yet lock = 0 falsifies Aux! Vacuously True when idle.',
                  },
                  {
                    label: 'Obligation 1 — Initiation (S0 ⇒ I)',
                    tex: '(\\text{idle}, \\text{idle}, \\text{lock}=0) \\;\\models\\; P \\;\\land\\; (\\text{False} \\Rightarrow \\text{lock}=1) \\;\\equiv\\; \\text{True}',
                    note: 'Initial state satisfies P directly and satisfies Aux vacuously.',
                  },
                  {
                    label: 'Obligation 2 & 3 — Consecution (I ∧ → ⇒ I\') & Safety (I ⇒ P)',
                    tex: '(I(s) \\land (s \\to s\')) \\;\\Rightarrow\\; I(s\') \\quad \\text{and} \\quad I(s) \\;\\Rightarrow\\; P(s)',
                    note: 'From any I-state: if lock=0 then neither thread is in CS, so CAS sets lock\'=1 and 1 thread enters CS (preserving I). If lock=1, CAS is disabled!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Iterative CTI-Driven Loop</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      You rarely guess <MathFormula tex="I" /> on attempt 1! Instead: test{' '}
                      <MathFormula tex="I_0 = P" />, inspect the returned CTI <MathFormula tex="u_0" />, ask &quot;why
                      is <MathFormula tex="u_0" /> impossible in reality?&quot;, add that missing relationship as a
                      conjunct, and repeat until zero CTIs remain.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Don&apos;t Over-Strengthen!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Adding a clause that is <em>false</em> on some reachable state breaks Initiation or Consecution.
                      The tightest inductive invariant equals <MathFormula tex="R" />, while the cleanest human
                      invariant is a small conjunction of type &amp; ownership invariants.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps above to see inductive strengthening in full motion. Step 1
                states the safety goal we actually care about—mutual exclusion,{' '}
                <MathFormula tex="P = \neg(\text{pc}_0 = \text{CS} \land \text{pc}_1 = \text{CS})" />—and records the
                exact CTI that breaks direct induction: <code>u0 = (CS, idle, lock=0)</code>. Step 2 repairs the gap by
                conjoining a simple ownership rule: whenever either thread is in <code>CS</code>, <code>lock</code> must
                equal <code>1</code>. Notice how directly this borrows <strong>vacuous truth</strong> from Topic 1.1:
                when both threads are idle, the left-hand side of the implication is false, so the auxiliary clause holds
                trivially.
              </p>
              <p>
                Steps 3 and 4 discharge all three proof obligations required for unbounded safety. First,{' '}
                <strong>Initiation</strong> checks that <code>s0 = (idle, idle, lock=0)</code> satisfies{' '}
                <MathFormula tex="I" /> (it does, vacuously on the auxiliary clause). Second,{' '}
                <strong>Consecution</strong> checks one step from any <MathFormula tex="I" />-state: if{' '}
                <code>lock == 0</code>, the auxiliary clause guarantees neither thread is in <code>CS</code>, so an
                atomic CAS lets exactly one enter while setting <code>lock&apos; = 1</code>; if <code>lock == 1</code>,
                CAS is disabled so nobody else can enter. Third, <strong>Safety</strong> (<MathFormula tex="I \Rightarrow P" />)
                is immediate by <code>∧-E</code> because <MathFormula tex="P" /> is literally the first conjunct of{' '}
                <MathFormula tex="I" />.
              </p>
              <p>
                In real verification work you almost never nail <MathFormula tex="I" /> on the first try. Instead, run a
                disciplined CTI-driven loop: test <MathFormula tex="I_0 = P" />, inspect the unreachable CTI the solver
                hands back, ask what real-world relationship makes that state impossible, conjoin that clause, and
                re-check. Stop when zero CTIs remain—and take care never to over-strengthen by adding a claim that fails
                on some genuinely reachable state.
              </p>
            </>
          ),
          terms: ['Inductive Strengthening'],
          references: [
            {
              label: 'Specifying Systems: The TLA+ Language and Tools for Hardware and Software Engineers',
              authors: 'Lamport, L.',
              venue: 'Addison-Wesley',
              year: 2002,
            },
          ],
        },
        {
          id: 'debugging-state-machines-before-tla-alloy',
          title: 'Debugging Subtle State Machines Cleanly Before TLA+ & Alloy',
          subtitle: 'A 3-step engineering hygiene protocol before writing Temporal Logic of Actions Plus (TLA+) or Alloy specs',
          tag: 'Mechanism · Pre-Tool Hygiene',
          fragments: 3,
          takeaway:
            'Before launching Temporal Logic of Actions Plus (TLA+) or Alloy, isolate explicit state variables, write guarded transitions, check deadlock sinks, and verify safety separately from liveness.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Explicit State Tuple</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    List every persistent variable and its exact domain (e.g.,{' '}
                    <code>status ∈ &#123;INIT, LEASED, EXPIRED&#125;</code>, <code>epoch ∈ Nat</code>). Hidden
                    implicit state (&quot;the server remembers&quot;) is where distributed race conditions breed.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. Guarded Atomic Steps</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Split multi-step operations (like <em>read lock</em> then <em>write lock</em>) into separate
                    transitions whenever an interleaving or crash can occur between them. Check every state for
                    unintended <strong>deadlock sinks</strong> (zero outgoing enabled guards).
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    3. Bridge to TLA+ &amp; Alloy
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Once your state tuple, guards, and inductive invariant <code>I</code> are crisp on paper, writing{' '}
                    <strong>Temporal Logic of Actions Plus (TLA+)</strong> (Ch. 2) or <strong>Alloy</strong> (Ch. 3)
                    takes 30 lines—and model-checker counterexamples map directly back to missing guards!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Many engineers jump straight into a model checker with an unfactored 800-line specification and promptly
                drown in state-space explosion and unreadable counterexamples. Walking through the three cards above on
                paper first forces the subtle bugs into plain sight. First, write an <strong>explicit state tuple</strong>
                naming every persistent variable and its exact domain; whenever you catch yourself waving your hands and
                saying &quot;the server remembers,&quot; that hidden assumption belongs in the tuple as a concrete field.
              </p>
              <p>
                Second, split every multi-step operation into separate <strong>guarded atomic steps</strong> wherever a
                scheduler switch, retry, or crash can land in between—just like we split checking <code>lock == 0</code>{' '}
                from setting <code>lock = 1</code> back on Slide 1. Model the network as an unordered <em>set</em> of
                in-flight messages unless strict FIFO ordering genuinely survives crashes, and add an explicit{' '}
                <code>Crash</code> transition that wipes volatile memory while preserving durable disk state. Third,
                once the state tuple, guards, and candidate invariant <code>I</code> are crisp on paper, translating
                them into Temporal Logic of Actions Plus (TLA+) in Chapter 2 or Alloy in Chapter 3 takes roughly thirty
                lines—and every counterexample points straight back to a missing guard or strengthening clause.
              </p>
            </>
          ),
        },
        {
          id: 'check-inductive-strengthening',
          title: 'Diagnostic Check: Counterexamples to Induction & Strengthening',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.2',
          fragments: 0,
          takeaway:
            'A true safety property fails 1-step induction whenever an unreachable state in P can transition outside P; strengthening I ⊆ P excludes those unreachable CTIs.',
          visual: (
            <CheckQuestion
              scenario="A state machine starts at (x = 0, y = 0) and transitions via x' = x + 1, y' = y + x. An engineer tries to prove safety property P: (y >= 0) by 1-step induction (P /\ Next => P'), and the verifier rejects P with state (x = -1, y = 0)."
              prompt="Why did the verifier report (x = -1, y = 0) even though every execution starting from (0, 0) keeps y >= 0 forever?"
              options={[
                {
                  id: 'a',
                  label: 'The arithmetic transition y\' = y + x has a genuine bug reachable in 2 steps',
                  detail: 'Starting from (0, 0), the system eventually visits (x = -1, y = 0).',
                },
                {
                  id: 'b',
                  label: 'P (y >= 0) is false at the initial state (0, 0)',
                  detail: 'Initialization fails because y must be strictly positive (> 0).',
                },
                {
                  id: 'c',
                  label: 'Hoare logic cannot verify two variables updated simultaneously',
                  detail: 'Inductive proofs only work on single-variable loops.',
                },
                {
                  id: 'd',
                  label: 'P is true on reachable states yet too weak: (-1, 0) is an unreachable CTI',
                  detail: '(-1, 0) satisfies P (0 >= 0) but steps to (0, -1); strengthening to I = (x >= 0 /\\ y >= 0) eliminates this Counterexample to Induction (CTI).',
                },
              ]}
              correctId="d"
              explanation="1-step induction checks ALL states satisfying P—not just reachable ones. State (-1, 0) satisfies P (y = 0 >= 0) and transitions to (0, -1), falsifying P'. Because (-1, 0) is unreachable from (0, 0), strengthening P to I = (x >= 0 /\ y >= 0) blocks (-1, 0) and completes the inductive proof!"
            />
          ),
          notes: (
            <>
              <p>
                Check the arithmetic one step at a time to see why Option D is exact. Starting from{' '}
                <code>(0, 0)</code>, every transition adds a non-negative <code>x</code> to <code>y</code> and increments{' '}
                <code>x</code>, so reachable executions follow <code>(0, 0) → (1, 0) → (2, 1) → (3, 3) → …</code> and
                never drop below zero. Option A fails because <code>(-1, 0)</code> is unreachable. Yet 1-step induction
                evaluates <MathFormula tex="P \land \text{Next} \Rightarrow P'" /> on <em>every</em> state satisfying{' '}
                <code>y &gt;= 0</code>, including <code>(-1, 0)</code>, which steps to <code>(0, -1)</code> and breaks{' '}
                <code>y&apos; &gt;= 0</code>. Strengthening to <code>I = (x &gt;= 0 ∧ y &gt;= 0)</code> eliminates that
                unreachable CTI and completes the proof immediately. You can explore this exact system interactively in
                the lab coming up next!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-invariant-synthesis-lab-and-staff-apps',
      number: '1.2.3',
      title: '2024–2026 SOTA, Staff Applications & Transition Invariant Lab',
      depth: 'sota',
      summary:
        'Explore 2024–2026 State of the Art (SOTA) automated invariant synthesis (IC3/PDR, Satisfiability Modulo Theories verifiers like Dafny/Verus/Kani, and LLM-guided proofs), examine Staff/Principal engineering applications, run the interactive TransitionInvariantLab, and complete the chapter check.',
      prerequisites: ['Section 1.2.2 (Hoare Contracts & Inductive Strengthening)'],
      terms: [
        'IC3 / PDR (Property-Directed Reachability)',
        'Satisfiability Modulo Theories (SMT)',
        'Fencing Token Invariant',
        'Write-Ahead Log (WAL) Crash Invariant',
      ],
      slides: [
        {
          id: 'sota-2024-2026-invariant-discovery',
          title: '2024–2026 State of the Art (SOTA): IC3/PDR & Automated Invariant Synthesis',
          subtitle: 'Incremental Construction of Inductive Clauses for Indubitable Correctness / Property-Directed Reachability (IC3/PDR) and solver-verified synthesis',
          tag: 'SOTA · 2024–2026 Frontier',
          fragments: 3,
          takeaway:
            'Modern verification pairs IC3/PDR (automated CTI blocking) and SMT-backed Rust/Dafny verifiers with 2024–2026 LLM candidate-invariant generation checked deterministically by solvers.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. IC3 / PDR: Automatic CTI Blocking</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <strong>Incremental Construction of Inductive Clauses for Indubitable Correctness /
                    Property-Directed Reachability (IC3/PDR)</strong> (Bradley 2011) automates strengthening: whenever
                    a Counterexample to Induction (CTI) appears, the Boolean Satisfiability (SAT) /{' '}
                    <strong>Satisfiability Modulo Theories (SMT)</strong> solver learns a minimal inductive clause
                    ruling it out—without unrolling huge traces!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. Rust &amp; Dafny Code-Level Verifiers</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Instead of proving toy abstractions separately from production code, <strong>Dafny</strong> (Leino
                    2010), <strong>Verus</strong> (SMT-verified Rust ownership + invariants), and{' '}
                    <strong>Kani</strong> (bounded Rust model checking) embed pre/post-conditions and loop invariants
                    directly inside Continuous Integration (CI) builds.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. 2024–2026 LLM + SMT Hybrid Loops
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    The 2024–2026 breakthrough is <strong>neuro-symbolic invariant synthesis</strong>: a{' '}
                    <strong>Large Language Model (LLM)</strong> proposes candidate inductive clauses from code and
                    failed CTI traces, while a deterministic SMT solver checks Initiation + Consecution with zero
                    hallucination risk!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Everything we built by hand in this chapter—state tuples, BFS reachability, CTI discovery, and inductive
                strengthening—now powers modern automated verification engines. First,{' '}
                <strong>IC3 / PDR</strong> (Property-Directed Reachability) automates the exact CTI-blocking loop you
                just practiced: whenever a solver finds an unreachable Counterexample to Induction, it derives a minimal
                inductive clause ruling that bad cube out without unrolling giant execution traces. Second, code-level
                verifiers such as <strong>Dafny</strong>, <strong>Verus</strong> (for Rust), and <strong>Kani</strong>{' '}
                embed Hoare pre/post-conditions and loop invariants directly beside production code so every Pull
                Request re-verifies in Continuous Integration (CI).
              </p>
              <p>
                Why did neuro-symbolic verification surge in 2024–2026? Because invariant discovery has a remarkable
                asymmetry: <em>guessing</em> a clever strengthening clause is hard, whereas <em>checking</em> it with a
                Satisfiability Modulo Theories (SMT) solver is fast and 100% sound. A Large Language Model (LLM) never
                needs to be trusted—if it hallucinates a wrong invariant clause, the SMT solver instantly returns either
                an Initiation failure or a fresh CTI that guides the next iteration. Once a valid invariant{' '}
                <MathFormula tex="I" /> passes, it is committed to version control as a deterministic, zero-hallucination
                CI gate.
              </p>
            </>
          ),
          terms: ['IC3 / PDR (Property-Directed Reachability)', 'Satisfiability Modulo Theories (SMT)'],
          references: [
            {
              label: 'SAT-Based Model Checking without Unrolling',
              authors: 'Bradley, A. R.',
              venue: 'Verification, Model Checking, and Abstract Interpretation (VMCAI), LNCS 6538, pp. 70–87',
              year: 2011,
            },
            {
              label: 'Dafny: An Automatic Program Verifier for Functional Correctness',
              authors: 'Leino, K. R. M.',
              venue: 'Logic for Programming, Artificial Intelligence, and Reasoning (LPAR-16), LNCS 6355, pp. 348–370',
              year: 2010,
            },
          ],
        },
        {
          id: 'staff-principal-production-applications',
          title: 'Real-Life Staff & Principal Engineering Applications',
          subtitle: 'Where propositional logic, state invariants, and crash-safe transition specs prevent Sev-1 outages',
          tag: 'Staff / Principal · Production Impact',
          fragments: 3,
          takeaway:
            'Principal engineers turn critical data-integrity guarantees—authorization engines, Write-Ahead Log (WAL) crash recovery, and fencing tokens—into concise state-machine invariants.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Cloud Authorization Engines (AWS Cedar)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <strong>Amazon Web Services (AWS)</strong> built the open-source <strong>Cedar</strong> policy
                    language using formal specifications in Dafny/Lean. Every authorization evaluator rule mirrors pure
                    propositional &amp; quantifier logic (&quot;forbid overrides permit&quot;), verified against
                    differential test suites to eliminate privilege-escalation edge cases.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. Storage Write-Ahead Log (WAL) Crash Safety</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Database storage engines enforce a <strong>Write-Ahead Log (WAL) Crash Invariant</strong>: a dirty
                    page may never overwrite its checkpoint on disk until its log record is fsynced. Modeling{' '}
                    <code>Crash</code> as a non-deterministic transition resetting volatile memory proves recovery reconstructs a
                    prefix of committed transactions.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. seL4 Microkernel &amp; Fencing Tokens
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    From the formally verified <strong>seL4</strong> Operating System (OS) microkernel (Klein et al.
                    2009) to distributed lease <strong>fencing tokens</strong> (storage rejects writes with{' '}
                    <code>token &lt; max_seen</code>), Staff engineers strengthen protocols by adding monotonic epoch
                    state so stale actors cannot violate safety!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step back and spot the single architectural move unifying all three production systems above: principal
                engineers turn fragile, implicit assumptions into <strong>explicit state variables and inductive
                invariants</strong>. In AWS Cedar, policy evaluation (&quot;forbid overrides permit&quot;) is modeled
                directly in pure propositional and quantifier logic so corner cases cannot sneak past authorization
                boundaries. In database storage engines, adding an explicit durable-log horizon turns crash recovery
                into a clean Write-Ahead Log (WAL) invariant checked across non-deterministic <code>Crash</code>{' '}
                transitions.
              </p>
              <p>
                And across both the formally verified seL4 microkernel and everyday distributed lock services, monotonic{' '}
                <code>fence_epoch</code> tokens replace wishful thinking (&quot;surely no GC pause lasts longer than the
                TTL&quot;) with an unconditional safety guarantee checked on every write. You do not even need to run a
                theorem prover to borrow this superpower: simply asking &quot;What is our inductive invariant across
                crashes, retries, and stale interleavings?&quot; during an RFC design review catches split-brain and
                data-corruption bugs before a single line of production code ships.
              </p>
            </>
          ),
          terms: ['Fencing Token Invariant', 'Write-Ahead Log (WAL) Crash Invariant'],
          references: [
            {
              label: 'How Amazon Web Services Uses Formal Methods',
              authors: 'Newcombe, C., Rath, T., Zhang, F., Munteanu, B., Brooker, M., & Deardeuff, M.',
              venue: 'Communications of the ACM, 58(4), pp. 66–73',
              year: 2015,
            },
            {
              label: 'seL4: Formal Verification of an OS Kernel',
              authors:
                'Klein, G., Elphinstone, K., Heiser, G., Andronick, J., Cock, D., Derrin, P., Elkaduwe, D., Engelhardt, K., Kolanski, R., Norrish, M., Sewell, T., Tuch, H., & Winwood, S.',
              venue: 'ACM Symposium on Operating Systems Principles (SOSP), pp. 207–220',
              year: 2009,
            },
          ],
        },
        {
          id: 'transition-invariant-lab-slide',
          title: 'Interactive Lab: Transition Reachability, Counterexamples & Strengthening',
          subtitle: 'Predict first at Step 0, then expand Breadth-First Search (BFS) reachability, inspect unreachable Counterexamples to Induction (CTIs), and toggle strengthened I',
          tag: 'Interactive Lab · State Space',
          fragments: 0,
          takeaway:
            'Stepping through reachable graphs alongside unreachable CTIs shows immediately when a protocol has a real bug vs. when a valid safety property simply needs strengthening.',
          visual: <TransitionInvariantLab />,
          notes: (
            <>
              <p>
                Work through all four presets inside the interactive lab using a strict{' '}
                <strong>Predict → Observe → Explain</strong> rhythm. At Step 0, commit to a prediction before clicking
                forward—guessing honestly trains your eye to separate genuine protocol bugs from weak invariants. Start
                with Preset 1 (the non-atomic check-then-set lock from the opening of Chapter 1): BFS reaches{' '}
                <code>(CS, CS)</code> in three transitions, proving no strengthening trick can rescue a broken protocol.
              </p>
              <p>
                Next, test Presets 2 and 3—the arithmetic accumulator and the atomic Compare-and-Swap (CAS) mutex. Watch
                the dashed induction box light up with unreachable Counterexamples to Induction: <code>(-1, 0)</code> for
                the accumulator and <code>(CS, idle, lock=0)</code> for the mutex. Click the{' '}
                <strong>Strengthened I</strong> toggle to see the auxiliary clause dim and exclude those impossible
                states, closing the 1-step induction proof cleanly! Finish with Preset 4 (the guarded ring buffer),
                where the reachable states match <MathFormula tex="P" /> identically so zero CTIs appear and induction
                passes straight out of the box.
              </p>
            </>
          ),
        },
        {
          id: 'check-final-transition-synthesis',
          title: 'Concluding Retrieval Check: Inductive Strengthening & Proof Hygiene',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Chapter 1 Synthesis',
          fragments: 0,
          takeaway:
            'An inductive invariant I for safety property P must satisfy S0 ⊆ I, I ∧ → ⇒ I\', and I ⊆ P; failing Consecution on an unreachable state requires strengthening I, not weakening P.',
          visual: (
            <CheckQuestion
              scenario="A Principal Engineer reviews a distributed lock service spec. Safety goal P says 'at most one client holds the active lease.' Direct 1-step induction fails at unreachable state u0 where Client A is ACTIVE with fence_epoch = 3 while the storage server has max_epoch = 5."
              prompt="Which action fixes the 1-step inductive proof cleanly WITHOUT changing P or weakening safety?"
              options={[
                {
                  id: 'a',
                  label: 'Weaken safety property P so two active clients are allowed during epoch transitions',
                  detail: 'Dropping mutual exclusion removes the Counterexample to Induction (CTI) at the cost of split-brain writes.',
                },
                {
                  id: 'b',
                  label: 'Strengthen P into I = P /\\ (client_active(c) => c.epoch >= storage.max_epoch)',
                  detail: 'Conjoining the monotonic epoch relationship excludes u0 while preserving S0 ⊆ I and I => P.',
                },
                {
                  id: 'c',
                  label: 'Delete the initial state S0 so Induction only checks the Maintenance step',
                  detail: 'Skipping Initiation lets false invariants pass vacuously.',
                },
                {
                  id: 'd',
                  label: 'Replace Breadth-First Search with Depth-First Search to hide unreachable states',
                  detail: 'Search order does not alter which states satisfy 1-step induction.',
                },
              ]}
              correctId="b"
              explanation="Because u0 is unreachable (active clients never lag behind storage.max_epoch in valid runs), conjoining the missing epoch invariant (client_active(c) => c.epoch >= storage.max_epoch) excludes u0, preserves Initiation (S0 has zero active clients, vacuously True) and Consecution, and still implies P (I => P)!"
            />
          ),
          notes: (
            <>
              <p>
                Every core idea in Chapter 1 snaps together in Option B. At initialization (<code>S0</code>), zero clients
                are active, so the guarded implication <code>client_active(c) =&gt; c.epoch &gt;= storage.max_epoch</code>{' '}
                holds by <em>vacuous truth</em>. Because the auxiliary clause excludes the unreachable CTI{' '}
                <code>u0</code> (where an active client lagged behind <code>max_epoch</code>), Consecution now goes
                through while Safety (<MathFormula tex="I \Rightarrow P" />) stays intact—giving you the complete chain{' '}
                <MathFormula tex="S_0 \subseteq R \subseteq I \subseteq P" />. Option A throws away correctness, Option
                C breaks soundness at boot, and Option D only changes graph-traversal order without touching 1-step
                induction. You are now fully equipped for Temporal Logic of Actions Plus (TLA+) in Chapter 2!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
