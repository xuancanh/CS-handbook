import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, SequenceDiagram } from '@/primitives';
import { DevEnvInnerLoopParityLab } from './labs/DevEnvInnerLoopParityLab';

function PrewarmedCdeArchSvg() {
  return (
    <svg
      viewBox="0 0 820 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Pre-warmed Cloud Development Environment (CDE) continuous prebuild pipeline building OCI images, Cargo/Bazel artifacts, and LSP indices before engineer login"
    >
      <defs>
        <marker id="cdeArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cdeOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Async Prebuild Pipeline */}
      <rect x="14" y="14" width="440" height="214" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="234" y="36" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Async Prebuild Loop (Before Engineer Wakes Up)
      </text>

      <rect x="30" y="52" width="120" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="90" y="72" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        1. Commit to main
      </text>
      <text x="90" y="88" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        rev @a8f31c
      </text>
      <text x="90" y="102" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        Triggers prebuild
      </text>

      <line x1="150" y1="81" x2="174" y2="81" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#cdeArr)" />

      <rect x="178" y="52" width="130" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="243" y="72" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        2. Warm Build + Index
      </text>
      <text x="243" y="88" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        OCI + Bazel/Cargo +
      </text>
      <text x="243" y="102" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        rust-analyzer / clangd
      </text>

      <line x1="308" y1="81" x2="332" y2="81" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#cdeOk)" />

      <rect x="336" y="52" width="102" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="387" y="72" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        3. CoW Snapshot
      </text>
      <text x="387" y="88" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        ZFS / EBS snap
      </text>
      <text x="387" y="102" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        Ready in warm pool
      </text>

      <rect x="30" y="126" width="408" height="86" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="234" y="146" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Why Pre-Indexing Changes Everything:
      </text>
      <text x="234" y="164" fontSize="7.8" textAnchor="middle" fill="var(--text-secondary)">
        • A 1M-LOC workspace takes 8–20 min to cold-compile &amp; index Salsa/clangd ASTs.
      </text>
      <text x="234" y="181" fontSize="7.8" textAnchor="middle" fill="var(--text-secondary)">
        • Prebuilds amortize that cost ONCE per main merge—so 200 engineers never pay it!
      </text>
      <text x="234" y="198" fontSize="7.8" textAnchor="middle" fill="var(--ok)">
        • Same OCI image runs in CI → 100% local-vs-CI toolchain &amp; kernel parity.
      </text>

      {/* Instant Checkout */}
      <rect x="472" y="14" width="334" height="214" rx="10" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="639" y="36" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        Engineer Login (&lt; 25s Ready to Code)
      </text>

      <rect x="490" y="54" width="298" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="639" y="73" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--teal)">
        Coder / Gitpod / GitHub Codespaces
      </text>
      <text x="639" y="89" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Clones CoW snapshot + attaches thin IDE over SSH/WebSocket
      </text>

      <rect x="490" y="110" width="298" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="639" y="130" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        Cloud Compute + Security Boundary
      </text>
      <text x="639" y="147" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        32–64 vCPU Linux VM; source code never leaves VPC!
      </text>

      <rect x="490" y="170" width="298" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="639" y="188" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        Auto-Sleep &amp; Snapshot Resume
      </text>
      <text x="639" y="203" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Idle 30 min → pause VM, keep CoW disk → saves ~75% cloud spend
      </text>
    </svg>
  );
}

export const cloudCdesAndParityLabTopic: Topic = {
  id: 'cloud-cdes-and-parity-lab',
  number: '8.3',
  title: 'Pre-Warmed Cloud CDEs, Inner-Loop Latency Budgets & Parity Lab',
  summary:
    'Architect pre-warmed Cloud Development Environments (Coder, Gitpod, Codespaces) with continuous prebuilds and sleep-resume lifecycles, model p95 inner-loop latency budgets, enforce local-vs-CI parity, and explore the Chapter 8 interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'prewarmed-cloud-cdes',
      number: '8.3.1',
      title: 'Pre-Warmed Cloud Development Environments (CDEs)',
      depth: 'sota',
      summary:
        'How Coder, Gitpod, and GitHub Codespaces pre-build container layers, remote caches, and LSP indices on every main commit so developers open a warm 64-core Linux workspace in seconds.',
      terms: ['CDE', 'Coder', 'Gitpod', 'Codespaces', 'prebuild', 'VPC source isolation', 'auto-suspend'],
      slides: [
        {
          id: 'cde-prebuild-architecture',
          title: 'Prebuilding Indices & Workspaces Before Engineer Login',
          subtitle: 'Moving the 20-minute clone + compile + LSP index off the developer’s critical path.',
          tag: '2024–2026 SOTA',
          takeaway: 'Pre-warmed CDEs run continuous background builds on main to freeze OCI + compiled target/ + warmed LSP indices into CoW snapshots, delivering 32–64 vCPU Linux workspaces in seconds while keeping source IP inside the VPC.',
          visual: <PrewarmedCdeArchSvg />,
          terms: ['prebuild', 'Coder', 'Gitpod', 'Codespaces', 'CoW snapshot'],
          notes: (
            <>
              <p>
                Read the architecture diagram from left to right. On the blue left half (<strong>Async Prebuild Loop</strong>),
                every merge to <code>main</code> triggers a background builder that compiles targets, warms{' '}
                <code>rust-analyzer</code>/<code>clangd</code> indices, and freezes a Copy-on-Write disk snapshot{' '}
                <em>before</em> any engineer opens the branch. On the teal right half (<strong>Engineer Login</strong>),
                platforms such as <strong>Coder</strong>, <strong>Gitpod</strong>, and <strong>GitHub Codespaces</strong>{' '}
                clone that snapshot in seconds onto a 32–64 vCPU Linux VM inside the VPC—keeping source code off laptop
                SSDs, delivering 100% CI parity, and auto-sleeping idle compute to save ~75% of cloud spend.
              </p>
            </>
          ),
        },
        {
          id: 'cde-sleep-resume-sequence',
          title: 'Workspace Lifecycle: Prebuild, Active Inner Loop & Auto-Suspend',
          subtitle: 'Controlling cloud CDE spend without sacrificing morning resume speed.',
          tag: 'Lifecycle Mechanics',
          visual: (
            <SequenceDiagram
              title="CDE Workspace Lifecycle: Prebuild → Branch Clone → Auto-Suspend"
              actors={[
                { id: 'git', label: 'Git / Prebuild CI', sublabel: 'Async on main' },
                { id: 'cp', label: 'CDE Control Plane', sublabel: 'Coder / Gitpod' },
                { id: 'vm', label: 'Cloud Workspace', sublabel: 'Linux + NVMe' },
                { id: 'ide', label: 'Laptop Thin Client', sublabel: 'Editor + Terminal' },
              ]}
              steps={[
                {
                  from: 'git',
                  to: 'cp',
                  label: 'Prebuild Snapshot @main',
                  detail: 'Async runner clones repo, runs `cargo check` + `tsc -b` + LSP warmup, and commits CoW volume snapshot.',
                  cost: 'Amortized 1×',
                },
                {
                  from: 'ide',
                  to: 'cp',
                  label: 'Open Branch `feat/billing`',
                  detail: 'Engineer clicks "Open in CDE" from PR or terminal.',
                },
                {
                  from: 'cp',
                  to: 'vm',
                  label: 'CoW Clone + Attach Pod/VM',
                  detail: 'Mounts CoW snapshot in <1s, pulls only 14 commits delta from origin, starts sshd + LSP server.',
                  cost: '15–25 s cold',
                },
                {
                  from: 'ide',
                  to: 'vm',
                  label: 'Interactive Edit / LSP / Test',
                  detail: 'Local UI renders keystrokes at 120 FPS; diffs & LSP JSON-RPC stream over low-latency WireGuard/TLS.',
                  cost: 'RTT 20–40 ms',
                },
                {
                  from: 'cp',
                  to: 'vm',
                  label: 'Idle 30m → Suspend Compute',
                  detail: 'Terminates vCPU/RAM billing while keeping CoW workspace disk + uncommitted git stash intact; resumes in ~8s.',
                  kind: 'return',
                  cost: '-75% cost',
                },
              ]}
            />
          ),
          terms: ['auto-suspend', 'thin client', 'WireGuard', 'CoW disk persistence'],
          notes: (
            <p>
              Walk top-to-bottom down the 5-step sequence: Step 1 asynchronously builds a golden CoW snapshot on{' '}
              <code>main</code>; Steps 2–3 let an engineer clone a 64-core cloud workspace from that snapshot in 15–25 s;
              Step 4 runs the live edit/LSP loop over a thin client; and Step 5 suspends idle compute after 30 minutes
              while preserving disk state. Watch the network-latency boundary: if your nearest CDE region is 120 ms away (e.g., US-East server for an
              engineer in Tokyo), remote terminal echo and LSP completion feel sluggish unless the editor renders local
              keystrokes optimistically (like Zed/VS Code Remote) and workspaces are placed in multi-region edge POPs!
            </p>
          ),
        },
        {
          id: 'cde-vs-local-tradeoff-matrix',
          title: 'Worked Decision Matrix: Local Nix vs. Devcontainers vs. Cloud CDEs',
          subtitle: 'Compare boot time, inner-loop I/O latency, security perimeter, and Linux parity across 3 real org profiles.',
          tag: 'Decision Matrix',
          takeaway: 'Use Nix Flakes for small/medium native repos, OCI Devcontainers (with named volumes) for strict Linux ABI parity on local machines, and pre-warmed Cloud CDEs when 20-minute cold builds or VPC source isolation dominate.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Nix Flakes + direnv
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <li><strong>I/O speed:</strong> Native host FS (0 VirtioFS tax).</li>
                  <li><strong>Best for:</strong> Microservices, Rust/Go/Python repos on macOS/Linux.</li>
                  <li><strong>Gap:</strong> Doesn&apos;t virtualize Linux kernel on macOS; source stays on laptop SSD.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  OCI Devcontainers
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <li><strong>I/O speed:</strong> Fast with named volumes (<code>target/</code> in VM).</li>
                  <li><strong>Best for:</strong> Teams needing exact Linux <code>glibc</code>/kernel parity offline.</li>
                  <li><strong>Gap:</strong> Laptop CPU/RAM limits on 500k+ LOC builds.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                  Pre-Warmed Cloud CDEs
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <li><strong>I/O speed:</strong> Native Linux NVMe (pays network RTT only).</li>
                  <li><strong>Best for:</strong> Huge monorepos (prebuilds!) &amp; strict VPC security.</li>
                  <li><strong>Gap:</strong> Requires regional POPs (&lt;40 ms RTT) &amp; idle auto-suspend.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['Nix Flakes', 'Devcontainers', 'Cloud CDE', 'VPC isolation'],
          notes: (
            <p>
              Compare the three columns side-by-side: no single environment wins every workload. Platform teams often offer{' '}
              <code>Nix + direnv</code> for fast local libraries and pre-warmed <code>Cloud CDEs</code> for large
              monorepos or contractors requiring zero source code on endpoint laptops.
            </p>
          ),
        },
      ],
    },
    {
      id: 'inner-loop-budgets-and-parity',
      number: '8.3.2',
      title: 'Inner-Loop p95 Latency Budgets & Local-vs.-CI Parity',
      depth: 'sota',
      summary:
        'Quantify the perceptual flow thresholds for edit–compile–test loops, guarantee identical toolchains between developer machines and CI pipelines, and use the Chapter 8 lab.',
      terms: ['p95 inner loop', 'flow threshold', 'local-CI parity', 'OCI digest pinning', 'devcontainer CI'],
      slides: [
        {
          id: 'inner-loop-latency-math',
          title: 'Modeling Inner-Loop p95 Edit–Compile–Test Latency Budgets',
          subtitle: 'Why crossing 3–5 seconds per incremental check triggers context-switching and destroys developer throughput.',
          tag: 'Formal Budget Model',
          takeaway: 'Keep p95 keystroke-to-LSP-diagnostic <= 150 ms and p95 incremental compile+unit-test <= 2.5 s; every extra 10 s on a 40-iteration/day inner loop wastes >10% of productive focus via context switches.',
          visual: (
            <Derivation
              title="Inner-Loop Latency Decomposition & Perceptual Flow Budget"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. End-to-End Inner-Loop Time',
                  tex: 'T_{\\text{loop}} = T_{\\text{sync}} + T_{\\text{build}} + T_{\\text{test}} + 2 \\cdot \\text{RTT}_{\\text{net}}',
                  note: 'Here T_sync is file-sync/VirtioFS overhead, T_build and T_test are compile and test times, and RTT_net is round-trip network latency to a remote CDE (0 for local native shells; e.g., 30 ms RTT adds 60 ms).',
                },
                {
                  label: '2. Perceptual Flow Budgets (p95)',
                  tex: 'T_{\\text{LSP}, p95} \\le 150\\text{ ms}, \\qquad T_{\\text{edit}\\to\\text{test}, p95} \\le 2.5\\text{ s}',
                  note: 'HCI research (Miller / Card) shows >100–200 ms breaks direct-manipulation feel, while >3–5 s induces tab-switching to Slack/email.',
                },
                {
                  label: '3. Local-vs-CI Parity Invariant',
                  tex: '\\text{Env}_{\\text{dev}} \\equiv \\text{Env}_{\\text{CI}} \\iff \\text{Digest}(\\text{OCI/Flake}_{\\text{dev}}) = \\text{Digest}(\\text{OCI/Flake}_{\\text{CI}})',
                  note: 'Running the exact same devcontainer image digest or flake.lock in CI ensures bugs cannot hide behind host OS differences.',
                },
              ]}
            />
          ),
          terms: ['T_loop', 'p95 budget', 'flow state', 'OCI digest parity'],
          notes: (
            <>
              <p>
                A common organizational anti-pattern is maintaining a <code>devcontainer.json</code> for engineers while
                CI runs a completely different <code>ubuntu-latest</code> GitHub Actions workflow with separate{' '}
                <code>apt-get install</code> steps. Within two months, the two environments drift apart!
              </p>
              <Callout kind="invariant" title="Single Source of Truth: Run CI Inside the Dev Environment">
                Use <code>devcontainers/ci</code> or <code>nix develop --command ...</code> inside your CI pipeline so
                CI executes inside the <strong>exact same pinned container image or Nix closure</strong> that engineers
                use locally—plus shared remote build caches (<code>sccache</code>, Bazel CAS, Nix substituter) warm both
                local CDEs and CI!
              </Callout>
            </>
          ),
        },
        {
          id: 'ch8-interactive-lab-slide',
          title: 'Interactive Lab: Dev Environment Inner-Loop Latency & Local-CI Parity',
          subtitle: 'Compare Bare Host, VirtioFS Bind-Mount, Named Volumes, Nix+direnv, and Pre-warmed Cloud CDEs.',
          tag: 'Interactive Lab',
          visual: <DevEnvInnerLoopParityLab />,
          terms: ['VirtioFS', 'named volume', 'Nix Flakes', 'Cloud CDE', 'overlayfs copy-up'],
          notes: (
            <p>
              Experiment with workspace file count (20k to 300k files), CDE network RTT, and first-write copy-up file
              size. Notice how VirtioFS breaks the 2.5 s inner-loop budget as file count climbs, while named volumes,
              Nix+direnv, and regional Cloud CDEs preserve fast flow and high CI parity.
            </p>
          ),
        },
        {
          id: 'check-devenv-architecture',
          title: 'Retrieval Check: Designing a Reproducible Dev Platform',
          subtitle: 'Pick the right architecture when macOS developers suffer VirtioFS slowdowns and strict VPC security rules apply.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 300-person fintech engineering org has Apple Silicon laptops, a 400k-file Rust + TypeScript monorepo that takes 18 minutes to cold-compile and index in rust-analyzer, and compliance rules prohibiting proprietary source code from residing on employee laptop SSDs."
              prompt="Which environment architecture satisfies ALL constraints?"
              options={[
                {
                  id: 'a',
                  label: 'Mandate `brew install` + local Nix Flakes on every MacBook SSD with full repo clones',
                  detail: 'Local Nix on laptop SSD',
                },
                {
                  id: 'b',
                  label: 'Run Docker Desktop bind-mounts on macOS VirtioFS without named volumes',
                  detail: 'Local macOS VirtioFS bind-mount',
                },
                {
                  id: 'c',
                  label: 'Deploy regional pre-warmed Cloud CDEs (e.g., Coder/Gitpod) inside the VPC using the same pinned OCI/Nix toolchain as CI, backed by ZFS/Btrfs CoW prebuild snapshots that warm Cargo + rust-analyzer indices before login',
                  detail: 'VPC-isolated CDE + CoW prebuilds + CI toolchain parity',
                },
                {
                  id: 'd',
                  label: 'Use `updateRemoteUserUID: false` with root-owned bind mounts on macOS laptops',
                  detail: 'Root bind mounts on laptop',
                },
              ]}
              correctId="c"
              explanation="Compliance forbids storing source code on laptop SSDs, which immediately rules out local MacBook clones (Nix or Docker bind-mount). Regional pre-warmed Cloud CDEs keep all source bytes inside the VPC, eliminate the 18-minute cold-compile/LSP wait via CoW prebuild snapshots, run natively on Linux x86_64/arm64 with zero VirtioFS tax, and guarantee 100% parity with CI."
            />
          ),
          terms: ['Cloud CDE', 'VPC compliance', 'CoW prebuild', 'local-CI parity'],
          notes: (
            <p>
              Even when local laptops <em>are</em> permitted, teams often combine strategies: Nix Flakes +{' '}
              <code>direnv</code> for fast native microservice repos, and pre-warmed CDEs for massive monorepos or
              security-sensitive environments.
            </p>
          ),
        },
      ],
    },
  ],
};
