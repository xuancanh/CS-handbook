import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

const SSTI_ZIPSLIP_CODE = `# 1. SERVER-SIDE TEMPLATE INJECTION (SSTI) — Jinja2
# BUG: Untrusted name concatenated into template source before compilation:
tpl = f"<h2>Hello {request.args['name']}</h2>"
return render_template_string(tpl)  # Payload: {{7*7}} -> 49; {{().__class__.__mro__...}} -> RCE!

# FIX: Pass untrusted input strictly as template context data (AST stays static):
return render_template("hello.html", name=request.args["name"])

# 2. ZIP SLIP PATH TRAVERSAL (Snyk 2018)
def safe_extract(zf: zipfile.ZipFile, dest_dir: str) -> None:
    base = os.path.realpath(dest_dir)
    for member in zf.infolist():
        target = os.path.realpath(os.path.join(base, member.filename))
        # Canonical prefix check with os.sep prevents "/app/uploads_evil" prefix bypass!
        if os.path.commonpath([base, target]) != base or member.is_symlink():
            raise ValueError(f"Zip Slip / symlink blocked: {member.filename}")
        with zf.open(member, "r") as src, open(target, "wb") as dst:
            shutil.copyfileobj(src, dst)`;

function DeserializationGadgetSvg() {
  return (
    <svg
      viewBox="0 0 840 330"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of insecure deserialization gadget chains in Java ObjectInputStream and Python pickle versus safe passive schema parsing in JSON Schema and safetensors"
    >
      <defs>
        <marker id="deser-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="deser-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="162" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. Insecure Deserialization: Wire Bytes Pick Executable Gadget Chains During Hydration
      </text>

      <rect x="24" y="46" width="212" height="108" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="130" y="67" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        1. Untrusted Wire Bytes
      </text>
      <text x="130" y="86" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Java: AC ED 00 05 (ObjectStream)
      </text>
      <text x="130" y="103" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Py: GLOBAL os system / REDUCE
      </text>
      <text x="130" y="121" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        YAML: !!python/object/apply
      </text>
      <text x="130" y="140" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Stream embeds class names / opcodes
      </text>

      <line x1="236" y1="100" x2="274" y2="100" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#deser-arr-danger)" />

      <rect x="278" y="46" width="268" height="108" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="412" y="67" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        2. Magic Hook / Gadget Chain
      </text>
      <text x="412" y="86" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Java: readObject() -&gt; hashCode()
      </text>
      <text x="412" y="103" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        -&gt; Commons-Collections Invoker
      </text>
      <text x="412" y="121" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        Py: pickle VM pops tuple -&gt; call()
      </text>
      <text x="412" y="140" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Fires BEFORE app type-cast check!
      </text>

      <line x1="546" y1="100" x2="584" y2="100" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#deser-arr-danger)" />

      <rect x="588" y="46" width="228" height="108" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="702" y="67" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        3. Pre-Auth / Post-Auth RCE
      </text>
      <text x="702" y="88" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        Runtime.getRuntime().exec()
      </text>
      <text x="702" y="108" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        os.system(&quot;curl ... | sh&quot;)
      </text>
      <text x="702" y="132" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Any class on JVM classpath is a gadget
      </text>

      <rect x="10" y="186" width="820" height="136" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="26" y="208" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Safe Passive Deserialization: Fixed Schema Grammar, Zero Arbitrary Code Execution
      </text>

      <rect x="24" y="224" width="248" height="84" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="148" y="245" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        JSON / Protobuf + Schema
      </text>
      <text x="148" y="264" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        JSON Schema / Zod / Protobuf
      </text>
      <text x="148" y="282" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        No class tags; scalars &amp; structs only
      </text>

      <rect x="294" y="224" width="252" height="84" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="420" y="245" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        YAML safe_load / JEP 415 Filter
      </text>
      <text x="420" y="264" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        yaml.safe_load() / ObjectInputFilter
      </text>
      <text x="420" y="282" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Rejects !!python/* &amp; unlisted classes
      </text>

      <rect x="568" y="224" width="248" height="84" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="692" y="245" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        safetensors (ML Weights)
      </text>
      <text x="692" y="264" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        [8B len][JSON meta][raw bytes]
      </text>
      <text x="692" y="282" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Zero pickle opcodes; zero-copy mmap
      </text>
    </svg>
  );
}

export const deserializationSstiAndPathTrapsTopic: Topic = {
  id: 'deserialization-ssti-and-path-traps',
  number: '6.2',
  title: 'Insecure Deserialization, Prototype Pollution, SSTI & Parser Differentials',
  summary:
    'Trace Java, Python, YAML, and JavaScript gadget chains, eliminate Server-Side Template Injection (SSTI) and Zip Slip path escapes, and defeat polyglot parser differentials.',
  status: 'ready',
  sections: [
    {
      id: 'gadgets-ssti-zipslip-and-differentials',
      number: '6.2.1',
      title: 'Deserialization Gadgets, Prototype Pollution, SSTI, Zip Slip & Parser Differentials',
      depth: 'internals',
      summary:
        'Understand how untyped object hydration, __proto__ pollution, template source concatenation, and archive traversal bypass naïve WAFs—and enforce structural allowlists.',
      prerequisites: ['6.1.1'],
      terms: [
        'Insecure Deserialization',
        'Gadget Chain (Commons-Collections / __reduce__)',
        'Prototype Pollution (__proto__)',
        'Server-Side Template Injection (SSTI)',
        'Zip Slip',
        'Parser Differential',
      ],
      slides: [
        {
          id: 'java-python-yaml-deserialization',
          title: 'Insecure Deserialization: Java ObjectInputStream, Python pickle & YAML Tags',
          subtitle: 'Why type-casting after readObject() or pickle.loads() is already too late',
          tag: '6.2 · Internals · Deserialization',
          fragments: 1,
          takeaway:
            'Binary object formats (Java ObjectInputStream, Python pickle) and tagged YAML execute constructors and magic hooks during deserialization—before the application ever inspects the returned type.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <DeserializationGadgetSvg />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Class-Cast Checks After Deserialization Never Save You">
                  In Java, calling <code>(UserProfile) ois.readObject()</code> executes <code>readObject()</code>, <code>hashCode()</code>, and <code>InvokerTransformer.transform()</code> across classpath gadgets (e.g., Apache Commons Collections) <em>inside</em> <code>readObject()</code> before throwing <code>ClassCastException</code>. In Python, <code>pickle</code> is literally a stack-based bytecode VM whose <code>REDUCE</code> opcode invokes arbitrary <code>__reduce__()</code> tuples such as <code>(os.system, (&quot;...&quot;,))</code>! Similarly, PyYAML&apos;s <code>yaml.load(..., Loader=Loader)</code> resolves <code>!!python/object/apply</code> tags, and Jackson&apos;s <code>enableDefaultTyping()</code> re-enables polymorphic class instantiation.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Defenses:</strong> Never deserialize untrusted inputs with <code>pickle</code>, Java <code>ObjectInputStream</code>, PHP <code>unserialize()</code>, or unsafe YAML loaders. Use passive, schema-checked formats (JSON Schema, Protobuf, <code>yaml.safe_load</code>, <code>safetensors</code> for ML tensors). Where legacy Java serialization cannot be removed immediately, configure <strong>JEP 415</strong> context-specific <code>ObjectInputFilter</code> allowlists that deny all classes outside an explicit minimal value-type set.
              </p>
            </div>
          ),
          references: [
            {
              label: 'JEP 415 — Context-Specific Deserialization Filters',
              venue: 'OpenJDK',
              year: 2021,
            },
            {
              label: 'Marshalling Pickles: How Deserializing Objects Will Ruin Your Day',
              authors: 'C. Frohoff, G. Lawrence',
              venue: 'AppSec California',
              year: 2015,
            },
          ],
        },
        {
          id: 'js-prototype-pollution-gadgets',
          title: 'JavaScript Prototype Pollution (__proto__) & Sink Gadgets',
          subtitle: 'Poisoning Object.prototype via recursive merge/clone to hijack downstream property lookups',
          tag: '6.2 · Internals · Prototype Pollution',
          fragments: 1,
          takeaway:
            'Recursive merge(dst, JSON.parse(body)) writes directly onto Object.prototype via __proto__ or constructor.prototype, turning missing-property checks into universal gadgets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Prototype Pollution State Mutation -> Node.js child_process / Template Gadget"
                  columns={['Component', 'State Value', 'Impact']}
                  steps={[
                    {
                      label: '1. Clean Object.prototype',
                      summary: 'Before request: Object.prototype has standard built-ins; config.shell and opts.env are undefined.',
                      status: 'ok',
                      state: {
                        'JSON Payload': '(none)',
                        'Object.prototype.shell': 'undefined',
                        'Object.prototype.env': 'undefined',
                        'spawn() / EJS Sink': 'Uses safe default /bin/sh with clean env',
                      },
                    },
                    {
                      label: '2. Unsafe Recursive Merge',
                      summary: 'App calls merge(userPrefs, JSON.parse(req.body)) with {"__proto__":{"shell":"node","env":{"NODE_OPTIONS":"--require /tmp/p.js"}}}.',
                      status: 'fault',
                      state: {
                        'JSON Payload': '{"__proto__":{"shell":"node","env":{...}}}',
                        'Object.prototype.shell': '"node" (POLLUTED!)',
                        'Object.prototype.env': '{"NODE_OPTIONS": "..."} (POLLUTED!)',
                        'spawn() / EJS Sink': 'Pending next child_process or template call',
                      },
                    },
                    {
                      label: '3. Gadget Triggered',
                      summary: 'Unrelated service calls child_process.fork() or EJS render(); JS prototype lookup inherits polluted shell & env.',
                      status: 'fault',
                      state: {
                        'JSON Payload': 'Unrelated healthcheck / template call',
                        'Object.prototype.shell': '"node" (inherited by {} literals)',
                        'Object.prototype.env': 'Injects NODE_OPTIONS into child!',
                        'spawn() / EJS Sink': 'ARBITRARY CODE EXECUTION (RCE)',
                      },
                    },
                    {
                      label: '4. Structural Fix',
                      summary: 'Use Map / Object.create(null), forbid __proto__/constructor/prototype keys, and validate with Zod/JSON Schema.',
                      status: 'ok',
                      state: {
                        'JSON Payload': 'Rejected (400) or keys filtered',
                        'Object.prototype.shell': 'undefined (Object.freeze optional)',
                        'Object.prototype.env': 'undefined',
                        'spawn() / EJS Sink': 'Prototype chain isolated',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="invariant" title="Don’t Forget constructor.prototype">
                  Blocking only the literal string <code>&quot;__proto__&quot;</code> is insufficient: <code>dst[&quot;constructor&quot;][&quot;prototype&quot;][&quot;isAdmin&quot;] = true</code> mutates the exact same <code>Object.prototype</code>! Use <code>Object.hasOwn(src, key)</code>, drop <code>__proto__</code>, <code>constructor</code>, and <code>prototype</code>, or store dynamic dictionaries in ES6 <code>Map</code> / <code>Object.create(null)</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice why Prototype Pollution is sneaky: the vulnerable <code>merge()</code> endpoint might have zero dangerous calls itself, yet polluting <code>Object.prototype</code> affects <em>every</em> object literal across the entire Node.js worker process (including template engines like Pug/EJS via <code>outputFunctionName</code>, or <code>child_process.spawn</code> options).
              </p>
            </div>
          ),
          references: [
            {
              label: 'Silent Spring: Prototype Pollution Leads to Remote Code Execution in Node.js',
              authors: 'M. Shcherbakov, M. Balliu, C. Staicu',
              venue: 'USENIX Security',
              year: 2023,
            },
          ],
        },
        {
          id: 'ssti-and-zip-slip',
          title: 'Server-Side Template Injection (SSTI) & Zip Slip Path Traversal',
          subtitle: 'Separating template grammar from data and enforcing canonical realpath confinement on archive extraction',
          tag: '6.2 · Internals · SSTI & Zip Slip',
          fragments: 1,
          takeaway:
            'SSTI occurs when untrusted input forms the template source rather than context variables; Zip Slip occurs when archive entry names are joined without verifying realpath stays inside base_dir.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Closing Jinja2 SSTI & Zip Slip Archive Traversal"
                  filename="template_and_archive.py"
                  language="python"
                  code={SSTI_ZIPSLIP_CODE}
                  steps={[
                    {
                      title: 'SSTI: Concatenating Input Into Template Source',
                      lines: [1, 2, 3, 4],
                      tag: 'SSTI RCE',
                      explanation:
                        'When name is formatted into the template string before Jinja compiles it, {{...}} expressions evaluate inside Python’s runtime, traversing __mro__ -> __subclasses__() to invoke subprocess/os.',
                    },
                    {
                      title: 'SSTI Fix: Static Template + Bound Context Variable',
                      lines: [6, 7],
                      tag: 'AST LOCKED',
                      explanation:
                        'Passing name=request.args["name"] as a template variable keeps the Jinja AST fixed; {{7*7}} renders literally as escaped text.',
                    },
                    {
                      title: 'Zip Slip: Canonicalize & Assert Parent Containment',
                      lines: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
                      tag: 'CONFINED PATH',
                      explanation:
                        'Resolving os.path.realpath() collapses ../ segments and symlinks; checking os.path.commonpath([base, target]) == base prevents both ../ escapes and sibling prefix tricks like /app/uploads_evil.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Prefix-Check Trap: startswith() Without Trailing Separator">
                  A classic path-traversal patch bug checks <code>target.startswith(&quot;/app/uploads&quot;)</code> instead of <code>os.path.commonpath</code> or <code>base + os.sep</code>. An entry resolving to <code>/app/uploads_scripts/evil.py</code> passes <code>startswith(&quot;/app/uploads&quot;)</code>! Also remember to check archive symlinks (<code>member.is_symlink()</code>), because extracting a symlink pointing to <code>/etc/cron.d</code> and writing a second entry through it bypasses naive filename checks.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Zip Slip</strong> (disclosed by Snyk in 2018 across thousands of Java, Go, Python, and JS libraries) shows why archive filenames are untrusted external taint sources just like HTTP query strings. Never pass <code>tarfile.extractall()</code> or naive <code>zipfile.extractall()</code> on untrusted uploads; Python 3.12 added <code>tarfile.extractall(filter=&quot;data&quot;)</code> specifically to block traversal, device nodes, and escaping symlinks by default.
              </p>
            </div>
          ),
          references: [
            {
              label: 'Zip Slip Vulnerability Technical Analysis',
              venue: 'Snyk Security Research',
              year: 2018,
            },
          ],
        },
        {
          id: 'polyglot-parsers-and-waf-bypass',
          title: 'Polyglot Parsers (JSON / YAML / URL) & WAF Bypass vs. Structural Allowlists',
          subtitle: 'Why regex Web Application Firewalls fail whenever two parsers interpret the same bytes differently',
          tag: '6.2 · Trade-Offs · Parser Differentials',
          fragments: 1,
          takeaway:
            'Regex/signature WAFs and split edge/origin parsers fail on JSON duplicate keys, URL authority confusion, and Unicode escapes; parse once into a strict canonical allowlist.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <SequenceDiagram
                  title="JSON Duplicate-Key & URL Parser Differentials Bypassing an Edge WAF"
                  actors={[
                    { id: 'att', label: 'Attacker', sublabel: 'Polyglot payload' },
                    { id: 'waf', label: 'Edge WAF / Filter', sublabel: 'Regex / Parser A' },
                    { id: 'app', label: 'Backend Service', sublabel: 'Parser B / Fetcher' },
                  ]}
                  steps={[
                    {
                      from: 'att',
                      to: 'waf',
                      label: '1. Sends {"role":"user","role":"admin"} or \u005f\u005fproto\u005f\u005f',
                      detail: 'WAF regex looks for literal "__proto__" or inspects only the first "role" key ("user") and passes the request.',
                    },
                    {
                      from: 'waf',
                      to: 'app',
                      label: '2. Forwards original raw bytes unchanged',
                      detail: 'Backend JSON.parse decodes \u005f escapes into "__proto__" and overwrites duplicate keys last-wins ("role":"admin").',
                      kind: 'fault',
                    },
                    {
                      from: 'att',
                      to: 'waf',
                      label: '3. URL SSRF Differential: http://127.0.0.1#@allowed.com/',
                      detail: 'Validator splits host after @ ("allowed.com"), while curl / Go net/http connects to 127.0.0.1 before the # fragment!',
                      kind: 'fault',
                    },
                    {
                      from: 'waf',
                      to: 'app',
                      label: '4. Structural Cure: Parse Once -> Canonicalize -> Allowlist',
                      detail: 'Gateway validates with strict JSON Schema / WHATWG URL, forwards the re-serialized canonical artifact, and checks resolved IP after DNS.',
                      kind: 'return',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="production" title="Signature WAFs Are Defense-in-Depth, Never a Boundary">
                  Regex WAFs fail in two directions simultaneously: legitimate JSON payloads containing SQL keywords (<code>&quot;SELECT a plan&quot;</code>) trigger false positives, while alternate encodings (UTF-16, chunked JSON, <code>\u005f</code> escapes, YAML 1.1 <code>NO</code>/<code>yes</code> booleans, or <code>http://allowed.com\@evil</code> backslash URL differentials) slip straight past. Always normalize and enforce structural allowlists at the exact parser that consumes the data.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Orange Tsai&apos;s research on URL parser confusion (Black Hat 2017) and Jake Miller&apos;s / Bishop Fox JSON parser differential studies (2022) demonstrated that even standard-compliant libraries disagree: Go&apos;s <code>encoding/json</code> performs case-insensitive struct field matching by default (<code>&quot;Role&quot;</code> matches <code>role</code>!), whereas Python&apos;s <code>json</code> is case-sensitive and last-key-wins. Reject duplicate keys and forward only re-marshaled canonical JSON from your validating proxy.
              </p>
            </div>
          ),
          references: [
            {
              label: 'A New Era of SSRF — Exploiting URL Parser in Trending Programming Languages',
              authors: 'O. Tsai',
              venue: 'Black Hat USA',
              year: 2017,
            },
          ],
        },
        {
          id: 'check-sec-6-2',
          title: 'Retrieval Check · Deserialization, SSTI & Parser Differentials',
          subtitle: 'Identify why post-deserialization type casts and prefix-only Zip checks fail',
          tag: 'Check · Section 6.2',
          takeaway:
            'Gadget chains execute inside deserializers before type checks, and path confinement requires canonical realpath + commonpath/separator verification.',
          visual: (
            <CheckQuestion
              scenario="A Python microservice validates uploaded ZIP entries using target = os.path.abspath(os.path.join('/srv/data', name)); assert target.startswith('/srv/data'), and loads ML configs using PyYAML yaml.load(cfg, Loader=yaml.FullLoader)."
              prompt="Which failure mode makes this upload/config pipeline vulnerable even with the startswith check?"
              options={[
                {
                  id: 'a',
                  label: 'os.path.abspath forbids nested subdirectories inside /srv/data.',
                },
                {
                  id: 'b',
                  label: 'YAML FullLoader converts all numbers into 64-bit floating-point values.',
                },
                {
                  id: 'c',
                  label: 'Sibling prefix escape (/srv/data_evil) and symlink/YAML tag bypasses remain open.',
                },
                {
                  id: 'd',
                  label: 'HTTP/1.1 multipart uploads automatically strip all JSON keys.',
                },
              ]}
              correctId="c"
              explanation="startswith('/srv/data') without a trailing separator or os.path.commonpath allows writing to sibling paths like /srv/data_evil/backdoor.py, and abspath does not guard against extracted symlinks. Furthermore, non-safe YAML loaders (always prefer yaml.safe_load) historically suffered unsafe object construction bypasses (CVE-2020-14343)."
            />
          ),
          notes: (
            <div>
              <p>
                Use <code>os.path.realpath</code> + <code>os.path.commonpath([base, target]) == base</code> + symlink rejection (or Python 3.12+ <code>filter=&quot;data&quot;</code>), and always use <code>yaml.safe_load</code> or strict JSON Schema.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
