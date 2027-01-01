import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';
import { PubgrubNixResolverLab } from './labs/PubgrubNixResolverLab';

function PnpmVsNixStoreSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of flat npm node_modules phantom dependency leaks, pnpm content-addressable hardlinks with symlinks, and Nix pure functional store closures"
    >
      {/* Column 1: Flat npm */}
      <rect x="12" y="12" width="252" height="202" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="138" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        1. Flat Hoisted node_modules
      </text>
      <rect x="26" y="48" width="224" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="36" y="67" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">node_modules/express/</text>
      <text x="36" y="83" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">node_modules/ms/  (hoisted!)</text>
      <text x="36" y="98" fontSize="7.6" fill="var(--text-muted)">app omits ms in package.json</text>

      <rect x="26" y="118" width="224" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="138" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        Phantom Dependency Leak
      </text>
      <text x="138" y="156" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        import &quot;ms&quot; → SUCCEEDS locally
      </text>
      <text x="138" y="173" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Breaks in prod when express updates
      </text>
      <text x="138" y="189" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        or stops hoisting ms to root!
      </text>

      {/* Column 2: pnpm */}
      <rect x="284" y="12" width="252" height="202" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="410" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        2. pnpm CAS + Non-Flat Symlinks
      </text>
      <rect x="298" y="48" width="224" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="308" y="67" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">node_modules/express → .pnpm/...</text>
      <text x="308" y="83" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">(ms NOT linked at top level!)</text>
      <text x="308" y="98" fontSize="7.6" fill="var(--text-muted)">express/.pnpm sees ms via sibling link</text>

      <rect x="298" y="118" width="224" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="410" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">
        ~/.pnpm-store Hardlinks
      </text>
      <text x="410" y="156" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 inode per file hash across repos
      </text>
      <text x="410" y="173" textAnchor="middle" fontSize="7.9" fill="var(--ok)">
        import &quot;ms&quot; → ERR_MODULE_NOT_FOUND
      </text>
      <text x="410" y="189" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Catches undeclared deps immediately
      </text>

      {/* Column 3: Nix */}
      <rect x="556" y="12" width="252" height="202" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="682" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        3. Nix / Guix Functional Store
      </text>
      <rect x="570" y="48" width="224" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="580" y="67" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text)">/nix/store/k9x4m...-app-1.0</text>
      <text x="580" y="83" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">/nix/store/a1b2c...-glibc-2.39</text>
      <text x="580" y="98" fontSize="7.6" fill="var(--text-muted)">Read-only immutable closure DAG</text>

      <rect x="570" y="118" width="224" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="682" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Pure OS-Level Closure Graph
      </text>
      <text x="682" y="156" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        No /usr/lib or PATH ambient state
      </text>
      <text x="682" y="173" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        RPATH + wrappers pin exact hashes
      </text>
      <text x="682" y="189" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Side-by-side versions with zero clash
      </text>
    </svg>
  );
}

export const lockfilesPnpmAndNixStoreTopic: Topic = {
  id: 'lockfiles-pnpm-and-nix-store',
  number: '4.3',
  title: 'Reproducible Lockfiles, pnpm Stores & Nix/Guix Functional Closures',
  summary:
    'Lock down platform markers and wheel hashes in universal lockfiles, eliminate flat node_modules phantom dependencies with pnpm hardlinks, understand Nix input-addressed vs. content-addressed derivations, and practice in the PubGrub & Store Lab.',
  status: 'ready',
  sections: [
    {
      id: 'lockfiles-pnpm-and-nix-closures',
      number: '4.3.1',
      title: 'Universal Lockfiles, pnpm Store & Nix/Guix Input vs. Content Addressing',
      depth: 'sota',
      summary:
        'Why lockfiles must record cryptographic digests plus ABI/platform markers, how pnpm enforces strict Node resolution via hardlinks, and how Nix/Guix functional stores achieve OS-level closure purity.',
      prerequisites: ['Topic 4.2 (CDCL & PubGrub Solvers)'],
      terms: ['lockfile', 'ABI tag', 'phantom dependency', 'pnpm', 'CAS hardlink', 'Nix store', 'NAR', 'input-addressed', 'content-addressed derivation'],
      slides: [
        {
          id: 'phantom-deps-and-hermetic-closures-primer',
          title: 'From Lockfiles to Hermetic Closures: Solving Phantom & Host Leaks',
          subtitle: 'Define lockfiles, ABI markers, phantom dependencies, hardlinks, and Nix closures before comparing store designs.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'A lockfile pins exact artifact hashes across platforms, but language installers can still leak undeclared ("phantom") dependencies or host OS libraries (/usr/lib); pnpm isolates Node graphs via CAS hardlinks, while Nix seals the entire OS closure.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Lockfiles, ABI Tags &amp; Phantom Dependencies
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Lockfile:</strong> A machine-generated file recording the exact resolved versions and SHA-256
                      hashes so CI installs the identical graph every time.
                    </li>
                    <li>
                      <strong>ABI / Platform Markers:</strong> Tags specifying OS, CPU architecture, and C library
                      (e.g., <code>manylinux_x86_64</code> vs <code>macosx_arm64</code>).
                    </li>
                    <li>
                      <strong>Phantom Dependency:</strong> Code importing a transitive package (like <code>ms</code>)
                      that it never declared in its own manifest—only working by accident because npm hoisted{' '}
                      <code>ms</code> to the top <code>node_modules/</code> folder!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    CAS Hardlinks &amp; Nix Functional Closures
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>CAS Hardlinks (<code>pnpm</code>):</strong> Store one physical copy per file hash in{' '}
                      <code>~/.pnpm-store</code> and hardlink it into per-package private directories connected by
                      symlinks—zero disk bloat and zero phantom leaks.
                    </li>
                    <li>
                      <strong>Closure &amp; NAR (Nix):</strong> A <strong>closure</strong> is a binary plus every library,
                      compiler, and config file it references; <strong>NAR</strong> (Nix Archive) is Nix&apos;s
                      deterministic archive format hashed to identify store paths in <code>/nix/store/</code>.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['lockfile', 'ABI tag', 'phantom dependency', 'CAS hardlink', 'closure', 'NAR'],
          notes: (
            <>
              <p>
                Once PubGrub or MVS chooses package versions, two reproducibility gaps remain: first, saving the
                solution across multiple OSes/CPUs inside a <strong>lockfile</strong>; second, guaranteeing that runtime
                lookup rules match what you declared.
              </p>
              <p>
                Read the left box for the classic <strong>phantom dependency</strong> bug in JavaScript, and the right box
                for how <code>pnpm</code> uses <strong>Content-Addressable Store (CAS) hardlinks</strong> while{' '}
                <strong>Nix/Guix</strong> extend content addressing to the entire operating-system{' '}
                <strong>closure</strong> (all transitive runtime binaries and C libraries).
              </p>
            </>
          ),
        },
        {
          id: 'lockfiles-wheels-and-platform-markers',
          title: 'Anatomy of a Reproducible Lockfile: Hashes, Wheels & Platform Markers',
          subtitle: 'A lockfile is not a single flat list of version numbers—it is a serialized, cryptographically pinned multi-platform resolution DAG.',
          tag: 'Reproducibility',
          fragments: 2,
          takeaway: 'Modern universal lockfiles (`uv.lock`, `Cargo.lock`, `pnpm-lock.yaml`) pin exact version + SHA-256 artifact hashes + PEP 508/target environment markers so macOS dev and Linux prod install deterministically.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    What Must Be Pinned for Determinism
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Artifact SHA-256 / SHA-512:</strong> Protects against registry tag re-uploads or mirror tampering (checked before unpacking).
                    </li>
                    <li>
                      <strong>Platform &amp; ABI Tags:</strong> Python wheels carry <span className="mono">cp312-cp312-manylinux_2_17_x86_64</span> vs.{' '}
                      <span className="mono">macosx_14_0_arm64</span>; Cargo tracks <span className="mono">target_os</span> / <span className="mono">cfg(...)</span>.
                    </li>
                    <li>
                      <strong>Environment Markers:</strong> <span className="mono">colorama ; sys_platform == &quot;win32&quot;</span> stays in universal <code>uv.lock</code> without installing on Linux.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2024–2026 SOTA: Universal Cross-Platform Locking (uv)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      Traditional <code>pip-compile</code> solved <em>only</em> for the host OS/Python running it—a lockfile generated on macOS ARM64 broke Linux x86-64 CI!
                    </li>
                    <li>
                      <strong><code>uv.lock</code></strong> forks resolution across environment markers using PubGrub, producing one deterministic multi-OS lockfile with per-wheel hashes (comparable to <code>Cargo.lock</code>).
                    </li>
                    <li>
                      Installers verify hashes and refuse unpinned Git branch refs in locked CI mode (<code>uv sync --locked</code>, <code>npm ci</code>, <code>cargo build --locked</code>).
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ gridColumn: '1 / -1' }}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.81rem' }}>
                  <div>
                    <strong>Invariant:</strong> Never treat a lockfile generated for one OS/ABI as universal unless the resolver explicitly evaluates conditional markers across all target platforms (like <code>uv.lock</code>, <code>poetry.lock</code>, or <code>Cargo.lock</code>).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                A subtle supply-chain and reliability trap occurs when teams run <code>pip freeze &gt; requirements.txt</code> on a developer MacBook: platform-specific packages like <code>pyobjc</code> leak in, while Windows/Linux-only markers are stripped out.
              </p>
            </div>
          ),
        },
        {
          id: 'pnpm-hardlinks-and-nix-closures',
          title: 'Eliminating Phantom Deps: pnpm Hardlinks vs. Nix/Guix Functional Stores',
          subtitle: 'Language lockfiles alone cannot stop Node from importing unpinned hoisted modules or stop C builds from reading /usr/include.',
          tag: 'Hermetic Stores',
          fragments: 1,
          takeaway: 'pnpm eliminates JS phantom dependencies via non-flat symlinks + CAS hardlinks; Nix/Guix extend content-addressed purity to the entire OS toolchain closure under `/nix/store/<hash>-name`.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <PnpmVsNixStoreSvg />
              </Fragment>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--accent)' }}>Input-Addressed Nix (`/nix/store/&lt;h&gt;-pkg`):</strong>{' '}
                    Hash <code>h</code> (32-char nixbase32 SHA-256) is computed <em>before</em> building from the <code>.drv</code> recipe + input hashes.
                    <br />
                    <strong>Trade-off:</strong> Editing a comment in <code>glibc</code> changes its input hash → cascades a rebuild of every dependent package!
                  </div>
                  <div className="panel-box" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--ok)' }}>Content-Addressed (CA) Derivations:</strong>{' '}
                    Output path hash is computed <em>after</em> building from the serialized output NAR bytes (<code>__contentAddressed = true</code>).
                    <br />
                    <strong>Payoff:</strong> If the recompiled binary is byte-identical, its store path matches and downstream rebuilds are skipped (early cutoff!).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk left-to-right across the three columns of the diagram above. In Column 1 (red), classic flat{' '}
                <code>node_modules</code> hoists transitive dependency <code>ms</code> to the top level, so{' '}
                <code>import &quot;ms&quot;</code> succeeds locally even though your <code>package.json</code> omitted
                it—and breaks months later when <code>express</code> updates! In Column 2 (blue), <code>pnpm</code>{' '}
                links only direct dependencies at the top level while hardlinking deduplicated files from{' '}
                <code>~/.pnpm-store</code>, catching undeclared imports immediately.
              </p>
              <p>
                In Column 3 (green), <strong>Nix</strong> and <strong>GNU Guix</strong> (<code>/gnu/store/&lt;hash&gt;-name</code>, isolated build daemon, pure Scheme expressions) extend isolation to C headers, compilers, and <code>glibc</code>, ensuring zero ambient <code>/usr/lib</code> leaks.
              </p>
              <Callout kind="invariant" title="Why Nix Input-Addressed Builds Still Need Fixed-Output Derivations (FODs)">
                <p>
                  Normal Nix derivations run inside a network-disabled sandbox so builds cannot fetch arbitrary URLs. To download source tarballs deterministically, Nix uses <strong>Fixed-Output Derivations</strong> (e.g., <code>fetchurl</code>) where the <em>expected output SHA-256</em> is declared up front—allowing network access strictly verified against that hash.
                </p>
              </Callout>
            </div>
          ),
        },
      ],
    },
    {
      id: 'production-triage-and-lab',
      number: '4.3.2',
      title: 'Staff Production Triage & Interactive PubGrub / Store Lab',
      depth: 'sota',
      summary:
        'Production CLI workflows for debugging solver conflicts, auditing closure bloat in Nix/uv/Cargo, and experimenting with PubGrub resolution & store layouts interactively.',
      prerequisites: ['Section 4.3.1 (Lockfiles, pnpm & Nix Closures)'],
      terms: ['nix why-depends', 'nix-store -q', 'uv lock', 'cargo tree', 'doppelganger'],
      slides: [
        {
          id: 'production-dependency-triage-recipes',
          title: 'Production Triage Recipes: Explaining Conflicts & Auditing Closures',
          subtitle: 'Exact commands Staff engineers run when CI fails on lockfile drift, phantom imports, or 2 GB container closure bloat.',
          tag: 'Production Ops',
          visual: (
            <CodeWalkthrough
              title="Staff Dependency & Closure Forensics Playbook"
              filename="dep_triage.sh"
              language="bash"
              code={`# 1. Enforce exact lockfile in CI (fail if pyproject.toml or package.json drifted)
uv sync --frozen --no-dev
pnpm install --frozen-lockfile
cargo build --locked --offline

# 2. Trace why a vulnerable or duplicate transitive crate/package is pulled in
cargo tree -i openssl-sys --edges normal
pnpm why lodash

# 3. Audit Nix closure size & find what drags gcc or python into a runtime image
nix path-info -Sh ./result | sort -hk2 | tail -n 10
nix why-depends ./result /nix/store/...-gcc-13.3.0

# 4. Inspect full runtime closure paths (zero hidden host shared libs)
nix-store -q --requisites ./result`}
              steps={[
                {
                  title: 'Enforce Frozen Lockfiles in CI',
                  lines: [1, 2, 3, 4],
                  tag: 'Supply Chain',
                  explanation:
                    'Never run bare `uv sync` or `npm install` in CI—frozen/locked flags fail immediately if a developer edited a manifest without regenerating the lockfile.',
                },
                {
                  title: 'Invert Transitive Dependency Graphs',
                  lines: [6, 7, 8],
                  tag: 'Conflict Triage',
                  explanation:
                    '`cargo tree -i <pkg>` and `pnpm why <pkg>` walk edges backward from the problematic leaf up to your direct dependencies.',
                },
                {
                  title: 'Hunt Closure Bloat with nix why-depends',
                  lines: [10, 11, 12],
                  tag: 'Container Sizing',
                  explanation:
                    'A common Nix pitfall is leaving a debug script or C header reference inside a binary, pulling all of `gcc` (500+ MB) into production. `nix why-depends` prints the exact symlink/RPATH string reference keeping it alive.',
                },
                {
                  title: 'Enumerate Pure Runtime Requisites',
                  lines: [14, 15],
                  tag: 'Closure Proof',
                  explanation:
                    '`nix-store -q --requisites` lists every store path required at runtime—forming the exact SBOM/image layer list for minimal OCI containers.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <Callout kind="production" title="Watch Out for pnpm Peer-Dependency Doppelgängers">
                <p>
                  When a package declares <code>peerDependencies</code> (like <code>react</code>), two libraries requiring different peer sets cause <code>pnpm</code> to materialize separate symlinks inside <code>.pnpm/</code> (one per peer resolution). Always verify single-instance libraries (React context, OpenTelemetry globals) resolve to a single directory via <code>pnpm why</code>.
                </p>
              </Callout>
            </div>
          ),
        },
        {
          id: 'pubgrub-nix-interactive-lab',
          title: 'Interactive Lab: PubGrub Conflict Derivation & Store Architectures',
          subtitle: 'Step through PubGrub unit propagation, interval incompatibilities, and compare flat hoisting vs. pnpm vs. Nix CA closures.',
          tag: 'Interactive Lab',
          visual: <PubgrubNixResolverLab />,
          notes: (
            <p>
              Use the mode toggle at the top right to switch between the <strong>PubGrub Trace</strong> (test Diamond Conflict vs. Non-Chronological Backjump) and the <strong>Stores Comparison</strong> (inspect how flat hoisting leaks phantom dependencies while pnpm and Nix/CA Nix block them).
            </p>
          ),
        },
        {
          id: 'check-nix-ca-and-pnpm',
          title: 'Retrieval Check: Input-Addressed vs. Content-Addressed Nix & pnpm',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="You change a single C comment inside a foundational library `libcrypto.c` that compiles to a stripped shared object `libcrypto.so`. Neither the ABI nor any emitted machine code byte changes."
              prompt="How does a Content-Addressed (CA) Nix derivation behave compared to a classic Input-Addressed Nix derivation?"
              options={[
                {
                  id: 'a',
                  label: 'Input-addressed Nix computes the output store path from input hashes before building, so it assigns a new path and rebuilds downstream dependents; CA Nix hashes the output NAR after building and cuts off downstream rebuilds.',
                  detail: 'Pre-build input hash vs. post-build output hash',
                },
                {
                  id: 'b',
                  label: 'Both input-addressed and CA Nix skip compiling `libcrypto.c` entirely without parsing comments.',
                  detail: 'Nix does not run an AST parser over C files',
                },
                {
                  id: 'c',
                  label: 'Input-addressed Nix prevents phantom dependencies, while CA Nix allows builds to read `/usr/lib`.',
                  detail: 'Sandboxing is identical in both modes',
                },
                {
                  id: 'd',
                  label: 'CA Nix removes the need for cryptographic hashes by trusting filesystem mtimes.',
                  detail: 'Nix never relies on mtimes for store addressing',
                },
              ]}
              correctId="a"
              explanation="Classic input-addressed Nix hashes the derivation inputs before execution, so changing a comment alters `src` hash → new `/nix/store/<h>-libcrypto` path → downstream rebuild cascade. CA derivations hash the produced output NAR; identical `.so` bytes map to the same CA store path, stopping the rebuild wave."
            />
          ),
          notes: (
            <p>
              This exact early-cutoff insight also sits at the heart of modern build systems like Bazel, Buck2, and Shake—which we study next in Chapter 5.
            </p>
          ),
        },
      ],
    },
  ],
};
