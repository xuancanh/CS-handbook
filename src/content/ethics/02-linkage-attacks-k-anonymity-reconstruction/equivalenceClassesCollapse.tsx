import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { LinkageKAnonCollapseLab } from './labs/LinkageKAnonCollapseLab';

function EquivalenceClassesSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Equivalence class generalization creating k=3 anonymity while exposing a homogeneity attack when all sensitive labels match"
    >
      <defs>
        <marker id="eqArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Raw Table */}
      <rect x="14" y="18" width="234" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="131" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Raw Table (k = 1)
      </text>
      <line x1="26" y1="48" x2="236" y2="48" stroke="var(--border)" />
      <text x="26" y="66" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">ZIP | Age | Sex | Diag</text>
      <text x="26" y="86" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">02138 | 31 | F | HIV+</text>
      <text x="26" y="104" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">02139 | 34 | F | HIV+</text>
      <text x="26" y="122" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">02142 | 37 | F | HIV+</text>
      <text x="26" y="144" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">02138 | 32 | M | Asthma</text>
      <text x="26" y="162" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">02139 | 38 | M | Flu</text>
      <text x="26" y="180" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">02140 | 35 | M | Diabetes</text>
      <text x="131" y="202" textAnchor="middle" fontSize="8.8" fill="var(--danger)" fontWeight="650">
        Every row is unique (k=1)!
      </text>

      <line x1="248" y1="116" x2="282" y2="116" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#eqArrow)" />
      <text x="265" y="104" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">Generalize</text>

      {/* Middle: k=3 Equivalence Classes */}
      <rect x="286" y="18" width="268" height="196" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="420" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        k=3 Generalized Classes
      </text>

      <rect x="298" y="50" width="244" height="72" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="420" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Class A: 021** | 30–39 | F (k=3, l=1!)
      </text>
      <text x="420" y="85" fontSize="8.8" textAnchor="middle" fontFamily="var(--font-mono)" fill="var(--text)">
        Rows 1–3: HIV+, HIV+, HIV+
      </text>
      <text x="420" y="106" fontSize="8.6" textAnchor="middle" fontWeight="650" fill="var(--danger)">
        Homogeneity Attack: 100% HIV+!
      </text>

      <rect x="298" y="132" width="244" height="70" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Class B: 021** | 30–39 | M (k=3, l=3)
      </text>
      <text x="420" y="167" fontSize="8.8" textAnchor="middle" fontFamily="var(--font-mono)" fill="var(--text)">
        Rows 4–6: Asthma, Flu, Diabetes
      </text>
      <text x="420" y="188" fontSize="8.6" textAnchor="middle" fontWeight="650" fill="var(--ok)">
        Diverse labels (passes l=3)
      </text>

      <line x1="554" y1="116" x2="588" y2="116" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#eqArrow)" />
      <text x="571" y="104" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">t-close</text>

      {/* Right: t-Closeness */}
      <rect x="592" y="18" width="214" height="196" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="699" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        l-Diversity &amp; t-Closeness
      </text>
      <text x="699" y="64" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Drop Sex split → merge into
      </text>
      <text x="699" y="80" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        021** | 30–39 | * (k=6)
      </text>
      <text x="699" y="104" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Class distribution matches
      </text>
      <text x="699" y="118" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        global table distribution
      </text>
      <text x="699" y="142" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        EMD(P_class, P_global) ≤ t
      </text>
      <text x="699" y="168" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Limits max Bayesian update
      </text>
      <text x="699" y="183" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        even for skewed attributes
      </text>
    </svg>
  );
}

export const equivalenceClassesCollapseTopic: Topic = {
  id: 'equivalence-classes-collapse',
  number: '2.2',
  title: 'k-Anonymity, l-Diversity, t-Closeness & High-D Collapse',
  summary:
    'Partition tables into equivalence classes, defeat homogeneity and skewness attacks with l-diversity and Earth Mover t-closeness, and diagnose high-dimensional collapse.',
  status: 'ready',
  sections: [
    {
      id: 'equivalence-classes-k-l-t',
      number: '2.2.1',
      title: 'Equivalence Classes: k-Anonymity, l-Diversity & Earth Mover t-Closeness',
      depth: 'mechanism',
      summary:
        'Step-by-step generalization math, why k-anonymity fails homogeneity and background attacks, and computing Earth Mover Distance (EMD) for t-closeness.',
      terms: ['Equivalence Class', 'k-Anonymity', 'l-Diversity', 't-Closeness', 'Earth Mover Distance'],
      slides: [
        {
          id: 'k-anon-vocab-primer',
          title: 'Hiding in a Crowd of k: Vocabulary Primer',
          subtitle: 'Every classical syntactic privacy model defined clearly on-canvas',
          tag: 'Mechanism Primer',
          fragments: 2,
          takeaway:
            'k-anonymity hides which row is yours, but l-diversity and t-closeness are needed to hide what sensitive value you have.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--ok">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Core Idea:</strong> If Sweeney&apos;s linkage attack works because a{' '}
                  <code>(ZIP, Age, Sex)</code> combo occurs once, why not <em>coarsen</em> ZIP and Age
                  (generalization) or delete outliers (suppression) until every combo appears at least{' '}
                  <strong>k times</strong>?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Equivalence Class &amp; k-Anonymity</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      An <strong>Equivalence Class</strong> is a group of rows sharing identical
                      generalized quasi-identifier values. A table satisfies{' '}
                      <strong>k-anonymity</strong> (Sweeney &amp; Samarati, 1998) if every equivalence
                      class has size <strong>&ge; k</strong>, ensuring each person blends into at least{' '}
                      <span className="mono">k</span> candidates.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">l-Diversity (Machanavajjhala 2006)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Requires every equivalence class to contain at least{' '}
                      <strong>l well-represented values</strong> of the sensitive attribute (e.g.,{' '}
                      <span className="mono">l</span> distinct diagnoses, or Shannon entropy{' '}
                      <span className="mono">&ge; log(l)</span>), blocking the{' '}
                      <strong>Homogeneity Attack</strong>.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">t-Closeness &amp; Earth Mover&apos;s Distance (Li et al. 2007)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Even with <span className="mono">l=2</span> (e.g., 50% HIV+, 50% Flu in a class when
                    only 1% of the population is HIV+), an attacker learns a huge 50× risk jump (
                    <strong>Skewness / Similarity Attack</strong>). <strong>t-Closeness</strong> requires
                    the distance between each class&apos;s sensitive distribution{' '}
                    <span className="mono">P</span> and the global table distribution{' '}
                    <span className="mono">Q</span>—measured by <strong>Earth Mover&apos;s Distance
                    (EMD)</strong>—to be at most <span className="mono">t</span>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the progression of threats across these three definitions:
              </p>
              <p>
                <strong>k-Anonymity</strong> stops <em>identity linkage</em> (finding which row is Bob),
                but fails <em>attribute disclosure</em> if all <span className="mono">k</span> rows in
                Bob&apos;s class share the same disease (Homogeneity Attack) or if the attacker rules out the
                other <span className="mono">k-1</span> diagnoses via outside knowledge (Background
                Knowledge Attack).
              </p>
              <p>
                <strong>l-Diversity</strong> fixes uniform classes, yet still fails when a rare disease
                is heavily overrepresented in one class (e.g., 10% vs 0.1% baseline).{' '}
                <strong>t-Closeness</strong> closes that gap by bounding how much any class distribution
                diverges from the overall dataset.
              </p>
            </>
          ),
        },
        {
          id: 'equivalence-classes-svg',
          title: 'Visualizing the Evolution: Raw → k-Anon → t-Closeness',
          subtitle: 'How merging classes resolves homogeneity and bounds attribute inference',
          tag: 'Visual Architecture',
          takeaway:
            'Coarsening another quasi-identifier (Sex) merges homogeneous buckets so each class mirrors the population.',
          visual: <EquivalenceClassesSvg />,
          notes: (
            <>
              <p>
                Look at Class A in the middle panel: generalizing ZIP to <code>021**</code> and Age to{' '}
                <code>30–39</code> created <code>k=3</code> rows for females. Yet knowing your colleague is a
                34-year-old woman in <code>02139</code> still tells you with <strong>100% certainty</strong>{' '}
                that her diagnosis is <code>HIV+</code>!
              </p>
              <p>
                Merging Class A and Class B by suppressing <code>Sex</code> yields a single <code>k=6</code>{' '}
                class with 4 distinct diagnoses (3 HIV+, 1 Asthma, 1 Flu, 1 Diabetes), reducing certainty
                from 100% to 50% (matching the 6-row table average).
              </p>
            </>
          ),
        },
        {
          id: 'emd-t-closeness-worked',
          title: 'Worked Math: Computing k, Entropy l, and Earth Mover Distance (t)',
          subtitle: 'Exact numerical calculation for an ordered salary distribution',
          tag: 'Worked Math',
          takeaway:
            '1D ordered EMD sums cumulative prefix differences across sorted bins, giving exact t-closeness cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Global Salary Table Q (9 Employees)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    3 equal-spaced salary bins: <span className="mono">$40k, $70k, $100k</span>
                    <br />• Global counts: <code>[3, 3, 3]</code>
                    <br />• Global probabilities:{' '}
                    <MathFormula tex="Q = [\tfrac{1}{3},\, \tfrac{1}{3},\, \tfrac{1}{3}]" />
                    <br />
                    <br />
                    <strong>Equivalence Class C (3 Employees):</strong>
                    <br />• Class salaries: <code>[$40k, $40k, $70k]</code>
                    <br />• Class probabilities:{' '}
                    <MathFormula tex="P = [\tfrac{2}{3},\, \tfrac{1}{3},\, 0]" />
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Step-by-Step Metrics</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    1. <strong>k-Anonymity:</strong> <span className="mono">k = 3</span> (3 rows in class C).
                    <br />
                    2. <strong>Distinct l-Diversity:</strong> <span className="mono">l = 2</span> ($40k, $70k).
                    <br />
                    3. <strong>Ordered 1D Earth Mover&apos;s Distance (m = 3 bins):</strong>
                    <br />
                    <MathFormula
                      tex="\text{EMD}(P,Q) = \frac{1}{m-1}\sum_{i=1}^{m-1} \left|\sum_{j=1}^{i} (p_j - q_j)\right|"
                      display
                    />
                    Where <span className="mono">m=3</span> bins, <span className="mono">p_j</span> is class
                    mass, <span className="mono">q_j</span> is global mass:
                    <br />• Prefix 1: <span className="mono">|2/3 - 1/3| = 1/3</span>
                    <br />• Prefix 2: <span className="mono">|(2/3 + 1/3) - (1/3 + 1/3)| = 1/3</span>
                    <br />• <strong style={{ color: 'var(--accent)' }}>EMD = (1/2) · (1/3 + 1/3) = 1/3 ≈ 0.333</strong>
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the intuition behind <strong>Earth Mover&apos;s Distance (EMD)</strong>: imagine
                piles of dirt representing probability mass across the three bins ($40k, $70k, $100k).
                Class <span className="mono">P</span> has an extra <span className="mono">1/3</span> pile
                at $40k and is missing <span className="mono">1/3</span> at $100k.
              </p>
              <p>
                Moving <span className="mono">1/3</span> mass across 2 steps (from bin 1 to bin 3, normalized
                by max distance <span className="mono">m - 1 = 2</span>) gives total work{' '}
                <span className="mono">(1/3 × 2) / 2 = 1/3</span>. If our policy sets{' '}
                <span className="mono">t = 0.25</span>, class C fails (0.333 &gt; 0.25) and must be merged
                with a higher-salary record! Notice that categorical attributes (like diseases) use
                semantic hierarchy trees or equal-distance ground cost <span className="mono">0.5·L1(P,Q)</span>.
              </p>
            </>
          ),
        },
        {
          id: 'k-l-t-state-trace',
          title: 'State Trace: Hardening an Equivalence Class Step-by-Step',
          subtitle: 'Watching identity risk, homogeneity risk, and skewness risk close sequentially',
          tag: 'State Trace',
          takeaway:
            'Each constraint closes one specific attack vector while trading off finer attribute granularity.',
          visual: (
            <StateTrace
              title="Syntactic Privacy Hardening Progression"
              columns={['Property / Attack', 'Status', 'Transition']}
              steps={[
                {
                  label: '1. Raw Stripped CSV',
                  summary: 'Direct PII removed, exact QIs kept. Unique combinations expose individuals.',
                  status: 'fault',
                  state: {
                    'Min Class Size (k)': 'k = 1 (Unique rows)',
                    'Min Distinct Labels (l)': 'l = 1',
                    'Max EMD Distance (t)': 't = 0.85',
                    'Vulnerable To': 'Sweeney Linkage Attack',
                  },
                },
                {
                  label: '2. k=3 Generalization',
                  summary: 'ZIP generalized to 3 digits, Age to 10-yr bands. Linkage blocked, but Class A is 100% HIV+.',
                  status: 'normal',
                  state: {
                    'Min Class Size (k)': 'k = 3 (PASS)',
                    'Min Distinct Labels (l)': 'l = 1 (FAIL)',
                    'Max EMD Distance (t)': 't = 0.67',
                    'Vulnerable To': 'Homogeneity & Background Attack',
                  },
                },
                {
                  label: '3. l=2 Diversity Applied',
                  summary: 'Classes merged so every bucket has >=2 diagnoses, but Class C is 80% rare condition vs 5% global.',
                  status: 'normal',
                  state: {
                    'Min Class Size (k)': 'k = 5 (PASS)',
                    'Min Distinct Labels (l)': 'l = 2 (PASS)',
                    'Max EMD Distance (t)': 't = 0.75 (FAIL)',
                    'Vulnerable To': 'Skewness & Semantic Similarity Attack',
                  },
                },
                {
                  label: '4. t <= 0.20 Closeness',
                  summary: 'Classes balanced so every group stays within EMD <= 0.20 of global distribution.',
                  status: 'ok',
                  state: {
                    'Min Class Size (k)': 'k = 6 (PASS)',
                    'Min Distinct Labels (l)': 'l = 3 (PASS)',
                    'Max EMD Distance (t)': 't = 0.17 (PASS)',
                    'Vulnerable To': 'Still vulnerable to High-D Collapse & Auxiliary Composition',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step carefully through stages 1–4. Notice the final row of stage 4: even after satisfying{' '}
              <code>k</code>, <code>l</code>, and <code>t</code>, syntactic equivalence classes have two
              fundamental weaknesses—they collapse on high-dimensional tables (next section) and they do
              not compose cleanly across multiple independent releases!
            </p>
          ),
        },
        {
          id: 'k-l-t-check',
          title: 'Retrieval Check: Choosing Between k, l, and t',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="A hospital releases a table satisfying k=10 anonymity and l=2 distinct diversity on stomach-related diagnoses. Inside Equivalence Class #4, 9 patients have 'Gastric Ulcer' and 1 patient has 'Stomach Cancer'—while in the full table only 2% have Gastric Ulcer and 1% have Stomach Cancer. Why does this release still leak sensitive information?"
              scenario="Class #4 (size 10): [9 Gastric Ulcer, 1 Stomach Cancer] | Global baseline: 2% Ulcer, 1% Cancer"
              options={[
                {
                  id: 'a',
                  label: 'k=10 is too small; HIPAA mandates k >= 100',
                  detail: 'Larger k helps, but even k=100 fails if 99% of the class shares severe GI conditions.',
                },
                {
                  id: 'b',
                  label: 'Earth Mover Distance only works for integers, not text diagnoses',
                  detail: 'Hierarchical/equal-cost EMD applies directly to categorical diagnoses.',
                },
                {
                  id: 'c',
                  label: 'Entropy l-diversity requires l >= 10',
                  detail: 'l=2 distinct values can exist even when 99% of rows fall in one value.',
                },
                {
                  id: 'd',
                  label: 'Skewness and semantic similarity: every person in Class #4 has a 100% chance of a serious GI condition (violating t-closeness)',
                  detail: 'Class #4 diverges sharply from the global baseline; t-closeness catches both skewness and low semantic diversity.',
                },
              ]}
              correctId="d"
              explanation="Both attacks from Li et al. (2007) apply: (1) Skewness Attack (90% Gastric Ulcer vs 2% baseline gives a 45x risk inference); (2) Similarity Attack (all 10 records have severe gastric pathology). t-Closeness measures EMD against the global distribution and forces merging until the class stops revealing abnormal risk."
            />
          ),
          notes: (
            <p>
              Semantic similarity is why distinct-count <code>l</code>-diversity can mislead teams:
              having 3 different types of cancer in one equivalence class gives <code>l=3</code>, yet
              still reveals that everyone in that bucket has cancer.
            </p>
          ),
        },
      ],
    },
    {
      id: 'high-dimensional-collapse-gates',
      number: '2.2.2',
      title: 'High-Dimensional Collapse & Dataset Release Gates',
      depth: 'internals',
      summary:
        'Why k-anonymity destroys utility as feature count grows (Aggarwal 2005), automated dataset release gates, and interactive collapse simulation.',
      terms: ['Curse of Dimensionality', 'Information Loss', 'Suppression Rate', 'Release Gate'],
      slides: [
        {
          id: 'high-d-collapse-primer',
          title: 'The Curse of Dimensionality for k-Anonymity',
          subtitle: 'Why syntactic anonymization works on 3 columns and collapses on 20 columns',
          tag: 'Internals Primer',
          fragments: 2,
          takeaway:
            'In high dimensions, almost every record is an outlier—forcing k-anonymity to suppress or erase nearly the entire table.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Aggarwal (2005) Result:</strong> Suppose each user has{' '}
                  <span className="mono">d = 15</span> binary or coarse demographic/behavioral flags
                  (e.g., ZIP, age band, browser, OS, plan tier, 10 purchase categories). How many
                  distinct combinations exist? At least <span className="mono">2¹⁵ = 32,768</span>! Even
                  with 10,000 users, <em>nearly every row sits alone</em>.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Generalization Collapses Utility</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      To force <span className="mono">k ≥ 5</span> neighbors into every equivalence class
                      in 20 dimensions, an algorithm must widen almost every column to{' '}
                      <code>* (ALL)</code>—wiping out 80–99% of analytical signal (<strong>Discernibility
                      / Information Loss explosion</strong>).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Why Suppression Introduces Selection Bias</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If instead you delete outlier rows that fail <span className="mono">k</span>, you
                      preferentially erase rare minorities, elderly patients, and edge-case users—corrupting
                      downstream ML fairness and epidemiology.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Architectural Consequence (Bridge to Chapter 3)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Syntactic microdata anonymization (<span className="mono">k/l/t</span>) remains useful
                    only for <strong>low-dimensional tabular exports</strong> (≤ 5–6 QIs). For
                    high-dimensional telemetry, embeddings, or repeated query APIs, production systems
                    switch to <strong>Differential Privacy</strong> (perturbing aggregates/gradients rather
                    than trying to mask raw rows in 50D space).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Charu Aggarwal (2005, <em>&ldquo;On k-Anonymity and the Curse of Dimensionality&rdquo;</em>)
                proved geometrically why <span className="mono">k</span>-anonymity breaks down once tables
                exceed a handful of quasi-identifiers: in <span className="mono">d</span> dimensions, the
                distance to the nearest neighbor approaches the distance to the farthest point, and sparse
                boundary cells dominate the dataset.
              </p>
              <Callout kind="pitfall" title="Silent Bias from Suppression">
                Never judge a <span className="mono">k</span>-anonymization pipeline solely by average row
                count! Always audit <em>who</em> got suppressed: rural ZIP codes, non-binary demographics,
                and high-cost medical outliers fail <span className="mono">k</span> first.
              </Callout>
            </>
          ),
        },
        {
          id: 'high-d-collapse-chart',
          title: 'Quantifying High-Dimensional Collapse Across d = 3 to 20',
          subtitle: 'Retained feature granularity drops sharply as quasi-identifier count increases',
          tag: 'Metrics & Scaling',
          takeaway:
            'Beyond ~8–10 quasi-identifiers, preserving k=5 forces massive generalization or >75% row suppression.',
          visual: (
            <MetricChart
              title="Retained Analytical Granularity (% Non-Wildcard Cells) at k=5 on 10,000 Rows"
              defaultScale="linear"
              items={[
                {
                  label: 'd = 3 Quasi-Identifiers (ZIP3, AgeBand, Sex)',
                  sublabel: '2³–40 cells; dense classes with minimal generalization',
                  value: 92,
                  displayValue: '92% retained',
                  tone: 'ok',
                },
                {
                  label: 'd = 6 Quasi-Identifiers (+Marital, Edu, Tier)',
                  sublabel: '~500 cells; moderate coarsening required',
                  value: 68,
                  displayValue: '68% retained',
                  tone: 'accent',
                },
                {
                  label: 'd = 10 Quasi-Identifiers (+4 behavioral flags)',
                  sublabel: 'Sparsity triggers aggressive wildcarding',
                  value: 31,
                  displayValue: '31% retained',
                  tone: 'warn',
                },
                {
                  label: 'd = 16 Quasi-Identifiers (typical event log)',
                  sublabel: '>65,536 cells for 10k rows → total collapse',
                  value: 6,
                  displayValue: '6% retained (collapsed)',
                  tone: 'danger',
                },
              ]}
              footnote="Illustrative scaling matching Aggarwal (2005): as d grows, minimum equivalence-class radius approaches full domain width."
            />
          ),
          notes: (
            <p>
              Look at the steep cliff between <span className="mono">d = 6</span> (68% utility) and{' '}
              <span className="mono">d = 16</span> (6% utility). When product teams ask for &ldquo;just
              10 more anonymized columns&rdquo; in a partner export, they are unknowingly pushing the
              table off this cliff: either privacy breaks (<span className="mono">k=1</span>) or every
              column turns into wildcards.
            </p>
          ),
        },
        {
          id: 'release-gate-code-walkthrough',
          title: 'Production Pattern: Dataset Release Gate Validator',
          subtitle: 'Automated pre-export verification of k, entropy l, EMD t, and suppression bias',
          tag: 'Code Walkthrough',
          takeaway:
            'A release gate enforces both privacy floors (k, l, t) and utility/equity floors (max suppression rate).',
          visual: (
            <CodeWalkthrough
              title="Tabular Release Gate (Python)"
              filename="dataset_release_gate.py"
              language="python"
              code={`def validate_tabular_release(df, qis, sensitive_col, k_min=5, l_min=3, t_max=0.20):
    if len(qis) > 6:
        return GateVerdict(False, "High-D QIs (>6): use Differential Privacy instead")

    global_dist = df[sensitive_col].value_counts(normalize=True)
    classes = df.groupby(qis, dropna=False)

    for key, group in classes:
        if len(group) < k_min:
            return GateVerdict(False, f"k-anonymity fail at {key}: size={len(group)}")
        if group[sensitive_col].nunique() < l_min:
            return GateVerdict(False, f"l-diversity fail at {key}")
        if earth_movers_distance(group[sensitive_col], global_dist) > t_max:
            return GateVerdict(False, f"t-closeness fail at {key}")

    if df.attrs.get("suppressed_ratio", 0.0) > 0.05:
        return GateVerdict(False, "Suppression >5%: selection bias risk")

    return GateVerdict(True, "Passed syntactic release gate")`}
              steps={[
                {
                  title: 'Reject High-Dimensional Syntactic Exports Early',
                  lines: [2, 3],
                  tag: 'Dimensionality Guard',
                  explanation:
                    'Routes tables with >6 quasi-identifiers away from k-anonymity toward Differential Privacy or synthetic DP generators.',
                },
                {
                  title: 'Verify Equivalence Class Floors (k, l, t)',
                  lines: [5, 6, 8, 9, 10, 11, 12, 13, 14],
                  tag: 'Privacy Invariants',
                  explanation:
                    'Iterates over every QI partition ensuring size >= k_min, distinct sensitive values >= l_min, and EMD distance <= t_max.',
                },
                {
                  title: 'Cap Suppression Bias',
                  lines: [16, 17, 19],
                  tag: 'Equity Guard',
                  explanation:
                    'Blocks exports that achieve k-anonymity by deleting >5% of minority/outlier records.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice how this production gate encodes every lesson of Chapter 2 into automated CI: it
              guards against linkage (<code>k_min</code>), homogeneity (<code>l_min</code>), skewness (
              <code>t_max</code>), minority erasure (<code>suppressed_ratio</code>), and high-dimensional
              collapse (<code>len(qis) &gt; 6</code>).
            </p>
          ),
        },
        {
          id: 'linkage-k-anon-lab-slide',
          title: 'Interactive Lab: Linkage, Homogeneity & Dimensional Collapse',
          subtitle: 'Generalize QIs, trigger Sweeney/Homogeneity attacks, and slide dimension count d',
          tag: 'Interactive Lab',
          takeaway:
            'Test firsthand how generalizing ZIP+Age reaches k=3 yet leaves the female HIV+ class 100% exposed.',
          visual: <LinkageKAnonCollapseLab />,
          notes: (
            <p>
              Try this sequence in the lab: (1) Click <strong>Run Sweeney / Homogeneity Attack</strong> with
              exact ZIP and exact Age to see unique <code>k=1</code> matches; (2) Toggle both ZIP to{' '}
              <code>021**</code> and Age to <code>30–39</code>—notice all 3 classes reach{' '}
              <code>k=3</code>, yet Class <code>021** | 30–39 | F</code> triggers a yellow{' '}
              <strong>Homogeneity Attack</strong> warning because all 3 rows are <code>HIV+</code>; (3)
              Drag the dimensionality slider <code>d</code> toward 16 to watch usable data collapse!
            </p>
          ),
        },
      ],
    },
  ],
};
