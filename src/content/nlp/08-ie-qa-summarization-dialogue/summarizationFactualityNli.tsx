import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { QaFaithfulnessNliLab } from './labs/QaFaithfulnessNliLab';

function RougeVsBertVsNliSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of ROUGE surface overlap, BERTScore embedding cosine similarity, and NLI directional entailment matrix"
    >
      <rect x="14" y="14" width="792" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Three Generations of Summarization Evaluation: Surface Overlap vs. Embeddings vs. NLI Entailment
      </text>

      {/* Col 1: ROUGE */}
      <rect x="30" y="52" width="240" height="154" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="150" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        1. ROUGE-N / ROUGE-L
      </text>
      <text x="150" y="92" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Exact unigram / bigram / LCS match
      </text>
      <rect x="44" y="104" width="212" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="150" y="121" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        &quot;cut 38%&quot; vs &quot;increased 38%&quot;
      </text>
      <text x="150" y="137" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)">
        90% token overlap! (Blind to flip)
      </text>
      <text x="150" y="170" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Punishes valid paraphrases;
      </text>
      <text x="150" y="184" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        needs human reference summaries
      </text>

      {/* Col 2: BERTScore */}
      <rect x="290" y="52" width="240" height="154" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="410" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        2. BERTScore (IDF-Cosine)
      </text>
      <text x="410" y="92" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Greedy token embedding matching
      </text>
      <rect x="304" y="104" width="212" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="121" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        &quot;cut&quot; ↔ &quot;reduced&quot;: cos = 0.89
      </text>
      <text x="410" y="137" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        &quot;Oregon&quot; ↔ &quot;Texas&quot;: cos = 0.81!
      </text>
      <text x="410" y="170" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Symmetric cosine scores synonyms well,
      </text>
      <text x="410" y="184" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        but same-type entity swaps score high!
      </text>

      {/* Col 3: NLI Entailment */}
      <rect x="550" y="52" width="240" height="154" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="670" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        3. NLI Entailment (SummaC)
      </text>
      <text x="670" y="92" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Directional Source ⊨ Summary check
      </text>
      <rect x="564" y="104" width="212" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="670" y="121" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        P(Entail | S, &quot;Oregon&quot;) = 0.96
      </text>
      <text x="670" y="137" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        P(Contra | S, &quot;Texas&quot;) = 0.91!
      </text>
      <text x="670" y="170" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Reference-free against Source Doc;
      </text>
      <text x="670" y="184" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        catches negations &amp; entity swaps
      </text>
    </svg>
  );
}

function SummacMatrixSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="SummaC sentence-by-sentence NLI entailment matrix pooling maximum support per summary claim"
    >
      <rect x="14" y="14" width="792" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.3" fontWeight="700" fill="var(--text)">
        SummaC-ZS / FActScore Matrix: Every Summary Claim Must Have ≥1 Entailing Source Sentence
      </text>

      {/* Column headers */}
      <text x="275" y="62" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        Source S₁ (Water -38%)
      </text>
      <text x="455" y="62" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        Source S₂ (Liquid Cooling)
      </text>
      <text x="665" y="62" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Max over i: maxᵢ (E − C)
      </text>

      {/* Row 1 */}
      <text x="32" y="96" fontSize="8.8" fontWeight="700" fill="var(--text-secondary)">
        Claim C₁: Liquid cooling used
      </text>
      <rect x="215" y="76" width="120" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="275" y="95" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0.05 (Neu)
      </text>
      <rect x="395" y="76" width="120" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="455" y="95" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        +0.93 (Ent)
      </text>
      <rect x="595" y="76" width="140" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="665" y="95" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        +0.93 (Grounded)
      </text>

      {/* Row 2 */}
      <text x="32" y="138" fontSize="8.8" fontWeight="700" fill="var(--text-secondary)">
        Claim C₂: Site in Texas
      </text>
      <rect x="215" y="118" width="120" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="275" y="137" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        -0.88 (Con)
      </text>
      <rect x="395" y="118" width="120" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="455" y="137" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        -0.02 (Neu)
      </text>
      <rect x="595" y="118" width="140" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="665" y="137" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        -0.02 / Flag!
      </text>

      <text x="410" y="180" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Why sentence-level pairs? Splitting into (Sᵢ, Cⱼ) avoids premise truncation and reveals exact offending claims!
      </text>
    </svg>
  );
}

export const summarizationFactualityNliTopic: Topic = {
  id: 'summarization-factuality-nli',
  number: '8.3',
  title: 'Summarization & Factuality Evaluation: ROUGE vs. BERTScore vs. NLI',
  summary:
    'Understand why n-gram and symmetric embedding metrics miss entity swaps and negations, and build directional NLI entailment evaluators.',
  status: 'ready',
  sections: [
    {
      id: 'rouge-vs-bertscore-limitations',
      number: '8.3.1',
      title: 'Extractive vs. Abstractive Summarization & Metric Blind Spots',
      depth: 'mechanism',
      summary:
        'Compute ROUGE-1/2/L and IDF-weighted BERTScore by hand, and expose their exact blind spots on paraphrases and factual inversions.',
      prerequisites: ['Section 8.2 (Extractive vs. Abstractive Generation)'],
      terms: [
        'extractive summarization',
        'abstractive summarization',
        'ROUGE-N',
        'ROUGE-L',
        'BERTScore',
        'inverse document frequency',
      ],
      slides: [
        {
          id: 'sum-vocab-primer',
          title: 'How We Summarize & Why Evaluating Summaries Is Hard',
          subtitle: 'Selecting verbatim sentences vs. rewriting concisely — and the trap of surface-overlap metrics.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Lexical metrics (ROUGE) reward copying words rather than preserving truth, while BERTScore rewards semantic neighborhood similarity rather than logical entailment.',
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
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> A medical summarization model
                rewrites <em>&quot;Patient has no history of diabetes&quot;</em> as{' '}
                <em>&quot;Patient has a history of diabetes&quot;</em>. Out of 7 words, 6 match verbatim — giving a
                sky-high ROUGE score to a life-threatening negation flip!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Summarization Paradigms
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Extractive Summarization:</strong> Ranks and copies whole source sentences intact (high
                        factuality, clunky transitions and redundancy).
                      </li>
                      <li>
                        <strong>Abstractive Summarization:</strong> Compresses, fuses, and paraphrases across the
                        document (fluent and concise, but prone to entity swaps &amp; unsupported claims).
                      </li>
                      <li>
                        <strong>Lead-3 Baseline:</strong> In news corpora (CNN/DailyMail), simply taking the first 3
                        sentences sets a notoriously strong ROUGE baseline!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Overlap &amp; Embedding Metrics
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>ROUGE-N (Recall-Oriented Understudy for Gisting Eval):</strong> Overlap of contiguous{' '}
                        <MathFormula tex="n" />-grams (ROUGE-1 unigrams, ROUGE-2 bigrams) against human references.
                      </li>
                      <li>
                        <strong>ROUGE-L:</strong> Longest Common Subsequence (LCS) F1, capturing word order without
                        requiring contiguous matches.
                      </li>
                      <li>
                        <strong>BERTScore:</strong> Soft greedy cosine matching between contextual BERT embeddings of
                        reference and candidate tokens, weighted by IDF rarity.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Recall BLEU from Chapter 5 (precision-focused for machine translation): ROUGE was originally designed as
              its recall-oriented sibling for summarization. Because human editors can write ten equally valid summaries
              of the same article using different synonyms, comparing a candidate against only one reference summary via
              exact n-grams creates severe false negatives on paraphrases and severe false positives on subtle
              contradictions.
            </p>
          ),
        },
        {
          id: 'rouge-bert-nli-comparison-svg',
          title: 'ROUGE vs. BERTScore vs. NLI Entailment',
          subtitle: 'Why symmetric similarity cannot distinguish truth from contradiction.',
          tag: 'Comparison Diagram',
          visual: <RougeVsBertVsNliSvg />,
          notes: (
            <p>
              Look closely at the middle column (<strong>BERTScore</strong>): in embedding space,{' '}
              <code>&quot;Oregon&quot;</code> and <code>&quot;Texas&quot;</code> are both US state names, so their
              contextual embeddings have high cosine similarity (<MathFormula tex="\approx 0.81" />)! Symmetric vector
              similarity treats an antonym or same-type entity swap as &quot;almost the same meaning,&quot; whereas{' '}
              <strong>directional NLI</strong> explicitly tests whether the source text <em>logically entails</em> the
              summary claim.
            </p>
          ),
        },
        {
          id: 'rouge-worked-example',
          title: 'Worked Calculation: ROUGE-1 & ROUGE-L on a Negation Flip',
          subtitle: 'Computing exact precision, recall, F1, and LCS by hand to see the overlap trap.',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Reference vs. Hallucinated Candidate</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  • <strong>Reference <MathFormula tex="R" /> (6 tokens):</strong>{' '}
                  <code>[the, drug, did, not, reduce, fever]</code>
                  <br />• <strong>Candidate <MathFormula tex="C" /> (5 tokens):</strong>{' '}
                  <code>[the, drug, did, reduce, fever]</code> (dropped <code>not</code> — opposite meaning!)
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 1: ROUGE-1 (Unigrams)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Matched unigrams = 5 (<code>the, drug, did, reduce, fever</code>).
                      <br />
                      <MathFormula tex="P_1 = \frac{5}{5} = 1.00, \quad R_1 = \frac{5}{6} \approx 0.833" />
                      <br />
                      <MathFormula tex="\text{ROUGE-1 F1} = \frac{2 \cdot 1.0 \cdot 0.833}{1.833} \approx \mathbf{0.909}" />!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 2: ROUGE-L (LCS) &amp; BERTScore Trap</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Longest Common Subsequence = 5 tokens in order →{' '}
                      <MathFormula tex="\text{ROUGE-L F1} = \mathbf{0.909}" />!
                      <br />
                      Even ROUGE-2 has 3/4 = 0.75 bigram recall! Only an NLI verifier detects{' '}
                      <MathFormula tex="P(\text{Contradiction} \mid R, C) \approx 0.99" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              This tiny 6-token calculation explains why correlation between ROUGE and human factual consistency
              judgments is often near zero (<MathFormula tex="\rho < 0.2" />) on modern fluent LLMs. Fluent models
              almost never drop grammar or domain vocabulary—their errors are surgical polarity flips, wrong numbers, or
              swapped named entities.
            </p>
          ),
        },
        {
          id: 'rouge-check-question',
          title: 'Retrieval Check: ROUGE vs. BERTScore Behavior',
          subtitle: 'Predict how each metric scores paraphrased vs. entity-swapped summaries.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario='Reference: "Acme acquired BetaCorp in Berlin." Summary S1: "BetaCorp was bought by Acme in Germany’s capital." Summary S2: "Acme acquired BetaCorp in Munich."'
              prompt="How do ROUGE-2 and BERTScore typically rank S1 (faithful paraphrase) vs. S2 (factually wrong city)?"
              options={[
                {
                  id: 'a',
                  label: 'ROUGE-2 ranks S1 far above S2 because BERT embeddings are invariant to city names',
                  detail: 'ROUGE captures synonym equivalence',
                },
                {
                  id: 'b',
                  label: 'Both ROUGE-2 and BERTScore reject S2 immediately because entity types trigger zero similarity',
                  detail: 'Berlin vs. Munich gives 0.0 cosine',
                },
                {
                  id: 'c',
                  label: 'ROUGE-2 scores S2 much higher (shared bigrams "Acme acquired", "acquired BetaCorp", "BetaCorp in") and BERTScore still gives Berlin↔Munich high cosine, so both can prefer the hallucinated S2 over S1',
                  detail: 'Exact n-grams + symmetric co-hyponym cosine penalize valid passive paraphrases and forgive city swaps',
                },
                {
                  id: 'd',
                  label: 'ROUGE-L returns 0.0 on S2 whenever the final word differs from the reference',
                  detail: 'LCS requires matching end tokens',
                },
              ]}
              correctId="c"
              explanation="S2 shares 3 exact bigrams with the reference while S1 shares 0 bigrams due to passive voice + synonym ('bought', 'Germany's capital'). Even BERTScore assigns high similarity between 'Berlin' and 'Munich' because both are German cities!"
            />
          ),
          notes: (
            <p>
              Keep ROUGE and BERTScore in your toolkit only as rough fluency/coverage monitors against reference
              summaries—never as production factuality gates!
            </p>
          ),
        },
      ],
    },
    {
      id: 'nli-entailment-evaluators-lab',
      number: '8.3.2',
      title: 'NLI-Based Entailment Evaluators, FActScore & Faithfulness Lab',
      depth: 'sota',
      summary:
        'Audit generated summaries and answers against source documents without references via sentence-pair NLI matrices and atomic fact decomposition.',
      prerequisites: ['Section 8.3.1 (ROUGE & BERTScore Limitations)'],
      terms: [
        'natural language inference',
        'entailment',
        'SummaC',
        'FactCC',
        'AlignScore',
        'FActScore',
        'atomic claim decomposition',
      ],
      slides: [
        {
          id: 'nli-eval-vocab',
          title: 'Reference-Free Factuality via Natural Language Inference (NLI)',
          subtitle: 'Checking whether the source document logically entails every claim in the output.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Faithfulness is directional entailment (Source ⊨ Summary), NOT symmetric similarity — and requires testing atomic claims at sentence granularity.',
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
                <strong style={{ color: 'var(--ok)' }}>Motivating Insight:</strong> In production, you rarely have a
                human-written reference summary for a live customer ticket or earnings call—you only have the{' '}
                <strong>source document</strong> and the model&apos;s generated summary. NLI evaluates faithfulness{' '}
                <em>directly against the source</em>, reference-free!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">NLI Evaluation Vocabulary</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>3-Way NLI Classifier:</strong> Given Premise <MathFormula tex="P" /> (source) and
                        Hypothesis <MathFormula tex="H" /> (summary claim), outputs probabilities{' '}
                        <MathFormula tex="(p_E, p_N, p_C)" /> for <code>Entailment</code>, <code>Neutral</code>, and{' '}
                        <code>Contradiction</code>.
                      </li>
                      <li>
                        <strong>Intrinsic vs. Extrinsic Mapping:</strong> High <MathFormula tex="p_C" /> flags an{' '}
                        <em>intrinsic</em> contradiction; high <MathFormula tex="p_N" /> flags an{' '}
                        <em>extrinsic</em> unsupported claim!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2022–2026 SOTA Factuality Scorers</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>SummaC (Laban et al.):</strong> Splits document and summary into sentences, builds a{' '}
                        <MathFormula tex="M \times N" /> NLI pair matrix, and takes the max support per summary sentence.
                      </li>
                      <li>
                        <strong>FActScore / MiniCheck:</strong> Decomposes long outputs into minimal{' '}
                        <strong>atomic facts</strong> (one proposition per claim) before NLI verification.
                      </li>
                      <li>
                        <strong>AlignScore / QAFactEval:</strong> Combines unified NLI + QA-based slot consistency.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Why can&apos;t we feed a 4,000-word document + 200-word summary into an off-the-shelf MNLI classifier as
              one giant pair? Two reasons: (1) NLI models trained on single-sentence premises (MNLI/SNLI) truncate or
              degrade on long documents; (2) a single summary sentence often packs 3 distinct facts—if two are true and
              one is hallucinated, a coarse score blurs them together. Decomposition + sentence-pair matrices solve both!
            </p>
          ),
        },
        {
          id: 'summac-matrix-svg',
          title: 'Inside SummaC: Pairwise Sentence NLI Matrix & Max-Pooling',
          subtitle: 'Why taking max over source sentences and min/mean over summary claims preserves strict grounding.',
          tag: 'Architecture Diagram',
          visual: <SummacMatrixSvg />,
          notes: (
            <p>
              Walk row by row: Claim <MathFormula tex="C_1" /> only needs <em>at least one</em> supporting sentence in
              the source (<MathFormula tex="S_2" /> scores <MathFormula tex="+0.93" />), so we take{' '}
              <code>max</code> across source columns! By contrast, for the overall summary to be faithful,{' '}
              <em>every</em> claim must be entailed—so we aggregate across claim rows with <code>mean</code> or{' '}
              <code>min</code> (weakest-link gating catches even one hallucinated sentence).
            </p>
          ),
        },
        {
          id: 'nli-derivation-metrics',
          title: 'Formal SummaC / FActScore Equations & Benchmark Correlation',
          subtitle: 'Exact aggregation math and how factuality metrics correlate with human error detection.',
          tag: 'Theory & Metrics',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="SummaC Zero-Shot & FActScore Precision"
                steps={[
                  {
                    label: 'Pairwise Directional NLI Score',
                    tex: 'e_{i,j} = P_{\\text{NLI}}(\\text{Entail} \\mid S_i, C_j) - P_{\\text{NLI}}(\\text{Contra} \\mid S_i, C_j)',
                    note: 'S_i is source sentence i; C_j is atomic claim j. Score ranges from -1 (contradicted) to +1 (entailed).',
                  },
                  {
                    label: 'Max-Support Across Document Sentences',
                    tex: 'v_j = \\max_{i \\in \\{1,\\dots,M\\}} e_{i,j}',
                    note: 'A summary claim is grounded if at least one source sentence (or retrieved evidence chunk) entails it.',
                  },
                  {
                    label: 'Document-Level Faithfulness Aggregation',
                    tex: '\\text{SummaC-ZS} = \\frac{1}{N} \\sum_{j=1}^N v_j, \\quad \\text{FActScore} = \\frac{1}{N} \\sum_{j=1}^N \\mathbb{I}[v_j \\ge \\tau]',
                    note: 'Soft mean tracks average grounding; binary threshold tau flags any single unsupported atomic claim.',
                  },
                ]}
              />
              <MetricChart
                title="Balanced Accuracy on SummaC Hallucination Benchmark (Illustrative Relative Ranking)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'ROUGE-1 / ROUGE-L',
                    sublabel: 'Surface n-gram overlap (needs ref)',
                    value: 54,
                    displayValue: '~54% (near chance)',
                    tone: 'danger',
                  },
                  {
                    label: 'BERTScore F1',
                    sublabel: 'Symmetric contextual cosine',
                    value: 61,
                    displayValue: '~61%',
                    tone: 'warn',
                  },
                  {
                    label: 'FactCC (Synthetic Perturb)',
                    sublabel: 'Document-level binary classifier',
                    value: 76,
                    displayValue: '~76%',
                    tone: 'accent',
                  },
                  {
                    label: 'SummaC-Conv / AlignScore',
                    sublabel: 'Sentence-matrix + multi-task NLI',
                    value: 86,
                    displayValue: '~86%',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: Exact scores vary by domain split (CNN/DM vs. XSum vs. SummEval), but directional NLI consistently beats overlap/cosine metrics by 20–30 points."
              />
            </div>
          ),
          notes: (
            <p>
              Note an important nuance on <code>max_i</code> pooling: if a multi-hop claim combines information from{' '}
              <MathFormula tex="S_1" /> and <MathFormula tex="S_2" /> into one sentence, single-sentence NLI can falsely
              mark it Neutral! That is why <strong>atomic claim decomposition</strong> (breaking compound sentences into
              minimal single-source claims) or top-<MathFormula tex="k" /> evidence window retrieval pairs so well with
              SummaC/MiniCheck.
            </p>
          ),
        },
        {
          id: 'nli-interactive-lab-slide',
          title: 'Interactive Lab: QA Span Decoding & NLI Faithfulness Auditor',
          subtitle: 'Inspect how ROUGE and BERTScore get fooled by entity swaps while NLI claim auditing catches them.',
          tag: 'Interactive Lab',
          visual: <QaFaithfulnessNliLab />,
          notes: (
            <p>
              Experiment with both lab modes: (1) Compare Candidates A, B, and C in <strong>NLI Faithfulness</strong>{' '}
              mode—watch Candidate B score highest on ROUGE and BERTScore despite flipping <em>&quot;reduced&quot;</em> to{' '}
              <em>&quot;increased&quot;</em> and <em>&quot;Oregon&quot;</em> to <em>&quot;Texas&quot;</em>, while NLI
              triggers a red contradiction alert. (2) Switch to <strong>Extractive QA</strong> mode and tune{' '}
              <MathFormula tex="\tau_{\text{null}}" /> on the unanswerable GPU-vendor trap!
            </p>
          ),
        },
        {
          id: 'nli-check-question',
          title: 'Retrieval Check: Atomic Claims & Multi-Sentence Premises',
          subtitle: 'Diagnose why sentence-level NLI fails if claims are not decomposed first.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario='Source S1: "NovaGrid cut water by 38%." Source S2: "Power draw fell by 11 MW." Summary claim C (undecomposed): "NovaGrid cut water by 38% and signed a $90M hardware contract."'
              prompt="Why must FActScore/MiniCheck decompose C into atomic claims before running max-pooled NLI?"
              options={[
                {
                  id: 'a',
                  label: 'Without decomposition, NLI encoders cannot tokenize dollar signs and percentages together',
                  detail: 'Tokenizer limitation on mixed numerals',
                },
                {
                  id: 'b',
                  label: 'An undecomposed compound claim mixes a supported fact with a hallucination — either masking the fabrication under partial entailment or failing to isolate which sub-claim is unsupported',
                  detail: 'Atomic decomposition isolates each verifiable proposition for clean P(E)/P(N)/P(C) attribution',
                },
                {
                  id: 'c',
                  label: 'Decomposition converts NLI into ROUGE-L so no transformer forward pass is needed',
                  detail: 'Avoids neural inference completely',
                },
                {
                  id: 'd',
                  label: 'Max-pooling over S1 and S2 automatically sums their probabilities to 1.0 even on false claims',
                  detail: 'Probabilities sum across sentences',
                },
              ]}
              correctId="b"
              explanation="If a single sentence fuses one true fact ('cut water by 38%') and one fabricated fact ('$90M contract'), decomposing into atomic claims isolates the fabrication so the NLI verifier pinpoints exact hallucinated clauses."
            />
          ),
          notes: (
            <p>
              In 2024–2026 production RAG/summarization stacks, lightweight distilled verifiers like{' '}
              <strong>MiniCheck-7B</strong> or <strong>Bespoke-Minicheck</strong> achieve GPT-4-level atomic claim
              verification at &lt;50ms per summary, making inline faithfulness CI gates practical on every release.
            </p>
          ),
        },
      ],
    },
  ],
};
