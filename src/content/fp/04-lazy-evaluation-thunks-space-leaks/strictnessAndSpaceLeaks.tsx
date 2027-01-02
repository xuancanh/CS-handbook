import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, MetricChart } from '@/primitives';
import { ThunkSpaceLeakLab } from './labs/ThunkSpaceLeakLab';

export const strictnessAndSpaceLeaksTopic: Topic = {
  id: 'strictness-annotations-space-leaks',
  number: '4.2',
  title: 'Strictness Annotations & Diagnosing Thunk Space Leaks',
  summary:
    'Find hidden gigabyte-sized thunk chains using heap profiling, eliminate them with bang patterns and strict fields, and learn why strictness analysis makes modern compilers fast.',
  status: 'ready',
  sections: [
    {
      id: 'sec-fp04-space-leaks',
      number: '4.2.1',
      title: 'Space Leaks, Strictness Annotations & Production Triage',
      depth: 'internals',
      summary:
        'Use interactive simulation, strictness annotations (! / seq / deepseq), and GHC profiling flags to crush thunk leaks.',
      terms: ['Space leak', 'Bang pattern (!)', 'StrictData', 'seq / deepseq', 'Strictness analysis'],
      slides: [
        {
          id: 'fp04-s6-interactive-lab',
          title: 'Interactive Lab: Graph Reduction & The Classic Mean Space Leak',
          subtitle: 'Compare Call-by-Name, Call-by-Need, leaky lazy accumulators, and strict bang-pattern fixes.',
          tag: 'Interactive Lab',
          visual: <ThunkSpaceLeakLab />,
          notes: (
            <div>
              <p>
                Click through all four tabs! First compare <strong>Call-by-Name</strong> (2 evaluations of <code className="mono">1 + 2</code>)
                with <strong>Call-by-Need</strong> (1 evaluation, overwritten in place).
              </p>
              <p>
                Then inspect the classic textbook production bug: <strong>Space Leak: Lazy Accumulator</strong> calculating{' '}
                <code className="mono">mean(xs)</code> by updating <code className="mono">(sum, count)</code>. Watch{' '}
                <strong>Live Heap Thunks</strong> climb linearly with every single input element — then switch to{' '}
                <strong>Fixed: Bang Patterns (!s, !c)</strong> and watch heap thunks drop flat to <strong>0</strong>!
              </p>
            </div>
          ),
        },
        {
          id: 'fp04-s7-diagnose-fix-code',
          title: 'Production Triage: Fixing a Leaky Stats Fold',
          subtitle: 'Three exact tools: Strict data fields, BangPatterns, and strict foldl\'.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Diagnosing & Fixing a Thunk Leak (Haskell-style Pseudo in Python Highlight)"
              filename="space_leak_fix.hs"
              language="python"
              code={`# BAD: Lazy accumulator inside tuple -> O(N) thunk chain (~640 MB at 10M!)
# mean xs = sum_val / count
#   where (sum_val, count) = foldl (\(s, c) x -> (s + x, c + 1)) (0, 0) xs

# FIX 1: Define a strict product record (StrictData / bang fields '!')
# data Acc = Acc {-# UNPACK #-} !Double {-# UNPACK #-} !Int

# FIX 2: Use strict foldl' AND force fields before recursing
def mean_strict(xs):
    acc_sum = 0.0   # unboxed Double in CPU register xmm0
    acc_cnt = 0     # unboxed Int64 in CPU register rax
    for x in xs:
        acc_sum += x
        acc_cnt += 1
    return acc_sum / acc_cnt

# GHC Production Profiling Playbook (run on real binary):
#   my-svc +RTS -hy -p -RTS   # heap profile by closure type (look for THUNK!)
#   hp2ps -c my-svc.hp        # render memory-over-time sawtooth / mountain`}
              steps={[
                {
                  title: 'Spot the hidden thunk trap',
                  lines: [1, 2, 3],
                  tag: 'Root Cause',
                  explanation:
                    'Using plain lazy foldl with a lazy tuple (s, c) builds two 10-million-node thunk chains on the heap. Even switching to foldl\' alone would STILL leak because forcing (s, c) to WHNF leaves s+x and c+1 unevaluated!',
                },
                {
                  title: 'Strict + UNPACK fields flatten memory',
                  lines: [5, 6],
                  tag: 'Fix',
                  explanation:
                    'Bang fields (!) force arithmetic to WHNF before storing. UNPACK inlines the raw 64-bit Double/Int directly inside the Acc constructor — eliminating pointer chasing completely.',
                },
                {
                  title: 'Matches tight register-only machine code',
                  lines: [8, 9, 10, 11, 12, 13, 14, 15],
                  tag: 'O(1) Space',
                  explanation:
                    'Once strictness analysis proves acc_sum and acc_cnt are always demanded, GHC worker-wrapper transformation compiles the fold to this exact zero-allocation register loop.',
                },
                {
                  title: 'Profile closure types in production',
                  lines: [17, 18, 19],
                  tag: 'Triage',
                  explanation:
                    'In GHC, a rising ramp of `THUNK` or `(+), (-)` closures in `-hy` or `-hT` heap profiles (or eventlog) immediately pinpoints the exact allocating function.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Staff-level diagnostic instinct: whenever a lazy service shows mysterious linearly growing RAM and huge GC pauses right
                at request end (when it finally prints or serializes JSON), suspect a <strong>thunk chain</strong> first. Always check
                both (1) the outer fold (<code className="mono">foldl'</code> instead of <code className="mono">foldl</code>) AND
                (2) every field of the accumulator record (<code className="mono">!</code> strictness annotations /{' '}
                <code className="mono">StrictData</code>).
              </p>
            </div>
          ),
        },
        {
          id: 'fp04-s8-metrics-and-check',
          title: 'Impact of Strictness, Modern GHC (2024–2026) & Check',
          subtitle: 'Why modern FP ecosystems mix explicit laziness with strict-by-default data.',
          tag: 'SOTA & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Peak Heap Memory: Streaming Mean of 5,000,000 Doubles"
                defaultScale="log"
                items={[
                  {
                    label: 'Lazy foldl + lazy tuple (s, c)',
                    sublabel: '10M unevaluated thunk closures (~40–64 B each)',
                    value: 480,
                    displayValue: '~480 MB',
                    tone: 'danger',
                  },
                  {
                    label: "foldl' + lazy tuple (only WHNF)",
                    sublabel: 'outer pair forced, inner s+x and c+1 still leak!',
                    value: 420,
                    displayValue: '~420 MB',
                    tone: 'danger',
                  },
                  {
                    label: "foldl' + Strict UNPACK Acc !Double !Int",
                    sublabel: 'zero thunks, fits inside 2 CPU registers',
                    value: 0.1,
                    displayValue: '~32 B (O(1))',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative peak residency showing why WHNF-forcing the outer tuple alone barely reduces the leak."
              />

              <Callout kind="research" title="2024–2026 SOTA: Strict-by-Default + Opt-in Laziness">
                Modern functional languages (OCaml 5, Rust, Lean 4, Gleam, Scala 3, Koka) default to <strong>strict</strong> evaluation
                and offer explicit opt-in lazy streams/generators (<code>Seq</code>, <code>Iterator</code>, <code>LazyList</code>).
                Even in Haskell, production teams routinely enable <code>{`{-# LANGUAGE StrictData #-}`}</code> and use GHC 9.10&apos;s
                improved demand/strictness analyzer + <code>nothunks</code> CI assertions to guarantee zero accidental thunks in long-lived state!
              </Callout>

              <CheckQuestion
                prompt="You changed foldl to strict foldl' when tracking (sum, count) over 5M numbers, yet heap memory STILL explodes to 420 MB. Why?"
                options={[
                  { id: 'a', label: "foldl' only forces the outer pair constructor (,) to WHNF, leaving sum and count as inner thunks" },
                  { id: 'b', label: "foldl' is implemented using foldr internally on 64-bit CPUs" },
                  { id: 'c', label: 'Floating-point division allocates 400 MB of rounding tables' },
                  { id: 'd', label: 'GHC disables garbage collection during loops longer than 1M steps' },
                ]}
                correctId="a"
                explanation="foldl' applies seq to the accumulator (sum, count). Because (,) is already a data constructor, WHNF is satisfied immediately without evaluating sum + x or count + 1 inside! Fixing it requires strict fields (!sum, !count) or deepseq."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the <strong>nothunks</strong> library solves this in production Haskell (used heavily inside Cardano
                consensus nodes): in tests, you assert that your long-lived application state contains literally zero unexpected thunk
                closures after every transition — turning a silent memory bomb into an instant CI failure!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
