import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

const TINY_UTM_PYTHON = `def run_tm(table, blank, tape_str, start='A', halt=('HALT',), max_steps=1000):
    tape = {i: ch for i, ch in enumerate(tape_str)}
    head, state = 0, start
    for step in range(1, max_steps + 1):
        sym = tape.get(head, blank)
        if (state, sym) not in table:
            return state, step - 1, tape  # stuck / reject
        write, move, nxt = table[(state, sym)]
        tape[head] = write
        head += 1 if move == 'R' else -1
        state = nxt
        if state in halt:
            return state, step, tape      # accepted / halted!
    return 'TIMEOUT', max_steps, tape`;

export const churchTuringAndEquivalenceTopic: Topic = {
  id: 'church-turing-and-equivalence',
  number: '4.2',
  title: 'Church–Turing Thesis, λ-Calculus, μ-Recursion & Busy Beaver',
  summary:
    'Discover the miraculous 1936 convergence of Turing Machines, untyped λ-calculus, and μ-recursive functions — then prove Busy Beaver uncomputability and inspect the 2024–2025 BB(5) breakthrough!',
  status: 'ready',
  sections: [
    {
      id: 'lambda-and-mu-recursion',
      number: '4.3',
      title: 'Untyped λ-Calculus & Partial μ-Recursive Functions',
      depth: 'internals',
      summary: 'Three completely different mathematical traditions independently invented in the 1930s turned out to compute the exact same functions!',
      terms: ['Church–Turing thesis', 'λ-calculus', 'β-reduction', 'Church numerals', 'μ-recursive functions', 'Ackermann function'],
      slides: [
        {
          id: 'toc-04-three-models',
          title: 'The 1936 Convergence: Three Totally Different Worlds Collide',
          subtitle: 'Imperative tape manipulation, pure anonymous functions, and numeric recursion all define the EXACT same computability!',
          tag: 'Primer',
          takeaway: 'Church–Turing Thesis: "intuitively computable by any finite algorithm" ≡ "computable by a Turing Machine."',
          visual: (
            <div className="lab-grid-3">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Turing Machines (1936)</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Imperative read/write head moving over cells. Ancestor of C, assembly, and x86/ARM CPUs.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Untyped λ-Calculus (1936)</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Alonzo Church&apos;s 3-rule function language: variable <span className="mono">x</span>, abstraction{' '}
                  <span className="mono">λx.M</span>, application <span className="mono">M N</span>. Ancestor of Lisp,
                  Haskell, OCaml!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">
                  <span style={{ textTransform: 'none' }}>μ</span>-Recursive Functions (Gödel–Kleene)
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Zero, successor, projection, composition, primitive recursion, and unbounded search{' '}
                  <span className="mono">μy.[f(x, y) = 0]</span>.
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Why is the <strong>Church–Turing Thesis</strong> a &quot;thesis&quot; instead of a &quot;theorem&quot;?
              Because &quot;humanly effective algorithm&quot; is an informal notion — you cannot prove an informal concept
              equals a formal one! What <em>is</em> a proven theorem is that Turing Machines, λ-calculus,{' '}
              <span className="mono">μ</span>-recursive functions, Post tag systems, counter machines, and cellular
              automata (Rule 110!) are all <strong>mutually equivalent</strong>.
            </p>
          ),
        },
        {
          id: 'toc-04-beta-reduction-worked',
          title: 'Worked Example: Church Numerals & β-Reduction',
          subtitle: 'Encode natural numbers as "how many times to apply function f to x" — pure functions, zero primitive ints!',
          tag: 'Worked Example',
          fragments: 1,
          takeaway: 'Every β-reduction step substitutes the argument expression for the bound parameter: (λx. M) N →β M[x := N].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Church Numerals & Successor Function</div>
                <MathFormula
                  display
                  tex={'\\begin{aligned} \\overline{0} &= \\lambda f.\\,\\lambda x.\\, x \\\\ \\overline{1} &= \\lambda f.\\,\\lambda x.\\, f\\,x \\\\ \\overline{2} &= \\lambda f.\\,\\lambda x.\\, f\\,(f\\,x) \\\\ \\mathsf{SUCC} &= \\lambda n.\\,\\lambda f.\\,\\lambda x.\\, f\\,(n\\,f\\,x) \\end{aligned}'}
                />
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Hand Evaluation: Applying Numeral 2 to (+1) and 0</div>
                  <MathFormula
                    display
                    tex={'\\begin{aligned} (\\lambda f.\\,\\lambda x.\\, f(fx))\\;(\\lambda y.\\, y+1)\\;0 &\\xrightarrow{\\beta} (\\lambda x.\\, (\\lambda y.\\,y+1)((\\lambda y.\\,y+1)x))\\;0 \\\\ &\\xrightarrow{\\beta} (\\lambda y.\\,y+1)((\\lambda y.\\,y+1)0) \\\\ &\\xrightarrow{\\beta} (\\lambda y.\\,y+1)(1) \\xrightarrow{\\beta} 2 \\end{aligned}'}
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Even recursion without function names works inside untyped λ-calculus via the famous{' '}
              <strong>Y combinator</strong>: <span className="mono">Y = λf. (λx. f (x x)) (λx. f (x x))</span>!
              Because <span className="mono">(λx. x x)(λx. x x)</span> loops forever (non-terminating reduction), untyped
              λ-calculus is Turing-complete.
            </p>
          ),
        },
        {
          id: 'toc-04-mu-recursion',
          title: 'Why Primitive Recursion Isn’t Enough: μ-Minimization & Ackermann',
          subtitle: 'Bounded for-loops terminate always — adding unbounded while-search (μ) unlocks full Turing completeness.',
          tag: 'Internals',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Primitive Recursive (Like Bounded For-Loops)</div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Covers addition, multiplication, factorial, primality testing, and almost all everyday math. Every
                  primitive recursive function is <strong>guaranteed to halt</strong> (total!).
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                <div className="panel-box-title">
                  Unbounded <span style={{ textTransform: 'none' }}>μ</span>-Minimization (Like While-Loops)
                </div>
                <MathFormula display tex={'\\mu y.\\,[f(\\vec{x}, y) = 0] = \\text{least } y \\ge 0 \\text{ s.t. } f(\\vec{x}, y) = 0'} />
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  If no such <span className="mono">y</span> exists, loops forever (partial!). Also, the{' '}
                  <strong>Ackermann function</strong> <span className="mono">A(m, n)</span> is total &amp; computable yet
                  outgrows <em>every</em> primitive recursive function!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the astonishing value of <span className="mono">A(4, 2) = 2^{'{65,536}'} − 3</span> (almost 20,000
              decimal digits!). That&apos;s why the inverse Ackermann function <span className="mono">α(n) ≤ 4</span>{' '}
              appears in Union-Find complexity: even for <span className="mono">n = 10^{'{80}'}</span> (atoms in the
              universe), <span className="mono">α(n)</span> stays tiny!
            </p>
          ),
        },
        {
          id: 'toc-04-check-models',
          title: 'Quick Check: Primitive Recursion vs. Turing Completeness',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which addition elevates primitive recursive functions (bounded for-loops) to full Turing-complete μ-recursive functions?"
              options={[
                { id: 'a', label: 'Adding multiplication and exponentiation.' },
                { id: 'b', label: 'Adding arrays of fixed size.' },
                { id: 'c', label: 'Adding unbounded minimization (μy.[f(x, y) = 0]), equivalent to a while-loop that may not terminate.' },
                { id: 'd', label: 'Adding negative integers.' },
              ]}
              correctId="c"
              explanation="Every primitive recursive function is guaranteed to halt, so it cannot even enumerate all total computable functions (diagonalization produces one that escapes — like Ackermann!). Unbounded μ-minimization allows non-termination and makes the model equivalent to Turing Machines."
            />
          ),
          notes: (
            <p>
              Fun connection to modern engineering: eBPF in the Linux kernel intentionally forbids unbounded loops
              (verifying termination statically), keeping eBPF programs safe and decidable — just like primitive
              recursion!
            </p>
          ),
        },
      ],
    },
    {
      id: 'busy-beaver-and-sota',
      number: '4.4',
      title: 'Tiny UTM Interpreter & Busy Beaver Uncomputability',
      depth: 'sota',
      summary: 'See a real 14-line universal simulator, prove Radó’s Busy Beaver function BB(n) outgrows every computable function, and highlight the historic 2024–2025 BB(5) proof!',
      terms: ['Busy Beaver BB(n)', 'Σ(n) vs S(n)', 'Uncomputable function', 'BB(5) = 47,176,870', 'Coq / Rocq proof'],
      slides: [
        {
          id: 'toc-04-utm-code',
          title: 'A Complete Universal Turing Machine Simulator in 14 Lines',
          subtitle: 'Every transition table is just a dictionary mapping (state, symbol) → (write, move, next).',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Universal TM Interpreter (Python)"
              filename="utm.py"
              language="python"
              code={TINY_UTM_PYTHON}
              steps={[
                {
                  title: 'Sparse infinite tape dictionary',
                  lines: [2, 3],
                  tag: 'STATE',
                  explanation:
                    'Any unvisited cell defaults to blank symbol, giving us a conceptually doubly-infinite tape indexed by arbitrary signed integers.',
                },
                {
                  title: 'Lookup transition δ(state, sym)',
                  lines: [5, 6, 7],
                  tag: 'READ',
                  explanation:
                    'Missing entry means the TM halts without accepting (reject).',
                },
                {
                  title: 'Write, move L/R, advance state',
                  lines: [8, 9, 10, 11],
                  tag: 'STEP',
                  explanation:
                    'One atomic Turing step! Notice how simple the entire execution model of modern computation really is.',
                },
                {
                  title: 'Check halt state or step budget',
                  lines: [12, 13, 14],
                  tag: 'HALT',
                  explanation:
                    'We pass max_steps strictly because the Halting Problem is undecidable — without a timeout, this interpreter could loop forever!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Stare at line 14: <span className="mono">max_steps</span> is not just defensive programming — in Chapter 5
              we will prove mathematically that <em>no algorithm in the universe</em> can remove{' '}
              <span className="mono">max_steps</span> and reliably tell you whether an arbitrary{' '}
              <span className="mono">table</span> will ever halt!
            </p>
          ),
        },
        {
          id: 'toc-04-bb-chart',
          title: 'Radó’s Busy Beaver Function: The Fastest-Growing Known Values',
          subtitle: 'S(n) = maximum steps a halting n-state, 2-symbol TM can run on an all-blank tape before halting.',
          tag: 'SOTA 2024–2026',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Busy Beaver Maximum Steps S(n) / BB(n) — Log₁₀ Scale"
                defaultScale="log"
                items={[
                  { label: 'n = 1 state', sublabel: '1 one written', value: 1, displayValue: '1 step', tone: 'ok' },
                  { label: 'n = 2 states', sublabel: '4 ones written', value: 6, displayValue: '6 steps', tone: 'ok' },
                  { label: 'n = 3 states (in our lab!)', sublabel: '6 ones written', value: 14, displayValue: '14 steps', tone: 'accent' },
                  { label: 'n = 4 states', sublabel: '13 ones written (Brady 1983)', value: 107, displayValue: '107 steps', tone: 'warn' },
                  { label: 'n = 5 states (PROVED 2024!)', sublabel: '4,098 ones — Coq/Rocq verified', value: 47176870, displayValue: '47,176,870', tone: 'purple' },
                ]}
                footnote="And BB(6) > 10↑↑15 (tetration tower of fifteen 10s!) — utterly dwarfs the atoms in the observable universe (~10⁸⁰)!"
              />
              <Callout kind="research" title="Historic Breakthrough: BB(5) Solved (July 2024, Coq/Rocq)">
                After 40 years as an open problem, the open-source <strong>bbchallenge</strong> collaboration formally
                proved and machine-checked in <strong>Coq (Rocq)</strong> that{' '}
                <strong>BB(5) = 47,176,870 steps</strong> (outputting 4,098 ones), classifying every single holdout
                5-state machine!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Wait until you run <strong>BB(3)</strong> in our interactive lab at the end of this chapter! You can watch
              a tiny 3-state, 6-rule table bounce back and forth to write 6 ones and halt in exactly 14 steps. Imagine
              that BB(5) — only <strong>2 states larger</strong> — runs for <strong>47 million steps</strong>, and BB(6)
              encodes Collatz-like arithmetic conjectures that defeat current mathematics!
            </p>
          ),
        },
        {
          id: 'toc-04-bb-uncomputable-proof',
          title: 'Proof: Busy Beaver Σ(n) Is Uncomputable!',
          subtitle: 'If any algorithm could compute Σ(n), we could build a bigger machine that beats its own maximum — contradiction!',
          tag: 'Proof',
          visual: (
            <Derivation
              title="Proof That Σ(n) Outgrows Every Computable Function (Radó, 1962)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Suppose Σ(n) is computable',
                  tex: '\\exists \\text{ TM } B \\text{ computing } \\Sigma(n) \\text{ (max 1s written by halting } n\\text{-state TM)}',
                  note: 'B always halts and leaves Σ(n) ones on the tape for any input n.',
                },
                {
                  label: 'Build a clean "compute & beat" machine M_k',
                  tex: 'M_k: \\text{write } k \\text{ ones} \\xrightarrow{D} 2k \\xrightarrow{B} \\Sigma(2k) \\xrightarrow{+1} \\Sigma(2k) + 1 \\text{ ones, HALT!}',
                  note: 'Using fixed helper machines D (double) and B (compute Σ), M_k has total state count k + c for some constant c!',
                },
                {
                  label: 'Choose k large enough that 2k > k + c',
                  tex: 'k > c \\implies \\text{states}(M_k) = k + c < 2k',
                  note: 'Because Σ is strictly increasing, a machine with fewer than 2k states cannot write more than Σ(2k) ones!',
                },
                {
                  label: 'Instant contradiction!',
                  tex: '\\Sigma(2k) + 1 \\le \\Sigma(k + c) < \\Sigma(2k) \\quad \\bot',
                  note: 'M_k halts with strictly MORE ones than the maximum possible for its size — impossible! Thus Σ(n) is UNCOMPUTABLE.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Even wilder: if you knew an upper bound on <span className="mono">S(n)</span>, you could solve the{' '}
              <strong>Halting Problem</strong> for all <span className="mono">n</span>-state machines simply by running
              them for <span className="mono">S(n)</span> steps! That means any algorithm computing Busy Beaver is
              strictly harder than computing arithmetic — and in fact some values of <span className="mono">BB(n)</span>{' '}
              (for <span className="mono">n ≤ 745</span>, proved in 2016/2020) are even{' '}
              <strong>independent of ZFC set theory</strong>!
            </p>
          ),
        },
        {
          id: 'toc-04-check-bb',
          title: 'Quick Check: Why BB(n) Solves Halting for n-State TMs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Suppose an oracle handed you the exact number S(10) (maximum steps of any halting 10-state TM on a blank tape). How could you decide whether a specific 10-state TM M halts on a blank tape?"
              options={[
                { id: 'a', label: 'You still could not decide — Halting is independent of S(10).' },
                { id: 'b', label: 'Run M for S(10) + 1 steps: if it has not halted by then, it is guaranteed to loop forever!' },
                { id: 'c', label: 'Check whether M has more than 10 transitions.' },
                { id: 'd', label: 'Convert M into a DFA and check for cycles.' },
              ]}
              correctId="b"
              explanation="By definition of S(10), EVERY halting 10-state TM halts in at most S(10) steps. So any 10-state TM still running at step S(10) + 1 can never halt — it must loop forever!"
            />
          ),
          notes: (
            <p>
              That is why <span className="mono">S(n)</span> is uncomputable: if we could compute <span className="mono">S(n)</span>{' '}
              for all <span className="mono">n</span>, we could solve the Halting Problem for every single Turing Machine!
            </p>
          ),
        },
      ],
    },
  ],
};
