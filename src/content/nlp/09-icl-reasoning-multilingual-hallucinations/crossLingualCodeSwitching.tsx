import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function MultilingualCodeSwitchSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Cross-lingual transfer bottlenecks: tokenization fertility explosion across scripts and intra-sentential code-switching failures"
    >
      <rect x="14" y="14" width="792" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Why Multilingual Models Struggle: Script Fertility Tax &amp; Intra-Sentential Code-Switching
      </text>

      {/* Left panel: Fertility Tax */}
      <rect x="28" y="52" width="376" height="146" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="216" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        A. Tokenization Fertility &amp; Context Shrinkage
      </text>
      <text x="216" y="92" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Same 100-word article across scripts (English-centric BPE):
      </text>
      <rect x="44" y="104" width="344" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="58" y="122" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        English (Latin):   ~130 tokens  (1.3 tok/word)
      </text>
      <text x="58" y="136" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Hindi (Devanagari): ~390 tokens  (3.9 tok/word)
      </text>
      <text x="58" y="150" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Burmese / Shan:     ~780 tokens  (7.8 tok/word!)
      </text>
      <text x="216" y="182" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        6× higher API cost, 6× fewer ICL shots fit in context window!
      </text>

      {/* Right panel: Code-Switching */}
      <rect x="420" y="52" width="372" height="146" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="606" y="74" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        B. Code-Switching Boundary Failures
      </text>
      <text x="606" y="92" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Intra-sentential language switches inside a single clause:
      </text>
      <rect x="436" y="104" width="340" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="606" y="122" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;Main kal office se [deploy] karunga&quot; (Hinglish)
      </text>
      <text x="606" y="138" textAnchor="middle" fontSize="8.1" fill="var(--danger)">
        POS/NER splits borrowed verb + English token triggers
      </text>
      <text x="606" y="151" textAnchor="middle" fontSize="8.1" fill="var(--danger)">
        accidental Language Drift (model replies in English!)
      </text>
      <text x="606" y="182" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Monolingual pretraining rarely sees mixed Romanized grammar
      </text>
    </svg>
  );
}

export const crossLingualCodeSwitchingTopic: Topic = {
  id: 'cross-lingual-code-switching',
  number: '9.3',
  title: 'Cross-Lingual Transfer & Code-Switching Failures',
  summary:
    'Understand how shared multilingual subspaces enable zero-shot transfer — and why the curse of multilinguality, script fertility, and code-switching break production systems.',
  status: 'ready',
  sections: [
    {
      id: 'cross-lingual-transfer-and-codeswitch',
      number: '9.3.1',
      title: 'Zero-Shot Cross-Lingual Transfer, Fertility & Code-Switching',
      depth: 'internals',
      summary:
        'Diagnose capacity dilution, non-Latin tokenization fertility penalties, language drift, and morphological mismatches in mixed-language inputs.',
      prerequisites: ['Chapter 2 (Cross-Script Fertility) & Section 9.1 (ICL)'],
      terms: [
        'zero-shot cross-lingual transfer',
        'curse of multilinguality',
        'code-switching',
        'matrix language',
        'language drift',
        'Romanization',
      ],
      slides: [
        {
          id: 'xling-vocab-primer',
          title: 'How One Model Speaks 100 Languages — and Where It Breaks',
          subtitle: 'Shared semantic geometry vs. unequal tokenizer budgets and mixed-script sentences.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Multilingual models align meaning across languages in middle layers, but English-heavy tokenizers and monolingual training splits create massive disparities in cost, context length, and code-switching accuracy.',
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
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> A customer support bot is
                fine-tuned on English bug reports, yet successfully classifies Spanish reports zero-shot! Then a user
                types in Hinglish (<em>&quot;Mera payment fail ho gaya on checkout page&quot;</em>), and the bot drops
                into English, mis-parses the verb morphology, and misses the entity span completely.
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Cross-Lingual Transfer Mechanics
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Zero-Shot Cross-Lingual Transfer:</strong> Train task supervision in high-resource
                        language <MathFormula tex="L_{\text{src}}" /> (English) and evaluate directly in{' '}
                        <MathFormula tex="L_{\text{tgt}}" /> (e.g., XNLI / TyDiQA).
                      </li>
                      <li>
                        <strong>Curse of Multilinguality (Conneau et al.):</strong> Adding too many languages at fixed
                        parameter &amp; vocabulary budget <MathFormula tex="V" /> dilutes per-language capacity!
                      </li>
                      <li>
                        <strong>English Pivot Space:</strong> Middle Transformer layers map non-English tokens toward
                        an English-centric semantic subspace before projecting back out.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Code-Switching Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Code-Switching (CSW):</strong> Alternating two or more languages within one utterance
                        (<em>intra-sentential</em>: Spanglish, Hinglish, Taglish, Vietglish) or across turns.
                      </li>
                      <li>
                        <strong>Matrix vs. Embedded Language:</strong> One language supplies grammatical tense/word
                        order (Matrix) while another supplies content nouns/verbs (Embedded).
                      </li>
                      <li>
                        <strong>Romanization Noise:</strong> Users type Hindi/Arabic in informal Latin spellings
                        (<code>&quot;kya&quot;</code>, <code>&quot;habibi&quot;</code>) with non-standardized spelling!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Recall from Chapter 2 how BPE/Unigram tokenizers allocate merges proportionally to corpus frequency. When
              English dominates 80%+ of pretraining tokens, non-Latin scripts fragment into byte/character pieces—paying
              both a compute tax and losing multi-shot context capacity before reasoning even starts.
            </p>
          ),
        },
        {
          id: 'xling-codeswitch-svg',
          title: 'Two Failure Modes: Script Fertility Tax & Code-Switching Drift',
          subtitle: 'Visualizing why context windows shrink 4–6× and why embedded English tokens derail language generation.',
          tag: 'Failure Diagram',
          visual: <MultilingualCodeSwitchSvg />,
          notes: (
            <p>
              Look at the right panel (<strong>B</strong>): when an embedded English noun or verb like{' '}
              <code>&quot;deploy&quot;</code> appears inside a Hindi or Spanish sentence, the decoder&apos;s next-token
              distribution suddenly activates English continuation statistics—causing <strong>language drift</strong>{' '}
              (answering in English even though the user asked in Hindi/Spanish).
            </p>
          ),
        },
        {
          id: 'xling-worked-fertility',
          title: 'Worked Calculation: Context Budget Collapse & Latency Tax',
          subtitle: 'Computing how tokenization fertility slashes effective few-shot capacity in production.',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Scenario: Fixed 4,096-Token Prompt Budget · 300 Words per Support Ticket
                </div>
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Suppose each few-shot classification demonstration (ticket + label) averages <strong>100 words</strong>,
                  and we reserve <strong>500 tokens</strong> for instructions + test query, leaving{' '}
                  <strong>3,596 tokens</strong> for demonstrations.
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">English (Fertility = 1.3 tok/word)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • Tokens per 100-word demo: <MathFormula tex="100 \times 1.3 = 130" /> tokens.
                      <br />• Max shots fitting in 3,596 tokens:{' '}
                      <MathFormula tex="\lfloor 3596 / 130 \rfloor = \mathbf{27\text{ shots}}" />!
                      <br />• Output cost for 100-word reply: 130 tokens.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Burmese / Amharic (Fertility = 7.2 tok/word)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • Tokens per 100-word demo: <MathFormula tex="100 \times 7.2 = 720" /> tokens.
                      <br />• Max shots fitting in 3,596 tokens:{' '}
                      <MathFormula tex="\lfloor 3596 / 720 \rfloor = \mathbf{4\text{ shots}}" />!
                      <br />• Output latency &amp; billing cost: <strong style={{ color: 'var(--danger)' }}>5.5× higher</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              This &quot;fertility inequality&quot; directly harms downstream ICL accuracy: low-resource scripts get
              fewer in-context examples in the same context budget, lose long-range syntactic coherence across fragmented
              subwords, and hit <code>max_tokens</code> generation cutoffs 5× earlier!
            </p>
          ),
        },
        {
          id: 'xling-metric-and-check',
          title: 'Cross-Lingual & Code-Switching Gaps + Retrieval Check',
          subtitle: 'Inspect relative performance drops across transfer settings and diagnose code-switched failure.',
          tag: 'Benchmarks & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Typical Zero-Shot Transfer Retention vs. English Supervised Baseline (Illustrative)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'English In-Language',
                    sublabel: 'Native script + high-resource pretraining',
                    value: 92,
                    displayValue: '~92% F1',
                    tone: 'ok',
                  },
                  {
                    label: 'High-Resource Latin (es/fr)',
                    sublabel: 'Shared subwords & cognates',
                    value: 83,
                    displayValue: '~83% F1',
                    tone: 'accent',
                  },
                  {
                    label: 'Non-Latin Script (hi/ar)',
                    sublabel: 'Higher fertility + script separation',
                    value: 71,
                    displayValue: '~71% F1',
                    tone: 'warn',
                  },
                  {
                    label: 'Intra-Sentential Code-Switch',
                    sublabel: 'Romanized Hinglish/Spanglish mixed grammar',
                    value: 58,
                    displayValue: '~58% F1',
                    tone: 'danger',
                  },
                ]}
                footnote="Code-switched benchmarks (LinCE / GLUECoS) consistently lag monolingual evaluations due to informal Romanization and mixed morphosyntax."
              />

              <CheckQuestion
                scenario='A Spanish-English bilingual user asks a customer-care LLM: "Mi orden #402 arrived broken, quiero a refund por favor." The model begins answering in fluent English instead of Spanish and splits "arrived" out of the Spanish clause boundary during NER.'
                prompt="Which two distinct phenomena explain these failures?"
                options={[
                  {
                    id: 'a',
                    label: 'Contextual calibration always converts Spanish tokens into English tokens when numbers appear',
                    detail: 'Null prompt overrides Spanish',
                  },
                  {
                    id: 'b',
                    label: 'Code-switching is solved automatically by increasing BPE vocabulary size to 256k',
                    detail: 'Larger vocab removes grammar switching',
                  },
                  {
                    id: 'c',
                    label: 'Intra-sentential code-switching mixes Spanish matrix grammar with embedded English tokens, triggering English-pivot language drift and breaking monolingual span/POS boundaries',
                    detail: 'Embedded English tokens bias next-token sampling toward English + confuse monolingual NER/syntactic spans',
                  },
                  {
                    id: 'd',
                    label: 'Zero-shot cross-lingual transfer guarantees identical F1 across mixed scripts whenever Latin characters are shared',
                    detail: 'Latin script implies zero transfer gap',
                  },
                ]}
                correctId="c"
                explanation="Even though Spanish and English share the Latin alphabet, intra-sentential code-switching triggers language drift (continuing in the high-resource embedded language) and disrupts monolingual POS/NER chunking unless prompted or fine-tuned on synthetic/real code-switched pairs."
              />
            </div>
          ),
          notes: (
            <p>
              Practical mitigation: include explicit <code>language_policy</code> instructions + synthetic code-switched
              demonstrations in few-shot prompts, and enforce balanced byte/script token budgets when computing{' '}
              <code>max_tokens</code> across multilingual user cohorts!
            </p>
          ),
        },
      ],
    },
  ],
};
