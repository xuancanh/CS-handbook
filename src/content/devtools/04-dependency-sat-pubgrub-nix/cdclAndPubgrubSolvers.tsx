import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart, SequenceDiagram, StateTrace } from '@/primitives';

export const cdclAndPubgrubSolversTopic: Topic = {
  id: 'cdcl-and-pubgrub-solvers',
  number: '4.2',
  title: 'CDCL vs. PubGrub Solvers, Unit Propagation & Ecosystem Scaling',
  summary:
    'Contrast Boolean CDCL SAT solvers with Natalie Weizenbaum’s PubGrub algorithm (Dart pub / Python uv), walk through incompatibility resolution and non-chronological backjumping, and compare MVS vs. maximal solving.',
  status: 'ready',
  sections: [
    {
      id: 'cdcl-vs-pubgrub-internals',
      number: '4.2.1',
      title: 'CDCL vs. PubGrub: Incompatibilities & Causal Explanations',
      depth: 'internals',
      summary:
        'How PubGrub lifts CDCL unit propagation and conflict-driven clause learning directly onto version-range intervals—avoiding SAT bit-blasting while generating human-readable causal proof trees.',
      prerequisites: ['Topic 4.1 (3-SAT Reduction)'],
      terms: ['CDCL', 'PubGrub', 'incompatibility', 'unit propagation', 'backjumping', '1-UIP'],
      slides: [
        {
          id: 'unit-propagation-and-backjumping-primer',
          title: 'How Modern Solvers Escape Exponential Loops: Propagation & Learning',
          subtitle: 'Define unit propagation, incompatibilities, decision levels, and backjumping before comparing CDCL and PubGrub.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Instead of guessing blindly and undoing one step at a time, modern solvers force implied choices immediately (unit propagation), record the root cause of every dead end (conflict learning), and jump straight past irrelevant packages (backjumping).',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Unit Propagation &amp; Decision Levels
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Decision Level:</strong> Counts how many guesses the solver has made so far (Level 0 = forced
                      by root manifest with zero guesses).
                    </li>
                    <li>
                      <strong>Unit Propagation:</strong> Whenever a rule has only <em>one</em> remaining way to stay
                      satisfied (e.g., <code>root</code> requires <code>web ^2.0</code>), the solver applies that
                      constraint immediately without guessing!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Conflict Learning &amp; Non-Chronological Backjumping
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Incompatibility / Learned Clause:</strong> A compact rule recording which combination of
                      versions caused a contradiction (e.g., <code>web ^2.0</code> clashes with <code>auth ^1.2</code>).
                    </li>
                    <li>
                      <strong>Backjumping:</strong> Jumping straight back to the decision level of the culprit package,
                      skipping all unrelated packages (<code>B..K</code>) in between!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['decision level', 'unit propagation', 'incompatibility', 'backjumping'],
          notes: (
            <>
              <p>
                Even though dependency solving is NP-complete in the worst case, modern package managers solve
                thousands of packages in milliseconds by borrowing two ideas from hardware verification SAT solvers.
              </p>
              <p>
                On the left card, <strong>unit propagation</strong> narrows domains deterministically before making any
                guesses (incrementing the <strong>decision level</strong> only when forced to pick a version). On the
                right card, when a conflict occurs, <strong>conflict learning</strong> records the exact pair of culprits
                and <strong>backjumps</strong> past unrelated intermediate choices.
              </p>
            </>
          ),
        },
        {
          id: 'cdcl-vs-pubgrub-architecture',
          title: 'Boolean CDCL vs. Interval-Native PubGrub',
          subtitle: 'Encoding every package version as a Boolean literal works (Conda/libsolv), but loses version-range structure when conflicts happen.',
          tag: 'Solver Architecture',
          fragments: 2,
          takeaway: 'CDCL converts (pkg, ver) pairs into flat SAT variables; PubGrub operates natively on `(pkg ∈ interval)` terms so a single learned incompatibility prunes entire version ranges and formats an English proof.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Boolean SAT / CDCL (e.g., libsolv, MiniSat)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      Creates one Boolean variable <span className="mono">x_{'{p,v}'}</span> per <code>(package, version)</code> plus an at-most-one cardinality clause{' '}
                      <span className="mono">¬x_{'{p,v₁}'} ∨ ¬x_{'{p,v₂}'}</span>.
                    </li>
                    <li>
                      Uses <strong>two-watched-literals</strong> for fast unit propagation and <strong>1-UIP</strong> (First Unique Implication Point) clause learning to backjump past dead levels.
                    </li>
                    <li>
                      <strong>Weakness:</strong> Optimization (prefer newest versions) requires iterative MaxSAT/pseudo-Boolean passes, and UNSAT cores produce unreadable raw clause IDs unless reconstructed separately.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    PubGrub (Dart pub, Python uv, pubgrub-rs)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      First-class object is an <strong>Incompatibility</strong>: a set of version-range terms like{' '}
                      <span className="mono">{'{web ∈ [2.0,3.0), not http ∈ [1.4,2.0)}'}</span> that cannot all hold.
                    </li>
                    <li>
                      Merges identical dependencies across adjacent versions (e.g. <code>web 2.0..2.9</code>) into <strong>one interval incompatibility</strong>—pruning 50 releases at once!
                    </li>
                    <li>
                      Every derived incompatibility stores pointers to its two parent incompatibilities, forming a DAG that walks top-down to print exact human explanations.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ gridColumn: '1 / -1' }}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.82rem' }}>
                  <div>
                    <strong>Why <code>uv</code> chose <code>pubgrub-rs</code>:</strong> Operating directly on SemVer/PEP-440 intervals avoids instantiating millions of Boolean clauses for PyPI packages with 200+ historical wheels and naturally picks newest compatible versions first during decision heuristics.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                PubGrub was designed by Natalie Weizenbaum for Dart’s <code>pub</code> package manager (2018) specifically to solve the two hardest UX failures of dependency solvers: exponential backtracking hangs and incomprehensible error messages.
              </p>
              <Callout kind="research" title="Resolution Rule in PubGrub">
                <p>
                  Given two incompatibilities <span className="mono">I₁ = {'{A, p ∈ R₁}'}</span> and{' '}
                  <span className="mono">I₂ = {'{B, not p ∈ R₂}'}</span> where <span className="mono">R₁ ⊆ R₂</span> (or overlapping Complement), resolving on package{' '}
                  <code>p</code> yields <span className="mono">I₃ = {'{A, B, p ∈ (R₁ \\ R₂)}'}</span>. When <span className="mono">R₁ \\ R₂ = ∅</span>, <code>p</code> disappears completely—producing a direct causal link between <code>A</code> and <code>B</code>!
                </p>
              </Callout>
            </div>
          ),
        },
        {
          id: 'pubgrub-state-trace-walkthrough',
          title: 'Step-by-Step PubGrub State Trace: Unit Propagation → Conflict Resolution',
          subtitle: 'Tracing decision levels, assignments, and learned incompatibilities until root unsatisfiability or clean solution.',
          tag: 'Algorithm Trace',
          visual: (
            <StateTrace
              title="PubGrub Solver State Machine (root → web ^2.0, auth ^1.2)"
              columns={['Package / Store', 'Constraint / Term', 'Solver Transition']}
              steps={[
                {
                  label: 'Init Root',
                  status: 'normal',
                  summary: 'Assert root 1.0.0 at decision level 0; register root dependency incompatibilities I₁ and I₂.',
                  state: {
                    'Decision Level': '0',
                    'root': '1.0.0 (root)',
                    'web': 'any',
                    'auth': 'any',
                    'http': 'any',
                    'Incompatibilities': 'I₁:{root, ¬web ^2.0}, I₂:{root, ¬auth ^1.2}',
                  },
                },
                {
                  label: 'Unit Propagate',
                  status: 'normal',
                  summary: 'I₁ and I₂ have only one unsatisfied term left → unit propagation immediately narrows web and auth.',
                  state: {
                    'Decision Level': '0',
                    'root': '1.0.0 (root)',
                    'web': '∈ [2.0.0, 3.0.0) [derived]',
                    'auth': '∈ [1.2.0, 2.0.0) [derived]',
                    'http': 'any',
                    'Incompatibilities': 'I₁, I₂ (0 guesses made)',
                  },
                },
                {
                  label: 'Decide web=2.4.0',
                  status: 'normal',
                  summary: 'Heuristic picks package with fewest versions or direct dep; selects newest web 2.4.0 at level 1, pulling in I₃.',
                  state: {
                    'Decision Level': '1',
                    'root': '1.0.0 (root)',
                    'web': '2.4.0 (decided @ L1)',
                    'auth': '∈ [1.2.0, 2.0.0)',
                    'http': '∈ [1.4.0, 2.0.0) [derived]',
                    'Incompatibilities': 'I₁, I₂, I₃:{web [2.0,3.0), ¬http [1.4,2.0)}',
                  },
                },
                {
                  label: 'Conflict @ auth=1.2.0',
                  status: 'fault',
                  summary: 'auth 1.2.0 adds I₄:{auth [1.2,2.0), ¬http <1.4}. http domain becomes [1.4,2.0) ∩ [1.0,1.4) = ∅!',
                  state: {
                    'Decision Level': '2',
                    'root': '1.0.0 (root)',
                    'web': '2.4.0 (@ L1)',
                    'auth': '1.2.0 (decided @ L2)',
                    'http': '∅ CONFLICT!',
                    'Incompatibilities': 'I₃, I₄ → resolve on http → I₅:{web ^2.0, auth ^1.2}',
                  },
                },
                {
                  label: 'Backjump & Prove UNSAT',
                  status: 'ok',
                  summary: 'Resolve I₅ with I₁ and I₂ to learn {root 1.0.0} at level 0 → halt immediately with readable explanation tree.',
                  state: {
                    'Decision Level': '0 (backjumped)',
                    'root': '⊥ (proved unsatisfiable)',
                    'web': 'pruned',
                    'auth': 'pruned',
                    'http': 'pruned',
                    'Incompatibilities': 'I₆:{root 1.0.0} ← derived from (I₅, I₁, I₂)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Walk through the five rows of the trace from top to bottom. At <strong>Init Root</strong> (Level 0), the
                solver registers root&apos;s two dependencies as incompatibilities <MathFormula tex="I_1, I_2" />. In{' '}
                <strong>Unit Propagate</strong>, because <code>root 1.0.0</code> is already locked,{' '}
                <MathFormula tex="I_1" /> and <MathFormula tex="I_2" /> immediately narrow <code>web</code> and{' '}
                <code>auth</code> with zero guesses!
              </p>
              <p>
                At <strong>Decide web=2.4.0</strong> (Level 1), the solver picks the newest <code>web</code>, which forces{' '}
                <code>http ∈ [1.4.0, 2.0.0)</code>. Then at <strong>Conflict @ auth=1.2.0</strong> (Level 2),{' '}
                <code>auth</code> demands <code>http &lt; 1.4</code>, collapsing <code>http</code> to empty{' '}
                <MathFormula tex="\emptyset" />. Notice that PubGrub never checks <code>web 2.3.0</code>,{' '}
                <code>web 2.2.0</code>, or <code>auth 1.2.1</code> because the dependency metadata for{' '}
                <code>web</code> already grouped the whole range <code>[2.0.0, 3.0.0)</code> in <code>I₃</code>—and in
                the final row it resolves <MathFormula tex="I_5" /> back to <code>I₆: &#123;root 1.0.0&#125;</code> at
                Level 0, proving UNSAT with an exact explanation tree.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'ecosystem-scaling-cliffs-and-mvs',
      number: '4.2.2',
      title: 'Ecosystem Scaling Cliffs: PyPI Metadata vs. MVS (Go)',
      depth: 'internals',
      summary:
        'Why Python dependency resolution used to take minutes (downloading full wheels just to read METADATA) and how PEP 658 + uv vs. Go Minimal Version Selection (MVS) trade off expressiveness for speed.',
      prerequisites: ['Section 4.2.1 (PubGrub Internals)'],
      terms: ['PEP 658', 'Requires-Dist', 'uv', 'Minimal Version Selection', 'MVS'],
      slides: [
        {
          id: 'pypi-metadata-cliff-and-uv-pipeline',
          title: 'The Real Bottleneck Isn’t Always CPU: PyPI Wheel Metadata Fetching',
          subtitle: 'Old pip downloaded multi-megabyte .whl or .tar.gz archives just to inspect dependencies; PEP 658 + range requests changed everything.',
          tag: 'Ecosystem I/O',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Metadata Discovery During Resolution: Legacy sdist/Wheel vs. uv + PEP 658"
                actors={[
                  { id: 'solver', label: 'Resolver', sublabel: 'PubGrub / pip' },
                  { id: 'pypi', label: 'PyPI Simple API', sublabel: 'JSON / HTML index' },
                  { id: 'cdn', label: 'Wheel CDN', sublabel: 'PEP 658 / Range' },
                ]}
                steps={[
                  {
                    from: 'solver',
                    to: 'pypi',
                    label: 'GET /simple/<pkg>/ (Accept: application/vnd.pypi.simple.v1+json)',
                    detail: 'Fetches available versions, wheel ABI tags, yanked flags, and PEP 658 core-metadata SHA-256 presence.',
                    cost: '1 RTT',
                  },
                  {
                    from: 'solver',
                    to: 'cdn',
                    label: 'PEP 658: GET <wheel>.whl.metadata (tiny ~2 KB text)',
                    detail: 'Reads Requires-Dist & Requires-Python directly without downloading a 500 MB PyTorch/CUDA wheel!',
                    cost: '~2 KB',
                  },
                  {
                    from: 'solver',
                    to: 'cdn',
                    label: 'Fallback: HTTP Range Request on ZIP End-of-Central-Directory',
                    detail: 'For registries lacking .metadata sidecars, uv fetches the last 16 KB of the .whl ZIP central directory, locates *.dist-info/METADATA, and fetches only that compressed entry.',
                    cost: '~16 KB',
                  },
                  {
                    from: 'cdn',
                    to: 'solver',
                    label: 'Legacy sdist trap: must execute setup.py / PEP 517 build!',
                    detail: 'Source tarballs (.tar.gz) with dynamic setup.py cannot expose static metadata—forcing isolated venv creation + C compiler probes mid-solve.',
                    cost: '1–30 s!',
                    kind: 'fault',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Even the fastest Rust PubGrub solver stalls if every version probe triggers a 400 MB wheel download or a Python subprocess running <code>setup.py egg_info</code>.
              </p>
              <Callout kind="production" title="Why Wheels + Static pyproject.toml Matter">
                <p>
                  Publishing pure wheels with static <code>[project.dependencies]</code> (PEP 621) and PEP 658 <code>.metadata</code> sidecars allows resolvers like <code>uv</code> to prefetch metadata speculatively in parallel async HTTP/2 pipelines before PubGrub even asks for older versions.
                </p>
              </Callout>
            </div>
          ),
        },
        {
          id: 'mvs-vs-maximal-sat-tradeoff',
          title: 'Alternative Paradigm: Go Minimal Version Selection (MVS) vs. Maximal SAT',
          subtitle: 'Go modules intentionally eliminate upper-bound version ranges and backtracking by selecting the oldest version satisfying all lower bounds.',
          tag: 'Design Trade-off',
          fragments: 1,
          takeaway: 'Go MVS runs in deterministic O(E) time with no lockfile needed for direct reproducibility, trading away upper bounds and automatic latest-patch upgrades.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Representative Cold-Cache Resolution Latency (150-Package Python/JS-Scale Graph)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Go MVS (local module graph)',
                      sublabel: 'O(V+E) topological max of lower bounds; zero backtracking',
                      value: 8,
                      displayValue: '~8 ms',
                      tone: 'ok',
                    },
                    {
                      label: 'uv (Rust PubGrub + PEP 658)',
                      sublabel: 'Prefetched metadata + interval incompatibilities',
                      value: 65,
                      displayValue: '~65 ms',
                      tone: 'accent',
                    },
                    {
                      label: 'pip resolvelib (cached wheels)',
                      sublabel: 'Python backtracking resolver, sequential probes',
                      value: 2400,
                      displayValue: '~2.4 s',
                      tone: 'warn',
                    },
                    {
                      label: 'Pathological uncached sdist backtracking',
                      sublabel: 'PEP 517 subprocess builds on legacy version sweep',
                      value: 45000,
                      displayValue: '45+ s',
                      tone: 'danger',
                    },
                  ]}
                  footnote="Illustrative cold-solve magnitudes across solver architectures; exact timings depend on registry RTT, cache state, and sdist build hooks."
                />
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>How MVS stays O(E):</strong> Under Russ Cox’s <em>Minimal Version Selection</em>, dependencies only state lower bounds (<code>require pkg v1.3.0</code>) and major breaking bumps must change the import path (<code>/v2</code>). The selected version of every package is simply{' '}
                  <span className="mono">max(all reachable lower bounds)</span>—making builds reproducible without solving SAT, at the cost of requiring explicit <code>go get -u</code> to adopt security patches.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the sharp architectural boundary: Go assumes <em>Import Compatibility Rule</em> (breaking changes require a new major module path suffix like <code>/v2</code>), so upper bounds like <code>&lt;2.0.0</code> are unnecessary. Without upper bounds, the constraint graph always has a unique canonical minimal solution!
              </p>
            </div>
          ),
        },
        {
          id: 'check-pubgrub-vs-mvs',
          title: 'Retrieval Check: PubGrub Backjumping & PEP 658',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="During a Python dependency solve, pkgA 2.0.0 through 2.9.0 all declare `Requires-Dist: urllib3 (<1.27)`, while pkgB 1.0.0 requires `urllib3 (>=2.0)`."
              prompt="How does PubGrub avoid testing pkgA 2.8.0, 2.7.0, ..., 2.0.0 one by one after discovering the conflict on pkgA 2.9.0?"
              options={[
                {
                  id: 'a',
                  label: 'It deletes urllib3 from the graph and switches to Minimal Version Selection.',
                  detail: 'MVS fallback misconception',
                },
                {
                  id: 'b',
                  label: 'It relies on npm-style flat hoisting to install both urllib3 1.26 and 2.0 side by side.',
                  detail: 'Python sys.modules cannot hoist two versions',
                },
                {
                  id: 'c',
                  label: 'It combines adjacent versions sharing the same dependency into an interval incompatibility {pkgA ∈ [2.0, 2.9], pkgB 1.0} and backjumps directly below 2.0.',
                  detail: 'Interval-level conflict learning',
                },
                {
                  id: 'd',
                  label: 'It disables unit propagation so that pkgB is solved in a separate OS process.',
                  detail: 'Incorrect solver mechanism',
                },
              ]}
              correctId="c"
              explanation="PubGrub tracks incompatibilities over version intervals rather than single versions. Because pkgA [2.0, 2.9] shares the exact incompatible urllib3 constraint, resolving against pkgB learns one interval incompatibility and backjumps past the entire 2.x branch."
            />
          ),
          notes: (
            <p>
              Interval coalescing plus conflict-driven backjumping is the key reason PubGrub solves conflicts in milliseconds where naive backtracking resolvers time out.
            </p>
          ),
        },
      ],
    },
  ],
};
