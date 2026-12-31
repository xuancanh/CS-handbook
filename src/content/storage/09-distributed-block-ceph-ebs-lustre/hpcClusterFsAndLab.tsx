import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';
import { CephCrushBlockLab } from './labs/CephCrushBlockLab';

function HpcAndGpuDirectSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Lustre MDS and OST parallel file striping versus WekaFS and VAST NVMe-oF GPUDirect Storage DMA bypassing host CPU memory"
    >
      {/* Left: Lustre */}
      <rect x="12" y="10" width="386" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="205" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. Lustre Parallel POSIX Striping (MDS + OST)
      </text>

      <rect x="28" y="45" width="120" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="88" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        MDS / MDT (DNE)
      </text>
      <text x="88" y="79" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        open() + stripe layout
      </text>

      <line x1="148" y1="67" x2="184" y2="67" stroke="var(--purple)" strokeWidth="1.5" />

      <rect x="186" y="45" width="196" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="284" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        Compute Node (LLite Client)
      </text>
      <text x="284" y="79" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 MiB stripe → N OSTs parallel!
      </text>

      <line x1="230" y1="89" x2="96" y2="120" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="284" y1="89" x2="205" y2="120" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="338" y1="89" x2="314" y2="120" stroke="var(--accent)" strokeWidth="1.5" />

      {[
        { x: 32, t: 'OST 0' },
        { x: 142, t: 'OST 1' },
        { x: 252, t: 'OST 2..N' },
      ].map((o) => (
        <g key={o.t}>
          <rect x={o.x} y="122" width="102" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x={o.x + 51} y="143" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
            {o.t} (OSS)
          </text>
        </g>
      ))}

      <rect x="28" y="168" width="354" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="205" y="183" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Metadata off hot data path after open(); LDLM extent locks guard concurrent writers
      </text>
      <text x="205" y="197" textAnchor="middle" fontSize="7.5" fill="var(--warn)">
        Caveat: millions of tiny files in 1 dir still contend on MDS/LDLM locks!
      </text>

      {/* Right: WekaFS / VAST + GPUDirect */}
      <rect x="420" y="10" width="388" height="206" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="614" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        2. Modern AI Storage (WekaFS / VAST) + GPUDirect Storage
      </text>

      <rect x="436" y="45" width="356" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="614" y="63" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        Legacy Path: NVMe-oF → NIC → Host DRAM Page Cache → CPU Copy → GPU HBM
      </text>
      <text x="614" y="79" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        PCIe Root Complex &amp; Host DRAM bandwidth choke 8× H100/B200 GPUs!
      </text>

      <rect x="436" y="102" width="118" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="495" y="123" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        GPU HBM VRAM
      </text>
      <text x="495" y="140" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">
        cuFileRead()
      </text>

      <line x1="554" y1="129" x2="624" y2="129" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="589" y="121" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="var(--ok)">PCIe P2P</text>

      <rect x="626" y="102" width="166" height="54" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="709" y="123" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--teal)">
        ConnectX NIC ↔ NVMe-oF
      </text>
      <text x="709" y="140" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Weka/VAST Erasure NVMe
      </text>

      <rect x="436" y="168" width="356" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="614" y="183" textAnchor="middle" fontSize="7.7" fontWeight="650" fill="var(--ok)">
        Zero Host-CPU Bounce Buffer · 100–400+ GiB/s per DGX/HGX Node!
      </text>
      <text x="614" y="197" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        WekaFS: DPDK user-space mesh | VAST: DASE stateless containers + SCM/QLC
      </text>
    </svg>
  );
}

export const hpcClusterFsAndLabTopic: Topic = {
  id: 'hpc-cluster-filesystems-and-crush-lab',
  number: '9.3',
  title: 'HPC & AI Cluster Filesystems (Lustre, GPFS, WekaFS/GDS) & CRUSH Lab',
  summary:
    'Scale POSIX file I/O to terabytes/sec across thousands of nodes with Lustre MDS/OST striping and IBM GPFS distributed byte-range locking, trace NVMe-oF GPUDirect Storage in WekaFS and VAST, review Ceph Crimson 2024–2026 SOTA, and run the CRUSH placement lab.',
  status: 'ready',
  sections: [
    {
      id: 'lustre-gpfs-wekafs-sota',
      number: '9.3.1',
      title: 'Parallel Filesystems (Lustre, GPFS) & 2024–2026 AI Storage (WekaFS, VAST, Crimson)',
      depth: 'sota',
      summary:
        'Contrast supercomputing parallel POSIX striping against modern NVMe-oF AI storage architectures feeding multi-hundred-GPU clusters.',
      prerequisites: ['Topic 9.1', 'Topic 9.2 (Ceph CRUSH)'],
      terms: ['Lustre', 'MDS', 'OST', 'LDLM', 'GPFS', 'WekaFS', 'VAST DASE', 'GPUDirect Storage', 'Ceph Crimson'],
      slides: [
        {
          id: 'hpc-ai-cluster-filesystems',
          title: 'Lustre, GPFS/Spectrum Scale & NVMe-oF AI Filesystems (WekaFS / VAST)',
          subtitle: 'How storage engines deliver 1+ TB/s aggregate throughput without POSIX directory locks collapsing.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway:
            'Lustre splits metadata (MDS) from striped object targets (OSTs) for HPC bulk throughput; GPFS distributes byte-range tokens symmetrically; WekaFS/VAST add NVMe-oF + GPUDirect Storage to feed GPUs without CPU copies.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <HpcAndGpuDirectSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Lustre &amp; IBM GPFS (Spectrum Scale)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Lustre:</strong> <code>open()</code> queries the MDS/MDT once to get an extent stripe layout across <code>OST[0..k]</code>, then all <code>read()/write()</code> RDMA directly to OSS/OST servers. Uses <em>Progressive File Layouts (PFL)</em> so small files hit 1 OST while 100 GiB checkpoints stripe across 64 OSTs!
                      </li>
                      <li>
                        <strong>GPFS (IBM Storage Scale):</strong> Symmetric cluster filesystem with distributed token management and fine-grained <em>byte-range locks</em> — allowing thousands of MPI ranks to write distinct offsets inside a single shared HDF5/checkpoint file simultaneously.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2024–2026 SOTA: WekaFS, VAST DASE &amp; Ceph Crimson
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>WekaFS:</strong> User-space DPDK/RDMA POSIX client + NVMe-oF backend with <strong>GPUDirect Storage (<code>cuFile</code>)</strong> — saturates 8× 400GbE ConnectX-7 NICs directly into GPU HBM with zero OS page cache!
                      </li>
                      <li>
                        <strong>VAST Data (DASE):</strong> Disaggregated Shared-Everything architecture where stateless CNode containers access NVMe-oF JBOFs (SCM write buffers + high-density QLC flash) over RoCE/InfiniBand — scaling metadata &amp; capacity independently.
                      </li>
                      <li>
                        <strong>Ceph Crimson / Seastore (2024–2026):</strong> Rewrites classic thread-per-op OSDs into a shared-nothing Seastar C++20 reactor-per-core engine optimized for Gen5 NVMe and ZNS.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why classical AI/HPC bottlenecks happen at the boundary between <strong>millions of small training
                files</strong> (ImageNet/WebDataset shards, metadata-heavy <code>stat()</code>) and{' '}
                <strong>massive checkpoint bursts</strong> (all-to-one or shard-per-rank writes of 1–10 TiB model state):
              </p>
              <Callout kind="production" title="Why GPUDirect Storage (GDS) Matters on 8-GPU Training Nodes">
                An 8× H100/B200 HGX server often has 8× 400 Gbps InfiniBand/RoCE NICs dedicated to GPU-storage traffic
                alongside PCIe Gen5 switches. Routing 400 GB/s through host Linux page cache and CPU <code>memcpy()</code>{' '}
                saturates host DDR5 memory channels and starves DataLoader threads. With <strong>GPUDirect Storage</strong>{' '}
                (WekaFS, Lustre + GDS, VAST), the NIC DMAs NVMe-oF blocks straight across the PCIe switch into GPU VRAM!
              </Callout>
              <CodeWalkthrough
                title="Lustre PFL Striping & Ceph RBD Production Tuning"
                filename="hpc-stripe.sh"
                language="bash"
                code={`# Lustre Progressive File Layout: small <=1MiB on 1 OST, 1M..1G on 4 OSTs, >1G on 32 OSTs
lfs setstripe -E 1M -c 1 -E 1G -c 4 -E -1 -c 32 -S 4M /lustre/checkpoints/

# Inspect exact OST placement and stripe offsets of a checkpoint file
lfs getstripe /lustre/checkpoints/step_50000.pt`}
                steps={[
                  {
                    title: 'Progressive File Layout (PFL)',
                    lines: [2],
                    tag: 'Lustre Tuning',
                    explanation:
                      'A single static stripe count forces either small files to lock 32 OSTs (metadata overhead) or huge checkpoints to bottleneck on 1 OST. PFL dynamically widens stripe count as file size crosses thresholds.',
                  },
                  {
                    title: 'Per-File Stripe Forensics',
                    lines: [5],
                    tag: 'Debugging',
                    explanation:
                      'When one OSS/OST node hits a degraded RAID or NIC drop, lfs getstripe reveals which exact checkpoint files touch the unhealthy OST.',
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: 'dist-block-comparison-check',
          title: 'Comparing Block & Parallel Engines Under Real Workloads',
          subtitle: 'Choosing between EBS, Ceph RBD, Longhorn, Lustre, and WekaFS/VAST.',
          tag: 'Architecture Choice',
          takeaway:
            'No single engine wins everywhere: match protocol (block vs. parallel POSIX), metadata scaling (CRUSH vs. MDS vs. DASE), and network fabric (TCP vs. SRD vs. RDMA).',
          visual: (
            <MetricChart
              title="Architectural Sweet-Spot Aggregate Read Bandwidth (Representative Cluster Scale)"
              defaultScale="log"
              items={[
                {
                  label: 'Single Cloud VM EBS (io2 Block Express)',
                  sublabel: 'Per-instance Nitro DPU limit',
                  value: 4,
                  displayValue: '~4 GB/s (single vol)',
                  tone: 'accent',
                },
                {
                  label: 'Ceph RBD Cluster (30 NVMe OSDs)',
                  sublabel: 'Zero-master CRUSH + BlueStore',
                  value: 45,
                  displayValue: '~45 GB/s aggregate',
                  tone: 'purple',
                },
                {
                  label: 'Lustre Parallel FS (64 OSTs)',
                  sublabel: 'Striped InfiniBand RDMA',
                  value: 320,
                  displayValue: '~320 GB/s aggregate',
                  tone: 'teal',
                },
                {
                  label: 'WekaFS / VAST NVMe-oF + GDS',
                  sublabel: 'All-NVMe 400GbE / NDR IB',
                  value: 1200,
                  displayValue: '1+ TB/s aggregate',
                  tone: 'ok',
                },
              ]}
              footnote="Log-scale comparison illustrating how block-device per-volume attachment differs from N-client parallel POSIX/NVMe-oF striping."
            />
          ),
          notes: (
            <CheckQuestion
              prompt="Which architectural choice allows a Ceph cluster with 5,000 OSDs to locate any 4 MiB object in O(1) without querying a central metadata server (unlike Lustre's MDS)?"
              options={[
                { id: 'a', label: 'Clients hash object → Placement Group and evaluate the deterministic CRUSH tree function locally using the cached osdmap.' },
                { id: 'b', label: 'Every Ceph OSD broadcasts all object locations over UDP every 10 ms.' },
                { id: 'c', label: 'Ceph stores every object’s location inside DNS TXT records.' },
                { id: 'd', label: 'BlueStore mounts a shared XFS filesystem over iSCSI.' },
              ]}
              correctId="a"
              explanation="Ceph clients download only the compact cluster topology (osdmap) and evaluate CRUSH(osdmap, rule, pg_id) locally in ~500 ns, connecting directly to the Primary OSD with zero metadata server RPCs."
            />
          ),
        },
      ],
    },
    {
      id: 'ceph-crush-interactive-lab-section',
      number: '9.3.2',
      title: 'Interactive Lab: CRUSH Topology-Aware PG Placement & Rebalance Simulator',
      depth: 'sota',
      summary:
        'Test rack vs. host vs. flat modulo placement live: fail an OSD, change Rack A disk weights, expand with Rack D, and observe minimal O(ΔW/W) CRUSH PG movement.',
      prerequisites: ['Topic 9.2 (CRUSH & RADOS)'],
      terms: ['CRUSH', 'Straw2', 'Placement Group', 'failure domain', 'osdmap', 'peering'],
      slides: [
        {
          id: 'ceph-crush-lab-slide',
          title: 'Interactive Lab: CRUSH Topology Placement, Weight Rebalance & Failure Domains',
          subtitle: 'Compare CRUSH Straw2 rack-domain isolation against host-domain and naive hash(pg) % N reshuffling.',
          tag: 'Interactive Lab',
          takeaway:
            'CRUSH Straw2 strictly isolates replicas across failure domains (racks) while moving only proportional O(ΔW/W) PGs during failures or cluster expansion.',
          visual: <CephCrushBlockLab />,
          notes: (
            <>
              <p>Run these experiments in the simulator:</p>
              <ol>
                <li>
                  <strong>Rack Isolation Check:</strong> Start in <em>CRUSH: Rack Domain</em> and click several PGs —
                  verify that all 3 replicas (★ Primary + • Replicas) always span Rack A, Rack B, and Rack C (0 rack
                  violations!).
                </li>
                <li>
                  <strong>Naive Modulo Catastrophe:</strong> Switch to <em>Naive hash % N</em> and click{' '}
                  <em>Expand: Add Rack D</em> or <em>Kill osd.2</em> — watch ~70–90% of all PG replicas thrash across the
                  network! Now switch back to <em>CRUSH: Rack Domain</em> and notice only ~15–20% move directly onto Rack D.
                </li>
                <li>
                  <strong>Heterogeneous Weighting:</strong> Click <em>Toggle Rack A Weight (1.0 ↔ 2.0 TB)</em> and watch
                  PG load shift proportionally without disturbing replicas in unaffected racks.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
