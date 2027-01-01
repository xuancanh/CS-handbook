import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CodeWalkthrough, Fragment, MetricChart } from '@/primitives';

function VirtioFsAndUidTrapSvg() {
  return (
    <svg
      viewBox="0 0 820 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of macOS host VirtioFS syscall tax across VM boundary vs Linux host UID/GID bind-mount ownership mismatch vs named VM volume fast-path"
    >
      <defs>
        <marker id="dcRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="dcOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: macOS VirtioFS */}
      <rect x="14" y="14" width="388" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="208" y="36" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        1. macOS Bind-Mount: VirtioFS Syscall Tax
      </text>

      <rect x="30" y="52" width="142" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="101" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        macOS Host (APFS)
      </text>
      <text x="101" y="88" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ~/repo/node_modules
      </text>
      <text x="101" y="102" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        140,000 tiny files
      </text>

      <line x1="238" y1="81" x2="175" y2="81" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#dcRed)" />
      <text x="206" y="72" textAnchor="middle" fontSize="7.4" fontWeight="700" fill="var(--danger)">
        FUSE/Virtio
      </text>

      <rect x="242" y="52" width="144" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="314" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Linux VM Container
      </text>
      <text x="314" y="88" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        tsc / cargo / jest
      </text>
      <text x="314" y="102" textAnchor="middle" fontSize="7.4" fill="var(--danger)">
        140k stat()/open() hops
      </text>

      <rect x="30" y="124" width="356" height="90" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="44" y="144" fontSize="8.5" fontWeight="700" fill="var(--text)">
        Why Builds Crawl 5–12× Slower:
      </text>
      <text x="44" y="162" fontSize="7.8" fill="var(--text-secondary)">
        • Every metadata stat()/readdir() exits guest VM → VirtioFS → macOS VFS.
      </text>
      <text x="44" y="179" fontSize="7.8" fill="var(--text-secondary)">
        • Fix: Keep source bind-mounted, put node_modules/target in a
      </text>
      <text x="44" y="196" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        VM-native Docker named volume (ext4/overlayfs)!
      </text>

      {/* Right: Linux UID/GID mismatch */}
      <rect x="418" y="14" width="388" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="612" y="36" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        2. Linux Bind-Mount: UID/GID Ownership Trap
      </text>

      <rect x="434" y="52" width="156" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="512" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Linux Host User
      </text>
      <text x="512" y="88" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        uid=1000(dev) gid=1000
      </text>
      <text x="512" y="102" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Owns ~/repo/src
      </text>

      <rect x="634" y="52" width="156" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="712" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        Container Default
      </text>
      <text x="712" y="88" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        uid=0(root) gid=0
      </text>
      <text x="712" y="102" textAnchor="middle" fontSize="7.4" fill="var(--danger)">
        Writes root-owned target/
      </text>

      <line x1="590" y1="81" x2="632" y2="81" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#dcOk)" />

      <rect x="434" y="124" width="356" height="90" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="448" y="144" fontSize="8.5" fontWeight="700" fill="var(--text)">
        Resulting Breakage &amp; Mitigations:
      </text>
      <text x="448" y="162" fontSize="7.8" fill="var(--text-secondary)">
        • Host `git clean` / IDE gets EACCES on container-written files!
      </text>
      <text x="448" y="179" fontSize="7.8" fill="var(--text-secondary)">
        • Fix A: `remoteUser: &quot;vscode&quot;` + `updateRemoteUserUID: true`.
      </text>
      <text x="448" y="196" fontSize="7.8" fill="var(--text-secondary)">
        • Fix B: Rootless Docker/Podman `--userns=keep-id` maps UID 1000→1000.
      </text>
    </svg>
  );
}

export const driftAndDevcontainersTopic: Topic = {
  id: 'drift-and-devcontainers',
  number: '8.1',
  title: 'Environment Drift, OCI Devcontainers & Bind-Mount I/O Mechanics',
  summary:
    'Eliminate "works on my machine" OpenSSL, glibc, and Python toolchain drift with OCI devcontainer.json specifications, while mastering Linux UID/GID bind-mount ownership and macOS VirtioFS I/O amplification.',
  status: 'ready',
  sections: [
    {
      id: 'works-on-my-machine-drift',
      number: '8.1.1',
      title: 'Why "Works on My Machine" Happens: ABI, Compiler & PATH Drift',
      depth: 'concept',
      summary:
        'A concrete trace of how minor host differences in OpenSSL, glibc, Python interpreters, and ambient $PATH binaries break builds and silently invalidate test results.',
      prerequisites: ['Chapters 1–7 (Shells, Dependencies, Build Systems, LSPs)'],
      terms: ['environment drift', 'ABI mismatch', 'glibc', 'OpenSSL', 'ambient PATH', 'hermeticity'],
      slides: [
        {
          id: 'what-is-environment-drift-primer',
          title: 'First Principles: Ambient Host State, ABI Drift & OS Differences',
          subtitle: 'Define ambient $PATH, dynamic library ABIs (OpenSSL/glibc), and filesystem case sensitivity before tracing failures.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Language lockfiles pin Python/JS/Rust packages, NOT the host OS, C compiler, OpenSSL/glibc shared libraries, or filesystem case sensitivity; imperative README install scripts drift across laptops and CI within weeks.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    What Causes Host Drift?
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Ambient Host State:</strong> Global tools in <code>/usr/local/bin</code>,{' '}
                      <code>/opt/homebrew</code>, or <code>$PATH</code> installed by hand via <code>brew</code> or{' '}
                      <code>apt</code>—silently upgrading underneath projects.
                    </li>
                    <li>
                      <strong>ABI &amp; <code>glibc</code> Symbol Drift:</strong> Compiling against newer{' '}
                      <code>OpenSSL 3</code> or <code>glibc 2.38</code> on one machine produces binaries that fail with{' '}
                      <code>GLIBC_2.38 not found</code> on an older Linux runner.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Filesystem Semantics &amp; Imperative vs. Declarative
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Case Sensitivity:</strong> macOS APFS ignores case by default (<code>User.ts</code> =={' '}
                      <code>user.ts</code>), hiding broken imports that fail immediately on Linux <code>ext4</code>!
                    </li>
                    <li>
                      <strong>Imperative vs. Declarative:</strong> A README running 12 sequential <code>brew install</code>{' '}
                      commands is <em>imperative</em> and unpinned; committing a locked OCI image or Nix Flake is{' '}
                      <em>declarative</em> and reproducible.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['ambient host state', 'ABI mismatch', 'glibc', 'APFS case sensitivity', 'declarative environment'],
          notes: (
            <>
              <p>
                Every engineer has heard &ldquo;it works on my machine!&rdquo; This section explains the exact systems
                reasons why two machines checking out the exact same Git commit behave differently.
              </p>
              <p>
                Look at the left box for ambient tools and C-library ABI drift, and the right box for OS filesystem traps
                and the shift from imperative README setup scripts to declarative, version-pinned environments. On the
                next two slides, trace a real macOS-to-Linux CI failure and compare which layers lockfiles vs. containers
                vs. Nix actually control.
              </p>
            </>
          ),
        },
        {
          id: 'anatomy-of-dev-drift',
          title: 'First Principles: The 4 Axes of Host Environment Drift',
          subtitle: 'Why a README with 12 brew install commands decays within weeks.',
          tag: 'First Principles',
          fragments: 1,
          takeaway: 'Mutable host package managers leak ambient system headers, dynamic libraries (OpenSSL/glibc), and global binaries into builds—making developer laptops diverge from CI and from each other.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    Laptop A (Alice — macOS 15 arm64)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li><code>brew install openssl@3</code> updated <code>libssl.3.dylib</code> silently yesterday.</li>
                    <li><code>python3</code> resolves to <code>/opt/homebrew/bin/python3</code> (3.13) with global <code>pip</code> packages.</li>
                    <li>macOS APFS is <strong>case-insensitive</strong> (<code>User.ts</code> == <code>user.ts</code>).</li>
                    <li>Local <code>pytest</code> passes; Alice pushes PR.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                    CI Runner (Ubuntu 24.04 x86_64) &amp; Bob (Linux)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li>Links against OpenSSL 1.1 / older <code>glibc 2.35</code> symbol versions (<code>GLIBC_2.38 not found</code>).</li>
                    <li>Python 3.11 + missing native C-extension wheel triggers slow source compile.</li>
                    <li>Linux <code>ext4</code> is <strong>case-sensitive</strong> → <code>ModuleNotFoundError: ./user</code> breaks CI!</li>
                    <li><strong>Result:</strong> 45 minutes lost debugging a purely environmental diff.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['case-insensitive APFS', 'glibc symbol version', 'OpenSSL ABI', 'ambient PATH'],
          notes: (
            <>
              <p>
                Notice why simple language-level lockfiles (<code>package-lock.json</code>, <code>uv.lock</code>,{' '}
                <code>Cargo.lock</code>) are necessary but <strong>insufficient</strong>: they pin library dependencies
                inside the language ecosystem, not the C compiler (<code>clang</code> vs <code>gcc</code>), linker (
                <code>mold</code> vs <code>lld</code>), system headers (<code>libpq-dev</code>, <code>openssl</code>),
                native CLI tools (<code>protoc</code>, <code>terraform</code>), or OS filesystem semantics!
              </p>
              <Callout kind="invariant" title="Zero-Ambient-State Principle">
                A reproducible developer environment must make the project&apos;s toolchain an{' '}
                <strong>explicit, versioned artifact inside Git</strong>—not an oral tradition of global{' '}
                <code>brew</code> / <code>apt</code> mutations. Two engineers checking out commit <code>C</code> must
                converge to bit-identical tool binaries and identical filesystem behavior.
              </Callout>
            </>
          ),
        },
        {
          id: 'worked-drift-vs-pinned-matrix',
          title: 'What Lockfiles Pin vs. What Dev Environments Must Pin',
          subtitle: 'A 4-layer comparison showing why package lockfiles alone cannot eliminate OS/ABI drift.',
          tag: 'Layer Comparison',
          takeaway: 'Language lockfiles cover only Layer 1 (app libraries); eliminating "works on my machine" also requires pinning Layer 2 (compilers/CLIs), Layer 3 (libc/OpenSSL), and Layer 4 (Linux kernel/filesystem semantics) via Devcontainers, Nix Flakes, or Cloud CDEs.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  Layer 1–2: App Deps &amp; Language Toolchains
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Layer 1 (App libraries):</strong> Pinned by <code>uv.lock</code> / <code>Cargo.lock</code> / <code>pnpm-lock.yaml</code>.</li>
                  <li><strong>Layer 2 (Compilers &amp; CLIs):</strong> <code>rustc</code>, <code>node</code>, <code>protoc</code>, <code>terraform</code>—left unpinned by language lockfiles!</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Layer 3–4: C Runtime &amp; OS Semantics
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Layer 3 (System libs / ABI):</strong> <code>glibc</code>, <code>openssl</code>, <code>libpq</code>—pinned by <strong>Nix Flakes</strong> or <strong>OCI Devcontainers</strong>.</li>
                  <li><strong>Layer 4 (Kernel &amp; FS):</strong> Case-sensitive <code>ext4</code>, <code>epoll</code>/<code>inotify</code>—matched by <strong>Devcontainers</strong> or <strong>Linux Cloud CDEs</strong>.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['OCI Devcontainer', 'Nix Flakes', 'Cloud CDE', 'toolchain pinning'],
          notes: (
            <p>
              Use this 4-layer mental checklist whenever choosing an environment strategy: language lockfiles stop at
              Layer 1; <strong>Nix Flakes</strong> lock Layers 1–3 natively on both macOS and Linux; and{' '}
              <strong>OCI Devcontainers / Cloud CDEs</strong> lock all four layers including the Linux kernel and
              case-sensitive filesystem.
            </p>
          ),
        },
      ],
    },
    {
      id: 'devcontainers-uid-virtiofs',
      number: '8.1.2',
      title: 'OCI devcontainer.json Spec, UID/GID Mapping & macOS VirtioFS Tax',
      depth: 'internals',
      summary:
        'How devcontainer.json packages OS userland + IDE server extensions into OCI containers, and the exact kernel/hypervisor pitfalls of bind-mounting workspaces.',
      terms: ['devcontainer.json', 'OCI image', 'remoteUser', 'userns', 'VirtioFS', 'named volume'],
      slides: [
        {
          id: 'devcontainer-spec-walkthrough',
          title: 'Inside devcontainer.json: OCI Images, Features & Remote Server Split',
          subtitle: 'Separating the lightweight local IDE UI from the containerized language toolchain & LSP.',
          tag: 'Specification',
          visual: (
            <CodeWalkthrough
              title="Production devcontainer.json with Named Volume & UID Alignment"
              filename=".devcontainer/devcontainer.json"
              language="bash"
              code={`{
  "name": "payments-service",
  "build": { "dockerfile": "Dockerfile", "context": ".." },
  "features": {
    "ghcr.io/devcontainers/features/rust:1": { "version": "1.84.0" },
    "ghcr.io/devcontainers/features/node:1": { "version": "22" }
  },
  "remoteUser": "vscode",
  "updateRemoteUserUID": true,
  "mounts": [
    "source=payments-cargo-target,target=/workspace/target,type=volume",
    "source=payments-node-modules,target=/workspace/web/node_modules,type=volume"
  ],
  "postCreateCommand": "sudo chown -R vscode:vscode /workspace/target && cargo fetch",
  "customizations": {
    "vscode": { "extensions": ["rust-lang.rust-analyzer"] }
  }
}`}
              steps={[
                {
                  title: 'Pinned OCI Base + Composable Features',
                  lines: [2, 7],
                  explanation:
                    'Reproducible Dockerfile (or pinned @sha256 digest) + OCI-distributed Dev Container Features layer exact Rust/Node/protoc binaries into an immutable Linux image.',
                },
                {
                  title: 'Host UID/GID Synchronization',
                  lines: [8, 9],
                  explanation:
                    '`remoteUser: "vscode"` avoids running builds as root (UID 0). `updateRemoteUserUID: true` rewrites the container user’s UID/GID at start to match the Linux host user (e.g., 1000) so host Git and IDE retain write permissions.',
                },
                {
                  title: 'Named Volumes Bypass macOS VirtioFS Tax',
                  lines: [10, 14],
                  explanation:
                    'Putting high-churn `target/` and `node_modules/` in Docker named volumes keeps millions of compiler temp-file syscalls inside the Linux VM’s native ext4/overlayfs instead of crossing the macOS VirtioFS boundary.',
                },
              ]}
            />
          ),
          terms: ['devcontainer.json', 'Dev Container Features', 'updateRemoteUserUID', 'named volume'],
          notes: (
            <p>
              When VS Code or JetBrains attaches to a devcontainer, it injects a headless{' '}
              <strong>remote extension host + LSP server</strong> inside the container while keeping only GPU text
              rendering on the laptop. Thus <code>rust-analyzer</code>, <code>pytest</code>, and <code>cargo</code> run
              directly inside the Linux ABI!
            </p>
          ),
        },
        {
          id: 'uid-gid-and-virtiofs-internals',
          title: 'Kernel Mechanics: VirtioFS Syscall Amplification & Bind-Mount UID Traps',
          subtitle: 'Why naive docker run -v $PWD:/workspace hurts both Linux permissions and macOS inner-loop latency.',
          tag: 'Kernel & Hypervisor Internals',
          takeaway: 'Every stat()/open() on a macOS bind mount crosses the FUSE/VirtioFS hypervisor bridge (~5–12× slower); offload high-inode build directories into VM-native volumes or Mutagen sync, and align UIDs on Linux.',
          visual: <VirtioFsAndUidTrapSvg />,
          terms: ['VirtioFS', 'stat() amplification', 'UID/GID mismatch', 'userns', 'Mutagen'],
          notes: (
            <>
              <p>
                Walk left-to-right across the two panels of the diagram. On the left (red), macOS Docker Desktop, OrbStack,
                and Lima run a Linux VM using Apple&apos;s Virtualization.framework and expose host folders via{' '}
                <strong>VirtioFS</strong>. Sequential streaming reads are fast, yet developer tools (
                <code>git status</code>, <code>webpack</code>, <code>cargo check</code>, <code>pytest</code>) issue{' '}
                <strong>140,000+ tiny metadata syscalls</strong> (<code>lstat</code>, <code>openat</code>), each crossing
                the guest-VM → VirtioFS → macOS VFS boundary and slowing builds 5–12× unless <code>node_modules/</code>{' '}
                and <code>target/</code> sit on a VM-native Docker named volume.
              </p>
              <p>
                On the right (amber), Linux hosts skip VirtioFS entirely, yet container UID <code>0 (root)</code> writes{' '}
                <code>root:root</code> files into your host repo unless mapped via <code>remoteUser</code> +{' '}
                <code>updateRemoteUserUID: true</code> or rootless <code>--userns=keep-id</code>.
              </p>
              <Callout kind="pitfall" title="The Root-Owned target/ Hangover on Linux">
                On Linux hosts, Docker shares the host kernel directly (0 VirtioFS tax), but container UID 0 maps
                literally to host UID 0 unless user-namespace remapping is active. Running a containerized build as root
                leaves <code>root:root</code> files inside your bind-mounted repo—causing <code>git clean -fdx</code> or
                your host editor to fail with <code>EACCES: Permission denied</code>! Always set{' '}
                <code>remoteUser</code> + <code>updateRemoteUserUID: true</code> or use rootless Podman/Docker.
              </Callout>
            </>
          ),
        },
        {
          id: 'virtiofs-benchmark-chart',
          title: 'Inner-Loop Latency: Bind-Mount vs. Named Volume vs. Native Linux',
          subtitle: 'Measured wall-clock impact of filesystem boundary placement on a 120k-file monorepo.',
          tag: 'Performance Data',
          visual: (
            <MetricChart
              title="Incremental Build + Test Latency (120k-file TypeScript/Rust Workspace)"
              defaultScale="linear"
              items={[
                {
                  label: 'macOS Docker Bind-Mount (VirtioFS)',
                  sublabel: 'All node_modules & target/ on host APFS',
                  value: 7.8,
                  displayValue: '7.8 s',
                  tone: 'danger',
                },
                {
                  label: 'macOS Docker + Named Volumes',
                  sublabel: 'Only src/ on VirtioFS; target/ in VM ext4',
                  value: 2.1,
                  displayValue: '2.1 s',
                  tone: 'accent',
                },
                {
                  label: 'macOS OrbStack / Mutagen Sync',
                  sublabel: 'Async two-way sync into VM-local ext4',
                  value: 1.5,
                  displayValue: '1.5 s',
                  tone: 'teal',
                },
                {
                  label: 'Native Linux / Nix / Cloud CDE',
                  sublabel: 'Zero hypervisor filesystem boundary',
                  value: 1.1,
                  displayValue: '1.1 s',
                  tone: 'ok',
                },
              ]}
              footnote="Placing build outputs and package caches on VM-native storage recovers 3.5–5× inner-loop speed while keeping source code editable from the host."
            />
          ),
          terms: ['named volume', 'OrbStack', 'Mutagen', 'inner-loop latency'],
          notes: (
            <p>
              Note one subtlety with named volumes: if a team runs <code>docker compose down -v</code> or deletes the
              volume, cached <code>target/</code> artifacts vanish, and host-side tools (like a host-installed IDE trying
              to inspect <code>node_modules/</code> types) won&apos;t see files inside the VM-only volume unless the IDE
              attaches <em>inside</em> the container!
            </p>
          ),
        },
      ],
    },
  ],
};
