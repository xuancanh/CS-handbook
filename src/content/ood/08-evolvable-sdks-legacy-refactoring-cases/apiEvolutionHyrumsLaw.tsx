import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';

function CompatLevelsSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Three nested layers of SDK API compatibility: binary, source, and behavioral (Hyrum's Law)"
    >
      <rect x="24" y="18" width="732" height="162" rx="12" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="390" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Behavioral Compatibility (Hyrum’s Law: iteration order, timing, error strings)
      </text>

      <rect x="78" y="58" width="624" height="106" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="390" y="82" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        Source Compatibility (existing caller code still compiles cleanly)
      </text>

      <rect x="148" y="98" width="484" height="50" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="390" y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Binary / ABI Compatibility (linked jar / .so runs without recompile)
      </text>
    </svg>
  );
}

export const apiEvolutionHyrumsLawTopic: Topic = {
  id: 'api-evolution-hyrums-law',
  number: '8.1',
  title: 'Backwards-Compatible API Evolution & Hyrum’s Law',
  summary:
    'Why SemVer alone cannot prevent breakage — source vs binary vs behavioral compatibility, sealed hierarchies, non-exhaustive enums, and evolvable builder/options contracts.',
  status: 'ready',
  sections: [
    {
      id: 'hyrums-law-compatibility',
      number: '8.1.1',
      title: 'Hyrum’s Law, Compatibility Tiers & Evolvable SDK Types',
      depth: 'mechanism',
      summary:
        'Designing public types that survive five years of new features without breaking downstream callers.',
      terms: ['Hyrum’s Law', 'Source Compatibility', 'Binary Compatibility', 'Non-Exhaustive Enum', 'Sealed Hierarchy'],
      slides: [
        {
          id: 'hyrums-law-primer',
          title: 'Hyrum’s Law: Every Observable Behavior Becomes a Contract',
          subtitle: 'Why "just bump minor SemVer" still breaks production SDK users',
          tag: 'Core Law',
          fragments: 2,
          takeaway: 'With enough users, callers will depend on your bugs, map ordering, and exception text — not just your docs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="invariant" title="Hyrum’s Law (Hyrum Wright, Google)">
                &ldquo;With a sufficient number of users of an API, it does not matter what you promise in the contract:
                all observable behaviors of your system will be depended on by somebody.&rdquo;
              </Callout>
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.65rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Example 1: HashMap Order</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      You optimize the hash function in a patch release. Downstream snapshot tests hard-coded key order
                      and fail across 200 repos!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Example 2: Public Enum Variant</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Adding <code>Status::Paused</code> looks additive, yet breaks every exhaustive{' '}
                      <code>match</code> / <code>switch</code> in caller code.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Defend at API birth:</strong> Return the narrowest interface, avoid leaking internal
                  collection types, mark public enums <code>#[non_exhaustive]</code> (Rust) or expose builders/options
                  objects with defaults.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every Staff engineer who maintains a shared library or public SDK eventually collides with{' '}
                <strong>Hyrum&rsquo;s Law</strong>. The classic lesson from Go&rsquo;s standard library: Go literally
                <em>randomizes</em> map iteration order on every run specifically so developers cannot accidentally
                depend on it!
              </p>
              <p>
                When reviewing an SDK PR, always ask: &ldquo;If we add a field, variant, or method next year, will
                existing callers break at compile time, link time, or runtime?&rdquo;
              </p>
            </div>
          ),
        },
        {
          id: 'compat-layers-diagram',
          title: 'Three Nested Tiers of Compatibility',
          subtitle: 'Passing binary checks does not guarantee callers compile or keep working',
          tag: 'Diagram',
          visual: <CompatLevelsSvg />,
          notes: (
            <div>
              <p>
                Think of compatibility like concentric rings:
              </p>
              <ul>
                <li>
                  <strong>Binary / ABI (inner):</strong> Precompiled callers keep running without recompilation (crucial
                  in JVM jars, C++ shared libraries, Swift ABI stability).
                </li>
                <li>
                  <strong>Source (middle):</strong> Caller code recompiles with zero edits. Adding a required
                  constructor parameter, a non-default interface method, or an enum variant can break source
                  compatibility!
                </li>
                <li>
                  <strong>Behavioral (outer):</strong> Callers keep passing runtime assertions. This is where
                  Hyrum&rsquo;s Law lives — error message phrasing, latency, ordering, and nullability conventions.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'evolvable-sdk-code',
          title: 'SDK Evolution Patterns: Non-Exhaustive Enums & Sealed Hierarchies',
          subtitle: 'Future-proofing Rust, Java 21+, and Go/TS options APIs',
          tag: 'Patterns',
          visual: (
            <CodeWalkthrough
              title="Forward-Compatible Public Types in Rust"
              filename="sdk_types.rs"
              language="rust"
              code={`// 1) Non-exhaustive enum: adding Refunded later is NOT a breaking change!
#[non_exhaustive]
pub enum PaymentStatus {
    Pending,
    Succeeded,
    Failed,
}

// 2) Non-exhaustive options struct + builder/default:
#[non_exhaustive]
#[derive(Default)]
pub struct ChargeOptions {
    pub idempotency_key: Option<String>,
    pub capture: bool,
}
// External callers construct via ChargeOptions::default() or builder methods,
// so adding a new optional field next quarter compiles cleanly everywhere.`}
              steps={[
                {
                  title: '1. #[non_exhaustive] forces callers to include a wildcard arm',
                  lines: [2, 3, 4, 5, 6, 7],
                  explanation:
                    'Downstream match expressions must write _ => ..., so adding PaymentStatus::Refunded in v1.4 compiles cleanly.',
                },
                {
                  title: '2. Options structs prevent telescoping constructors',
                  lines: [10, 11, 12, 13, 14, 15],
                  explanation:
                    'Instead of charge(a, b, c, d, e), callers configure fields on an extensible struct with safe defaults.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Contrast this with <strong>Java <code>sealed interface</code></strong>: sealed hierarchies are ideal
                for <em>internal</em> domains you control (where you <em>want</em> the compiler to force every switch to
                handle a new variant). For <em>external</em> SDKs shipped to thousands of teams, prefer{' '}
                <code>#[non_exhaustive]</code>, string-backed extensible constants (Stripe/AWS style), or abstract
                classes over open interfaces so adding new variants or callbacks stays backwards-compatible.
              </p>
            </div>
          ),
        },
        {
          id: 'hyrum-check',
          title: 'Checkpoint: Backwards-Compatible SDK Design',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You publish a widely used payment SDK. Next year you will likely add new payment status values and optional retry parameters. Which API design minimizes breaking changes?"
              options={[
                { id: 'a', label: 'A positional function charge(amt, cur, key, capture, retryCount, timeout).' },
                { id: 'b', label: 'An open public enum expecting every caller to match every variant exhaustively.' },
                { id: 'c', label: 'Exposing the raw internal HashMap<String, Object> so callers read any key.' },
                { id: 'd', label: 'A non-exhaustive status type plus a Builder / Options struct with sensible defaults.' },
              ]}
              correctId="d"
              explanation="Non-exhaustive enums prepare callers for future variants, and Builder/Options structs let you add optional parameters without breaking existing call sites."
            />
          ),
          notes: (
            <div>
              <p>
                Notice how AWS SDK v2, Stripe&rsquo;s API, gRPC Protobufs, and OpenTelemetry all converge on the exact
                same recipe: additive options/builders, explicit deprecation windows, and never exposing mutable
                internal collections.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
