import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment } from '@/primitives';

function FirecrackerVsDinDSvg() {
  return (
    <svg
      viewBox="0 0 820 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Firecracker KVM microVMs with isolated guest kernels vs Docker-in-Docker containers sharing a host kernel"
    >
      {/* Left: DinD */}
      <rect x="14" y="14" width="384" height="214" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="206" y="36" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        1. Docker-in-Docker (DinD) Pod Pool
      </text>

      <rect x="30" y="52" width="166" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="113" y="72" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        Job A (Untrusted PR)
      </text>
      <text x="113" y="88" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        --privileged / docker.sock
      </text>
      <text x="113" y="103" textAnchor="middle" fontSize="7.3" fill="var(--danger)">
        Escape risk to Host!
      </text>

      <rect x="214" y="52" width="168" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="298" y="72" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        Job B (Release Build)
      </text>
      <text x="298" y="88" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        overlayfs-in-overlayfs
      </text>
      <text x="298" y="103" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
        Slow VFS / cgroup fights
      </text>

      <rect x="30" y="128" width="352" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="206" y="150" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        ONE Shared Host Linux Kernel (All syscalls hit Ring 0!)
      </text>

      <text x="206" y="186" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Kernel CVE or `--privileged` container build compromises sibling jobs.
      </text>
      <text x="206" y="204" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Persistent runner state leaks `/tmp`, SSH keys, or stale Docker cache.
      </text>

      {/* Right: Firecracker */}
      <rect x="418" y="14" width="388" height="214" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="612" y="36" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        2. Ephemeral Firecracker microVMs (KVM)
      </text>

      <rect x="434" y="52" width="170" height="74" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="519" y="70" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        microVM A (PR #912)
      </text>
      <text x="519" y="86" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Own Guest Linux Kernel
      </text>
      <text x="519" y="100" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Safe Docker build inside!
      </text>
      <text x="519" y="114" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        ~125 ms boot / ~5 MB VMM
      </text>

      <rect x="620" y="52" width="170" height="74" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="705" y="70" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        microVM B (Main Build)
      </text>
      <text x="705" y="86" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Own Guest Linux Kernel
      </text>
      <text x="705" y="100" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        OIDC short-lived token
      </text>
      <text x="705" y="114" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        Destroyed immediately EOF
      </text>

      <rect x="434" y="138" width="356" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="612" y="158" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Hardware Virtualization Boundary (KVM VT-x / ARMv8-VHE)
      </text>

      <text x="612" y="190" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Snapshotted memory/rootfs pool → &lt;30 ms resume + zero cross-job state.
      </text>
      <text x="612" y="206" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        • Emits immutable artifact digest + OIDC provenance cleanly to sec checks.
      </text>
    </svg>
  );
}

export const ephemeralCiAndCacheEconomicsTopic: Topic = {
  id: 'ephemeral-ci-and-cache-economics',
  number: '9.1',
  title: 'Ephemeral CI Runners, Warm Pools & Build-Cache Economics',
  summary:
    'Replace stateful shared CI runners with ephemeral Firecracker microVMs, size warm pools via queueing math, compute distributed build-cache network egress vs. compute breakeven, and hand off immutable OIDC provenance cleanly.',
  status: 'ready',
  sections: [
    {
      id: 'ephemeral-runners-firecracker-vs-dind',
      number: '9.1.1',
      title: 'Firecracker microVMs vs. DinD Containers & Warm-Pool Queueing Math',
      depth: 'mechanism',
      summary:
        'Why persistent CI runners rot and leak credentials, how Firecracker KVM isolation solves untrusted PR Docker builds, and how Little’s Law governs warm-pool sizing.',
      prerequisites: ['Chapters 1–8 (Build Systems, OCI Containers, CoW Snapshots)'],
      terms: ['CI runner', 'Firecracker microVM', 'KVM', 'DinD', 'Sysbox', 'Little’s Law', 'warm pool'],
      slides: [
        {
          id: 'what-ephemeral-ci-and-dind-mean',
          title: 'First Principles: CI Runner Isolation, DinD Risks & microVMs',
          subtitle: 'Define shared-kernel Docker-in-Docker (DinD), KVM hardware virtualization, and Firecracker microVMs.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Sharing a host Linux kernel across untrusted PR builds (via --privileged DinD or docker.sock) risks host escapes and cross-job secret leaks; Firecracker boots lightweight KVM microVMs with separate guest kernels in ~125 ms.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Persistent Runners &amp; DinD Shared Kernel
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>CI Runner:</strong> A worker executing build/test jobs on every commit or pull request.
                    </li>
                    <li>
                      <strong>Docker-in-Docker (<code>DinD</code>) / <code>docker.sock</code>:</strong> Letting a CI
                      container build Docker images by granting <code>--privileged</code> rights or mounting the host
                      Docker socket—exposing the host&apos;s single Linux kernel (<strong>Ring 0</strong>) to untrusted PR code!
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    KVM &amp; Ephemeral Firecracker microVMs
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>KVM (Kernel-based Virtual Machine):</strong> CPU hardware virtualization (Intel VT-x /
                      ARMv8-VHE) giving every job its <em>own isolated guest Linux kernel</em>.
                    </li>
                    <li>
                      <strong>Firecracker microVM:</strong> A minimal Rust Virtual Machine Monitor (~5 MB memory overhead)
                      booting a fresh guest VM in ~125 ms (or resuming from a warm memory snapshot in &lt;30 ms) and
                      destroying it immediately after the job.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['CI runner', 'Docker-in-Docker', 'Ring 0', 'KVM', 'Firecracker microVM'],
          notes: (
            <>
              <p>
                Every CI platform faces a tough tension: developers expect fast startup and full support for running{' '}
                <code>docker build</code> inside CI, yet running untrusted pull-request code from external forks on
                shared infrastructure is a prime security boundary.
              </p>
              <p>
                Read the red left card for why container-only isolation breaks down when builds need Docker privileges,
                and the green right card for how <strong>Firecracker</strong> combines VM-grade hardware isolation with
                container-like boot speeds. Next, compare both architectures in detail.
              </p>
            </>
          ),
        },
        {
          id: 'persistent-vs-ephemeral-firecracker',
          title: 'First Principles: Why Ephemeral microVMs Beat Persistent & DinD Runners',
          subtitle: 'Every CI job that builds untrusted pull-request code or runs docker build needs hardware isolation.',
          tag: 'Runner Architecture',
          takeaway: 'Persistent runners accumulate hidden disk/env drift and credential leaks; Firecracker microVMs deliver KVM hardware isolation with ~125 ms cold boot, safe nested Docker, and zero shared host kernel.',
          visual: <FirecrackerVsDinDSvg />,
          terms: ['Firecracker', 'KVM', 'Docker-in-Docker', 'ephemeral runner'],
          notes: (
            <>
              <p>
                Walk left-to-right across the diagram: on the red left side, Job A (an untrusted PR) and Job B (a main
                release build) sit above <strong>one shared host Linux kernel</strong>; mounting <code>docker.sock</code>{' '}
                or running <code>--privileged</code> lets a kernel bug or container escape jump across jobs. On the green
                right side, each Firecracker microVM runs its <strong>own guest Linux kernel</strong> above a hardware KVM
                boundary and is destroyed immediately on job exit.
              </p>
              <p>
                Running CI jobs on long-lived static VMs is equally brittle: job #1 leaves a global Python package or
                filled <code>/tmp</code> directory; job #2 accidentally passes because of leftover artifacts; job #3
                steals an AWS key left in <code>~/.aws</code>. (Where bare-metal KVM isn&apos;t available, Sysbox or
                rootless BuildKit/Kaniko mitigate privileged DinD, though still sharing the host kernel.)
              </p>
            </>
          ),
        },
        {
          id: 'warm-pool-sizing-math',
          title: 'Warm-Pool Sizing & Burst Arrival Queueing Math',
          subtitle: 'Sizing pre-warmed microVM snapshots for 10:00 AM / 4:00 PM push spikes without burning cloud budget.',
          tag: 'Formal Queueing Model',
          takeaway: 'Using Little’s Law L = λW plus burst headroom k·√L lets platform teams hit p99 runner-acquisition wait < 2 s while keeping standby RAM overhead bounded.',
          visual: (
            <Derivation
              title="CI Runner Warm-Pool Sizing (Little’s Law + Burst Headroom)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Steady-State Active Concurrency (Little’s Law)',
                  tex: 'L = \\lambda \\cdot W',
                  note: 'Here L is mean concurrent runners needed, λ is job arrival rate, and W is mean job duration. Example: λ = 24 jobs/min (0.4/s) × W = 45 s → L = 18 active runners.',
                },
                {
                  label: '2. Poisson Burst Headroom (Square-Root Staffing)',
                  tex: 'P_{\\text{warm}} \\approx \\lceil \\lambda W_{\\text{boot}} + z_{\\alpha}\\sqrt{\\lambda W_{\\text{boot}}} \\rceil',
                  note: 'P_warm is standby snapshots needed during cold scale-out time W_boot (e.g., 12 s) at confidence z_α (2.33 for 99%). With λ=0.4/s and W_boot=12 s: 4.8 + 2.33√4.8 ≈ 10 warm snapshots.',
                },
                {
                  label: '3. Expected Cold-Start Tax Under Pool Exhaustion',
                  tex: '\\mathbb{E}[T_{\\text{start}}] = p_{\\text{hit}} \\cdot T_{\\text{snap}} + (1 - p_{\\text{hit}}) \\cdot T_{\\text{cold}}',
                  note: 'Where p_hit is warm-pool hit probability, T_snap is snapshot resume (30 ms), and T_cold is cold boot (15 s). At 95% hit: 0.95(0.03) + 0.05(15) = 0.78 s; at 50% hit it jumps to 7.5 s!',
                },
              ]}
            />
          ),
          terms: ['Little’s Law', 'square-root staffing', 'p99 queue wait', 'snapshot pool'],
          notes: (
            <p>
              Notice how selective testing (<strong>Test Impact Analysis</strong>, running only tests reachable from
              edited files) directly shrinks mean job duration <code>W</code>: halving <code>W</code> cuts required
              steady-state concurrency <code>L = λW</code> in half—saving far more CI compute than shaving milliseconds
              off VM boot time alone!
            </p>
          ),
        },
      ],
    },
    {
      id: 'cache-economics-and-provenance',
      number: '9.1.2',
      title: 'Distributed Build-Cache Hit Economics & Immutable Artifact Handoff',
      depth: 'internals',
      summary:
        'Derive the exact latency and dollar breakeven between fetching cached remote artifacts vs. recompiling, and trace clean OIDC/digest handoff to security verification.',
      terms: ['CAS breakeven', 'egress cost', 'negative cache ROI', 'OIDC federation', 'immutable digest'],
      slides: [
        {
          id: 'cache-breakeven-math',
          title: 'Network Egress vs. Compute Breakeven: When Caching Loses Money & Time',
          subtitle: 'Caching everything blindly in remote S3/CAS can make CI both slower and more expensive.',
          tag: 'Cost & Latency Economics',
          takeaway: 'A remote build-cache hit only wins when compile time exceeds hash + RTT + artifact transfer time (ΔT > 0) AND saved vCPU-seconds exceed cross-AZ/internet egress charges.',
          visual: (
            <Derivation
              title="Distributed Cache Latency & Dollar Breakeven Inequalities"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Wall-Clock Latency Breakeven',
                  tex: '\\Delta T = T_{\\text{compile}} - \\left(T_{\\text{hash}} + \\text{RTT} + \\frac{S_{\\text{artifact}}}{B_{\\text{net}}}\\right) > 0',
                  note: 'T_compile = local rebuild time, T_hash = key hash time, RTT = cache lookup round-trip, S_artifact = compressed blob size, B_net = download bandwidth. Example: 1.8 GB at 400 Mbps takes 36 s > 22 s compile (net loss!).',
                },
                {
                  label: '2. Cloud Dollar Breakeven (Compute vs. Egress)',
                  tex: 'T_{\\text{compile}} \\cdot p_{\\text{vCPU/s}} > S_{\\text{GB}} \\cdot p_{\\text{egress/GB}} + C_{\\text{storage}}',
                  note: 'p_vCPU/s = runner price/sec, S_GB = blob size in GB, p_egress/GB = cross-AZ/region transfer fee, C_storage = amortized cache storage. At $0.0001/s × 15 s ($0.0015) vs 2 GB × $0.02/GB ($0.04), caching costs 26× more!',
                },
                {
                  label: '3. Fix: Co-Located In-AZ Cache + Zstd + Build-Without-the-Bytes',
                  tex: 'p_{\\text{egress, same-AZ}} = \\$0.00/\\text{GB}, \\qquad S_{\\text{zstd}} \\approx 0.35 \\cdot S_{\\text{raw}}',
                  note: 'Pin CI runners and CAS cache shards in the SAME availability zone, compress with zstd, and skip downloading unused intermediate blobs (Ch 5).',
                },
              ]}
            />
          ),
          terms: ['egress breakeven', 'same-AZ placement', 'zstd', 'Build-Without-the-Bytes'],
          notes: (
            <>
              <Callout kind="pitfall" title="The Cache-Upload Thundering Herd">
                Never let every ephemeral PR runner push unverified writes into the shared main remote build cache!
                Untrusted PRs can poison cache keys or saturate CAS upload bandwidth. Only protected{' '}
                <code>main</code> / merge-queue runners should hold write tokens to the authoritative CAS, while feature
                PRs mount the cache <strong>read-only</strong> (fetching from <code>main</code> hits without poisoning).
              </Callout>
            </>
          ),
        },
        {
          id: 'immutable-oidc-handoff',
          title: 'Immutable Artifact & OIDC Provenance Handoff',
          subtitle: 'Eliminating static CI deploy keys and cleanly handing off content digests to supply-chain verification.',
          tag: 'Clean Boundary Handoff',
          fragments: 1,
          takeaway: 'Ephemeral CI runners authenticate via short-lived OIDC JWTs (zero static secrets) and emit immutable sha256 artifact digests + build metadata to downstream attestation/verification stages.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    CI Orchestration Plane (Build &amp; OIDC Minting)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li>Runner requests an ephemeral <strong>OIDC JWT</strong> (OpenID Connect signed short-lived token) scoped to <code>repo + ref + workflow_sha</code> (expires in ~5–15 min—zero static deploy keys!).</li>
                    <li>Builds hermetically inside pinned container/Nix digest; computes immutable <code>sha256:&lt;digest&gt;</code>.</li>
                    <li>Uploads artifact + builder invocation metadata (commit SHA, inputs, runner ID) to artifact registry.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    Downstream Attestation &amp; Verification Boundary
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li><strong>SLSA / Sigstore Verification:</strong> Production deploy gates verify the short-lived OIDC certificate (Fulcio) and tamper-evident log entry (Rekor) against the exact <code>sha256</code> digest.</li>
                    <li><strong>Merge Queue Parity:</strong> Speculative merge queues test the exact combined trunk commit before landing so <code>main</code> stays green.</li>
                    <li>CI’s job is guaranteeing an <strong>isolated, immutable, secret-free handoff</strong>!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['OIDC JWT', 'content digest', 'immutable artifact', 'SLSA handoff'],
          notes: (
            <p>
              Think of this boundary as an architectural contract: an ephemeral Firecracker runner cannot even sign an
              artifact with a leaked key if no long-lived private key exists in the runner environment—OIDC federation
              mints short-lived tokens strictly bound to the verified workflow identity.
            </p>
          ),
        },
        {
          id: 'check-ci-cache-economics',
          title: 'Retrieval Check: CI Runner Isolation & Cache Breakeven',
          subtitle: 'Identify why enabling a remote S3 cache slowed down CI builds and blew up monthly cloud bills.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A team enables a remote S3 build cache across regions (us-west-2 S3 bucket, us-east-1 Kubernetes DinD runners) to cache 1.5 GB unstripped C++ test binaries (`libtest_all.a`). Compiling the target locally takes 18 seconds on a 16-vCPU runner, while downloading 1.5 GB across regions over a 300 Mbps link takes ~40 seconds."
              prompt="What is the primary architectural diagnosis and fix?"
              options={[
                {
                  id: 'a',
                  label: 'Increase S3 multipart concurrency from 4 to 64 so cross-region egress fees drop to $0',
                  detail: 'Multipart downloads eliminate egress pricing',
                },
                {
                  id: 'b',
                  label: 'Switch from S3 to Docker-in-Docker `--privileged` caching on a shared persistent VM so secrets stay warm across PRs',
                  detail: 'Stateful shared DinD runner',
                },
                {
                  id: 'c',
                  label: 'Disable compression (`zstd`) because decompressing 1.5 GB takes longer than 40 seconds of cross-region transfer',
                  detail: 'Raw uncompressed transfer is faster',
                },
                {
                  id: 'd',
                  label: 'Both latency and dollar breakeven are NEGATIVE (40 s transfer > 18 s compile, plus $0.02–$0.09/GB cross-region egress dwarfs ~$0.003 of saved CPU); co-locate an in-AZ CAS cache, enable zstd + split-DWARF/fine-grained target caching, and skip downloading leaf test binaries unless needed (Build-Without-the-Bytes)',
                  detail: 'Co-located CAS + smaller fine-grained artifacts restore positive ROI',
                },
              ]}
              correctId="d"
              explanation="Cross-region cache downloads violate both the latency breakeven (40 s fetch > 18 s compile) and dollar breakeven (cross-region egress charges dwarf 18 s of compute). Moving the CAS cache into the same AZ ($0 egress), splitting monolithic 1.5 GB test archives into fine-grained zstd-compressed compilation units (plus split-DWARF from Ch 6), and avoiding eager leaf downloads fixes both time and cost."
            />
          ),
          terms: ['breakeven inequality', 'same-AZ CAS', 'split-DWARF', 'egress cost'],
          notes: (
            <p>
              Notice how chapters connect: Chapter 6&apos;s <code>split-DWARF (.dwo)</code> shrinks linked binaries by
              60–80%, directly improving Chapter 9&apos;s distributed CI cache breakeven!
            </p>
          ),
        },
      ],
    },
  ],
};
