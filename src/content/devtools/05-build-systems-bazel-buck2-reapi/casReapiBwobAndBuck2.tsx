import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart, SequenceDiagram } from '@/primitives';
import { BuildGraphEarlyCutoffLab } from './labs/BuildGraphEarlyCutoffLab';

function ReapiCasArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="REAPI v2 Remote Execution flow with Content-Addressable Storage CAS, Action Cache AC, Remote Worker, and Build-Without-the-Bytes BwoB"
    >
      <defs>
        <marker id="reArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="reOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Client */}
      <rect x="14" y="22" width="212" height="182" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="120" y="45" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Bazel / Buck2 Client
      </text>
      <rect x="28" y="58" width="184" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="120" y="76" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        Action = Command + Input Merkle
      </text>
      <text x="120" y="92" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Digest: sha256(Action)/184
      </text>
      <text x="120" y="106" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Includes platform &amp; env props
      </text>

      <rect x="28" y="128" width="184" height="62" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="120" y="147" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--teal)">
        Build-Without-the-Bytes
      </text>
      <text x="120" y="164" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Keeps only Digest metadata for
      </text>
      <text x="120" y="179" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        intermediates; fetches top-level!
      </text>

      {/* Arrows to AC & CAS */}
      <line x1="226" y1="75" x2="294" y2="56" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#reArr)" />
      <line x1="226" y1="115" x2="294" y2="145" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#reArr)" />

      {/* Action Cache */}
      <rect x="298" y="18" width="232" height="86" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="414" y="40" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Action Cache (AC)
      </text>
      <text x="414" y="58" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        ActionDigest → ActionResult
      </text>
      <text x="414" y="75" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Returns output file digests + exit code
      </text>
      <text x="414" y="91" textAnchor="middle" fontSize="7.7" fill="var(--ok)">
        Hit? 0 worker CPU, ~2 ms gRPC RTT!
      </text>

      {/* CAS */}
      <rect x="298" y="118" width="232" height="90" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="414" y="140" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Content-Addressable Storage
      </text>
      <text x="414" y="158" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Bytestream / blobs/{'{sha256}/{size}'}
      </text>
      <text x="414" y="175" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        FindMissingBlobs deduplicates uploads
      </text>
      <text x="414" y="191" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Shared across all devs &amp; CI fleets
      </text>

      {/* Remote Execution Worker */}
      <line x1="530" y1="60" x2="584" y2="90" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#reArr)" />
      <line x1="584" y1="150" x2="530" y2="165" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#reOk)" />

      <rect x="588" y="28" width="218" height="170" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="697" y="52" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        REAPI Remote Worker
      </text>
      <text x="697" y="72" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        On AC Miss:
      </text>
      <text x="697" y="92" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Pull missing inputs from CAS
      </text>
      <text x="697" y="110" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Run inside Linux sandbox
      </text>
      <text x="697" y="128" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Upload output blobs → CAS
      </text>
      <text x="697" y="146" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        4. Write ActionResult → AC
      </text>
      <text x="697" y="176" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        High-bandwidth DC link to CAS!
      </text>
    </svg>
  );
}

export const casReapiBwobAndBuck2Topic: Topic = {
  id: 'cas-reapi-bwob-and-buck2',
  number: '5.3',
  title: 'CAS, REAPI Remote Execution, Build-Without-the-Bytes & Buck2',
  summary:
    'Master the REAPI v2 protocol (CAS, Action Cache, Execution service), eliminate CI/laptop WAN bottlenecks with Build-Without-the-Bytes (BwoB), see how Buck2 unifies DICE + EdenFS, and experiment in the Build Graph Lab.',
  status: 'ready',
  sections: [
    {
      id: 'reapi-cas-bwob-and-buck2',
      number: '5.3.1',
      title: 'REAPI v2, Build-Without-the-Bytes (BwoB) & Buck2 Architecture',
      depth: 'sota',
      summary:
        'How Remote Execution API (REAPI) v2 decouples build orchestration from artifact storage via Content-Addressable Storage (CAS) and Action Cache (AC), and why BwoB slashes network bytes by 90%+.',
      prerequisites: ['Topic 5.2 (Hermetic Sandboxing & Early Cutoff)'],
      terms: ['REAPI', 'CAS', 'Action Cache', 'Build-Without-the-Bytes', 'BwoB', 'Buck2', 'DICE'],
      slides: [
        {
          id: 'reapi-vocab-and-bwob-primer',
          title: 'First Principles: Remote Execution (REAPI), CAS & Build-Without-the-Bytes',
          subtitle: 'Define CAS, Action Cache, REAPI v2, BwoB, and Buck2 DICE before tracing remote build RPCs.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Remote Execution separates build orchestration from execution using two shared services—a Content-Addressable Storage (CAS) blob store and an Action Cache (AC)—while Build-Without-the-Bytes (BwoB) leaves intermediate artifacts in remote CAS instead of saturating laptop Wi-Fi.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    REAPI v2 Core Services (CAS &amp; Action Cache)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>REAPI v2 (Remote Execution API):</strong> Standard gRPC protocol spoken by Bazel, Buck2,
                      and remote build clusters.
                    </li>
                    <li>
                      <strong>CAS (Content-Addressable Storage):</strong> Shared datacenter blob store keyed by{' '}
                      <code>(sha256, size)</code>.
                    </li>
                    <li>
                      <strong>Action Cache (AC):</strong> Maps an <code>ActionDigest</code> (command + input hashes) to
                      output CAS digests—skipping execution completely on a hit.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    BwoB &amp; Buck2 DICE
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>BwoB (Build-Without-the-Bytes):</strong> Keeps intermediate <code>.o</code>/<code>.a</code>{' '}
                      artifacts remotely in CAS (storing only tiny <code>sha256</code> pointers locally) and downloads
                      only the final requested binary or test output!
                    </li>
                    <li>
                      <strong>Buck2 DICE:</strong> Meta&apos;s Rust-based suspending incremental graph engine unifying
                      rule analysis and remote execution natively.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['REAPI', 'CAS', 'Action Cache', 'BwoB', 'Buck2', 'DICE'],
          notes: (
            <>
              <p>
                In Sections 5.1–5.2 you saw how local sandboxes and cryptographic traces make builds deterministic. Once
                every compile step is a pure function of its input digests, it no longer has to run on your laptop!
              </p>
              <p>
                Read the left box for the two remote services defined by <strong>REAPI v2</strong> (<strong>CAS</strong>{' '}
                stores raw file blobs; <strong>Action Cache</strong> stores build results), and the right box for{' '}
                <strong>BwoB</strong> (avoiding multi-gigabyte intermediate downloads) and <strong>Buck2 DICE</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'reapi-architecture-and-protocol',
          title: 'REAPI v2: CAS + Action Cache + Remote Execution Protocol',
          subtitle: 'Used by Bazel, Buck2, Please, and Buildbarn/BuildGrid/NativeLink/EngFlow.',
          tag: 'Remote Execution',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ReapiCasArchitectureSvg />
              <SequenceDiagram
                title="One Build Action Lifecycle over REAPI v2 gRPC"
                actors={[
                  { id: 'cli', label: 'Bazel / Buck2', sublabel: 'Orchestrator' },
                  { id: 'ac', label: 'Action Cache', sublabel: 'GetActionResult' },
                  { id: 'cas', label: 'CAS Store', sublabel: 'Bytestream' },
                  { id: 'exec', label: 'Remote Worker', sublabel: 'Execute()' },
                ]}
                steps={[
                  {
                    from: 'cli',
                    to: 'ac',
                    label: 'GetActionResult(ActionDigest)',
                    detail: 'Client hashes (Command + Input Merkle Root + Platform) and checks AC first. Cache hit skips execution completely.',
                    cost: '1–3 ms',
                  },
                  {
                    from: 'cli',
                    to: 'cas',
                    label: 'FindMissingBlobs([input_digests...]) → BatchUpdateBlobs()',
                    detail: 'Only uploads source/header blobs missing from remote CAS (typically just the 1–2 files edited since last commit).',
                    cost: 'Delta KB',
                  },
                  {
                    from: 'cli',
                    to: 'exec',
                    label: 'Execute(ActionDigest) stream',
                    detail: 'Scheduler dispatches action to an idle remote worker in the datacenter (high-speed 25+ Gbps link to CAS).',
                    cost: 'Worker CPU',
                  },
                  {
                    from: 'exec',
                    to: 'cli',
                    label: 'Return ActionResult { output_files: [(path, digest, size)] }',
                    detail: 'Worker uploads outputs to CAS and returns ONLY tiny ~2 KB digest pointers to the client—zero large binary bytes sent to laptop unless requested!',
                    cost: '~2 KB',
                    kind: 'return',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk left-to-right across the architecture diagram and then down the 4-step gRPC sequence below it. First,
                the Bazel/Buck2 client hashes the Command + Input Merkle tree into an <code>ActionDigest</code> and
                queries the green <strong>Action Cache (AC)</strong> (Step 1): on a hit (~1–3 ms), zero CPU runs! On a
                miss, the client calls <code>FindMissingBlobs</code> against the <strong>Content-Addressable Storage (CAS)</strong>{' '}
                (Step 2) to upload only edited blobs, then dispatches <code>Execute()</code> to a purple{' '}
                <strong>Remote Worker</strong> in the datacenter (Step 3), which pulls inputs over 25+ Gbps internal
                links and returns only tiny ~2 KB digest pointers (Step 4).
              </p>
              <p>
                Because REAPI keys every blob by <code>(sha256_hex, size_bytes)</code> in CAS, two independent teams building identical transitive targets share cached blobs automatically. Furthermore, <strong>Execution</strong> and <strong>CAS</strong> live in the same datacenter rack/AZ—so intermediate link steps fetch 500 MB of <code>.a</code> archives over 25 Gbps internal links rather than a developer’s home Wi-Fi!
              </p>
            </div>
          ),
        },
        {
          id: 'bwob-and-buck2-sota',
          title: 'Build-Without-the-Bytes (BwoB) & Buck2 Unified DICE Engine',
          subtitle: 'Downloading intermediate .o/.a artifacts to the orchestrator destroys remote-execution speedups on developer laptops.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway: 'With BwoB (`--remote_download_toplevel`), the build client stores only CAS Digest pointers for intermediate artifacts and downloads solely top-level outputs—slashing WAN traffic by 80–98%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Laptop WAN Bandwidth for Clean Incremental C++/Rust Test Run (2,500 Actions)"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'Remote Exec w/o BwoB (--remote_download_all)',
                      sublabel: 'Downloads every .o, .a, .dwo intermediate blob over laptop WAN',
                      value: 1850,
                      displayValue: '1,850 MB',
                      tone: 'danger',
                    },
                    {
                      label: 'Remote Exec + BwoB (--remote_download_toplevel)',
                      sublabel: 'Streams only ActionResult digests + final test/binary output',
                      value: 42,
                      displayValue: '42 MB (97.7% ↓)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Illustrative C++/Rust monorepo binary build: intermediate object/archive blobs dwarf final stripped binary or test logs."
                />
              </Fragment>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--accent)' }}>BwoB Trap — Output Leases / TTL Eviction:</strong> If remote CAS evicts an un-downloaded intermediate blob mid-build before a downstream action reads it, the client catches <code>CACHE_MISS / NOT_FOUND</code> and replays only the evicted upstream producer action (or uses CAS lease-renewal headers).
                  </div>
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--ok)' }}>Buck2 (Meta, Rust, 2023–2026):</strong> Written in Rust with no JVM overhead, unifies analysis + execution in <strong>DICE</strong>, defaults to remote execution + lazy materialization, and pairs natively with <strong>EdenFS</strong> virtual workspaces.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice why BwoB + CAS is transformative for remote-first teams: a laptop running <code>bazel test --remote_download_toplevel //svc/...</code> never touches a single <code>.o</code> file on local SSD unless you explicitly materialize outputs (e.g., <code>--remote_download_outputs=toplevel</code> or running a local debugger on a binary).
              </p>
              <Callout kind="production" title="BwoB + Local Fallback Warning">
                <p>
                  If you run a hybrid build where some actions lack remote workers (e.g., local macOS Swift/Xcode link) and depend on remote outputs, BwoB must lazily fetch just the missing inputs for that local action right before execution.
                </p>
              </Callout>
            </div>
          ),
        },
      ],
    },
    {
      id: 'reapi-cache-debugging-and-lab',
      number: '5.3.2',
      title: 'Action Cache Miss Forensics & Interactive Build Graph Lab',
      depth: 'sota',
      summary:
        'Diagnose why remote cache hit rates drop from 95% to 5% (non-deterministic paths, env leaks, timestamps), and explore early cutoff + BwoB in the interactive lab.',
      prerequisites: ['Section 5.3.1 (REAPI & BwoB)'],
      terms: ['execution log', 'cache poison', '-fdebug-prefix-map', 'aquery', 'action digest diff'],
      slides: [
        {
          id: 'debugging-action-cache-misses',
          title: 'Diagnosing Remote Action Cache Miss Storms',
          subtitle: 'When every developer gets 0% cache hits on identical commits, compare two Action execution logs byte-for-byte.',
          tag: 'Production Triage',
          fragments: 1,
          takeaway: 'Never guess why an Action Cache misses—dump `--execution_log_compact_file` from two runs and diff `env`, `command_args`, and `input_digest` hashes.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Top 4 Action-Digest Cache Killers
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Absolute Workspace Paths:</strong> Embedding <code>/Users/alice/repo</code> in C++ <code>__FILE__</code> or DWARF debug info breaks cache sharing with Bob unless <code>-fdebug-prefix-map</code> / <code>-ffile-prefix-map</code> is set.
                    </li>
                    <li>
                      <strong>Host <code>PATH</code> / Toolchain Leaks:</strong> Passing host <code>--action_env=PATH</code> varies between Ubuntu 22.04 and 24.04.
                    </li>
                    <li>
                      <strong>Non-deterministic Archives:</strong> Unsorted <code>tar</code>/<code>zip</code> file order or live timestamps (fix with deterministic flags / <code>SOURCE_DATE_EPOCH</code>).
                    </li>
                    <li>
                      <strong>Unreproducible C++ Macros:</strong> <code>__DATE__</code> and <code>__TIME__</code> (ban via <code>-Werror=date-time</code>).
                    </li>
                  </ol>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    5-Minute Cache Miss Diff Recipe
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div>
                      <strong>Step 1 (Capture):</strong>
                      <div className="mono" style={{ color: 'var(--accent)', marginTop: '0.15rem' }}>
                        bazel build //app --execution_log_compact_file=run1.bin
                      </div>
                    </div>
                    <div>
                      <strong>Step 2 (Re-run on CI / 2nd host):</strong>
                      <div className="mono" style={{ color: 'var(--accent)', marginTop: '0.15rem' }}>
                        bazel build //app --execution_log_compact_file=run2.bin
                      </div>
                    </div>
                    <div>
                      <strong>Step 3 (Diff Action Keys):</strong>
                      <div style={{ color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                        Convert both logs with Bazel’s <code>execlog</code> parser and diff the first diverging action’s <code>environment_variables</code>, <code>command_args</code>, or input Merkle digest!
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <Callout kind="pitfall" title="Non-Deterministic Outputs Poison Early Cutoff Too!">
                <p>
                  Even if two runs hit different machines and miss cache, a tool that writes random UUIDs or live timestamps into its output artifact destroys <strong>Early Cutoff</strong> for every downstream target, even when inputs didn’t change semantically!
                </p>
              </Callout>
            </div>
          ),
        },
        {
          id: 'build-graph-early-cutoff-lab',
          title: 'Interactive Lab: Incremental Build DAG, Early Cutoff & BwoB',
          subtitle: 'Switch engines (Make vs. Buck2 vs. Bazel REAPI+BwoB) across comment edits, ABI breaks, and clock-skew traps.',
          tag: 'Interactive Lab',
          visual: <BuildGraphEarlyCutoffLab />,
          notes: (
            <p>
              Try Scenario 3 (<strong>Backward mtime / Clock Skew</strong>) with <strong>Make (mtime)</strong> first to observe the silent stale ABI bug, then switch to <strong>Buck2</strong> or <strong>Bazel REAPI + BwoB</strong> to see cryptographic input hashing + early cutoff + top-level-only fetching in action.
            </p>
          ),
        },
        {
          id: 'check-reapi-and-bwob',
          title: 'Retrieval Check: REAPI Action Cache & Build-Without-the-Bytes',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="A CI runner executes `bazel test --remote_download_toplevel //services/billing:unit_test` against a remote REAPI v2 cluster. Target `:unit_test` links 400 MB of intermediate `.a` static libraries produced by upstream C++ rules."
              prompt="Which statement accurately describes what bytes cross the WAN between the REAPI cluster and the CI runner?"
              options={[
                {
                  id: 'a',
                  label: 'The CI runner receives tiny ActionResult digest pointers for the 400 MB of `.a` files, keeps them remotely in CAS, and downloads only the top-level test result/output.',
                  detail: 'BwoB keeps intermediates in remote CAS',
                },
                {
                  id: 'b',
                  label: 'The CI runner downloads all 400 MB of `.a` files to verify their SHA-256 hashes locally before passing them back to the remote linker.',
                  detail: 'Defeats BwoB bandwidth savings',
                },
                {
                  id: 'c',
                  label: 'BwoB disables the Action Cache so every remote worker must recompile all `.a` archives from scratch.',
                  detail: 'BwoB relies heavily on AC + CAS',
                },
                {
                  id: 'd',
                  label: 'REAPI v2 embeds all 400 MB of `.a` bytes inline inside the `GetActionResult` gRPC response.',
                  detail: 'gRPC messages only carry digest references (except small optional inline stdout/blobs)',
                },
              ]}
              correctId="a"
              explanation="With Build-Without-the-Bytes (`--remote_download_toplevel`), the CI orchestrator only receives lightweight `ActionResult` metadata containing `(sha256, size)` CAS digests. Downstream remote workers pull the 400 MB `.a` archives directly from CAS inside the datacenter."
            />
          ),
          notes: (
            <p>
              That concludes Chapter 5. Next, in Chapter 6, we move from building binaries to inspecting and time-travel debugging them at runtime using <code>ptrace</code>, DWARF, and Mozilla <code>rr</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
