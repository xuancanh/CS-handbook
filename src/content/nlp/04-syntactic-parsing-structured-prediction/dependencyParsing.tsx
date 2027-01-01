import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, StateTrace } from '@/primitives';

function DependencyProjectivitySvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Projective dependency tree with non-crossing arcs versus non-projective dependency tree with crossing arcs"
    >
      {/* Top: Projective */}
      <rect x="16" y="12" width="728" height="94" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="32" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        Projective Dependency Tree (No Crossing Arcs — Parsable by Standard Arc-Standard Shift–Reduce)
      </text>
      {[
        { x: 90, w: 'ROOT' },
        { x: 225, w: 'Book' },
        { x: 375, w: 'that' },
        { x: 525, w: 'flight' },
      ].map((t) => (
        <text key={t.w} x={t.x} y="92" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          {t.w}
        </text>
      ))}
      <path d="M 90 74 Q 157 42 225 74" fill="none" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="157" y="52" textAnchor="middle" fontSize="9.5" fill="var(--ok)">root</text>
      <path d="M 225 74 Q 375 34 525 74" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="375" y="45" textAnchor="middle" fontSize="9.5" fill="var(--accent)">obj</text>
      <path d="M 525 74 Q 450 52 375 74" fill="none" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="450" y="57" textAnchor="middle" fontSize="9.5" fill="var(--purple)">det</text>

      {/* Bottom: Non-projective */}
      <rect x="16" y="118" width="728" height="96" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="32" y="138" fontSize="11" fontWeight="700" fill="var(--warn)">
        Non-Projective Tree (Crossing Arcs! Common in Free Word-Order &amp; English Extraposition)
      </text>
      {[
        { x: 95, w: 'A' },
        { x: 195, w: 'hearing' },
        { x: 295, w: 'is' },
        { x: 405, w: 'scheduled' },
        { x: 525, w: 'on' },
        { x: 645, w: 'fraud' },
      ].map((t) => (
        <text key={t.w} x={t.x} y="200" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          {t.w}
        </text>
      ))}
      <path d="M 195 182 Q 360 132 525 182" fill="none" stroke="var(--danger)" strokeWidth="2" />
      <text x="360" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">nmod (crosses!)</text>
      <path d="M 405 182 Q 300 144 195 182" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <text x="300" y="158" textAnchor="middle" fontSize="9.5" fill="var(--accent)">nsubjpass</text>
      <path d="M 525 182 Q 585 160 645 182" fill="none" stroke="var(--text-muted)" strokeWidth="1.6" />
    </svg>
  );
}

function BiaffineSvg() {
  return (
    <svg
      viewBox="0 0 760 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Dozat and Manning Biaffine Dependency Parser splitting contextual vectors into head and dependent MLPs before bilinear scoring"
    >
      <defs>
        <marker id="biArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="24" y="22" width="175" height="160" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="111" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Contextual Encoder
      </text>
      <text x="111" y="72" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        r_i (candidate head)
      </text>
      <text x="111" y="138" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">
        r_j (dependent)
      </text>

      <line x1="199" y1="68" x2="255" y2="68" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#biArr)" />
      <line x1="199" y1="134" x2="255" y2="134" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#biArr)" />

      <rect x="258" y="34" width="180" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="348" y="57" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        MLP_arc-head(r_i)
      </text>
      <text x="348" y="75" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        → h_i^head ∈ ℝ^d'
      </text>

      <rect x="258" y="110" width="180" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="348" y="133" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        MLP_arc-dep(r_j)
      </text>
      <text x="348" y="151" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        → h_j^dep ∈ ℝ^d'
      </text>

      <line x1="438" y1="63" x2="496" y2="95" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#biArr)" />
      <line x1="438" y1="139" x2="496" y2="108" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#biArr)" />

      <rect x="498" y="36" width="238" height="132" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="617" y="62" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Biaffine Arc Scorer + MST
      </text>
      <text x="617" y="88" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        s(i→j) = (h_i^head)ᵀ U h_j^dep + b
      </text>
      <text x="617" y="116" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        All-pairs n×n logits in 1 matmul!
      </text>
      <text x="617" y="136" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Decode valid tree via Chu–Liu–Edmonds
      </text>
      <text x="617" y="152" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        (handles non-projective arcs naturally)
      </text>
    </svg>
  );
}

export const dependencyParsingTopic: Topic = {
  id: 'dependency-parsing-transition-biaffine',
  number: '4.2',
  title: 'Dependency Parsing: Transition-Based & Biaffine Scorers',
  summary:
    'Represent syntax as directed head–dependent trees, execute linear-time Arc-Standard Shift–Reduce transitions, handle non-projective crossing arcs, and score global arcs via Dozat–Manning Biaffine attention.',
  status: 'ready',
  sections: [
    {
      id: 'arc-standard-shift-reduce',
      number: '4.2.1',
      title: 'Dependency Trees, Projectivity & Arc-Standard Shift–Reduce',
      depth: 'mechanism',
      summary:
        'Why word-to-word directed dependency trees generalize across free word-order languages and parse in O(n) via Stack + Buffer transitions.',
      terms: [
        'dependency tree',
        'head and dependent',
        'projectivity',
        'Arc-Standard transition system',
        'SHIFT / LEFT-ARC / RIGHT-ARC',
      ],
      slides: [
        {
          id: 'dep-motivating-vocab',
          title: 'Direct Word-to-Word Structure Without Non-Terminal Brackets',
          subtitle: 'Every word connects directly to its grammatical head via labeled directed arcs.',
          tag: 'Motivation',
          fragments: 2,
          takeaway: 'Dependency parsing creates a rooted directed tree over the actual words (plus ROOT), making predicate-argument extraction immediate.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Why Universal Dependencies Replaced Pure Phrase Brackets in Many Pipelines
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  In flexible word-order languages (Czech, Japanese, Russian), a verb&apos;s subject and object need not
                  sit inside a contiguous phrase bracket. Dependency grammar drops abstract <span className="mono">VP/NP</span>{' '}
                  nodes and asks one uniform question for every word <span className="mono">w_j</span>: <em>Which single
                  head word <span className="mono">w_i</span> governs <span className="mono">w_j</span>, and with what
                  relation (<span className="mono">nsubj, obj, amod</span>)?</em>
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Formal Tree Constraints
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Single Head:</strong> Every token except dummy <span className="mono">ROOT</span> has exactly one incoming parent arc.</li>
                      <li><strong>Acyclic &amp; Connected:</strong> Forms a spanning tree rooted at <span className="mono">ROOT</span> over all <span className="mono">n+1</span> nodes.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Arc-Standard Transition Actions
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>SHIFT:</strong> Push front word from Buffer onto Stack.</li>
                      <li><strong>LEFT-ARC(r):</strong> Attach top-2nd <span className="mono">s₂ ← s₁</span> (head is <span className="mono">s₁</span>); pop <span className="mono">s₂</span>.</li>
                      <li><strong>RIGHT-ARC(r):</strong> Attach <span className="mono">s₂ → s₁</span> (head is <span className="mono">s₂</span>); pop <span className="mono">s₁</span>.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the exact step budget of Arc-Standard: every word enters the Stack via one <span className="mono">SHIFT</span>{' '}
              (<span className="mono">n</span> shifts) and gets reduced/popped once when assigned its head (<span className="mono">n</span>{' '}
              arc actions), guaranteeing exact <span className="mono">2n</span> transitions = <strong>O(n) linear-time parsing</strong>!
            </p>
          ),
        },
        {
          id: 'dep-projectivity-svg',
          title: 'Projectivity vs. Non-Projective Crossing Arcs',
          subtitle: 'Why standard stack shift–reduce cannot draw crossing arcs without swap or graph decoding.',
          tag: 'Invariant',
          takeaway: 'An arc i -> j is projective iff every word strictly between i and j is a descendant of i; crossing arcs require SWAP transitions or MST graph parsing.',
          visual: <DependencyProjectivitySvg />,
          notes: (
            <p>
              In the bottom sentence (<em>&ldquo;A hearing is scheduled on fraud&rdquo;</em>), the prepositional phrase{' '}
              <em>&ldquo;on fraud&rdquo;</em> modifies <em>&ldquo;hearing&rdquo;</em>, jumping right over the passive verb{' '}
              <em>&ldquo;is scheduled&rdquo;</em>. Because <span className="mono">LEFT-ARC/RIGHT-ARC</span> only connect
              adjacent Stack items after children are popped, Arc-Standard can strictly produce <em>projective</em> trees
              unless augmented with a <span className="mono">SWAP</span> transition.
            </p>
          ),
        },
        {
          id: 'dep-arc-standard-trace',
          title: 'Worked Trace: Arc-Standard Shift–Reduce on "Book that flight"',
          subtitle: 'Tracing Stack, Buffer, and Arcs across all 6 transitions.',
          tag: 'Trace',
          takeaway: 'Wait to attach RIGHT-ARC(Book -> flight) until after "flight" has collected its own left child "that" via LEFT-ARC!',
          visual: (
            <StateTrace
              title="Arc-Standard Parse Trace: [ROOT] + [Book, that, flight]"
              columns={['Parser Component', 'Current State', 'Change']}
              steps={[
                {
                  label: 'Init',
                  summary: 'Stack starts with [ROOT]; Buffer holds the input words.',
                  status: 'normal',
                  state: { Stack: '[ROOT]', Buffer: '[Book, that, flight]', Arcs: '∅', Next: 'SHIFT' },
                },
                {
                  label: '1. SHIFT',
                  summary: 'Move "Book" onto Stack.',
                  status: 'normal',
                  state: { Stack: '[ROOT, Book]', Buffer: '[that, flight]', Arcs: '∅', Next: 'SHIFT' },
                },
                {
                  label: '2. SHIFT',
                  summary: 'Move "that" onto Stack.',
                  status: 'normal',
                  state: { Stack: '[ROOT, Book, that]', Buffer: '[flight]', Arcs: '∅', Next: 'SHIFT' },
                },
                {
                  label: '3. SHIFT',
                  summary: 'Move "flight" onto Stack. Now "that" and "flight" are top two stack items!',
                  status: 'normal',
                  state: { Stack: '[ROOT, Book, that, flight]', Buffer: '[]', Arcs: '∅', Next: 'LEFT-ARC(det)' },
                },
                {
                  label: '4. LEFT-ARC(det)',
                  summary: 'flight -> that (det); pop "that". Crucial: we waited until "flight" was on stack!',
                  status: 'ok',
                  state: { Stack: '[ROOT, Book, flight]', Buffer: '[]', Arcs: 'flight --det--> that', Next: 'RIGHT-ARC(obj)' },
                },
                {
                  label: '5. RIGHT-ARC(obj)',
                  summary: 'Book -> flight (obj); pop "flight" (all its dependents are already attached!).',
                  status: 'ok',
                  state: { Stack: '[ROOT, Book]', Buffer: '[]', Arcs: 'flight->that, Book->flight', Next: 'RIGHT-ARC(root)' },
                },
                {
                  label: '6. RIGHT-ARC(root)',
                  summary: 'ROOT -> Book (root); Buffer empty, Stack = [ROOT]. Parse complete!',
                  status: 'ok',
                  state: { Stack: '[ROOT]', Buffer: '[]', Arcs: 'flight->that, Book->flight, ROOT->Book', Next: 'DONE' },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look closely at Step 3 vs. Step 4: why didn&apos;t we execute <span className="mono">RIGHT-ARC(Book → flight)</span>{' '}
              if <span className="mono">flight</span> still had unattached right dependents? In Arc-Standard, popping a
              node removes it forever—so a head can only be reduced <em>after</em> all of its own dependents are
              collected (bottom-up right attachment)!
            </p>
          ),
        },
        {
          id: 'dep-check',
          title: 'Retrieval Check: Transition-Based Dependency Parsing',
          subtitle: 'Verify Arc-Standard complexity and the projectivity constraint.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why does an Arc-Standard transition parser execute in O(n) time yet fail on non-projective sentences like Czech or English extraposition?"
              scenario="Comparing Stack+Buffer transitions against global graph spanning trees."
              options={[
                {
                  id: 'a',
                  label: 'Each of the n words is pushed once and popped once (2n steps = O(n)), and popping reduces contiguous stack spans—preventing crossing arcs unless a SWAP transition is added.',
                  detail: 'Exact: 2n transitions total, and stack adjacency enforces projectivity.',
                },
                {
                  id: 'b',
                  label: 'Because Arc-Standard builds a CKY chart of size n³.',
                  detail: 'CKY is constituency chart parsing, not transition parsing.',
                },
                {
                  id: 'c',
                  label: 'Because LEFT-ARC can only attach words to ROOT.',
                  detail: 'LEFT-ARC attaches s2 to s1 for any two top stack words.',
                },
                {
                  id: 'd',
                  label: 'Because dependency trees are allowed to contain cycles.',
                  detail: 'Dependency trees must be acyclic.',
                },
              ]}
              correctId="a"
              explanation="Arc-Standard runs in strict O(n) time because each word enters the Stack once (SHIFT) and leaves once (LEFT-ARC or RIGHT-ARC). Because arcs only link adjacent top-two stack items and immediately pop the dependent, only non-crossing (projective) trees are reachable without adding a SWAP operator."
            />
          ),
          notes: (
            <p>
              To parse non-projective sentences globally without greedy local errors, Section 4.2.2 introduces graph-based
              Biaffine parsers.
            </p>
          ),
        },
      ],
    },
    {
      id: 'biaffine-neural-dependency',
      number: '4.2.2',
      title: 'Graph-Based Neural Dependency Parsing & Dozat–Manning Biaffine Attention',
      depth: 'sota',
      summary:
        'Scoring all n² directed arcs jointly via bilinear head/dependent projections, decoding exact Maximum Spanning Trees via Chu–Liu–Edmonds, and staff deployment tradeoffs.',
      terms: [
        'graph-based parsing',
        'Dozat–Manning Biaffine scorer',
        'Chu–Liu–Edmonds MST',
        'Eisner algorithm',
        'UAS / LAS',
      ],
      slides: [
        {
          id: 'biaffine-motivation',
          title: 'Greedy Transition Errors vs. Global Graph Spanning Trees',
          subtitle: 'Scoring every possible arc (i → j) globally instead of committing greedily left-to-right.',
          tag: 'Graph Parsing',
          takeaway: 'Graph-based parsers compute an n×n arc score matrix and find the globally highest-scoring valid spanning tree via Eisner (projective) or Chu–Liu–Edmonds (non-projective).',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  Transition-Based Limitation
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Making one early wrong <span className="mono">SHIFT</span> or <span className="mono">RIGHT-ARC</span>{' '}
                  decision cascades into corrupting the rest of the sentence (<strong>error propagation</strong>), even
                  with beam search.
                </p>
              </div>
              <div className="panel-box">
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Graph-Based Solution
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Score every directed edge <span className="mono">s(i → j)</span> for all <span className="mono">n²</span>{' '}
                  pairs in parallel on GPU, then decode the exact Maximum Spanning Tree (<strong>Chu–Liu–Edmonds</strong>{' '}
                  in <span className="mono">O(n²)</span> for non-projective trees, or <strong>Eisner</strong> in{' '}
                  <span className="mono">O(n³)</span> for projective trees).
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Dependency parsers are evaluated with two standard metrics: <strong>UAS (Unlabeled Attachment Score)</strong>{' '}
              — percentage of tokens assigned the right head — and <strong>LAS (Labeled Attachment Score)</strong> —
              percentage assigned both the right head AND the right grammatical relation label!
            </p>
          ),
        },
        {
          id: 'biaffine-architecture-math',
          title: 'Dozat & Manning (2017) Biaffine Neural Scorer',
          subtitle: 'Why asymmetric head vs. dependent projections beat simple dot products.',
          tag: 'SOTA Architecture',
          takeaway: 'Splitting token vectors into distinct head and dependent MLPs lets a single bilinear matrix score all n² directed arcs cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BiaffineSvg />
              <div className="panel-box">
                <MathFormula
                  display
                  tex="s_{\text{arc}}(i \to j) = (\mathbf{h}_i^{\text{arc-head}})^\top U_{\text{arc}}\, \mathbf{h}_j^{\text{arc-dep}} + (\mathbf{h}_i^{\text{arc-head}})^\top \mathbf{u}"
                />
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  <strong>h_i^(arc-head)</strong> = head-role projection of token <span className="mono">i</span>;{' '}
                  <strong>h_j^(arc-dep)</strong> = dependent-role projection of token <span className="mono">j</span>;{' '}
                  <strong>U_arc ∈ ℝ^(d&apos;×d&apos;)</strong> captures head–dependent interactions; linear bias{' '}
                  <strong>u</strong> scores prior likelihood of token <span className="mono">i</span> being a head.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why add the linear term <span className="mono">(h_i^head)ᵀ u</span> (making it <em>bi-affine</em> rather
                than purely <em>bi-linear</em>)? Some words (finite verbs) are far more likely to act as heads regardless
                of who the dependent is! And once the winning parent <span className="mono">i*</span> is chosen for each{' '}
                <span className="mono">j</span>, a second smaller Biaffine classifier predicts the dependency label{' '}
                <span className="mono">r ∈ &#123;nsubj, obj, …&#125;</span> over just the <span className="mono">n</span>{' '}
                selected arcs.
              </p>
            </>
          ),
          references: [
            {
              label: 'Deep Biaffine Attention for Neural Dependency Parsing',
              authors: 'Timothy Dozat, Christopher D. Manning',
              venue: 'ICLR',
              year: 2017,
              note: 'Canonical neural graph-based dependency scorer achieving >95% UAS on Penn Treebank and Universal Dependencies.',
            },
          ],
        },
        {
          id: 'dep-production-triage',
          title: 'Production Triage: spaCy Transition vs. Biaffine Parsers',
          subtitle: 'Choosing the right parser for throughput vs. syntactic precision.',
          tag: 'Production',
          takeaway: 'Use CPU transition parsers (spaCy) for >10k words/sec streaming pipelines and transformer+biaffine (Stanza/SuPar) for high-precision multilingual trees.',
          visual: (
            <Callout kind="production" title="Where Explicit Dependency Parsing Still Beats Prompting an LLM">
              <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', lineHeight: 1.55 }}>
                <li>
                  <strong>Throughput &amp; Determinism:</strong> A distilled transition parser (spaCy) parses 10,000+
                  tokens/sec on a single CPU core with deterministic offsets for PII redaction, biomedical relation
                  extraction, and legal clause chunking.
                </li>
                <li>
                  <strong>Accuracy Ceiling:</strong> RoBERTa/DeBERTa + Dozat–Manning Biaffine delivers ~96–97% UAS on
                  English and robust non-projective handling across 70+ Universal Dependencies languages.
                </li>
              </ul>
            </Callout>
          ),
          notes: (
            <p>
              Topic 4.3 dives into flat span and sequence tagging—where <strong>BIO</strong> tagging,{' '}
              <strong>Viterbi</strong>, and globally normalized <strong>Linear-Chain CRFs</strong> form the backbone of
              production NER and sequence labeling.
            </p>
          ),
        },
      ],
    },
  ],
};
