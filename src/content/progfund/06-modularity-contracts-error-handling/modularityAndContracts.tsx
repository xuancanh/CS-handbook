import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';

function ModuleBoundarySvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between tangled global state and a clean opaque module boundary enforcing invariants"
    >
      <defs>
        <marker id="pf6Bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="pf6Ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Tangled */}
      <rect x="24" y="24" width="340" height="178" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="194" y="49" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--danger)">
        Anti-Pattern: Exposed Internals
      </text>

      <rect x="46" y="72" width="110" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="101" y="95" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">caller_A</text>
      <rect x="46" y="132" width="110" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="101" y="155" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">caller_B</text>

      <rect x="220" y="78" width="122" height="86" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="281" y="103" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">Global Fields</text>
      <text x="281" y="124" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">buf[], head, tail</text>
      <text x="281" y="144" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Anyone mutates!</text>

      <path d="M 156 91 L 214 106" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#pf6Bad)" />
      <path d="M 156 151 L 214 138" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#pf6Bad)" />
      <path d="M 156 98 L 214 148" fill="none" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#pf6Bad)" />

      {/* Clean Boundary */}
      <rect x="424" y="24" width="352" height="178" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="600" y="49" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        Clean Module: Opaque Handle &amp; Contract
      </text>

      <rect x="444" y="72" width="96" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="492" y="95" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">caller_A</text>
      <rect x="444" y="132" width="96" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="492" y="155" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">caller_B</text>

      <rect x="572" y="70" width="184" height="106" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <rect x="572" y="70" width="60" height="106" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="602" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">push()</text>
      <text x="602" y="136" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">pop()</text>

      <text x="694" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Private State</text>
      <text x="694" y="126" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">0 &lt;= len &lt;= cap</text>
      <text x="694" y="148" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">Always preserved!</text>

      <path d="M 540 91 L 568 106" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pf6Ok)" />
      <path d="M 540 151 L 568 136" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pf6Ok)" />
    </svg>
  );
}

export const modularityAndContractsTopic: Topic = {
  id: 'modularity-and-contracts',
  number: '6.1',
  title: 'Module Boundaries, Contracts & Invariants',
  summary:
    'Information hiding, deep vs. shallow modules, preconditions/postconditions/invariants, and parse-don’t-validate design.',
  status: 'ready',
  sections: [
    {
      id: 'module-boundaries-cohesion',
      number: '6.1.1',
      title: 'Module Boundaries, Information Hiding & Cohesion',
      depth: 'concept',
      summary: 'Why hiding representation behind a narrow seam prevents bugs from spreading across a codebase.',
      terms: ['Module boundary', 'Information hiding', 'Opaque handle', 'Cohesion', 'Coupling', 'Deep module'],
      slides: [
        {
          id: 'pf6-vocab-primer',
          title: 'Why Good Programs Build Walls Between Components',
          subtitle: 'Without boundaries, changing one field forces edits in forty files',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Make modules deep: a small, simple public interface hiding rich, well-protected internal state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <strong>The puzzle:</strong> Your ring buffer originally stored <code className="mono">int buf[64]</code> globally. Now three callers directly index <code className="mono">buf[head]</code>. When you switch to a dynamically growing array, all three callers silently corrupt memory.
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Vocabulary (1/2)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.55 }}>
                      <li><strong>Module boundary (API seam):</strong> The exact functions/types external callers are allowed to touch.</li>
                      <li><strong>Information hiding:</strong> Keeping internal structs, layouts, and helper logic private so they can change freely.</li>
                      <li><strong>Opaque handle:</strong> A pointer or type whose fields callers can pass around but never inspect directly (like C&apos;s <code className="mono">FILE *</code>).</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Vocabulary (2/2)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.55 }}>
                      <li><strong>Cohesion:</strong> How strongly the items inside one module belong together to solve one job.</li>
                      <li><strong>Coupling:</strong> How tightly two modules depend on each other&apos;s private details (aim for low coupling!).</li>
                      <li><strong>Deep module:</strong> Narrow interface, substantial implementation behind it (e.g., POSIX <code className="mono">read()</code>).</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="John Ousterhout’s Design Test">
                  A great module reduces the cognitive load of its caller. If you have to read a module&apos;s implementation to call it safely, the boundary is leaking.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>Notice why <code className="mono">FILE *</code> in C has stayed backwards-compatible for 50 years: callers never touch its internal buffer pointers or file descriptor fields directly — they only pass the opaque handle to <code className="mono">fread</code>, <code className="mono">fwrite</code>, and <code className="mono">fclose</code>. Information hiding turns local changes into safe changes.</p>
          ),
        },
        {
          id: 'pf6-boundary-svg',
          title: 'Exposed Globals vs. Opaque Module Boundary',
          subtitle: 'Every direct field write is an unchecked bypass around your invariants',
          tag: 'Visual Mental Model',
          visual: <ModuleBoundarySvg />,
          notes: (
            <div>
              <p>On the left, <strong>caller_A</strong> and <strong>caller_B</strong> both reach straight into <code className="mono">buf[]</code>, <code className="mono">head</code>, and <code className="mono">tail</code>. If <strong>caller_A</strong> increments <code className="mono">head</code> without wrapping modulo capacity, <strong>caller_B</strong> crashes out of bounds — even though caller_B did nothing wrong.</p>
              <p>On the right, the blue gatekeeper exposes only <code className="mono">push()</code> and <code className="mono">pop()</code>. Because no caller can bypass that gate, the module can mathematically guarantee <code className="mono">0 &lt;= len &lt;= cap</code> at every single instant.</p>
            </div>
          ),
        },
        {
          id: 'pf6-worked-refactor',
          title: 'Worked Example: Refactoring a Leaky CSV Reader',
          subtitle: 'Replacing hidden global state with an explicit, testable module handle',
          tag: 'Worked Example',
          visual: (
            <CodeWalkthrough
              title="From Hidden Global State to Safe Opaque Handle"
              filename="csv_reader.c"
              language="c"
              code={`// BEFORE: global state breaks if 2 files open at once!
// static char *g_line;
// static int   g_col;
// const char *csv_next_cell(void);

// AFTER: opaque handle declared in csv.h
typedef struct CsvReader CsvReader;

CsvReader *csv_open(const char *path, int *err);
int        csv_next_row(CsvReader *r, const char **cols, size_t max_cols);
void       csv_close(CsvReader *r); // accepts NULL safely`}
              steps={[
                {
                  title: 'Spot the Hidden Global Bug',
                  lines: [2, 3, 4],
                  tag: 'BEFORE',
                  explanation: 'Two callers interleaving csv_next_cell() overwrite the same global g_line and g_col. Impossible to use safely from threads or nested loops.',
                },
                {
                  title: 'Forward-Declare an Opaque Type',
                  lines: [7],
                  tag: 'SEAM',
                  explanation: 'Callers see only "struct CsvReader;" in the header. They cannot depend on sizeof(CsvReader) or mutate private fields.',
                },
                {
                  title: 'Explicit Lifecycle Pair (Open / Close)',
                  lines: [9, 10, 11],
                  tag: 'CONTRACT',
                  explanation: 'All state travels explicitly in r. Accepting NULL in csv_close(NULL) simplifies caller cleanup paths (just like free(NULL)).',
                },
              ]}
            />
          ),
          notes: (
            <p>A tiny rule of thumb: if you can instantiate <strong>two independent copies</strong> of a module side-by-side in a unit test without them interfering, you have eliminated hidden global coupling.</p>
          ),
        },
        {
          id: 'pf6-check-modularity',
          title: 'Quick Check: Evaluating Module Depth',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="Which change BEST improves a module's encapsulation when refactoring shared code?"
              options={[
                { id: 'a', label: 'Making all struct fields public so callers can optimize reads directly' },
                { id: 'b', label: 'Splitting a 20-line helper into 6 one-line wrapper functions exported in the header' },
                { id: 'c', label: 'Hiding internal representation behind an opaque handle and exposing minimal invariant-preserving operations' },
                { id: 'd', label: 'Storing per-request parser state in module-level global variables to remove pointer parameters' },
              ]}
              correctId="c"
              explanation="Hiding internals behind a narrow, invariant-preserving interface creates a deep module: callers cannot break internal state, and the maintainer can freely replace the underlying data structure without breaking external callers."
            />
          ),
          notes: (
            <p>Beware <strong>shallow over-abstraction</strong> (Option B): wrapping trivial one-liners behind public interfaces increases surface area without hiding complexity.</p>
          ),
        },
      ],
    },
    {
      id: 'contracts-and-invariants',
      number: '6.1.2',
      title: 'Preconditions, Postconditions & Invariants',
      depth: 'mechanism',
      summary: 'Design-by-Contract in practice: distinguishing programmer bugs (assertions) from untrusted input (validation) and encoding invariants in types.',
      terms: ['Precondition', 'Postcondition', 'Invariant', 'Assertion', 'Parse, don’t validate'],
      slides: [
        {
          id: 'pf6-contract-primer',
          title: 'The Three Pillars of Design by Contract',
          subtitle: 'Turning unspoken assumptions into checkable promises at every boundary',
          tag: 'Mechanism',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Precondition (Caller)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5 }}>
                    What must be true <em>before</em> calling a function. Example: <code className="mono">n &gt; 0</code> and <code className="mono">buf != NULL</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Postcondition (Callee)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5 }}>
                    What the function promises <em>on return</em> if its precondition held. Example: returned slice is sorted and has the same length.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Invariant (Always)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5 }}>
                    What remains true before and after <em>every</em> public call. Example: <code className="mono">0 &lt;= len &lt;= cap</code> in a dynamic vector.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Assertions vs. Runtime Input Validation">
                  <strong>Never use <code className="mono">assert()</code> to validate user/network input!</strong> In release builds (<code className="mono">-DNDEBUG</code>), C assertions vanish completely. Use explicit runtime checks returning errors for untrusted external data, and assertions only for impossible internal programmer bugs.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>A crisp boundary rule: <strong>validate at the outer edge</strong> (HTTP/CLI/disk) and return a structured error on bad input; <strong>trust or assert invariants inside</strong> so bugs fail loudly near their root cause instead of silently propagating corrupt values.</p>
          ),
        },
        {
          id: 'pf6-ring-trace',
          title: 'State Trace: Proving a Ring Buffer Invariant Holds',
          subtitle: 'Tracking capacity = 3, head, tail, and len across wrap-around',
          tag: 'Invariant Trace',
          visual: (
            <StateTrace
              title="Ring Buffer Invariant: tail == (head + len) % cap AND 0 <= len <= cap"
              columns={['Field / Formula', 'Value', 'Transition']}
              steps={[
                {
                  label: 'init(cap=3)',
                  summary: 'Empty ring: head=0, tail=0, len=0. Invariant holds.',
                  status: 'ok',
                  state: {
                    head: '0',
                    tail: '0',
                    len: '0 (<= 3)',
                    '(head + len) % 3': '0 (matches tail)',
                    'slots [0,1,2]': '[_, _, _]',
                  },
                },
                {
                  label: 'push(A), push(B)',
                  summary: 'Two items appended; tail advances to 2.',
                  status: 'normal',
                  state: {
                    head: '0',
                    tail: '2',
                    len: '2 (<= 3)',
                    '(head + len) % 3': '2 (matches tail)',
                    'slots [0,1,2]': '[A, B, _]',
                  },
                },
                {
                  label: 'pop() -> A',
                  summary: 'head wraps forward; slot 0 becomes free.',
                  status: 'normal',
                  state: {
                    head: '1',
                    tail: '2',
                    len: '1 (<= 3)',
                    '(head + len) % 3': '2 (matches tail)',
                    'slots [0,1,2]': '[_, B, _]',
                  },
                },
                {
                  label: 'push(C), push(D)',
                  summary: 'tail wraps modulo 3 back to 1! Buffer is now full (len==cap).',
                  status: 'ok',
                  state: {
                    head: '1',
                    tail: '1',
                    len: '3 (== cap)',
                    '(head + len) % 3': '1 (matches tail)',
                    'slots [0,1,2]': '[D, B, C]',
                  },
                },
                {
                  label: 'push(E) rejected',
                  summary: 'Precondition/guard len < cap triggers Err(Full) — invariant preserved!',
                  status: 'fault',
                  state: {
                    head: '1',
                    tail: '1',
                    len: '3 (REJECTED)',
                    '(head + len) % 3': '1 (matches tail)',
                    'slots [0,1,2]': '[D, B, C]',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>Notice step 4: when <code className="mono">head == tail</code>, a naive ring buffer without <code className="mono">len</code> cannot tell empty from full! Explicitly tracking <code className="mono">len</code> makes the invariant crystal clear and prevents the classic off-by-one ambiguity.</p>
          ),
        },
        {
          id: 'pf6-check-parse',
          title: 'Quick Check: Parse, Do Not Validate',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="You need to pass a validated TCP port (1..=65535) through 12 internal functions. Which signature best enforces the invariant?"
              options={[
                { id: 'a', label: 'fn connect(port: Port)' , detail: 'where Port can only be constructed via Port::try_from(u16)' },
                { id: 'b', label: 'fn connect(port: i64)', detail: 'and repeat if (port < 1 || port > 65535) inside every helper' },
                { id: 'c', label: 'fn connect(port: &str)', detail: 'with a doc comment saying "must be numeric 1..65535"' },
                { id: 'd', label: 'fn connect(port: u16)', detail: 'using assert!(port > 0) which is removed in release mode' },
              ]}
              correctId="a"
              explanation="This is the 'Parse, don't validate' principle: parse raw input ONCE at the system boundary into a strong domain type (Port) whose constructor enforces 1..=65535. Downstream functions can accept Port knowing invalid states are unrepresentable."
            />
          ),
          notes: (
            <p>Even in C or Python, you can apply the same spirit: parse raw strings into validated structs/dataclasses once at ingress rather than scattering defensive <code className="mono">if</code> checks across every layer.</p>
          ),
        },
      ],
    },
  ],
};
