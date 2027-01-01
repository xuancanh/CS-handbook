import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function ExtractiveVsAbstractiveQaSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Extractive span-pointer QA with start/end/CLS logits versus abstractive seq2seq QA"
    >
      <defs>
        <marker id="qaArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Extractive Span QA */}
      <rect x="14" y="14" width="386" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="32" y="36" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Extractive Span-Prediction QA (Encoder)
      </text>
      <text x="32" y="53" fontSize="8.8" fill="var(--text-muted)">
        Output is strictly a contiguous substring [i..j] or [CLS] null
      </text>

      <rect x="32" y="68" width="350" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="88" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [CLS] Q [SEP] ... cut water by [38 %] in Oregon ...
      </text>

      <line x1="120" y1="100" x2="120" y2="126" stroke="var(--warn)" strokeWidth="1.5" markerEnd="url(#qaArr)" />
      <line x1="255" y1="100" x2="255" y2="126" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#qaArr)" />

      <rect x="32" y="128" width="150" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="107" y="146" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        Null Score S_null
      </text>
      <text x="107" y="162" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        s[CLS] + e[CLS]
      </text>

      <rect x="202" y="128" width="180" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="292" y="146" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Best Span S_best
      </text>
      <text x="292" y="162" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        max_(i&lt;=j) (sᵢ + eⱼ) → &quot;38%&quot;
      </text>

      <text x="207" y="196" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Zero fabrication risk, but cannot synthesize across two sentences!
      </text>

      {/* Right: Abstractive QA */}
      <rect x="420" y="14" width="386" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="438" y="36" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        B. Abstractive / Multi-Hop QA (Gen LM)
      </text>
      <text x="438" y="53" fontSize="8.8" fill="var(--text-muted)">
        Generates free-form tokens over vocabulary V (arbitrary synthesis)
      </text>

      <rect x="438" y="68" width="350" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="613" y="85" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Ctx: &quot;Cut 38% water (S1)... saved 11 MW (S3)&quot;
      </text>
      <text x="613" y="100" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Q: &quot;Did NovaGrid save both water and power?&quot;
      </text>

      <line x1="613" y1="110" x2="613" y2="132" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#qaArr)" />

      <rect x="438" y="134" width="350" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="613" y="152" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Autoregressive Synthesis P(y_t | y_&lt;t, Q, Ctx)
      </text>
      <text x="613" y="167" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;Yes — 38% less water and 11 MW less power.&quot;
      </text>

      <text x="613" y="196" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Handles yes/no, counting &amp; synthesis — requires faithfulness checks!
      </text>
    </svg>
  );
}

function KgSchemaLinkingSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Knowledge graph grounding and semantic parsing schema linking pipeline from question to SPARQL or SQL"
    >
      <defs>
        <marker id="kgArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="792" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.3" fontWeight="700" fill="var(--text)">
        KG Grounding &amp; Schema Linking: Mapping Ambiguous Natural Language to Executable Queries
      </text>

      <rect x="30" y="56" width="190" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="125" y="76" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        1. User Utterance
      </text>
      <text x="125" y="93" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        &quot;Revenue of Apple in 2024?&quot;
      </text>
      <text x="125" y="107" textAnchor="middle" fontSize="7.9" fill="var(--warn)">
        Ambiguous: Fruit vs. Apple Inc.!
      </text>

      <line x1="220" y1="87" x2="256" y2="87" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#kgArr)" />

      <rect x="258" y="56" width="246" height="62" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="381" y="76" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">
        2. Entity &amp; Schema Linking
      </text>
      <text x="381" y="93" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;Apple&quot; → wd:Q312 (Apple Inc.)
      </text>
      <text x="381" y="107" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;Revenue&quot; → tbl.annual_rev_usd
      </text>

      <line x1="504" y1="87" x2="540" y2="87" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#kgArr)" />

      <rect x="542" y="56" width="246" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="665" y="76" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        3. Grounded Logical Form
      </text>
      <text x="665" y="93" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        SELECT annual_rev_usd FROM corp
      </text>
      <text x="665" y="107" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        WHERE qid=&apos;Q312&apos; AND yr=2024
      </text>

      <rect x="30" y="136" width="758" height="54" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="48" y="156" fontSize="9" fontWeight="700" fill="var(--warn)">
        Two Classic Grounding Failures:
      </text>
      <text x="48" y="174" fontSize="8.4" fill="var(--text-secondary)">
        (1) Lexical Mismatch (&quot;sales&quot; vs. column `gross_bookings`)  ·  (2) Unverified Join Paths (hallucinating non-existent KG edges or SQL foreign keys)
      </text>
    </svg>
  );
}

export const qaKnowledgeGraphGroundingTopic: Topic = {
  id: 'qa-knowledge-graph-grounding',
  number: '8.2',
  title: 'Extractive vs. Abstractive QA & KG Schema Linking',
  summary:
    'Decode exact spans with null-span abstention, contrast abstractive synthesis, and ground natural language questions onto Knowledge Graphs and SQL schemas.',
  status: 'ready',
  sections: [
    {
      id: 'extractive-vs-abstractive-qa',
      number: '8.2.1',
      title: 'Extractive Span-Prediction vs. Abstractive Question Answering',
      depth: 'mechanism',
      summary:
        'Score contiguous token spans via start/end pointers, calibrate [CLS] unanswerable thresholds, and know when abstractive QA is required.',
      prerequisites: ['Section 8.1 (Spans & Entities)'],
      terms: [
        'extractive QA',
        'abstractive QA',
        'pointer network',
        'null-span threshold',
        'SQuAD 2.0',
        'multi-hop QA',
      ],
      slides: [
        {
          id: 'qa-vocab-primer',
          title: 'Two Paradigms for Question Answering Over Context',
          subtitle: 'Pointing to an exact substring vs. synthesizing a free-form answer.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Extractive QA guarantees provenance by copying a verbatim span [i..j], while Abstractive QA trades guaranteed provenance for synthesis, counting, and yes/no reasoning.',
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
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> When an engineer queries a compliance
                manual for <em>&quot;What is the max retention window?&quot;</em>, pointing directly to{' '}
                <code>&quot;90 days&quot;</code> in Section 4 gives instant auditability. But if they ask{' '}
                <em>&quot;Compare Region A and Region B limits&quot;</em>, no single span holds the answer!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Extractive Span-Prediction Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Start / End Logit Heads:</strong> Two linear projections{' '}
                        <MathFormula tex="\mathbf{w}_s, \mathbf{w}_e" /> over encoder states producing{' '}
                        <MathFormula tex="s_i = \mathbf{w}_s^\top \mathbf{h}_i" /> and{' '}
                        <MathFormula tex="e_j = \mathbf{w}_e^\top \mathbf{h}_j" />.
                      </li>
                      <li>
                        <strong>Valid Span Constraint:</strong> Only pairs <MathFormula tex="i \le j" /> with bounded
                        length <MathFormula tex="j - i < L_{\max}" /> inside the context segment.
                      </li>
                      <li>
                        <strong>Null-Span ([CLS]) Score:</strong> In SQuAD 2.0, unanswerable questions must route
                        probability to index 0 (<code>[CLS]</code>) instead of forcing a wrong span.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Abstractive &amp; Multi-Hop QA
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Free-Form Generation:</strong> Seq2Seq (T5) or decoder-only LLMs generate answers token
                        by token conditioned on retrieved passages.
                      </li>
                      <li>
                        <strong>Multi-Hop Synthesis:</strong> Combines facts across paragraphs (e.g., <em>HotpotQA</em>:
                        boolean yes/no, arithmetic differences, and aggregation).
                      </li>
                      <li>
                        <strong>Provenance Trade-Off:</strong> Abstractive models can hallucinate plausible answers
                        even when evidence is missing — requiring NLI verification!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Extractive span models are ultra-fast and naturally grounded: every answer maps to exact character offsets{' '}
              <code>[start_char, end_char]</code>. However, they structurally fail whenever the answer is{' '}
              <code>Yes/No</code>, a count, or a synthesis of two non-adjacent sentences. Modern systems often pair an
              abstractive generator with <strong>inline span citations</strong> so users get both synthesis and
              clickable provenance.
            </p>
          ),
        },
        {
          id: 'qa-architecture-svg',
          title: 'Architecture Contrast: Pointer Span Heads vs. Autoregressive QA',
          subtitle: 'Tracing how scores map to token offsets on the left vs. vocabulary logits on the right.',
          tag: 'Architecture Diagram',
          visual: <ExtractiveVsAbstractiveQaSvg />,
          notes: (
            <>
              <p>
                On the left (<strong>A</strong>), the encoder concatenates <code>[CLS] Question [SEP] Context [SEP]</code>.
                Instead of generating words, it scores each token position <MathFormula tex="i" /> as a start boundary
                and <MathFormula tex="j" /> as an end boundary. Crucially, index 0 (<code>[CLS]</code>) acts as the
                &quot;no answer&quot; sentinel: if <MathFormula tex="s_0 + e_0" /> beats every valid context span{' '}
                <MathFormula tex="s_i + e_j" /> by threshold <MathFormula tex="\tau" />, the system abstains.
              </p>
              <p>
                On the right (<strong>B</strong>), an autoregressive model attends over both sentences simultaneously to
                produce <em>&quot;Yes — 38% less water and 11 MW less power&quot;</em>, a string that literally does not
                exist as a contiguous span in the source.
              </p>
            </>
          ),
        },
        {
          id: 'qa-span-worked-math',
          title: 'Worked Example: Joint Span Decoding & Null-Span Thresholding',
          subtitle: 'Computing exact span scores and catching an invalid reversed span (j < i) by hand.',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Tiny Logit Table (Threshold τ_null = 0.5)
                </div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Index &amp; Token</th>
                      <th>Start Logit sᵢ</th>
                      <th>End Logit eⱼ</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">0: [CLS]</td>
                      <td className="mono">3.4</td>
                      <td className="mono">3.1</td>
                      <td>Null-span sentinel (S_null = 6.5)</td>
                    </tr>
                    <tr>
                      <td className="mono">1: cut</td>
                      <td className="mono">0.4</td>
                      <td className="mono">0.2</td>
                      <td>Context token</td>
                    </tr>
                    <tr>
                      <td className="mono">2: 38</td>
                      <td className="mono">4.5</td>
                      <td className="mono">1.1</td>
                      <td>Likely start</td>
                    </tr>
                    <tr>
                      <td className="mono">3: %</td>
                      <td className="mono">0.3</td>
                      <td className="mono">4.8</td>
                      <td>Likely end</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 1: Why Independent argmax Fails</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If <span className="mono">e₁</span> happened to be 5.0 and <span className="mono">s₂</span> was
                      4.5, picking <MathFormula tex="\arg\max s_i" /> and <MathFormula tex="\arg\max e_j" />{' '}
                      independently would output <MathFormula tex="(i=2, j=1)" /> — an impossible{' '}
                      <strong>backwards span</strong>! Always maximize jointly over <MathFormula tex="1 \le i \le j" />.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 2: Joint Max vs. Null Check</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • Best valid span <MathFormula tex="[2..3]" /> (<code>&quot;38 %&quot;</code>):{' '}
                      <MathFormula tex="s_2 + e_3 = 4.5 + 4.8 = 9.3" />.
                      <br />• Null difference: <MathFormula tex="S_{\text{null}} - S_{\text{best}} = 6.5 - 9.3 = -2.8 \le 0.5" />.
                      <br />• Decision: <strong style={{ color: 'var(--ok)' }}>Emit &quot;38 %&quot;</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Tuning <MathFormula tex="\tau_{\text{null}}" /> on a validation set lets extractive QA trade coverage for
              precision cleanly without retraining the model: raising <MathFormula tex="\tau_{\text{null}}" /> accepts
              riskier spans, while lowering it makes the system abstain whenever evidence is weak.
            </p>
          ),
        },
        {
          id: 'qa-formal-derivation-check',
          title: 'Formal Span Decoding Objective & Retrieval Check',
          subtitle: 'Review the exact pointer probability factorization and test your intuition on unanswerable QA.',
          tag: 'Theory & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Extractive Span Probability & Null-Threshold Rule"
                steps={[
                  {
                    label: 'Independent Boundary Posteriors',
                    tex: 'P_s(i) = \\frac{\\exp(\\mathbf{w}_s^\\top \\mathbf{h}_i)}{\\sum_k \\exp(\\mathbf{w}_s^\\top \\mathbf{h}_k)}, \\quad P_e(j) = \\frac{\\exp(\\mathbf{w}_e^\\top \\mathbf{h}_j)}{\\sum_k \\exp(\\mathbf{w}_e^\\top \\mathbf{h}_k)}',
                    note: 'h_k is the encoder hidden vector at token k; w_s and w_e are learned start/end projection vectors.',
                  },
                  {
                    label: 'Joint Valid-Span Objective (Log-Space)',
                    tex: '(i^*, j^*) = \\arg\\max_{1 \\le i \\le j,\\; j-i < L_{\\max}} \\big(\\log P_s(i) + \\log P_e(j)\\big)',
                    note: 'Maximizing sum of log-probabilities over valid context indices enforces i <= j and span-length cap L_max.',
                  },
                  {
                    label: 'SQuAD 2.0 Abstention Decision',
                    tex: '\\text{Abstain} \\iff (s_0 + e_0) - (s_{i^*} + e_{j^*}) > \\tau_{\\text{null}}',
                    note: 's_0 + e_0 is the [CLS] null score; tau_null calibrates precision vs. recall on unanswerable queries.',
                  },
                ]}
              />
              <CheckQuestion
                scenario="An extractive QA model scores S_null = 7.2 on [CLS]. The highest valid context span is [14..16] with s_14 = 3.9 and e_16 = 3.7, while token 10 has e_10 = 5.1. The abstention threshold is tau_null = 0.0."
                prompt="What should the decoder output?"
                options={[
                  {
                    id: 'a',
                    label: 'Emit span [14..16] because 3.9 + 3.7 = 7.6 exceeds S_null = 7.2 (margin -0.4 <= 0.0)',
                    detail: 'Best valid span beats [CLS] null score by 0.4',
                  },
                  {
                    id: 'b',
                    label: 'Abstain because e_10 = 5.1 causes an invalid inverted span [14..10]',
                    detail: 'Independent argmax fails the constraint',
                  },
                  {
                    id: 'c',
                    label: 'Abstain because S_null = 7.2 exceeds both s_14 and e_16 individually',
                    detail: 'Comparing sum to individual logits',
                  },
                  {
                    id: 'd',
                    label: 'Emit span [10..14] by swapping the boundaries into ascending order',
                    detail: 'Reversing start and end heads preserves semantics',
                  },
                ]}
                correctId="a"
                explanation="The joint valid span [14..16] scores 3.9 + 3.7 = 7.6, which beats S_null = 7.2 (margin 7.2 - 7.6 = -0.4 <= 0.0), so the model answers [14..16]. Token 10 (e_10 = 5.1) is invalid as an end for start=14 because 10 < 14."
              />
            </div>
          ),
          notes: (
            <p>
              Notice how the log-partition denominators in <MathFormula tex="P_s(i)" /> and <MathFormula tex="P_e(j)" />{' '}
              cancel when comparing differences of raw logits <MathFormula tex="(s_0 + e_0) - (s_{i^*} + e_{j^*})" /> —
              so in code we never even need to run <code>softmax</code> before finding the best span!
            </p>
          ),
        },
      ],
    },
    {
      id: 'kg-grounding-schema-linking',
      number: '8.2.2',
      title: 'Knowledge-Graph Grounding & Semantic Parsing Schema Linking',
      depth: 'internals',
      summary:
        'Disambiguate entity mentions onto KG IDs and align natural-language phrases to database tables, columns, and join keys.',
      prerequisites: ['Section 8.1.1 (Triples) & 8.2.1 (QA)'],
      terms: [
        'entity linking',
        'schema linking',
        'semantic parsing',
        'NL2SQL',
        'SPARQL',
        'lexical mismatch',
      ],
      slides: [
        {
          id: 'kg-grounding-vocab',
          title: 'From Natural Language Questions to Executable Graph & SQL Queries',
          subtitle: 'Why executing a query against a structured Knowledge Graph or DB beats reading 10,000 docs.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Semantic parsing translates language into formal queries (SPARQL/Cypher/SQL), and schema linking is its hardest step: binding fuzzy words to exact IDs and columns.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--teal)',
                  padding: '0.55rem 0.8rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--teal)' }}>Motivating Problem:</strong> If a CFO asks{' '}
                <em>&quot;Average order value in Germany last quarter?&quot;</em>, an LLM reading raw invoices will
                miscount. Translating the question into an exact SQL or Knowledge-Graph (KG) query yields exact,
                auditable arithmetic—<em>if</em> every phrase maps to the right table, column, and entity ID.
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Entity Linking (EL) onto a KG</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Mention Detection + Candidate Gen:</strong> Map <code>&quot;Apple&quot;</code> to
                        candidates like <code>wd:Q312</code> (Apple Inc.) vs. <code>wd:Q89</code> (fruit).
                      </li>
                      <li>
                        <strong>Contextual Disambiguation:</strong> Bi-encoder + cross-encoder scores context words (
                        <em>&quot;revenue&quot;, &quot;2024&quot;</em>) against KG node descriptions and neighbor triples.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Schema Linking in NL2SQL / KGQA</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Column &amp; Relation Alignment:</strong> Map <em>&quot;sales&quot;</em> →{' '}
                        <code>orders.net_total_usd</code> across cryptic enterprise schemas.
                      </li>
                      <li>
                        <strong>Join-Graph Validity:</strong> Ensure selected relations form a connected path in the
                        actual database foreign-key or KG schema graph.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Semantic parsing sits right at the intersection of linguistics and databases. Even frontier LLMs rarely
              fail on SQL <em>syntax</em> anymore—instead, over 60% of enterprise NL2SQL and KGQA errors come from{' '}
              <strong>schema linking</strong>: picking the wrong column, misunderstanding business metrics (e.g.,{' '}
              <code>gross_rev</code> vs. <code>net_rev</code>), or inventing a non-existent KG edge.
            </p>
          ),
        },
        {
          id: 'kg-schema-linking-svg',
          title: 'End-to-End KG Grounding & Schema Linking Pipeline',
          subtitle: 'Separating entity disambiguation, schema alignment, and constrained logical-form generation.',
          tag: 'Pipeline Diagram',
          visual: <KgSchemaLinkingSvg />,
          notes: (
            <p>
              Walk left-to-right: (1) The user asks <em>&quot;Revenue of Apple in 2024?&quot;</em>. (2) Entity Linking
              resolves <code>&quot;Apple&quot;</code> to Wikidata ID <code>wd:Q312</code> (and NOT the fruit), while
              Schema Linking binds <code>&quot;Revenue&quot;</code> to column <code>tbl.annual_rev_usd</code>. (3) The
              semantic parser emits a grounded SQL/SPARQL query constrained to valid schema edges.
            </p>
          ),
        },
        {
          id: 'kg-worked-and-sota',
          title: 'Worked Schema-Linking Failure & 2024–2026 SOTA Graph-Constrained Decoding',
          subtitle: 'Fixing lexical mismatch and hallucinated joins with execution-guided pruning and value retrieval.',
          tag: 'Internals & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Callout kind="research" title="2024–2026 SOTA: Value-Aware Schema Linking & ToG">
                  Modern systems (e.g., <em>DIN-SQL</em>, <em>CHESS</em>, <em>Think-on-Graph</em>) inject sample cell
                  values (e.g., showing that <code>status</code> stores <code>&apos;PAID&apos;</code> rather than{' '}
                  <code>1</code>) and prune disconnected schema graphs via beam search over real KG neighborhood
                  queries before generating final SQL/SPARQL.
                </Callout>
                <Callout kind="pitfall" title="Silent Empty-Set Trap in KGQA">
                  A syntactically valid SPARQL/SQL query with a single wrong edge direction (e.g.{' '}
                  <code>?company founded ?person</code> instead of <code>?person founded ?company</code>) returns{' '}
                  <code>0 rows</code> without throwing any SQL error! Always run an execution-feedback check on empty
                  results.
                </Callout>
              </div>
              <CheckQuestion
                scenario="A database has column `country_code` storing ISO-2 strings ('DE', 'US'), and column `region_name` storing ('EMEA', 'NA'). A user asks: 'Total spend in Germany?'. An LLM without cell-value previews generates `WHERE region_name = 'Germany'`."
                prompt="Which technique directly prevents this exact schema-linking and value-grounding failure?"
                options={[
                  {
                    id: 'a',
                    label: 'Increasing decoding temperature from 0.0 to 0.8 so the model explores creative column names',
                    detail: 'Higher entropy improves column accuracy',
                  },
                  {
                    id: 'b',
                    label: 'Replacing SQL with extractive BERT span pointers over table DDL strings',
                    detail: 'Span pointers run SQL directly',
                  },
                  {
                    id: 'c',
                    label: 'Removing foreign-key constraints from the prompt to reduce token count',
                    detail: 'Shorter prompts eliminate value mismatches',
                  },
                  {
                    id: 'd',
                    label: 'Value-aware schema linking (indexing distinct cell values / enum examples into the prompt) plus execution-guided empty-result repair',
                    detail: 'Exposing sample cell values reveals country_code uses ISO-2 codes like DE',
                  },
                ]}
                correctId="d"
                explanation="Column names alone do not tell an LLM whether a table stores 'Germany', 'DEU', or 'DE', nor which column holds countries vs. regions. Value-aware retrieval (like CHESS/LSH cell matching) + execution feedback fixes both."
              />
            </div>
          ),
          notes: (
            <p>
              Notice the distinction between <em>syntax validity</em> (solved by CFG/SQL grammar masking) and{' '}
              <em>semantic grounding</em> (knowing that <code>&quot;Germany&quot;</code> maps to <code>&apos;DE&apos;</code>{' '}
              in <code>country_code</code>). Indexing sample categorical cell values into a lightweight lookup before
              SQL generation is one of the highest-leverage production fixes in NL2SQL.
            </p>
          ),
        },
      ],
    },
  ],
};
