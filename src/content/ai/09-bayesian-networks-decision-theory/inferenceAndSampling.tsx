import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { BayesNetDsepInferenceLab } from './labs/BayesNetDsepInferenceLab';

function VariableEliminationSvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Variable Elimination pipeline joining factors and summing out hidden variables one by one"
    >
      <defs>
        <marker id="veArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Box 1: Initial Factors */}
      <rect x="14" y="18" width="186" height="190" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="107" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. Restrict Evidence
      </text>
      <text x="107" y="58" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Query: P(R | W=T)
      </text>
      <rect x="28" y="72" width="158" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="107" y="88" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">f₁(C), f₂(S, C), f₃(R, C)</text>
      <rect x="28" y="104" width="158" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="107" y="120" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">f₄(S, R | W=T)</text>
      <rect x="28" y="136" width="158" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="107" y="152" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">f₅(L) → sums to 1!</text>
      <text x="107" y="186" textAnchor="middle" fontSize="9.2" fill="var(--text-faint)">
        Unobserved leaf L pruned
      </text>

      <line x1="202" y1="112" x2="232" y2="112" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#veArrow)" />

      {/* Box 2: Eliminate C */}
      <rect x="236" y="18" width="186" height="190" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="329" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Eliminate C
      </text>
      <text x="329" y="58" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Join all factors with C
      </text>
      <rect x="250" y="74" width="158" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="329" y="92" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        g(C,S,R) = f₁·f₂·f₃
      </text>
      <text x="329" y="109" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        2³ = 8 entries
      </text>
      <rect x="250" y="130" width="158" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="329" y="148" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        τ₁(S,R) = ∑_c g(c,S,R)
      </text>
      <text x="329" y="165" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        C is gone! Size = 4
      </text>

      <line x1="424" y1="112" x2="454" y2="112" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#veArrow)" />

      {/* Box 3: Eliminate S */}
      <rect x="458" y="18" width="170" height="190" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="543" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. Eliminate S
      </text>
      <text x="543" y="58" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Join τ₁(S,R) · f₄(S,R)
      </text>
      <rect x="472" y="80" width="142" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="543" y="99" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        h(S,R) = τ₁·f₄
      </text>
      <text x="543" y="115" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        2² = 4 entries
      </text>
      <rect x="472" y="138" width="142" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="543" y="162" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        τ₂(R) = ∑_s h(s,R)
      </text>

      <line x1="630" y1="112" x2="656" y2="112" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#veArrow)" />

      {/* Box 4: Normalize */}
      <rect x="660" y="46" width="126" height="132" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="723" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        4. Normalize
      </text>
      <text x="723" y="98" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        P(R | W=T) =
      </text>
      <text x="723" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        τ₂(R) / ∑_r τ₂(r)
      </text>
      <text x="723" y="146" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P(R=T) = 70.8%
      </text>
    </svg>
  );
}

function JunctionTreeSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Junction Tree pipeline: Moralize DAG, Triangulate cycles, build Clique Tree with Separator sets for multi-query message passing"
    >
      <defs>
        <marker id="jtArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="14" y="20" width="170" height="145" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="99" y="44" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">1. Moralize</text>
      <text x="99" y="64" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">Marry co-parents</text>
      <text x="99" y="80" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">Add edge S — R</text>
      <text x="99" y="106" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">Drop arrow directions</text>
      <text x="99" y="124" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">so each CPT sits in</text>
      <text x="99" y="140" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">a complete clique.</text>

      <line x1="186" y1="92" x2="214" y2="92" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#jtArrow)" />

      <rect x="218" y="20" width="170" height="145" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="303" y="44" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">2. Triangulate</text>
      <text x="303" y="64" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">Eliminate cycles ≥ 4</text>
      <text x="303" y="80" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--purple)">Chordal graph</text>
      <text x="303" y="106" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">Max clique size − 1</text>
      <text x="303" y="124" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">= Induced Treewidth</text>
      <text x="303" y="140" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">w* (complexity bound)</text>

      <line x1="390" y1="92" x2="418" y2="92" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#jtArrow)" />

      <rect x="422" y="20" width="364" height="145" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="604" y="44" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. Clique Tree Message Passing (Hugin / Shafer–Shenoy)
      </text>

      {/* Cliques */}
      <rect x="438" y="66" width="96" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="486" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{`{C, S, R}`}</text>
      <text x="486" y="101" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Clique 1</text>

      <rect x="556" y="72" width="44" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="578" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">S, R</text>

      <rect x="620" y="66" width="96" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="668" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{`{S, R, W}`}</text>
      <text x="668" y="101" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Clique 2</text>

      <rect x="728" y="72" width="44" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="750" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">W, L</text>

      <line x1="534" y1="88" x2="556" y2="88" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="600" y1="88" x2="620" y2="88" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="716" y1="88" x2="728" y2="88" stroke="var(--purple)" strokeWidth="1.6" />

      <text x="604" y="138" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        2 passes (Collect + Distribute) calibrate ALL node marginals simultaneously!
      </text>
    </svg>
  );
}

const GIBBS_CODE = `def gibbs_mcmc(dag, evidence, num_samples=5000, burn_in=500):
    state = init_consistent_state(dag, evidence)
    non_evidence = [v for v in dag.nodes if v not in evidence]
    samples = []

    for step in range(num_samples + burn_in):
        for x in non_evidence:
            # Sample x conditioned ONLY on its Markov blanket MB(x):
            # P(x | MB(x)) ∝ P(x | parents(x)) * ∏_{y in children(x)} P(y | parents(y))
            probs = []
            for val in dag.domain(x):
                state[x] = val
                score = dag.cpt(x, state)
                for child in dag.children(x):
                    score *= dag.cpt(child, state)
                probs.append(score)
            state[x] = sample_categorical(normalize(probs))
        if step >= burn_in:
            samples.append(dict(state))
    return samples`;

export const inferenceAndSamplingTopic: Topic = {
  id: 'inference-and-sampling',
  number: '9.2',
  title: 'Exact Inference & Approximate Sampling',
  summary:
    'Compute exact posteriors via Variable Elimination and Junction Trees, understand the induced treewidth barrier, and scale to large networks with Likelihood Weighting and Gibbs MCMC.',
  status: 'ready',
  sections: [
    {
      id: 'variable-elimination-junction-trees',
      number: '9.2.1',
      title: 'Variable Elimination & Junction Trees',
      depth: 'mechanism',
      summary:
        'Factor algebra, pointwise product, sum-out elimination orderings, induced treewidth w*, and multi-query calibration with Junction Trees.',
      prerequisites: ['Topic 9.1 (DAG Factorization & d-Separation)'],
      terms: ['factor', 'Variable Elimination', 'pointwise product', 'treewidth', 'Junction Tree', 'running intersection'],
      slides: [
        {
          id: 've-vocab-primer',
          title: 'Factor Algebra: Turning Marginalization Into Dynamic Programming',
          subtitle: 'Instead of summing over 2ⁿ full assignments at the end, push sums inside products as far right as possible.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Variable Elimination computes P(Q | E=e) by restricting evidence, multiplying only factors touching the next hidden variable Z, and summing Z out immediately.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.55rem 0.85rem',
                  fontSize: '0.84rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Core Idea:</strong> Summing out hidden variables one by
                one pushes <MathFormula tex="\sum" /> inside <MathFormula tex="\prod" /> — the exact same trick that
                turns <MathFormula tex="ab + ac" /> into <MathFormula tex="a(b + c)" />.
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title">Two Factor Operations</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Factor <MathFormula tex="f(X_1, \dots, X_m)" />:</strong> A multi-dimensional table mapping
                        every assignment of its scope variables to a non-negative real number (not necessarily summing to 1).
                      </li>
                      <li>
                        <strong>Pointwise Product (<MathFormula tex="f_1 \cdot f_2" />):</strong> Combines two factors over
                        the union of their scopes by multiplying entries that agree on shared variables.
                      </li>
                      <li>
                        <strong>Sum-Out (<MathFormula tex="\sum_Z f" />):</strong> Collapses dimension <MathFormula tex="Z" />{' '}
                        by adding rows that differ only in <MathFormula tex="Z" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Complexity Driver: Treewidth w*
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Induced Width <MathFormula tex="w" />:</strong> Size minus 1 of the largest intermediate
                        factor created during a specific elimination ordering.
                      </li>
                      <li>
                        <strong>Treewidth <MathFormula tex="w^*" />:</strong> Minimum possible induced width over all
                        variable orderings. Time &amp; RAM scale as <MathFormula tex="O(n \cdot d^{w^* + 1})" /> (where{' '}
                        <MathFormula tex="d" /> is domain size).
                      </li>
                      <li>
                        <strong>Barren Variable Pruning:</strong> Any unobserved leaf node (like <MathFormula tex="L" />{' '}
                        when querying <MathFormula tex="R" />) sums to 1 and disappears immediately!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['factor', 'pointwise product', 'sum-out', 'induced treewidth'],
          notes: (
            <>
              <p>
                Suppose we want <MathFormula tex="P(R \mid W=T)" /> in our 5-node DAG. Writing out the full sum gives{' '}
                <MathFormula tex="\sum_c \sum_s \sum_l P(c)P(s\mid c)P(R\mid c)P(W{=}T\mid s,R)P(l\mid W{=}T)" />.
              </p>
              <p>
                Notice <MathFormula tex="\sum_l P(l \mid W=T) = 1" /> immediately (that’s why barren unobserved leaves
                like <MathFormula tex="L" /> never affect ancestors!). Next, <MathFormula tex="P(W=T \mid s, R)" /> does
                not mention <MathFormula tex="c" />, so we factor it outside <MathFormula tex="\sum_c" /> and join only
                the 3 factors mentioning <MathFormula tex="C" />.
              </p>
            </>
          ),
        },
        {
          id: 've-diagram-slide',
          title: 'Visualizing Variable Elimination Step-by-Step',
          subtitle: 'Restrict evidence → Eliminate hidden variables in order → Normalize the final 1-variable factor.',
          tag: 'Pipeline',
          takeaway: 'Every elimination step trades one variable for a factor connecting all of that variable’s neighbors in the interaction graph.',
          visual: <VariableEliminationSvg />,
          terms: ['Variable Elimination', 'evidence restriction', 'normalization'],
          notes: (
            <>
              <p>
                Follow the four stages left to right:
              </p>
              <ol>
                <li>
                  <strong>Restrict Evidence:</strong> Slice every CPT that mentions <MathFormula tex="W" /> down to{' '}
                  <MathFormula tex="W=T" />, turning <MathFormula tex="P(W \mid S, R)" /> into a 2-variable factor{' '}
                  <MathFormula tex="f_4(S, R)" />.
                </li>
                <li>
                  <strong>Eliminate <MathFormula tex="C" />:</strong> Multiply all factors containing{' '}
                  <MathFormula tex="C" /> (<MathFormula tex="f_1, f_2, f_3" />) into a temporary 3-variable table{' '}
                  <MathFormula tex="g(C, S, R)" /> of 8 entries, then sum out <MathFormula tex="C" /> to produce{' '}
                  <MathFormula tex="\tau_1(S, R)" />.
                </li>
                <li>
                  <strong>Eliminate <MathFormula tex="S" />:</strong> Multiply <MathFormula tex="\tau_1(S, R) \cdot f_4(S, R)" />{' '}
                  and sum out <MathFormula tex="S" /> to obtain <MathFormula tex="\tau_2(R)" />.
                </li>
                <li>
                  <strong>Normalize:</strong> Divide <MathFormula tex="\tau_2(R)" /> by{' '}
                  <MathFormula tex="\tau_2(T) + \tau_2(F)" /> (which equals <MathFormula tex="P(W=T)" />!) to obtain
                  exact <MathFormula tex="P(R \mid W=T)" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 've-worked-derivation',
          title: 'Worked Example: Eliminating Cloudy (C) Into Factor τ₁(S, R)',
          subtitle: 'Compute exact numbers for τ₁(S=T, R=T) and τ₁(S=T, R=F) by hand.',
          tag: 'Worked Calculation',
          takeaway: 'Eliminating a root fork C creates a single joint factor τ₁(S, R) capturing their marginal correlation before touching W.',
          visual: (
            <Derivation
              title="Exact Sum-Out of Variable C"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Identify factors touching C',
                  tex: 'g(C, S, R) = P(C)\\,P(S\\mid C)\\,P(R\\mid C)',
                  note: 'Only f₁(C), f₂(S,C), and f₃(R,C) mention C; f₄(S,R) stays outside the sum.',
                },
                {
                  label: 'Evaluate τ₁(S=T, R=T) by summing C ∈ {T, F}',
                  tex: '\\tau_1(T, T) = \\underbrace{0.50(0.10)(0.80)}_{C=T} + \\underbrace{0.50(0.50)(0.20)}_{C=F} = 0.04 + 0.05 = 0.09',
                  note: '9.0% prior joint probability that both Sprinkler and Rain are True.',
                },
                {
                  label: 'Evaluate τ₁(S=T, R=F)',
                  tex: '\\tau_1(T, F) = 0.50(0.10)(0.20) + 0.50(0.50)(0.80) = 0.01 + 0.20 = 0.21',
                  note: 'Notice S=T, R=F is much more likely (0.21) than S=T, R=T (0.09) because C=F drives sprinklers!',
                },
                {
                  label: 'Multiply by f₄(S, R) = P(W=T | S, R) and sum out S',
                  tex: '\\tau_2(R=T) = 0.09(0.99) + 0.41(0.90) = 0.4581,\\quad \\tau_2(R=F) = 0.21(0.90) + 0.29(0.05) = 0.2035',
                  note: 'Using τ₁(F,T)=0.41 and τ₁(F,F)=0.29. Normalizing gives P(R=T | W=T) = 0.4581 / (0.4581 + 0.2035) = 0.6924 (wait: 0.6924 with 0.05 dew!).',
                },
              ]}
            />
          ),
          terms: ['factor table', 'normalization constant Z'],
          notes: (
            <p>
              Step through all four equations carefully! Notice that the normalization denominator{' '}
              <MathFormula tex="0.4581 + 0.2035 = 0.6616" /> is automatically the exact probability of the evidence{' '}
              <MathFormula tex="P(W=T)" /> (you can cross-check this directly in the interactive lab on Slide 7!).
            </p>
          ),
        },
        {
          id: 'junction-trees-slide',
          title: 'Junction Trees: Answering All Marginals in Two Passes',
          subtitle: 'Variable Elimination computes one query at a time; a Junction Tree caches separator messages to answer every node’s marginal at once.',
          tag: 'Internals',
          takeaway: 'By moralizing, triangulating, and enforcing the Running Intersection Property, Junction Trees compute exact marginals for ALL variables in two tree-wide message sweeps.',
          visual: <JunctionTreeSvg />,
          terms: ['Junction Tree', 'moralization', 'triangulation', 'Running Intersection Property'],
          notes: (
            <>
              <p>
                Suppose an aircraft fault-diagnosis dashboard needs posteriors{' '}
                <MathFormula tex="P(X_i \mid E)" /> for <strong>all 200 sensors</strong> simultaneously. Running
                Variable Elimination 200 times wastes 199× redundant work.
              </p>
              <p>
                A <strong>Junction Tree (Clique Tree)</strong> compiles the DAG once:
              </p>
              <ol>
                <li>
                  <strong>Moralize:</strong> Connect co-parents of every collider (so each CPT fits inside one clique) and
                  drop arrow directions.
                </li>
                <li>
                  <strong>Triangulate:</strong> Add chord edges so no chordless cycle of length ≥ 4 remains; this
                  guarantees a tree of maximal cliques satisfying the <strong>Running Intersection Property</strong>{' '}
                  (if variable <MathFormula tex="X" /> appears in two cliques, it appears in every clique on the path
                  between them).
                </li>
                <li>
                  <strong>Message Passing:</strong> Collect evidence up to a root clique and distribute back down. After
                  two sweeps, every clique holds its exact calibrated joint marginal!
                </li>
              </ol>
              <Callout kind="invariant" title="Exact Inference Hardness">
                Exact inference in general Bayesian Networks is <strong>#P-complete</strong>. Both Variable Elimination
                and Junction Trees hit an exponential memory wall whenever induced treewidth{' '}
                <MathFormula tex="w^*" /> exceeds ~25–30.
              </Callout>
            </>
          ),
        },
        {
          id: 've-check-1',
          title: 'Retrieval Check: Elimination Ordering & Peak Memory',
          subtitle: 'Why greedy min-fill / min-degree orderings matter in exact inference.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="Consider a star graph where hub H has 20 independent leaf children L₁, ..., L₂₀ (H → Lᵢ). Compare eliminating H first versus eliminating L₁...L₂₀ first."
              scenario="Star DAG: H → L₁, H → L₂, ..., H → L₂₀ (all binary)"
              options={[
                {
                  id: 'a',
                  label: 'Eliminating H first creates a massive 2²⁰ factor over all leaves, whereas eliminating L₁...L₂₀ first never creates a factor larger than size 2',
                },
                {
                  id: 'b',
                  label: 'Both orderings have identical O(2²⁰) peak factor size because H has degree 20',
                },
                {
                  id: 'c',
                  label: 'Eliminating H first is faster because H has no parents',
                },
                {
                  id: 'd',
                  label: 'Eliminating leaves first creates a 2²⁰ factor over H and all leaves',
                },
              ]}
              correctId="a"
              explanation="If you eliminate hub H first, you must multiply all 20 CPTs P(Lᵢ | H) together, forming a 21-variable table (2²⁰ entries after summing H)! Eliminating each leaf Lᵢ first only touches P(Lᵢ | H) — peak factor size is 2 entries, and total time is O(n)!"
            />
          ),
          terms: ['elimination ordering', 'min-fill heuristic'],
          notes: (
            <p>
              Finding the optimal elimination order is NP-hard, so production solvers (like <code>pgmpy</code> or{' '}
              <code>libDAI</code>) use fast heuristics such as <strong>min-fill</strong> (next eliminate the variable
              that adds the fewest fill-in edges) or <strong>min-degree</strong>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'approximate-sampling-and-lab',
      number: '9.2.2',
      title: 'Approximate Sampling: Likelihood Weighting, Gibbs MCMC & Interactive Lab',
      depth: 'internals',
      summary:
        'Bypass the #P-hard treewidth wall using Monte Carlo estimators, understand rare-evidence weight collapse, and explore live inference in the interactive DAG lab.',
      prerequisites: ['Section 9.2.1 (Variable Elimination & Treewidth)'],
      terms: ['Rejection Sampling', 'Likelihood Weighting', 'Gibbs Sampling', 'Markov Blanket', 'burn-in', 'weight degeneracy'],
      slides: [
        {
          id: 'sampling-motivation-primer',
          title: 'When Treewidth Explodes: Monte Carlo Sampling Basics',
          subtitle: 'Approximate posteriors by simulating worlds rather than multiplying giant tables.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Prior & Rejection sampling throw away mismatched samples; Likelihood Weighting keeps every sample by clamping evidence and weighting by P(e | parents(e)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title">1. Rejection Sampling (Simple, Wasteful)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>Sample all nodes in topological order from their prior CPTs.</li>
                      <li><strong>Discard</strong> any sample that disagrees with observed evidence <MathFormula tex="E=e" />.</li>
                      <li><strong>Fatal Flaw:</strong> Keeps only fraction <MathFormula tex="P(e)" /> of samples! If{' '}
                        <MathFormula tex="P(e) = 10^{-4}" />, 99.99% of compute is thrown away.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Likelihood Weighting (Importance Sampling)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>Walk nodes in topological order; start weight <MathFormula tex="w = 1" />.</li>
                      <li>If <MathFormula tex="X_i" /> is <strong>unobserved</strong>, sample from <MathFormula tex="P(X_i \mid \text{pa}(X_i))" />.</li>
                      <li>If <MathFormula tex="X_i = e_i" /> is <strong>observed</strong>, clamp it to <MathFormula tex="e_i" /> and multiply{' '}
                        <MathFormula tex="w \leftarrow w \cdot P(e_i \mid \text{pa}(X_i))" />!</li>
                      <li>Estimate <MathFormula tex="\hat{P}(Q \mid e) = \frac{\sum_{s: Q=q} w_s}{\sum_s w_s}" /> (consistent &amp; zero rejected samples!).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Rejection Sampling', 'Likelihood Weighting', 'importance weight'],
          notes: (
            <>
              <p>
                Why does Likelihood Weighting stay mathematically unbiased in the limit? Because the sampling
                distribution <MathFormula tex="q(z) = \prod_{X_i \notin E} P(X_i \mid \text{pa}(X_i))" /> leaves out
                only the evidence factors — and multiplying back <MathFormula tex="\prod_{X_i \in E} P(e_i \mid \text{pa}(X_i))" />{' '}
                makes <MathFormula tex="w(z) \cdot q(z) = P(z, e)" /> exactly!
              </p>
              <Callout kind="pitfall" title="Leaf-Evidence Weight Collapse">
                Likelihood Weighting still degrades when many <strong>leaf</strong> nodes are observed under rare
                events: upstream variables are sampled ignoring downstream evidence, so 99.9% of samples receive
                near-zero weight <MathFormula tex="w \approx 10^{-8}" /> and 1 lucky sample dominates the entire average!
              </Callout>
            </>
          ),
        },
        {
          id: 'gibbs-mcmc-slide',
          title: 'Gibbs MCMC: Resampling Each Variable Given Its Markov Blanket',
          subtitle: 'Unlike Likelihood Weighting, Gibbs Sampling propagates downstream leaf evidence backward through Markov blankets.',
          tag: 'MCMC Internals',
          takeaway: 'Gibbs sampling forms an ergodic Markov chain whose stationary distribution is exact P(Z | E=e) by conditioning each variable on its parents, children, and children’s co-parents.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="Gibbs MCMC Sampler Over Markov Blankets"
                filename="gibbs_sampler.py"
                language="python"
                code={GIBBS_CODE}
                steps={[
                  {
                    title: 'Fix evidence & initialize hidden variables',
                    lines: [2, 3, 4],
                    tag: 'Init',
                    explanation:
                      'Observed variables stay clamped forever; unobserved variables start from a random non-zero-probability assignment.',
                  },
                  {
                    title: 'Sweep non-evidence variables using Markov Blanket',
                    lines: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
                    tag: 'Local update',
                    explanation:
                      'Notice we ONLY multiply P(x | parents(x)) and P(child | parents(child)) for immediate children of x — that is the exact Markov Blanket MB(x)!',
                  },
                  {
                    title: 'Discard burn-in before collecting posterior samples',
                    lines: [17, 18],
                    tag: 'Convergence',
                    explanation:
                      'Early steps depend on the arbitrary initial state; discarding burn_in iterations lets the Markov chain mix into the true posterior P(Z | E).',
                  },
                ]}
              />

              <MetricChart
                title="Effective Sample Quality Under Rare Leaf Evidence P(e) = 0.002 (10,000 Draws)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Rejection Sampling', sublabel: '99.8% draws discarded', value: 20, displayValue: '~20 valid samples', tone: 'danger' },
                  { label: 'Likelihood Weighting', sublabel: 'Effective Sample Size (ESS) under 5 leaf sensors', value: 140, displayValue: 'ESS ≈ 140', tone: 'warn' },
                  { label: 'Gibbs MCMC (post burn-in)', sublabel: 'Evidence flows backward via Markov blanket', value: 3800, displayValue: 'ESS ≈ 3,800', tone: 'ok' },
                ]}
                footnote="Illustrative effective sample sizes for a 30-node network with rare downstream observations (excluding near-deterministic CPT trap)."
              />
            </div>
          ),
          terms: ['Gibbs Sampling', 'Markov Blanket', 'Effective Sample Size', 'burn-in'],
          notes: (
            <>
              <p>
                Why does Gibbs Sampling condition on{' '}
                <MathFormula tex="\text{MB}(X) = \text{Parents}(X) \cup \text{Children}(X) \cup \text{Parents}(\text{Children}(X))" />?
                Because every other variable in the graph is d-separated from <MathFormula tex="X" /> given{' '}
                <MathFormula tex="\text{MB}(X)" />!
              </p>
              <Callout kind="production" title="When Gibbs MCMC Fails: Deterministic Constraints">
                If a CPT contains hard zeros (e.g., <MathFormula tex="Z = X \oplus Y" />), changing one variable at a
                time cannot cross disconnected islands of probability space — the Markov chain becomes{' '}
                <strong>non-ergodic</strong> and gets stuck forever. Production probabilistic programming engines
                (Stan, Pyro, NumPyro) use <strong>Block Gibbs</strong>, <strong>HMC/NUTS</strong> for continuous
                latents, or <strong>Collapsed Sampling</strong>.
              </Callout>
            </>
          ),
        },
        {
          id: 'bayes-net-interactive-lab',
          title: 'Interactive Lab: d-Separation, Exact VE, Likelihood Weighting & do(S)',
          subtitle: 'Experiment live with presets, toggle evidence, inspect active trails, and watch Likelihood Weighting converge to Exact VE.',
          tag: 'Interactive Lab',
          visual: <BayesNetDsepInferenceLab />,
          terms: ['d-separation lab', 'exact VE', 'likelihood weighting'],
          notes: (
            <>
              <p>
                Try these three quick experiments in the lab above:
              </p>
              <ol>
                <li>
                  Click <strong>Explaining Away (W=T, S=T)</strong> and then click <strong>Sprinkler (S)</strong> to
                  toggle it between Unknown and True — watch exact <MathFormula tex="P(\text{Rain}=T)" /> drop as
                  Sprinkler explains away the wet grass.
                </li>
                <li>
                  Click <strong>+200 Samples</strong> a few times in the Likelihood Weighting box and compare the
                  weighted estimate against exact Variable Elimination.
                </li>
                <li>
                  Click <strong>Causal Surgery do(S=T)</strong> and see the edge <MathFormula tex="C \to S" /> get cut
                  with scissors — we explore causal interventions formally in Topic 9.3!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'sampling-check-2',
          title: 'Retrieval Check: Choosing Between Rejection, LW & Gibbs',
          subtitle: 'Diagnose sampling failure modes in production probabilistic inference.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="You have a 100-node Bayesian Network where 12 leaf sensor nodes all observe rare anomaly alerts (joint prior probability P(e) ≈ 10⁻⁶). Why does Gibbs Sampling outperform Likelihood Weighting here?"
              scenario="100-node DAG · rare evidence clamped at 12 leaf nodes · smooth (non-zero) CPTs"
              options={[
                { id: 'a', label: 'Gibbs Sampling runs in O(1) time independent of network size' },
                { id: 'b', label: 'Likelihood Weighting discards 99.9999% of samples before computing weights' },
                { id: 'c', label: 'Gibbs Sampling never requires burn-in or Markov blanket products' },
                { id: 'd', label: 'Likelihood Weighting samples ancestors ignoring the leaf alerts, causing extreme weight variance (ESS collapse), whereas Gibbs propagates leaf evidence upward through children’s Markov blankets' },
              ]}
              correctId="d"
              explanation="Likelihood Weighting never discards samples, so (b) is false — instead, it samples all upstream ancestors from the prior ignoring the 12 rare leaf sensors, producing tiny, wildly skewed importance weights (weight collapse). Gibbs Sampling directly incorporates child likelihoods into every ancestor's Markov blanket update."
            />
          ),
          terms: ['weight collapse', 'Markov blanket propagation'],
          notes: (
            <p>
              Always monitor <strong>Effective Sample Size</strong>{' '}
              <MathFormula tex="\text{ESS} = \frac{(\sum w_i)^2}{\sum w_i^2}" /> in importance-weighted samplers: if{' '}
              <MathFormula tex="\text{ESS} \ll N" />, your posterior estimate is being driven by just a handful of
              lucky particles.
            </p>
          ),
        },
      ],
    },
  ],
};
