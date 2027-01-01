import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';

function NixFlakeDirenvSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Nix Flake input pinning in flake.lock producing content-addressed /nix/store closures loaded in under 50ms by nix-direnv"
    >
      <defs>
        <marker id="nixArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="18" width="218" height="194" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="123" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        1. Git Repo Inputs
      </text>
      <rect x="28" y="54" width="190" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="123" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        flake.nix
      </text>
      <text x="123" y="88" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Declares devShells.default deps
      </text>
      <rect x="28" y="108" width="190" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="123" y="126" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        flake.lock (SHA-256)
      </text>
      <text x="123" y="142" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Pins exact nixpkgs rev + narHash
      </text>
      <rect x="28" y="162" width="190" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="123" y="184" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        .envrc → use flake
      </text>

      <line x1="232" y1="115" x2="266" y2="115" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#nixArr)" />

      <rect x="270" y="18" width="268" height="194" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="404" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        2. Read-Only /nix/store Closures
      </text>
      <rect x="286" y="56" width="236" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="404" y="78" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        /nix/store/8k2q...-clang-18.1.8
      </text>
      <rect x="286" y="100" width="236" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="404" y="122" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        /nix/store/4v9p...-openssl-3.3.2
      </text>
      <rect x="286" y="144" width="236" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="404" y="166" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        /nix/store/9m1x...-python3-3.12.7
      </text>
      <text x="404" y="198" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Zero global /usr/bin clashes; multiple versions coexist
      </text>

      <line x1="538" y1="115" x2="572" y2="115" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#nixArr)" />

      <rect x="576" y="18" width="230" height="194" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="691" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        3. nix-direnv Shell Hook
      </text>
      <rect x="592" y="56" width="198" height="70" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="691" y="76" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        cd repo-a/ (&lt; 40 ms!)
      </text>
      <text x="691" y="94" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Loads cached env profile +
      </text>
      <text x="691" y="110" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        registers GC root against nix-collect-garbage
      </text>
      <rect x="592" y="138" width="198" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="691" y="158" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
        cd ../other-repo/
      </text>
      <text x="691" y="175" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Unloads repo-a vars cleanly;
      </text>
      <text x="691" y="189" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        loads repo-b&apos;s exact toolchain
      </text>
    </svg>
  );
}

export const nixFlakesAndCowSnapshotsTopic: Topic = {
  id: 'nix-flakes-and-cow-snapshots',
  number: '8.2',
  title: 'Nix Flakes, direnv Toolchains & Copy-on-Write Workspace Snapshots',
  summary:
    'Combine Nix Flakes (flake.lock) and nix-direnv for native-speed hermetic shells without container filesystem overhead, and inspect ZFS, Btrfs, and overlayfs Copy-on-Write workspace snapshots.',
  status: 'ready',
  sections: [
    {
      id: 'nix-flakes-and-direnv',
      number: '8.2.1',
      title: 'Nix Flakes (flake.lock) + direnv Declarative Shell Toolchains',
      depth: 'mechanism',
      summary:
        'How Nix Flakes pin every toolchain input via cryptographic narHashes and how nix-direnv activates isolated environments on `cd` in <50 ms.',
      terms: ['Nix Flakes', 'flake.lock', 'devShells', 'direnv', 'nix-direnv', 'GC root'],
      slides: [
        {
          id: 'nix-flakes-vocab-primer',
          title: 'First Principles: Nix Flakes, flake.lock & direnv',
          subtitle: 'Define flake.nix, flake.lock, devShells, nix-direnv, and binary substituters before inspecting the architecture.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Nix Flakes run exact, hash-pinned compilers and libraries directly on your host OS kernel (no Docker VM or VirtioFS tax), while nix-direnv activates each repository’s isolated toolchain automatically on cd.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Flake Inputs &amp; Binary Substituters
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>flake.nix</code> &amp; <code>flake.lock</code>:</strong> <code>flake.nix</code>{' '}
                      declares your repo&apos;s tools (<code>devShells</code>); <code>flake.lock</code> pins exact Git
                      commits and SHA-256 <code>narHash</code> digests of every input.
                    </li>
                    <li>
                      <strong>Substituter (Binary Cache):</strong> An S3/Cachix server storing prebuilt{' '}
                      <code>/nix/store/</code> closures so teammates download binaries instead of compiling GCC/Rust
                      from source.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    direnv, nix-direnv &amp; GC Roots
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>direnv</code> / <code>nix-direnv</code>:</strong> A shell hook that reads{' '}
                      <code>.envrc</code> when you <code>cd</code> into a folder, injects the repo&apos;s exact{' '}
                      <code>$PATH</code> in &lt;40 ms (cached!), and unloads it when you leave.
                    </li>
                    <li>
                      <strong>GC Root:</strong> A symlink inside <code>.direnv/</code> telling Nix&apos;s garbage
                      collector not to delete your project&apos;s active tools.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['flake.nix', 'flake.lock', 'narHash', 'substituter', 'nix-direnv', 'GC root'],
          notes: (
            <>
              <p>
                In Section 8.1 you saw that Docker Devcontainers on macOS pay a VirtioFS syscall tax across the Linux
                VM boundary. <strong>Nix Flakes + direnv</strong> offer a native alternative: compilers and libraries run
                directly on your host kernel with zero VM filesystem bridge, while remaining strictly pinned per repo!
              </p>
              <p>
                Read both cards to anchor the core files (<code>flake.nix</code>, <code>flake.lock</code>,{' '}
                <code>.envrc</code>) and caching layers (<strong>substituters</strong> + <strong>GC roots</strong>)
                before walking through the end-to-end architecture diagram next.
              </p>
            </>
          ),
        },
        {
          id: 'nix-flakes-direnv-architecture',
          title: 'Hermetic Native Toolchains Without Hypervisor Overhead',
          subtitle: 'Getting bit-pinned toolchains directly on the host kernel—with zero VirtioFS syscall tax.',
          tag: 'Mechanism',
          takeaway: 'Nix Flakes pin inputs in flake.lock to construct isolated /nix/store closures per repository, while nix-direnv caches the computed environment diff and GC roots so `cd` activates the exact toolchain in <50 ms.',
          visual: <NixFlakeDirenvSvg />,
          terms: ['flake.lock', 'devShells', 'nix-direnv', '/nix/store'],
          notes: (
            <>
              <p>
                Walk left-to-right across the three boxes of the diagram: (1) inside your Git repo,{' '}
                <code>flake.nix</code> declares dependencies and <code>flake.lock</code> pins exact SHA-256{' '}
                <code>narHash</code> digests; (2) Nix materializes immutable, side-by-side toolchains in{' '}
                <code>/nix/store/</code> with zero global <code>/usr/bin</code> clashes; and (3) on <code>cd</code>,{' '}
                <code>nix-direnv</code> injects the cached environment in under 40 ms directly on the host kernel (no
                Docker VM or VirtioFS tax!) and unloads it cleanly when you leave the directory.
              </p>
              <Callout kind="production" title="Why nix-direnv Matters Over Vanilla direnv">
                Evaluating a large <code>flake.nix</code> from scratch takes 1.5–4 seconds on every <code>.envrc</code>{' '}
                reload. <strong>nix-direnv</strong> caches the evaluated environment profile keyed by the hash of{' '}
                <code>flake.nix</code> + <code>flake.lock</code> AND registers persistent{' '}
                <strong>Garbage Collector (GC) roots</strong> in <code>.direnv/</code>—dropping subsequent{' '}
                <code>cd</code> activations under <strong>40 ms</strong> and preventing <code>nix-collect-garbage</code>{' '}
                from deleting your active project&apos;s compiler!
              </Callout>
            </>
          ),
        },
        {
          id: 'flake-nix-walkthrough',
          title: 'Anatomy of a Reproducible flake.nix + Binary Substituter Cache',
          subtitle: 'Sharing prebuilt /nix/store closures across laptops and CI via Cachix or S3 substituters.',
          tag: 'Configuration Pattern',
          visual: (
            <CodeWalkthrough
              title="Minimal Multi-Platform devShell in flake.nix"
              filename="flake.nix"
              language="bash"
              code={`{
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-24.11";
  outputs = { self, nixpkgs }:
    let
      forAllSystems = f: nixpkgs.lib.genAttrs
        [ "x86_64-linux" "aarch64-linux" "aarch64-darwin" ]
        (sys: f nixpkgs.legacyPackages.\${sys});
    in {
      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          packages = with pkgs; [ rustc cargo mold openssl pkg-config ast-grep ];
          RUSTFLAGS = "-C link-arg=-fuse-ld=mold";
        };
      });
    };
}`}
              steps={[
                {
                  title: 'Pure Flake Input (Locked in flake.lock)',
                  lines: [2, 2],
                  explanation:
                    'Running `nix flake lock` writes the exact git revision and SHA-256 narHash of nixos-24.11 into `flake.lock`—forbidding impure host environment variables or unpinned channels.',
                },
                {
                  title: 'Multi-Architecture devShell Matrix',
                  lines: [4, 8],
                  explanation:
                    'Generates matching shells for Linux CI (`x86_64-linux`), Graviton/cloud CDEs (`aarch64-linux`), and Apple Silicon laptops (`aarch64-darwin`) from one source of truth.',
                },
                {
                  title: 'Scoped Tool & Linker Injection',
                  lines: [9, 14],
                  explanation:
                    'Injects exact `rustc`, `mold` linker, `openssl`, and `ast-grep` only inside this directory’s shell—fetching prebuilt derivations from the org’s binary cache instead of compiling locally.',
                },
              ]}
            />
          ),
          terms: ['mkShell', 'forAllSystems', 'substituter', 'binary cache'],
          notes: (
            <p>
              <strong>Trade-off vs. OCI Devcontainers:</strong> Nix provides unmatched native I/O speed on both macOS
              and Linux, but Nix Flakes do <em>not</em> virtualize the Linux kernel or glibc for macOS users—meaning a
              macOS developer testing a Linux-only eBPF or <code>epoll</code> binary still needs a Linux container or
              remote Linux CDE!
            </p>
          ),
        },
      ],
    },
    {
      id: 'cow-ephemeral-workspace-snapshots',
      number: '8.2.2',
      title: 'Copy-on-Write (ZFS / overlayfs / Btrfs) Ephemeral Workspace Snapshots',
      depth: 'internals',
      summary:
        'How Copy-on-Write filesystems clone 80 GB pre-indexed monorepo workspaces in milliseconds, share OS page cache across sandboxes, and avoid overlayfs copy-up cliffs.',
      terms: ['Copy-on-Write', 'ZFS clone', 'Btrfs subvolume', 'overlayfs', 'copy-up', 'page cache sharing'],
      slides: [
        {
          id: 'cow-snapshot-comparison',
          title: 'ZFS / Btrfs Block-Level CoW vs. overlayfs File-Level Copy-Up',
          subtitle: 'Why cloning a 50 GB workspace for a new branch or AI agent sandbox takes 20 ms—until first write.',
          tag: 'Filesystem Internals',
          fragments: 1,
          takeaway: 'ZFS and Btrfs clone snapshots at block/extent granularity (only dirty 4–128 KiB blocks copy on write), whereas overlayfs performs file-level copy-up—copying an entire multi-hundred-MB file on its first byte mutation.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Block / Extent CoW (ZFS / Btrfs)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li><code>zfs clone pool/prebuild@rev42 pool/ws-alice</code> finishes in <strong>&lt; 20 ms</strong> (O(1) B-tree root pointer).</li>
                    <li>50 concurrent workspaces share <strong>1 copy</strong> of disk blocks AND kernel ARC/page cache for read-only <code>.git</code> packs &amp; Cargo crates.</li>
                    <li>Appending 4 KB to a 400 MB SQLite LSP index copies only <strong>1 block/extent</strong> (4–128 KB)!</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                    File-Level Union CoW (Linux overlayfs)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li>Stacks immutable <code>lowerdir</code> (base image + prebuilt workspace) beneath writable <code>upperdir</code>.</li>
                    <li><strong>Page cache sharing:</strong> untouched <code>lowerdir</code> binaries/headers share host Linux page cache across containers.</li>
                    <li><strong>Copy-Up Cliff:</strong> opening a 600 MB lower-layer <code>.git/objects/pack/*.pack</code> or SQLite DB for <code>O_RDWR</code> synchronously copies all 600 MB into <code>upperdir</code> before <code>open()</code> returns!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['zfs clone', 'Btrfs snapshot', 'overlayfs copy-up', 'upperdir', 'lowerdir'],
          notes: (
            <p>
              Understanding <strong>copy-up</strong> is critical when building fast CDEs or ephemeral AI agent sandboxes
              on Kubernetes/Docker: never bake large mutable databases or writable Git index files into an{' '}
              <code>overlayfs</code> image layer! Mount them on a block-CoW volume (ZFS/Btrfs/thin-LVM) or keep the{' '}
              <code>lowerdir</code> strictly for immutable toolchains and read-only base objects.
            </p>
          ),
        },
        {
          id: 'cow-lifecycle-trace',
          title: 'Ephemeral CoW Workspace Lifecycle in Production',
          subtitle: 'Tracing instant branch checkout, isolated edits, and zero-residue teardown.',
          tag: 'State Machine',
          visual: (
            <StateTrace
              title="ZFS / Btrfs Prebuilt Snapshot → Ephemeral Developer Sandbox"
              columns={['Layer / Object', 'State', 'Storage Cost & Effect']}
              steps={[
                {
                  label: '1. Golden Prebuild',
                  summary: 'Continuous builder checks out main, runs `cargo build` + `rust-analyzer` index, and freezes `@prebuild-main-901`.',
                  status: 'normal',
                  state: {
                    Snapshot: 'tank/prebuild@901 (Read-Only)',
                    DiskUsed: '42 GB (shared base)',
                    Latency: 'Built asynchronously every 15 min',
                  },
                },
                {
                  label: '2. Engineer Opens PR Branch',
                  summary: 'CDE runs `zfs clone tank/prebuild@901 tank/ws-pr-442` and runs incremental `git checkout pr-442` (only 12 changed files).',
                  status: 'ok',
                  state: {
                    CloneTime: '14 ms (O(1) pointer)',
                    IncrementalBuild: '1.8 s (only 12 changed files!)',
                    ExtraDisk: '8 MB delta',
                  },
                },
                {
                  label: '3. Dirty Write / Crash',
                  summary: 'Developer runs destructive migration or hits OOM; `zfs rollback` resets workspace to clean snapshot or tears down in <50 ms.',
                  status: 'fault',
                  state: {
                    Action: 'zfs destroy tank/ws-pr-442',
                    CleanupTime: '35 ms (reclaims extents async)',
                    BlastRadius: 'Zero impact on golden @901 or peers',
                  },
                },
              ]}
            />
          ),
          terms: ['golden snapshot', 'zfs destroy', 'incremental delta', 'O(1) clone'],
          notes: (
            <p>
              Combining <strong>CoW snapshots</strong> with <strong>warm LSP/build indices</strong> collapses new-hire
              and new-branch onboarding from 45 minutes of cloning and cold-compiling down to under 5 seconds.
            </p>
          ),
        },
        {
          id: 'check-nix-vs-cow',
          title: 'Retrieval Check: Choosing Nix Flakes vs. OCI + CoW',
          subtitle: 'Diagnose why an overlayfs-backed devcontainer stalled for 6 seconds on first git commit.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A platform team distributes a pre-indexed monorepo inside a Docker OCI image so developers start fast. Every time a developer runs their first `git fetch` or `sqlite3` write against a 900 MB pre-baked file in the workspace, the terminal freezes for ~5 seconds even though only 100 KB changed."
              prompt="What caused the 5-second freeze, and how do you fix it?"
              options={[
                {
                  id: 'a',
                  label: 'Docker’s overlayfs driver triggered a synchronous file-level copy-up of the entire 900 MB file from lowerdir into upperdir on first write; fix by storing large mutable workspace state on a block-level CoW volume (ZFS/Btrfs/thin-LVM) or fetching packs into a clean volume',
                  detail: 'overlayfs copy-up copies whole files on first open-for-write',
                },
                {
                  id: 'b',
                  label: 'Nix flake.lock re-downloaded 900 MB from GitHub because direnv lacked GC roots',
                  detail: 'Nix GC root miss',
                },
                {
                  id: 'c',
                  label: 'VirtioFS deadlocked because Linux containers on Linux hosts use VirtioFS by default',
                  detail: 'Linux host VirtioFS assumption',
                },
                {
                  id: 'd',
                  label: 'ZFS copy-on-write copies the entire 900 MB file whenever any 4 KiB block is written',
                  detail: 'ZFS file-level copy-up',
                },
              ]}
              correctId="a"
              explanation="Linux overlayfs performs CoW at the granularity of whole files (copy-up): opening a 900 MB lowerdir file for writing forces the kernel to copy all 900 MB to upperdir synchronously before the write proceeds. ZFS and Btrfs operate at block/extent granularity so a 100 KB append copies only ~100 KB of extents."
            />
          ),
          terms: ['overlayfs copy-up', 'block-level CoW', 'ZFS', 'Btrfs'],
          notes: (
            <p>
              This exact <code>overlayfs</code> copy-up phenomenon also bites CI runners and database test containers if
              a multi-gigabyte seeded Postgres data directory lives in an image layer rather than a CoW volume!
            </p>
          ),
        },
      ],
    },
  ],
};
