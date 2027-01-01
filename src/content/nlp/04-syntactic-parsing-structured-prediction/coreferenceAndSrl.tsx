import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';

function CorefAndSrlSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="End-to-end span-ranking Coreference Resolution linking mentions to antecedents and PropBank Semantic Role Labeling predicate-argument frame"
    >
      {/* Top: Coreference */}
      <rect x="16" y="14" width="728" height="92" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="32" y="34" fontSize="11" fontWeight="700" fill="var(--purple)">
        1. End-to-End Span Coreference: s(i, j) = s_m(i) + s_m(j) + s_a(i, j)
      </text>
      <rect x="34" y="54" width="132" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="100" y="74" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        [The trophy]₁
      </text>
      <text x="235" y="74" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        didn&apos;t fit in
      </text>
      <rect x="305" y="54" width="132" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="371" y="74" textAnchor="middle" fontSize="10.5" fill="var(--text)">
        [the suitcase]₂
      </text>
      <text x="482" y="74" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        because
      </text>
      <rect x="526" y="54" width="44" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="548" y="74" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        [it]₃
      </text>
      <text x="652" y="74" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        was too big.
      </text>
      <path d="M 548 54 C 460 28, 188 28, 100 54" fill="none" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4 2" />
      <text x="324" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        highest antecedent score (vs. &ldquo;too small&rdquo; → suitcase!)
      </text>

      {/* Bottom: PropBank SRL */}
      <rect x="16" y="118" width="728" height="90" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="32" y="138" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. PropBank Semantic Role Labeling (SRL): Predicate &ldquo;sold.01&rdquo; → Who did what to whom?
      </text>
      {[
        { x: 34, w: 120, txt: 'The startup', role: 'ARG0 (Seller)', col: 'var(--accent)' },
        { x: 168, w: 96, txt: 'sold', role: 'PRED (sell.01)', col: 'var(--danger)' },
        { x: 278, w: 162, txt: 'its cloud division', role: 'ARG1 (Thing sold)', col: 'var(--ok)' },
        { x: 454, w: 124, txt: 'to Acme Corp', role: 'ARG2 (Buyer)', col: 'var(--purple)' },
        { x: 592, w: 132, txt: 'yesterday', role: 'ARGM-TMP', col: 'var(--text-muted)' },
      ].map((b) => (
        <g key={b.txt}>
          <rect x={b.x} y="148" width={b.w} height="48" rx="6" fill="var(--bg-elevated)" stroke={b.col} />
          <text x={b.x + b.w / 2} y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
            {b.txt}
          </text>
          <text x={b.x + b.w / 2} y="185" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill={b.col}>
            {b.role}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const coreferenceAndSrlTopic: Topic = {
  id: 'coreference-and-semantic-role-labeling',
  number: '4.4',
  title: 'Coreference Resolution & Semantic Role Labeling',
  summary:
    'Link entity mentions into discourse clusters via end-to-end span ranking, evaluate clusters with MUC/B³/CEAF, and extract predicate-argument event frames via PropBank Semantic Role Labeling.',
  status: 'ready',
  sections: [
    {
      id: 'coref-and-srl',
      number: '4.4.1',
      title: 'Coreference Resolution & Semantic Role Labeling (SRL)',
      depth: 'sota',
      summary:
        'Resolving pronouns and nominal aliases across paragraphs, PropBank vs. FrameNet semantic roles, and production extraction guardrails.',
      terms: [
        'coreference resolution',
        'anaphora',
        'mention cluster',
        'span ranking (Lee et al.)',
        'B³ / CEAF / MUC',
        'Semantic Role Labeling (SRL)',
        'PropBank (ARG0 / ARG1)',
      ],
      slides: [
        {
          id: 'coref-srl-primer',
          title: 'Who Did What to Whom—Across Multiple Sentences?',
          subtitle: 'Linking pronouns and aliases into entity clusters (Coref) and mapping verbs to event roles (SRL).',
          tag: 'Discourse & Semantics',
          fragments: 2,
          takeaway: 'Coreference resolves which mentions refer to the same real-world entity; SRL labels the semantic arguments around each predicate verb.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--purple)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Winograd Schemas &amp; Passive Voice Normalization
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <em>&ldquo;The trophy didn&apos;t fit in the suitcase because <strong>it</strong> was too big.&rdquo;</em>{' '}
                  Changing one adjective (<em>big → small</em>) flips <span className="mono">it</span> from the{' '}
                  <em>trophy</em> to the <em>suitcase</em>! Meanwhile, in <em>&ldquo;The window broke&rdquo;</em> vs.{' '}
                  <em>&ldquo;John broke the window&rdquo;</em>, <span className="mono">window</span> changes syntactic
                  role (subject vs. object) yet keeps the exact same semantic role (<strong>ARG1 / Patient</strong>)!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Coreference Resolution Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Mention:</strong> Any text span referring to an entity (name, pronoun, or noun phrase like <em>&ldquo;the chipmaker&rdquo;</em>).</li>
                      <li><strong>Antecedent:</strong> Earlier mention that a subsequent <strong>anaphor</strong> (<span className="mono">it, she, the firm</span>) refers back to.</li>
                      <li><strong>Entity Cluster:</strong> Equivalence set partitioning all mentions referring to the same entity.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Semantic Role Labeling (SRL)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>PropBank Core Roles:</strong> Numbered per verb sense: <span className="mono">ARG0</span> (Proto-Agent / doer), <span className="mono">ARG1</span> (Proto-Patient / affected), <span className="mono">ARG2</span> (recipient/instrument).</li>
                      <li><strong>Modifiers:</strong> Shared across verbs (<span className="mono">ARGM-LOC</span> location, <span className="mono">ARGM-TMP</span> time, <span className="mono">ARGM-NEG</span> negation).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice why SRL is invariant to active/passive voice transformations: in{' '}
              <em>&ldquo;Acme acquired Beta&rdquo;</em> and <em>&ldquo;Beta was acquired by Acme&rdquo;</em>, syntactic
              dependency labels invert (<span className="mono">Beta</span> flips from <span className="mono">obj</span>{' '}
              to <span className="mono">nsubjpass</span>), whereas SRL labels <strong>Acme = ARG0</strong> and{' '}
              <strong>Beta = ARG1</strong> identically in both sentences!
            </p>
          ),
        },
        {
          id: 'coref-srl-diagram',
          title: 'End-to-End Span-Ranking Coref & PropBank SRL Frame',
          subtitle: 'Replacing brittle rule-based mention detectors with joint span scoring.',
          tag: 'Architecture',
          takeaway: 'Lee et al. (2017) scores candidate spans and antecedent pairs jointly over a soft distribution including dummy antecedent ε (for new/singleton entities).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CorefAndSrlSvg />
              <div className="panel-box">
                <MathFormula
                  display
                  tex="P(y_i = j) = \frac{\exp\big(s(i, j)\big)}{\sum_{j' \in \{\epsilon, 1, \dots, i-1\}} \exp\big(s(i, j')\big)}, \qquad s(i, j) = \begin{cases} 0 & j = \epsilon \\ s_m(i) + s_m(j) + s_a(i, j) & j < i \end{cases}"
                />
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  <strong>s_m(i)</strong> = likelihood span <span className="mono">i</span> is a valid entity mention;{' '}
                  <strong>s_a(i, j)</strong> = compatibility score that <span className="mono">i</span> and{' '}
                  <span className="mono">j</span> co-refer; selecting <strong>ε</strong> declares span{' '}
                  <span className="mono">i</span> as the first mention of a new cluster!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              To keep span-ranking fast on long documents, modern coreference models (SpanBERT / LingMess) prune candidate
              spans to the top <span className="mono">0.4 · n</span> highest-scoring mentions via <span className="mono">s_m(i)</span>{' '}
              and run a cheap bilinear coarse-to-fine filter before evaluating expensive span-pair features.
            </p>
          ),
          references: [
            {
              label: 'End-to-end Neural Coreference Resolution',
              authors: 'Kenton Lee, Luheng He, Mike Lewis, Luke Zettlemoyer',
              venue: 'EMNLP',
              year: 2017,
              note: 'Eliminated separate mention-detection pipelines via joint span + antecedent ranking.',
            },
          ],
        },
        {
          id: 'coref-worked-metrics',
          title: 'Worked Example: Why Evaluating Coreference Clusters Needs CoNLL-F1',
          subtitle: 'Comparing MUC (link-based), B³ (mention-based), and CEAF (entity-aligned) metrics.',
          tag: 'Evaluation',
          takeaway: 'No single coreference metric is bias-free—MUC ignores singletons and rewards giant merged clusters, so CoNLL averages MUC, B³, and CEAF-φ4.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Gold Clusters: &#123;A₁, A₂, A₃&#125;, &#123;B₁, B₂&#125; vs. Lazy System Merging Everything &#123;A₁, A₂, A₃, B₁, B₂&#125;</div>
              <table className="data-table" style={{ fontSize: '0.78rem', width: '100%', marginTop: '0.45rem' }}>
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>What It Measures</th>
                    <th>Score on Lazy Single-Cluster Bug</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>MUC</strong> (Link-based)</td>
                    <td>Minimum spanning links inside clusters</td>
                    <td style={{ color: 'var(--danger)' }}>Recall = 100%, Prec = 75% → F1 = 85.7% (way too lenient!)</td>
                  </tr>
                  <tr>
                    <td><strong>B³</strong> (Mention-based)</td>
                    <td>Per-mention precision/recall averaged over mentions</td>
                    <td>Penalizes giant cluster: A precision 3/5=60%, B precision 2/5=40% → F1 ≈ 68%</td>
                  </tr>
                  <tr>
                    <td><strong>CEAF-φ₄</strong> (Entity-based)</td>
                    <td>Optimal 1-to-1 bipartite matching between gold &amp; pred clusters</td>
                    <td style={{ color: 'var(--ok)' }}>Can only match 1 gold cluster! Unmatched B cluster gets 0 → F1 ≈ 60%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              That is why standard benchmarks report <strong>CoNLL F1 = (MUC + B³ + CEAF-φ₄) / 3</strong>: MUC rewards
              linking mentions cleanly, B³ weights entity cluster purity proportionally to mention counts, and CEAF forces
              a strict 1-to-1 alignment between predicted and gold entities.
            </p>
          ),
        },
        {
          id: 'coref-srl-check',
          title: 'Retrieval Check & Neuro-Symbolic Extraction Triage',
          subtitle: 'Verify PropBank SRL roles and when dedicated structured predictors beat LLM prompting.',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CheckQuestion
                prompt="In the passive sentence 'The merger was blocked by regulators yesterday', what are the PropBank Semantic Role Labeling assignments for predicate 'block.01'?"
                scenario="PropBank numbers ARG0 = blocker (Proto-Agent), ARG1 = thing blocked (Proto-Patient), ARGM-TMP = temporal."
                options={[
                  {
                    id: 'a',
                    label: 'The merger = ARG0, regulators = ARG1, yesterday = ARGM-LOC.',
                    detail: 'Confuses syntactic subject with semantic Agent (ARG0).',
                  },
                  {
                    id: 'b',
                    label: 'regulators = ARG0 (Agent), The merger = ARG1 (Patient), yesterday = ARGM-TMP.',
                    detail: 'Exact: semantic roles stay invariant across active/passive voice shifts!',
                  },
                  {
                    id: 'c',
                    label: 'The merger = ARG1, regulators = ARG2, yesterday = ARG0.',
                    detail: 'Incorrect role mapping.',
                  },
                  {
                    id: 'd',
                    label: 'SRL cannot label passive sentences without first rewriting to active voice.',
                    detail: 'SRL predicts semantic roles directly on passive syntax.',
                  },
                ]}
                correctId="b"
                explanation="Because PropBank Semantic Roles reflect real-world event semantics rather than surface word order, 'regulators' (who performed the blocking) stays ARG0 and 'The merger' (what was blocked) stays ARG1 in both active and passive voice."
              />
              <Callout kind="production" title="Staff Triage: Dedicated Coref/SRL vs. Zero-Shot LLM Extraction">
                <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                  Prompting an LLM to resolve pronouns across a 150-page M&amp;A contract is slow, expensive, and prone
                  to hallucinated character offsets. Running a dedicated SpanBERT/DeBERTa coreference resolver + BIO-CRF
                  entity linker produces deterministic character spans in milliseconds, providing grounded{' '}
                  <em>Who-did-what-to-whom</em> triples for downstream knowledge graphs and agentic RAG!
                </p>
              </Callout>
            </div>
          ),
          notes: (
            <p>
              You have completed Chapters 1–4 of Natural Language Processing—spanning linguistic structure, N-grams and
              Kneser–Ney smoothing, subword tokenization and BLT, distributional embeddings and Matryoshka vectors, and
              syntactic/structured prediction with CKY, Biaffine parsing, Viterbi/CRF, and Coreference/SRL!
            </p>
          ),
        },
      ],
    },
  ],
};
