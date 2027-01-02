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
  number: '7.2',
  title: 'Insecure Deserialization, Prototype Pollution, SSTI & Parser Differentials',
  summary:
    'Trace Java, Python, YAML, and JavaScript gadget chains, eliminate Server-Side Template Injection (SSTI) and Zip Slip path escapes, and defeat polyglot parser differentials.',
  status: 'ready',
  sections: [
    {
      id: 'gadgets-ssti-zipslip-and-differentials',
      number: '7.2.1',
      title: 'Deserialization Gadgets, Prototype Pollution, SSTI, Zip Slip & Parser Differentials',
      depth: 'internals',
      summary:
        'Understand how untyped object hydration, __proto__ pollution, template source concatenation, and archive traversal bypass naïve WAFs—and enforce structural allowlists.',
      prerequisites: ['7.1.1'],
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
          tag: '7.2 · Internals · Deserialization',
          fragments: 1,
          takeaway:
            'Binary object formats (Java ObjectInputStream, Python pickle) and tagged YAML execute constructors and magic hooks during deserialization—before the application ever inspects the returned type.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <DeserializationGadgetSvg />
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.5rem',
                    }}
                  >
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem' }}>
                      <strong style={{ fontSize: '0.76rem', color: 'var(--danger)' }}>
                        Concrete Payload 1 · Python pickle (__reduce__)
                      </strong>
                      <code className="mono" style={{ display: 'block', fontSize: '0.69rem', marginTop: '0.2rem', color: 'var(--text)' }}>
                        def __reduce__(self): return (os.system, (&quot;id&quot;,))
                      </code>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                        The pickle stream stores bytecode <em>opcodes</em> (tiny instructions); <code>REDUCE</code> runs <code>os.system(&quot;id&quot;)</code> instantly inside <code>pickle.loads()</code>.
                      </span>
                    </div>
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem' }}>
                      <strong style={{ fontSize: '0.76rem', color: 'var(--warn)' }}>
                        Concrete Payload 2 · Unsafe PyYAML Tag
                      </strong>
                      <code className="mono" style={{ display: 'block', fontSize: '0.69rem', marginTop: '0.2rem', color: 'var(--text)' }}>
                        !!python/object/apply:os.system [&quot;id&quot;]
                      </code>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                        <code>yaml.load(data, Loader=Loader)</code> honors the <code>!!python/object</code> tag and executes shell code while reading config text.
                      </span>
                    </div>
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', gridColumn: '1 / -1' }}>
                      <strong style={{ fontSize: '0.76rem', color: 'var(--accent)' }}>
                        Concrete Payload 3 · Java ObjectInputStream &amp; Gadget Chains
                      </strong>
                      <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                        A <strong>gadget chain</strong> stitches together harmless helper classes already on the Java <strong>classpath</strong> (loaded libraries). Calling <code>(UserProfile) ois.readObject()</code> runs <code>readObject() → hashCode() → InvokerTransformer.transform() → Runtime.exec()</code> <em>before</em> the <code>(UserProfile)</code> cast check ever fires—giving the attacker <strong>RCE</strong> (Remote Code Execution).
                      </span>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Class-Cast Checks After Deserialization Never Save You">
                  Once <code>ois.readObject()</code>, <code>pickle.loads()</code>, or unsafe <code>yaml.load()</code> starts reading untrusted bytes, the damage happens <em>inside</em> the parser—throwing a <code>ClassCastException</code> afterward is like locking the barn door after the horse ran away. Likewise, Java Jackson&apos;s <code>enableDefaultTyping()</code> re-enables polymorphic class tags in JSON. Always use passive, schema-checked formats (<code>JSON Schema</code>, <code>Protobuf</code>, <code>yaml.safe_load</code>, or <code>safetensors</code> for ML weights).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of <strong>deserialization</strong> as unpacking a flat-pack box of furniture. Safe formats like plain JSON only contain numbers, strings, lists, and dictionaries—like wooden panels and screws. Unsafe formats like Java <code>ObjectInputStream</code>, Python <code>pickle</code>, and tagged YAML let the box itself say: &ldquo;During unpacking, please open this toolbox, run this shell script, and call this method.&rdquo;
              </p>
              <p>
                Follow Panel A of the diagram alongside the three concrete payloads underneath it. In <strong>Payload 1 (Python <code>pickle</code>)</strong>, the wire bytes are literally bytecode instructions (<em>opcodes</em>) for a tiny stack virtual machine; defining <code>__reduce__</code> to return <code>(os.system, (&quot;id&quot;,))</code> makes <code>pickle.loads()</code> run <code>os.system(&quot;id&quot;)</code> on the spot. In <strong>Payload 2 (PyYAML)</strong>, a single line starting with <code>!!python/object/apply:os.system</code> tricks an unsafe YAML loader into calling Python functions while parsing what looks like a harmless settings file. In <strong>Payload 3 (Java)</strong>, an attacker does not even upload new code—they assemble a <strong>gadget chain</strong> out of ordinary library classes already sitting on the server&apos;s <strong>classpath</strong> (such as Apache Commons Collections) so that <code>readObject()</code> automatically chains into <code>Runtime.getRuntime().exec()</code> for full <strong>Remote Code Execution (RCE)</strong>.
              </p>
              <p>
                Panel B shows the safe alternative: parse untrusted bytes strictly into passive data with no class tags. Replace <code>yaml.load</code> with <code>yaml.safe_load</code>, replace Python <code>pickle</code> ML checkpoints with HuggingFace <code>safetensors</code> (which stores only a tiny JSON header plus raw float bytes), and if legacy Java serialization cannot be removed immediately, add a <strong>JEP 415</strong> <code>ObjectInputFilter</code> allowlist permitting only a minimal set of plain value classes.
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
          tag: '7.2 · Internals · Prototype Pollution',
          fragments: 1,
          takeaway:
            'Recursive merge(dst, JSON.parse(body)) writes directly onto Object.prototype via __proto__ or constructor.prototype, turning missing-property checks into universal gadgets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="panel-box" style={{ padding: '0.5rem 0.7rem' }}>
                    <strong style={{ fontSize: '0.78rem', color: 'var(--accent)' }}>
                      Plain-English Intuition · What Is a Prototype Chain?
                    </strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text)', marginTop: '0.15rem', lineHeight: 1.4 }}>
                      In JavaScript, whenever you read a property that an object <code>{`{}`}</code> does not have directly, JS falls back to a single shared blueprint called <code>Object.prototype</code>. If an unsafe merge runs <code className="mono">{`merge({}, JSON.parse('{"__proto__":{"isAdmin":true}}'))`}</code>, then suddenly <strong>every</strong> plain object in the entire Node.js process reports <code className="mono">({`{}`}).isAdmin === true</code>!
                    </div>
                  </div>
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
                </div>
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
                Start with the plain-English box at the top. In JavaScript, objects share a single fallback parent object called <code>Object.prototype</code>. Think of it like a master sticky note taped to the office wall: if a helper asks Alice&apos;s user record for <code>isAdmin</code> and that key is missing, JavaScript quietly walks over and reads the value from the shared wall note.
              </p>
              <p>
                Now step through the four rows of the <code>StateTrace</code>. At Step 1, <code>Object.prototype.shell</code> and <code>Object.prototype.env</code> are cleanly <code>undefined</code>. At Step 2, an ordinary user-preferences endpoint runs a home-grown recursive <code>merge()</code> helper on raw JSON containing the special key <code>__proto__</code>, accidentally scribbling <code>shell: &quot;node&quot;</code> and a malicious <code>NODE_OPTIONS</code> environment variable onto the shared wall note! Notice why this bug is so sneaky at Step 3: the <code>merge()</code> endpoint itself never runs shell commands, yet the <em>next</em> unrelated part of the Node.js server that calls <code>child_process.fork()</code> or renders an EJS/Pug template automatically inherits those polluted options—turning a harmless preferences update into full Remote Code Execution.
              </p>
              <p>
                Step 4 and the callout show the structural cure: never recursively merge untrusted JSON into plain objects. Reject unknown keys with a strict schema validator like Zod, block all three prototype-traversal keys (<code>__proto__</code>, <code>constructor</code>, and <code>prototype</code>), check own properties with <code>Object.hasOwn()</code>, and use ES6 <code>Map</code> or <code>Object.create(null)</code> whenever you need an arbitrary key–value dictionary.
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
          tag: '7.2 · Internals · SSTI & Zip Slip',
          fragments: 1,
          takeaway:
            'SSTI occurs when untrusted input forms the template source rather than context variables; Zip Slip occurs when archive entry names are joined without verifying realpath stays inside base_dir.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.5rem',
                    }}
                  >
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem' }}>
                      <strong style={{ fontSize: '0.76rem', color: 'var(--danger)' }}>
                        SSTI Worked Trace · {`{{7*7}}`} → 49
                      </strong>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '0.15rem', lineHeight: 1.4 }}>
                        Input: <code className="mono">{`name = "{{7*7}}"`}</code><br />
                        <span style={{ color: 'var(--danger)' }}>Bug:</span> <code>render_template_string(f&quot;Hello {`{name}`}&quot;)</code> evaluates math on the server → <strong>Hello 49</strong> (proves code execution!).<br />
                        <span style={{ color: 'var(--ok)' }}>Fix:</span> <code>render_template(&quot;hi.html&quot;, name=name)</code> → literal <strong>{`Hello {{7*7}}`}</strong>.
                      </div>
                    </div>
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem' }}>
                      <strong style={{ fontSize: '0.76rem', color: 'var(--warn)' }}>
                        Zip Slip Worked Trace · ../../etc/cron.d/pwn
                      </strong>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '0.15rem', lineHeight: 1.4 }}>
                        <code>base = &quot;/app/uploads&quot;</code>, entry = <code>&quot;../../etc/cron.d/pwn&quot;</code><br />
                        <span style={{ color: 'var(--danger)' }}>Bug:</span> <code>realpath(join(base, entry))</code> → <strong>/etc/cron.d/pwn</strong> (overwrites system cron job!).<br />
                        <span style={{ color: 'var(--ok)' }}>Fix:</span> <code>commonpath([base, target]) == base</code> rejects it (and catches <code>/app/uploads_evil</code>!).
                      </div>
                    </div>
                  </div>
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
                </div>
              </Fragment>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Prefix-Check Trap: startswith() Without Trailing Separator">
                  A classic path-traversal patch bug checks <code>target.startswith(&quot;/app/uploads&quot;)</code> instead of <code>os.path.commonpath</code> or <code>base + os.sep</code>. An entry resolving to <code>/app/uploads_scripts/evil.py</code> passes <code>startswith(&quot;/app/uploads&quot;)</code>! Also remember to block archive symlinks (<code>member.is_symlink()</code>), because extracting a symlink pointing to <code>/etc/cron.d</code> and writing a second entry through it bypasses filename-only checks.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Both bugs on this slide break the same core rule: <em>treat external strings as data, never as code or trusted paths.</em> Start with the left worked-trace box for <strong>SSTI (Server-Side Template Injection)</strong>. A template engine like Jinja2 builds HTML by reading a blueprint file containing placeholders like <code>{`{{name}}`}</code>. When a developer accidentally glues user input into the blueprint string <em>before</em> Jinja parses it, sending <code>{`{{7*7}}`}</code> makes the server compute and print <strong>Hello 49</strong>. That harmless-looking math test proves the server is executing attacker expressions—and with Python&apos;s object hierarchy (<code>().__class__.__mro__</code>), an attacker quickly escalates to running shell commands. Passing <code>name=request.args[&quot;name&quot;]</code> into a static template file keeps the blueprint AST fixed so <code>{`{{7*7}}`}</code> renders harmlessly as plain text.
              </p>
              <p>
                Now look at the right worked-trace box for <strong>Zip Slip</strong> (disclosed by Snyk in 2018 across thousands of Java, Go, Python, and JS libraries). Archive filenames inside a <code>.zip</code> or <code>.tar</code> upload are just untrusted strings controlled by the attacker! Joining <code>/app/uploads</code> with <code>../../etc/cron.d/pwn</code> climbs right out of the upload directory to overwrite a scheduled system job.
              </p>
              <p>
                Walk through lines 10–18 of the code to see the exact three-part defense: (1) resolve canonical paths with <code>os.path.realpath()</code> so <code>..</code> segments and symlinks are collapsed, (2) verify containment with <code>os.path.commonpath([base, target]) == base</code> rather than a naïve <code>startswith(&quot;/app/uploads&quot;)</code> (which gets fooled by sibling folders like <code>/app/uploads_scripts/evil.py</code>), and (3) reject symlinks outright. In modern Python 3.12+, prefer <code>tarfile.extractall(filter=&quot;data&quot;)</code>, which enforces these protections automatically.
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
          tag: '7.2 · Trade-Offs · Parser Differentials',
          fragments: 1,
          takeaway:
            'Regex/signature WAFs and split edge/origin parsers fail on JSON duplicate keys, URL authority confusion, and Unicode escapes; parse once into a strict canonical allowlist.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    <strong style={{ color: 'var(--accent)' }}>Plain-English Terms:</strong> A <strong>WAF</strong> (Web Application Firewall) is an edge filter checking incoming requests against pattern rules. A <strong>polyglot</strong> is a single crafted payload that means one harmless thing to Parser A and something dangerous to Parser B—a gap called a <strong>parser differential</strong>. <strong>SSRF</strong> (Server-Side Request Forgery) tricks a backend server into fetching an internal address like <code>127.0.0.1</code>.
                  </div>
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
                        label: '1. Sends {"role":"user","role":"admin"} or \\u005f\\u005fproto\\u005f\\u005f',
                        detail: 'WAF regex looks for literal "__proto__" or inspects only the first "role" key ("user") and passes the request.',
                      },
                      {
                        from: 'waf',
                        to: 'app',
                        label: '2. Forwards original raw bytes unchanged',
                        detail: 'Backend JSON.parse decodes \\u005f escapes into "__proto__" and overwrites duplicate keys last-wins ("role":"admin").',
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
                </div>
              </Fragment>
              <Fragment index={1}>
                <Callout kind="production" title="Signature WAFs Are Defense-in-Depth, Never a Boundary">
                  Regex WAFs fail in two directions simultaneously: legitimate JSON payloads containing SQL keywords (<code>&quot;SELECT a plan&quot;</code>) trigger false positives, while alternate encodings (UTF-16, chunked JSON, <code>{'\\u005f'}</code> escapes, YAML 1.1 <code>NO</code>/<code>yes</code> booleans, or <code>{'http://allowed.com\\@evil'}</code> backslash URL differentials) slip straight past. Always normalize and enforce structural allowlists at the exact parser that consumes the data.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Whenever two programs read the same raw bytes in a request—first a security filter (the <strong>WAF</strong>) and later your backend API—any tiny disagreement between their parsers creates a security hole. Read the sequence diagram from top to bottom.
              </p>
              <p>
                In <strong>Step 1 and Step 2</strong>, notice that <strong>RFC 8259</strong> (the official JSON specification) does not strictly force every parser to reject duplicate keys. So the attacker sends <code>{`{"role":"user","role":"admin"}`}</code>, or hides underscores inside Unicode escapes like <code>{'\\u005f\\u005fproto\\u005f\\u005f'}</code>. A WAF scanning for the literal word <code>__proto__</code>—or reading only the first <code>&quot;role&quot;</code> key—waves the request through. Because it forwards the <em>original raw bytes</em>, the backend&apos;s JSON parser decodes the escape into <code>__proto__</code> or applies last-key-wins semantics and saves <code>role=&quot;admin&quot;</code>!
              </p>
              <p>
                In <strong>Step 3</strong>, the exact same trick hits URL validators trying to prevent <strong>SSRF</strong> (Server-Side Request Forgery, where an attacker tricks your server into fetching internal admin pages like <code>127.0.0.1</code>). One URL parser thinks the host is <code>allowed.com</code> (after <code>@</code>), while the HTTP client actually fetches <code>127.0.0.1</code> (stopping at <code>#</code>). Even mainstream libraries disagree: Go&apos;s <code>encoding/json</code> matches struct fields case-insensitively by default (<code>&quot;Role&quot;</code> matches <code>role</code>!), whereas Python&apos;s <code>json</code> is case-sensitive. <strong>Step 4</strong> shows the permanent fix: parse <em>once</em> into a strict canonical schema that rejects duplicate keys, and forward only the freshly re-serialized output—never the untrusted original bytes.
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
          tag: 'Check · Section 7.2',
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
                Spot the two classic traps hidden in this Python snippet. First, <code>target.startswith(&apos;/srv/data&apos;)</code> only compares text characters—it does not know where a directory name ends! A path like <code>/srv/data_evil/backdoor.py</code> begins with those exact nine characters, so the assertion happily passes. Using <code>os.path.realpath()</code> (which resolves symlinks) plus <code>os.path.commonpath([base, target]) == base</code> closes both the sibling-prefix escape and symlink traversal. Second, <code>yaml.load(..., Loader=yaml.FullLoader)</code> is still not safe for untrusted input and historically allowed code execution bypasses (CVE-2020-14343). Always use <code>yaml.safe_load</code> or strict JSON Schema. That makes <strong>Option C</strong> right.
              </p>
              <p>
                Quickly rule out the distractors: <strong>Option A</strong> is false because <code>abspath</code> allows subdirectories normally. <strong>Option B</strong> is false (YAML parses integers as ints, and float conversion is not the exploit here). <strong>Option D</strong> is fabricated—multipart HTTP uploads do not strip JSON keys.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
