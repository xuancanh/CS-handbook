import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, MetricChart } from '@/primitives';

function ExpressionMatrixSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Wadler Expression Problem 2D matrix contrasting OOP extensibility on rows versus FP/Visitor extensibility on columns"
    >
      {/* Left: OOP */}
      <rect x="18" y="20" width="234" height="175" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="135" y="44" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">OOP Subtyping</text>
      <text x="135" y="64" textAnchor="middle" fontSize="10" fill="var(--ok)">+ New Variant: EASY (new class)</text>
      <text x="135" y="80" textAnchor="middle" fontSize="10" fill="var(--danger)">+ New Op: HARD (edit all classes)</text>
      <rect x="44" y="96" width="84" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="86" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Lit.eval</text>
      <rect x="138" y="96" width="84" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="180" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">Lit.print*</text>
      <rect x="44" y="138" width="84" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="86" y="158" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">Mul.eval</text>
      <rect x="138" y="138" width="84" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="180" y="158" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">Mul.print</text>

      {/* Middle: ADT / Visitor */}
      <rect x="273" y="20" width="234" height="175" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="390" y="44" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">ADT / Visitor</text>
      <text x="390" y="64" textAnchor="middle" fontSize="10" fill="var(--danger)">+ New Variant: HARD (edit all fns)</text>
      <text x="390" y="80" textAnchor="middle" fontSize="10" fill="var(--ok)">+ New Op: EASY (new visitor/fn)</text>
      <rect x="299" y="96" width="84" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="341" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">eval(Lit)</text>
      <rect x="393" y="96" width="84" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="435" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">print(Lit)</text>
      <rect x="299" y="138" width="84" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="341" y="158" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">eval(Mul)*</text>
      <rect x="393" y="138" width="84" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="435" y="158" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">print(Mul)*</text>

      {/* Right: Object Algebras */}
      <rect x="528" y="20" width="234" height="175" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="645" y="44" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">Object Algebras</text>
      <text x="645" y="64" textAnchor="middle" fontSize="10" fill="var(--ok)">+ New Variant: extend ExprAlg</text>
      <text x="645" y="80" textAnchor="middle" fontSize="10" fill="var(--ok)">+ New Op: impl ExprAlg&lt;T&gt;</text>
      <rect x="554" y="96" width="84" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="596" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">EvalAlg</text>
      <rect x="648" y="96" width="84" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="690" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">PrintAlg</text>
      <rect x="554" y="138" width="178" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="643" y="158" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">MulAlg extends ExprAlg</text>
    </svg>
  );
}

export const visitorExpressionProblemAlgebrasTopic: Topic = {
  id: 'visitor-expression-problem-algebras',
  number: '5.3',
  title: 'Visitor, ADTs, Expression Problem & Object Algebras',
  summary:
    'Double dispatch internals, Wadler’s Expression Problem, closed sealed hierarchies vs open extension, and solving both axes with Object Algebras.',
  status: 'ready',
  sections: [
    {
      id: 'wadler-expression-problem',
      number: '5.3.1',
      title: 'Visitor vs ADTs & Wadler’s Expression Problem',
      depth: 'internals',
      summary:
        'Why OOP and FP make opposite extensibility promises — and how Visitor flips OOP inside out via double dispatch.',
      terms: ['Expression Problem', 'Double Dispatch', 'Visitor Pattern', 'Algebraic Data Type', 'Sealed Hierarchy'],
      slides: [
        {
          id: 'expression-problem-primer',
          title: 'What Is Wadler’s Expression Problem?',
          subtitle: 'Extending BOTH data shapes AND operations without editing old code',
          tag: 'Core Theory',
          fragments: 2,
          takeaway: 'Every AST or plugin architecture must choose which axis changes most often: variants or operations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="invariant" title="Philip Wadler’s Formulation (1998)">
                Can you define a data type (e.g., an arithmetic expression with <code>Lit</code> and <code>Add</code>)
                so that you can independently add:
                <br />
                (1) <strong>New data variants</strong> (like <code>Mul</code>), AND
                <br />
                (2) <strong>New operations</strong> (like <code>prettyPrint</code> or <code>typeCheck</code>),
                <br />
                <em>without recompiling/modifying existing code, while keeping full static type safety?</em>
              </Callout>
              <Fragment index={1}>
                <MathFormula
                  display
                  tex="\text{Edit Cost (OOP)} = O(V) \text{ per new Op}, \qquad \text{Edit Cost (ADT/Visitor)} = O(O) \text{ per new Variant}"
                />
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  where <MathFormula tex="V" /> is the number of data variants (rows) and <MathFormula tex="O" /> is the
                  number of operations (columns).
                </p>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Vocabulary check:</strong> An <strong>Algebraic Data Type (ADT)</strong> (Rust{' '}
                  <code>enum</code>, Scala <code>enum</code>, Java <code>sealed interface</code>) is a closed sum type
                  where the compiler knows every possible variant and enforces exhaustive pattern matching.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Philip Wadler coined the name &ldquo;Expression Problem&rdquo; on the Java-genericity mailing list in
                1998. Imagine a compiler AST with two variants (<code>Lit</code>, <code>Add</code>) and two operations
                (<code>eval</code>, <code>print</code>). That forms a 2&times;2 grid of implementations.
              </p>
              <p>
                In <strong>OOP</strong>, each row (variant) is a class, so adding a row is easy (write one new class),
                while adding a column (operation) touches all <code>V</code> existing classes. In{' '}
                <strong>functional ADTs</strong> (or Visitor), each column is a function/class, so adding a column is
                easy, while adding a row touches all <code>O</code> existing functions.
              </p>
              <p>
                Your architecture choice is therefore empirical: <em>which dimension changes more frequently in your
                domain?</em>
              </p>
            </div>
          ),
        },
        {
          id: 'expression-matrix-diagram',
          title: 'Visual Matrix: OOP vs ADT/Visitor vs Object Algebras',
          subtitle: 'Red cells marked * force you to reopen and edit previously tested code',
          tag: 'Diagram',
          visual: <ExpressionMatrixSvg />,
          notes: (
            <div>
              <p>
                Compare the three columns in the diagram:
              </p>
              <ul>
                <li>
                  <strong>OOP Subtyping (left):</strong> Adding <code>Mul</code> is pure green (new class). Adding{' '}
                  <code>print()</code> turns <code>Lit</code> red because you had to reopen <code>Lit</code>.
                </li>
                <li>
                  <strong>ADT / Visitor (middle):</strong> Adding <code>print()</code> is pure green (new function or
                  Visitor). Adding <code>Mul</code> turns both <code>eval</code> and <code>print</code> red because
                  every switch/Visitor must handle the new variant.
                </li>
                <li>
                  <strong>Object Algebras (right):</strong> Wait — how is everything green? Instead of constructing
                  fixed AST node classes, you build expressions against a generic factory interface{' '}
                  <code>ExprAlg&lt;E&gt;</code>! We trace it step by step in two slides.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'visitor-double-dispatch-code',
          title: 'Internals: How Visitor Emulates Pattern Matching via Double Dispatch',
          subtitle: 'Two virtual calls recover BOTH the concrete node type and the concrete visitor type',
          tag: 'Double Dispatch',
          visual: (
            <CodeWalkthrough
              title="Double Dispatch vs Exhaustive ADT Match"
              filename="dispatch.rs"
              language="rust"
              code={`// 1) Closed ADT (Rust / Java 21 sealed / Kotlin): 1 jump table
enum Expr { Lit(i64), Add(Box<Expr>, Box<Expr>) }

fn eval(e: &Expr) -> i64 {
    match e {
        Expr::Lit(n)    => *n,
        Expr::Add(a, b) => eval(a) + eval(b),
    }
}

// 2) Visitor equivalent (when language lacks sum types):
//    Call #1: node.accept(visitor)   -> dispatches on node runtime type
//    Call #2: visitor.visit_add(self) -> dispatches on visitor runtime type`}
              steps={[
                {
                  title: '1. Closed ADT compiles to a single tag branch',
                  lines: [2, 4, 5, 6, 7, 8],
                  explanation:
                    'No separate visitor hierarchy or accept() boilerplate. Compiler errors immediately if a variant is missing.',
                },
                {
                  title: '2. Visitor requires two indirect calls',
                  lines: [11, 12, 13],
                  explanation:
                    'Single-dispatch OOP only picks the method using the receiver (this). accept() resolves the node type, then calls visit_add(self) to resolve the operation.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Many developers memorize the Visitor pattern as weird boilerplate (<code>accept</code> calling{' '}
                <code>visitFoo</code>). Its purpose becomes crystal clear once you realize it is simply{' '}
                <strong>manual double dispatch</strong> in languages that historically lacked algebraic sum types and
                pattern matching.
              </p>
              <p>
                In 2024–2026, Java 21–24 (<code>sealed interface</code> + <code>switch</code> patterns), Kotlin, Swift,
                Scala 3, and Rust make ADTs drastically cleaner than GoF Visitor whenever the set of data variants is
                stable (like SQL ASTs, JSON values, or compiler IRs).
              </p>
            </div>
          ),
        },
        {
          id: 'object-algebras-code',
          title: 'Object Algebras: Solving Both Axes in Nominal OOP',
          subtitle: 'Oliveira & Cook (2012): factory interfaces parameterized by the result type',
          tag: 'SOTA Pattern',
          visual: (
            <CodeWalkthrough
              title="Object Algebra (Tagless Final in OOP)"
              filename="object_algebra.py"
              language="python"
              code={`from typing import Generic, Protocol, TypeVar
E = TypeVar("E")

class ExprAlg(Protocol[E]):
    def lit(self, n: int) -> E: ...
    def add(self, a: E, b: E) -> E: ...

# Extension 1: Add NEW variant WITHOUT editing ExprAlg
class MulAlg(ExprAlg[E], Protocol[E]):
    def mul(self, a: E, b: E) -> E: ...

# Extension 2: Add operations independently
class EvalAlg:
    def lit(self, n: int) -> int: return n
    def add(self, a: int, b: int) -> int: return a + b

class EvalMulAlg(EvalAlg):
    def mul(self, a: int, b: int) -> int: return a * b

# Program works with ANY interpreter: (2 + 3) * 4 = 20
def program(alg: MulAlg[E]) -> E:
    return alg.mul(alg.add(alg.lit(2), alg.lit(3)), alg.lit(4))`}
              steps={[
                {
                  title: '1. Generic algebra interface defines base variants',
                  lines: [4, 5, 6],
                  explanation:
                    'E is the abstract representation type (int for eval, str for pretty-print, AST node for optimization).',
                },
                {
                  title: '2. Sub-interface adds Mul with zero edits to ExprAlg',
                  lines: [9, 10],
                  explanation:
                    'Existing implementations of ExprAlg remain untouched and still compile.',
                },
                {
                  title: '3. Operations inherit and compose cleanly',
                  lines: [13, 14, 15, 17, 18],
                  explanation:
                    'EvalMulAlg reuses EvalAlg for lit/add and adds only mul(). You can add PrintMulAlg in a brand-new file!',
                },
                {
                  title: '4. Hand-trace program(EvalMulAlg())',
                  lines: [21, 22],
                  explanation:
                    'lit(2)=2, lit(3)=3, add(2,3)=5, lit(4)=4, mul(5,4)=20 — zero intermediate AST heap nodes allocated!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Bruno Oliveira and William Cook published <strong>Object Algebras</strong> in ECOOP 2012 (the OOP
                cousin of Haskell/Scala&rsquo;s <em>Tagless Final</em>). Look at the clever inversion: instead of
                storing data inside concrete <code>AddNode</code> objects, your program asks an abstract factory{' '}
                <code>alg</code> to interpret constructors directly into the target type <code>E</code>.
              </p>
              <p>
                Trace <code>program(EvalMulAlg())</code> by hand: <code>lit(2)</code> returns integer <code>2</code>,{' '}
                <code>lit(3)</code> returns <code>3</code>, <code>add(2, 3)</code> returns <code>5</code>, and{' '}
                <code>mul(5, 4)</code> returns <strong>20</strong>. Pass a <code>PrintMulAlg</code> instead and the
                exact same <code>program</code> returns <code>&quot;((2 + 3) * 4)&quot;</code> — no AST allocated, and
                neither axis required modifying existing files!
              </p>
            </div>
          ),
        },
        {
          id: 'dispatch-perf-chart',
          title: 'Performance Reality: Dispatch & Layout Cost',
          subtitle: 'Approximate single-node evaluation latency in modern compiled runtimes',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Typical Dispatch Overhead per Node Evaluation (ns, lower is faster)"
              defaultScale="linear"
              items={[
                { label: 'Closed ADT (tagged enum)', sublabel: 'Inline data + jump table', value: 0.9, displayValue: '0.9 ns', tone: 'ok' },
                { label: 'OOP Subtyping', sublabel: '1× vtable call + heap node', value: 1.8, displayValue: '1.8 ns', tone: 'accent' },
                { label: 'Object Algebra', sublabel: '1× interface call (no AST alloc)', value: 2.4, displayValue: '2.4 ns', tone: 'teal' },
                { label: 'Visitor Pattern', sublabel: '2× vtable calls (accept + visit)', value: 3.9, displayValue: '3.9 ns', tone: 'warn' },
              ]}
              footnote="Illustrative relative costs on modern x86-64 CPUs; actual timings depend on branch predictability and inlining (devirtualization / monomorphization)."
            />
          ),
          notes: (
            <div>
              <p>
                Performance usually follows memory layout and indirection count: a closed enum keeps variant tags and
                payloads inline (cache-friendly), whereas Visitor performs two virtual calls per node. Notice Object
                Algebras often beat OOP in practice when they skip allocating an intermediate AST altogether (fusion).
              </p>
              <p>
                <strong>Staff takeaway:</strong> Reach for closed ADTs first when variants are known (90% of domain
                models). Reach for OOP subtyping when plugins add new variants daily. Reach for Object Algebras /
                Tagless Final when building extensible DSLs, query builders, or multi-interpreter SDKs.
              </p>
            </div>
          ),
        },
        {
          id: 'expression-problem-check',
          title: 'Checkpoint: Picking the Right Extensibility Model',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You are building a SQL compiler whose 28 AST node types change maybe once a year, while engineers add 15 new optimization, lint, and codegen passes every quarter. Which representation minimizes edits to existing files?"
              options={[
                { id: 'a', label: 'OOP virtual methods placed on each of the 28 AST node classes.' },
                { id: 'b', label: 'A global Singleton holding void* pointers to mutable AST nodes.' },
                { id: 'c', label: 'Visitor pattern with one accept() method and no return types.' },
                { id: 'd', label: 'A closed ADT (sealed hierarchy / enum) with exhaustive pattern matching per pass.' },
              ]}
              correctId="d"
              explanation="When variants (rows) are stable and operations (columns) grow constantly, a closed ADT + exhaustive matching lets every new pass live in its own file while the compiler guarantees no node variant is forgotten."
            />
          ),
          notes: (
            <div>
              <p>
                This is why real compilers (rustc, Swift, TypeScript, modern Java javac/records) overwhelmingly favor
                closed sum types over classic OOP class methods for AST passes.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
