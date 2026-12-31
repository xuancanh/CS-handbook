import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';

function HermeticSandboxSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hermetic Linux namespace build sandbox staging only declared input symlinks inside an isolated mount, pid, and network namespace"
    >
      {/* Host Machine */}
      <rect x="14" y="12" width="238" height="194" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="133" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Host OS Ambient State (Blocked!)
      </text>
      <rect x="28" y="48" width="210" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="133" y="70" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        /usr/local/include/foo.h
      </text>
      <rect x="28" y="92" width="210" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="133" y="114" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        eth0 → Internet (curl/pip)
      </text>
      <rect x="28" y="136" width="210" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="133" y="157" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        Wall-clock / HOME / Host PIDs
      </text>
      <text x="133" y="175" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Hidden leaks poison Action Cache!
      </text>

      {/* Namespace Wall */}
      <line x1="274" y1="16" x2="274" y2="204" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="6 4" />
      <text x="282" y="34" fontSize="8.5" fontWeight="700" fill="var(--accent)">unshare()</text>
      <text x="282" y="48" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">CLONE_NEWNS</text>
      <text x="282" y="61" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">CLONE_NEWNET</text>
      <text x="282" y="74" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">CLONE_NEWPID</text>

      {/* Hermetic Sandbox */}
      <rect x="358" y="12" width="448" height="194" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="582" y="34" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Hermetic Action Sandbox (linux-sandbox / Reworker)
      </text>

      <rect x="374" y="48" width="204" height="100" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="476" y="68" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Mount Namespace (pivot_root)
      </text>
      <text x="386" y="88" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        /execroot/src/a.c (RO bind)
      </text>
      <text x="386" y="105" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        /execroot/inc/defs.h (RO)
      </text>
      <text x="386" y="122" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">
        /execroot/bazel-out/ (RW)
      </text>
      <text x="386" y="138" fontSize="7.6" fill="var(--danger)">
        Undeclared headers → ENOENT!
      </text>

      <rect x="590" y="48" width="200" height="100" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="690" y="68" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        PID + Net + Env Isolation
      </text>
      <text x="602" y="88" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PID 1 = sandbox-init
      </text>
      <text x="602" y="105" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Net = loopback (127.0.0.1)
      </text>
      <text x="602" y="122" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        env -i PATH=... TZ=UTC
      </text>
      <text x="602" y="138" fontSize="7.6" fill="var(--ok)">
        Kills orphan procs on exit!
      </text>

      <rect x="374" y="158" width="416" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="582" y="180" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Deterministic Output: SHA-256(a.o) identical on Laptop, CI &amp; Remote Worker
      </text>
    </svg>
  );
}

export const hermeticSandboxingAndEarlyCutoffTopic: Topic = {
  id: 'hermetic-sandboxing-and-early-cutoff',
  number: '5.2',
  title: 'Hermetic Sandboxing, Dynamic Deps & ABI Early Cutoff Granularity',
  summary:
    'Enforce strict input completeness with Linux mount/pid/network namespaces, contrast static Starlark action graphs with dynamic monadic rules, and implement language-level early cutoff via ijar, Rust rmeta, and C++ interface stubs.',
  status: 'ready',
  sections: [
    {
      id: 'linux-namespace-sandboxing',
      number: '5.2.1',
      title: 'Hermetic Sandboxing: Blocking Undeclared Headers & Network Leaks',
      depth: 'internals',
      summary:
        'How Bazel linux-sandbox and remote workers use unshare(CLONE_NEWNS | CLONE_NEWPID | CLONE_NEWNET) to guarantee that actions only read declared inputs.',
      prerequisites: ['Topic 5.1 (Constructive Traces)'],
      terms: ['hermeticity', 'mount namespace', 'CLONE_NEWNET', 'CLONE_NEWPID', 'SOURCE_DATE_EPOCH', 'persistent worker'],
      slides: [
        {
          id: 'hermetic-namespaces-diagram',
          title: 'Inside `linux-sandbox`: Enforcing Input Completeness at Kernel Level',
          subtitle: 'Cryptographic caching is dangerous without sandboxing—a cached artifact that silently read /usr/local/include will poison every CI machine.',
          tag: 'Kernel Isolation',
          fragments: 1,
          takeaway: 'Hermetic builds wrap each action in isolated mount, PID, and network namespaces staging only declared inputs (`ENOENT` on undeclared headers) and scrubbing ambient env/timestamps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <HermeticSandboxSvg />
              </Fragment>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--accent)' }}>Hermeticity ≠ Reproducibility:</strong> Hermeticity guarantees the build reads <em>only</em> declared inputs (no network, no <code>/usr/local</code>). Reproducibility additionally requires deterministic compiler output (<code>SOURCE_DATE_EPOCH</code>, <code>-fdebug-prefix-map</code>, sorted <code>ar</code>/<code>zip</code> entries).
                  </div>
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--warn)' }}>macOS Caveat:</strong> macOS lacks Linux namespaces; Bazel uses <code>sandbox-exec</code> (Seatbelt profiles) which hides undeclared paths via deny rules—slightly looser and slower than Linux <code>pivot_root</code> symlink trees.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Without hermetic sandboxing, a build action might accidentally <code>#include &lt;openssl/ssl.h&gt;</code> from the developer’s Homebrew or apt directory, succeed locally, upload that <code>.o</code> to the shared CI Action Cache tagged only with the declared inputs, and then fail or segfault on another engineer’s machine!
              </p>
              <Callout kind="invariant" title="PID Namespaces Prevent Zombie Compiler Daemons">
                <p>
                  By launching each action as PID 1 inside <code>CLONE_NEWPID</code>, when the build tool cancels an action (or finishes), killing PID 1 automatically destroys the entire descendant process tree—preventing rogue background compiler/Gradle/Node sub-daemons from holding lockfiles or mutating outputs asynchronously.
                </p>
              </Callout>
            </div>
          ),
        },
        {
          id: 'persistent-workers-vs-sandbox-overhead',
          title: 'Scaling Cliff: Sandbox Creation Overhead vs. Persistent Multiplex Workers',
          subtitle: 'Spawning 30,000 fresh JVM/tsc/rustc processes inside mount namespaces wastes seconds per action on fork+JIT warmup.',
          tag: 'Latency vs. Isolation',
          visual: (
            <CodeWalkthrough
              title="Bazel Persistent Multiplex Worker Protocol (Protobuf over stdin/stdout)"
              filename="worker_protocol.py"
              language="python"
              code={`# Naive sandbox: fork() + unshare() + JVM cold-start (~1.5s) * 2,000 targets = 50 min CPU!
# Persistent Multiplex Worker: 1 long-lived worker process serves N sandboxed WorkRequests

def handle_work_request(req):
    # req.sandbox_dir isolates filesystem paths per concurrent thread
    with VirtualExecRoot(req.sandbox_dir, req.inputs) as root:
        exit_code, stderr = compile_in_memory(
            args=req.arguments,       # flags from @argfile
            work_dir=root.path,       # isolates relative paths
            request_id=req.request_id # multiplexes parallel requests!
        )
    return WorkResponse(request_id=req.request_id, exit_code=exit_code, output=stderr)`}
              steps={[
                {
                  title: 'Cold-Start Tax of Per-Action Sandboxing',
                  lines: [1, 2],
                  tag: 'Scaling Cliff',
                  explanation:
                    'For heavy runtimes like `javac`, `kotlinc`, or `tsc`, JIT warmup + classloading takes 0.5–2.0 seconds per invocation—dominating actual compilation time.',
                },
                {
                  title: 'Long-Lived Worker with Per-Request Sandbox Root',
                  lines: [4, 5, 6],
                  tag: 'Multiplexing',
                  explanation:
                    'Bazel keeps a warm worker process alive and passes `WorkRequest` protobufs with a dedicated `sandbox_dir` (`--experimental_worker_multiplex_sandboxing`) so multiple requests run concurrently without mixing outputs.',
                },
                {
                  title: 'Trade-off: Process Memory Purity',
                  lines: [7, 8, 9, 10, 11, 12],
                  tag: 'Pitfall',
                  explanation:
                    'Workers share one OS process heap! A buggy compiler plugin that caches static state across requests can leak nondeterminism—so CI often disables persistent workers or runs periodic worker recycling.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Another huge Linux scaling cliff is staging 100,000 symlinks in a sandbox directory on local SSD for every single C++ translation unit. Modern Bazel uses hardlinks or FUSE/in-memory sandboxfs, while remote execution workers reuse container layers and CAS-mapped FUSE/hardlink trees.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'dynamic-deps-and-language-cutoff',
      number: '5.2.2',
      title: 'Static vs. Dynamic Graphs & Language-Level Early Cutoff',
      depth: 'internals',
      summary:
        'Why Bazel separates Starlark analysis from execution, how Buck2/Shake support dynamic dependencies cleanly, and how Java ijar, Rust rmeta, and C++ interface stubs maximize early cutoff.',
      prerequisites: ['Section 5.2.1 (Hermetic Sandboxing)'],
      terms: ['Starlark', 'monadic build', 'ijar', 'rmeta', 'pipelined compilation', 'interface stub'],
      slides: [
        {
          id: 'static-vs-dynamic-and-language-cutoff',
          title: 'Two-Phase Graphs vs. Unified DICE & Language-Level Early Cutoff',
          subtitle: 'Even with content hashing, editing a private method body in a .java or .rs file triggers downstream recompiles unless we separate interface from implementation.',
          tag: 'Compiler + Build Synergy',
          fragments: 2,
          takeaway: 'Early cutoff scales dramatically when compilers emit small ABI-only metadata (`ijar` header jars, Rust `.rmeta`, C++ `.ifs` stubs) ahead of full codegen, allowing pipelined compilation and cutoff.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Pipelined ABI Metadata (Java, Rust, C++)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Java <code>ijar</code> / Header Compilation:</strong> Strips private method bodies out of <code>.jar</code> into a tiny header jar. Changing a private implementation alters <code>lib.jar</code>, NOT <code>lib-hjar.jar</code> → downstream <code>javac</code> targets get 100% cache hits!
                    </li>
                    <li>
                      <strong>Rust <code>.rmeta</code> Pipelining:</strong> <code>rustc --emit=metadata</code> finishes in ~15% of total compile time, unblocking downstream crates while LLVM codegens <code>.rlib</code> in parallel.
                    </li>
                    <li>
                      <strong>C++ Shared Libs (<code>llvm-ifs</code>):</strong> Downstream binaries only link against exported symbol stubs, cutting off relinks when private functions change.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Bazel Two-Phase vs. Buck2 Unified Graph
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Bazel (Loading/Analysis → Execution):</strong> Starlark rules must declare the complete input/output action graph upfront before running any tool (hard to model dynamic deps like generated C++ headers without special <code>unused_inputs_list</code>).
                    </li>
                    <li>
                      <strong>Buck2 (Unified DICE Graph):</strong> Analysis and execution live in one suspending Rust graph (`ctx.actions.dynamic_output`), allowing an action to read a generated manifest mid-build and emit new build actions cleanly.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ gridColumn: '1 / -1' }}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.81rem' }}>
                  <div>
                    <strong>Rule of Thumb:</strong> In large monorepos (10M+ LOC), 80%+ of developer edits modify function bodies rather than public APIs—interface-level early cutoff (<code>ijar</code>, <code>rmeta</code>, thin C++ headers) is the single highest-ROI optimization for p95 incremental build times.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how compiler architecture and build-system architecture co-evolve: without header-only jars or <code>.rmeta</code> files, a build system’s early-cutoff machinery sees the changed private-method bytecode inside <code>lib.jar</code> and is forced to recompile every transitive caller!
              </p>
            </div>
          ),
        },
        {
          id: 'check-sandboxing-and-ijar',
          title: 'Retrieval Check: Hermeticity vs. Header-Level Early Cutoff',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="A Java monorepo uses Bazel with `ijar` header compilation enabled. An engineer changes the private body of `PaymentService.calculateTax()` without touching any method signatures or annotations."
              prompt="What happens to downstream modules that depend on `PaymentService`?"
              options={[
                {
                  id: 'a',
                  label: 'Downstream `javac` targets still recompile because `PaymentService.jar` SHA-256 changed.',
                  detail: 'Ignores ijar header extraction',
                },
                {
                  id: 'b',
                  label: 'Downstream `javac` targets are skipped via early cutoff because `PaymentService-hjar.jar` has the exact same SHA-256 digest.',
                  detail: 'Header jar strips private bodies',
                },
                {
                  id: 'c',
                  label: 'Bazel’s `linux-sandbox` fails with ENOENT because private method bodies are hidden.',
                  detail: 'Sandbox error misconception',
                },
                {
                  id: 'd',
                  label: 'The build skips compiling `PaymentService` itself and reuses the old `.jar`.',
                  detail: 'Wrong node cut off',
                },
              ]}
              correctId="b"
              explanation="`PaymentService` itself must recompile to produce the updated implementation `.jar` for final packaging/tests, but its extracted header jar (`-hjar.jar`) drops private method bodies and keeps the exact same SHA-256—cutting off downstream `javac` actions."
            />
          ),
          notes: (
            <p>
              Note that runtime tests linking the implementation <code>.jar</code> still run (as they must, since tax calculation behavior changed!), while compile-only downstream libraries skip recompilation.
            </p>
          ),
        },
      ],
    },
  ],
};
