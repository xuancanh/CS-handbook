import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula } from '@/primitives';

function PipelineVsJointIeSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between cascaded pipeline information extraction and joint entity-relation extraction"
    >
      <defs>
        <marker id="ieArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ieArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top box: Pipeline IE */}
      <rect x="16" y="14" width="788" height="96" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="34" y="36" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Cascaded Pipeline IE (NER → Relation Classifier) — Suffers Error Propagation
      </text>

      <rect x="34" y="50" width="178" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="123" y="68" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Raw Text
      </text>
      <text x="123" y="83" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        &quot;Ada founded Loom in Zurich&quot;
      </text>

      <line x1="212" y1="71" x2="248" y2="71" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ieArr)" />

      <rect x="250" y="50" width="220" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="360" y="68" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        1. Span / NER Tagger (92% F1)
      </text>
      <text x="360" y="83" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        [Ada:PER] ... [Loom:MISSED!]
      </text>

      <line x1="470" y1="71" x2="506" y2="71" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ieArr)" />

      <rect x="508" y="50" width="276" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="646" y="68" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        2. Pairwise Relation Classifier
      </text>
      <text x="646" y="83" textAnchor="middle" fontSize="8.2" fill="var(--text)">
        Cannot recover missing (Ada, founder_of, Loom)!
      </text>

      {/* Bottom box: Joint / Span-Graph IE */}
      <rect x="16" y="124" width="788" height="94" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="34" y="146" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Joint Span-Graph / Structured Generative IE — Shared Encoder &amp; Mutual Constraints
      </text>

      <rect x="34" y="160" width="228" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="148" y="178" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Shared Contextual Span Table
      </text>
      <text x="148" y="193" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Enumerates spans sᵢ up to width L
      </text>

      <line x1="262" y1="181" x2="306" y2="181" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#ieArrOk)" />

      <rect x="308" y="160" width="220" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="418" y="178" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Joint Biaffine / Table Scoring
      </text>
      <text x="418" y="193" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Entity type + Relation label together
      </text>

      <line x1="528" y1="181" x2="572" y2="181" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#ieArrOk)" />

      <rect x="574" y="160" width="210" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="679" y="178" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Consistent Triple Graph
      </text>
      <text x="679" y="193" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        (Ada, founded, Loom)
      </text>
    </svg>
  );
}

function EventFrameSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Event extraction trigger and typed argument role graph for an Acquisition event"
    >
      <defs>
        <marker id="evArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="16" y="14" width="788" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="34" y="36" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Event Extraction Frame: Sentence → Trigger Word → Typed Argument Roles
      </text>
      <text x="34" y="54" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;Yesterday, [Acme Corp] acquired [PeakAI] for [$420M] in [Boston].&quot;
      </text>

      {/* Trigger */}
      <rect x="300" y="72" width="220" height="44" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="410" y="91" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Trigger: &quot;acquired&quot;
      </text>
      <text x="410" y="106" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        EventType = Business.Merge-Org
      </text>

      {/* Edges to Arguments */}
      <line x1="340" y1="116" x2="120" y2="146" stroke="var(--purple)" strokeWidth="1.5" markerEnd="url(#evArr)" />
      <line x1="385" y1="116" x2="310" y2="146" stroke="var(--purple)" strokeWidth="1.5" markerEnd="url(#evArr)" />
      <line x1="435" y1="116" x2="510" y2="146" stroke="var(--purple)" strokeWidth="1.5" markerEnd="url(#evArr)" />
      <line x1="480" y1="116" x2="695" y2="146" stroke="var(--purple)" strokeWidth="1.5" markerEnd="url(#evArr)" />

      {[
        { x: 34, w: 170, role: 'Arg0: Buyer', val: 'Acme Corp', tone: 'accent' },
        { x: 224, w: 170, role: 'Arg1: Target', val: 'PeakAI', tone: 'ok' },
        { x: 414, w: 180, role: 'Arg-Price', val: '$420M', tone: 'warn' },
        { x: 614, w: 170, role: 'Arg-Place / Time', val: 'Boston / Yesterday', tone: 'teal' },
      ].map((b) => (
        <g key={b.role}>
          <rect x={b.x} y="148" width={b.w} height="42" rx="6" fill={`var(--${b.tone}-soft)`} stroke={`var(--${b.tone})`} strokeWidth="1.4" />
          <text x={b.x + b.w / 2} y="166" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={`var(--${b.tone})`}>
            {b.role}
          </text>
          <text x={b.x + b.w / 2} y="182" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.val}
          </text>
        </g>
      ))}
    </svg>
  );
}

const JOINT_IE_CODE = `# Joint Span-Pair Relation Extraction (PureBERT / DyGIE++ / GLiNER-style)
def extract_triples(tokens, encoder, span_clf, rel_clf, max_width=6):
    H = encoder(tokens)  # [T, d] contextual embeddings
    spans = []
    for i in range(len(tokens)):
        for j in range(i, min(len(tokens), i + max_width)):
            rep = concat(H[i], H[j], width_emb[j - i])
            ent_type = argmax(span_clf(rep))
            if ent_type != "NONE":
                spans.append((i, j, ent_type, rep))

    triples = []
    for (i1, j1, t1, r1) in spans:
        for (i2, j2, t2, r2) in spans:
            if (i1, j1) == (i2, j2):
                continue
            rel = argmax(rel_clf(r1, r2))  # Biaffine score: r1^T W_r r2
            if rel != "NO_REL":
                triples.append((" ".join(tokens[i1:j1+1]), rel, " ".join(tokens[i2:j2+1])))
    return triples`;

export const ieRelationEventExtractionTopic: Topic = {
  id: 'ie-relation-event-extraction',
  number: '8.1',
  title: 'Information, Relation & Event Extraction',
  summary:
    'Turn unstructured prose into typed entity-relation triples and multi-argument event frames without pipeline error cascades.',
  status: 'ready',
  sections: [
    {
      id: 'ie-triples-pipeline-vs-joint',
      number: '8.1.1',
      title: 'Entities, Relation Triples & Joint vs. Pipeline Extraction',
      depth: 'concept',
      summary:
        'Contrast cascading NER-then-Relation pipelines with joint span-pair models that extract (head, relation, tail) triples cleanly.',
      prerequisites: ['Chapter 4 (NER / BIO Tagging & Coreference)'],
      terms: [
        'information extraction',
        'relation triple',
        'error propagation',
        'joint extraction',
        'biaffine scoring',
        'nested entities',
      ],
      slides: [
        {
          id: 'ie-vocab-primer',
          title: 'Turning Free Text Into Structured Knowledge Triples',
          subtitle: 'Why search and analytics need explicit (head, relation, tail) facts instead of raw sentences.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Information Extraction (IE) maps messy surface syntax into canonical typed graphs — separating what is said from how it is phrased.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.55rem 0.8rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> A financial analyst asks:
                <em> &quot;Which startups founded by former DeepMind researchers raised over $50M in 2025?&quot;</em>{' '}
                Keyword search fails because those facts are scattered across news articles in dozens of paraphrases.{' '}
                <strong>Information Extraction (IE)</strong> distills raw prose into typed database triples.
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Core IE Building Blocks
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Entity Mention:</strong> A contiguous token span referring to a real-world object, e.g.,{' '}
                        <code>[Bank of America]</code> (<code>ORG</code>).
                      </li>
                      <li>
                        <strong>Relation Triple <MathFormula tex="(h, r, t)" />:</strong> Directed semantic link between
                        a head entity <MathFormula tex="h" />, a typed relation <MathFormula tex="r" />, and a tail
                        entity <MathFormula tex="t" />, e.g., <code>(Ada, founder_of, Loom)</code>.
                      </li>
                      <li>
                        <strong>Nested Entities:</strong> Overlapping mentions like <code>[MIT [Media Lab]]</code>{' '}
                        that flat BIO sequence tags cannot represent simultaneously!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Two Extraction Architectures
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Cascaded Pipeline:</strong> Run NER first, then classify pairs of detected entities.
                        Simple, but any missed entity makes relation recall impossible.
                      </li>
                      <li>
                        <strong>Joint Span-Graph Model:</strong> Enumerate candidate spans up to length{' '}
                        <MathFormula tex="L" /> and jointly score entity labels and pairwise relations using shared
                        encoder states.
                      </li>
                      <li>
                        <strong>Document-Level IE:</strong> Resolves relations across sentence boundaries (e.g.,{' '}
                        <em>DocRED</em>) using coreference chains.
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
                Think of Information Extraction as building the bridge from unstructured prose to a relational database
                or knowledge graph. Recall from Chapter 4 that Named Entity Recognition (NER) assigns BIO tags
                (<code>B-ORG</code>, <code>I-ORG</code>, <code>O</code>) to tokens.
              </p>
              <p>
                Relation Extraction (RE) goes one step further: given entities in text, it predicts directed triples{' '}
                <MathFormula tex="(h, r, t)" /> from a fixed ontology <MathFormula tex="\mathcal{R}" /> (such as{' '}
                <code>founded_by</code>, <code>headquartered_in</code>, or <code>acquired</code>). Notice also why
                flat BIO tagging struggles with nested entities like <em>&quot;University of California, Berkeley&quot;</em>{' '}
                containing <em>&quot;California&quot;</em> and <em>&quot;Berkeley&quot;</em> — span-enumeration models
                solve both nested NER and relation extraction in one unified table.
              </p>
            </>
          ),
        },
        {
          id: 'ie-pipeline-vs-joint-diagram',
          title: 'Pipeline Error Cascades vs. Joint Span-Graph Extraction',
          subtitle: 'Why splitting NER and relation classification into separate stages creates a recall ceiling.',
          tag: 'Architecture Diagram',
          takeaway:
            'In a pipeline, relation F1 is upper-bounded by entity F1 squared; joint span representations share relational evidence to recover ambiguous entities.',
          visual: <PipelineVsJointIeSvg />,
          notes: (
            <>
              <p>
                Walk through the top row (<strong>A. Cascaded Pipeline</strong>): first, the NER tagger scans{' '}
                <em>&quot;Ada founded Loom in Zurich&quot;</em>. If an unfamiliar startup name like <code>Loom</code>{' '}
                is missed or mistagged as <code>O</code>, the downstream relation classifier never even receives the pair{' '}
                <code>(Ada, Loom)</code> as a candidate! Even when both entities are found, if NER accuracy is 90%,
                the probability that <em>both</em> endpoints of a pair are right is roughly{' '}
                <MathFormula tex="0.90^2 = 81\%" /> before relation classification even runs.
              </p>
              <p>
                Now look at the bottom row (<strong>B. Joint Span-Graph</strong>): a shared Transformer encoder computes
                contextual token vectors once. Every contiguous span up to width <MathFormula tex="L" /> gets a span
                vector <MathFormula tex="\mathbf{r}(i,j) = [\mathbf{h}_i; \mathbf{h}_j; \mathbf{e}_{j-i}]" />, allowing
                the verb <em>&quot;founded&quot;</em> to simultaneously boost the probability that <code>Loom</code> is
                an <code>ORG</code> and that <code>(Ada, founded, Loom)</code> holds!
              </p>
            </>
          ),
        },
        {
          id: 'ie-worked-span-example',
          title: 'Worked Example: Span Enumeration & Biaffine Relation Scoring',
          subtitle: 'Calculating exact candidate counts and triple scores on a 5-token sentence by hand.',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Bounding span width to L reduces O(T²) span pairs to O(T·L), while biaffine scoring tests all entity pairs in one matrix multiply.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Sentence (T = 5 tokens, Max Span Width L = 2)
                </div>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', fontSize: '0.84rem' }}>
                  {['0: Ada', '1: founded', '2: Open', '3: Grid', '4: Inc.'].map((tok) => (
                    <span
                      key={tok}
                      className="mono"
                      style={{
                        padding: '0.28rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {tok}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 1: Count &amp; Filter Candidate Spans</div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="T = 5" /> and max width <MathFormula tex="L = 2" />:
                    </p>
                    <MathFormula
                      display
                      tex="N_{\text{spans}} = 5 + 4 = 9 \text{ (vs. } \tfrac{5 \times 6}{2} = 15 \text{ unbounded)}"
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      Span classifier keeps 2 high-scoring entities:
                      <br />• <span className="mono">[0..0] &quot;Ada&quot; → PER</span> (score 4.2)
                      <br />• <span className="mono">[2..3] &quot;Open Grid&quot; → ORG</span> (score 3.9)
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 2: Biaffine Triple Scoring</div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For ordered pairs of the <MathFormula tex="K = 2" /> kept spans, compute{' '}
                      <MathFormula tex="s_r(u, v) = \mathbf{u}^\top W_r \mathbf{v} + \mathbf{b}_r" />:
                    </p>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      • <span className="mono">(Ada, founded, Open Grid)</span>: logit = <strong>+5.1</strong> →{' '}
                      <strong style={{ color: 'var(--ok)' }}>Emit!</strong>
                      <br />• <span className="mono">(Open Grid, founded, Ada)</span>: logit = <strong>-3.4</strong> →
                      Drop (<code>NO_REL</code>)
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how fast span pruning is: a 512-token document has <MathFormula tex="512 \times 513 / 2 = 131{,}328" />{' '}
                arbitrary spans, which would explode pairwise relation memory (<MathFormula tex="131\text{k}^2" />!).
                By capping span width at <MathFormula tex="L = 8" /> (covering &gt;99% of named entities) and keeping
                only top-<MathFormula tex="k" /> scored spans before pairwise relation scoring, memory stays tiny and
                differentiable.
              </p>
            </>
          ),
        },
        {
          id: 'ie-code-and-check',
          title: 'Joint Span-Graph Code & Exposure Bias Check',
          subtitle: 'Inspect the exact span-pair extraction loop and verify how pipeline vs. joint models behave.',
          tag: 'Code & Retrieval Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Joint Span-Pair Relation Extractor"
                filename="joint_ie.py"
                language="python"
                code={JOINT_IE_CODE}
                steps={[
                  {
                    title: 'Enumerate Bounded-Width Spans',
                    lines: [2, 3, 4, 5, 6],
                    tag: 'O(T·L) Spans',
                    explanation:
                      'Each span [i..j] concatenates its start vector H[i], end vector H[j], and a learned width embedding to distinguish single tokens from multi-word organizations.',
                  },
                  {
                    title: 'Filter Non-Entity Spans Early',
                    lines: [7, 8, 9],
                    tag: 'Pruning',
                    explanation:
                      'Only spans classified as non-NONE (or top-k by entity score) enter the quadratic pairwise loop, avoiding O(T²·L²) blowup.',
                  },
                  {
                    title: 'Asymmetric Biaffine Relation Scoring',
                    lines: [11, 12, 13, 14, 15, 16, 17],
                    tag: 'Directed Triple',
                    explanation:
                      'Testing both (s1, s2) and (s2, s1) preserves relation directionality: (Ada, founded, Open Grid) vs. (Open Grid, founded_by, Ada).',
                  },
                ]}
              />
              <CheckQuestion
                scenario="A clinical NLP pipeline runs NER first (Entity F1 = 0.85) and then classifies relations between extracted drug and disease spans (Relation accuracy on gold entities = 0.92). Meanwhile, nested mentions like '[metastatic [breast cancer]]' appear frequently in notes."
                prompt="Why does the cascaded pipeline underperform on end-to-end (drug, treats, disease) extraction?"
                options={[
                  {
                    id: 'a',
                    label: 'Biaffine scoring cannot represent directed relations unless spans are sorted alphabetically',
                    detail: 'Directionality is lost in joint models',
                  },
                  {
                    id: 'b',
                    label: 'Missed or flattened nested NER spans are permanently dropped before relation classification, and NER errors compound quadratically across entity pairs',
                    detail: 'Error propagation + flat BIO tag inability to represent nested spans',
                  },
                  {
                    id: 'c',
                    label: 'Relation extraction always requires a decoder-only LLM because encoders cannot compare two spans',
                    detail: 'Encoders lack pairwise attention',
                  },
                  {
                    id: 'd',
                    label: 'Span enumeration increases memory only if entity types are known in advance',
                    detail: 'Span width L has no impact on complexity',
                  },
                ]}
                correctId="b"
                explanation="In a pipeline, if either the drug or nested disease span is missed or mis-segmented by flat BIO NER, the relation classifier never sees the true pair — creating an upper bound near (NER recall)² and failing on nested entities."
              />
            </div>
          ),
          notes: (
            <p>
              In modern 2024–2026 zero-shot IE systems such as <strong>GLiNER</strong> and <strong>GLiREL</strong>,
              bi-encoder span matching compares arbitrary schema type descriptions (e.g., <code>&quot;dosage&quot;</code>,{' '}
              <code>&quot;side_effect&quot;</code>) directly against span embeddings in a single forward pass — giving
              the speed of joint span models without LLM autoregressive latency.
            </p>
          ),
        },
      ],
    },
    {
      id: 'event-extraction-schema-ie',
      number: '8.1.2',
      title: 'Event Extraction, Argument Roles & Schema-Constrained Generative IE',
      depth: 'mechanism',
      summary:
        'Move from binary triples to n-ary event frames (trigger + multiple typed roles) and constrained JSON/schema extraction.',
      prerequisites: ['Section 8.1.1 (Entity & Relation Triples)'],
      terms: [
        'event trigger',
        'argument role',
        'n-ary frame',
        'ACE / RAMS schema',
        'schema-constrained IE',
      ],
      slides: [
        {
          id: 'event-extraction-vocab',
          title: 'Why Binary Triples Cannot Capture Multi-Participant Events',
          subtitle: 'Modeling who did what to whom, where, when, and for how much in one event frame.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Binary triples shred n-ary events into disconnected pairs; Event Extraction anchors an entire frame on a trigger word with typed argument roles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--purple)',
                  padding: '0.55rem 0.8rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--purple)' }}>Motivating Problem:</strong> If a news feed reports two
                acquisitions in the same paragraph, binary triples like <code>(Acme, price, $420M)</code> and{' '}
                <code>(Beta, price, $90M)</code> mix up which price belonged to which merger unless grouped under
                distinct <strong>event frames</strong>.
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Event Extraction Vocabulary</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Event Trigger:</strong> The word or phrase (usually a verb or nominalization like{' '}
                        <em>&quot;acquired&quot;</em> or <em>&quot;acquisition&quot;</em>) that evokes an event type.
                      </li>
                      <li>
                        <strong>Argument Role:</strong> A semantic slot tied to that specific trigger (e.g.,{' '}
                        <code>Buyer</code>, <code>Target</code>, <code>Price</code>, <code>Place</code>).
                      </li>
                      <li>
                        <strong>Cross-Sentence Arguments:</strong> In document-level benchmarks (<em>RAMS / WikiEvents</em>),
                        the price or location often appears two sentences later!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Generative Schema-Constrained IE</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Seq2Seq / LLM Event Templates:</strong> Prompt or fine-tune a model to emit a typed
                        JSON object or PDDL-like template matching a Pydantic/JSON Schema.
                      </li>
                      <li>
                        <strong>CFG / FSM Constrained Decoding:</strong> Mask invalid output tokens at decode time so
                        the output is 100% schema-valid (no missing keys or hallucinated role names!).
                      </li>
                      <li>
                        <strong>Caveat:</strong> Grammar constraints guarantee <em>syntax</em>, not{' '}
                        <em>factuality</em> — models can still fill valid JSON keys with wrong spans!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Event Extraction generalizes relation extraction from 2-place predicates <MathFormula tex="r(h, t)" /> to{' '}
              <em>n</em>-ary frames <MathFormula tex="E(\text{trigger}, \text{role}_1{=}a_1, \dots, \text{role}_k{=}a_k)" />.
              Separating trigger identification (<em>what happened?</em>) from argument role linking (<em>who played each role?</em>)
              also lets systems handle multiple occurrences of the same event type in one document without cross-talk.
            </p>
          ),
        },
        {
          id: 'event-frame-diagram',
          title: 'Trigger-Anchored Event Frame Graph',
          subtitle: 'Linking a single trigger span to heterogeneous entity, monetary, and temporal roles.',
          tag: 'Frame Diagram',
          visual: <EventFrameSvg />,
          notes: (
            <p>
              Notice how the trigger <em>&quot;acquired&quot;</em> acts as the hub node of a star graph. Each outgoing
              edge is typed by the target ontology (e.g. ACE 2005 <code>Business.Merge-Org</code>). Because{' '}
              <code>Arg-Price</code> (<code>$420M</code>) and <code>Arg-Time</code> (<code>Yesterday</code>) are value
              types rather than core organizations, an event extractor must link spans across diverse entity/value
              categories—often using question-answering prompts per role (e.g.,{' '}
              <em>&quot;Who was the buyer in the acquired event?&quot;</em>).
            </p>
          ),
        },
        {
          id: 'event-production-callouts',
          title: 'Production Schema-Constrained IE & Retrieval Check',
          subtitle: 'Avoiding silent hallucinations when generating structured JSON from long documents.',
          tag: 'Production & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Callout kind="production" title="Enforce Grounded Offset Citations">
                  In production IE pipelines, never accept bare strings in extracted JSON without character offsets or
                  exact-substring verification. Requiring the extractor to copy verbatim spans (or verify{' '}
                  <code>span in source_text</code>) immediately eliminates silent paraphrasing and entity invention.
                </Callout>
                <Callout kind="pitfall" title="Schema-Validity != Faithfulness">
                  Constrained JSON decoding (FSM / JSON Schema) guarantees zero <code>JSONDecodeError</code>s, but if a
                  role is absent in the text (e.g., no acquisition price disclosed), a non-nullable schema field forces
                  the LLM to hallucinate a plausible number. Always make optional slots <code>null</code>-able!
                </Callout>
              </div>
              <CheckQuestion
                scenario='An extraction schema defines {"buyer": string, "target": string, "deal_value": string} with all fields marked required and non-nullable. The input article says: "Acme acquired PeakAI on Tuesday; financial terms were not disclosed."'
                prompt="What is the primary failure mode when using FSM/JSON-Schema constrained decoding on this input?"
                options={[
                  {
                    id: 'a',
                    label: 'The model emits an empty string only if the tokenizer lacks a whitespace token',
                    detail: 'Tokenizer vocabulary causes crash',
                  },
                  {
                    id: 'b',
                    label: 'FSM constraints automatically detect missing information and convert string fields to null',
                    detail: 'Grammar decoders infer semantic abstention',
                  },
                  {
                    id: 'c',
                    label: 'The non-nullable schema forces the model to emit a string for deal_value, inducing fabricated or misleading filler instead of abstaining',
                    detail: 'Structural constraints override epistemic abstention unless null/unknown is permitted',
                  },
                  {
                    id: 'd',
                    label: 'Constrained decoding switches the model from abstractive to extractive span pointers',
                    detail: 'FSM enforces substring offsets',
                  },
                ]}
                correctId="c"
                explanation="Constrained decoding strictly enforces the grammar: if null or an explicit 'not_disclosed' enum is forbidden by the schema, the decoder has zero probability mass on abstaining and must output some string."
              />
            </div>
          ),
          notes: (
            <p>
              Recall from Chapter 7 (Constrained Decoding) that FSM/CFG masking zeroes out illegal syntax tokens at each
              step. Always design IE schemas with explicit <code>nullable: true</code> or <code>&quot;UNKNOWN&quot;</code>{' '}
              escape hatches and pair JSON extraction with span-verification checks!
            </p>
          ),
        },
      ],
    },
  ],
};
