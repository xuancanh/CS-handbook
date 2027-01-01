import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function LinguisticStackSvg() {
  return (
    <svg
      viewBox="0 0 760 270"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Five layers of linguistic structure from orthography and morphology up through syntax, semantics, and pragmatics"
    >
      <defs>
        <marker id="nlpStackArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {[
        { y: 14, h: 40, color: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)', title: '5. Pragmatics & Discourse', desc: 'Speaker intent, coreference across turns ("It" -> "trophy")' },
        { y: 64, h: 40, color: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)', title: '4. Semantics', desc: 'Literal meaning, predicate-argument roles (Agent, Patient)' },
        { y: 114, h: 40, color: 'var(--teal)', bg: 'var(--teal-soft)', bd: 'var(--teal-border)', title: '3. Syntax', desc: 'Phrase & dependency structure ("saw [the man with telescope]")' },
        { y: 164, h: 40, color: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)', title: '2. Morphology', desc: 'Morphemes: un + believe + able (prefix + root + suffix)' },
        { y: 214, h: 40, color: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)', title: '1. Orthography & Phonology', desc: 'UTF-8 code points, grapheme clusters, speech sound units' },
      ].map((layer, idx) => (
        <g key={layer.title}>
          <rect x="28" y={layer.y} width="240" height={layer.h} rx="8" fill={layer.bg} stroke={layer.bd} strokeWidth="1.6" />
          <text x="148" y={layer.y + 24} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={layer.color}>
            {layer.title}
          </text>
          <rect x="292" y={layer.y} width="440" height={layer.h} rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="310" y={layer.y + 24} fontSize="11" fill="var(--text-secondary)">
            {layer.desc}
          </text>
          {idx < 4 && (
            <line x1="148" y1={layer.y + layer.h + 9} x2="148" y2={layer.y + layer.h + 2} stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#nlpStackArr)" />
          )}
        </g>
      ))}
    </svg>
  );
}

function ZipfHeapsSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Log-log Zipf rank-frequency curve and sublinear Heaps vocabulary growth curve"
    >
      {/* Left: Zipf */}
      <rect x="20" y="14" width="345" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="192" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Zipf&apos;s Law (Log-Log Rank vs. Frequency)
      </text>
      <line x1="60" y1="54" x2="60" y2="176" stroke="var(--text-muted)" strokeWidth="1.4" />
      <line x1="60" y1="176" x2="335" y2="176" stroke="var(--text-muted)" strokeWidth="1.4" />
      <line x1="72" y1="66" x2="322" y2="164" stroke="var(--accent)" strokeWidth="2.6" />
      <circle cx="72" cy="66" r="4" fill="var(--accent)" />
      <text x="82" y="68" fontSize="9.5" fill="var(--text)">r=1 (&ldquo;the&rdquo;, ~7%)</text>
      <circle cx="195" cy="114" r="4" fill="var(--accent)" />
      <text x="204" y="112" fontSize="9.5" fill="var(--text)">r=100</text>
      <circle cx="315" cy="161" r="4" fill="var(--danger)" />
      <text x="218" y="152" fontSize="9.5" fill="var(--danger)">Long tail (~50% hapax)</text>
      <text x="198" y="194" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        log(Rank r)
      </text>

      {/* Right: Heaps */}
      <rect x="395" y="14" width="345" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="567" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Heaps&apos; Law (Corpus Size N vs. Vocab |V|)
      </text>
      <line x1="435" y1="54" x2="435" y2="176" stroke="var(--text-muted)" strokeWidth="1.4" />
      <line x1="435" y1="176" x2="715" y2="176" stroke="var(--text-muted)" strokeWidth="1.4" />
      <path d="M 435 176 Q 505 92 708 68" fill="none" stroke="var(--ok)" strokeWidth="2.6" />
      <line x1="435" y1="176" x2="708" y2="58" stroke="var(--border-strong)" strokeDasharray="4 3" strokeWidth="1.2" />
      <text x="580" y="106" fontSize="9.5" fill="var(--ok)" fontWeight="650">
        |V|(N) = K · N^β (β ≈ 0.5)
      </text>
      <text x="575" y="194" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Tokens observed (N) — never plateaus to zero!
      </text>
    </svg>
  );
}

export const linguisticStructureAndLawsTopic: Topic = {
  id: 'linguistic-structure-ngrams-laws',
  number: '1.1',
  title: 'Linguistic Structure, Ambiguity & Corpus Laws',
  summary:
    'Decompose human language across morphology, syntax, semantics, and pragmatics; quantify heavy-tailed word distributions with Zipf and Heaps laws; and prevent Unicode normalization bugs.',
  status: 'ready',
  sections: [
    {
      id: 'morphology-ambiguity-layers',
      number: '1.1.1',
      title: 'Morphology, Ambiguity & Linguistic Layers',
      depth: 'concept',
      summary:
        'Why human language resists rigid lookup tables: morpheme composition, polysemy, structural attachment ambiguity, and the five-layer NLP pipeline.',
      terms: [
        'morpheme',
        'lemma',
        'stemming',
        'lemmatization',
        'inflection',
        'derivation',
        'polysemy',
        'PP-attachment ambiguity',
      ],
      slides: [
        {
          id: 'nlp-motivating-vocab',
          title: 'Why Is Language Hard for Computers? (Vocabulary Primer)',
          subtitle: 'Natural language packs multiple overlapping ambiguities into compact strings.',
          tag: 'Foundation',
          fragments: 2,
          takeaway:
            'Every NLP system confronts productivity (new words via morphology) and ambiguity (one string mapping to multiple valid meanings or parse trees).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                  Motivating Problem: &ldquo;I saw the man with the telescope.&rdquo;
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Every word in this 7-word sentence is common English—yet a computer still cannot decide who holds the
                  telescope, whether &ldquo;saw&rdquo; means <em>observed</em> or <em>cut with a saw</em>, or how to
                  split unseen variants like <em>unreproducibility</em>. Why?
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Word Structure Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Morpheme:</strong> Smallest meaning-bearing unit (<span className="mono">un- + lock + -ed</span> = 3 morphemes).</li>
                      <li><strong>Inflection vs. Derivation:</strong> Inflection changes grammar without changing part of speech (<span className="mono">walk → walked</span>); derivation creates new words/POS (<span className="mono">happy → happiness</span>).</li>
                      <li><strong>Lemma vs. Stem:</strong> A <strong>lemma</strong> is the dictionary base form (<span className="mono">better → good</span>); a <strong>stem</strong> is a crude suffix-stripped prefix (<span className="mono">studies → studi</span>).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Four Flavors of Ambiguity
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Lexical:</strong> One word form has multiple senses (<span className="mono">bank</span> = river edge vs. financial institution).</li>
                      <li><strong>Syntactic (Structural):</strong> Two valid parse trees (<span className="mono">with the telescope</span> modifying <em>saw</em> vs. <em>man</em>).</li>
                      <li><strong>Semantic:</strong> Quantifier scope (<span className="mono">Every student read a book</span> — same book or different books?).</li>
                      <li><strong>Pragmatic:</strong> Context-dependent intent (<span className="mono">&ldquo;Can you pass the salt?&rdquo;</span> is a request, not a yes/no ability check).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Unlike programming languages, which are engineered to have deterministic, unambiguous grammars, human
                languages evolved for fast face-to-face communication where listeners resolve missing information using
                shared world knowledge.
              </p>
              <p>
                Understanding <strong>morphemes</strong> is the foundation of both classical linguistics and modern LLM
                tokenizers. English has relatively light inflection, whereas agglutinative languages like Turkish or
                Finnish stack dozens of suffixes onto one root—a single Turkish word like{' '}
                <span className="mono">uygarlaştıramadıklarımızdan</span> translates to an entire English clause.
              </p>
              <Callout kind="invariant" title="Stemming vs. Lemmatization Rule of Thumb">
                Use <strong>lemmatization</strong> when downstream tasks need valid dictionary heads (semantic analysis,
                knowledge graphs) and lightweight <strong>stemming</strong> only when pure speed on exact-term buckets
                outweighs morphological precision.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Speech and Language Processing (3rd ed.), Ch. 2 & Ch. 3',
              authors: 'Dan Jurafsky, James H. Martin',
              year: 2024,
              note: 'Standard textbook reference on morphology, normalization, and linguistic ambiguity.',
            },
          ],
        },
        {
          id: 'nlp-linguistic-stack',
          title: 'The Five-Layer Linguistic Analysis Stack',
          subtitle: 'How raw bytes climb from characters and morphemes to syntax, meaning, and discourse.',
          tag: 'Architecture',
          takeaway: 'Higher layers depend on lower layers—errors in Unicode normalization or morphological segmentation cascade upward into syntax and semantics.',
          visual: <LinguisticStackSvg />,
          notes: (
            <>
              <p>
                Walk up the stack from bottom to top:
              </p>
              <ol>
                <li>
                  <strong>Orthography &amp; Phonology:</strong> Raw written symbols (UTF-8 bytes, Unicode code points) or
                  spoken phonemes. Decisions made here—such as whether <span className="mono">don&apos;t</span> stays one
                  token or splits into <span className="mono">do + n&apos;t</span>—change every subsequent count.
                </li>
                <li>
                  <strong>Morphology:</strong> Groups characters into meaningful pieces (prefixes, roots, suffixes).
                </li>
                <li>
                  <strong>Syntax:</strong> Organizes words into hierarchical phrases or head–dependent trees (Chapter 4).
                </li>
                <li>
                  <strong>Semantics:</strong> Maps structures to entities, relations, and dense vector spaces (Chapter 3).
                </li>
                <li>
                  <strong>Pragmatics &amp; Discourse:</strong> Resolves pronouns across sentences and infers speaker
                  intent beyond literal truth conditions.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'nlp-worked-morphology',
          title: 'Worked Example: Morpheme Decomposition & Ambiguity Split',
          subtitle: 'Tracing inflectional vs. derivational morphemes and PP-attachment readings by hand.',
          tag: 'Worked Example',
          fragments: 2,
          takeaway: 'Derivational suffixes attach closer to the root than inflectional suffixes and can alter grammatical category.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Part A: Step-by-Step Morphological Decomposition</div>
                  <table className="data-table" style={{ fontSize: '0.8rem', width: '100%' }}>
                    <thead>
                      <tr>
                        <th>Surface Form</th>
                        <th>Morpheme Split</th>
                        <th>Type &amp; Category Shift</th>
                        <th>Lemma</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono">unfriendliness</td>
                        <td className="mono">un- + friend + -ly + -ness</td>
                        <td>Derivational: N → Adj → N</td>
                        <td className="mono">unfriendliness</td>
                      </tr>
                      <tr>
                        <td className="mono">recomputing</td>
                        <td className="mono">re- + compute + -ing</td>
                        <td>Derivational (re-) + Inflectional (-ing)</td>
                        <td className="mono">recompute</td>
                      </tr>
                      <tr>
                        <td className="mono">evlerimizde (TR)</td>
                        <td className="mono">ev + -ler + -imiz + -de</td>
                        <td>Agglutinative: house + PL + 1PL.POSS + LOC (&ldquo;in our houses&rdquo;)</td>
                        <td className="mono">ev</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Reading 1: VP-Attachment (Instrument)
                    </div>
                    <div className="mono" style={{ fontSize: '0.79rem', lineHeight: 1.55 }}>
                      [S [NP I] [VP [V saw] [NP the man] [PP with the telescope]]]
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      &ldquo;with the telescope&rdquo; modifies the verb <strong>saw</strong> → I used the telescope to see him.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Reading 2: NP-Attachment (Modifier)
                    </div>
                    <div className="mono" style={{ fontSize: '0.79rem', lineHeight: 1.55 }}>
                      [S [NP I] [VP [V saw] [NP [NP the man] [PP with the telescope]]]]
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      &ldquo;with the telescope&rdquo; modifies the noun <strong>man</strong> → The man was holding a telescope.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice in <span className="mono">recomputing</span> that derivational affixes (<span className="mono">re-</span>)
                are part of the dictionary lemma (<span className="mono">recompute</span>), while inflectional affixes (
                <span className="mono">-ing</span>, <span className="mono">-ed</span>, plural <span className="mono">-s</span>)
                collapse back to the base lemma.
              </p>
              <p>
                In the syntactic example, every word has the exact same part of speech in both readings, yet the semantic
                actor holding the telescope flips completely. Prepositional-phrase (PP) attachment is the classic reason
                flat N-gram models cannot represent sentence meaning cleanly.
              </p>
            </>
          ),
        },
        {
          id: 'nlp-morph-check',
          title: 'Retrieval Check: Ambiguity & Morphology',
          subtitle: 'Verify the distinction between derivational morphology, lemmatization, and syntactic ambiguity.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which sentence or transformation illustrates SYNTACTIC (structural) ambiguity rather than pure lexical ambiguity?"
              scenario="A parser must resolve why a single surface string produces two incompatible interpretations."
              options={[
                {
                  id: 'a',
                  label: 'Reducing "went" to its dictionary base form "go"',
                  detail: 'Morphological lemmatization of an irregular suppletive verb.',
                },
                {
                  id: 'b',
                  label: '"Flying planes can be dangerous" (action of piloting vs. airborne aircraft)',
                  detail: 'Two distinct syntactic structures: [VP Flying planes] vs. [NP [Adj Flying] planes].',
                },
                {
                  id: 'c',
                  label: '"She deposited the check at the bank" (financial institution vs. river bank)',
                  detail: 'Homonymy / lexical sense ambiguity of "bank" with identical parse structure.',
                },
                {
                  id: 'd',
                  label: 'Converting "happy" into "unhappiness" using un- and -ness',
                  detail: 'Derivational morphology shifting an adjective into a noun.',
                },
              ]}
              correctId="b"
              explanation="Option (b) has two different phrase structures: in one tree 'Flying' is a gerund verb taking 'planes' as its object ('to fly planes is dangerous'); in the other 'Flying' is a participle modifying the head noun 'planes' ('planes that are flying are dangerous'). Option (c) is lexical ambiguity (same parse tree, different word sense)."
            />
          ),
          notes: (
            <p>
              A quick diagnostic for syntactic ambiguity: if the ambiguity disappears when you bracket the phrase structure
              differently (without changing word definitions), it is syntactic.
            </p>
          ),
        },
      ],
    },
    {
      id: 'zipf-heaps-unicode',
      number: '1.1.2',
      title: "Zipf's Law, Heaps' Law & UTF-8 / Unicode Normalization",
      depth: 'mechanism',
      summary:
        'Why word frequencies follow heavy-tailed power laws, why unseen words never stop arriving, and how Unicode normalization bugs corrupt byte offsets.',
      terms: [
        "Zipf's law",
        "Heaps' law",
        'hapax legomena',
        'UTF-8',
        'Unicode code point',
        'NFC vs. NFKC',
        'grapheme cluster',
      ],
      slides: [
        {
          id: 'zipf-heaps-primer',
          title: 'The Long-Tail Curse: Why Vocabularies Never Close',
          subtitle: 'Half of the unique words in almost any large corpus appear exactly once.',
          tag: 'Corpus Laws',
          fragments: 2,
          takeaway: 'Heavy-tailed word frequency distributions guarantee out-of-vocabulary words regardless of corpus size, motivating smoothing and subwords.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Why Can&apos;t We Just Collect &ldquo;All Words&rdquo;?
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Suppose you train a model on 1 billion words of news and Wikipedia. Surely every English word has
                  appeared by now? In reality, the next 1 million words will still introduce thousands of brand-new
                  proper nouns, compound terms, typos, and neologisms.
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Zipf&apos;s Law (Frequency vs. Rank)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Sort all word types by frequency so rank <span className="mono">r = 1</span> is the most common
                      word (&ldquo;the&rdquo;). Frequency drops inversely with rank: a tiny head of function words
                      dominates token volume, while a massive tail of <strong>hapax legomena</strong> (words appearing
                      only once) forms ~45–55% of the vocabulary.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Heaps&apos; Law (Vocabulary Growth)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      As total observed tokens <span className="mono">N</span> grows, unique word types{' '}
                      <span className="mono">|V|(N)</span> continue growing sublinearly as a power law. Doubling a
                      corpus still adds roughly <span className="mono">2^β ≈ 1.4×</span> more word types!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Zipf&apos;s Law and Heaps&apos; Law are two sides of the same statistical reality. Because the tail of
              frequency-rank decays slowly (<span className="mono">1/r</span> instead of exponentially), rare events
              collectively account for a huge fraction of unseen future text.
            </p>
          ),
        },
        {
          id: 'zipf-heaps-equations',
          title: 'Visualizing & Formalizing Zipf and Heaps Power Laws',
          subtitle: 'Exact power-law equations and real corpus frequency skew.',
          tag: 'Mathematics',
          takeaway: 'Zipf f(r) ∝ r^(-s) (s ≈ 1) implies Heaps |V|(N) = K·N^β with β ≈ 1/s for heavy tails.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ZipfHeapsSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    Zipf&apos;s Law (s ≈ 1.0)
                  </div>
                  <MathFormula display tex="f(r) = \frac{C}{r^s} \implies \log f(r) = \log C - s \log r" />
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    <strong>r</strong> = frequency rank; <strong>f(r)</strong> = count; <strong>C</strong> ≈ rank-1 count;{' '}
                    <strong>s</strong> = Zipf exponent (typically 0.95–1.1).
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    Heaps&apos; Law (0.4 ≤ β ≤ 0.7)
                  </div>
                  <MathFormula display tex="|V|(N) = K \cdot N^{\beta}" />
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    <strong>N</strong> = total tokens; <strong>|V|(N)</strong> = distinct word types;{' '}
                    <strong>K</strong> ≈ 10–100; <strong>β</strong> ≈ 0.45–0.65 for English.
                  </div>
                </div>
              </div>
              <MetricChart
                title="Typical Brown Corpus Rank Skew (1M Tokens)"
                defaultScale="log"
                items={[
                  { label: 'Rank 1 ("the")', value: 69971, displayValue: '69,971', tone: 'accent' },
                  { label: 'Rank 2 ("of")', value: 36411, displayValue: '36,411', tone: 'accent' },
                  { label: 'Rank 10 ("it")', value: 8760, displayValue: '8,760', tone: 'teal' },
                  { label: 'Rank 100 ("said")', value: 1961, displayValue: '1,961', tone: 'purple' },
                  { label: 'Rank 1000 ("bridge")', value: 98, displayValue: '98', tone: 'warn' },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                In the Brown Corpus (1,014,312 tokens), <span className="mono">&ldquo;the&rdquo;</span> alone accounts
                for ~6.9% of all tokens, and the top 100 words account for nearly 50% of the entire corpus! Meanwhile,
                over 20,000 word types occur only once.
              </p>
              <p>
                On a log-log plot, Zipf&apos;s power law appears as a straight line with slope <span className="mono">-s</span>.
                Because <span className="mono">β &gt; 0</span> in Heaps&apos; Law, a word-level vocabulary never converges
                to a fixed finite dictionary as <span className="mono">N → ∞</span>.
              </p>
            </>
          ),
        },
        {
          id: 'zipf-heaps-worked',
          title: 'Worked Numerical Check: Predicting Counts & Vocabulary Growth',
          subtitle: 'Hand calculation using Zipf and Heaps formulas on a 1M-token corpus.',
          tag: 'Worked Example',
          takeaway: 'Plug Zipf parameters (C, s) and Heaps parameters (K, β) directly to estimate tail sparsity and memory budgets.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Zipf Estimation (Given f(1) = 70,000, s = 1)</div>
                <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  <li>
                    Rank 10 predicted count: <span className="mono">f(10) = 70,000 / 10¹ = 7,000</span>
                  </li>
                  <li>
                    Rank 1,000 predicted count: <span className="mono">f(1000) = 70,000 / 1000 = 70</span>
                  </li>
                  <li>
                    Rank 70,000 predicted count: <span className="mono">f(70,000) = 1</span> (hapax boundary!)
                  </li>
                  <li>
                    Implication: Any bigram involving two rank-1000 words has expected probability{' '}
                    <span className="mono">(70/10⁶)² ≈ 4.9×10⁻⁹</span> — almost certainly 0 observed counts in 1M tokens!
                  </li>
                </ol>
              </div>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Heaps Scaling (Given K = 20, β = 0.5)
                </div>
                <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  <li>
                    At <span className="mono">N = 10⁴</span> tokens:{' '}
                    <span className="mono">|V| = 20 · √(10⁴) = 2,000</span> types.
                  </li>
                  <li>
                    At <span className="mono">N = 10⁶</span> tokens (100× larger corpus):{' '}
                    <span className="mono">|V| = 20 · √(10⁶) = 20,000</span> types.
                  </li>
                  <li>
                    At <span className="mono">N = 10⁸</span> tokens:{' '}
                    <span className="mono">|V| = 20 · √(10⁸) = 200,000</span> types!
                  </li>
                  <li>
                    Production consequence: Fixed word-level lookup tables blow up embedding memory and leave tail words
                    starved of gradient updates—driving modern NLP to subword BPE/Unigram (Chapter 2).
                  </li>
                </ol>
              </div>
            </div>
          ),
          notes: (
            <p>
              Do the sanity check on step 4 of the Zipf box: if two moderately common rank-1,000 words each occur 70 times
              in a 1,000,000-token corpus, their independent chance of appearing side-by-side in one slot is{' '}
              <span className="mono">0.00007 × 0.00007 = 4.9 × 10⁻⁹</span>, meaning across 1M tokens you expect{' '}
              <strong>0.0049</strong> occurrences. Zero counts are the mathematical norm, not an edge case!
            </p>
          ),
        },
        {
          id: 'utf8-unicode-normalization',
          title: 'Internals: UTF-8 Encoding, NFC/NFKC & Span-Offset Bugs',
          subtitle: 'Why identical-looking characters have different byte sequences and break NER/QA indices.',
          tag: 'Internals',
          takeaway: 'Normalize input text intentionally (NFC for lossless preservation, NFKC for canonical matching) and never mix UTF-8 byte offsets with UTF-16 or code-point indices.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Same Glyph, Different Bytes: Canonical Equivalence Trap</div>
                <table className="data-table" style={{ fontSize: '0.78rem', width: '100%' }}>
                  <thead>
                    <tr>
                      <th>Rendered</th>
                      <th>Code Points</th>
                      <th>UTF-8 Bytes</th>
                      <th>NFC vs. NFD vs. NFKC</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontSize: '1rem', fontWeight: 700 }}>é</td>
                      <td className="mono">U+00E9 (1 code point)</td>
                      <td className="mono">C3 A9 (2 bytes)</td>
                      <td>NFC (precomposed)</td>
                    </tr>
                    <tr>
                      <td style={{ fontSize: '1rem', fontWeight: 700 }}>e&#x0301;</td>
                      <td className="mono">U+0065 U+0301 (2 code points)</td>
                      <td className="mono">65 CC 81 (3 bytes)</td>
                      <td>NFD (decomposed) → NFC merges to U+00E9</td>
                    </tr>
                    <tr>
                      <td style={{ fontSize: '1rem', fontWeight: 700 }}>ﬁ / ²</td>
                      <td className="mono">U+FB01 / U+00B2</td>
                      <td className="mono">EF AC 81 / C2 B2</td>
                      <td>NFKC converts to ASCII &ldquo;fi&rdquo; / &ldquo;2&rdquo; (lossy!)</td>
                    </tr>
                    <tr>
                      <td style={{ fontSize: '1rem', fontWeight: 700 }}>👩🏽‍🔬</td>
                      <td className="mono">4 code points + ZWJ (U+200D)</td>
                      <td className="mono">15 UTF-8 bytes</td>
                      <td>1 visual grapheme cluster, 7 UTF-16 units in JS!</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Callout kind="pitfall" title="Production Offset-Corruption Failure Modes">
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', lineHeight: 1.55 }}>
                  <li>
                    <strong>Byte vs. Code Point vs. UTF-16 Misalignment:</strong> Rust strings index UTF-8 bytes; Python{' '}
                    <span className="mono">len()</span> counts Unicode code points; JavaScript <span className="mono">.length</span>{' '}
                    counts UTF-16 code units (emojis = 2). Returning NER character offsets from Python to a JS frontend
                    shifts every highlight after an emoji!
                  </li>
                  <li>
                    <strong>NFKC Destructive Length Change:</strong> Applying NFKC turns <span className="mono">ﬁ</span> (1
                    char) into <span className="mono">fi</span> (2 chars) and <span className="mono">2²</span> into{' '}
                    <span className="mono">22</span> (corrupting math!). Keep raw offsets or map via an alignment table.
                  </li>
                  <li>
                    <strong>Locale Lowercasing (Turkish İ):</strong> <span className="mono">&ldquo;İ&rdquo;.lower()</span>{' '}
                    in Python produces <span className="mono">&ldquo;i\u0307&rdquo;</span> (2 code points), silently
                    breaking fixed-offset span alignment.
                  </li>
                </ul>
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Unicode separates <strong>code points</strong> (abstract integers like <span className="mono">U+00E9</span>),{' '}
                <strong>encoding forms</strong> (UTF-8 variable 1–4 byte layout vs. UTF-16 2/4-byte units), and{' '}
                <strong>grapheme clusters</strong> (what a human perceives as one character, including combining marks and
                zero-width joiners).
              </p>
              <p>
                Before training or hashing n-grams, always pick an explicit normalization standard: <strong>NFC</strong>{' '}
                is lossless for canonical equivalence (<span className="mono">e + ◌́ → é</span>), whereas{' '}
                <strong>NFKC</strong> aggressively folds compatibility variants (fullwidth digits, ligatures, superscripts)
                at the cost of losing formatting distinctions like exponents.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
