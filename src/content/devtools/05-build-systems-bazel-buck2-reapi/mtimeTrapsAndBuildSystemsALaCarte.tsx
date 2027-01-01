import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, StateTrace } from '@/primitives';

function BuildSystemsMatrixSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Build Systems a la Carte 2D taxonomy matrix: Scheduler axis (Topological, Restarting, Suspending) crossed with Rebuilder Trace axis (mtime, Verifying, Constructive)"
    >
      {/* Column headers: Trace / Rebuilder */}
      <text x="155" y="26" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
        Scheduler \ Trace
      </text>
      <rect x="235" y="10" width="182" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="326" y="28" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        mtime Dirty Bit
      </text>

      <rect x="427" y="10" width="182" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="518" y="28" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Verifying Traces (Hash)
      </text>

      <rect x="619" y="10" width="188" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="713" y="28" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Constructive (CAS + Cutoff)
      </text>

      {/* Row 1: Topological */}
      <rect x="14" y="48" width="210" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="119" y="71" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Topological
      </text>
      <text x="119" y="88" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Static DAG pre-sorted upfront
      </text>

      <rect x="235" y="48" width="182" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="326" y="71" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Make / Ninja</text>
      <text x="326" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Fast, breaks on skew &amp; flags</text>

      <rect x="427" y="48" width="182" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="518" y="71" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text)">Dune / Tup</text>
      <text x="518" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Digest check, static graph</text>

      <rect x="619" y="48" width="188" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="713" y="71" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text)">Nix / Cloud Ninja</text>
      <text x="713" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Remote cache, static graph</text>

      {/* Row 2: Restarting */}
      <rect x="14" y="112" width="210" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="119" y="135" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Restarting
      </text>
      <text x="119" y="152" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Aborts &amp; re-queues on new dep
      </text>

      <rect x="235" y="112" width="182" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="326" y="135" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text)">Excel (Dirty Flag)</text>
      <text x="326" y="152" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Calc chain restarts on dep</text>

      <rect x="427" y="112" width="182" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="518" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Bazel (Skyframe)</text>
      <text x="518" y="152" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Restarting eval + action digest</text>

      <rect x="619" y="112" width="188" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="713" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Bazel + REAPI CAS</text>
      <text x="713" y="152" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Cloud Action Cache + Early Cutoff</text>

      {/* Row 3: Suspending */}
      <rect x="14" y="176" width="210" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="119" y="199" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Suspending
      </text>
      <text x="119" y="216" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Async coroutine await on deps
      </text>

      <rect x="235" y="176" width="182" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="326" y="199" textAnchor="middle" fontSize="9" fill="var(--text-faint)">(Rarely paired)</text>
      <text x="326" y="216" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Requires persistent traces</text>

      <rect x="427" y="176" width="182" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="518" y="199" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Shake (Haskell)</text>
      <text x="518" y="216" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Dynamic monadic deps + cutoff</text>

      <rect x="619" y="176" width="188" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="713" y="199" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Buck2 (DICE) + RE</text>
      <text x="713" y="216" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">Unified Rust async + CAS cutoff</text>
    </svg>
  );
}

export const mtimeTrapsAndBuildSystemsALaCarteTopic: Topic = {
  id: 'mtime-traps-and-build-systems-a-la-carte',
  number: '5.1',
  title: 'Timestamp (mtime) Skew Traps & Build Systems à la Carte',
  summary:
    'Expose why Make/Ninja mtime comparisons silently corrupt builds or miss compiler-flag changes, and formalize the Build Systems à la Carte (ICFP 2018) 2D taxonomy: Scheduler × Rebuilder Trace and Early Cutoff.',
  status: 'ready',
  sections: [
    {
      id: 'mtime-skew-traps-make-ninja',
      number: '5.1.1',
      title: 'Why Timestamp (mtime) Build Systems Fail: Skew, Flags & Partial Writes',
      depth: 'concept',
      summary:
        'Unpack the four classic failure modes of filesystem modification-time (mtime) heuristics in Make and Ninja—even when header depfiles (-MMD) are enabled.',
      terms: ['mtime', 'clock skew', 'Make', 'Ninja', '.DELETE_ON_ERROR', 'depfile', 'ABI'],
      slides: [
        {
          id: 'what-a-build-system-does-mtime',
          title: 'First Principles: Build DAGs, Null Builds & Timestamp (mtime) Checks',
          subtitle: 'Define targets, dependency graphs, and filesystem mtime before exposing why timestamp heuristics break.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Every build system executes a Directed Acyclic Graph (DAG) of compilation steps; classic tools like Make and Ninja decide whether to skip a target during a null build by checking whether output mtime >= max(input mtimes).',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Build Vocabulary (Target, DAG, Null Build)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Target &amp; Build DAG:</strong> Source files (<code>main.c</code>, <code>defs.h</code>)
                      compile into intermediate artifacts (<code>main.o</code>) and link into binaries (<code>app</code>)
                      forming an acyclic graph.
                    </li>
                    <li>
                      <strong>Incremental / Null Build:</strong> Re-running the build after editing 0 or 1 files—ideally
                      doing zero work on untouched targets.
                    </li>
                    <li>
                      <strong>ABI (Application Binary Interface):</strong> The compiled struct field offsets and function
                      calling conventions baked into <code>.o</code> files.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    The mtime Heuristic &amp; Depfiles (-MMD)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>mtime</code> (Modification Time):</strong> The filesystem timestamp updated whenever a
                      file is written. Classic <code>Make</code> skips compiling <code>main.o</code> whenever{' '}
                      <code>mtime(main.o) &gt;= mtime(main.c)</code>.
                    </li>
                    <li>
                      <strong>Depfile (<code>-MMD -MF</code>):</strong> C/C++ compilers emit a <code>.d</code> list of
                      transitively <code>#include</code>d headers so Ninja knows <code>main.o</code> also depends on{' '}
                      <code>defs.h</code>.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['build DAG', 'null build', 'mtime', 'depfile', 'ABI'],
          notes: (
            <>
              <p>
                Suppose your project has 5,000 C++ files and you edit one line in <code>billing.cpp</code>. Rebuilding
                everything from scratch takes 10 minutes, whereas an <strong>incremental build</strong> recompiles only{' '}
                <code>billing.o</code> and relinks the final binary in 2 seconds.
              </p>
              <p>
                Look at the right card to see how classic <code>Make</code> (1976) and <code>Ninja</code> decide which
                nodes are stale: they ask the OS for each file&apos;s <strong>modification timestamp (<code>mtime</code>)</strong>.
                On the next two slides, see the four real-world failure modes where comparing wall-clock timestamps
                silently corrupts builds!
              </p>
            </>
          ),
        },
        {
          id: 'four-mtime-failure-modes',
          title: 'The Four Classical mtime Failure Modes in Make & Ninja',
          subtitle: 'Filesystem modification timestamps are an imperfect proxy for cryptographic build provenance.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'Using `mtime(out) >= max(mtime(inputs))` breaks under backward clock jumps (`git checkout` / NFS), untracked compiler flags (`CFLAGS`), and interrupted partial writes.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Backward Time &amp; Branch Checkout Skew
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Checking out an older commit or restoring a tarball sets <code>foo.h</code> to an older timestamp or a newer <code>foo.o</code> from a prior build outranks a rewritten header on an NFS server with clock drift—causing <strong>silent stale object linkage (ABI UB)</strong>.
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Untracked Flags &amp; Env Vars
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Changing <code>CFLAGS=-O2 -DNDEBUG</code> to <code>-O0 -g</code> touches zero source files! Classic <code>Make</code> sees{' '}
                    <code>mtime(main.o) &gt; mtime(main.c)</code> and refuses to recompile. Ninja fixes command-string changes via <code>.ninja_log</code>, yet ambient <code>PATH</code>/env vars still leak unless isolated.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ gridColumn: '1 / -1' }}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--purple)' }}>3. Partial Writes on Ctrl-C:</strong> If a compiler writes half of <code>out.o</code> before <code>SIGINT</code>, the corrupt file has a fresh <code>mtime</code>! Make skips rebuilding it next run unless <code>.DELETE_ON_ERROR:</code> is set or outputs write atomically to temp + <code>rename()</code>.
                  </div>
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--accent)' }}>4. Undeclared Headers (Why Ninja Is Fast, Yet Fragile):</strong> Ninja acts as an ultra-fast build assembler (generated by CMake/Meson/GN), tracking transitive C headers only when compilers emit <code>-MMD -MF</code> depfiles into <code>.ninja_deps</code>.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through the four failure boxes in order: (1) backward timestamps on <code>git checkout</code> or NFS
                clock skew; (2) changing compiler flags like <code>-O2</code> without touching any <code>.c</code> file;
                (3) killing a build mid-write leaves a half-written <code>.o</code> with a brand-new <code>mtime</code>;
                and (4) missing transitive headers if depfiles (<code>-MMD -MF</code>) are omitted.
              </p>
              <p>
                Notice why Ninja exists: Evan Martin designed Ninja specifically to strip away Make’s slow recursive shell evaluation and implicit suffix rules, making null-build stat checks take tens of milliseconds across Chromium’s 30,000+ targets—while still relying on filesystem <code>mtime</code> + <code>.ninja_log</code> command hashes for speed on a single local workstation.
              </p>
            </div>
          ),
        },
        {
          id: 'worked-mtime-skew-trace',
          title: 'Worked Trace: Silent ABI Corruption from Backward mtime Skew',
          subtitle: 'Hand-trace how git checkout sets an older mtime on a header, tricking Make into linking mismatched structs.',
          tag: 'Worked Trace',
          takeaway: 'When git checkout restores a branch whose header carries an older commit timestamp than an already-built .o file, mtime(out) >= mtime(in) falsely passes—linking two incompatible struct layouts without any compiler warning.',
          visual: (
            <StateTrace
              title="Clock / Checkout Skew Trace: struct Config { int a; } vs { int a; int b; }"
              columns={['Disk State', 'Timestamps & Contents', 'Make Decision']}
              steps={[
                {
                  label: '1. Build on feat-branch',
                  summary: 'At t=100, user compiles main.o against feat-branch config.h (has 2 fields: a, b).',
                  status: 'normal',
                  state: {
                    'config.h': 'mtime = 95 (struct { int a; int b; })',
                    'main.o': 'mtime = 100 (expects 8-byte struct)',
                    'Make Check': '100 >= 95 → clean',
                  },
                },
                {
                  label: '2. git checkout main',
                  summary: 'At t=105, switching back to main writes old config.h—OR NFS/tar preserves commit timestamp t=80!',
                  status: 'fault',
                  state: {
                    'config.h': 'mtime = 80 (struct { int a; } ONLY 4 bytes!)',
                    'main.o': 'mtime = 100 (still compiled for 8 bytes!)',
                    'Make Check': '100 >= 80 → FALSELY CLEAN!',
                  },
                },
                {
                  label: '3. Final Link & Crash',
                  summary: 'Make skips recompiling main.o, links it with freshly compiled parser.o (4-byte struct) → out-of-bounds read!',
                  status: 'fault',
                  state: {
                    'config.h': 'mtime = 80 (4-byte struct)',
                    'main.o': 'STALE (reads 8 bytes → memory corruption!)',
                    'Content Hash Fix': 'SHA-256(config.h) changed → GUARANTEED rebuild',
                  },
                },
              ]}
            />
          ),
          terms: ['ABI corruption', 'mtime skew', 'content hashing'],
          notes: (
            <>
              <p>
                Walk down the three rows of this concrete bug: in Step 1, <code>main.o</code> is built at{' '}
                <code>t = 100</code> against a 2-field struct. In Step 2, switching branches or extracting a tarball
                restores a 1-field <code>config.h</code> whose preserved timestamp is <code>t = 80</code>.
              </p>
              <p>
                Because <code>100 &gt;= 80</code>, an <code>mtime</code>-only build tool skips recompiling{' '}
                <code>main.o</code> and links an 8-byte reader against a 4-byte producer (Step 3)! Switching from
                timestamps to <strong>content hashes</strong> (Section 5.1.2) fixes this permanently because the SHA-256
                digest of <code>config.h</code> changed regardless of what the clock reads.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'build-systems-a-la-carte-taxonomy',
      number: '5.1.2',
      title: 'Build Systems à la Carte (ICFP 2018): Axes & Early Cutoff Math',
      depth: 'mechanism',
      summary:
        'Deconstruct every build engine into Scheduler × Trace/Rebuilder following Mokhov, Mitchell & Peyton Jones (ICFP 2018), and derive the Early Cutoff invariant.',
      prerequisites: ['Section 5.1.1 (mtime Failure Modes)'],
      terms: ['Build Systems à la Carte', 'Skyframe', 'DICE', 'verifying trace', 'constructive trace', 'early cutoff'],
      slides: [
        {
          id: 'mokhov-taxonomy-matrix',
          title: 'The 2D Design Space: Scheduler × Trace Strategy',
          subtitle: 'Mokhov, Mitchell & Peyton Jones (ICFP 2018) proved every build tool factors cleanly into two orthogonal components.',
          tag: 'Canonical Framework',
          fragments: 1,
          takeaway: 'A build system = Scheduler (how dependency discovery & execution order work: Topological, Restarting, or Suspending) × Rebuilder Trace (how up-to-date checks & early cutoff work).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <BuildSystemsMatrixSvg />
              </Fragment>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--accent)' }}>Restarting (Bazel Skyframe):</strong> Starts evaluating a key; if an uncomputed dependency is missing, throws a restart exception, computes the dep, and restarts the rule from the top.
                  </div>
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--ok)' }}>Suspending (Shake / Buck2 DICE):</strong> Suspends the async task coroutine at <code>await dep</code>, resuming at the exact continuation point without re-running prior work!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Read the 3×3 matrix row by row and column by column. The three <strong>rows</strong> show how the
                scheduler discovers and orders work: <strong>Topological</strong> (Make/Ninja/Nix sort a static graph up
                front), <strong>Restarting</strong> (Bazel Skyframe aborts and restarts a rule if a dependency wasn&apos;t
                ready), and <strong>Suspending</strong> (Shake and Buck2 DICE pause the coroutine with{' '}
                <code>await</code> and resume in place).
              </p>
              <p>
                The three <strong>columns</strong> show how the build system checks freshness: <strong>mtime Dirty Bit</strong>{' '}
                (fast but skew-prone), <strong>Verifying Traces</strong> (content-hash inputs locally), and{' '}
                <strong>Constructive Traces</strong> (content-addressed storage + remote Action Cache + Early Cutoff).
              </p>
              <Callout kind="research" title="Minimal & Early-Cutoff Correctness">
                <p>
                  In <em>Build Systems à la Carte</em>, a build system is <strong>minimal</strong> if it executes each task at most once per build and only when its transitive inputs changed. Pairing a <strong>Verifying</strong> or <strong>Constructive</strong> trace with cryptographic output hashes enables <strong>Early Cutoff</strong>—a property impossible in bare <code>mtime</code> systems!
                </p>
              </Callout>
            </div>
          ),
        },
        {
          id: 'early-cutoff-formal-derivation',
          title: 'Formalizing Cryptographic Input-Digest Graphs & Early Cutoff',
          subtitle: 'Why storing (input_digest_tree → output_digest) stops comment-only or dead-code rebuild cascades.',
          tag: 'Formal Invariant',
          takeaway: 'If task k executes under changed inputs and yields output digest H(v_k\') == H(v_k), any downstream task m whose recorded trace depends only on H(v_k) remains valid and is skipped.',
          visual: (
            <Derivation
              title="Early Cutoff Soundness Invariant via Constructive Traces"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Pure Build Task Model',
                  tex: 'v_k = \\text{Task}_k\\big(\\{\\text{input } d_i \\mapsto \\text{bytes}(d_i)\\}\\big), \\qquad h_k = H(v_k)',
                  note: 'Under a hermetic sandbox, a task is a deterministic pure function of its declared input contents and command signature.',
                },
                {
                  label: '2. Constructive Trace Entry (Action Cache)',
                  tex: '\\text{Trace}(k) = \\Big( \\text{ActionDigest}_k = H(\\text{cmd}_k, \\{(d_i, h_{d_i})\\}), \\; h_k, \\; \\text{CAS}(h_k) \\Big)',
                  note: 'Instead of timestamps, the cache maps the Merkle hash of all inputs to the output content hash h_k (and stores output bytes in CAS).',
                },
                {
                  label: '3. Early Cutoff Condition on Node k',
                  tex: '\\text{ActionDigest}_k\' \\neq \\text{ActionDigest}_k \\;\\Longrightarrow\\; \\text{recompute } v_k\', \\quad \\text{if } H(v_k\') = h_k \\text{ then } \\Delta_{\\text{out}}(k) = \\emptyset',
                  note: 'Node k had to run (e.g., comment stripped by C preprocessor), yet its produced artifact bytes hashed to the exact same digest h_k!',
                },
                {
                  label: '4. Downstream Dependent m Remains Minimally Valid',
                  tex: '\\forall m \\in \\text{succ}(k):\\; h_{k}\' = h_k \\implies \\text{ActionDigest}_m\' = \\text{ActionDigest}_m \\implies \\text{SKIP}(m)',
                  note: 'Because m’s cache key depends on k’s output hash (not k’s raw source inputs), m gets an instant cache hit—terminating the rebuild cascade.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how Step 4 cleanly separates <em>source inputs</em> from <em>intermediate artifact digests</em>. Even if an upstream <code>.cpp</code> file changed, if the compiler emits an identical <code>.o</code> (or identical ABI interface stub <code>.ifs</code>/<code>.rmeta</code>), linking and packaging never wake up.
              </p>
            </div>
          ),
        },
        {
          id: 'check-build-systems-a-la-carte',
          title: 'Retrieval Check: Early Cutoff & Scheduler Axes',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="A developer adds a 50-line docstring comment inside `math.c`, which feeds `math.o` → `libapp.a` → `server_bin`. Preprocessing strips all comments before codegen, so `math.o` compiles to the exact same ELF bytes."
              prompt="Which combination in the Build Systems à la Carte taxonomy avoids relinking `libapp.a` and `server_bin`?"
              options={[
                {
                  id: 'a',
                  label: 'Topological scheduler + mtime dirty bit (classic GNU Make).',
                  detail: 'Updates mtime(math.o) > mtime(libapp.a), forcing full relink',
                },
                {
                  id: 'b',
                  label: 'Ninja with `.ninja_log` command hashing + mtime outputs.',
                  detail: 'Ninja still checks mtime(math.o) > mtime(libapp.a) without output content hashing',
                },
                {
                  id: 'c',
                  label: 'Suspending/Restarting scheduler + Verifying/Constructive trace with output content digests (Early Cutoff).',
                  detail: 'Checks H(math.o) == cached H(math.o) before invalidating downstream edges',
                },
                {
                  id: 'd',
                  label: 'Any system running `make -j16` without `.DELETE_ON_ERROR`.',
                  detail: 'Parallelism does not provide early cutoff',
                },
              ]}
              correctId="c"
              explanation="Both GNU Make and standard Ninja propagate staleness via `mtime`: writing a fresh `math.o` makes `mtime(math.o) > mtime(libapp.a)` and triggers downstream rebuilds. Only systems comparing cryptographic output digests (`H(math.o') == H(math.o)`) achieve early cutoff."
            />
          ),
          notes: (
            <p>
              In practice, compilers sometimes embed timestamps or random temp paths inside <code>.o</code> files—which defeats early cutoff unless deterministic flags (like <code>-frandom-seed</code> or <code>-fdebug-prefix-map</code>) are enforced!
            </p>
          ),
        },
      ],
    },
  ],
};
