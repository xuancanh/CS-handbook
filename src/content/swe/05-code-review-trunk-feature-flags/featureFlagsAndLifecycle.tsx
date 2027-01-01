import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment } from '@/primitives';
import { TrunkReviewFlagLifecycleLab } from './labs/TrunkReviewFlagLifecycleLab';

const DETERMINISTIC_FLAG_CODE = `import hashlib

def evaluate_flag(
    flag_key: str,
    salt: str,
    user_id: str,
    rollout_pct: int,
    kill_switch: bool = False,
) -> bool:
    """Zero-network deterministic sticky bucketing [0..9999]."""
    if kill_switch:
        return False  # Instant global circuit breaker

    if rollout_pct <= 0:
        return False
    if rollout_pct >= 100:
        return True

    digest = hashlib.sha256(f"{flag_key}:{salt}:{user_id}".encode()).digest()
    bucket = int.from_bytes(digest[:4], "big") % 10_000
    return bucket < (rollout_pct * 100)`;

export const featureFlagsAndLifecycleTopic: Topic = {
  id: 'feature-flags-and-lifecycle',
  number: '5.3',
  title: 'Feature Flags, Canary Bucketing & Flag-Debt Retirement',
  summary:
    'Decoupling deployment from release with deterministic monotonic bucketing, instant kill switches, taxonomy of flag lifetimes, and automated TTL cleanup defeating 2^K state explosion.',
  status: 'ready',
  sections: [
    {
      id: 'deterministic-bucketing-and-kill-switches',
      number: '5.3.1',
      title: 'Deterministic Bucketing, Canary Rollouts & Kill Switches',
      depth: 'internals',
      summary:
        'How hash(flag_key + salt + user_id) % 10_000 achieves sticky, monotonic percentage rollouts in nanoseconds without central DB state.',
      terms: ['Feature Flag', 'Deterministic Bucketing', 'Monotonic Rollout', 'Kill Switch', 'Deployment vs Release'],
      slides: [
        {
          id: 'bucketing-derivation',
          title: 'The Mathematics of Sticky, Monotonic Canary Rollouts',
          subtitle: 'Random coin flips cause users to flicker between v1 and v2 on every refresh.',
          tag: 'Flag Internals',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.45rem 0.75rem',
                  padding: '0.65rem 0.85rem',
                  borderRadius: 10,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  fontSize: '0.77rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <code>b(u) ∈ [0, 9999]</code>: Deterministic integer bucket assigned to subject <code>u</code> (e.g.,{' '}
                  <code>user_id</code>).
                </div>
                <div style={{ minWidth: 0 }}>
                  <code>p ∈ [0, 100]</code>: Target rollout percentage; threshold <code>100 · p</code> enables{' '}
                  <code>0.01%</code> steps.
                </div>
                <div style={{ minWidth: 0 }}>
                  <code>H(...)</code>: Deterministic cross-process hash (SHA-256 or MurmurHash3—never Python&apos;s
                  salted <code>hash()</code>).
                </div>
                <div style={{ minWidth: 0 }}>
                  <code>salt</code>: Per-flag string mixed with <code>flag_key</code> inside <code>H(...)</code> to
                  decorrelate canary cohorts across flags.
                </div>
              </div>
              <Derivation
                title="Deterministic Bucketing & Monotonicity Invariant"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Map (flag_key, salt, subject_id) uniformly onto [0, 9999]',
                    tex: 'b(u) = \\text{uint32}\\big(H(\\text{flag\\_key} \\parallel \\text{salt} \\parallel u)\\big) \\bmod 10{,}000',
                    note: 'Using 10,000 buckets gives 0.01% granularity (needed for 0.1% mega-scale canaries) with zero database state.',
                  },
                  {
                    label: 'Threshold rule for rollout percentage p ∈ [0, 100]',
                    tex: '\\text{enabled}(u, p) \\iff \\neg\\text{kill\\_switch} \\;\\land\\; b(u) < 100 \\cdot p',
                    note: 'A user with b(u) = 342 is OFF at p=1% (threshold 100), ON at p=5% (500), and STAYS ON at p=25%, 50%, 100%.',
                  },
                  {
                    label: 'Monotonicity invariant (subset stability)',
                    tex: 'p_1 < p_2 \\implies \\{u : \\text{enabled}(u, p_1)\\} \\subseteq \\{u : \\text{enabled}(u, p_2)\\}',
                    note: 'Increasing rollout never kicks an already-migrated user back to v1—critical for UI consistency and A/B analytics!',
                  },
                  {
                    label: 'Salt isolation across flags (avoiding correlated blast radius)',
                    tex: '\\text{Include } \\text{flag\\_key} \\text{ in } H(\\dots) \\implies \\text{Cov}(b_{f_1}(u), b_{f_2}(u)) \\approx 0',
                    note: 'If you hash only user_id without flag_key, the exact same 5% of users get hit by EVERY buggy 5% canary!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Feature flags separate <strong>deploying code</strong> (an engineering infrastructure event that pushes
                artifacts to servers) from <strong>releasing features</strong> (a product/risk event that exposes behavior
                to users).
              </p>
              <p>
                Two subtle bugs appear in naive custom flag evaluators:
              </p>
              <ul>
                <li>
                  <strong>Missing <code>flag_key</code> in hash input:</strong> If you evaluate{' '}
                  <code>hash(user_id) % 100 &lt; 5</code>, then the same unlucky cohort (buckets 0–4) becomes the
                  guinea pig for <em>every</em> 5% rollout across the entire company! Including{' '}
                  <code>flag_key + salt</code> decorrelates cohorts across flags.
                </li>
                <li>
                  <strong>Calling a remote flag server synchronously on the hot path:</strong> Production SDKs (e.g.,
                  LaunchDarkly, OpenFeature providers) stream rulesets asynchronously to an in-memory cache so{' '}
                  <code>evaluate_flag()</code> runs locally in <strong>&lt; 1 µs</strong> with zero network hop.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'bucketing-code-walkthrough',
          title: 'Reference Local Evaluator & Flag Taxonomy',
          subtitle: 'Not all flags are equal: distinguish short-lived Release flags from permanent Ops Kill Switches.',
          tag: 'Implementation',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Local Zero-Network Deterministic Flag Evaluator"
                filename="flag_evaluator.py"
                language="python"
                code={DETERMINISTIC_FLAG_CODE}
                steps={[
                  {
                    title: 'Kill switch short-circuits immediately',
                    lines: [10, 11, 12],
                    tag: 'Circuit Breaker',
                    explanation: 'Ops kill switches override percentage logic instantly (~seconds via config push) without waiting for CI or Docker rebuilds.',
                  },
                  {
                    title: 'Boundary fast-paths for 0% and 100%',
                    lines: [14, 15, 16, 17],
                    tag: 'Fast Path',
                    explanation: 'Avoids hashing when a feature is fully dark or globally launched.',
                  },
                  {
                    title: 'Uniform hash over flag_key + salt + user_id',
                    lines: [19, 20, 21],
                    tag: 'Sticky Cohort',
                    explanation: 'SHA-256 (or MurmurHash3—a fast non-cryptographic hash for high-QPS paths) ensures uniform buckets across [0..9999] with strict monotonicity.',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Short-Lived: Release &amp; Experiment Flags</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Release flags</strong> (TTL / Time-to-Live: 7–30 days) hide incomplete trunk work until GA.{' '}
                      <strong>Experiment flags</strong> (TTL: 14–45 days) split A/B cohorts. Both MUST be deleted once
                      settled!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Long-Lived: Ops Kill Switches &amp; Entitlements</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Ops flags</strong> degrade expensive non-critical subsystems (e.g., disable ML ranker under
                      Black Friday load). <strong>Entitlement flags</strong> belong in billing/plan config, not code
                      release toggles.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pete Hodgson&apos;s classic flag taxonomy splits flags along two axes: <strong>longevity</strong> and{' '}
                <strong>dynamism</strong>. Mixing them causes governance chaos: if an ops kill switch lives in the same
                bucket as a 14-day release flag, engineers either accidentally delete an emergency circuit breaker or
                leave 300 stale release flags rotting in production forever.
              </p>
            </>
          ),
          references: [
            { label: 'Feature Toggles (aka Feature Flags)', authors: 'Pete Hodgson / Martin Fowler', venue: 'martinfowler.com', year: 2017 },
          ],
        },
        {
          id: 'bucketing-check',
          title: 'Retrieval Check: Sticky Canary Hash Design',
          subtitle: 'Spot the hidden bug in a custom rollout hash function.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A startup implements feature flags using hash(user_id) % 100 < rollout_pct. After 6 months, customers in buckets 0–4 complain that their accounts crash on nearly every new feature rollout."
              prompt="Why are the exact same 5% of customers suffering repeated canary outages?"
              options={[
                { id: 'a', label: 'Modulo 100 is biased toward odd numbers in Python' },
                { id: 'b', label: 'The salt was rotated every day, breaking stickiness' },
                { id: 'c', label: 'Kill switches should only evaluate on HTTP POST requests' },
                {
                  id: 'd',
                  label: 'Because flag_key is omitted from the hash input, the exact same user_ids always land in buckets 0–4 across every independent canary flag!',
                  detail: 'Including flag_key + salt decorrelates canary cohorts per feature.',
                },
              ]}
              correctId="d"
              explanation="Hashing only user_id pins the same 5% of accounts to the leading edge of EVERY 5% canary rollout across the product. Always hash flag_key + salt + user_id so risk is distributed independently across flags."
            />
          ),
          notes: (
            <>
              <p>
                Also note: in Python, built-in <code>hash()</code> is salted per-process (<code>PYTHONHASHSEED</code>),
                so using built-in <code>hash()</code> causes a user to flip cohorts across different backend workers!
                Always use a deterministic cross-process hash (SHA-256, MurmurHash3, xxHash).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'flag-debt-and-interactive-lab',
      number: '5.3.2',
      title: 'Flag Debt, 2^K State Explosion & Interactive Lab',
      depth: 'sota',
      summary:
        'Preventing Knight Capital-style flag disasters, capping 2^K combinatorial state explosion with TTL bots & OpenFeature, plus the interactive Chapter 5 lab.',
      terms: ['Flag Debt', '2^K State Explosion', 'Knight Capital', 'OpenFeature', 'TTL Retirement'],
      slides: [
        {
          id: 'flag-debt-governance',
          title: 'Defeating 2^K Flag-State Explosion & Zombie Flags',
          subtitle: '30 forgotten boolean flags create over 1 billion untested runtime code combinations.',
          tag: '2024–2026 Governance',
          fragments: 2,
          takeaway: 'Every release flag is temporary scaffolding: assign an owner + TTL at creation and automate deletion PRs when expired.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Zombie Flags Are Lethal</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>1. 2^K State Explosion:</strong> <code>K</code> active boolean flags yield{' '}
                      <code>2^K</code> runtime combinations (at <code>K=20</code>, over{' '}
                      <strong>1,048,576 states</strong>—impossible to test in CI!).
                      <br />
                      <strong>2. Knight Capital (2012):</strong> Trading firm that reused a dormant 8-year-old flag (
                      <code>Power Peg</code>) across 1 of 8 servers, activating dead legacy routing and losing{' '}
                      <strong>$440M in 45 minutes</strong>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2024–2026 Automated Retirement Stack</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>• OpenFeature (CNCF):</strong> Cloud Native Computing Foundation vendor-neutral SDK
                      standard with typed evaluation context.
                      <br />
                      <strong>• Mandatory TTL (Time-to-Live):</strong> CI lints reject new release flags lacking{' '}
                      <code>owner</code> &amp; <code>expires_at</code>.
                      <br />
                      <strong>• Automated Cleanup Bots:</strong> AST codemods (e.g., Uber Piranha) open deletion PRs
                      once a flag hits 100% for 7 days.
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Rule of One Assignment at a Time">
                Never ship a new release flag without simultaneously filing (or auto-scheduling) its deletion ticket, and
                <strong> never repurpose</strong> an existing flag key—always create a fresh immutable key!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Feature flags without a retirement discipline turn Trunk-Based Development into an unreadable maze of
                nested <code>if/else</code> branches where half the branches have never executed in years.
              </p>
              <p>
                Modern platform teams treat release flags like <strong>temporary construction scaffolding</strong>:
                scaffold goes up for the build, and automated AST cleanup bots (inspired by Uber&apos;s Piranha) strip
                the <code>if (flag)</code> wrapper and delete the dead <code>false</code> branch automatically once
                rollout reaches 100%.
              </p>
            </>
          ),
          references: [
            { label: 'Piranha: Automated Stale Feature Flag Cleanup', authors: 'Ramanathan et al. (Uber)', venue: 'ICSE-SEIP', year: 2020 },
            { label: 'OpenFeature CNCF Specification', authors: 'CNCF OpenFeature', venue: 'openfeature.dev', year: 2024 },
          ],
        },
        {
          id: 'flag-debt-check',
          title: 'Retrieval Check: Safe Flag Retirement',
          subtitle: 'Apply Knight Capital lessons and TTL governance to a 100%-launched flag.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A release flag new_tax_calc has been at 100% rollout in production for 3 weeks with zero incidents, and the team wants to keep velocity high on new features."
              prompt="What is the right engineering action for new_tax_calc?"
              options={[
                { id: 'a', label: 'Leave the flag at 100% indefinitely in case we ever want to flip back next year' },
                { id: 'b', label: 'Rename new_tax_calc to promo_discount_v2 and reuse its config slot' },
                {
                  id: 'c',
                  label: 'Delete the flag check and old code branch (e.g., via an AST cleanup PR), keeping only the proven new path so 2^K state space shrinks',
                  detail: 'Removes dead legacy branch, prevents accidental flip-back to unmaintained code, and eliminates flag debt.',
                },
                { id: 'd', label: 'Delete the flag from the dashboard config while leaving if (flag) hardcoded in source' },
              ]}
              correctId="c"
              explanation="Once a release flag has stabilized at 100%, the old branch becomes untested zombie code. Deleting the flag and dead code branch prevents accidental re-activation (Knight Capital), shrinks 2^K state combinations, and keeps trunk clean."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option C</strong> completes the final step of a release flag&apos;s TTL lifecycle: stripping the{' '}
                <code>if (new_tax_calc)</code> branch and deleting the dead legacy implementation shrinks the{' '}
                <code>2^K</code> state space and removes untested fallback code.
              </p>
              <ul>
                <li>
                  <strong>Why Option A fails:</strong> Leaving flags at 100% indefinitely accumulates zombie branches
                  that are never exercised in production and multiply CI blind spots.
                </li>
                <li>
                  <strong>Why Option B fails:</strong> Repurposing an existing flag key is the exact{' '}
                  <strong>Knight Capital (2012)</strong> disaster pattern—a lagging server or stale config hits the
                  wrong code path. Always mint fresh immutable keys.
                </li>
                <li>
                  <strong>Why Option D fails:</strong> Removing a flag from the remote dashboard while leaving{' '}
                  <code>if (flag)</code> in source causes every evaluation to hit the SDK&apos;s default (
                  <code>false</code>), silently rolling production <em>backwards</em> to stale legacy code!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'trunk-flag-lab-slide',
          title: 'Interactive Workbench: PR Ergonomics, Bucketing & 2^K Flag Debt',
          subtitle: 'Test stacked PR sizing, deterministic user bucketing, kill switches, and TTL flag cleanup.',
          tag: 'Hands-On Lab',
          visual: <TrunkReviewFlagLifecycleLab />,
          notes: (
            <>
              <p>
                Explore all three tabs in the lab:
              </p>
              <ul>
                <li>
                  <strong>PR Ergonomics:</strong> Compare the 180-LOC stacked PR preset vs. the 1,100-LOC 10-day branch
                  preset.
                </li>
                <li>
                  <strong>Bucketing &amp; Kill Switch:</strong> Slide rollout from <code>5% → 25% → 50%</code> and watch
                  how every user who turned <code>ON</code> at 5% stays <code>ON</code> at 25% (monotonicity!), then
                  trip the kill switch to see instant 0% cutoff.
                </li>
                <li>
                  <strong>2^K Flag Debt:</strong> Add stale flags to watch the state space double with each flag, then
                  click <strong>Auto-Retire Expired</strong> to reclaim safety.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
