import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';
import { CephCrushBlockLab } from './labs/CephCrushBlockLab';

function LustreVsGpfsSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Lustre split MDS metadata and OST striped data architecture versus IBM GPFS symmetric distributed byte-range locking"
    >
      {/* Left: Lustre */}
      <rect x="12" y="10" width="386" height="198" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="205" y="31" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        1. Lustre: Split Metadata (MDS) &amp; Striped Data (OST)
      </text>

      <rect x="28" y="45" width="122" height="46" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="89" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">
        MDS / MDT (DNE)
      </text>
      <text x="89" y="79" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
        open() + stripe layout
      </text>

      <line x1="150" y1="68" x2="184" y2="68" stroke="var(--purple)" strokeWidth="1.5" />

      <rect x="186" y="45" width="196" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="284" y="63" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        Compute Node (LLite Client)
      </text>
      <text x="284" y="79" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 MiB stripe → N OSTs parallel!
      </text>

      <line x1="230" y1="91" x2="96" y2="120" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="284" y1="91" x2="205" y2="120" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="338" y1="91" x2="314" y2="120" stroke="var(--accent)" strokeWidth="1.5" />

      {[
        { x: 32, t: 'OST 0 (OSS)' },
        { x: 142, t: 'OST 1 (OSS)' },
        { x: 252, t: 'OST 2..N' },
      ].map((o) => (
        <g key={o.t}>
          <rect x={o.x} y="122" width="102" height="34" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x={o.x + 51} y="143" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--accent)">
            {o.t}
          </text>
        </g>
      ))}

      <rect x="28" y="166" width="354" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="205" y="186" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        MDS off hot read/write path after open(); LDLM extent locks guard writers
      </text>

      {/* Right: IBM GPFS / Storage Scale */}
      <rect x="422" y="10" width="386" height="198" rx="9" fill="var(--bg-subtle)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="615" y="31" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        2. IBM GPFS (Storage Scale): Symmetric Token Locks
      </text>

      <rect x="438" y="45" width="354" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="615" y="63" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
        1,000+ MPI Compute Ranks Writing 1 Shared HDF5 / Checkpoint File
      </text>
      <text x="615" y="79" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--teal)">
        Rank 0: [0..64M) · Rank 1: [64M..128M) · Rank k: disjoint byte ranges!
      </text>

      <line x1="510" y1="89" x2="510" y2="112" stroke="var(--teal)" strokeWidth="1.5" />
      <line x1="720" y1="89" x2="720" y2="112" stroke="var(--teal)" strokeWidth="1.5" />

      <rect x="438" y="114" width="170" height="42" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="523" y="132" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--teal)">
        Distributed Token Manager
      </text>
      <text x="523" y="146" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Fine-grained byte-range locks
      </text>

      <rect x="622" y="114" width="170" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="707" y="132" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        Symmetric NSD Servers
      </text>
      <text x="707" y="146" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Wide-striped metadata + data
      </text>

      <rect x="438" y="166" width="354" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="615" y="186" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Zero single-MDS bottleneck; POSIX-strict concurrent writes into one file
      </text>
    </svg>
  );
}

function GpuDirectAndAiStorageSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Legacy host DRAM CPU bounce buffer bottleneck versus NVIDIA GPUDirect Storage PCIe peer-to-peer DMA in WekaFS and VAST Data"
    >
      <defs>
        <marker id="gdsOkArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="gdsBadArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top Track: Legacy CPU Bounce Buffer */}
      <rect x="12" y="10" width="796" height="86" rx="9" fill="var(--danger-soft)" fillOpacity="0.45" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        1. Legacy POSIX Path: Host DRAM Page Cache &amp; CPU memcpy() Bounce Buffer (Chokes 8× H100/B200 Nodes)
      </text>

      {[
        { x: 26, w: 158, t: 'NVMe-oF / Weka / VAST', s: 'Remote 400G Storage' },
        { x: 214, w: 148, t: 'ConnectX NIC', s: 'DMA to Host RAM' },
        { x: 392, w: 196, t: 'Host DRAM + CPU Copy', s: 'Page Cache + memcpy() tax' },
        { x: 618, w: 174, t: 'GPU HBM VRAM', s: 'Starved by DDR5 ceiling' },
      ].map((b, idx) => (
        <g key={b.t}>
          <rect x={b.x} y="40" width={b.w} height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.2" />
          <text x={b.x + b.w / 2} y="58" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
            {b.t}
          </text>
          <text x={b.x + b.w / 2} y="73" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
            {b.s}
          </text>
          {idx < 3 && (
            <line
              x1={b.x + b.w}
              y1="62"
              x2={b.x + b.w + 28}
              y2="62"
              stroke="var(--danger)"
              strokeWidth="1.7"
              markerEnd="url(#gdsBadArr)"
            />
          )}
        </g>
      ))}

      {/* Bottom Track: GPUDirect Storage */}
      <rect x="12" y="110" width="796" height="98" rx="9" fill="var(--ok-soft)" fillOpacity="0.45" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="26" y="130" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        2. NVIDIA GPUDirect Storage (GDS): PCIe Peer-to-Peer DMA Straight from NIC / NVMe into GPU HBM
      </text>

      <rect x="26" y="144" width="212" height="50" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="132" y="164" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--teal)">
        WekaFS / VAST NVMe-oF Tier
      </text>
      <text x="132" y="180" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Erasure-coded NVMe + SCM/QLC
      </text>

      <line x1="238" y1="169" x2="278" y2="169" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#gdsOkArr)" />

      <rect x="280" y="144" width="212" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="386" y="164" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">
        400G NIC ↔ PCIe Gen5 Switch
      </text>
      <text x="386" y="180" textAnchor="middle" fontSize="7.3" fill="var(--ok)">
        Zero Host CPU / Zero Page Cache!
      </text>

      <line x1="492" y1="169" x2="544" y2="169" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#gdsOkArr)" />
      <text x="518" y="160" textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--ok)">P2P DMA</text>

      <rect x="546" y="144" width="246" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="669" y="164" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        GPU HBM VRAM (cuFileRead)
      </text>
      <text x="669" y="180" textAnchor="middle" fontSize="7.4" fill="var(--text)">
        100–400+ GiB/s per HGX/DGX Node!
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
        'Contrast supercomputing parallel POSIX striping (Lustre MDS/OST & GPFS tokens) against modern NVMe-oF AI storage architectures (WekaFS, VAST DASE, GPUDirect Storage, and Ceph Crimson).',
      prerequisites: ['Topic 9.1', 'Topic 9.2 (Ceph CRUSH)'],
      terms: ['Lustre', 'MDS', 'OST', 'LDLM', 'GPFS', 'WekaFS', 'VAST DASE', 'GPUDirect Storage', 'Ceph Crimson'],
      slides: [
        {
          id: 'lustre-and-gpfs-parallel-fs',
          title: 'HPC Parallel Filesystems: Lustre (MDS+OST) vs. IBM GPFS / Storage Scale',
          subtitle: 'How supercomputers scale POSIX files to hundreds of GB/s without a single file server bottleneck.',
          tag: 'HPC Architecture',
          fragments: 2,
          takeaway:
            'Lustre splits metadata (MDS/MDT) from striped bulk data (OSS/OST) so clients RDMA directly to storage targets; GPFS (Storage Scale) distributes fine-grained byte-range lock tokens symmetrically across nodes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <LustreVsGpfsSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Lustre: Split Metadata (MDS/MDT) &amp; Striped Data (OSS/OST)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Hot Data Off MDS:</strong> <span className="mono">open()</span> queries the Metadata Server (<strong>MDS/MDT</strong>) once to receive the file’s stripe layout across Object Storage Targets (<strong>OSS/OSTs</strong>); all subsequent <span className="mono">read()/write()</span> stream via RDMA directly to OSTs.
                      </li>
                      <li>
                        <strong>Progressive File Layouts (PFL):</strong> Small files (<span className="mono">≤1 MiB</span>) stay on 1 OST to avoid lock fanout, while 100 GiB checkpoints automatically stripe across 32–64 OSTs.
                      </li>
                      <li>
                        <strong>Caveat:</strong> Millions of tiny files in one directory still contend on MDS/LDLM distributed lock managers unless sharded across DNE metadata servers.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      IBM GPFS / Storage Scale: Distributed Token Locking
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Symmetric Architecture:</strong> Unlike Lustre’s dedicated MDS/OST split, GPFS stripes both metadata and data across Network Shared Disk (NSD) servers with no single metadata chokepoint.
                      </li>
                      <li>
                        <strong>Byte-Range Lock Tokens:</strong> A distributed token manager grants fine-grained <em>byte-range locks</em>—letting 1,000+ MPI ranks write concurrently to non-overlapping offsets of a single shared HDF5 or checkpoint file with full POSIX consistency!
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
                Notice why standard NFS collapses on a 1,000-node supercomputer or AI training cluster: every client funnels
                through a single NFS server’s NIC. Both <strong>Lustre</strong> and <strong>IBM GPFS</strong> solve this
                by striping a single logical file across dozens of backend storage servers—while preserving POSIX semantics.
              </p>
              <CodeWalkthrough
                title="Lustre Progressive File Layout (PFL) Production Striping"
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
                      'A single static stripe count forces either tiny files to lock 32 OSTs (metadata overhead) or huge checkpoints to bottleneck on 1 OST. PFL dynamically widens stripe count as file size crosses thresholds.',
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
          id: 'ai-storage-wekafs-vast-gds-crimson',
          title: '2024–2026 AI Storage Frontier: WekaFS, VAST DASE, GPUDirect & Ceph Crimson',
          subtitle: 'Eliminating host DRAM bounce buffers with PCIe P2P GPUDirect Storage and shared-nothing NVMe-oF engines.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'WekaFS and VAST DASE pair disaggregated NVMe-oF fabrics with NVIDIA GPUDirect Storage (cuFile) to DMA weights straight into GPU HBM; Ceph Crimson adopts a Seastar shared-nothing core-per-OSD engine for Gen5 NVMe.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <GpuDirectAndAiStorageSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      WekaFS &amp; VAST Data (DASE) NVMe-oF
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>WekaFS:</strong> User-space DPDK/RDMA POSIX client + distributed NVMe-oF mesh. Eliminates kernel page-cache locks so small-file training shards AND giant checkpoints both run at wire speed.
                      </li>
                      <li>
                        <strong>VAST Data (DASE):</strong> <em>Disaggregated Shared-Everything</em>—stateless CNode compute containers connect over RoCE/IB to shared NVMe-oF JBOFs pairing ultra-fast SCM write buffers with dense QLC flash, scaling metadata and capacity independently.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      GPUDirect Storage (GDS) &amp; Ceph Crimson
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>NVIDIA GPUDirect Storage (<span className="mono">cuFile</span>):</strong> Uses PCIe peer-to-peer DMA so the 400G NIC transfers NVMe-oF blocks straight across the PCIe switch into GPU HBM—skipping host DRAM bounce buffers and CPU <span className="mono">memcpy()</span>!
                      </li>
                      <li>
                        <strong>Ceph Crimson / Seastore (2024–2026):</strong> Rewrites classic multi-threaded Ceph OSDs onto <strong>Seastar</strong> C++20 shared-nothing reactor-per-core loops—eliminating cross-core mutex locks on 1M+ IOPS Gen5 NVMe and ZNS drives.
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
                Compare the top red track and bottom green track in the GPUDirect diagram carefully. Modern AI training
                breaks traditional storage designs because it hits <em>both</em> extremes at once: reading millions of
                tiny multimodal shards during data loading while bursting 1–10 TiB synchronous checkpoints every few
                minutes.
              </p>
              <Callout kind="production" title="Why GPUDirect Storage (GDS) Matters on 8-GPU Training Nodes">
                An 8× H100/B200 HGX server often has 8× 400 Gbps InfiniBand/RoCE NICs dedicated to storage/fabric
                traffic alongside PCIe Gen5 switches. Routing 400 GB/s through host Linux page cache and CPU{' '}
                <code>memcpy()</code> saturates host DDR5 memory channels and starves DataLoader threads. With{' '}
                <strong>GPUDirect Storage</strong> (WekaFS, VAST, Lustre + GDS), the NIC DMAs NVMe-oF blocks straight
                across the PCIe switch into GPU HBM VRAM!
              </Callout>
            </>
          ),
        },
        {
          id: 'hpc-ai-comparison-matrix-check',
          title: 'Workload Matrix & Retrieval Check: Choosing Your Distributed Engine',
          subtitle: 'Synthesizing EBS, Ceph RBD, Longhorn, Lustre/GPFS, and WekaFS/VAST across protocol, metadata, and fabric.',
          tag: 'Synthesis & Check',
          fragments: 1,
          takeaway:
            'Match your storage engine to the bottleneck: single-VM Nitro hardware offload (EBS), shared zero-master object/block (Ceph CRUSH), K8s blast-radius isolation (Longhorn), or multi-node RDMA/GDS bandwidth (Lustre, GPFS, WekaFS/VAST).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Distributed Block &amp; Parallel Filesystem Decision Matrix</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.77rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                      <th style={{ padding: '0.35rem 0.4rem' }}>System</th>
                      <th style={{ padding: '0.35rem 0.4rem' }}>Abstraction</th>
                      <th style={{ padding: '0.35rem 0.4rem' }}>Metadata / Placement</th>
                      <th style={{ padding: '0.35rem 0.4rem' }}>Data Path &amp; Fabric</th>
                      <th style={{ padding: '0.35rem 0.4rem' }}>Sweet Spot</th>
                    </tr>
                  </thead>
                  <tbody style={{ color: 'var(--text-secondary)' }}>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.35rem 0.4rem' }}><strong>Amazon EBS (io2)</strong></td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>Cloud Block</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>Paxos/Raft shard map</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>Nitro DPU + SRD multipath</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>EC2 OLTP DBs (~450 μs p99)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.35rem 0.4rem' }}><strong>Ceph RBD / Crimson</strong></td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>Block / FS / S3</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>Zero-master CRUSH + PGs</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>BlueStore NVMe / Seastar</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>Petabyte private/K8s clouds</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.35rem 0.4rem' }}><strong>Longhorn (K8s)</strong></td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>K8s CSI Block</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>Per-PVC engine pod</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>v1 TCP / v2 SPDK</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>3–25 node K8s ops simplicity</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.35rem 0.4rem' }}><strong>Lustre / GPFS</strong></td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>Parallel POSIX</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>MDS+PFL / Token Mgr</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>InfiniBand / RoCE RDMA</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>HPC MPI-IO &amp; checkpoints</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.35rem 0.4rem', color: 'var(--ok)' }}><strong>WekaFS / VAST</strong></td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>AI Parallel FS</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>DPDK mesh / DASE CNodes</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>NVMe-oF + GPUDirect (cuFile)</td>
                      <td style={{ padding: '0.35rem 0.4rem' }}>8-GPU training (1+ TB/s)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  scenario="An 8× H100 training node has 8× 400 Gbps RoCE/InfiniBand NICs streaming multimodal dataset shards and 2 TiB checkpoints from an all-NVMe WekaFS / VAST cluster. When using standard Linux POSIX read() calls, GPU utilization drops because host CPU cores hit 100% and DDR5 memory bandwidth saturates."
                  prompt="How does NVIDIA GPUDirect Storage (GDS) with WekaFS / VAST eliminate this bottleneck, and why can Ceph still locate objects without a central MDS?"
                  options={[
                    {
                      id: 'a',
                      label: 'GDS performs PCIe peer-to-peer DMA straight from the 400G NIC into GPU HBM (bypassing host DRAM bounce buffers & CPU memcpy), while Ceph evaluates deterministic CRUSH(osdmap, pg_id) locally instead of querying an MDS.',
                      detail: 'Direct NIC-to-GPU P2P DMA avoids host RAM; CRUSH math replaces MDS lookups',
                    },
                    {
                      id: 'b',
                      label: 'GDS compresses tensors inside the Linux kernel page cache before copying them via iSCSI.',
                      detail: 'Linux page cache remains on the hot data path in GDS',
                    },
                    {
                      id: 'c',
                      label: 'GDS moves Lustre MDS metadata servers onto GPU tensor cores.',
                      detail: 'GPUs execute POSIX directory locking directly',
                    },
                    {
                      id: 'd',
                      label: 'Ceph broadcasts every 4 MiB object’s location over UDP every 10 ms to avoid using CRUSH.',
                      detail: 'Ceph relies on multicast gossip tables instead of deterministic hashing',
                    },
                  ]}
                  correctId="a"
                  explanation="GPUDirect Storage (cuFile) creates a direct PCIe peer-to-peer DMA path between the 400G NIC / NVMe-oF fabric and GPU HBM memory, completely skipping host DRAM bounce buffers and CPU memcpy(). Separately, Ceph avoids Lustre-style MDS RPCs on data placement by having clients compute CRUSH(osdmap, pg_id) locally in ~500 ns."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Use the 5-row decision matrix as your chapter synthesis checklist, then click <strong>Next</strong> to
              reveal the retrieval check. Notice how each system optimizes for a distinct boundary: Nitro offloads single-VM
              block I/O; CRUSH eliminates central block-lookup RPCs; Longhorn shrinks per-volume blast radius; Lustre/GPFS
              stripe shared POSIX files; and WekaFS/VAST + GDS feed GPU HBM directly across PCIe switches.
            </p>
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
              <p>
                Work through these three structured <strong>Predict → Observe → Explain</strong> experiments in the
                simulator above:
              </p>
              <ol>
                <li>
                  <strong>Experiment 1 — Failure-Domain Isolation (Rack vs. Host):</strong> Start in{' '}
                  <em>CRUSH: Rack Domain</em> and click several Placement Groups (<code>pg.0</code> through{' '}
                  <code>pg.17</code>). Notice the Acting Set markers on the left rack grid (<code>★</code> = Primary,{' '}
                  <code>•</code> = Replicas) and verify <em>Distinct Racks Covered</em> stays <code>3 / 3</code> with{' '}
                  <code>Rack Violations=0</code>. Now click <em>CRUSH: Host Domain</em>: predict why{' '}
                  <code>Rack Violations</code> suddenly jumps—CRUSH only separates hosts (<code>h1..h6</code>), so two
                  replicas frequently land on different servers inside the <em>same</em> rack!
                </li>
                <li>
                  <strong>Experiment 2 — Failure &amp; Cluster Expansion (CRUSH vs. Naive Modulo):</strong> Return to{' '}
                  <em>CRUSH: Rack Domain</em>, click <em>Toggle osd.2 (UP → Kill Disk)</em>, and inspect any amber-bordered
                  PG: its <em>RADOS Peering State</em> drops to <code>active+undersized+degraded</code> (2/3 racks
                  covered). Next click <em>Expand: Add Rack D (2 OSDs)</em> (adding <code>h7</code> with{' '}
                  <code>osd.12</code> and <code>osd.13</code>) and note <code>Moved=%</code> (~15–20%). Now switch to{' '}
                  <em>Naive hash % N</em> and watch <code>Moved=%</code> explode to ~70–90% plus severe rack
                  violations—proving why modulo hashing causes catastrophic rebalance storms!
                </li>
                <li>
                  <strong>Experiment 3 — Heterogeneous Straw2 Weighting:</strong> Click <em>Reset</em>, verify{' '}
                  <em>CRUSH: Rack Domain</em> is active, and check the <code>PGs</code> count under each OSD in Rack A
                  (<code>osd.0..osd.3</code>). Click <em>Toggle Rack A Weight (1.0 ↔ 2.0 TB)</em> (labels flip from{' '}
                  <code>1.0T</code> to <code>2.0T</code>): watch Rack A absorb roughly double the per-OSD PG load while
                  replicas already placed in Rack B and Rack C remain undisturbed!
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
