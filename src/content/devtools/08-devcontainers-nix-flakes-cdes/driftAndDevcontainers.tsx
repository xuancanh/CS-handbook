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
          id: 'anatomy-of-dev-drift',
          title: 'First Principles: The 4 Axes of Host Environment Drift',
          subtitle: 'Why a README with 12 `brew install` commands decays within weeks.',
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
          subtitle: 'Why naive `docker run -v $PWD:/workspace` hurts both Linux permissions and macOS inner-loop latency.',
          tag: 'Kernel & Hypervisor Internals',
          takeaway: 'Every stat()/open() on a macOS bind mount crosses the FUSE/VirtioFS hypervisor bridge (~5–12× slower); offload high-inode build directories into VM-native volumes or Mutagen sync, and align UIDs on Linux.',
          visual: <VirtioFsAndUidTrapSvg />,
          terms: ['VirtioFS', 'stat() amplification', 'UID/GID mismatch', 'userns', 'Mutagen'],
          notes: (
            <>
              <p>
                On macOS, Docker Desktop, OrbStack, and Lima cannot run Linux ELF binaries natively on the XNU kernel:
                they run a lightweight Linux VM using Apple&apos;s Virtualization.framework and expose host folders via{' '}
                <strong>VirtioFS</strong>. While sequential streaming reads are fast, developer workloads (
                <code>git status</code>, <code>webpack</code>, <code>cargo check</code>, <code>pytest</code> discovery)
                issue <strong>hundreds of thousands of tiny metadata syscalls</strong> (<code>lstat</code>,{' '}
                <code>openat</code>, <code>getdents64</code>), each incurring VM-exit/host-VFS round-trips.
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
