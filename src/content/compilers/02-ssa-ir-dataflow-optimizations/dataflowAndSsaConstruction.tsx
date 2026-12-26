import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';

function DataflowLatticeSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Dataflow analysis semilattice Hasse diagram on the left showing Top, singleton constants or definitions, and Bottom, paired with a comparison of Forward May union versus Forward Must intersection confluence on the right"
    >
      <defs>
        <marker
          id="comp02-lat-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Left panel: Flat Constant / Set Semilattice */}
      <rect
        x="14"
        y="10"
        width="392"
        height="216"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        A. Monotone Meet Semilattice (Height = 2)
      </text>
      <text x="28" y="48" fontSize="9.8" fill="var(--text-muted)">
        Values move monotonically downward (x ⊓ y ⊑ x, y) until fixed point
      </text>

      {/* Top node */}
      <rect x="135" y="60" width="150" height="32" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="210" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊤ (Undef / All Exprs)
      </text>

      {/* Middle nodes */}
      <line x1="175" y1="92" x2="96" y2="118" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#comp02-lat-arr)" />
      <line x1="210" y1="92" x2="210" y2="118" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#comp02-lat-arr)" />
      <line x1="245" y1="92" x2="324" y2="118" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#comp02-lat-arr)" />

      <rect x="46" y="120" width="94" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="93" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Const(1)
      </text>

      <rect x="163" y="120" width="94" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="210" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Const(2)
      </text>

      <rect x="280" y="120" width="94" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="327" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Const(k)
      </text>

      {/* Bottom node */}
      <line x1="96" y1="150" x2="175" y2="176" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#comp02-lat-arr)" />
      <line x1="210" y1="150" x2="210" y2="176" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#comp02-lat-arr)" />
      <line x1="324" y1="150" x2="245" y2="176" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#comp02-lat-arr)" />

      <rect x="125" y="178" width="170" height="32" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="210" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊥ (Overdefined / Non-Const)
      </text>

      {/* Right panel: May vs Must Confluence */}
      <rect
        x="422"
        y="10"
        width="404"
        height="216"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        B. Control-Flow Join Operator (May ∪ vs. Must ∩)
      </text>
      <text x="436" y="48" fontSize="9.8" fill="var(--text-muted)">
        Finite lattice height h guarantees termination in O(h · |E|) visits
      </text>

      <rect x="440" y="64" width="368" height="66" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="454" y="84" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        MAY Analysis (Meet = ∪, Top ⊤ = ∅)
      </text>
      <text x="454" y="102" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        IN[B] = ⋃ OUT[P]  (true on AT LEAST ONE path)
      </text>
      <text x="454" y="118" fontSize="9.3" fill="var(--text-secondary)">
        Examples: Reaching Definitions (Forward), Live Variables (Backward)
      </text>

      <rect x="440" y="142" width="368" height="68" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="454" y="162" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        MUST Analysis (Meet = ∩, Top ⊤ = Universal Set U)
      </text>
      <text x="454" y="180" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        IN[B] = ⋂ OUT[P]  (true on ALL incoming paths)
      </text>
      <text x="454" y="196" fontSize="9.3" fill="var(--text-secondary)">
        Examples: Available Expressions, Dominators, Very Busy Exprs
      </text>
    </svg>
  );
}

export function DominanceFrontierPhiSvg() {
  return (
    <svg
      viewBox="0 0 840 316"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three-panel diagram showing a diamond Control-Flow Graph on the left, its Immediate Dominator Tree in the center, and Dominance Frontier DF(B1) equals B3 with minimal phi-node insertion on the right"
    >
      <defs>
        <marker id="comp02-cfg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="comp02-dom-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="comp02-df-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Panel A: CFG */}
      <rect x="12" y="10" width="268" height="296" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        A. Control-Flow Graph (CFG)
      </text>
      <text x="26" y="48" fontSize="9.5" fill="var(--text-muted)">
        x assigned in B0 &amp; B1; B2 reads only
      </text>

      {/* CFG Edges */}
      <line x1="120" y1="100" x2="78" y2="146" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-cfg-arr)" />
      <line x1="172" y1="100" x2="214" y2="146" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-cfg-arr)" />
      <line x1="78" y1="192" x2="120" y2="236" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-cfg-arr)" />
      <line x1="214" y1="192" x2="172" y2="236" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp02-cfg-arr)" />

      {/* Edge labels clearly outside boxes */}
      <rect x="52" y="114" width="38" height="16" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="71" y="125.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">true</text>
      <rect x="202" y="114" width="38" height="16" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="221" y="125.5" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">false</text>

      {/* CFG Nodes */}
      <rect x="92" y="60" width="108" height="40" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="146" y="77" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B0: x = 0</text>
      <text x="146" y="92" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">br cond, B1, B2</text>

      <rect x="24" y="148" width="108" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="78" y="166" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B1: x = 1</text>
      <text x="78" y="182" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">def x (jmp B3)</text>

      <rect x="160" y="148" width="108" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="214" y="166" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B2: y = 9</text>
      <text x="214" y="182" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">no def x (jmp B3)</text>

      <rect x="92" y="238" width="108" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="146" y="256" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B3 (Join)</text>
      <text x="146" y="272" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">ret x</text>

      {/* Panel B: Dominator Tree */}
      <rect x="292" y="10" width="256" height="296" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="306" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Dominator Tree (idom)
      </text>
      <text x="306" y="48" fontSize="9.5" fill="var(--text-muted)">
        d dom n: every entry path hits d before n
      </text>

      <line x1="386" y1="106" x2="344" y2="176" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp02-dom-arr)" />
      <line x1="420" y1="106" x2="420" y2="176" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp02-dom-arr)" />
      <line x1="454" y1="106" x2="496" y2="176" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp02-dom-arr)" />

      <rect x="370" y="66" width="100" height="40" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="420" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B0</text>
      <text x="420" y="99" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">root idom</text>

      <rect x="306" y="178" width="66" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="339" y="196" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B1</text>
      <text x="339" y="210" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">idom:B0</text>

      <rect x="387" y="178" width="66" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="420" y="196" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B2</text>
      <text x="420" y="210" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">idom:B0</text>

      <rect x="468" y="178" width="66" height="40" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="501" y="196" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B3</text>
      <text x="501" y="210" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--purple)">idom:B0</text>

      <rect x="306" y="238" width="228" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="257" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B1 !dom B3  and  B2 !dom B3
      </text>
      <text x="420" y="274" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        B3 sits right where B1&apos;s dominance ends!
      </text>

      {/* Panel C: Dominance Frontier & Minimal Phi */}
      <rect x="560" y="10" width="268" height="296" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="574" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        C. Dominance Frontier &amp; φ-Node
      </text>
      <text x="574" y="48" fontSize="9.5" fill="var(--text-muted)">
        DF(X) = first nodes where X stops dominating
      </text>

      <rect x="576" y="64" width="236" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="588" y="84" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        DF(B0) = ∅   (dominates all)
      </text>
      <text x="588" y="102" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        DF(B1) = &#123; B3 &#125;  (B1 dom pred B3, !sdom B3)
      </text>
      <text x="588" y="120" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        DF(B2) = &#123; B3 &#125;,   DF(B3) = ∅
      </text>

      <line x1="694" y1="136" x2="694" y2="162" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#comp02-df-arr)" />

      <rect x="576" y="164" width="236" height="126" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="588" y="184" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Minimal SSA Renaming Result:
      </text>
      <text x="588" y="204" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        B0: x0 = 0; br cond, B1, B2
      </text>
      <text x="588" y="222" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        B1: x1 = 1; jmp B3
      </text>
      <text x="588" y="240" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        B2: y0 = 9; jmp B3
      </text>
      <text x="588" y="258" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        B3: x2 = φ(B1: x1, B2: x0)
      </text>
      <text x="588" y="276" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        &nbsp;&nbsp;&nbsp;&nbsp;ret x2
      </text>
    </svg>
  );
}

export const dataflowAndSsaConstructionTopic: Topic = {
  id: 'dataflow-lattices-and-ssa',
  number: '4.1',
  title: 'Dataflow Lattices, Dominators & Minimal SSA Construction',
  summary:
    'Formulate sound compile-time analyses over finite semilattices with GEN/KILL transfer functions and Reverse Postorder (RPO) worklists, then construct minimal Static Single Assignment (SSA) IR via Dominator Trees, Dominance Frontiers, and Block Arguments.',
  status: 'ready',
  sections: [
    {
      id: 'dataflow-lattices-and-worklists',
      number: '4.1.1',
      title: 'Monotone Dataflow Lattices, GEN/KILL & Fixed-Point Worklists',
      depth: 'concept',
      summary:
        'Abstract all runtime execution paths onto finite meet semilattices, classify Reaching Definitions vs. Live Variables vs. Available Expressions, and prove rapid fixed-point convergence via Reverse Postorder (RPO) worklists.',
      prerequisites: [
        'Chapter 2 Section 2.2.2 (Basic Blocks & Control-Flow Graphs)',
        'Chapter 3 (comp-07-semantic-types-abi: Typed AST & ABI Layout)',
      ],
      terms: [
        'Meet Semilattice',
        'GEN / KILL Transfer Functions',
        'Reaching Definitions & Liveness',
        'Reverse Postorder (RPO) Worklist',
      ],
      slides: [
        {
          id: 'why-dataflow-lattices-exist',
          title: 'Why Dataflow Analysis? Abstracting Infinite Paths onto Finite Lattices',
          subtitle:
            'Turning undecidable path enumeration over Control-Flow Graphs (CFGs) into terminating GEN/KILL fixed-point equations',
          tag: 'Concept · Abstract Interpretation',
          fragments: 2,
          takeaway:
            'Because loops create infinitely many runtime paths, compilers collapse path properties onto a finite meet semilattice where GEN/KILL transfer functions converge in bounded steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DataflowLatticeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Path Explosion Problem</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Even a tiny 20-if Control-Flow Graph (<strong>CFG</strong>) has{' '}
                      <span className="mono">2^20</span> paths, and a single loop has infinitely many.
                      Dataflow analysis merges facts at every join node so each Basic Block summarizes
                      all incoming paths in one lattice element.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Soundness via Top (⊤) &amp; Bottom (⊥)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A meet semilattice orders facts from <strong>Top (⊤)</strong> (optimistic /
                      uninitialized) down to <strong>Bottom (⊥)</strong> (safest / overdefined).
                      When transfer functions are <em>monotone</em> over finite lattice height{' '}
                      <span className="mono">h</span>, iterative updates never oscillate and must halt.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Gary Kildall (1973) unified seemingly unrelated compiler passes—dead-store
                detection, constant propagation, and common-subexpression elimination—under one
                algebraic framework: <strong>Monotone Dataflow Frameworks</strong>.
              </p>
              <Callout kind="invariant" title="May vs. Must Initialization Trap">
                Never initialize a <strong>MUST</strong> analysis (like Available Expressions or
                Dominators) to <code>∅</code>! In an intersection lattice (<code>∩</code>),{' '}
                <code>∅ ∩ S = ∅</code> poisons every node forever. Always initialize interior nodes
                to the lattice <strong>Top (⊤)</strong>—which is <code>∅</code> for May (<code>∪</code>)
                and the Universal Set <code>U</code> for Must (<code>∩</code>)!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Unified Approach to Global Program Optimization',
              authors: 'Kildall, G. A.',
              venue: 'ACM POPL, pp. 194–206',
              year: 1973,
              note: 'Introduces meet semilattices, monotone transfer functions, and worklist fixed-point convergence.',
            },
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Chapter 9 presents bitvector GEN/KILL equations and iterative dataflow.',
            },
          ],
          terms: ['Meet Semilattice'],
        },
        {
          id: 'gen-kill-transfer-equations',
          title: 'GEN / KILL Equations: Reaching Definitions, Liveness & Availability',
          subtitle:
            'Deriving the local bitvector transfer function f_B(x) = GEN[B] ∪ (x \\ KILL[B]) across forward and backward analyses',
          tag: 'Concept · Dataflow Equations',
          fragments: 0,
          takeaway:
            'Every classic bitvector dataflow pass shares the same GEN/KILL form; only the traversal direction (Forward vs. Backward) and join operator (∪ vs. ∩) change.',
          visual: (
            <Derivation
              title="Monotone Dataflow Equations Across Canonical Analyses"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Local Bitvector Transfer Law & Monotonicity',
                  tex: 'f_B(x) = \\text{GEN}[B] \\cup (x \\setminus \\text{KILL}[B]), \\qquad x \\sqsubseteq y \\implies f_B(x) \\sqsubseteq f_B(y)',
                  note: 'GEN[B] adds facts newly created inside block B; KILL[B] removes invalidated facts. Because GEN and KILL are constant per block, f_B is monotone and distributive!',
                },
                {
                  label: 'Reaching Definitions (Forward, May ∪, ⊤ = ∅)',
                  tex: '\\text{IN}[B] = \\bigcup_{P \\in \\text{pred}(B)} \\text{OUT}[P], \\qquad \\text{OUT}[B] = \\text{GEN}[B] \\cup (\\text{IN}[B] \\setminus \\text{KILL}[B])',
                  note: 'A definition d: (x = ...) reaches a point if SOME path from d to that point does not overwrite x. Used before SSA or for copy propagation.',
                },
                {
                  label: 'Live Variables (Backward, May ∪, ⊤ = ∅)',
                  tex: '\\text{OUT}[B] = \\bigcup_{S \\in \\text{succ}(B)} \\text{IN}[S], \\qquad \\text{IN}[B] = \\text{USE}[B] \\cup (\\text{OUT}[B] \\setminus \\text{DEF}[B])',
                  note: 'A variable v is live at a point if SOME future path reads v before redefining it. Drives Dead Code Elimination (DCE) and Ch 5 Register Allocation interference graphs.',
                },
                {
                  label: 'Available Expressions (Forward, Must ∩, ⊤ = U)',
                  tex: '\\text{IN}[B] = \\bigcap_{P \\in \\text{pred}(B)} \\text{OUT}[P], \\qquad \\text{OUT}[B] = \\text{E\\_GEN}[B] \\cup (\\text{IN}[B] \\setminus \\text{E\\_KILL}[B])',
                  note: 'An expression (a + b) is available at B only if ALL paths from Entry evaluate (a + b) without subsequently modifying a or b—enabling Common Subexpression Elimination (CSE).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the algebraic symmetry between <strong>Reaching Definitions</strong> and{' '}
                <strong>Live Variables</strong>:
              </p>
              <ul>
                <li>
                  <strong>Reaching Definitions</strong> flows <em>forward</em> from definitions to
                  uses (tracking which assignments might arrive here).
                </li>
                <li>
                  <strong>Live Variables</strong> flows <em>backward</em> from uses to definitions
                  (tracking which values will still be needed later—so dead assignments where{' '}
                  <code>x ∉ OUT[B]</code> can be deleted safely).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Compilers: Principles, Techniques, and Tools (2nd Edition)',
              authors: 'Aho, A. V., Lam, M. S., Sethi, R., & Ullman, J. D.',
              venue: 'Addison-Wesley',
              year: 2006,
              note: 'Chapter 9 gives the formal proofs of distributivity, MFP (Maximal Fixed Point) vs. MOP (Meet Over All Paths) equivalence.',
            },
          ],
          terms: ['GEN / KILL Transfer Functions', 'Reaching Definitions & Liveness'],
        },
        {
          id: 'rpo-worklist-convergence',
          title: 'Worklist Fixed-Point Convergence & Reverse Postorder (RPO)',
          subtitle:
            'Why visiting blocks in Reverse Postorder (RPO) makes forward bitvector analyses converge in (loop_depth + 2) sweeps',
          tag: 'Concept · Worklist Execution',
          fragments: 0,
          takeaway:
            'Scheduling forward worklist items in Reverse Postorder (RPO) visits every acyclic predecessor before its successors, restricting extra iterations strictly to loop backedges.',
          visual: (
            <StateTrace
              title="Forward Reaching Definitions Worklist Trace (CFG: B0 → B1 → B2 → B1 loop, B1 → B3)"
              columns={['Block / Queue', 'IN / OUT Bitvectors', 'Worklist Action']}
              steps={[
                {
                  label: 'Init (RPO Order)',
                  status: 'normal',
                  summary:
                    'Compute RPO = [B0, B1, B2, B3]. Initialize all OUT sets to ⊤ = ∅ and enqueue RPO blocks.',
                  state: {
                    'B0 (d1: x=0)': 'IN=∅  →  OUT={d1}',
                    'B1 (hdr, d2: y=1)': 'IN=∅  →  OUT=∅',
                    'B2 (d3: x=x+1)': 'IN=∅  →  OUT=∅',
                    'B3 (exit: ret x)': 'IN=∅  →  OUT=∅',
                    'Worklist': '[ B0, B1, B2, B3 ]',
                  },
                },
                {
                  label: 'Sweep 1: B1 & B2',
                  status: 'normal',
                  summary:
                    'Pop B1: IN={d1}, OUT={d1,d2}. Pop B2: IN={d1,d2}, KILL(x)={d1}, OUT={d2,d3}. Backedge B2→B1 wakes B1!',
                  state: {
                    'B0 (d1: x=0)': 'IN=∅  →  OUT={d1}',
                    'B1 (hdr, d2: y=1)': 'IN={d1}  →  OUT={d1,d2}',
                    'B2 (d3: x=x+1)': 'IN={d1,d2}  →  OUT={d2,d3}',
                    'B3 (exit: ret x)': 'IN={d1,d2}  →  OUT={d1,d2}',
                    'Worklist': '[ B1 ]  (re-queued by B2→B1)',
                  },
                },
                {
                  label: 'Sweep 2: B1 Backedge',
                  status: 'normal',
                  summary:
                    'Re-pop B1: IN = OUT[B0] ∪ OUT[B2] = {d1,d2,d3}. OUT[B1] expands to {d1,d2,d3}, queuing successors B2 and B3.',
                  state: {
                    'B0 (d1: x=0)': 'IN=∅  →  OUT={d1}',
                    'B1 (hdr, d2: y=1)': 'IN={d1,d2,d3}  →  OUT={d1,d2,d3}',
                    'B2 (d3: x=x+1)': 'IN={d1,d2}  →  OUT={d2,d3}',
                    'B3 (exit: ret x)': 'IN={d1,d2}  →  OUT={d1,d2}',
                    'Worklist': '[ B2, B3 ]',
                  },
                },
                {
                  label: 'Fixed Point Reached',
                  status: 'ok',
                  summary:
                    'B2 recomputes OUT={d2,d3} (unchanged -> stops!). B3 computes IN=OUT={d1,d2,d3}. Worklist empty in 2 sweeps.',
                  state: {
                    'B0 (d1: x=0)': 'IN=∅  →  OUT={d1}',
                    'B1 (hdr, d2: y=1)': 'IN={d1,d2,d3}  →  OUT={d1,d2,d3}',
                    'B2 (d3: x=x+1)': 'IN={d1,d2,d3}  →  OUT={d2,d3}',
                    'B3 (exit: ret x)': 'IN={d1,d2,d3}  →  OUT={d1,d2,d3}',
                    'Worklist': '[]  (CONVERGED)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In an arbitrary node order (such as forward breadth-first or reversed source order),
                a chain of 1,000 basic blocks can require 1,000 full sweeps just to push a bit from{' '}
                <code>B0</code> to <code>B999</code>.
              </p>
              <p>
                Kam &amp; Ullman (1976) proved that sorting nodes in{' '}
                <strong>Reverse Postorder (RPO)</strong>—visiting every non-backedge predecessor
                before its successors—converges reducible CFGs in at most{' '}
                <code>d(G) + 2</code> passes, where <code>d(G)</code> is the maximum number of
                backedges on any cycle-free path (typically 1–3).
              </p>
            </>
          ),
          references: [
            {
              label: 'Global Data Flow Analysis and Iterative Algorithms',
              authors: 'Kam, J. B. & Ullman, J. D.',
              venue: 'Journal of the ACM, 23(1), pp. 158–171',
              year: 1976,
              note: 'Proves the RPO (d + 2) bound for rapid monotone dataflow frameworks.',
            },
          ],
          terms: ['Reverse Postorder (RPO) Worklist'],
        },
        {
          id: 'check-dataflow-lattices',
          title: 'Diagnostic Check: Monotone Lattices, Must vs. May & RPO',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Available Expressions is a Forward Must (∩) analysis initialized to the universal set U (⊤), whereas backward analyses converge fastest in Postorder (reverse RPO).',
          visual: (
            <CheckQuestion
              scenario="A compiler implements two classic bitvector passes over a reducible CFG with a loop backedge: Pass 1 computes Available Expressions (for CSE), and Pass 2 computes Live Variables (for dead-store elimination)."
              prompt="Which initialization and traversal order pairing guarantees both soundness and fast convergence?"
              options={[
                {
                  id: 'a',
                  label: 'Init Available Exprs = ∅ (RPO); init Live Vars = U (Postorder)',
                  detail: 'Both use union (∪) joins so empty sets accumulate expressions along loops.',
                },
                {
                  id: 'b',
                  label: 'Init Available Exprs = U (RPO); init Live Vars = ∅ (Postorder)',
                  detail: 'Must-intersection starts at top U; backward liveness walks Postorder.',
                },
                {
                  id: 'c',
                  label: 'Init Available Exprs = ∅ (Postorder); init Live Vars = U (RPO)',
                  detail: 'Intersection (∩) starts empty and propagates backward from return blocks.',
                },
                {
                  id: 'd',
                  label: 'Init Available Exprs = U (Postorder); init Live Vars = ∅ (RPO)',
                  detail: 'Backward liveness tracks definitions forward from the entry block.',
                },
              ]}
              correctId="b"
              explanation="Available Expressions is a Forward MUST (∩) analysis: initializing interior blocks to ∅ would cause (∅ ∩ S) = ∅ forever, so it must start at ⊤ = U and walk forward in Reverse Postorder (RPO). Live Variables is a Backward MAY (∪) analysis, so it starts at ⊤ = ∅ and flows backward in Postorder."
            />
          ),
          notes: (
            <p>
              Bitvector dataflow is general, yet it repeats expensive <code>O(|V| · |Vars|)</code>{' '}
              scans for every pass. Next, we see why <strong>Static Single Assignment (SSA)</strong>{' '}
              makes def-use relationships sparse and explicit right inside the IR!
            </p>
          ),
        },
      ],
    },
    {
      id: 'dominance-and-minimal-ssa',
      number: '4.1.2',
      title: 'SSA vs. Sea of Nodes, Dominance Frontiers & Block Arguments',
      depth: 'mechanism',
      summary:
        'Contrast Static Single Assignment (SSA), Continuation-Passing Style (CPS), and Sea-of-Nodes graphs; compute Dominator Trees and Dominance Frontiers via Cooper–Harvey–Kennedy; and modernize φ-nodes into MLIR/Cranelift block arguments.',
      prerequisites: ['Section 4.1.1 (Dataflow Lattices & RPO Worklists)'],
      terms: [
        'Static Single Assignment (SSA)',
        'Sea of Nodes',
        'Dominator Tree & Dominance Frontier (DF)',
        'Block Arguments (MLIR / Cranelift)',
      ],
      slides: [
        {
          id: 'ssa-cps-and-sea-of-nodes',
          title: 'Static Single Assignment (SSA) vs. CPS & Sea of Nodes',
          subtitle:
            'Giving every value exactly one static definition turns quadratic def-use chains into direct pointer edges',
          tag: 'Mechanism · IR Representation',
          fragments: 2,
          takeaway:
            'Static Single Assignment (SSA) encodes Reaching Definitions directly in value names—turning O(V · E) global scans into O(1) def-use pointer lookups, while Sea of Nodes drops rigid Basic Blocks altogether.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="From Mutable CFG Variables to Static Single Assignment (SSA) IR"
                filename="ir_ssa_compare.c"
                language="c"
                code={`// 1. Pre-SSA Mutable CFG: x is reassigned 3 times
B0: x = 1;  y = x + 2;  if (cond) goto B1 else goto B2;
B1: x = 10; goto B3;
B2: x = 20; goto B3;
B3: z = x + y;  return z;

// 2. Static Single Assignment (SSA): 1 def per name!
B0: x0 = 1;  y0 = x0 + 2;  br cond, B1, B2
B1: x1 = 10; jmp B3
B2: x2 = 20; jmp B3
B3: x3 = phi(B1: x1, B2: x2);  z0 = x3 + y0;  ret z0`}
                steps={[
                  {
                    title: 'Mutable CFG Ambiguity',
                    lines: [2, 3, 4, 5],
                    tag: 'Pre-SSA',
                    explanation:
                      'In pre-SSA IR, variable x has three separate assignments. To optimize B3 (z = x + y), every pass must re-run Reaching Definitions across all predecessors.',
                  },
                  {
                    title: 'Single Static Definition Rule',
                    lines: [8, 9, 10],
                    tag: 'SSA Invariant',
                    explanation:
                      'In Static Single Assignment (SSA), every virtual register (x0, x1, x2, y0) has exactly ONE assignment site in the entire function. y0 = x0 + 2 folds to 3 immediately!',
                  },
                  {
                    title: 'The φ (Phi) Merge Node',
                    lines: [11],
                    tag: 'Control Merge',
                    explanation:
                      'At join block B3, a φ-instruction selects x1 if control arrived from B1 or x2 if control arrived from B2—evaluating simultaneously at the top of B3.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Sea of Nodes (Click &apos;95 / C2 / V8 TurboFan)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Eliminates Basic Blocks during middle-end optimization: arithmetic nodes float
                      freely on pure data edges while memory/control tokens form a thin spine—making
                      Global Code Motion (GCM) automatic, at the cost of complex CFG re-scheduling.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Continuation-Passing Style (CPS) vs. CFG-SSA
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Continuation-Passing Style (CPS)</strong> represents jumps as tail
                      calls passing values as parameters to continuation functions—mathematically
                      isomorphic to SSA with block arguments, though industrial backends (LLVM,
                      Cranelift) favor flat CFG-SSA for fast linear array indexing.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did nearly every production compiler (LLVM, GCC GIMPLE, HotSpot C2, V8
                TurboFan/Maglev, Go compiler, Cranelift, Rust MIR/LLVM) converge on SSA?
              </p>
              <p>
                Because in dense dataflow IR, each variable has up to <code>|Defs| × |Uses|</code>{' '}
                links scattered across blocks. SSA lowers def-use chains from{' '}
                <code>O(V · E)</code> to <code>O(V + E)</code> and enforces a single crucial
                dominance invariant: <strong>every definition strictly dominates all its non-φ
                uses</strong>!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Simple Graph-Based Intermediate Representation',
              authors: 'Click, C. & Paleczny, M.',
              venue: 'ACM SIGPLAN Notices (IR Workshop), 30(3), pp. 35–49',
              year: 1995,
              note: 'Introduces the Sea-of-Nodes IR used in HotSpot C2 and V8 TurboFan.',
            },
            {
              label: 'Efficiently Computing Static Single Assignment Form and the Control Dependence Graph',
              authors: 'Cytron, R., Ferrante, J., Rosen, B. K., Wegman, M. N., & Zadeck, F. K.',
              venue: 'ACM TOPLAS, 13(4), pp. 451–490',
              year: 1991,
              note: 'Foundational minimal SSA construction via Dominance Frontiers.',
            },
          ],
          terms: ['Static Single Assignment (SSA)', 'Sea of Nodes'],
        },
        {
          id: 'dominator-trees-dominance-frontiers',
          title: 'Dominator Trees & Dominance Frontiers (DF)',
          subtitle:
            'Locating the exact blocks where a definition’s dominance ends and a φ-node becomes mandatory',
          tag: 'Mechanism · Minimal φ Placement',
          fragments: 0,
          takeaway:
            'Block Y lies in Dominance Frontier DF(X) iff X dominates a predecessor of Y without strictly dominating Y—pinpointing the exact minimal set of blocks requiring φ-nodes.',
          visual: <DominanceFrontierPhiSvg />,
          notes: (
            <>
              <p>
                Naive SSA places a <code>φ</code>-node for every variable at the top of every
                join block—flooding large functions with dead <code>φ</code>-nodes. Cytron et al.
                (1991) proved that minimal SSA only needs <code>φ</code>-nodes in the{' '}
                <strong>Iterated Dominance Frontier</strong>{' '}
                <code>DF⁺(Defs(x))</code>:
              </p>
              <ul>
                <li>
                  <strong>Dominates (<code>d dom n</code>):</strong> Every path from Entry to{' '}
                  <code>n</code> passes through <code>d</code> (reflexive: <code>n dom n</code>).
                </li>
                <li>
                  <strong>Immediate Dominator (<code>idom(n)</code>):</strong> The unique closest
                  strict dominator of <code>n</code>, forming a tree rooted at Entry.
                </li>
                <li>
                  <strong>Dominance Frontier (<code>DF(X)</code>):</strong> The set of all blocks{' '}
                  <code>Y</code> such that <code>X</code> dominates a predecessor of <code>Y</code>,
                  but <code>X</code> does <em>not strictly dominate</em> <code>Y</code>. Note: a
                  loop header <code>B1</code> can be in <code>DF(B1)</code> or <code>DF(body)</code>!
                </li>
              </ul>
              <Callout kind="production" title="Minimal vs. Pruned vs. Semi-Pruned SSA">
                Minimal SSA still inserts a <code>φ</code> if <code>x</code> is dead after the
                join. Production compilers compute <strong>Pruned SSA</strong> (skipping{' '}
                <code>φ</code> if <code>x ∉ LiveIn(Y)</code>) or Briggs&apos;s{' '}
                <strong>Semi-Pruned SSA</strong> (only inserting <code>φ</code> for variables live
                across at least one block boundary—avoiding full liveness analysis).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Fast Algorithm for Finding Dominators in a Flowgraph',
              authors: 'Lengauer, T. & Tarjan, R. E.',
              venue: 'ACM TOPLAS, 1(1), pp. 121–141',
              year: 1979,
              note: 'Near-linear O(E α(E)) dominator tree construction via DFS spanning trees and link-eval.',
            },
            {
              label: 'Efficiently Computing Static Single Assignment Form and the Control Dependence Graph',
              authors: 'Cytron, R., Ferrante, J., Rosen, B. K., Wegman, M. N., & Zadeck, F. K.',
              venue: 'ACM TOPLAS, 13(4), pp. 451–490',
              year: 1991,
              note: 'Defines Dominance Frontiers and O(N) minimal φ-placement + DFS variable renaming.',
            },
          ],
          terms: ['Dominator Tree & Dominance Frontier (DF)'],
        },
        {
          id: 'cooper-harvey-kennedy-and-block-args',
          title: 'Cooper–Harvey–Kennedy idom() & Block Arguments (MLIR / Cranelift)',
          subtitle:
            'Computing dominators & frontiers cleanly in 20 lines, and why modern IRs replace φ-nodes with explicit Basic Block parameters',
          tag: 'Mechanism · Production SSA Construction',
          fragments: 2,
          takeaway:
            'Cooper–Harvey–Kennedy computes idom via two-finger RPO tree walks faster in practice than Lengauer–Tarjan, while MLIR/Cranelift block arguments eliminate awkward φ-placement invariants.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Cooper–Harvey–Kennedy (2001): Fast Iterative idom & Dominance Frontier"
                filename="dominance_chk.py"
                language="python"
                code={`def intersect(b1, b2, idom, rpo_num):
    while b1 != b2:
        while rpo_num[b1] > rpo_num[b2]: b1 = idom[b1]
        while rpo_num[b2] > rpo_num[b1]: b2 = idom[b2]
    return b1

# 1. Iterative Dominators (in Reverse Postorder)
for b in rpo_blocks_excluding_entry:
    new_idom = first_processed_pred(b)
    for p in preds[b]:
        if idom[p] is not None:
            new_idom = intersect(p, new_idom, idom, rpo_num)
    if idom[b] != new_idom: idom[b] = new_idom; changed = True

# 2. Dominance Frontiers (walk up from each join predecessor)
for b in join_blocks:  # len(preds[b]) >= 2
    for p in preds[b]:
        runner = p
        while runner != idom[b]:
            DF[runner].add(b); runner = idom[runner]`}
                steps={[
                  {
                    title: 'Two-Finger Dominator Intersection',
                    lines: [1, 2, 3, 4, 5],
                    tag: 'LCA in DomTree',
                    explanation:
                      'Because every ancestor in the Dominator Tree has a strictly smaller RPO index, walking the deeper finger upward until b1 == b2 computes their Lowest Common Ancestor (LCA) in O(depth) with zero heap allocations!',
                  },
                  {
                    title: 'Iterative idom Fixed-Point',
                    lines: [8, 9, 10, 11, 12, 13],
                    tag: '2.5x Faster in Practice',
                    explanation:
                      'Despite O(N^2) worst-case theory, Cooper–Harvey–Kennedy beats Lengauer–Tarjan on real CFGs (<30k blocks) because dense array indexing stays inside L1 cache.',
                  },
                  {
                    title: 'Direct Dominance Frontier Walk',
                    lines: [16, 17, 18, 19, 20],
                    tag: 'DF[runner] ∪= {b}',
                    explanation:
                      'At every join block b, start a runner at each predecessor p and walk upward via idom until hitting idom[b]. Every visited runner cannot strictly dominate b, so b ∈ DF[runner]!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Block Arguments (MLIR / Cranelift / Swift SIL)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Classic <code>φ</code>-nodes awkwardly sit inside block <code>B3</code> while
                      referencing values live on incoming edges. <strong>Multi-Level Intermediate
                      Representation (MLIR)</strong> and Cranelift turn <code>B3</code> into{' '}
                      <code>bb3(%x3: i32)</code> and pass values directly at branch sites:{' '}
                      <code>br cond, bb1, bb2</code> / <code>jmp bb3(%x1)</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      SSA Destruction &amp; Critical Edge Splitting
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      CPUs have no <code>φ</code> instruction! Lowering out of SSA places parallel
                      copies on incoming edges. If edge <code>B0→B3</code> is a{' '}
                      <strong>critical edge</strong> (source has &gt;1 exit and target has &gt;1
                      entry), lowering splits it with an empty trampoline block to hold the copy,
                      and orders cycles (<code>x←y, y←x</code>) using a temporary scratch register.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly <strong>Block Arguments</strong> unify function calls, loops, and
                SSA merges: a block parameter is defined at block entry just like a function
                parameter, and parallel copy semantics at the terminator <code>jmp bb3(%a, %b)</code>{' '}
                make the famous <em>lost-copy</em> and <em>swap</em> problems during SSA
                destruction impossible to mis-lower!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Simple, Fast Dominance Algorithm',
              authors: 'Cooper, K. D., Harvey, T. J., & Kennedy, K.',
              venue: 'Software: Practice and Experience (Rice CS TR-06-33870)',
              year: 2001,
              note: 'Introduces the RPO two-finger intersect() and Dominance Frontier runner walk.',
            },
            {
              label: 'MLIR: Scaling Compiler Infrastructure for Domain Specific Computation',
              authors: 'Lattner, C. et al.',
              venue: 'IEEE/ACM CGO, pp. 2–14',
              year: 2021,
              note: 'Popularizes SSA regions with basic block arguments over traditional φ-instructions.',
            },
          ],
          terms: ['Block Arguments (MLIR / Cranelift)'],
        },
        {
          id: 'check-dominance-frontiers-ssa',
          title: 'Diagnostic Check: Dominance Frontiers, Minimal φ & Block Arguments',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'In Cooper–Harvey–Kennedy, every join predecessor walks upward until idom(join) to populate DF; block arguments push parallel copies onto branch terminators, and critical edges must be split.',
          visual: (
            <CheckQuestion
              scenario="A function has CFG edges Entry -> B1, B1 -> B2, B1 -> B3, B2 -> B3, and a variable x is defined in Entry and B2 (not B1 or B3). Both B1->B3 (if false) and B2->B3 merge at B3."
              prompt="Which block receives a minimal φ-node for x, and what must happen on edge B1 -> B3 if SSA destruction inserts a copy there?"
              options={[
                {
                  id: 'a',
                  label: 'B1 gets the φ-node; B1 -> B3 places the copy inside B1 before its branch',
                  detail: 'Placing the copy in B1 works because B1 only jumps along a single outgoing edge.',
                },
                {
                  id: 'b',
                  label: 'B2 gets the φ-node; B1 -> B3 places the copy at the top of join block B3',
                  detail: 'Join block B3 executes the copy unconditionally regardless of predecessor.',
                },
                {
                  id: 'c',
                  label: 'B3 gets the φ-node; critical edge B1 -> B3 is split to hold the copy safely',
                  detail: 'B1 has 2 successors and B3 has 2 predecessors, so copy placement requires a trampoline.',
                },
                {
                  id: 'd',
                  label: 'Entry gets the φ-node; B1 -> B3 deletes edge B2 -> B3 via Dominance Frontiers',
                  detail: 'Entry dominates all blocks so it merges future redefinitions at function start.',
                },
              ]}
              correctId="c"
              explanation="B1 dominates B2 and both reach B3, so idom(B3) = B1; walking up from B2 to idom(B3)=B1 places B3 in DF(B2), inserting x_phi = φ(B1: x0, B2: x1) in B3. During SSA destruction, edge B1 -> B3 is a critical edge (B1 has 2 outgoing edges; B3 has 2 incoming edges): putting the copy in B1 would corrupt B1->B2, and putting it in B3 would corrupt B2->B3, so the compiler splits B1 -> B3 with a trampoline block."
            />
          ),
          notes: (
            <p>
              With CFG blocks converted into minimal SSA form, Topic 4.2 unlocks the powerhouse
              middle-end passes that transform naive IR into tight, vectorized machine-ready code.
            </p>
          ),
        },
      ],
    },
  ],
};
