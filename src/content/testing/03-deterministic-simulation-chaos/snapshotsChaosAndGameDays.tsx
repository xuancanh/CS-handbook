import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { DeterministicSimTestLab } from './labs/DeterministicSimTestLab';

function GoldenSnapshotPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Golden snapshot testing pipeline showing System Under Test, deterministic canonicalizer and scrubber, diff against checked-in baseline, and human review gate"
    >
      <defs>
        <marker id="snap-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="24" y="29" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Golden Snapshot (Approval) Pipeline: Canonical Serialization, Redaction &amp; Diff Review
      </text>

      {/* Step 1 */}
      <rect x="22" y="42" width="166" height="68" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="105" y="63" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. System Under Test (SUT)
      </text>
      <text x="105" y="80" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Emits AST, JSON,
      </text>
      <text x="105" y="94" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        DOM, or SQL plan
      </text>

      <line x1="188" y1="76" x2="216" y2="76" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#snap-arr)" />

      {/* Step 2 */}
      <rect x="220" y="42" width="194" height="68" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="317" y="63" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. Canonicalizer + Scrubber
      </text>
      <text x="317" y="80" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Sort keys/sets; redact
      </text>
      <text x="317" y="94" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        UUIDs &amp; timestamps
      </text>

      <line x1="414" y1="76" x2="442" y2="76" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#snap-arr)" />

      {/* Step 3 */}
      <rect x="446" y="42" width="174" height="68" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="533" y="63" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        3. Diff vs. .snap File
      </text>
      <text x="533" y="80" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Byte-exact match against
      </text>
      <text x="533" y="94" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Git-committed golden file
      </text>

      <line x1="620" y1="76" x2="648" y2="76" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#snap-arr)" />

      {/* Step 4 */}
      <rect x="652" y="42" width="146" height="68" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="725" y="63" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4. Human Diff Gate
      </text>
      <text x="725" y="80" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Inspect diff before
      </text>
      <text x="725" y="94" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        running --update
      </text>

      {/* Bottom Comparison */}
      <rect x="22" y="126" width="380" height="82" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.3" />
      <text x="36" y="146" fontSize="10" fontWeight="700" fill="var(--ok)">
        High-Leverage Snapshot Targets
      </text>
      <text x="36" y="165" fontSize="9" fill="var(--text)">
        • Compiler Intermediate Representation (IR) &amp; error diagnostics
      </text>
      <text x="36" y="182" fontSize="9" fill="var(--text)">
        • Command-Line Interface (CLI) output, SQL plans &amp; serialized schemas
      </text>
      <text x="36" y="199" fontSize="8.8" fill="var(--text-secondary)">
        Compact, semantic diffs (&lt; 80 lines) reviewers actually read
      </text>

      <rect x="418" y="126" width="380" height="82" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.3" />
      <text x="432" y="146" fontSize="10" fontWeight="700" fill="var(--danger)">
        Snapshot Anti-Patterns (False Confidence)
      </text>
      <text x="432" y="165" fontSize="9" fill="var(--text)">
        • 3,000-line raw DOM / CSS dumps nobody inspects on PR
      </text>
      <text x="432" y="182" fontSize="9" fill="var(--text)">
        • Un-scrubbed clocks, random ports, or unsorted hash maps
      </text>
      <text x="432" y="199" fontSize="8.8" fill="var(--danger)">
        Blindly running --update turns broken code into the new golden truth!
      </text>
    </svg>
  );
}

function ChaosSteadyStateLoopSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four-stage Chaos Engineering loop with steady-state hypothesis, bounded blast radius, and automated abort criteria"
    >
      <defs>
        <marker id="ch-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Chaos Engineering Control Loop: Steady-State Hypothesis &amp; Blast-Radius Containment
      </text>

      {/* 4 stages */}
      <rect x="24" y="44" width="172" height="78" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="110" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Steady State (SLIs)
      </text>
      <text x="110" y="81" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Measure business / latency
      </text>
      <text x="110" y="95" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        SLIs (e.g. checkout ok/s)
      </text>
      <text x="110" y="110" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Not CPU % alone
      </text>

      <line x1="196" y1="83" x2="222" y2="83" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ch-arr)" />

      <rect x="226" y="44" width="172" height="78" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="312" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. Hypothesis
      </text>
      <text x="312" y="81" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Control vs. Experimental
      </text>
      <text x="312" y="95" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        cohorts both maintain
      </text>
      <text x="312" y="110" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Service Level Agreement (SLA)
      </text>

      <line x1="398" y1="83" x2="424" y2="83" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ch-arr)" />

      <rect x="428" y="44" width="180" height="78" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="518" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        3. Bounded Injection
      </text>
      <text x="518" y="81" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Inject latency, packet drop,
      </text>
      <text x="518" y="95" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        or Availability Zone (AZ) cut
      </text>
      <text x="518" y="110" textAnchor="middle" fontSize="8.3" fill="var(--warn)">
        in smallest possible scope
      </text>

      <line x1="608" y1="83" x2="634" y2="83" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ch-arr)" />

      <rect x="638" y="44" width="158" height="78" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="717" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        4. Abort or Verify
      </text>
      <text x="717" y="81" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Automated stop button if
      </text>
      <text x="717" y="95" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        5xx error rate &gt; 0.5%
      </text>
      <text x="717" y="110" textAnchor="middle" fontSize="8.3" fill="var(--ok)">
        Remediate gaps found
      </text>

      {/* Bottom Blast-Radius Ladder */}
      <rect x="24" y="136" width="772" height="70" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="40" y="155" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Blast-Radius Escalation Ladder (Start Narrow, Automate Abort Guardrails Before Expanding):
      </text>

      <rect x="40" y="165" width="232" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="156" y="184" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1. Synthetic FIT Header (0 users)
      </text>

      <rect x="294" y="165" width="232" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="410" y="184" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        2. 0.1%–1% Canary Cohort
      </text>

      <rect x="548" y="165" width="232" height="30" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="664" y="184" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        3. Single-AZ Game Day (On-Call)
      </text>
    </svg>
  );
}

const SNAPSHOT_CANONICALIZER_CODE = `import json
import math
import re

UUID_RE = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")

def canonicalize_snapshot(payload: dict) -> str:
    uuid_map: dict[str, str] = {}

    def scrub(val, key: str = ""):
        if isinstance(val, dict):
            # Sort keys explicitly; avoid hash-insertion drift
            return {k: scrub(val[k], k) for k in sorted(val.keys())}
        if isinstance(val, list):
            return [scrub(x, key) for x in val]
        if isinstance(val, float):
            # Normalize -0.0 -> 0.0 and clamp tiny cross-CPU rounding noise
            cleaned = 0.0 if val == 0.0 else round(val, 6)
            return cleaned if math.isfinite(cleaned) else str(cleaned)
        if key in {"created_at", "updated_at", "elapsed_ms"}:
            return "<VOLATILE_TIME>"
        if isinstance(val, str) and UUID_RE.fullmatch(val):
            return uuid_map.setdefault(val, f"<UUID_{len(uuid_map) + 1}>")
        return val

    normalized = scrub(payload)
    return json.dumps(normalized, indent=2, sort_keys=True) + "\\n"`;

export const snapshotsChaosAndGameDaysTopic: Topic = {
  id: 'snapshots-chaos-and-game-days',
  number: '6.2',
  title: 'Golden Snapshot Testing, Steady-State Chaos & Game Days',
  summary:
    'Deterministic canonicalization and review discipline for Golden Snapshot (Approval) testing, steady-state Chaos Engineering with bounded blast radius, Game Days vs. DST, and the interactive DeterministicSimTestLab.',
  status: 'ready',
  sections: [
    {
      id: 'golden-snapshot-canonical-testing',
      number: '6.2.1',
      title: 'Golden Snapshot Testing, Canonical Serialization & Brittle-Test Traps',
      depth: 'internals',
      summary:
        'Use Golden Snapshot (Approval) tests effectively for ASTs, SQL plans, and structured payloads by scrubbing volatile entropy, normalizing IEEE 754 floats and locales, and preventing rubber-stamp snapshot bloat.',
      prerequisites: ['Section 6.1.1–6.1.2 (Non-Determinism & DST)'],
      terms: [
        'Golden Snapshot Testing',
        'Approval Testing',
        'Canonical Serialization',
        'Snapshot Bloat',
        'Volatile Redaction',
      ],
      slides: [
        {
          id: 'golden-snapshot-anatomy',
          title: 'Golden Snapshot (Approval) Testing & Deterministic Serialization',
          subtitle: 'Verifying complex Abstract Syntax Trees (ASTs), Document Object Model (DOM) outputs & Structured Query Language (SQL) plans cleanly',
          tag: 'Internals · Section 6.2.1',
          fragments: 2,
          takeaway:
            'Golden snapshots trade dozens of brittle manual field assertions for one canonical diff—but only protect correctness when snapshots stay compact, scrubbed of volatility, and genuinely reviewed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <GoldenSnapshotPipelineSvg />

              <Fragment index={1}>
                <Callout kind="invariant" title="When Approval Snapshots Beat Hand-Coded Assertions">
                  For compiler diagnostics, SQL query plans, and formatted protocol responses, writing 40 field
                  assertions duplicates the output schema inside the test. Checking in a compact, human-readable{' '}
                  <code>.snap</code> file (e.g., Rust <code>insta</code>, Go golden files, or Jest inline snapshots)
                  makes structural changes immediately visible in Git pull-request diffs.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="The Rubber-Stamp Anti-Pattern (Snapshot Bloat)">
                  Once a golden snapshot grows to thousands of lines or includes styling/timing churn, engineers stop
                  reading diffs and reflexively run <code>--update-snapshots</code> or <code>cargo insta accept</code>.
                  An unreviewed snapshot update silently locks bugs into the golden baseline!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Michael Feathers popularized this technique as <em>Characterization (Golden Master) Testing</em> for
                legacy codebases, and Llewellyn Falco refined it into <em>Approval Testing</em>. Notice the golden rule:
                a snapshot should look like a crisp specification (ideally under ~80 lines, or inline inside the test
                file), never an opaque 50 KB dump.
              </p>
              <p>
                Crucially, snapshots test <strong>output stability</strong> against regressions, not semantic invariants
                on unseen inputs—so pair targeted snapshots with explicit property assertions for critical business
                invariants (like financial totals or access-control rules).
              </p>
            </>
          ),
          references: [
            {
              label: 'Working Effectively with Legacy Code (Characterization Testing)',
              authors: 'Michael C. Feathers',
              venue: 'Prentice Hall',
              year: 2004,
            },
          ],
        },
        {
          id: 'snapshot-determinism-internals',
          title: 'Snapshot Non-Determinism Traps: Timestamps, Map Order & Float Formatting',
          subtitle: 'Canonicalizing JavaScript Object Notation (JSON), Institute of Electrical and Electronics Engineers (IEEE) 754 floats & OS locale sorting',
          tag: 'Internals · Section 6.2.1',
          fragments: 1,
          takeaway:
            'Deterministic golden snapshots require scrubbing volatile timestamps and Universally Unique Identifiers (UUIDs), sorting map/set iteration canonically, and normalizing floating-point and path representations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Deterministic Snapshot Canonicalizer & Scrubber (Python)"
                filename="canonical_snapshot.py"
                language="python"
                code={SNAPSHOT_CANONICALIZER_CODE}
                steps={[
                  {
                    title: '1. Canonical Key & Collection Ordering',
                    lines: [10, 11, 12, 13, 14],
                    tag: 'Map Order',
                    explanation:
                      'Recursively sorts dictionary keys (`sorted(val.keys())`) so unordered sets or hash maps never flip snapshot line order across runtimes.',
                  },
                  {
                    title: '2. IEEE 754 Signed-Zero & Precision Normalization',
                    lines: [15, 16, 17, 18],
                    tag: 'Float Drift',
                    explanation:
                      'Collapses `-0.0` into `0.0` and rounds to 6 decimals so tiny last-bit `libm` differences between x86_64 and ARM64 CI runners do not cause spurious snapshot diffs.',
                  },
                  {
                    title: '3. Order-Preserving Redaction of Volatile Fields',
                    lines: [19, 20, 21, 22, 26],
                    tag: 'Scrubber',
                    explanation:
                      'Replaces timestamps with `<VOLATILE_TIME>` and maps each unique UUID consistently to `<UUID_1>`, `<UUID_2>`—preserving relational equality checks without leaking random entropy!',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="production" title="Subtle Cross-Platform Leaks: Locales, Paths & Line Endings">
                  Even deterministic code breaks snapshots between a developer&rsquo;s macOS laptop and Linux CI when:
                  (1) C Standard Library (<code>libc</code>) locale collation (<code>LC_ALL=en_US.UTF-8</code> vs.{' '}
                  <code>C</code>) reorders sorted strings, (2) error messages embed absolute host paths instead of{' '}
                  <code>&lt;WORKSPACE&gt;</code>, or (3) Windows <code>\r\n</code> creeps into golden files. Pin{' '}
                  <code>LC_ALL=C</code> and normalize line endings to <code>\n</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three sanitization steps in <code>canonical_snapshot.py</code>:
              </p>
              <ol>
                <li>
                  <strong>Canonical Key Ordering (lines 10–14):</strong> Recursively sorts dictionary keys so random
                  hash-map insertion orders (like Rust <code>SipHash</code> or Python salted hashes) never flip JSON
                  lines between runs.
                </li>
                <li>
                  <strong>IEEE 754 Float Cleanup (lines 15–18):</strong> Collapses negative zero (<code>-0.0</code>) to{' '}
                  <code>0.0</code> and rounds floats to 6 decimal places to absorb tiny cross-CPU math-library
                  differences between x86-64 laptops and ARM64 CI runners.
                </li>
                <li>
                  <strong>Relation-Preserving Scrubbing (lines 19–22):</strong> Notice how{' '}
                  <code>uuid_map.setdefault(val, ...)</code> maps distinct UUIDs to{' '}
                  <code>&lt;UUID_1&gt;</code>, <code>&lt;UUID_2&gt;</code> consistently—so if two fields must refer to
                  the <em>same</em> entity ID, replacing one with a different UUID still fails the snapshot diff! Pair
                  this with <code>LC_ALL=C</code> and normalized <code>\n</code> line endings.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Insta: Snapshot Testing for Rust (Redactions & Deterministic Serialization)',
              authors: 'Armin Ronacher',
              venue: 'insta.rs',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-golden-snapshot-discipline',
          title: 'Diagnostic Check: Fixing Flaky & Blindly Updated Golden Snapshots',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'Scrub volatile identifiers into relation-preserving placeholders, enforce canonical key/set ordering, keep snapshots concise, and pair them with explicit assertions on critical invariants.',
          visual: (
            <CheckQuestion
              scenario="Your billing team commits a 900-line golden snapshot test for an invoice JSON serializer containing `generated_at`, `invoice_uuid`, a `tax_lines` hash set, and `total_cents`. It flakes in CI due to set ordering and timestamps—and last week a discount rounding bug slipped into production after an engineer ran `--update-snapshots` without reading the huge diff."
              prompt="Which engineering fix eliminates BOTH the CI snapshot flakiness AND the rubber-stamp regression blind spot?"
              options={[
                {
                  id: 'a',
                  label: 'Scrub volatile fields (`generated_at`, `invoice_uuid`) into canonical placeholders, sort `tax_lines` / keys deterministically, shrink snapshots to focused diffs, and add explicit invariant assertions for `total_cents`',
                  detail: 'Removes entropy from the serialized artifact, restores readable PR diffs, and prevents blind `--update` from blessing math regressions.',
                },
                {
                  id: 'b',
                  label: 'Configure the snapshot runner to ignore diffs larger than 20 lines so noisy fields do not fail CI',
                  detail: 'Ignores genuine regressions whenever a change exceeds the line threshold.',
                },
                {
                  id: 'c',
                  label: 'Add a CI post-step that automatically runs `--update-snapshots` and commits the new `.snap` file whenever a PR fails',
                  detail: 'Automates rubber-stamping and permanently destroys snapshot regression protection.',
                },
                {
                  id: 'd',
                  label: 'Render the 900-line JSON to a Portable Network Graphics (PNG) screenshot and compare pixel hashes',
                  detail: 'Makes diffs completely unreadable in Git and remains vulnerable to font, timestamp, and set-ordering drift.',
                },
              ]}
              correctId="a"
              explanation="Golden snapshots fail in two predictable ways: un-scrubbed entropy (timestamps, UUIDs, unsorted hash sets) causes CI flakes, while oversized diffs invite developers to blindly run `--update-snapshots`. Option A solves both by canonicalizing collections and scrubbing volatile fields into deterministic placeholders (making diffs bit-exact), shrinking snapshot scope so reviewers read diffs, and keeping explicit assertions on critical invariants like `total_cents`."
            />
          ),
          notes: (
            <>
              <p>
                Rule of thumb: <strong>never</strong> automate <code>--update-snapshots</code> inside CI, and treat
                every <code>.snap</code> diff in code review with the same rigor as production source code.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'chaos-engineering-game-days-and-lab',
      number: '6.2.2',
      title: 'Steady-State Chaos Engineering, Game Days & Interactive DST Lab',
      depth: 'sota',
      summary:
        'Validate live cloud topology, retry budgets, and on-call telemetry via steady-state Chaos Engineering (Netflix FIT) and bounded Game Days, then step through DeterministicSimTestLab.',
      prerequisites: ['Section 6.1.2 (DST)', 'Section 6.2.1 (Golden Snapshots)'],
      terms: [
        'Chaos Engineering',
        'Steady-State Hypothesis',
        'Blast Radius',
        'Failure Injection Testing (FIT)',
        'Game Day',
      ],
      slides: [
        {
          id: 'chaos-steady-state-blast-radius',
          title: 'Steady-State Chaos Engineering & Blast-Radius Containment',
          subtitle: 'Validating real infrastructure, Service Level Indicators (SLIs), Service Level Agreements (SLAs) & Failure Injection Testing (FIT)',
          tag: 'SOTA · Section 6.2.2',
          fragments: 2,
          takeaway:
            'Chaos Engineering is controlled scientific experimentation on live systems: define a measurable steady-state SLI, hypothesize resilience, inject faults at the narrowest blast radius, and enforce automated abort triggers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ChaosSteadyStateLoopSvg />

              <Fragment index={1}>
                <Callout kind="invariant" title="Steady-State Science vs. Random Server Destruction">
                  Terminating random instances without a falsifiable steady-state metric or automated stop button is
                  merely causing unmeasured outages. True Chaos Engineering starts with user-facing{' '}
                  <strong>Service Level Indicators (SLIs)</strong> (stream-starts per second, checkout success rate, p99
                  latency) and aborts automatically the instant an error-budget threshold trips.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Netflix FIT: Request-Scoped Microservice Fault Injection">
                  Basiri et al. (IEEE Software 2016) showed how Netflix evolved beyond coarse Chaos Monkey instance kills
                  to <strong>Failure Injection Testing (FIT)</strong>: edge gateways attach metadata headers specifying
                  exact failure rules (e.g., +500 ms delay on Recommendation DB) scoped strictly to synthetic test
                  accounts or tiny canary slices—exposing cascading retry gaps with near-zero customer blast radius.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Netflix insists on measuring <em>business/system throughput</em> (like stream-starts per
                second) as the steady-state signal rather than low-level host metrics like CPU utilization: a subtle
                routing loop can keep CPU healthy while silently dropping user checkouts!
              </p>
              <p>
                Also remember the golden prerequisite: never run Chaos experiments in production until you already have
                automated rollback, high-resolution telemetry, and known mitigation paths for the failure mode under
                test.
              </p>
            </>
          ),
          references: [
            {
              label: 'Chaos Engineering',
              authors: 'A. Basiri, N. Behnam, R. de Rooij, L. Hochstein, L. Kosewski, J. Reynolds, C. Rosenthal',
              venue: 'IEEE Software (Vol. 33, No. 3)',
              year: 2016,
            },
            {
              label: 'Chaos Engineering: System Resiliency in Practice',
              authors: 'Casey Rosenthal & Nora Jones',
              venue: "O'Reilly Media",
              year: 2020,
            },
          ],
        },
        {
          id: 'dst-vs-jepsen-vs-chaos-gamedays',
          title: 'Verification Continuum: DST vs. Jepsen vs. Chaos Game Days',
          subtitle: 'Covering Domain Name System (DNS), Border Gateway Protocol (BGP), Transport Layer Security (TLS) & human incident runbooks',
          tag: 'SOTA · Section 6.2.2',
          fragments: 2,
          takeaway:
            'DST catches deep protocol and storage races pre-merge at 10,000x speed; Jepsen tests unmodified binaries on real kernels; Chaos Game Days validate live cloud dependencies, retry budgets, and on-call humans.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StateTrace
                title="Three Complementary Verification Tiers for Distributed Systems"
                columns={['Dimension', 'Verification Behavior', 'Primary Blind Spot']}
                steps={[
                  {
                    label: '1. DST (Pre-Merge CI)',
                    summary: 'Single-threaded virtual clock + PRNG + SimNet/SimDisk (Flow / VOPR).',
                    status: 'ok',
                    state: {
                      Environment: 'In-process virtual traits (10,000x speed)',
                      Reproducibility: '100% bit-exact from 64-bit seed',
                      BlindSpot: 'Real Linux kernel, DNS, BGP, TLS & managed DBs',
                    },
                  },
                  {
                    label: '2. Jepsen (Pre-Release)',
                    summary: 'Black-box faults against unmodified cluster binaries on real OS kernels.',
                    status: 'normal',
                    state: {
                      Environment: 'Real Linux containers/VMs (iptables, tc netem)',
                      Reproducibility: 'History checker (Knossos/Elle); non-deterministic replay',
                      BlindSpot: '1x wall-clock speed; misses production load-balancers & humans',
                    },
                  },
                  {
                    label: '3. Chaos Game Days (Prod)',
                    summary: 'Scheduled, bounded fault drills testing cloud infra, alerts & on-call runbooks.',
                    status: 'normal',
                    state: {
                      Environment: 'Live Canary / Single-AZ / FIT traffic',
                      Reproducibility: 'Observed via traces, dashboards & incident timeline',
                      BlindSpot: 'Too coarse/slow to fuzz rare microsecond protocol races',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="research" title="Game Days Test Humans, Alerts & Runbooks—Not Just Code">
                  During a <strong>Game Day</strong> (popularized by Jesse Robbins at Amazon and John Allspaw), engineers
                  deliberately sever a live dependency or trigger an AZ evacuation with executive visibility and clear
                  abort criteria. Teams routinely discover silent monitoring blind spots, expired TLS certificates, and
                  stale runbooks that no unit test or simulator could ever model.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Retry Amplification Storms Under Partial Outage">
                  A classic Chaos/Game Day failure: injecting a 5% downstream timeout triggers eager retries (e.g.,{' '}
                  <code>3x</code> retries across <code>3</code> microservice tiers = <code>27x</code> amplification),
                  turning a survivable brownout into a fleet-wide collapse unless exponential backoff with jitter and
                  per-service retry budgets cap total retry volume.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how the three tiers form a complete defense-in-depth pyramid for distributed reliability:
              </p>
              <ul>
                <li>
                  Run <strong>DST</strong> continuously on every pull request to verify consensus and storage invariants
                  across millions of virtual fault seeds.
                </li>
                <li>
                  Run <strong>Jepsen-style</strong> fault injection on release candidates to catch real Linux kernel,
                  <code>fsync</code>, and network-stack surprises.
                </li>
                <li>
                  Run <strong>Chaos Engineering &amp; Game Days</strong> to keep production autoscalers, circuit
                  breakers, alerts, and on-call engineers battle-tested.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Fault Injection in Production (Making the Case for Resilient Systems)',
              authors: 'John Allspaw',
              venue: 'ACM Queue / Communications of the ACM',
              year: 2012,
            },
            {
              label: 'Automating Failure Testing Research at Internet Scale (LDFI / FIT)',
              authors: 'P. Alvaro, K. Andrus, C. Sanden, C. Rosenthal, A. Basiri, L. Hochstein',
              venue: 'ACM Symposium on Cloud Computing (SoCC)',
              year: 2016,
            },
          ],
        },
        {
          id: 'lab-deterministic-simulation-testing',
          title: 'Interactive Lab: Deterministic Simulation Testing (DST) & Fault Replay',
          subtitle: 'Predict–Observe–Explain (POE) trace explorer across Virtual Time, Time Dilation, Torn Disk Writes & Determinism Leaks',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Predict each distributed failure outcome at Step 0 before advancing the virtual clock, observing Priority Queue ordering, fault injection, and bit-exact 64-bit seed replay.',
          visual: <DeterministicSimTestLab />,
          notes: (
            <>
              <p>
                Explore all four presets in <code>DeterministicSimTestLab</code> using the{' '}
                <strong>Predict → Observe → Explain</strong> cycle:
              </p>
              <ol>
                <li>
                  <strong>Async Lease Race:</strong> Contrast wall-clock CI <code>sleep(30 ms)</code> flakiness against
                  instant virtual-clock PRNG stall injection and 0.3 ms seed replay.
                </li>
                <li>
                  <strong>Partition &amp; Time Dilation:</strong> Watch asymmetric packet loss combined with 2.5x clock
                  drift fail safely when quorum + monotonic view numbers fence the stale leader.
                </li>
                <li>
                  <strong>Torn Disk Write:</strong> Observe an un-<code>fsync</code>&rsquo;d 8 KB Write-Ahead Log record
                  split into 4 KB new + 4 KB stale bytes and safely truncate via <code>CRC32C</code> verification.
                </li>
                <li>
                  <strong>Hidden Determinism Leak:</strong> See how an unsalted <code>HashMap</code> iteration order
                  breaks seed replayability—and how a two-run trace-hash guard catches the leak at step #14.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-chaos-gameday-verification',
          title: 'Diagnostic Check: Choosing Chaos Game Days vs. Unit/DST Scope',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Pair pre-merge DST (for protocol correctness) with bounded-blast-radius Chaos Engineering Game Days (for live infrastructure, retry budgets, and on-call telemetry).',
          visual: (
            <CheckQuestion
              scenario="Your payments platform runs a Rust consensus core verified with 100% seed-replayable DST. Yet during a real cloud incident, an Elastic Load Balancer (ELB) health-check flap combined with un-jittered client retries caused a cascading 503 outage—and on-call alerts stayed silent for 18 minutes."
              prompt="Which practice directly exposes this class of live infrastructure, retry-storm, and observability blind spots while containing customer impact?"
              options={[
                {
                  id: 'a',
                  label: 'Increase line coverage of unit tests on the Rust consensus core from 92% to 100%',
                  detail: 'In-process unit tests do not exercise real ELB health checks, multi-tier retry amplification, or alerting pipelines.',
                },
                {
                  id: 'b',
                  label: 'Remove simulated packet latency jitter from DST so virtual-clock runs finish faster',
                  detail: 'Weakens simulation fault coverage without testing cloud load balancers or human runbooks.',
                },
                {
                  id: 'c',
                  label: 'Terminate 50% of production database primaries unannounced during peak checkout traffic with no abort threshold',
                  detail: 'Unbounded random destruction without steady-state metrics or abort guardrails creates an avoidable customer outage.',
                },
                {
                  id: 'd',
                  label: 'Run bounded-blast-radius Chaos Engineering Game Days with a steady-state SLI hypothesis, automated abort triggers, and canary / FIT fault injection',
                  detail: 'Validates real ELB behavior, retry-budget caps, dashboards, and on-call response safely under controlled blast radius.',
                },
              ]}
              correctId="d"
              explanation="DST proves your state-machine code handles simulated partitions and disk corruption, but it intentionally mocks out cloud load balancers, DNS, autoscalers, monitoring pipelines, and human runbooks. Option D—steady-state Chaos Engineering with narrow blast radius (FIT headers or small canary), automated SLI abort thresholds, and scheduled Game Days—uncovers cascading retry amplification and broken alerting before a full production outage hits."
            />
          ),
          notes: (
            <>
              <p>
                Notice how Chapters 2, 4, 5, and 6 connect end-to-end: Hermetic Unit/Mutation Tests (Ch. 2) → Property
                Testing &amp; Coverage-Guided Fuzzing (Ch. 4) → Symbolic/Concolic, MBT &amp; LLM Eval (Ch. 5) →
                Deterministic Simulation, Canonical Snapshots &amp; Steady-State Chaos (Ch. 6).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
