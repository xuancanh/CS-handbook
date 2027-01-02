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
import { LongContextTestTimeLab } from './labs/LongContextTestTimeLab';

/* ------------------------------------------------------------------ */
/* SVG: CoT unrolls depth                                              */
/* ------------------------------------------------------------------ */
function CotUnrolledDepthSvg() {
  const passes = [0, 1, 2];
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Each generated chain-of-thought token is a fresh L-layer forward pass that reads all previous states through the KV cache, so T tokens give serial depth L times T"
    >
      <rect x="14" y="10" width="792" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="31" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Chain-of-Thought = Unrolled Depth: T emitted tokens → serial depth L·T
      </text>

      {/* No-CoT column */}
      <rect x="30" y="46" width="196" height="146" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="44" y="64" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Direct answer (no CoT)
      </text>
      {[0, 1, 2, 3].map((l) => (
        <rect key={l} x="54" y={76 + l * 20} width="148" height="14" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      ))}
      {[0, 1, 2, 3].map((l) => (
        <text key={`t${l}`} x="66" y={86 + l * 20} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          layer {4 - l} (parallel)
        </text>
      ))}
      <text x="44" y="172" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">serial depth = L (constant)</text>
      <text x="44" y="186" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">class: uniform TC⁰</text>

      {/* CoT passes */}
      {passes.map((p) => {
        const x = 252 + p * 182;
        return (
          <g key={p}>
            <rect x={x} y="46" width="164" height="146" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x={x + 12} y="64" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              pass t = {p + 1}: emit c{p + 1}
            </text>
            {[0, 1, 2, 3].map((l) => (
              <rect key={l} x={x + 14} y={76 + l * 20} width="136" height="14" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            ))}
            {[0, 1, 2, 3].map((l) => (
              <text key={`t${l}`} x={x + 26} y={86 + l * 20} fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                layer {4 - l}
              </text>
            ))}
            <text x={x + 12} y="172" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
              reads c1..c{p} via KV
            </text>
            <text x={x + 12} y="186" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              depth so far = {(p + 1).toString()}·L
            </text>
            {p < 2 && (
              <line
                x1={x + 164}
                y1="119"
                x2={x + 182}
                y2="119"
                stroke="var(--accent)"
                strokeWidth="1.6"
                markerEnd="url(#cotArrow)"
              />
            )}
          </g>
        );
      })}
      <defs>
        <marker id="cotArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="var(--accent)" />
        </marker>
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG: PRM-guided beam search tree                                    */
/* ------------------------------------------------------------------ */
function PrmBeamTreeSvg() {
  const level1 = [
    { x: 90, label: 's1a', score: 0.82, keep: true },
    { x: 330, label: 's1b', score: 0.41, keep: false },
    { x: 570, label: 's1c', score: 0.67, keep: true },
  ];
  const level2 = [
    { x: 40, parent: 0, label: 's2a', score: 0.88, keep: true },
    { x: 190, parent: 0, label: 's2b', score: 0.35, keep: false },
    { x: 520, parent: 2, label: 's2c', score: 0.71, keep: true },
    { x: 670, parent: 2, label: 's2d', score: 0.22, keep: false },
  ];
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="PRM-guided beam search with beam width 2: step candidates scored by a process reward model, low-scoring branches pruned"
    >
      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="31" fontSize="10.2" fontWeight="700" fill="var(--text)">
        PRM-Guided Beam Search (beam width 2, 3 expansions per kept node shown partially)
      </text>
      <rect x="330" y="42" width="160" height="26" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" />
      <text x="344" y="59" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        problem prompt x
      </text>
      {level1.map((n) => (
        <g key={n.label}>
          <line x1="410" y1="68" x2={n.x + 80} y2="92" stroke="var(--border-strong)" />
          <rect
            x={n.x}
            y="92"
            width="160"
            height="30"
            rx="6"
            fill={n.keep ? 'var(--ok-soft)' : 'var(--danger-soft)'}
            stroke={n.keep ? 'var(--ok-border)' : 'var(--danger-border)'}
          />
          <text x={n.x + 14} y="111" fontSize="7.9" fontFamily="var(--font-mono)" fill={n.keep ? 'var(--ok)' : 'var(--danger)'}>
            {n.label}: PRM {n.score.toFixed(2)} {n.keep ? 'KEEP' : 'PRUNE'}
          </text>
        </g>
      ))}
      {level2.map((n) => {
        const p = level1[n.parent];
        return (
          <g key={n.label}>
            <line x1={p.x + 80} y1="122" x2={n.x + 70} y2="146" stroke="var(--border-strong)" />
            <rect
              x={n.x}
              y="146"
              width="140"
              height="30"
              rx="6"
              fill={n.keep ? 'var(--ok-soft)' : 'var(--danger-soft)'}
              stroke={n.keep ? 'var(--ok-border)' : 'var(--danger-border)'}
            />
            <text x={n.x + 12} y="165" fontSize="7.7" fontFamily="var(--font-mono)" fill={n.keep ? 'var(--ok)' : 'var(--danger)'}>
              {n.label}: min-PRM {Math.min(n.score, p.score).toFixed(2)}
            </text>
          </g>
        );
      })}
      <text x="30" y="190" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Path score = min over steps (or product): s2a path = min(0.82, 0.88) = 0.82 · s2c path = min(0.67, 0.71) = 0.67
      </text>
    </svg>
  );
}

const TEST_TIME_CODE = `# Pseudocode: model.count_tokens(s) returns token count (NOT len(s) chars)

def estimate_difficulty(model, x, probe_n=8):
    # cheap pass@1 estimate from a verifier on a few samples
    scores = [model.verifier(x, model.sample(x)) for _ in range(probe_n)]
    return sum(s > 0.5 for s in scores) / probe_n

def compute_optimal_answer(model, x, budget):
    p_hat = estimate_difficulty(model, x)
    if p_hat > 0.6:                      # easy: sequential self-revision
        y = model.sample(x)
        for _ in range(max(0, budget - 1)):
            y = model.revise(x, y)
        return y
    # medium/hard: parallel samples + PRM re-ranking
    cands = [model.sample(x) for _ in range(budget)]
    return max(cands, key=lambda y: min(model.prm_steps(x, y)))

def budget_forced_think(model, x, min_tokens, max_tokens):
    trace = model.think(x, stop="</think>", max_new=max_tokens)
    while model.count_tokens(trace) < min(min_tokens, max_tokens):  # s1
        trace += " Wait"                 # suppress end-of-thinking
        rem = max_tokens - model.count_tokens(trace)
        if rem <= 0: break
        trace += model.think(x + trace, stop="</think>", max_new=rem)
    return model.answer(x + trace + "</think>")`;

export const reasoningTestTimeComputeTopic: Topic = {
  id: 'dl-12-reasoning-test-time-compute',
  number: '12.2',
  title: 'Chain-of-Thought Expressivity, Verifiers & Test-Time Compute Scaling',
  summary:
    'Why constant-depth Transformers sit in TC⁰ and how serial chain-of-thought scratchpads break that barrier, outcome vs. process reward models, Best-of-N, beam search and MCTS, reward over-optimization, 2024–2026 test-time compute scaling laws (Snell et al., Large Language Monkeys, o1, DeepSeek-R1, s1), and LongContextTestTimeLab.',
  status: 'ready',
  sections: [
    /* ============================================================== */
    /* 12.2.1 CoT expressivity                                          */
    /* ============================================================== */
    {
      id: 'dl-12-cot-expressivity',
      number: '12.2.1',
      title: 'Chain-of-Thought Expressivity: Breaking the Constant-Depth TC⁰ Barrier',
      depth: 'mechanism',
      summary:
        'A hand-traced state-tracking task, the circuit-complexity theorems placing fixed-depth Transformers in TC⁰ (or AC⁰), the results showing T chain-of-thought (CoT) steps give circuit size T and polynomial CoT gives exactly P, and the faithfulness and efficiency trade-offs of explicit reasoning traces.',
      prerequisites: ['Section 6.2.2 (TC⁰ & RASP-L expressivity)', 'Section 12.1.3'],
      terms: [
        'Chain-of-Thought (CoT)',
        'Scratchpad',
        'TC⁰',
        'NC¹',
        'State Tracking',
        'Serial Depth',
        'CoT Faithfulness',
      ],
      slides: [
        {
          id: 'cot-cups-hand-trace',
          title: 'Why Scratchpads Help: Tracking Five Cups Step by Step',
          subtitle: 'Stage 1 · A permutation-composition task that is easy serially and hard in parallel',
          tag: 'Concept · State Tracking',
          fragments: 1,
          takeaway:
            'Tracking balls under a sequence of cup swaps composes permutations in S₅; writing the arrangement after each swap turns one hard parallel composition into n easy one-step updates, and that is all chain-of-thought (CoT) does computationally.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Cup-Swap Scratchpad: 5 cups, balls A–E, query 'where is ball A?'"
                columns={['Scratchpad Field', 'Value After This Token', 'What Changed']}
                steps={[
                  {
                    label: 'Start',
                    status: 'normal',
                    summary: 'Cups 1–5 hold balls A, B, C, D, E. The prompt lists 4 swaps; the model may write intermediate arrangements.',
                    state: {
                      'Instruction read': '—',
                      'Arrangement (cups 1..5)': '[A, B, C, D, E]',
                      'Ball A is under': 'cup 1',
                      'Serial updates so far': '0',
                    },
                  },
                  {
                    label: 'swap(1,2)',
                    status: 'normal',
                    summary: 'One local update: exchange the contents of cups 1 and 2.',
                    state: {
                      'Instruction read': 'swap(1,2)',
                      'Arrangement (cups 1..5)': '[B, A, C, D, E]',
                      'Ball A is under': 'cup 2',
                      'Serial updates so far': '1',
                    },
                  },
                  {
                    label: 'swap(2,5)',
                    status: 'normal',
                    summary: 'The next token only needs the previous arrangement plus this instruction, which is a constant-depth computation.',
                    state: {
                      'Instruction read': 'swap(2,5)',
                      'Arrangement (cups 1..5)': '[B, E, C, D, A]',
                      'Ball A is under': 'cup 5',
                      'Serial updates so far': '2',
                    },
                  },
                  {
                    label: 'swap(3,4)',
                    status: 'normal',
                    summary: 'Ball A is unaffected, but the full state must still be carried forward for future swaps.',
                    state: {
                      'Instruction read': 'swap(3,4)',
                      'Arrangement (cups 1..5)': '[B, E, D, C, A]',
                      'Ball A is under': 'cup 5',
                      'Serial updates so far': '3',
                    },
                  },
                  {
                    label: 'swap(1,5)',
                    status: 'ok',
                    summary: 'Answer read off the scratchpad: ball A is back under cup 1. Without the scratchpad the model must compose all 4 permutations inside one forward pass.',
                    state: {
                      'Instruction read': 'swap(1,5)',
                      'Arrangement (cups 1..5)': '[A, E, D, C, B]',
                      'Ball A is under': 'cup 1 ✓',
                      'Serial updates so far': '4 (= n)',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    The Two Ways to Compute σ₄ ∘ σ₃ ∘ σ₂ ∘ σ₁
                  </div>
                  <MathFormula
                    tex="\underbrace{\pi_t = \sigma_t \circ \pi_{t-1}}_{\text{CoT: } n \text{ serial steps, each } O(1)} \qquad \text{vs.} \qquad \underbrace{\pi_n = \sigma_n \circ \cdots \circ \sigma_1}_{\text{direct: one pass of fixed depth } L}"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    <strong>Chain-of-Thought (CoT)</strong> / a <strong>scratchpad</strong> writes intermediate tokens
                    before the final answer so each token triggers a fresh forward pass over prior state. Composing{' '}
                    <MathFormula tex="n" /> swaps in <MathFormula tex="S_5" /> (the group of all{' '}
                    <MathFormula tex="5! = 120" /> permutations of 5 cups) is <MathFormula tex="\mathsf{NC}^1" />
                    -complete (Barrington, 1989): solvable in <MathFormula tex="O(\log n)" /> circuit depth, believed
                    strictly harder than <MathFormula tex="\mathsf{TC}^0" /> (constant-depth threshold circuits, the
                    ceiling of a fixed-layer Transformer in one pass). The scratchpad turns one hard parallel composition
                    into <MathFormula tex="n" /> easy constant-depth updates.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the trace from <code>Start</code> to <code>swap(1,5)</code>. After each instruction, the
                scratchpad prints the full 5-cup arrangement: <code>[A,B,C,D,E]</code> → <code>[B,A,C,D,E]</code> →{' '}
                <code>[B,E,C,D,A]</code> → <code>[B,E,D,C,A]</code> → <code>[A,E,D,C,B]</code>. Even when{' '}
                <code>swap(3,4)</code> ignores ball A, carrying the full state forward keeps every future swap local
                and effortless.
              </p>
              <p>
                The key intuition is that each emitted token triggers a fresh forward pass that can attend to every
                previous token. The output text acts as external working memory, and the number of emitted tokens acts
                as a loop counter that unrolls parallel circuit depth into serial steps.
              </p>
            </>
          ),
          references: [
            {
              label: 'Show Your Work: Scratchpads for Intermediate Computation with Language Models',
              authors: 'Nye et al.',
              venue: 'arXiv:2112.00114',
              year: 2021,
            },
            {
              label: 'Bounded-Width Polynomial-Size Branching Programs Recognize Exactly Those Languages in NC¹',
              authors: 'Barrington',
              venue: 'Journal of Computer and System Sciences',
              year: 1989,
            },
            {
              label: 'The Illusion of State in State-Space Models',
              authors: 'Merrill, Petty & Sabharwal',
              venue: 'ICML',
              year: 2024,
            },
          ],
        },
        {
          id: 'tc0-barrier-and-cot-theorems',
          title: 'The TC⁰ Barrier and What CoT Buys: Formal Theorems',
          subtitle: 'Stage 2 · Circuit classes, the no-CoT ceiling, and CoT length vs. expressive power',
          tag: 'Foundations · Expressivity Bounds',
          fragments: 1,
          takeaway:
            'Fixed-depth log-precision Transformers lie in uniform TC⁰ (constant-precision ones in AC⁰); with T CoT steps they can simulate any Boolean circuit of size T, linear CoT recognizes all regular languages, and polynomial CoT gives exactly P, so reasoning length is a computational resource.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="From Circuit Classes to CoT Expressivity"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Circuit Class Hierarchy',
                    tex: '\\mathsf{AC}^0 \\subsetneq \\mathsf{ACC}^0 \\subseteq \\mathsf{TC}^0 \\subseteq \\mathsf{NC}^1 \\subseteq \\mathsf{L} \\subseteq \\mathsf{P}',
                    note: 'AC⁰: constant-depth, poly-size AND/OR/NOT circuits with unbounded fan-in. ACC⁰ adds modular-counting gates; TC⁰ adds MAJORITY gates. NC¹: O(log n)-depth, bounded fan-in. L: log-space. P: polynomial time. Whether TC⁰ ≠ NC¹ is open but widely believed.',
                  },
                  {
                    label: '2. No-CoT Ceiling (Merrill & Sabharwal, TACL 2023)',
                    tex: '\\text{Transformer}_{L,\\,O(\\log n)\\text{-prec}} \\subseteq \\text{uniform } \\mathsf{TC}^0',
                    note: 'Softmax attention averages, and averaging is threshold counting. Constant layers mean constant threshold depth. With constant precision, Li et al. (ICLR 2024) tighten this to AC⁰.',
                  },
                  {
                    label: '3. T CoT Steps ⇒ Circuit Size T (Li, Liu, Zhou & Ma, ICLR 2024)',
                    tex: '\\mathsf{CoT}[T(n)] \\supseteq \\mathsf{SIZE}[T(n)] \\quad \\text{(constant depth, constant-bit precision, } O(\\log n) \\text{ width)}',
                    note: 'Each CoT token evaluates one gate of the circuit and appends its value. Hence inherently serial problems such as permutation composition and circuit value become solvable.',
                  },
                  {
                    label: '4. CoT Length Determines the Class (Merrill & Sabharwal, ICLR 2024)',
                    tex: '\\mathsf{CoT}[O(\\log n)] \\subseteq \\mathsf{L}, \\quad \\mathsf{REG} \\subseteq \\mathsf{CoT}[O(n)] \\subseteq \\mathsf{CSL}, \\quad \\mathsf{CoT}[\\mathrm{poly}(n)] = \\mathsf{P}',
                    note: 'Logarithmic CoT helps only slightly (within log-space L). Linear CoT captures every regular language / finite-state machine (REG, including S₅ tracking) while staying inside context-sensitive languages (CSL). Polynomial CoT equals exactly polynomial time (P).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Expressivity ≠ Learnability">
                  These are existence results: <em>some</em> weight setting achieves them. Feng et al. (NeurIPS 2023)
                  give a complementary result. Bounded-depth Transformers cannot directly output answers to arithmetic
                  or linear-equation problems unless size grows super-polynomially, but constant-size models with CoT
                  can, and in experiments models trained on CoT data learn them. Whether gradient descent finds the
                  serial algorithm is a separate, empirical question.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A careful note: <em>parity</em> is often quoted as a Transformer failure, but parity is in{' '}
                <MathFormula tex="\mathsf{TC}^0" /> (a majority-gate circuit can compute it). Learned Transformers
                struggle with it for <em>learnability</em> and length-generalization reasons, not expressivity. The
                clean expressivity separations use <MathFormula tex="\mathsf{NC}^1" />-complete problems such as{' '}
                <MathFormula tex="S_5" /> word problems and Boolean formula evaluation.
              </p>
              <p>
                The same <MathFormula tex="\mathsf{TC}^0" /> ceiling applies to diagonal linear SSMs such as Mamba
                (Merrill, Petty &amp; Sabharwal, ICML 2024). Their recurrence does not escape the barrier without
                input-dependent non-commuting transitions.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Parallelism Tradeoff: Limitations of Log-Precision Transformers',
              authors: 'Merrill & Sabharwal',
              venue: 'TACL',
              year: 2023,
            },
            {
              label: 'The Expressive Power of Transformers with Chain of Thought',
              authors: 'Merrill & Sabharwal',
              venue: 'ICLR',
              year: 2024,
            },
            {
              label: 'Chain of Thought Empowers Transformers to Solve Inherently Serial Problems',
              authors: 'Li, Liu, Zhou & Ma',
              venue: 'ICLR',
              year: 2024,
            },
            {
              label: 'Towards Revealing the Mystery behind Chain of Thought: A Theoretical Perspective',
              authors: 'Feng et al.',
              venue: 'NeurIPS',
              year: 2023,
            },
          ],
        },
        {
          id: 'cot-unrolled-depth-mechanics',
          title: 'CoT Mechanics: Every Token Is Another L-Layer Pass Through the KV Cache',
          subtitle: 'Stage 3 · Serial depth, compute per answer, and the KV cache as a working tape',
          tag: 'Internals · Unrolled Computation',
          fragments: 1,
          takeaway:
            'Generating T reasoning tokens with an L-layer model gives serial depth L·T and compute ≈ 2·N_params·T FLOPs plus attention over a growing cache; the KV cache is a read-only, append-only tape that lets token t condition on all earlier intermediate results.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CotUnrolledDepthSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Compute per Answer</div>
                    <MathFormula
                      tex="C_{\text{answer}} \approx 2 N_{\text{params}} (P + T) + \underbrace{4 L\, d \sum_{t=1}^{P+T} t}_{\text{attention over cache}}"
                      display
                    />
                    <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                      A 32B model writing a 10K-token trace spends about{' '}
                      <MathFormula tex="2 \cdot 32\text{B} \cdot 10^4 = 6.4 \times 10^{14}" /> FLOPs on matrix
                      multiplications alone, roughly 10,000× a direct one-token answer.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Shapes per Decode Step</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                      Query <MathFormula tex="[B, H, 1, d_h]" /> attends to cached keys{' '}
                      <MathFormula tex="[B, H_{kv}, t, d_h]" />. The new token&apos;s hidden state is a function of
                      every earlier hidden state at every layer, so the information path from token 1 to token{' '}
                      <MathFormula tex="T" /> can pass through up to <MathFormula tex="L \cdot T" /> nonlinear blocks.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A subtle point: within one forward pass, layer <MathFormula tex="\ell" /> at position{' '}
                <MathFormula tex="t" /> can only read layer <MathFormula tex="\ell - 1" /> at earlier positions. Higher
                layers&apos; computations at earlier positions reach later positions only through the emitted token,
                which must be sampled to discrete text and re-embedded. That discretization bottleneck is what latent
                reasoning methods (Coconut, looped Transformers) try to remove.
              </p>
              <p>
                Prompting evidence came first: Wei et al. (NeurIPS 2022) showed few-shot CoT unlocks multi-step
                arithmetic in large models, and Kojima et al. (NeurIPS 2022) showed the zero-shot trigger &quot;Let&apos;s
                think step by step&quot; works too.
              </p>
            </>
          ),
          references: [
            {
              label: 'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models',
              authors: 'Wei et al.',
              venue: 'NeurIPS',
              year: 2022,
            },
            {
              label: 'Large Language Models are Zero-Shot Reasoners',
              authors: 'Kojima et al.',
              venue: 'NeurIPS',
              year: 2022,
            },
          ],
        },
        {
          id: 'cot-tradeoffs-faithfulness-latent',
          title: 'CoT Trade-Offs: Faithfulness, Overthinking & Latent Reasoning',
          subtitle: 'Stage 4 · The trace is a computation, not necessarily an explanation',
          tag: 'Advanced · Pathologies',
          fragments: 1,
          takeaway:
            'CoT traces can be unfaithful (the stated reasoning is not what drove the answer), cost grows linearly with trace length even on trivial problems, and serial text is a narrow channel, which motivates continuous latent reasoning and length-efficiency training.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Unfaithful CoT (Turpin et al., NeurIPS 2023)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    Biasing features in the prompt (for example &quot;the answer is always (A)&quot; in the few-shot
                    examples) shift model answers, while the CoT rationalizes the biased answer without mentioning the
                    bias. Chen et al. (Anthropic, 2025) find reasoning models verbalize hints they actually used only a
                    minority of the time.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Overthinking (Chen et al., 2024)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    o1-style models spend hundreds of tokens re-verifying trivial problems (&quot;2 + 3 = ?&quot;), with
                    many extra solution rounds adding no accuracy. Since compute ∝ T, this is a direct cost and latency
                    regression. Remedies include length penalties, preference optimization over shorter correct traces,
                    and &quot;long2short&quot; distillation (Kimi k1.5).
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Latent Reasoning (Coconut, Hao et al., 2024)</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    Feeds the last hidden state back as the next input embedding (&quot;continuous thought&quot;)
                    instead of sampling a token, so the model can keep several candidate paths in superposition, which
                    behaves like breadth-first search. It still adds serial depth without the discretization bottleneck.
                    Covered in depth in the frontier-architectures chapter.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>When CoT Does Not Help</div>
                  <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                    For tasks already inside <MathFormula tex="\mathsf{TC}^0" /> with short dependency chains, such as
                    factual recall, sentiment or simple classification, CoT adds cost and sometimes hurts accuracy. The
                    theory predicts gains specifically for <em>inherently serial</em> problems: math, code tracing,
                    planning and multi-hop retrieval.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Do Not Treat Traces as Audit Logs">
                  Using visible CoT for safety monitoring is valuable, but optimizing against a CoT monitor during RL can
                  teach the model to hide intent while keeping the behavior. Keep monitors out of the reward when
                  possible, and validate faithfulness with counterfactual interventions on the trace (truncate,
                  corrupt, paraphrase).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the four cards as engineering trade-offs rather than free wins. Top-left: Turpin et al. and Chen et
                al. prove that a readable trace is not guaranteed to be <em>faithful</em>—models often rationalize a
                prompt bias or hint without mentioning it. Top-right: <em>overthinking</em> burns hundreds of tokens
                double-checking trivial arithmetic, inflating latency and cost linearly with trace length{' '}
                <MathFormula tex="T" />.
              </p>
              <p>
                Bottom-left: latent reasoning (Coconut) skips discrete sampling by looping hidden states directly,
                keeping candidate branches in continuous superposition. Bottom-right: shallow tasks already inside{' '}
                <MathFormula tex="\mathsf{TC}^0" /> gain little from CoT. Keep the callout firmly in mind when building
                safety pipelines—rewarding a visible CoT monitor encourages obfuscation, so test faithfulness with
                counterfactual trace edits instead.
              </p>
            </>
          ),
          references: [
            {
              label: "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
              authors: 'Turpin, Michael, Perez & Bowman',
              venue: 'NeurIPS',
              year: 2023,
            },
            {
              label: "Reasoning Models Don't Always Say What They Think",
              authors: 'Chen et al. (Anthropic)',
              venue: 'arXiv:2505.05410',
              year: 2025,
            },
            {
              label: 'Do NOT Think That Much for 2+3=? On the Overthinking of o1-Like LLMs',
              authors: 'Chen et al.',
              venue: 'arXiv:2412.21187',
              year: 2024,
            },
            {
              label: 'Training Large Language Models to Reason in a Continuous Latent Space (Coconut)',
              authors: 'Hao et al.',
              venue: 'arXiv:2412.06769',
              year: 2024,
            },
            {
              label: 'Kimi k1.5: Scaling Reinforcement Learning with LLMs',
              authors: 'Kimi Team',
              venue: 'arXiv:2501.12599',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-cot-expressivity',
          title: 'Diagnostic Check: When Does Chain-of-Thought Add Power?',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 12.2.1',
          fragments: 0,
          takeaway:
            'CoT adds expressive power for inherently serial (NC¹-hard or larger) problems by turning serial length into depth; it does not help tasks a fixed-depth circuit already solves.',
          visual: (
            <CheckQuestion
              scenario="A 24-layer model is evaluated on two tasks with lengths from 8 to 128. Task X: classify the sentiment of a review. Task Y: report the final arrangement after n arbitrary swaps of 5 cups. Without CoT, X is 94% at all lengths and Y falls from 97% at n = 8 to near chance at n = 128. With CoT that writes the arrangement after each swap, Y stays above 95% at n = 128 and X is unchanged."
              prompt="Which explanation is correct?"
              options={[
                {
                  id: 'a',
                  label: 'Y lies in AC⁰ and needs only one parallel pass; its failure at n = 128 reflects length generalization bias',
                  detail: 'Composing S₅ permutations is NC¹-complete (Barrington), so it is not in AC⁰, and believed outside TC⁰.',
                },
                {
                  id: 'b',
                  label: 'CoT effectively widens each Transformer layer, giving the network extra hidden dimensions for state storage',
                  detail: 'CoT does not change parameters or width; it adds forward passes (serial depth) that read previous results.',
                },
                {
                  id: 'c',
                  label: 'Sentiment aggregation is outside TC⁰ and needs polynomial CoT length, so gains on X should exceed gains on Y',
                  detail: 'Sentiment classification is a shallow aggregation task inside TC⁰; CoT gives it no expressive gain.',
                },
                {
                  id: 'd',
                  label: 'Y composes S₅ swaps (NC¹-complete, outside TC⁰); linear CoT gives n serial steps, while X is already in TC⁰',
                  detail: 'Correct: linear CoT supplies n serial O(1) updates and recognizes all regular languages / finite-state tracking (Merrill & Sabharwal 2024), while X does not need serial depth.',
                },
              ]}
              correctId="d"
              explanation="Fixed-depth log-precision Transformers are in TC⁰, and S₅ word problems are NC¹-complete, so unless TC⁰ = NC¹ no fixed-depth model handles arbitrary n in one pass. Writing the state after each swap reduces the problem to n constant-depth updates (linear CoT ⊇ regular languages). Sentiment needs no serial depth, so CoT neither helps nor is needed."
            />
          ),
          notes: (
            <>
              <p>
                If longer serial computation helps, the natural next question is how to spend that compute well: sample
                many traces and pick the best (verifiers), or search over partial traces (PRMs, MCTS).
              </p>
            </>
          ),
        },
      ],
    },

    /* ============================================================== */
    /* 12.2.2 Verifiers & search                                        */
    /* ============================================================== */
    {
      id: 'dl-12-verifiers-search',
      number: '12.2.2',
      title: 'Verifiers & Search: Outcome vs. Process Reward Models, Best-of-N, Beam Search & MCTS',
      depth: 'internals',
      summary:
        'pass@N coverage and majority voting by hand, outcome reward models (ORMs) versus process reward models (PRMs) with PRM800K and Math-Shepherd labeling, PRM-guided beam search and PUCT-based Monte Carlo tree search (MCTS), and the Best-of-N KL identity with reward over-optimization scaling laws.',
      prerequisites: ['Section 12.2.1'],
      terms: [
        'pass@k',
        'Self-Consistency',
        'Outcome Reward Model (ORM)',
        'Process Reward Model (PRM)',
        'Best-of-N (BoN)',
        'Monte Carlo Tree Search (MCTS)',
        'Reward Over-optimization',
      ],
      slides: [
        {
          id: 'bon-coverage-majority-hand-math',
          title: 'Sampling Many Answers: pass@N Coverage vs. Majority Vote',
          subtitle: 'Stage 1 · Hand calculations with per-sample accuracy p = 0.3',
          tag: 'Concept · Parallel Sampling',
          fragments: 1,
          takeaway:
            'With per-sample accuracy p, the chance that at least one of N samples is correct is 1 − (1 − p)^N, which is coverage, but you only realize it with a selector; majority vote (self-consistency) converges to the modal answer, so it helps only when the correct answer is the most frequent one.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Oracle coverage pass@N = 1 − (1 − 0.3)^N"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'N = 1', sublabel: '1 − 0.7', value: 30.0, displayValue: '30.0%', tone: 'danger' },
                  { label: 'N = 2', sublabel: '1 − 0.49', value: 51.0, displayValue: '51.0%', tone: 'warn' },
                  { label: 'N = 4', sublabel: '1 − 0.2401', value: 76.0, displayValue: '76.0%', tone: 'warn' },
                  { label: 'N = 8', sublabel: '1 − 0.0576', value: 94.2, displayValue: '94.2%', tone: 'accent' },
                  { label: 'N = 16', sublabel: '1 − 0.0033', value: 99.7, displayValue: '99.7%', tone: 'ok' },
                ]}
                footnote="Coverage assumes a perfect oracle picks the correct sample. Real systems need a verifier, a vote, or unit tests."
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Self-Consistency / Majority Vote (Wang et al., ICLR 2023)
                    </div>
                    <MathFormula tex="\hat{y} = \arg\max_{a} \sum_{i=1}^{N} \mathbb{1}[y_i = a] \;\xrightarrow{N \to \infty}\; \arg\max_a p(a \mid x)" display />
                    <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                      Converges to the <em>modal</em> (most frequent) answer. If the correct answer has 0.30 probability
                      but one wrong answer has 0.35, majority vote converges to the <strong>wrong</strong> answer as N
                      grows. The lab&apos;s fourth preset shows exactly this.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Unbiased pass@k Estimator (Chen et al., 2021)
                    </div>
                    <MathFormula tex="\widehat{\text{pass@}k} = 1 - \frac{\binom{n-c}{k}}{\binom{n}{k}}, \qquad n \ge k \text{ samples}, \; c \text{ correct}" display />
                    <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                      Example: <MathFormula tex="n=10, c=3, k=4" /> gives{' '}
                      <MathFormula tex="1 - \binom{7}{4}/\binom{10}{4} = 1 - 35/210 = 0.833" />. Avoid the biased{' '}
                      <MathFormula tex="1 - (1 - c/n)^k" /> on small n.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Watch how fast the bars climb at per-sample accuracy <MathFormula tex="p = 0.3" />: going from{' '}
                <MathFormula tex="N = 1" /> (30.0%) to <MathFormula tex="N = 8" /> (94.2%) to{' '}
                <MathFormula tex="N = 16" /> (99.7%) shows that a strong solution is almost always inside a small batch
                of samples. That upper bound is <em>coverage</em>—you only collect it if you have a reliable selector.
              </p>
              <p>
                Compare the two panels below: self-consistency (majority vote) needs no verifier, yet locks onto a
                wrong answer whenever a single distractor beats the true answer&apos;s probability. And when estimating{' '}
                <MathFormula tex="\text{pass@}k" /> from a small pool (e.g., <MathFormula tex="n=10, c=3, k=4" />),
                always use the unbiased combinatorial formula (giving 0.833) rather than the biased plug-in estimate.
              </p>
            </>
          ),
          references: [
            {
              label: 'Self-Consistency Improves Chain of Thought Reasoning in Language Models',
              authors: 'Wang et al.',
              venue: 'ICLR',
              year: 2023,
            },
            {
              label: 'Evaluating Large Language Models Trained on Code (Codex, pass@k)',
              authors: 'Chen et al.',
              venue: 'arXiv:2107.03374',
              year: 2021,
            },
          ],
        },
        {
          id: 'orm-vs-prm',
          title: 'Outcome vs. Process Reward Models',
          subtitle: 'Stage 2/3 · Training objectives, scoring rules and the PRM800K result',
          tag: 'Foundations · Verifiers',
          fragments: 1,
          takeaway:
            'An ORM predicts whether a whole solution is correct from final-answer labels; a PRM predicts the correctness of each step and scores a solution by the minimum (or product) of step scores, giving denser credit assignment that beat ORM and majority vote on MATH (78.2% vs. 72.4% vs. 69.6%, Lightman et al.).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="ORM (Outcome Reward Model) and PRM (Process Reward Model) Objectives"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. ORM (Cobbe et al., 2021)',
                    tex: '\\mathcal{L}_{\\text{ORM}} = -\\,\\mathbb{E}_{(x, y)}\\Big[ z \\log r_\\phi(x, y) + (1 - z) \\log (1 - r_\\phi(x, y)) \\Big], \\quad z = \\mathbb{1}[\\text{final answer correct}]',
                    note: 'Labels are free wherever answers can be checked, but a solution with a lucky correct answer and flawed steps gets a positive label (false positive supervision).',
                  },
                  {
                    label: '2. PRM: Per-Step Labels',
                    tex: '\\mathcal{L}_{\\text{PRM}} = -\\sum_{k=1}^{K} \\Big[ z_k \\log r_\\phi(x, s_{1:k}) + (1 - z_k)\\log(1 - r_\\phi(x, s_{1:k})) \\Big]',
                    note: 'Lightman et al. collected PRM800K, about 800K human step-level labels on MATH solutions. Uesato et al. (2022) first compared process and outcome supervision on GSM8K.',
                  },
                  {
                    label: '3. Solution Score from Step Scores',
                    tex: 'R_{\\text{PRM}}(x, y) = \\min_{k} r_\\phi(x, s_{1:k}) \\quad \\text{or} \\quad \\prod_{k} r_\\phi(x, s_{1:k})',
                    note: 'One bad step invalidates the solution. Lightman et al. use the product of per-step correctness probabilities.',
                  },
                  {
                    label: '4. Automatic Process Labels (Math-Shepherd, ACL 2024)',
                    tex: 'z_k^{\\text{soft}} = \\frac{1}{M} \\sum_{m=1}^{M} \\mathbb{1}\\big[\\text{rollout}_m(x, s_{1:k}) \\text{ reaches correct answer}\\big]',
                    note: 'Estimate a step’s value by completing it M times with the policy. This removes human labelling, but the labels inherit the policy’s competence and are noisy.',
                  },
                ]}
              />
              <Fragment index={1}>
                <MetricChart
                  title="Lightman et al. (ICLR 2024): Best-of-1860 on MATH test subset (GPT-4-based generator)"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    { label: 'Majority vote', sublabel: 'self-consistency', value: 69.6, displayValue: '69.6%', tone: 'warn' },
                    { label: 'ORM best-of-N', sublabel: 'outcome supervision', value: 72.4, displayValue: '72.4%', tone: 'accent' },
                    { label: 'PRM best-of-N', sublabel: 'process supervision', value: 78.2, displayValue: '78.2%', tone: 'ok' },
                  ]}
                  footnote="Best-of-N (BoN) draws N independent candidate solutions and returns the highest-scoring one under the verifier. The PRM gap widens with N."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why do PRMs scale better with N? The ORM&apos;s false-positive rate is set by &quot;right answer, wrong
                reasoning&quot; solutions, which become more common as you sample more. A PRM can reject those because
                it inspects the steps. In the lab this shows up as a larger separation{' '}
                <MathFormula tex="d'" /> and a lower exploit rate.
              </p>
              <p>
                ProcessBench (Zheng et al., 2024) and later work show that PRMs trained on Monte Carlo labels often
                judge the <em>outcome</em> more than the steps, so evaluate PRMs on step-level error identification, not
                only best-of-N accuracy.
              </p>
            </>
          ),
          references: [
            {
              label: 'Training Verifiers to Solve Math Word Problems',
              authors: 'Cobbe et al.',
              venue: 'arXiv:2110.14168',
              year: 2021,
            },
            {
              label: 'Solving Math Word Problems with Process- and Outcome-Based Feedback',
              authors: 'Uesato et al.',
              venue: 'arXiv:2211.14275',
              year: 2022,
            },
            {
              label: "Let's Verify Step by Step",
              authors: 'Lightman et al.',
              venue: 'ICLR',
              year: 2024,
            },
            {
              label: 'Math-Shepherd: Verify and Reinforce LLMs Step-by-step without Human Annotations',
              authors: 'Wang et al.',
              venue: 'ACL',
              year: 2024,
            },
            {
              label: 'ProcessBench: Identifying Process Errors in Mathematical Reasoning',
              authors: 'Zheng et al.',
              venue: 'arXiv:2412.06559',
              year: 2024,
            },
          ],
        },
        {
          id: 'beam-search-and-mcts',
          title: 'Search over Partial Traces: PRM Beam Search, Tree-of-Thoughts & MCTS',
          subtitle: 'Stage 3 · Spending compute on promising prefixes instead of complete samples',
          tag: 'Internals · Tree Search',
          fragments: 1,
          takeaway:
            'A PRM can score partial solutions, so search can prune bad prefixes early: beam search keeps the top-k prefixes per step, and MCTS balances exploitation and exploration with the PUCT rule Q + c·P·√N(s)/(1 + N(s,a)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PrmBeamTreeSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      PUCT Selection (MCTS: Monte Carlo Tree Search)
                    </div>
                    <MathFormula
                      tex="a^\star = \arg\max_a \; Q(s, a) + c_{\text{puct}}\, \pi_\theta(a \mid s)\, \frac{\sqrt{N(s)}}{1 + N(s, a)}"
                      display
                    />
                    <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                      <strong>PUCT</strong> (Predictor + Upper Confidence bounds applied to Trees) picks the next step{' '}
                      <MathFormula tex="a" /> from prefix <MathFormula tex="s" />: <MathFormula tex="Q(s,a)" /> is the
                      estimated value (backed up from PRM scores or rollouts), <MathFormula tex="\pi_\theta(a \mid s)" />{' '}
                      is the policy prior, <MathFormula tex="N(s), N(s,a)" /> are parent and edge visit counts, and{' '}
                      <MathFormula tex="c_{\text{puct}}" /> balances exploration vs. exploitation.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Why Token-Level MCTS Is Hard for LLMs</div>
                    <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                      Unlike Go, the branching factor is huge and &quot;steps&quot; are not canonical. Value models are
                      also hard to train. DeepSeek-R1 lists MCTS and PRMs among its <em>unsuccessful attempts</em>,
                      citing search-space explosion and reward hacking, and chose large-scale RL with rule-based rewards
                      instead.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the beam-search tree top-down. From the prompt, three candidate first steps are scored by the PRM:{' '}
                <code>s1a</code> (0.82) and <code>s1c</code> (0.67) survive, while <code>s1b</code> (0.41) is pruned
                immediately so no compute is wasted expanding it. At depth 2, each full path inherits its weakest link—
                <code>s2a</code> scores <MathFormula tex="\min(0.82, 0.88) = 0.82" />, beating <code>s2c</code> at 0.67.
              </p>
              <p>
                PUCT generalizes beam search into Monte Carlo Tree Search (MCTS), balancing high{' '}
                <MathFormula tex="Q" /> (exploitation) with rarely visited high-prior branches (exploration).
                Tree-of-Thoughts applied BFS/DFS search to reach 74% on Game of 24 versus 4% for plain CoT. Still, as
                the right card notes, DeepSeek-R1 candidly dropped MCTS and PRMs because huge branching factors and
                reward hacking made pure RL with verifiable rules far cleaner.
              </p>
            </>
          ),
          references: [
            {
              label: 'Tree of Thoughts: Deliberate Problem Solving with Large Language Models',
              authors: 'Yao et al.',
              venue: 'NeurIPS',
              year: 2023,
            },
            {
              label: 'A General Reinforcement Learning Algorithm that Masters Chess, Shogi, and Go through Self-Play',
              authors: 'Silver et al.',
              venue: 'Science',
              year: 2018,
            },
            {
              label: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2501.12948 (Nature, 2025)',
              year: 2025,
            },
          ],
        },
        {
          id: 'bon-kl-and-overoptimization',
          title: 'Reward Over-optimization: Best-of-N KL & Goodhart Scaling Laws',
          subtitle: 'Stage 4 · Why stronger optimization against a proxy verifier eventually hurts',
          tag: 'Advanced · Goodhart',
          fragments: 1,
          takeaway:
            'Best-of-N moves the policy only KL = ln N − (N−1)/N nats from the base, yet against an imperfect proxy reward the gold reward rises then falls as d(α − βd) with d = √KL (Gao et al., ICML 2023); larger verifiers push the peak further out but do not remove it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="BoN Divergence and Over-optimization"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. BoN Policy Density',
                    tex: '\\pi_{\\text{BoN}}(y) = N\\, \\pi(y)\\, F(y)^{N-1}, \\qquad F(y) = \\Pr_{y\' \\sim \\pi}[r(y\') \\le r(y)]',
                    note: 'The selected sample is the max of N i.i.d. draws, assuming continuous, tie-free rewards.',
                  },
                  {
                    label: '2. Closed-Form KL Divergence (nats)',
                    tex: '\\mathrm{KL}(\\pi_{\\text{BoN}} \\,\\|\\, \\pi) = \\ln N - \\frac{N-1}{N}',
                    note: 'KL measures how far the selected distribution shifts from base policy π. Substitute u = F(y), uniform on [0,1]: ∫₀¹ N u^{N−1} ln(N u^{N−1}) du = ln N − (N−1)/N. For N = 4 this is 0.636 nats; for N = 256, 4.55 nats.',
                  },
                  {
                    label: '3. Gold-Reward Goodhart Law (Gao, Schulman & Hilton)',
                    tex: 'R^{\\text{gold}}_{\\text{BoN}}(d) = d\\,(\\alpha_{\\text{bon}} - \\beta_{\\text{bon}}\\, d), \\qquad d = \\sqrt{\\mathrm{KL}}',
                    note: 'Goodhart’s Law: optimizing an imperfect proxy reward eventually lowers true (gold) reward. Here α_bon and β_bon are fitted gain vs. over-optimization constants; the peak sits at d* = α/(2β), and larger reward models push it further out.',
                  },
                  {
                    label: '4. Hand Trace',
                    tex: '\\alpha = 1,\\; \\beta = 0.3 \\Rightarrow d^\\star = 1.67,\\; \\mathrm{KL}^\\star = 2.78 \\text{ nats} \\Rightarrow N^\\star \\approx 43',
                    note: 'Solving ln N − (N−1)/N = 2.78 gives N ≈ 43 (ln 43 − 42/43 = 2.78). Sampling 256 would land past the peak, which is the ORM curve in the lab turning down.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Forensics: Is Your Verifier Being Hacked?">
                  Plot accuracy against N on a held-out set with <em>gold</em> labels. If the verifier-selected accuracy
                  peaks and declines while oracle pass@N keeps rising, the extra samples are being spent finding
                  verifier exploits, such as long confident-sounding traces or format tricks. Fixes: cap N at the peak,
                  ensemble verifiers, add a length-normalized score, or switch to exact checkers where possible.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps to see why &quot;more samples&quot; is not always better. Step 1
                writes the distribution of the winning sample out of <MathFormula tex="N" /> draws; Step 2 integrates
                it to get the remarkably small KL shift <MathFormula tex="\ln N - (N-1)/N" /> (just 4.55 nats even at{' '}
                <MathFormula tex="N = 256" />).
              </p>
              <p>
                Yet Step 3 shows that true gold reward follows an inverted parabola in{' '}
                <MathFormula tex="d = \sqrt{\mathrm{KL}}" />. Plugging in the hand-trace constants{' '}
                <MathFormula tex="\alpha = 1, \beta = 0.3" /> (Step 4) puts the peak at{' '}
                <MathFormula tex="N^\star \approx 43" />—sampling 256 times actively hurts because the max picks verifier
                exploits. Plot gold accuracy versus <MathFormula tex="N" /> to catch this early; the same Goodhart
                curve governs RLHF in the alignment chapter.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scaling Laws for Reward Model Overoptimization',
              authors: 'Gao, Schulman & Hilton',
              venue: 'ICML',
              year: 2023,
            },
            {
              label: 'Learning to Summarize from Human Feedback',
              authors: 'Stiennon et al.',
              venue: 'NeurIPS',
              year: 2020,
            },
          ],
        },
        {
          id: 'check-verifiers-search',
          title: 'Diagnostic Check: Choosing a Selector Under a Fixed Budget',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 12.2.2',
          fragments: 0,
          takeaway:
            'Coverage is not accuracy: the selector caps realized gains, majority vote needs the correct answer to be modal, and proxy verifiers over-optimize beyond an optimal N.',
          visual: (
            <CheckQuestion
              scenario="On a math benchmark, your policy has per-sample accuracy 0.25, and its most common wrong answer appears 35% of the time. With N = 256 samples: oracle pass@256 ≈ 100%; majority vote = 12%; ORM best-of-N peaked at 58% around N = 32 and is 41% at N = 256; a PRM best-of-N is 79% at N = 256."
              prompt="Which interpretation is correct?"
              options={[
                {
                  id: 'a',
                  label: 'Majority vote failed only because N = 256 is too small; at N = 4096 voting converges toward oracle pass@N',
                  detail: 'Majority vote converges to the modal answer; with the wrong answer at 35% > 25%, larger N makes it more reliably wrong.',
                },
                {
                  id: 'b',
                  label: 'Majority vote picks the 35% modal error; ORM over-optimizes past its peak; PRM filters flawed-step traps',
                  detail: 'Correct: majority vote locks onto the modal wrong answer (0.35 > 0.25), ORM suffers Goodhart over-optimization past N = 32, and PRM step-level checks reject right-answer-wrong-reasoning and exploit samples.',
                },
                {
                  id: 'c',
                  label: 'ORM declines at N = 256 because Best-of-N KL grows linearly in N, collapsing generation fluency and logic',
                  detail: 'BoN KL grows only as ln N − (N−1)/N (4.55 nats at N = 256); the decline is proxy exploitation, not fluency loss.',
                },
                {
                  id: 'd',
                  label: 'PRMs beat oracle pass@N by synthesizing better traces, making oracle upper-bound coverage metrics obsolete',
                  detail: 'Oracle pass@N is an upper bound on any selector over the same samples; a PRM cannot exceed it.',
                },
              ]}
              correctId="b"
              explanation="Self-consistency estimates argmax_a p(a | x); if a wrong answer has higher mass, voting amplifies it. ORM best-of-N follows the Gao et al. gold-reward curve d(α − βd) and declines after its peak. PRMs have higher separation and fewer exploitable false positives, so their peak moves to much larger N. All selectors stay at or below oracle coverage."
            />
          ),
          notes: (
            <>
              <p>
                With the building blocks in place (serial CoT, verifiers, search), the 2024–2026 question becomes how to
                allocate test-time compute optimally, and how to train models that spend it by themselves.
              </p>
            </>
          ),
        },
      ],
    },

    /* ============================================================== */
    /* 12.2.3 Test-time compute scaling laws                             */
    /* ============================================================== */
    {
      id: 'dl-12-test-time-scaling-laws',
      number: '12.2.3',
      title: 'Test-Time Compute Scaling Laws (2024–2026): o1, DeepSeek-R1, s1 & Production Deployment',
      depth: 'sota',
      summary:
        'Compute-optimal test-time scaling (Snell et al.), repeated-sampling coverage laws (Large Language Monkeys), inference scaling laws, o1 and DeepSeek-R1 deliberate reasoning trained with RL, budget forcing (s1), overthinking, a staff-level deployment playbook, and LongContextTestTimeLab.',
      prerequisites: ['Section 12.2.2', 'Chapter 11 (pre-training scaling laws)'],
      terms: [
        'Test-Time Compute',
        'Compute-Optimal Inference',
        'Coverage Scaling',
        'Deliberate Reasoning',
        'Group Relative Policy Optimization (GRPO)',
        'Budget Forcing',
        'Overthinking',
      ],
      slides: [
        {
          id: 'compute-optimal-test-time-scaling',
          title: 'Compute-Optimal Test-Time Scaling: When Thinking Beats a Bigger Model',
          subtitle: 'Stage 5 · Snell et al. 2024, Large Language Monkeys, and inference scaling laws',
          tag: 'SOTA · Scaling Laws',
          fragments: 1,
          takeaway:
            'The best way to spend inference compute depends on problem difficulty: an adaptive "compute-optimal" policy is more than 4× more efficient than best-of-N, can beat a 14× larger model in FLOPs-matched comparisons on problems of moderate difficulty, and repeated-sampling coverage follows an exponentiated power law in the number of samples.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Compute-Optimal Strategy (Snell et al., 2024)
                  </div>
                  <MathFormula
                    tex="\theta^\star_{x}(N) = \arg\max_{\theta} \; \mathbb{E}_{y \sim \mathrm{Target}(\theta, N, x)} \big[\mathbb{1}[y = y^\star(x)]\big]"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    θ selects the strategy (parallel BoN, PRM beam search, sequential revisions, or a mix) given budget N
                    and the <em>estimated difficulty</em> of x. Easy prompts favor sequential self-revision; hard prompts
                    favor parallel sampling or search.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Coverage Law (Brown et al., 2024)
                  </div>
                  <MathFormula tex="\log \mathrm{cov}(k) \approx a\, k^{b} \quad (b < 0) \;\Longleftrightarrow\; \mathrm{cov}(k) \approx \exp(a\, k^{b})" display />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    Coverage grows for orders of magnitude of samples: DeepSeek-Coder-V2 on SWE-bench Lite goes from
                    15.9% (1 sample) to 56% (250 samples). Without automatic verifiers, majority vote and reward models
                    plateau after several hundred samples.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Inference Scaling Laws (Wu et al., ICLR 2025)">
                  For a fixed inference <strong>FLOPs</strong> (floating-point operations) budget, a <em>smaller</em>{' '}
                  model with a stronger inference algorithm (for example their tree-search method REBASE) often reaches
                  the best <strong>Pareto frontier</strong> (no option improves accuracy without raising compute).
                  Compute-optimal model size at inference is not &quot;the largest you can afford&quot;. Together with
                  Snell et al., this means pretraining compute and inference compute trade off against each other.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast the two cards side by side. On the left, Snell et al. define{' '}
                <strong>compute-optimal test-time scaling</strong>: instead of picking one fixed algorithm, adapt
                strategy <MathFormula tex="\theta^\star" /> to the prompt&apos;s estimated difficulty. Easy prompts
                benefit most from local sequential self-revision; harder prompts need diverse parallel sampling or PRM
                search. On the right, Brown et al. show repeated-sampling coverage keeps climbing across orders of
                magnitude—DeepSeek-Coder-V2 jumps from 15.9% to 56% on SWE-bench Lite at 250 samples when unit tests
                act as exact verifiers.
              </p>
              <p>
                Read the callout as the big-picture synthesis with Wu et al.: pretraining parameters and inference
                compute trade off along a Pareto frontier. Just remember that on the very hardest difficulty bin, where
                base <MathFormula tex="\text{pass@1}" /> is near zero, a larger pretrained model still wins.
              </p>
            </>
          ),
          references: [
            {
              label: 'Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters',
              authors: 'Snell, Lee, Xu & Kumar',
              venue: 'arXiv:2408.03314 (ICLR 2025)',
              year: 2024,
            },
            {
              label: 'Large Language Monkeys: Scaling Inference Compute with Repeated Sampling',
              authors: 'Brown et al.',
              venue: 'arXiv:2407.21787',
              year: 2024,
            },
            {
              label: 'Inference Scaling Laws: An Empirical Analysis of Compute-Optimal Inference for Problem-Solving with Language Models',
              authors: 'Wu et al.',
              venue: 'ICLR',
              year: 2025,
            },
          ],
        },
        {
          id: 'o1-r1-deliberate-reasoning',
          title: 'Deliberate Reasoning Models: o1 & DeepSeek-R1',
          subtitle: 'Stage 5 · RL teaches the model to spend its own test-time compute',
          tag: 'SOTA · Reasoning RL',
          fragments: 1,
          takeaway:
            'o1 (2024) showed accuracy improving smoothly with both RL training compute and thinking-time compute; DeepSeek-R1 (2025) reproduced this openly with GRPO and rule-based rewards. R1-Zero went from 15.6% to 71.0% pass@1 on AIME 2024 without supervised CoT, and reflection and longer traces emerged on their own during training.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Reported AIME 2024 competition-math accuracy (pass@1 unless noted)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'GPT-4o', sublabel: 'OpenAI, no deliberate reasoning', value: 12, displayValue: '12%', tone: 'danger' },
                  { label: 'DeepSeek-R1-Zero (start)', sublabel: 'base model before RL', value: 15.6, displayValue: '15.6%', tone: 'warn' },
                  { label: 'DeepSeek-R1-Zero (after RL)', sublabel: 'pure RL, rule-based rewards', value: 71.0, displayValue: '71.0%', tone: 'accent' },
                  { label: 'o1', sublabel: 'single sample (avg)', value: 74, displayValue: '74%', tone: 'purple' },
                  { label: 'DeepSeek-R1', sublabel: 'cold-start SFT + multi-stage RL', value: 79.8, displayValue: '79.8%', tone: 'ok' },
                  { label: 'o1 cons@64', sublabel: 'consensus of 64 samples', value: 83, displayValue: '83%', tone: 'teal' },
                ]}
                footnote="AIME 2024 is a 30-problem competition-math exam; SFT = Supervised Fine-Tuning. Sources: OpenAI o1 (Sept 2024); DeepSeek-R1 (Jan 2025). R1-Zero cons@64 reached 86.7%."
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    GRPO: Group Relative Policy Optimization (Shao et al., 2024; DeepSeek-AI, 2025)
                  </div>
                  <MathFormula
                    tex="\hat{A}_i = \frac{r_i - \mathrm{mean}(r_1, \ldots, r_G)}{\mathrm{std}(r_1, \ldots, r_G)}, \qquad r_i = r_{\text{accuracy}}(y_i) + r_{\text{format}}(y_i)"
                    display
                  />
                  <p style={{ fontSize: '0.82rem', margin: '0.35rem 0 0 0', lineHeight: 1.5 }}>
                    Sample G traces per prompt and reward exact-match answers or passing tests, with no neural reward
                    model to hack. The group mean replaces a learned critic. Average response length grows steadily
                    during training: the model <em>learns</em> to buy accuracy with test-time tokens. Full derivation in
                    the alignment chapter.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the AIME 2024 bars as a story about scaling deliberate reasoning with RL. GPT-4o sits at 12% and
                DeepSeek&apos;s base model starts at 15.6%. Pure reinforcement learning with verifiable rule-based
                rewards pushes R1-Zero all the way to 71.0% without any supervised CoT data—self-verification and
                longer thinking traces emerge on their own. Adding a small cold-start SFT set fixes readability and
                language mixing, taking R1 to 79.8% (right alongside o1&apos;s 74% single-sample and 83%{' '}
                <code>cons@64</code>).
              </p>
              <p>
                In the GRPO box below, normalizing rewards across <MathFormula tex="G" /> sampled traces eliminates the
                need for a separate critic network and avoids neural reward hacking. Also remember distillation:
                R1-Distill-Qwen-32B reaches 72.6% from SFT on R1 traces alone, beating direct RL on smaller models.
              </p>
            </>
          ),
          references: [
            {
              label: 'Learning to Reason with LLMs (o1)',
              authors: 'OpenAI',
              venue: 'OpenAI blog',
              year: 2024,
            },
            {
              label: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2501.12948 (Nature, 2025)',
              year: 2025,
            },
            {
              label: 'DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models (GRPO)',
              authors: 'Shao et al.',
              venue: 'arXiv:2402.03300',
              year: 2024,
            },
          ],
        },
        {
          id: 'budget-forcing-and-routing-code',
          title: 'Controlling Thinking Budgets: Compute-Optimal Routing & s1 Budget Forcing',
          subtitle: 'Stage 4/6 · Difficulty-adaptive allocation, forced extension, and overthinking control',
          tag: 'Implementation · Test-Time Control',
          fragments: 0,
          takeaway:
            'Production reasoning systems route by estimated difficulty (sequential revision when easy, parallel search with a PRM when hard), and control trace length directly; s1 showed that appending "Wait" to suppress end-of-thinking gives a monotone accuracy-vs-tokens curve from only 1,000 SFT examples.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Difficulty-Adaptive Test-Time Compute + s1 Budget Forcing"
                filename="test_time_router.py"
                language="python"
                code={TEST_TIME_CODE}
                steps={[
                  {
                    title: 'Cheap difficulty probe',
                    lines: [3, 4, 5, 6],
                    explanation:
                      'Estimate pass@1 from a handful of verifier-scored samples. Snell et al. bin difficulty the same way; in production a learned difficulty classifier or the PRM score of a first draft is cheaper.',
                    tag: 'Routing',
                  },
                  {
                    title: 'Easy → sequential revision',
                    lines: [8, 9, 10, 11, 12, 13, 14],
                    explanation:
                      'When the first attempt is usually close to right, local refinement (revise) uses the budget better than independent samples, as Snell et al. find for easier bins.',
                    tag: 'Compute-optimal',
                  },
                  {
                    title: 'Hard → parallel + PRM re-rank',
                    lines: [15, 16, 17],
                    explanation:
                      'Draw diverse candidates and select by the minimum step score. Cap the budget at the empirical over-optimization peak.',
                    tag: 'Search',
                  },
                  {
                    title: 'Budget forcing (s1)',
                    lines: [19, 20, 21, 22, 23, 24, 25, 26],
                    explanation:
                      'Use model.count_tokens(trace) rather than len(trace) (characters ≠ subword tokens), and guard against negative max_new. Whenever the model tries to stop early, append " Wait" and keep thinking; s1-32B used this to scale accuracy monotonically.',
                    tag: 'Control',
                  },
                ]}
              />
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                  s1: Simple Test-Time Scaling (Muennighoff et al., 2025)
                </div>
                <p style={{ fontSize: '0.82rem', margin: 0, lineHeight: 1.5 }}>
                  Supervised fine-tuning of Qwen2.5-32B-Instruct on just 1,000 curated reasoning traces (s1K), plus
                  budget forcing, exceeds o1-preview on competition math (MATH, AIME24) by up to 27%. Forcing longer
                  thinking raised AIME24 from 50% to 57%. Lesson: much of the reasoning capacity is latent in strong
                  base models, and the trace-length controller unlocks it.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through <code>test_time_router.py</code> from top to bottom. First,{' '}
                <code>estimate_difficulty</code> takes a quick verifier probe to estimate{' '}
                <MathFormula tex="\text{pass@1}" />. Next, <code>compute_optimal_answer</code> acts on that estimate:
                if <MathFormula tex="\hat{p} > 0.6" />, it spends the budget on sequential self-revision; otherwise it
                samples in parallel and picks the candidate with the highest minimum PRM step score.
              </p>
              <p>
                In <code>budget_forced_think</code>, notice why we count real tokens with{' '}
                <code>model.count_tokens(trace)</code> rather than Python&apos;s <code>len(trace)</code> characters, and
                break cleanly when <code>rem &lt;= 0</code>. Appending <code>&quot; Wait&quot;</code> forces{' '}
                <code>s1-32B</code> to re-check its work, lifting AIME24 from 50% to 57%. Pair this floor with a strict
                difficulty cap so easy queries never suffer costly overthinking.
              </p>
            </>
          ),
          references: [
            {
              label: 's1: Simple Test-Time Scaling',
              authors: 'Muennighoff et al.',
              venue: 'arXiv:2501.19393',
              year: 2025,
            },
            {
              label: 'Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters',
              authors: 'Snell, Lee, Xu & Kumar',
              venue: 'arXiv:2408.03314 (ICLR 2025)',
              year: 2024,
            },
          ],
        },
        {
          id: 'staff-reasoning-deployment-playbook',
          title: 'Staff/Principal Synthesis: Deploying Reasoning & Long-Context Systems',
          subtitle: 'Stage 6 · Model selection, compute allocation, and eval forensics end to end',
          tag: 'Production · Decision Matrix',
          fragments: 1,
          takeaway:
            'Choose between a bigger model, a reasoning model, more samples, or better retrieval by locating the bottleneck: coverage (sample more), selection (better verifier), serial depth (CoT/reasoning RL), or context use (layout, YaRN, retrieval); then certify with gold-label curves against compute.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="Reasoning-System Bottleneck Forensics"
                actors={[
                  { id: 'cov', label: 'Coverage', sublabel: 'pass@N curve' },
                  { id: 'sel', label: 'Selection', sublabel: 'ORM / PRM / vote' },
                  { id: 'depth', label: 'Serial Depth', sublabel: 'CoT / RL' },
                  { id: 'ctx', label: 'Context Use', sublabel: 'RULER-style grid' },
                ]}
                steps={[
                  {
                    from: 'cov',
                    to: 'sel',
                    label: '1. Measure Oracle pass@N vs. Selected Accuracy',
                    detail: 'If pass@64 ≫ selected accuracy, the bottleneck is selection: invest in exact checkers or a PRM, and cap N at the over-optimization peak.',
                    cost: 'gap Δ',
                  },
                  {
                    from: 'sel',
                    to: 'depth',
                    label: '2. Flat pass@N? Diagnose Serial Depth',
                    detail: 'If coverage itself saturates low, single samples lack the computation: use a reasoning model (RL-trained long CoT) or distill from one. A bigger non-reasoning model rarely fixes NC¹-style tasks.',
                    cost: 'L·T',
                  },
                  {
                    from: 'depth',
                    to: 'ctx',
                    label: '3. Long Inputs? Separate Context Failures',
                    detail: 'Run the depth × length × hops grid. Positional OOD → YaRN with temperature; U-curve → move evidence to the end and use retrieval; multi-hop collapse → let the model write intermediate results (CoT over context).',
                    cost: 'a(n)^h',
                  },
                  {
                    from: 'ctx',
                    to: 'cov',
                    label: '4. Allocate Budget by Difficulty',
                    detail: 'Route easy queries to short or no thinking, medium to revisions, hard to parallel + PRM. Track cost per solved task, not cost per token, and watch for overthinking regressions.',
                    kind: 'return',
                    cost: '$/solve',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Rules of Thumb That Survive Review">
                  (1) Always report accuracy <em>as a function of</em> test-time compute (samples × tokens), never a
                  single number. (2) Prefer verifiable rewards (tests, exact answers) over learned reward models when
                  the domain allows it. (3) Certify effective context per task, not per model card. (4) Distill large
                  reasoners into small models for latency-bound products; use reasoning RL directly only at frontier
                  scale.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace this four-step triage diagram before buying bigger GPUs or longer prompts. Step 1 compares oracle{' '}
                <MathFormula tex="\text{pass@}N" /> against selected accuracy: a wide gap means your generator already
                solves the problem and you need better verification (unit tests or a PRM), not a larger model. Step 2
                handles the opposite case: if <MathFormula tex="\text{pass@}N" /> itself is flat, you need deeper
                serial computation via reasoning RL or distillation.
              </p>
              <p>
                Step 3 checks long-input tasks for positional OOD (YaRN + <code>mscale</code>), U-curve dilution
                (layout/RAG), or multi-hop collapse (CoT over context). Step 4 closes the loop by routing by difficulty
                and measuring dollars per solved task—tying together ICL, RoPE physics, serial CoT depth, and test-time
                scaling from the whole chapter.
              </p>
            </>
          ),
          references: [
            {
              label: 'Large Language Monkeys: Scaling Inference Compute with Repeated Sampling',
              authors: 'Brown et al.',
              venue: 'arXiv:2407.21787',
              year: 2024,
            },
            {
              label: "RULER: What's the Real Context Size of Your Long-Context Language Models?",
              authors: 'Hsieh et al.',
              venue: 'COLM',
              year: 2024,
            },
          ],
        },
        {
          id: 'interactive-long-context-test-time-lab',
          title: 'Interactive Simulator: ICL Posterior, RoPE/YaRN, Context Rot & Best-of-N',
          subtitle: 'Stage 6 · Predict → Observe → Explain across the whole chapter',
          tag: 'Lab · Interactive Simulation',
          fragments: 0,
          takeaway:
            'Changing demonstrations and label noise, RoPE extension method and scale, context length and hops, and verifier type and N turns each formula in this chapter into a number you can check.',
          visual: <LongContextTestTimeLab />,
          notes: (
            <>
              <p>Use the four presets to verify the chapter&apos;s main claims:</p>
              <ol>
                <li>
                  <strong>ICL posterior:</strong> At <MathFormula tex="\varepsilon = 0.3" /> the slope is 0.903
                  nats per demonstration. Switch to the rare prior (0.05) and count the extra demonstrations needed to
                  reach 90% posterior.
                </li>
                <li>
                  <strong>RoPE extension:</strong> At <MathFormula tex="s = 16" />, compare OOD and compressed counts:
                  plain extrapolation has 18 OOD pairs, PI has 0 OOD but compresses all high-frequency pairs, NTK-aware
                  partially does both, and YaRN does neither and shows <MathFormula tex="\sqrt{1/t} = 1.277" />.
                </li>
                <li>
                  <strong>Context rot:</strong> Move from 1 to 4 hops at 128K and watch the middle-depth accuracy
                  compound. Toggle window-only streaming to see sink mass forced onto content tokens.
                </li>
                <li>
                  <strong>Best-of-N:</strong> At <MathFormula tex="p = 0.3" />, majority vote converges to the dominant
                  wrong answer, the ORM curve peaks then declines, and the PRM keeps climbing toward oracle coverage.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-test-time-scaling',
          title: 'Diagnostic Check: Spend the Budget on a Bigger Model or More Thinking?',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 12.2.3',
          fragments: 0,
          takeaway:
            'Test-time compute helps most on easy-to-moderate problems where the base model has non-trivial pass@1; for the hardest problems, pretraining scale still wins, and the strategy should adapt to difficulty.',
          visual: (
            <CheckQuestion
              scenario="You serve a 7B reasoning-capable model and could instead serve a 70B model at the same total inference FLOPs by cutting samples. Offline: on 'medium' problems the 7B has pass@1 = 35% and reaches 71% with PRM-guided search at the matched budget, versus 58% for the 70B single-sample. On the 'hardest' bin, the 7B has pass@1 = 1% and reaches 4% with search, versus 19% for the 70B."
              prompt="Which deployment decision is most consistent with the 2024–2025 test-time scaling literature?"
              options={[
                {
                  id: 'a',
                  label: 'Always serve 7B with maximum PRM search; test-time compute strictly dominates parameters at matched FLOPs',
                  detail: 'Snell et al. find test-time compute does not substitute for scale on the hardest problems, which the 19% vs. 4% gap confirms.',
                },
                {
                  id: 'b',
                  label: 'Always serve the 70B single-sample; PRM tree search helps only when the step verifier has near-zero error',
                  detail: 'The medium bin shows a large search gain (71% vs. 58%) with an imperfect PRM, so discarding it wastes budget.',
                },
                {
                  id: 'c',
                  label: 'Route by difficulty: run 7B + PRM search on medium queries, escalate the hardest queries to the 70B model',
                  detail: 'Correct: this difficulty-adaptive policy reports accuracy-vs-compute curves, uses search when pass@1 is non-trivial, and escalates to a larger model (or stronger reasoner) when coverage is near zero.',
                },
                {
                  id: 'd',
                  label: 'Switch to majority voting on the hardest bin, since voting amplifies rare 1% valid answers over noise',
                  detail: 'Voting amplifies the modal answer; at pass@1 = 1% the correct answer is almost never modal.',
                },
              ]}
              correctId="c"
              explanation="Snell et al. (2024) show compute-optimal allocation depends on difficulty: when the small model has non-trivial pass@1, search or revision at matched FLOPs can beat a much larger model; when pass@1 is near zero, coverage is the bottleneck and only a stronger base model (more pretraining or a stronger reasoner) helps. A difficulty router captures both regimes, and reporting accuracy against compute keeps the trade-off visible."
            />
          ),
          notes: (
            <>
              <p>
                Use this final check to practice separating coverage bottlenecks from search gains before jumping to
                the next chapters on alignment objectives (RLHF, DPO, GRPO).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
