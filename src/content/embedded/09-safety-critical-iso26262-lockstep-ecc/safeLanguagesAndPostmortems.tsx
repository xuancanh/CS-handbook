import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
} from '@/primitives';

export const safeLanguagesAndPostmortemsTopic: Topic = {
  id: 'safe-languages-and-postmortems',
  number: '9.2',
  title: 'MISRA-C, Ferrocene Rust & Classic Embedded Postmortems',
  summary:
    'Comparing defensive C subsets (MISRA-C:2023) with qualified Rust toolchains (Ferrocene), and extracting timeless systems lessons from Mars Pathfinder, Toyota ETCS-i, and Ariane 5.',
  status: 'ready',
  sections: [
    {
      id: 'emb-09-sec-02',
      number: '9.2.1',
      title: 'MISRA-C vs. Ferrocene Qualified Rust',
      depth: 'sota',
      summary:
        'Preventing undefined behavior, buffer overflows, and data races before a binary ever flashes onto silicon.',
      terms: ['MISRA-C', 'Undefined Behavior', 'Ferrocene', 'ISO 26262 TCL', 'Memory Safety'],
      slides: [
        {
          id: 'emb-09-s05',
          title: 'MISRA-C:2023 vs. Ferrocene Qualified Rust',
          subtitle: 'Shifting safety guarantees from manual checklists to the type system and borrow checker',
          tag: 'Toolchain SOTA',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--warn)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>MISRA-C:2023 (Defensive C Subset)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.83rem', lineHeight: 1.55 }}>
                    <li>Bans ~175+ dangerous C patterns: no dynamic heap, no recursion, no implicit narrowing, no pointer arithmetic outside bounds.</li>
                    <li>Enforced via external static analyzers (Polyspace, Coverity, PC-lint, clang-tidy).</li>
                    <li>Massive legacy ecosystem &amp; certified compilers (Green Hills, Tasking, IAR).</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Ferrocene Rust (2024–2026 SOTA)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.83rem', lineHeight: 1.55 }}>
                    <li><strong>ISO 26262 ASIL-D &amp; IEC 61508 SIL-4</strong> qualified open-source Rust compiler (by Ferrous Systems).</li>
                    <li>Eliminates use-after-free, buffer overflows, and ISR/task data races <em>by construction</em> in safe Rust.</li>
                    <li><code>unsafe</code> blocks remain small, explicit, and audited under strict review gates (plus Kani/Miri verification).</li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <CodeWalkthrough
                  title="Eliminating Silent Integer Narrowing (MISRA Rule 10.3 vs. Safe Rust)"
                  filename="safety_cast.rs"
                  language="rust"
                  code={`// C pitfall: silent truncation on cast (int64 -> int16 wraps!)
// Safe Rust: explicit fallible conversion forces error handling
pub fn clamp_torque_cmd(raw_mNm: i32) -> Result<i16, SafetyFault> {
    // Reject impossible sensor values before casting to actuator width
    let bounded = i16::try_from(raw_mNm)
        .map_err(|_| SafetyFault::Overflow)?;
    Ok(bounded.clamp(-12_000, 12_000))
}`}
                  steps={[
                    {
                      title: 'Ban silent narrowing casts',
                      lines: [3, 4, 5, 6],
                      explanation:
                        'i16::try_from() makes integer overflow a compile-time-enforced Result path instead of silent two-complement wraparound (exactly the class of bug that destroyed Ariane 5!).',
                      tag: 'ARITHMETIC',
                    },
                    {
                      title: 'Explicit domain clamping',
                      lines: [7],
                      explanation:
                        'Defense-in-depth clamps the actuator command to physical hardware limits even after type conversion succeeds.',
                      tag: 'CLAMP',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                In 2024–2026, Ferrocene opened the door for automotive and aerospace teams to adopt Rust without
                abandoning certification compliance. Even teams staying on C adopt Rust idioms: explicit fixed-width
                types (<code>int16_t</code>), zero implicit conversions, and checked error returns.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'emb-09-sec-03',
      number: '9.2.2',
      title: 'Three Iconic Embedded Postmortems',
      depth: 'mechanism',
      summary:
        'Dissecting the root causes and permanent engineering fixes behind Mars Pathfinder, Ariane 5 Flight 501, and Toyota ETCS-i.',
      terms: ['Mars Pathfinder', 'Ariane 5', 'Toyota ETCS-i', 'Priority Inversion', 'Integer Overflow', 'Stack Overflow'],
      slides: [
        {
          id: 'emb-09-s06',
          title: 'Learning From History: Three Billion-Dollar Bugs',
          subtitle: 'Every one of these failures maps directly to a mechanism taught in this handbook',
          tag: 'Postmortems',
          visual: (
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>1. Mars Pathfinder (1997) — Unbounded Priority Inversion</div>
                <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5 }}>
                  <strong>Failure:</strong> Repeated watchdog resets on Mars surface during heavy science telemetry.{' '}
                  <strong>Root cause:</strong> A VxWorks mutual exclusion semaphore guarding the 1553 information bus
                  had <strong>priority inheritance disabled</strong>, letting a medium-priority communications task
                  preempt the low-priority bus owner while the high-priority bus manager starved until watchdog reset.{' '}
                  <strong>Fix:</strong> Earth engineers toggled a single flag (<code>SEM_INVERSION_SAFE</code>) via live
                  patch!
                </p>
              </div>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--warn)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>2. Ariane 5 Flight 501 (1996) — Unhandled 64-to-16-bit Overflow</div>
                <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5 }}>
                  <strong>Failure:</strong> Self-destructed 37 seconds after liftoff ($370M loss).{' '}
                  <strong>Root cause:</strong> Reused Ariane 4 inertial alignment code converted a 64-bit float
                  (horizontal velocity) into a <strong>16-bit signed integer</strong>. Ariane 5 accelerated faster,
                  overflowing 32,767 and throwing an unhandled Ada exception — crashing both identical redundant
                  computers in unison (common-mode failure!).
                </p>
              </div>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--purple)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>3. Toyota ETCS-i Analysis (2013 Barr Group Report) — Memory &amp; Safety Architecture</div>
                <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5 }}>
                  <strong>Findings:</strong> Deep court-ordered audit found <strong>no hardware memory protection (MPU)</strong>,
                  no ECC RAM on the main CPU, over 11,000 global variables, recursive functions risking stack overflow,
                  and a single task crash able to freeze throttle-command updates while the watchdog stayed fed.{' '}
                  <strong>Lesson:</strong> Modern ECUs enforce ISO 26262 freedom from interference (MPU), lockstep,
                  SECDED ECC, static stacks, and MISRA-C/Rust.
                </p>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the haunting thread tying all three disasters together: <strong>identical redundancy does NOT
                protect against software bugs!</strong> Ariane 5 had two inertial computers — both executed the exact
                same overflow and both died simultaneously. True fault tolerance requires both hardware redundancy
                <em>and</em> disciplined software verification.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-09-s07',
          title: 'Quick Check: Common-Mode Failure Analysis',
          subtitle: 'Verify what dual-core lockstep catches — and what it cannot catch',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="If Ariane 5 Flight 501 had run its exact same buggy 64-bit-to-16-bit conversion software on a modern dual-core lockstep CPU with SECDED SRAM ECC, what would have happened?"
              options={[
                { id: 'a', label: 'Lockstep would have automatically corrected the overflow and saved the rocket' },
                { id: 'b', label: 'Both primary and shadow cores would execute the exact same overflow identically — lockstep only catches random hardware divergence, not deterministic software bugs' },
                { id: 'c', label: 'SECDED ECC would detect the Ada exception as a double-bit SRAM error' },
                { id: 'd', label: 'Background scrubbing would clamp the horizontal velocity to 32,767' },
              ]}
              correctId="b"
              explanation="Lockstep compares two identical executions to detect random hardware glitches (like cosmic rays). A deterministic software bug produces the exact same wrong answer on both cores, so it must be caught by type safety, static analysis, bounds checks, and N-version/monitor architectures."
            />
          ),
          notes: (
            <div>
              <p>
                That distinction is one of the sharpest Staff-level safety interview questions in embedded systems:
                hardware redundancy protects against <em>random</em> faults; formal design, safe languages, and
                architectural monitors protect against <em>systematic</em> software defects.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
