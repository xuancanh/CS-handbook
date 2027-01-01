import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function DiamondDependencySvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Diamond dependency graph comparing a satisfiable intersection versus an unsatisfiable SemVer conflict"
    >
      <defs>
        <marker id="depOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="depFail" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Satisfiable */}
      <rect x="14" y="12" width="386" height="204" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="207" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        1. Satisfiable Diamond (Non-Empty Intersection)
      </text>

      <rect x="147" y="48" width="120" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="207" y="68" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">app 1.0.0</text>

      <line x1="175" y1="80" x2="112" y2="108" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#depOk)" />
      <line x1="239" y1="80" x2="302" y2="108" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#depOk)" />

      <rect x="34" y="112" width="144" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="106" y="133" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">web ^2.0 (http ^1.4)</text>

      <rect x="236" y="112" width="144" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="308" y="133" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">auth ^1.2 (http ~1.5.0)</text>

      <line x1="120" y1="146" x2="180" y2="170" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#depOk)" />
      <line x1="294" y1="146" x2="234" y2="170" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#depOk)" />

      <rect x="92" y="172" width="230" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="207" y="192" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        [1.4, 2.0) ∩ [1.5, 1.6) → http 1.5.3
      </text>

      {/* Right: Conflict */}
      <rect x="420" y="12" width="386" height="204" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="613" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        2. Disjoint Diamond (Version Conflict ∅)
      </text>

      <rect x="553" y="48" width="120" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="613" y="68" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">app 1.0.0</text>

      <line x1="581" y1="80" x2="518" y2="108" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#depFail)" />
      <line x1="645" y1="80" x2="708" y2="108" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#depFail)" />

      <rect x="440" y="112" width="144" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="512" y="133" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">web ^2.0 (http ^2.0)</text>

      <rect x="642" y="112" width="144" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="714" y="133" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">auth ^1.2 (http ^1.0)</text>

      <line x1="526" y1="146" x2="586" y2="170" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#depFail)" />
      <line x1="700" y1="146" x2="640" y2="170" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#depFail)" />

      <rect x="492" y="172" width="242" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="613" y="192" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        [2.0, 3.0) ∩ [1.0, 2.0) = ∅ (UNSAT)
      </text>
    </svg>
  );
}

export const semverAndSatComplexityTopic: Topic = {
  id: 'semver-and-sat-complexity',
  number: '4.1',
  title: 'SemVer Constraints, Diamond Graphs & 3-SAT NP-Completeness',
  summary:
    'Decode exact SemVer range semantics (^, ~, 0.x), trace why naive backtracking explodes on diamond dependency graphs, and prove package dependency resolution is NP-complete via 3-SAT reduction.',
  status: 'ready',
  sections: [
    {
      id: 'semver-ranges-and-diamonds',
      number: '4.1.1',
      title: 'SemVer Range Semantics & The Diamond Dependency Trap',
      depth: 'concept',
      summary:
        'How MAJOR.MINOR.PATCH intervals work under caret (^) and tilde (~) operators, why 0.x releases break expectations, and how single-version constraints create diamond conflicts.',
      terms: ['direct dependency', 'transitive dependency', 'SemVer', 'caret range', 'tilde range', 'diamond dependency', 'single-version invariant'],
      slides: [
        {
          id: 'dependency-graph-and-semver-primer',
          title: 'First Principles: Dependency Graphs, SemVer & Why Solvers Exist',
          subtitle: 'Define direct vs. transitive dependencies, MAJOR.MINOR.PATCH versioning, and single-version runtimes.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Your app declares direct dependencies, which pull in transitive dependencies forming a graph; when two libraries require the same shared package under a single-version runtime, a dependency solver must find one version triple (MAJOR.MINOR.PATCH) satisfying every edge.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Direct, Transitive &amp; Single-Version Invariant
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Direct dependency:</strong> A package your project explicitly lists (e.g., <code>app → web</code>).
                    </li>
                    <li>
                      <strong>Transitive dependency:</strong> A dependency pulled in by one of your dependencies (e.g.,{' '}
                      <code>web → http</code>).
                    </li>
                    <li>
                      <strong>Single-version invariant:</strong> Runtimes like Python (<code>sys.modules</code>), Go, and
                      C/C++ allow <em>only one version</em> of a package name in memory at once—so every edge pointing
                      to <code>http</code> must agree on one shared version!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Semantic Versioning (SemVer: MAJOR.MINOR.PATCH)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>MAJOR</code> (1.x.x):</strong> Breaking API changes—callers may fail without code edits.
                    </li>
                    <li>
                      <strong><code>MINOR</code> (x.2.x):</strong> Backwards-compatible new features.
                    </li>
                    <li>
                      <strong><code>PATCH</code> (x.x.3):</strong> Backwards-compatible bug fixes.
                    </li>
                    <li>
                      <strong>Dependency Solver:</strong> The algorithm that translates human version ranges into math
                      intervals and searches for one valid version assignment across the whole graph.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before looking at range operators and graph conflicts, anchor the vocabulary on these two cards. On the
                left, notice why package managers cannot simply pick the newest release of each library independently: if
                both <code>web</code> and <code>auth</code> depend on <code>http</code> inside a single-version runtime,
                they share one global slot.
              </p>
              <p>
                On the right, <strong>SemVer</strong> encodes API compatibility as three integers (<code>MAJOR.MINOR.PATCH</code>).
                Next, see how shorthand operators like <code>^</code> and <code>~</code> convert those triples into
                precise mathematical intervals.
              </p>
            </>
          ),
        },
        {
          id: 'semver-operators-and-0x-edge-cases',
          title: 'SemVer Range Math: Caret (^), Tilde (~) & Zero-Major Edge Cases',
          subtitle: 'Version specifiers compile into half-open intervals [min, max) over lexicographic integer triples (M, m, p).',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'Caret `^` locks the leftmost non-zero digit: `^1.2.3` allows `[1.2.3, 2.0.0)`, whereas `^0.2.3` shrinks to `[0.2.3, 0.3.0)` and `^0.0.3` pins `[0.0.3, 0.0.4)`.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Caret (^) — Leftmost Non-Zero Pinning
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div className="kv-row">
                      <span className="mono">^1.2.3</span>
                      <span className="mono" style={{ color: 'var(--ok)' }}>[1.2.3, 2.0.0)</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono">^0.2.3</span>
                      <span className="mono" style={{ color: 'var(--warn)' }}>[0.2.3, 0.3.0)</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono">^0.0.3</span>
                      <span className="mono" style={{ color: 'var(--danger)' }}>[0.0.3, 0.0.4)</span>
                    </div>
                  </div>
                  <p style={{ margin: '0.55rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Because SemVer 2.0 treats <code>0.y.z</code> as unstable public API, npm/Cargo/Poetry/uv narrow <code>^0.y.z</code> so minor bumps act like breaking major bumps.
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Tilde (~) &amp; Pre-Release Ordering
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
                    <div className="kv-row">
                      <span className="mono">~1.2.3</span>
                      <span className="mono">[1.2.3, 1.3.0)</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono">~1.2</span>
                      <span className="mono">[1.2.0, 1.3.0)</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono">1.0.0-rc.1 &lt; 1.0.0</span>
                      <span className="mono" style={{ color: 'var(--accent)' }}>True</span>
                    </div>
                  </div>
                  <p style={{ margin: '0.55rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Pre-release tags (<code>-alpha.1</code>, <code>-rc.2</code>) sort strictly lower than the final release and are excluded by default ranges unless explicitly matched.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ gridColumn: '1 / -1' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <MathFormula
                    tex={'\\text{Constraint}(P) = \\bigcap_{e \\in \\text{inEdges}(P)} I_e, \\qquad \\text{Valid}(v) \\iff v \\in \\text{Constraint}(P)'}
                    display
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                    Where <MathFormula tex="P" /> is a package, <MathFormula tex="\text{inEdges}(P)" /> are all incoming
                    dependency edges, <MathFormula tex="I_e" /> is the allowed version interval on edge{' '}
                    <MathFormula tex="e" />, and <MathFormula tex="v" /> is a candidate version (e.g.,{' '}
                    <MathFormula tex="[1.4,2.0) \cap [1.5,1.6) = [1.5,1.6)" />).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk left-to-right across the two cards: the left card shows <strong>Caret (<code>^</code>)</strong>{' '}
                locking the leftmost non-zero digit—<code>^1.2.3</code> allows minor/patch bumps up to <code>2.0.0</code>,
                whereas <code>^0.2.3</code> shrinks to <code>[0.2.3, 0.3.0)</code> because <code>0.x</code> releases are
                unstable! The right card shows <strong>Tilde (<code>~</code>)</strong> locking the minor version and
                pre-release tags sorting below final releases.
              </p>
              <p>
                Every human specifier (<code>^</code>, <code>~</code>, <code>&gt;=1.4,&lt;2</code>, or Python{' '}
                <code>~=3.10</code>) compiles into an interval <MathFormula tex="I_e" />, and a valid version{' '}
                <MathFormula tex="v" /> for package <MathFormula tex="P" /> must lie inside the intersection of all
                incoming constraints <MathFormula tex="\text{inEdges}(P)" />.
              </p>
              <Callout kind="pitfall" title="Pre-Release & Zero-Major Surprises">
                <p>
                  In Python PEP 440, <code>~=1.2.3</code> equals <code>&gt;=1.2.3, ==1.2.*</code> (same as SemVer tilde <code>~1.2.3</code>, NOT caret <code>^1.2.3</code>!),
                  while <code>~=1.2</code> equals <code>&gt;=1.2, ==1.*</code>. Confusing PEP 440 <code>~=</code> with npm <code>^</code> frequently causes unexpected major/minor jumps.
                </p>
              </Callout>
            </div>
          ),
        },
        {
          id: 'diamond-dependency-and-backtracking-explosion',
          title: 'Diamond Dependencies & Naive Backtracking Explosion',
          subtitle: 'When an ecosystem enforces one version per package name in the runtime namespace, diamonds become global constraints.',
          tag: 'Graph Conflict',
          fragments: 1,
          takeaway: 'With n packages each offering v releases, naive chronological backtracking explores up to O(v^n) branches when a conflict stems from an early choice.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <DiamondDependencySvg />
              </Fragment>
              <Fragment index={1}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.82rem' }}>
                  <div>
                    <strong>Why Naive Backtracking Explodes:</strong> Suppose <code>A 2.0</code> clashes with <code>Z 1.0</code>, and between them sit 10 unrelated packages{' '}
                    <code>B..K</code> each with 50 patch versions. A chronological DFS tries all{' '}
                    <span className="mono">50¹⁰ ≈ 9.7 × 10¹⁶</span> combinations of <code>B..K</code> before backtracking up to <code>A</code>!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Look at both diamond graphs side by side. On the green left diamond, <code>app 1.0.0</code> depends on{' '}
                <code>web</code> (asking for <code>http ^1.4</code>, i.e., <code>[1.4, 2.0)</code>) and{' '}
                <code>auth</code> (asking for <code>http ~1.5.0</code>, i.e., <code>[1.5, 1.6)</code>). Intersecting
                those two intervals yields <code>[1.5, 1.6)</code>, so picking <code>http 1.5.3</code> satisfies both!
              </p>
              <p>
                Now look at the red right diamond: <code>web</code> demands <code>[2.0, 3.0)</code> while{' '}
                <code>auth</code> demands <code>[1.0, 2.0)</code>—an empty intersection (<MathFormula tex="\emptyset" />).
                Python (<code>sys.modules</code>), Go, Rust (same major semver crate in public API), and C/C++ (single global ELF symbol namespace) cannot easily load two arbitrary versions of the same package simultaneously without symbol collisions or type-identity mismatches.
              </p>
              <p>
                Under this <strong>single-version-per-package invariant</strong>, chronological backtracking (trying every patch version of 10 unrelated packages <code>B..K</code> before noticing <code>A</code> and <code>Z</code> clash) explodes exponentially (<MathFormula tex="50^{10}" /> branches).
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'np-completeness-3sat-reduction',
      number: '4.1.2',
      title: 'Formal Theory: 3-SAT Reduction & NP-Completeness',
      depth: 'mechanism',
      summary:
        'Prove that general package dependency resolution with version ranges is NP-complete by constructing a polynomial-time reduction from 3-SAT.',
      prerequisites: ['Section 4.1.1 (SemVer Ranges & Diamond Graphs)'],
      terms: ['3-SAT', 'NP-completeness', 'gadget construction', 'satisfiability', 'decision problem'],
      slides: [
        {
          id: 'what-3sat-and-reduction-mean',
          title: 'Intuition: Why Version Solving Is Just as Hard as 3-SAT',
          subtitle: 'Define Boolean 3-SAT, NP-completeness, and polynomial reduction before the formal proof.',
          tag: 'Theory Primer',
          fragments: 1,
          takeaway: 'In 3-SAT, each Boolean variable must be consistently True or False across clauses of 3 literals; modeling True/False as versions 1.0/2.0 of a single-version package lets dependency graphs encode arbitrary 3-SAT puzzles.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    What Is 3-SAT &amp; NP-Completeness?
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>3-SAT:</strong> Given <MathFormula tex="n" /> Boolean variables (<MathFormula tex="x_1, x_2, \dots" />)
                      and <MathFormula tex="m" /> clauses of 3 literals like{' '}
                      <MathFormula tex="(x_1 \lor \neg x_2 \lor x_3)" />, can we assign True/False so every clause has
                      at least one true literal?
                    </li>
                    <li>
                      <strong>NP-complete:</strong> Checking a proposed answer is fast (polynomial time), but no known
                      algorithm finds an answer faster than exponential worst-case time.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    The Reduction Idea (Polynomial Translation)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Variable gadget:</strong> Package <code>X₁</code> has two versions: <code>1.0</code> (= True)
                      and <code>2.0</code> (= False). Single-version uniqueness guarantees <code>X₁</code> cannot be both!
                    </li>
                    <li>
                      <strong>Clause gadget:</strong> Clause <code>C₁ = (x₁ ∨ ¬x₂ ∨ x₃)</code> becomes package{' '}
                      <code>C₁</code> with versions <code>1.0, 2.0, 3.0</code>—picking one satisfies one literal!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['3-SAT', 'NP-completeness', 'polynomial reduction', 'gadget'],
          notes: (
            <>
              <p>
                Why did naive dependency backtracking explode to <MathFormula tex="50^{10}" /> steps in Section 4.1.1? Is
                there a clever linear-time algorithm waiting to be discovered—or is version resolution{' '}
                <em>fundamentally</em> hard in the worst case?
              </p>
              <p>
                Look at the two cards: <strong>3-SAT</strong> is the canonical NP-complete puzzle where Boolean choices
                interact globally. If we can translate any 3-SAT formula quickly into packages and version ranges (right
                card), then any fast dependency solver could immediately solve 3-SAT too—proving version resolution is
                NP-complete! Follow the 4-step proof on the next slide.
              </p>
            </>
          ),
        },
        {
          id: 'three-sat-to-package-resolution-derivation',
          title: 'Polynomial-Time Reduction: 3-SAT ≤ₚ Package Version Resolution',
          subtitle: 'Every Boolean formula in 3-CNF translates linearly into packages, versions, and single-version dependencies.',
          tag: 'Complexity Proof',
          takeaway: 'Because 3-SAT reduces in O(V + C) packages to single-version dependency resolution (and verification is O(E)), version solving is NP-complete.',
          visual: (
            <Derivation
              title="3-SAT to Package Dependency Resolution Reduction (Cox / Mancinelli et al.)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Encode each Boolean variable xᵢ as a package Xᵢ',
                  tex: '\\text{Pkg}(X_i) \\text{ has two versions: } \\{1.0 \\; (x_i = \\text{True}), \\; 2.0 \\; (x_i = \\text{False})\\}',
                  note: 'Because at most one version of Xᵢ can be installed, any valid install graph assigns each variable a consistent truth value.',
                },
                {
                  label: '2. Encode each 3-CNF clause Cⱼ = (ℓ₁ ∨ ℓ₂ ∨ ℓ₃) as a selector package Cⱼ',
                  tex: '\\text{Pkg}(C_j) \\text{ has three versions } \\{1.0, 2.0, 3.0\\}: \\; C_j@k \\to \\text{Req}(\\ell_k)',
                  note: 'Version k.0 of package Cⱼ depends on the version of Xᵢ corresponding to literal ℓ_k (1.0 for positive xᵢ, 2.0 for ¬xᵢ).',
                },
                {
                  label: '3. Anchor the Root package to require every clause package',
                  tex: '\\text{Root}@1.0 \\to \\bigwedge_{j=1}^{m} C_j \\in [1.0, 3.0], \\quad \\forall i:\\; \\text{conflict}(X_i@1.0, X_i@2.0)',
                  note: 'Root must install one version of every Cⱼ (satisfying at least one literal per clause) without ever picking both Xᵢ@1.0 and Xᵢ@2.0.',
                },
                {
                  label: '4. Equivalence & Membership in NP',
                  tex: '\\Phi \\text{ is 3-SAT satisfiable} \\iff \\exists \\text{ valid install } S \\supseteq \\{\\text{Root}@1.0\\}',
                  note: 'Reduction uses O(n + m) packages and O(m) edges; checking a candidate lockfile S takes polynomial O(|E|) time → NP-complete!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                This classical reduction (formalized by Mancinelli et al., <em>ASE 2006</em>, for Linux RPM/DEB distributions and popularized in package-manager engineering by Russ Cox) explains why <strong>no solver can guarantee polynomial worst-case runtime on arbitrary package metadata</strong> unless P = NP.
              </p>
              <Callout kind="invariant" title="Practical Consequence for Tooling Engineers">
                <p>
                  Because worst-case exponential blowups are mathematically inherent to arbitrary constraints, modern resolvers compete on <strong>conflict learning</strong> (pruning dead subtrees exponentially faster via CDCL/PubGrub) and <strong>metadata latency</strong> (avoiding thousands of HTTP round-trips during search).
                </p>
              </Callout>
            </div>
          ),
        },
        {
          id: 'check-3sat-and-semver',
          title: 'Retrieval Check: SemVer Ranges & NP-Completeness',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="A 3-SAT instance has clause C₁ = (x₁ ∨ ¬x₂ ∨ x₃). Using the gadget reduction where Xᵢ@1.0 = True and Xᵢ@2.0 = False, you encode C₁ as package C₁ with versions 1.0, 2.0, 3.0."
              prompt="Which dependency constraints on C₁@1.0, C₁@2.0, and C₁@3.0 faithfully enforce clause C₁, and why does a solver need single-version uniqueness?"
              options={[
                {
                  id: 'a',
                  label: 'All three versions depend on X₁@1.0, X₂@2.0, and X₃@1.0 simultaneously; uniqueness prevents infinite loops.',
                  detail: 'Conjunction inside every version',
                },
                {
                  id: 'b',
                  label: 'C₁@1.0→X₁@1.0, C₁@2.0→X₂@2.0, C₁@3.0→X₃@1.0; single-version uniqueness prevents installing both Xᵢ@1.0 and Xᵢ@2.0.',
                  detail: 'Disjunction across versions, consistency via single-version invariant',
                },
                {
                  id: 'c',
                  label: 'C₁@1.0 depends on X₁@2.0 and X₂@1.0; uniqueness is only needed to minimize disk usage.',
                  detail: 'Inverted polarity',
                },
                {
                  id: 'd',
                  label: 'SemVer caret ^1.0 automatically forces all three literals to be True at runtime.',
                  detail: 'Range operator misconception',
                },
              ]}
              correctId="b"
              explanation="Selecting exactly one version among C₁@{1.0, 2.0, 3.0} models the OR (∨) of the three literals, while the rule that no package Xᵢ can have both 1.0 (True) and 2.0 (False) installed simultaneously enforces Boolean variable consistency."
            />
          ),
          notes: (
            <p>
              Without the single-version invariant (for instance, if a runtime allows side-by-side duplicate versions of every package like nested <code>node_modules</code>), dependency resolution drops from NP-complete to trivial tree expansion—at the cost of memory bloat and broken singleton/type identity.
            </p>
          ),
        },
      ],
    },
  ],
};
