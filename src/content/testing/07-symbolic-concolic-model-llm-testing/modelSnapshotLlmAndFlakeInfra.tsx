import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { SymbolicModelTestingLab } from './labs/SymbolicModelTestingLab';

const MBT_HYPOTHESIS_PYTHON = `from collections import OrderedDict
from hypothesis.stateful import RuleBasedStateMachine, rule, precondition
import hypothesis.strategies as st

class LruCacheModel(RuleBasedStateMachine):
    def __init__(self):
        super().__init__()
        self.ref = OrderedDict()   # Simple, obviously-correct model
        self.sut = ProdLruCache(capacity=2)

    @rule(k=st.sampled_from(["a", "b", "c"]), v=st.integers(0, 99))
    def put_key(self, k, v):
        if k in self.ref:
            self.ref.move_to_end(k)
        self.ref[k] = v
        if len(self.ref) > 2:
            self.ref.popitem(last=False)
        self.sut.put(k, v)

    @precondition(lambda self: len(self.ref) > 0)
    @rule(k=st.sampled_from(["a", "b", "c"]))
    def get_key(self, k):
        expected = self.ref.get(k, None)
        if k in self.ref:
            self.ref.move_to_end(k)
        assert self.sut.get(k) == expected  # Step-by-step oracle!`;

function SnapshotGoldenPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Snapshot testing architecture showing canonical serializer and scrubber producing deterministic structural diffs versus fragile raw-dump anti-patterns"
    >
      <defs>
        <marker id="mbt-snap-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="804" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Snapshot / Golden File Mechanics: Canonicalization, Scrubbing &amp; Review Discipline
      </text>

      {/* Top pipeline */}
      <rect x="24" y="42" width="164" height="60" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="106" y="62" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. SUT Output
      </text>
      <text x="106" y="78" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        AST, SQL plan, IR,
      </text>
      <text x="106" y="91" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        or API JSON response
      </text>

      <line x1="188" y1="72" x2="216" y2="72" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#mbt-snap-arr)" />

      <rect x="220" y="42" width="190" height="60" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="315" y="62" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. Canonicalizer + Scrubber
      </text>
      <text x="315" y="78" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Sort map keys; normalize floats;
      </text>
      <text x="315" y="91" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        redact UUID, ptr, timestamp
      </text>

      <line x1="410" y1="72" x2="438" y2="72" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#mbt-snap-arr)" />

      <rect x="442" y="42" width="174" height="60" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="529" y="62" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        3. Structural .snap Diff
      </text>
      <text x="529" y="78" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Compare against Git-tracked
      </text>
      <text x="529" y="91" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        golden baseline (insta/jest)
      </text>

      <line x1="616" y1="72" x2="644" y2="72" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#mbt-snap-arr)" />

      <rect x="648" y="42" width="148" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="722" y="62" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4. Intentional Gate
      </text>
      <text x="722" y="78" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Code review diff before
      </text>
      <text x="722" y="91" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        --update / insta review
      </text>

      {/* Bottom comparison */}
      <rect x="24" y="116" width="376" height="74" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.3" />
      <text x="38" y="135" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        High-Signal Golden Files (Compact &amp; Deterministic)
      </text>
      <text x="38" y="153" fontSize="8.3" fill="var(--text)">
        • Compiler diagnostics, SQL EXPLAIN plans, serialized schemas
      </text>
      <text x="38" y="169" fontSize="8.3" fill="var(--text)">
        • Short (&lt; 80 lines), scrubbed, sorted diffs checked in PR review
      </text>

      <rect x="416" y="116" width="380" height="74" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="430" y="135" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Golden Drift Trap (Blind --update)
      </text>
      <text x="430" y="153" fontSize="8.3" fill="var(--text)">
        • 3,000-line raw DOM/HTML dumps reviewers rubber-stamp
      </text>
      <text x="430" y="169" fontSize="8.3" fill="var(--danger)">
        • Blindly running --update blesses a regression as new truth!
      </text>
    </svg>
  );
}

function LlmVerificationPyramidSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three-tier LLM and Data Pipeline Verification Pyramid: Deterministic Schema and Grounding Guardrails, Metamorphic Invariance Checks, and Calibrated Pairwise Rubric Judge"
    >
      <rect x="8" y="8" width="804" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        Testing Stochastic Data Pipelines &amp; LLM Features: 3-Layer Verification Stack
      </text>

      {/* Tier 1 */}
      <rect x="24" y="42" width="440" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="38" y="61" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Layer 1 (Fast / Deterministic): Schema, Tool Args &amp; Citation Grounding
      </text>
      <text x="38" y="78" fontSize="8.2" fill="var(--text-secondary)">
        JSON Schema / Pydantic types, SQL/pipeline null-rate bounds, ID exists in retrieved docs
      </text>

      {/* Tier 2 */}
      <rect x="24" y="98" width="440" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="38" y="117" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Layer 2 (Metamorphic): Invariance &amp; Consistency Checks
      </text>
      <text x="38" y="134" fontSize="8.2" fill="var(--text-secondary)">
        Paraphrase query, shuffle irrelevant context docs, check KS/PSI distribution drift &lt; eps
      </text>

      {/* Tier 3 */}
      <rect x="24" y="154" width="440" height="46" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="38" y="173" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Layer 3 (Semantic Eval): Calibrated Rubric &amp; Pairwise Judge
      </text>
      <text x="38" y="190" fontSize="8.2" fill="var(--text-secondary)">
        Position-swapped A/B judge calibrated against human golden labels (Cohen kappa &gt;= 0.8)
      </text>

      {/* Right panel: failure traps */}
      <rect x="480" y="42" width="316" height="158" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="494" y="61" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Common ML / LLM Testing Failure Modes
      </text>
      <text x="494" y="81" fontSize="8.3" fill="var(--text-secondary)">
        1. Exact-string assert on free text (flaky!)
      </text>
      <text x="494" y="99" fontSize="8.3" fill="var(--text-secondary)">
        2. Uncalibrated LLM judge (position/length bias)
      </text>
      <text x="494" y="117" fontSize="8.3" fill="var(--text-secondary)">
        3. Golden Eval Drift: silent upstream model or
      </text>
      <text x="506" y="132" fontSize="8.3" fill="var(--text-secondary)">
        embedding weight change shifts pass rates
      </text>
      <text x="494" y="151" fontSize="8.3" fill="var(--text-secondary)">
        4. Data pipeline backfill non-idempotence
      </text>
      <text x="494" y="174" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        Gate PRs on Layers 1-2; gate releases on Layer 3!
      </text>
    </svg>
  );
}

export const modelSnapshotLlmAndFlakeInfraTopic: Topic = {
  id: 'model-snapshot-llm-flake-infra',
  number: '5.2',
  title: 'Model-Based, Snapshot, ML/LLM Testing & Flaky Infrastructure',
  summary:
    'Model-Based Testing (MBT) state-machine equivalence oracles, canonical Snapshot / Golden File mechanics, testing stochastic Data Pipelines and LLM features with calibrated judges and invariance checks, statistical CI flake quarantine budgets, AI-assisted regression triage, and SymbolicModelTestingLab.',
  status: 'ready',
  sections: [
    {
      id: 'model-based-and-snapshot-testing',
      number: '5.2.1',
      title: 'Model-Based Testing (MBT) & Snapshot / Golden File Mechanics',
      depth: 'mechanism',
      summary:
        'Verify stateful systems using precondition-guarded abstract state machines (Hypothesis RuleBasedStateMachine, Mealy conformance) and lock structured outputs via deterministic canonical snapshots without brittle noise.',
      prerequisites: ['Section 5.1.2 (Symbolic & Concolic Execution)', 'Chapter 4 (Property-Based Testing)'],
      terms: [
        'Model-Based Testing (MBT)',
        'Labeled Transition System',
        'Precondition Guard',
        'Golden File Canonicalization',
        'Golden Drift',
      ],
      slides: [
        {
          id: 'mbt-state-machine-equivalence',
          title: 'Model-Based Testing (MBT): State-Machine Equivalence Oracles',
          subtitle: 'Generating valid multi-step command sequences against a simple reference model',
          tag: 'Mechanism · Section 5.2.1',
          fragments: 1,
          takeaway:
            'Model-Based Testing pairs an abstract transition model (S, s0, Sigma, delta) with precondition-guarded rules so random operation sequences uncover multi-step stateful bugs and shrink them to minimal command traces.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Stateful Model-Based Testing with Hypothesis RuleBasedStateMachine"
                  filename="test_lru_mbt.py"
                  language="python"
                  code={MBT_HYPOTHESIS_PYTHON}
                  steps={[
                    {
                      title: '1. Pair Simple Specification Model + Production SUT',
                      lines: [5, 8, 9],
                      explanation:
                        'Formalize the expected state machine as a tiny OrderedDict reference model alongside the real C++/Rust/Python production cache (capacity=2).',
                      tag: 'Model Init',
                    },
                    {
                      title: '2. Define Rules Driving Both State Machines',
                      lines: [11, 12, 18],
                      explanation:
                        'Every @rule emits an input action and applies the transition to both the reference model and the System Under Test (SUT).',
                      tag: 'Transition Step',
                    },
                    {
                      title: '3. Guard Invalid Transitions with @precondition',
                      lines: [20, 21],
                      explanation:
                        'Instead of discarding invalid steps mid-execution, preconditions ensure generated sequences stay within valid reachable model states.',
                      tag: 'Precondition',
                    },
                    {
                      title: '4. Assert Step-by-Step Observational Equivalence',
                      lines: [23, 24, 25, 26],
                      explanation:
                        'After every step, assert sut.get(k) == expected. When a sequence diverges, Hypothesis shrinks the command trace down to the shortest failing op list.',
                      tag: 'Equivalence Oracle',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="MBT Shrunk Counterexample Trace: Cache Evicts Hot Key on Missed MRU Promotion"
                  columns={['Component', 'State Value', 'Step Note']}
                  steps={[
                    {
                      label: '1. put("a",1), put("b",2)',
                      summary: 'Both reference OrderedDict and SUT hold {"a": 1, "b": 2} at full capacity=2.',
                      status: 'ok',
                      state: {
                        'Model (LRU->MRU)': '["a": 1, "b": 2]',
                        'SUT (LRU->MRU)': '["a": 1, "b": 2]',
                        'Oracle Check': 'PASS (states equivalent)',
                      },
                    },
                    {
                      label: '2. get("a") -> 1',
                      summary: 'Model promotes "a" to MRU; SUT returns 1 cleanly but forgets to relink "a" in its list!',
                      status: 'normal',
                      state: {
                        'Model (LRU->MRU)': '["b": 2, "a": 1]',
                        'SUT (LRU->MRU)': '["a": 1, "b": 2]  (stale order!)',
                        'Oracle Check': 'get("a") == 1 (bug hidden in internal state)',
                      },
                    },
                    {
                      label: '3. put("c",3) -> Evict',
                      summary: 'Model evicts "b"; SUT evicts "a"! Subsequent get("a") exposes the conformance break.',
                      status: 'fault',
                      state: {
                        'Model (LRU->MRU)': '["a": 1, "c": 3]',
                        'SUT (LRU->MRU)': '["b": 2, "c": 3]',
                        'Oracle Check': 'FAIL: get("a") -> Model=1, SUT=None',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace both the Python <code>LruCacheModel</code> code and the 3-step <code>StateTrace</code> below it.
                After <code>put(&quot;a&quot;, 1)</code> and <code>put(&quot;b&quot;, 2)</code>, both the simple{' '}
                <code>OrderedDict</code> model and the production cache hold <code>[&quot;a&quot;, &quot;b&quot;]</code>.
                At Step 2, <code>get(&quot;a&quot;)</code> returns <code>1</code> cleanly—so a single-step check passes!
                Yet the production cache forgot to move <code>&quot;a&quot;</code> to the Most Recently Used (MRU) end.
                Only at Step 3 (<code>put(&quot;c&quot;, 3)</code>) does the SUT evict the wrong key (<code>&quot;a&quot;</code>{' '}
                instead of <code>&quot;b&quot;</code>), exposing the multi-step conformance bug.
              </p>
              <p>
                Formally, MBT treats both the specification and SUT as Mealy machines / I/O Labeled Transition Systems{' '}
                <MathFormula tex="(S, s_0, \Sigma, \delta, \lambda)" /> and searches for an input word{' '}
                <MathFormula tex="w \in \Sigma^*" /> where observable output sequences diverge:{' '}
                <MathFormula tex="\lambda_{\text{SUT}}(w) \neq \lambda_{\text{model}}(w)" />.
              </p>
              <Callout kind="production" title="From Single-Node Caches to TLA+ Trace Validation">
                At distributed scale, teams check TLA+ invariants over sampled implementation logs (<em>trace validation</em>
                ) or run stateful MBT in Rust (<code>proptest-state-machine</code>) and Erlang/Elixir (<code>PropEr</code>
                ).
              </Callout>
            </>
          ),
        },
        {
          id: 'snapshot-golden-file-mechanics',
          title: 'Snapshot / Golden File Testing Mechanics & Preventing Drift',
          subtitle: 'Deterministic canonicalizers, volatile scrubbers, and avoiding the blind --update trap',
          tag: 'Internals · Section 5.2.1',
          fragments: 2,
          takeaway:
            'Snapshot testing locks complex structured outputs (ASTs, SQL plans, error diagnostics) only when outputs are deterministically canonicalized, volatile entropy is scrubbed, and diffs remain small enough for genuine PR review.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <SnapshotGoldenPipelineSvg />
              </Fragment>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Canonicalization Rules (Zero False Diffs)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Sort unordered collections:</strong> HashMaps and Sets iterate in salted random order
                        (Rust <code>SipHash</code>, Python random seed). Always sort keys before serialization.
                      </li>
                      <li>
                        <strong>Scrub volatile fields:</strong> Replace UUIDs, memory addresses, durations, and
                        timestamps with deterministic placeholders (<code>&lt;UUID_1&gt;</code>, <code>&lt;TS&gt;</code>).
                      </li>
                      <li>
                        <strong>Normalize floats &amp; paths:</strong> Round IEEE-754 floats within explicit tolerance
                        and strip host-specific absolute workspace paths.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      When Snapshots Fail vs. Model Oracles
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Snapshots test <strong>regression stability</strong>, not correctness—if your code had a bug when
                      the snapshot was first generated, the golden file preserves that bug forever! Keep snapshots
                      compact (&lt; 80 lines) on human-readable artifacts (Rust <code>insta</code> inline snapshots,
                      compiler ASTs, SQL <code>EXPLAIN</code> plans), and never commit 5,000-line serialized UI trees.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the four pipeline stages of <code>SnapshotGoldenPipelineSvg</code> from left to right. First,
                capture structured output (such as a compiler AST, SQL <code>EXPLAIN</code> plan, or JSON response).
                Second, pass it through a <strong>Canonicalizer + Scrubber</strong> that sorts hash-map keys (avoiding
                randomized hash iteration) and replaces timestamps or UUIDs with stable placeholders. Third, diff
                byte-for-byte against a Git-tracked <code>.snap</code> baseline. Fourth—and most importantly—keep diffs
                compact (&lt; 80 lines) so human PR reviewers verify every change rather than blindly running{' '}
                <code>--update</code> and locking regressions into the golden file. (Chapter 6 dives deeper into the
                canonicalizer implementation.)
              </p>
            </>
          ),
        },
        {
          id: 'check-mbt-and-snapshots',
          title: 'Diagnostic Check: MBT Preconditions & Golden Snapshot Hygiene',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Effective MBT uses @precondition guards to keep generated command traces within valid states, while effective snapshots canonicalize unordered data and scrub timestamps before human diff review.',
          visual: (
            <CheckQuestion
              scenario="A team replaces hand-written API serializer tests with golden snapshot files. Within two weeks, PRs frequently fail on CI with 400-line diffs showing reordered JSON keys and millisecond timestamps—so engineers routinely run `jest -u` (--update) without reading the diffs."
              prompt="Which two changes directly cure both the spurious CI failures AND the silent regression risk?"
              options={[
                {
                  id: 'a',
                  label: 'Add `retries: 5` to snapshot tests and commit `.snap` files into `.gitignore`',
                  detail: 'Retrying deterministic timestamp/key-order mismatches wastes time, and ignoring `.snap` files disables regression checks altogether.',
                },
                {
                  id: 'b',
                  label: 'Canonicalize key order + scrub timestamps/UUIDs into deterministic placeholders, and break large dumps into small semantic snapshots reviewed in PRs',
                  detail:
                    'Canonicalization eliminates spurious diffs while compact semantic diffs ensure reviewers inspect real changes instead of blindly running `--update`.',
                },
                {
                  id: 'c',
                  label: 'Run `jest -u` automatically inside the CI merge queue before merging every PR',
                  detail: 'Auto-updating snapshots in CI permanently turns every regression into the new baseline.',
                },
                {
                  id: 'd',
                  label: 'Switch from snapshot tests to random string fuzzing without an oracle',
                  detail: 'Fuzzing without an oracle only detects crashes, not silent JSON schema or field regressions.',
                },
              ]}
              correctId="b"
              explanation="Golden snapshots fail teams when un-scrubbed entropy and giant diffs train developers to blindly run `--update`. Sorting keys, redacting volatile fields, and keeping snapshots small and human-reviewable restores signal."
            />
          ),
          notes: (
            <p>
              In Rust, <code>cargo-insta</code> enforces an explicit interactive <code>cargo insta review</code> workflow
              specifically to prevent blind batch-updating of snapshots.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ml-llm-pipelines-and-flake-quarantine',
      number: '5.2.2',
      title: 'Testing Data Pipelines, LLM Features & Flaky Infrastructure at Scale',
      depth: 'sota',
      summary:
        'Verify stochastic data pipelines and LLM features via deterministic schema/grounding contracts, metamorphic invariance, and calibrated rubric judges; control CI flake amplification with binomial quarantine SLAs; and integrate AI-assisted regression triage and SymbolicModelTestingLab.',
      prerequisites: ['Section 5.2.1 (MBT & Golden Snapshots)'],
      terms: [
        'LLM-as-a-Judge Calibration',
        'Metamorphic Invariance',
        'Golden Dataset Drift',
        'Flaky Test Quarantine',
        'Statistical Retry Budget',
      ],
      slides: [
        {
          id: 'testing-data-pipelines-and-llm-features',
          title: 'Testing Data Pipelines & LLM-Powered Features',
          subtitle: 'Separating deterministic guardrails from invariance checks and calibrated semantic judges',
          tag: 'Deep Trade-Offs · Section 5.2.2',
          fragments: 2,
          takeaway:
            'Never assert exact phrasing on stochastic LLM outputs: verify deterministic schemas, tool arguments, and citation grounding first, apply metamorphic invariance checks second, and gate releases with a bias-mitigated, human-calibrated judge.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <LlmVerificationPyramidSvg />
              </Fragment>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Data Pipeline Contracts &amp; Drift Checks
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Schema &amp; Row-Level Invariants:</strong> Assert non-null rates, primary-key uniqueness,
                        referential integrity, and non-negative totals on synthetic + shadow production slices (
                        <code>dbt</code> tests / Great Expectations).
                      </li>
                      <li>
                        <strong>Idempotent Backfills:</strong> Re-running an ETL partition twice for{' '}
                        <code>date = D</code> must yield identical row counts and aggregates (Chapter 4 idempotence!).
                      </li>
                      <li>
                        <strong>Distribution Drift Bounds:</strong> Track Population Stability Index (PSI) or KS-statistic
                        between training/golden distributions and live feature tables.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      LLM Rubric Calibration &amp; Golden Drift
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Calibrate the Judge:</strong> Measure agreement (Cohen&apos;s <MathFormula tex="\kappa" />{' '}
                        or F1) between your LLM-as-a-Judge rubric and a 100–300 item human-labeled golden calibration set;
                        swap <code>(A, B)</code> vs. <code>(B, A)</code> order in pairwise evals to cancel position bias.
                      </li>
                      <li>
                        <strong>Invariance &amp; Grounding:</strong> Perturb prompt formatting or shuffle retrieved chunks
                        and assert stable classification; verify every cited doc ID exists in the retrieval context.
                      </li>
                      <li>
                        <strong>Golden Drift Monitoring:</strong> Pin eval snapshots to model versions and re-baseline
                        deliberately when model weights or system prompts upgrade.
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
                Read the 3-layer pyramid in <code>LlmVerificationPyramidSvg</code> from top to bottom:
              </p>
              <ul>
                <li>
                  <strong>Layer 1 (Deterministic Contracts — run on every PR):</strong> Validate JSON schemas, tool-call
                  argument types, database pipeline null-rate bounds, and that every cited document ID actually appeared
                  in retrieved context.
                </li>
                <li>
                  <strong>Layer 2 (Metamorphic &amp; Drift Checks):</strong> Shuffle irrelevant retrieved chunks or
                  paraphrase prompts and verify classification stability; monitor feature-table drift with{' '}
                  <strong>Population Stability Index (PSI)</strong> or the <strong>Kolmogorov–Smirnov (KS)</strong>{' '}
                  distribution test.
                </li>
                <li>
                  <strong>Layer 3 (Calibrated Judge — run asynchronously on releases):</strong> Swap pair order{' '}
                  <code>(A, B)</code> vs. <code>(B, A)</code> to cancel position bias and measure inter-rater agreement
                  (<strong>Cohen&apos;s <MathFormula tex="\kappa \ge 0.8" /></strong>) against a human-labeled golden set.
                </li>
              </ul>
              <Callout kind="pitfall" title="Self-Grading Bias & Latency Cost">
                Using the exact same model family/prompt style as both generator and judge creates correlated blind spots
                (length bias, verbosity preference, self-preference). Keep fast deterministic checks (Layer 1) on every PR,
                and run full calibrated rubric suites (Layer 3) asynchronously on prompt/model changes.
              </Callout>
            </>
          ),
        },
        {
          id: 'flaky-test-quarantine-and-retry-budgets',
          title: 'Flaky Test Infrastructure at Scale: Quarantine & Statistical Retry Budgets',
          subtitle: 'Why 0.2% per-test flake destroys a 1,000-test suite—and why blind retries mask real bugs',
          tag: 'Staff App · Section 5.2.2',
          fragments: 2,
          takeaway:
            'Even a tiny 0.2% per-test flake rate causes ~86.5% of 1,000-test PR builds to fail spuriously; large CI fleets replace blind retries with automated binomial quarantine lanes, owner SLAs, and clean-streak promotion.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={0}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Suite Flake Amplification Math
                    </div>
                    <Derivation
                      title="Why Small Flake Rates Blow Up Large Suites"
                      revealAllByDefault={false}
                      steps={[
                        {
                          label: 'Single-Test Flake Rate',
                          tex: 'p = 0.002 \\; (0.2\\% \\text{ transient failure})',
                          note: 'Looks harmless in isolation—passes 998 out of 1,000 local runs.',
                        },
                        {
                          label: 'Suite-Wide Spurious Red Build',
                          tex: 'P(\\text{red}) = 1 - (1 - 0.002)^{1000} \\approx 86.49\\%',
                          note: 'At N = 1,000 independent tests per PR, nearly 7 out of 8 builds fail on 0 retries!',
                        },
                        {
                          label: 'The Blind Retry Masking Trap',
                          tex: 'P(\\text{false green after } k \\text{ retries}) = 1 - (1 - q)^k',
                          note: 'If a real concurrency bug fails with probability q = 0.50, 3 blind retries turn a real bug into a green build 87.5% of the time!',
                        },
                      ]}
                    />
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Production Quarantine State Machine
                    </div>
                    <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li>
                        <strong>Detect Flake Transition:</strong> Same commit SHA passes on retry or fails intermittently
                        across a rolling window (e.g., <MathFormula tex="\ge 2" /> flake events in 50 main-branch runs).
                      </li>
                      <li>
                        <strong>Auto-Quarantine + Budgeted Retry:</strong> Move test out of the PR merge-blocking path
                        into a non-blocking <em>quarantine lane</em> that still executes on every commit to gather stack
                        traces, while auto-filing an owner ticket with a 7-day SLA.
                      </li>
                      <li>
                        <strong>Clean-Streak Promotion:</strong> Only un-quarantine after{' '}
                        <MathFormula tex="M = 100" /> consecutive clean passes (so{' '}
                        <MathFormula tex="(1 - p)^{100} < 0.05 \implies p < 3\%" /> confidence bound).
                      </li>
                    </ol>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2} focusMode="highlight">
                <Callout kind="production" title="Distinguish Infrastructure Flakes from Nondeterministic Code">
                  Separate runner/network blips (container pull 503, OOM kill) from test-code flakes (async race, leaked
                  global state). Never let a blanket <code>--reruns=3</code> mask a failing unit test on PRs; track{' '}
                  <em>retry-burn CPU hours</em> and <em>quarantine queue depth</em> as top-level Developer Productivity
                  SLIs.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the binomial derivation on the left and the quarantine state machine on the right. A{' '}
                <code>0.2%</code> per-test flake rate looks tiny locally, yet across <MathFormula tex="N = 1{,}000" />{' '}
                tests on a PR build, the chance of at least one spurious failure jumps to{' '}
                <MathFormula tex="1 - (1 - 0.002)^{1000} \approx 86.5\%" />! Worse, slapping 3 blind retries onto the
                suite turns a real 50% concurrency race into a green build{' '}
                <MathFormula tex="1 - (1 - 0.5)^3 = 87.5\%" /> of the time. Instead, move confirmed flakes into a
                non-blocking quarantine lane with an owner 7-day SLA and require <MathFormula tex="M = 100" /> clean runs
                before promotion. Chapter 6 shows how Deterministic Simulation Testing eliminates async/clock flakes at
                the source, and Chapter 7 covers Speculative Merge Queues.
              </p>
            </>
          ),
        },
        {
          id: 'sota-ai-regression-triage-and-staff-pipeline',
          title: '2024–2026 SOTA: AI-Assisted Regression Triage & Staff Verification Pipeline',
          subtitle: 'Failure clustering + deterministic git-bisect, and uniting Chapters 4–5 in production',
          tag: 'SOTA & Staff App · Section 5.2.2',
          fragments: 2,
          takeaway:
            '2024–2026 CI platforms cluster hundreds of failing tests by stack-trace embeddings and build-graph deltas, then verify LLM root-cause hypotheses deterministically via git-bisect, concolic seeds, or Kani proofs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      AI-Assisted Regression Triage (2024–2026)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      When a bad commit breaks 350 downstream tests across a monorepo, triage engines normalize stack
                      traces, cluster failures by normalized exception signatures, and prompt an LLM with only the
                      touched Bazel dependency targets + recent git diffs to rank the top-1 culprit PR. Crucially, the
                      CI system validates the hypothesis deterministically via automated <code>git bisect</code> or
                      targeted re-execution—never reverting or approving code on unverified LLM prose.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Staff Hybrid Verification Architecture
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Pre-Merge Fast Gate:</strong> Unit + PBT + MBT + Layer 1/2 LLM Schema/Invariance checks
                        + <code>cargo insta</code> canonical snapshots.
                      </li>
                      <li>
                        <strong>Nightly Deep Verification:</strong> Continuous <code>AFL++</code> + <code>SymCC</code>{' '}
                        concolic seed sync, Rust <code>Kani</code>/<code>MIRI</code> harnesses, and Layer 3 calibrated
                        judge evals.
                      </li>
                      <li>
                        <strong>Fleet Health:</strong> Binomial flake detector + quarantine lane keeping PR false-red
                        rate below 1%.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2} focusMode="highlight">
                <Callout kind="invariant" title="Deterministic Verification Always Owns the Merge Gate">
                  Whether generating unit tests (Chapter 1), synthesizing fuzz harnesses (Chapter 4), or triaging
                  regressions (Chapter 5), AI accelerates search and triage—while deterministic compilers, SMT solvers,
                  coverage bitmaps, and calibrated statistical gates decide truth.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare both halves of the Staff synthesis slide: on the left, 2024–2026 AI triage engines cluster
                hundreds of failing CI tests by normalized stack-trace signatures, prompt an LLM with only the changed
                build-graph targets and recent diffs, and then verify the top-1 suspect commit deterministically using{' '}
                <code>git bisect</code>. On the right, a mature verification pipeline pairs fast pre-merge checks
                (Unit, PBT, MBT, Layer 1/2 LLM contracts, canonical snapshots) with deep nightly jobs (
                <code>AFL++</code> + <code>SymCC</code>, <code>Kani</code>/<code>MIRI</code>, calibrated LLM judges) and
                quarantine governance. Next up: explore all four workflows hands-on in{' '}
                <code>SymbolicModelTestingLab</code> before moving to Chapter 6.
              </p>
            </>
          ),
        },
        {
          id: 'lab-symbolic-model-llm-testing',
          title: 'Interactive Lab: Symbolic / Concolic, MBT, LLM Eval & Flake Quarantine',
          subtitle: 'Predict–Observe–Explain (POE) explorer across SymCC + AFL++, Path Explosion, MBT + Snapshots, and Flake Quarantine Math',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Predict each solver, state-machine, or statistical outcome at Step 0 before stepping through path constraints, aliasing concretization, MBT counterexample shrinking, and binomial flake math.',
          visual: <SymbolicModelTestingLab />,
          notes: (
            <>
              <p>
                Walk through all four presets in <code>SymbolicModelTestingLab</code> using the{' '}
                <strong>Predict → Observe → Explain</strong> workflow:
              </p>
              <ol>
                <li>
                  <strong>Concolic + AFL++ Sync:</strong> Watch <code>SymCC</code> solve <code>magic == 0xDEADBEEF</code>{' '}
                  via Z3 and feed the witness seed back into <code>AFL++</code>&apos;s queue.
                </li>
                <li>
                  <strong>Explosion &amp; Aliasing:</strong> Observe <MathFormula tex="2^{20}" /> state forks and{' '}
                  <code>buf[sym_i]</code> SMT array blowup mitigated by concretization and <code>Kani</code> unwind
                  bounds.
                </li>
                <li>
                  <strong>MBT &amp; Golden Snapshots:</strong> Catch an LRU eviction bug via{' '}
                  <code>RuleBasedStateMachine</code> and canonicalize volatile snapshot fields.
                </li>
                <li>
                  <strong>LLM Eval &amp; Flake Math:</strong> Contrast 3-layer LLM eval gates against the{' '}
                  <MathFormula tex="86.5\%" /> PR failure amplification of a <MathFormula tex="0.2\%" /> per-test flake
                  rate.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-llm-eval-and-flake-quarantine',
          title: 'Diagnostic Check: Calibrated LLM Evaluation & Flake Quarantine Math',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Stochastic LLM features need deterministic schema/grounding checks plus bias-swapped calibrated judges, while flaky suites need statistical quarantine lanes rather than blind retries that mask concurrency bugs.',
          visual: (
            <CheckQuestion
              scenario="A 1,200-test CI suite suffers from 25% spurious PR failures because 4 integration tests flake at p = 5% each. Simultaneously, a team ships an LLM RAG assistant tested only by asserting exact string equality against one hardcoded response and running an uncalibrated single-order LLM judge."
              prompt="Which remediation fixes both the CI reliability crisis and the LLM evaluation blind spots?"
              options={[
                {
                  id: 'a',
                  label: 'Set global `--retries=5` on all 1,200 tests and keep exact string equality for the RAG assistant',
                  detail:
                    'Global retries hide genuine non-deterministic race conditions across all 1,200 tests, and exact string matching breaks on valid LLM phrasing.',
                },
                {
                  id: 'b',
                  label: 'Delete the 4 flaky tests permanently and disable all LLM evaluations in CI',
                  detail: 'Blindly deleting tests leaves production unverified without fixing or tracking the root cause.',
                },
                {
                  id: 'c',
                  label: 'Ask the LLM generator model to self-score its own outputs 1-to-5 without any human golden labels',
                  detail: 'Self-grading without calibration introduces severe self-preference and position bias.',
                },
                {
                  id: 'd',
                  label: 'Move the 4 high-flake tests into a tracked quarantine lane with owner SLAs + clean-streak promotion, and test the LLM with JSON/citation checks, invariance perturbations, and a position-swapped judge calibrated against human goldens',
                  detail:
                    'Quarantine restores PR signal without masking races across the remaining 1,196 tests, while layered deterministic + calibrated evals handle stochastic LLM behavior.',
                },
              ]}
              correctId="d"
              explanation="Quarantining confirmed flaky tests isolates noisy targets with accountability and clean-streak promotion gates instead of masking real bugs with global retries. For LLMs, separating deterministic schema/grounding checks from invariance checks and a position-swapped judge calibrated against human-labeled goldens eliminates both phrasing brittleness and judge bias."
            />
          ),
          notes: (
            <p>
              Congratulations—you have completed Chapter 5! Proceed to Chapter 6 (Deterministic Simulation Testing,
              Golden Snapshots &amp; Chaos Engineering) to see how DST eliminates non-deterministic flakiness at the
              architecture level.
            </p>
          ),
        },
      ],
    },
  ],
};
