import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';

function SharedVsDistributedSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Shared-Memory threads sharing one address space against Distributed-Memory MPI ranks with private address spaces connected over InfiniBand or RoCEv2 RDMA"
    >
      {/* Left: Shared Memory */}
      <rect x="14" y="10" width="376" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Shared Memory (1 Node · OpenMP / Threads)
      </text>
      <text x="30" y="48" fontSize="9.2" fill="var(--text-muted)">
        Hardware cache coherence; implicit reads &amp; writes
      </text>

      {[0, 1, 2, 3].map((c) => (
        <g key={`sm-c-${c}`}>
          <rect
            x={30 + c * 88}
            y="64"
            width="78"
            height="42"
            rx="6"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.3"
          />
          <text
            x={69 + c * 88}
            y="83"
            textAnchor="middle"
            fontSize="9.4"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            Thread {c}
          </text>
          <text
            x={69 + c * 88}
            y="97"
            textAnchor="middle"
            fontSize="8.2"
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            Core {c}
          </text>
        </g>
      ))}

      <rect x="30" y="122" width="344" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="202" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Single Shared Virtual Address Space (DRAM)
      </text>
      <text x="202" y="164" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Every thread reads/writes pointer p directly; bounded to 1 node (~1–4 TB)
      </text>
      <text x="202" y="180" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Scales to ~64–256 cores; coherent snooping hits wall across racks
      </text>

      {/* Right: Distributed Memory MPI */}
      <rect x="410" y="10" width="396" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="426" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Distributed Memory (MPI Ranks · Cluster Fabric)
      </text>
      <text x="426" y="48" fontSize="9.2" fill="var(--text-muted)">
        Private heaps per rank; explicit RDMA over InfiniBand / RoCEv2
      </text>

      {[
        { r: 0, x: 426, node: 'Node 0' },
        { r: 1, x: 616, node: 'Node 1' },
      ].map((n) => (
        <g key={`dist-${n.r}`}>
          <rect x={n.x} y="62" width="174" height="84" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
          <text
            x={n.x + 87}
            y="81"
            textAnchor="middle"
            fontSize="9.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            Rank {n.r} ({n.node})
          </text>
          <rect x={n.x + 12} y="90" width="150" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text
            x={n.x + 87}
            y="105"
            textAnchor="middle"
            fontSize="8.3"
            fontFamily="var(--font-mono)"
            fill="var(--text-secondary)"
          >
            Private Heap (0x7f00...)
          </text>
          <text
            x={n.x + 87}
            y="133"
            textAnchor="middle"
            fontSize="7.9"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--ok)"
          >
            Network Adapter (IB / RoCEv2)
          </text>
        </g>
      ))}

      <line x1="600" y1="130" x2="616" y2="130" stroke="var(--ok)" strokeWidth="2.4" />
      <rect x="426" y="158" width="364" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="608" y="174" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Envelope: (src/dst Rank, Tag, Communicator MPI_COMM_WORLD)
      </text>
      <text x="608" y="188" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Scales to 100,000+ ranks / GPUs; zero hardware cache coherence across nodes
      </text>
    </svg>
  );
}

function EagerVsRendezvousSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of MPI Eager protocol copying small messages into bounce buffers versus Rendezvous protocol exchanging Request-to-Send and Clear-to-Send before RDMA transfer"
    >
      <defs>
        <marker id="er-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="er-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Eager */}
      <rect x="14" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        A. Eager Protocol (m ≤ Eager Limit, e.g., 16–64 KiB)
      </text>
      <text x="30" y="48" fontSize="9.1" fill="var(--text-muted)">
        1-way fire-and-forget into pre-allocated receiver eager buffers
      </text>

      <rect x="30" y="64" width="110" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="85" y="83" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sender Rank
      </text>
      <text x="85" y="97" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        MPI_Send() returns!
      </text>

      <line x1="140" y1="86" x2="254" y2="86" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#er-arr-ok)" />
      <text x="197" y="77" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Hdr + Payload
      </text>

      <rect x="260" y="64" width="124" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="322" y="83" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Receiver Bounce
      </text>
      <text x="322" y="97" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Copies out at Recv
      </text>

      <rect x="30" y="124" width="354" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="143" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Low Latency (0.5 Round-Trip), Extra Copy
      </text>
      <text x="207" y="160" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Trap: masks reciprocal MPI_Send bugs in small unit tests!
      </text>
      <text x="207" y="173" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Unexpected eager bursts consume host bounce memory
      </text>

      {/* Right: Rendezvous */}
      <rect x="420" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        B. Rendezvous Protocol (m &gt; Eager Limit)
      </text>
      <text x="436" y="48" fontSize="8.9" fill="var(--text-muted)">
        Zero-copy Remote Direct Memory Access (RDMA) after RTS / CTS
      </text>

      <rect x="436" y="64" width="96" height="76" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="484" y="96" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sender
      </text>
      <text x="484" y="112" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Blocks until CTS
      </text>

      <line x1="532" y1="76" x2="674" y2="76" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#er-arr-warn)" />
      <text x="603" y="70" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1. Request-to-Send (RTS)
      </text>

      <line x1="680" y1="102" x2="538" y2="102" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#er-arr-ok)" />
      <text x="609" y="96" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Clear-to-Send (CTS + rkey)
      </text>

      <line x1="532" y1="128" x2="674" y2="128" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#er-arr-ok)" />
      <text x="603" y="122" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        3. Zero-Copy RDMA Write
      </text>

      <rect x="680" y="64" width="110" height="76" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="735" y="96" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Receiver
      </text>
      <text x="735" y="112" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        User buffer pinned
      </text>

      <rect x="436" y="150" width="354" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="613" y="170" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        If Receiver never enters MPI_Recv, CTS never arrives -&gt; DEADLOCK!
      </text>
    </svg>
  );
}

function DomainDecompSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of 1D slab, 2D pencil, and 3D block domain decomposition on a P-rank grid showing decreasing surface-to-volume ghost halo communication"
    >
      {/* 1D Slab */}
      <rect x="14" y="12" width="252" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="140" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. 1D Slab (P × 1 × 1)
      </text>
      <text x="140" y="49" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        2 neighbors · full N×N faces per rank
      </text>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={`slab-${i}`}
          x={42 + i * 48}
          y="64"
          width="44"
          height="84"
          rx="4"
          fill={i === 1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
          stroke={i === 1 ? 'var(--danger)' : 'var(--border-strong)'}
          strokeWidth="1.3"
        />
      ))}
      <text x="140" y="169" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Halo / Compute = 2P / N
      </text>
      <text x="140" y="186" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Breaks completely once P &gt; N!
      </text>

      {/* 2D Pencil */}
      <rect x="284" y="12" width="252" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="410" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        B. 2D Pencil (√P × √P × 1)
      </text>
      <text x="410" y="49" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        4 neighbors · N×(N/√P) faces per rank
      </text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`pen-${r}-${c}`}
            x={354 + c * 38}
            y={64 + r * 28}
            width="34"
            height="24"
            rx="4"
            fill={r === 1 && c === 1 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={r === 1 && c === 1 ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1.3"
          />
        ))
      )}
      <text x="410" y="169" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Halo / Compute = 4√P / N
      </text>
      <text x="410" y="186" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        3D Fast Fourier Transforms (P ≤ N²)
      </text>

      {/* 3D Block */}
      <rect x="554" y="12" width="252" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="680" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        C. 3D Block (P¹/³ × P¹/³ × P¹/³)
      </text>
      <text x="680" y="49" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        6 neighbors · minimal surface area
      </text>
      {/* Stylized 3D block with ghost shell */}
      <rect x="630" y="64" width="84" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 2" />
      <rect x="644" y="76" width="56" height="48" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="672" y="99" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Interior
      </text>
      <text x="672" y="112" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        (N/P¹/³)³
      </text>
      <text x="738" y="103" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ghost
      </text>
      <text x="738" y="115" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Halo
      </text>
      <text x="680" y="169" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Halo / Compute = 6·P¹/³ / N
      </text>
      <text x="680" y="186" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Optimal surface-to-volume (5.3× less @ P=64)
      </text>
    </svg>
  );
}

export const mpiMessagePassingAndGhostHalosTopic: Topic = {
  id: 'mpi-message-passing-ghost-halos',
  number: '9.1',
  title: 'Message Passing (MPI), Ghost Halos & Deadlock Elimination',
  summary:
    'Scale beyond single-node shared memory using Message Passing Interface (MPI) ranks, understand Eager vs. Rendezvous RDMA protocols that trigger hidden production deadlocks, and minimize communication cost via 3D domain decomposition and non-blocking MPI_Isend/MPI_Irecv overlap.',
  status: 'ready',
  sections: [
    {
      id: 'mpi-ranks-eager-rendezvous-deadlock',
      number: '9.1.1',
      title: 'Distributed-Memory Ranks, Eager vs. Rendezvous & Deadlock Elimination',
      depth: 'concept',
      summary:
        'Contrast shared-memory threads with private-heap Message Passing Interface (MPI) ranks across InfiniBand and RoCEv2, then trace why the Rendezvous RTS/CTS protocol deadlocks naive reciprocal MPI_Send code that passed small-message tests.',
      prerequisites: [
        'Chapter 5 (parallel-05-openmp-stencils): Shared-memory OpenMP loops & NUMA memory bounds',
      ],
      terms: [
        'Message Passing Interface (MPI)',
        'Single Program, Multiple Data (SPMD)',
        'Eager vs. Rendezvous Protocol',
        'Request-to-Send (RTS) / Clear-to-Send (CTS)',
        'MPI_Sendrecv',
      ],
      slides: [
        {
          id: 'distributed-memory-mpi-model',
          title: 'Distributed-Memory Computing: Private Ranks & Message Envelopes',
          subtitle: 'Scaling past single-node memory walls with Message Passing Interface (MPI) over InfiniBand (IB) and Remote Direct Memory Access over Converged Ethernet v2 (RoCEv2)',
          tag: 'Concept · Section 9.1.1',
          fragments: 2,
          takeaway:
            'In MPI’s distributed-memory SPMD model, each rank owns a completely private virtual address space; all cross-node data exchange happens explicitly via tagged message envelopes over InfiniBand or RoCEv2 RDMA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SharedVsDistributedSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Single Program, Multiple Data (SPMD)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      The launcher (<code>mpirun</code> / Slurm <code>srun</code>) spawns <code>P</code> independent OS processes
                      running the same binary. Each process queries <code>MPI_Comm_rank</code> (its unique ID <code>0..P-1</code>)
                      and <code>MPI_Comm_size</code> to select its partition of the global dataset.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Point-to-Point Envelope &amp; RDMA Fabrics
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Every message carries an envelope <code>(rank, tag, communicator)</code> so out-of-order arrivals match the
                      exact posted receive. Modern clusters transport payloads via Remote Direct Memory Access (RDMA) over
                      InfiniBand (IB) or RDMA over Converged Ethernet v2 (RoCEv2), bypassing kernel TCP/IP copies.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the left and right panels of the architecture diagram above. Inside a single compute server (left),
                CPU cores share one physical DRAM address space over cache-coherent hardware (MESI/MOESI from Chapter 1).
                Once your job scales out to dozens or thousands of servers (right), hardware cache coherence stops at the
                node edge—every <strong>MPI rank</strong> owns strictly private virtual memory and communicates explicitly
                by sending messages across the network.
              </p>
              <p>
                In production clusters, both worlds combine into hybrid <strong>MPI + X</strong>: launch 1 MPI rank per
                NUMA socket or GPU, use OpenMP/CUDA shared memory <em>inside</em> each node, and let MPI carry Remote
                Direct Memory Access (RDMA) messages <em>between</em> nodes.
              </p>
            </>
          ),
          references: [
            {
              label: 'MPI: A Message-Passing Interface Standard, Version 4.1 (Point-to-Point & Communicators)',
              authors: 'Message Passing Interface Forum',
              venue: 'mpi-forum.org Specification',
              year: 2023,
            },
          ],
        },
        {
          id: 'eager-vs-rendezvous-protocol',
          title: 'Inside MPI_Send: Eager Bounce Buffers vs. Rendezvous RTS/CTS',
          subtitle: 'Why MPI_Send is non-blocking for small payloads yet synchronously blocks above the eager threshold',
          tag: 'Internals · Protocol Thresholds',
          fragments: 2,
          takeaway:
            'Standard-mode MPI_Send only promises local buffer safety upon return: below the eager limit it copies into an internal bounce buffer and returns; above it, Rendezvous RTS/CTS blocks until the peer posts a matching MPI_Recv.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <EagerVsRendezvousSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Eager Fast-Path (≤ 12–64 KiB)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      For small messages, waiting for a round-trip handshake would double latency. The sender immediately pushes
                      header + data into a pre-registered eager pool on the receiver’s Network Interface Controller (NIC). Because
                      MPI already copied your buffer, <code>MPI_Send</code> returns before the peer calls <code>MPI_Recv</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Rendezvous Zero-Copy (&gt; Eager Limit)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Buffering gigabytes of unexpected messages would cause out-of-memory (OOM) crashes. Above the threshold (e.g.,{' '}
                      <code>UCX_RNDV_THRESH</code> or <code>MPIR_CVAR_CH4_OFI_EAGER_MAX_MSG_SIZE</code>), the sender sends only a
                      tiny <strong>Request-to-Send (RTS)</strong> and waits for the receiver’s <strong>Clear-to-Send (CTS)</strong>{' '}
                      carrying the pinned destination virtual address and RDMA remote key (<code>rkey</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the two protocol paths in the diagram above from left to right. Below the eager limit (top path,
                typically <code>12–64 KiB</code>), Rank 0 immediately pushes payload + header into a pre-allocated bounce
                buffer on Rank 1’s NIC and returns from <code>MPI_Send</code> right away—even if Rank 1 has not reached{' '}
                <code>MPI_Recv</code> yet.
              </p>
              <p>
                Above that cutoff (bottom path), buffering megabytes of unexpected sends would exhaust RAM, so Rank 0 sends
                only a tiny <strong>Request-to-Send (RTS)</strong> envelope and stalls until Rank 1 calls{' '}
                <code>MPI_Recv</code> and answers with <strong>Clear-to-Send (CTS)</strong>! Because standard{' '}
                <code>MPI_Send</code> is free to switch from Eager to Rendezvous at any message size, code that works on a
                laptop test grid often deadlocks in production.
              </p>
            </>
          ),
        },
        {
          id: 'reciprocal-send-deadlock-trace',
          title: 'Worked Deadlock Trace: Reciprocal MPI_Send & How MPI_Sendrecv Fixes It',
          subtitle: 'Tracing 4 KiB Eager success vs. 64 KiB Rendezvous Request-to-Send / Clear-to-Send (RTS/CTS) deadlock',
          tag: 'Mechanism · Sequence Trace',
          fragments: 1,
          takeaway:
            'Two ranks calling blocking MPI_Send before MPI_Recv create a circular wait on CTS once message size exceeds the eager threshold; MPI_Sendrecv or pre-posted MPI_Irecv breaks the cycle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="Rank 0 & Rank 1 Reciprocal Exchange (m = 64 KiB > 16 KiB Eager Limit)"
                actors={[
                  { id: 'r0', label: 'Rank 0', sublabel: 'Node A' },
                  { id: 'nic', label: 'InfiniBand / RoCEv2', sublabel: 'Eager = 16 KiB' },
                  { id: 'r1', label: 'Rank 1', sublabel: 'Node B' },
                ]}
                steps={[
                  {
                    from: 'r0',
                    to: 'nic',
                    label: 'MPI_Send(dst=1, 64 KiB) -> RTS',
                    detail:
                      '64 KiB exceeds the 16 KiB eager limit, so Rank 0 enters Rendezvous and emits a Request-to-Send (RTS), blocking inside MPI_Send until CTS arrives.',
                    cost: 'Blocked',
                  },
                  {
                    from: 'r1',
                    to: 'nic',
                    label: 'MPI_Send(dst=0, 64 KiB) -> RTS',
                    detail:
                      'Simultaneously, Rank 1 executes its own MPI_Send(dst=0, 64 KiB) before reaching MPI_Recv. Rank 1 also enters Rendezvous and blocks waiting for CTS from Rank 0.',
                    cost: 'Blocked',
                  },
                  {
                    from: 'nic',
                    to: 'r0',
                    label: 'DEADLOCK: Neither rank can reach MPI_Recv!',
                    detail:
                      'Rank 0 cannot emit CTS until it enters MPI_Recv(src=1), which is on the line after MPI_Send. Rank 1 has the exact symmetric dependency. Both ranks hang forever.',
                    cost: '∞ stall',
                    kind: 'fault',
                  },
                  {
                    from: 'r0',
                    to: 'r1',
                    label: 'Fix 1: MPI_Sendrecv() / Fix 2: MPI_Irecv + MPI_Isend',
                    detail:
                      'MPI_Sendrecv internally posts the receive descriptor before/concurrently with the send so both ranks immediately return CTS (carrying RDMA rkey) and transfer 64 KiB concurrently.',
                    cost: 'Safe RDMA',
                    kind: 'return',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Classic Production Trap: 'It Worked on 100x100, Hung on 4096x4096!'">
                  Also beware <strong>even/odd pairing</strong> vs. <code>MPI_Sendrecv</code>: odd/even ordering (even ranks send
                  first, odd ranks receive first) works on 1D rings with even <code>P</code>, but fails on odd-length rings or
                  arbitrary graphs. Calling <code>MPI_Irecv</code> before <code>MPI_Isend</code>—or using{' '}
                  <code>MPI_Sendrecv</code>—is unconditionally deadlock-free for any communication graph.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk down the sequence diagram above phase by phase. At <code>4 KiB</code>, both ranks push into eager
                buffers first, return cleanly, and then read their matching messages in <code>MPI_Recv</code>. At{' '}
                <code>64 KiB</code>, both ranks enter <code>MPI_Send</code>, emit <strong>RTS</strong>, and freeze
                waiting for a <strong>CTS</strong> that can only be triggered when the peer reaches <code>MPI_Recv</code>—a
                classic 2-rank circular deadlock!
              </p>
              <p>
                A great Staff engineering tip: <code>MPI_Ssend</code> (Synchronous Send) forces Rendezvous even for 1-byte
                messages! Running unit tests with <code>MPI_Ssend</code> (or <code>UCX_RNDV_THRESH=0</code> /{' '}
                <code>MPIR_CVAR_CH4_OFI_EAGER_MAX_MSG_SIZE=0</code>) catches hidden reciprocal-send deadlocks in CI long
                before jobs scale up.
              </p>
            </>
          ),
        },
        {
          id: 'check-mpi-eager-deadlock',
          title: 'Diagnostic Check: Eager Threshold & Reciprocal Send Deadlocks',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 9.1.1',
          fragments: 0,
          takeaway:
            'Crossing the MPI eager limit switches MPI_Send from buffered bounce-pool delivery to Rendezvous RTS/CTS, exposing reciprocal-send circular waits.',
          visual: (
            <CheckQuestion
              scenario="Every rank i in a 16-rank 1D ring runs: MPI_Send(send_buf, count, MPI_DOUBLE, (i+1)%16, 0, MPI_COMM_WORLD); MPI_Recv(recv_buf, count, MPI_DOUBLE, (i+15)%16, 0, MPI_COMM_WORLD, MPI_STATUS_IGNORE);. With count = 512 (4 KiB), the job finishes in 2 ms. With count = 32768 (256 KiB), all 16 ranks hang indefinitely."
              prompt="What caused the exact same binary to pass at 4 KiB and hang forever at 256 KiB?"
              options={[
                {
                  id: 'a',
                  label: 'Double-precision arrays larger than 64 KiB overflow the 16-bit MPI tag field',
                  detail: 'Message tags are separate integer metadata, independent of payload byte count.',
                },
                {
                  id: 'b',
                  label: 'At 4 KiB MPI_Send uses Eager bounce buffering and returns immediately; at 256 KiB it switches to Rendezvous RTS/CTS and blocks all 16 ranks before any rank reaches MPI_Recv',
                  detail: 'All 16 ranks wait inside MPI_Send for a CTS that only MPI_Recv can emit—a 16-rank circular wait.',
                },
                {
                  id: 'c',
                  label: 'MPI_STATUS_IGNORE disables packet acknowledgments on InfiniBand RDMA',
                  detail: 'MPI_STATUS_IGNORE simply tells MPI not to populate a status struct in user memory.',
                },
                {
                  id: 'd',
                  label: '256 KiB triggers TCP slow-start congestion collapse across 16 nodes',
                  detail: 'Congestion slows transfers but does not cause an infinite hang on a 16-node ring.',
                },
              ]}
              correctId="b"
              explanation="At 4 KiB, every rank's MPI_Send copies its payload into an internal eager buffer and returns, allowing all 16 ranks to proceed to MPI_Recv. At 256 KiB (above the eager threshold), MPI switches to Rendezvous: each rank emits RTS and blocks inside MPI_Send waiting for its neighbor's CTS. Since no rank can advance to MPI_Recv, no CTS is ever sent. Replacing the pair with MPI_Sendrecv—or posting MPI_Irecv before MPI_Isend + MPI_Waitall—fixes the deadlock at all sizes."
            />
          ),
          notes: (
            <>
              <p>
                Check the message byte count in the prompt to see why the binary suddenly hung: <code>512 doubles × 8 B = 4 KiB</code>{' '}
                sits safely inside the Eager bounce pool, so every rank’s <code>MPI_Send</code> copies out immediately and
                advances to <code>MPI_Recv</code>. At <code>32,768 doubles × 8 B = 256 KiB</code>, every rank crosses into
                Rendezvous and stops inside <code>MPI_Send</code> waiting for a CTS from its neighbor, which is also stuck
                inside <code>MPI_Send</code>!
              </p>
              <p>
                If you ever attach <code>gdb</code> or <code>pstack</code> to a hung MPI job and see every rank parked in{' '}
                <code>PMPI_Send</code> → <code>MPID_Progress_wait</code>, suspect an eager-to-rendezvous threshold crossing
                first—and replace the pair with <code>MPI_Sendrecv</code> or non-blocking <code>MPI_Irecv</code> +{' '}
                <code>MPI_Isend</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'domain-decomposition-ghost-halos-overlap',
      number: '9.1.2',
      title: '2D/3D Domain Decomposition, Ghost Halos & Non-Blocking Overlap',
      depth: 'internals',
      summary:
        'Minimize inter-node halo bandwidth using 2D pencil and 3D block domain decomposition, derive the surface-to-volume ratio across 1D/2D/3D cuts, and overlap MPI_Isend/MPI_Irecv ghost transfers behind interior stencil computation.',
      prerequisites: [
        'Section 9.1.1: Private rank memory & non-blocking Rendezvous handshakes',
        'Chapter 5 (parallel-05-openmp-stencils): 2D/3D stencil neighborhood & halo cells',
      ],
      terms: [
        'Domain Decomposition (1D Slab / 2D Pencil / 3D Block)',
        'Ghost Halo Cells',
        'Surface-to-Volume Ratio',
        'MPI_Isend / MPI_Irecv / MPI_Waitall',
        'MPI Async Progress Engine',
      ],
      slides: [
        {
          id: 'domain-decomposition-halo-ratio',
          title: '2D & 3D Domain Decomposition: Minimizing Ghost Halo Bandwidth',
          subtitle: 'Why cutting a 3D N×N×N domain into 3D sub-cubes beats 1D slabs and 2D pencils at scale',
          tag: 'Mechanism · Domain Decomposition',
          fragments: 2,
          takeaway:
            'Ghost halo traffic scales with subdomain surface area while compute scales with subdomain volume: moving from 1D slabs to 3D blocks shrinks halo bytes per rank from O(P/N) down to O(P^(1/3)/N).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DomainDecompSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why 1D Slabs Hit a Scaling Wall
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      In a 1D slab cut of an <MathFormula tex="N^3" /> grid, each rank holds an{' '}
                      <MathFormula tex="(N/P) \times N \times N" /> slice, so its two boundary faces stay full-size{' '}
                      <MathFormula tex="N^2" /> no matter how large <MathFormula tex="P" /> grows! Worse, once{' '}
                      <MathFormula tex="P &gt; N" />, slabs cannot even be 1 cell thick.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3D Cartesian Topology (<code>MPI_Dims_create</code>)
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-secondary)' }}>
                      Cutting along all 3 axes (<MathFormula tex="P_x \times P_y \times P_z = P" />) gives each rank an{' '}
                      <MathFormula tex="(N/P^{1/3})^3" /> sub-cube with 6 small faces. Message count rises from 2 to 6, trading a
                      tiny latency <MathFormula tex="4\alpha" /> cost for an order-of-magnitude bandwidth reduction.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three subdomain cuts drawn in the figure above. A <strong>1D slab</strong> (left) assigns wide{' '}
                <MathFormula tex="N \times N" /> slices so each rank only exchanges North/South faces—but every face carries
                full grid cross-sections. Moving to <strong>2D pencils</strong> (middle) or <strong>3D blocks</strong>{' '}
                (right) shrinks the perimeter-to-interior area drastically, exchanging 6 smaller square faces instead of 2
                giant slabs.
              </p>
              <p>
                In code, call <code>MPI_Dims_create(P, 3, dims)</code> and <code>MPI_Cart_create</code> to construct a balanced
                3D Cartesian communicator and look up neighbor ranks with <code>MPI_Cart_shift</code>. Remember that strided
                Y/Z halo planes in row-major C arrays must either be packed into contiguous scratch buffers before{' '}
                <code>MPI_Isend</code> or described via <code>MPI_Type_vector</code> / <code>MPI_Type_create_subarray</code>.
              </p>
            </>
          ),
        },
        {
          id: 'halo-surface-to-volume-derivation',
          title: 'Derivation: Surface-to-Volume Halo Ratio (1D vs. 2D vs. 3D)',
          subtitle: 'Worked calculation for an N = 512³ double-precision grid across P = 64 ranks',
          tag: 'Theory · Formal Bound',
          fragments: 0,
          takeaway:
            'At N = 512 and P = 64, 3D block decomposition cuts per-rank halo communication by 5.3× compared to 1D slabs (98,304 vs. 524,288 cells/rank), keeping strong scaling compute-bound.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Halo-to-Compute Surface-to-Volume Ratio on an N³ Stencil Grid"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Local subdomain volume per rank (all decompositions)',
                    tex: 'V_{\\text{local}} = \\frac{N^3}{P} \\quad \\text{cells per rank}',
                    note: 'Every rank computes the same number of interior grid points N³/P (assuming uniform load balance).',
                  },
                  {
                    label: '1D Slab (P × 1 × 1): 2 full N × N faces',
                    tex: 'S_{1\\text{D}} = 2 N^2 \\implies \\frac{S_{1\\text{D}}}{V_{\\text{local}}} = \\frac{2P}{N}',
                    note: 'Worked example (N = 512, P = 64): S_1D = 2 × 512² = 524,288 doubles (4.0 MiB/step/rank).',
                  },
                  {
                    label: '2D Pencil (√P × √P × 1): 4 faces of size N × (N / √P)',
                    tex: 'S_{2\\text{D}} = 4 \\frac{N^2}{P^{1/2}} \\implies \\frac{S_{2\\text{D}}}{V_{\\text{local}}} = \\frac{4 P^{1/2}}{N}',
                    note: 'Worked example (N = 512, P = 64): S_2D = 4 × 512 × 64 = 131,072 doubles (1.0 MiB/step/rank — 4× smaller!).',
                  },
                  {
                    label: '3D Block (P¹/³ × P¹/³ × P¹/³): 6 faces of size (N / P¹/³)²',
                    tex: 'S_{3\\text{D}} = 6 \\frac{N^2}{P^{2/3}} \\implies \\frac{S_{3\\text{D}}}{V_{\\text{local}}} = \\frac{6 P^{1/3}}{N}',
                    note: 'Worked example (N = 512, P = 64): 4×4×4 cube gives S_3D = 6 × 128² = 98,304 doubles (0.75 MiB — 5.33× less than 1D!).',
                  },
                ]}
              />
              <Callout kind="invariant" title="Strong-Scaling Crossover Rule">
                Under strong scaling (fixed <MathFormula tex="N" />, growing <MathFormula tex="P" />), communication per rank in 3D
                shrinks slowly as <MathFormula tex="P^{-2/3}" /> while compute shrinks faster as <MathFormula tex="P^{-1}" />.
                Eventually <MathFormula tex="T_{\text{comm}} &gt; T_{\text{interior}}" />, ending overlap hiding!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Reveal all four steps in the derivation above and watch the concrete <MathFormula tex="N = 512, P = 64" />{' '}
                numbers shrink while every rank still computes the exact same local interior volume (
                <MathFormula tex="512^3 / 64 = 2{,}097{,}152" /> grid points): <strong>4.0 MiB</strong> per step in 1D
                slabs drops to <strong>1.0 MiB</strong> in 2D pencils and <strong>0.75 MiB</strong> in 3D blocks—a{' '}
                <strong>5.33×</strong> drop in network bytes!
              </p>
              <p>
                Compare strong vs. weak scaling from the final formula: under <strong>weak scaling</strong> (growing{' '}
                <MathFormula tex="N^3 \propto P" /> so each rank’s cube width <MathFormula tex="n = N/P^{1/3}" /> stays
                constant), the halo-to-compute ratio <MathFormula tex="6/n" /> remains flat even at thousands of nodes.
              </p>
            </>
          ),
        },
        {
          id: 'nonblocking-isend-irecv-overlap',
          title: 'Overlapping Halo Exchange with Interior Compute (MPI_Isend/MPI_Irecv)',
          subtitle: 'Hiding NIC RDMA latency behind interior stencil cells, plus the MPI Progress Engine trap',
          tag: 'Internals · Code Walkthrough',
          fragments: 1,
          takeaway:
            'Post all MPI_Irecv and MPI_Isend descriptors first, sweep interior cells that do not read ghost halos while the NIC transfers data asynchronously, then call MPI_Waitall before sweeping boundary cells.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="2D Ghost Halo Overlap Pattern with Non-Blocking MPI (C)"
                filename="halo_overlap.c"
                language="c"
                code={`#include <mpi.h>

void stencil_step(int nx, int ny, double *u, double *unew,
                  const int nbr[4], MPI_Comm cart, double *sendbuf, double *recvbuf) {
    MPI_Request reqs[8];
    // 1. Pre-post non-blocking receives BEFORE sending (avoids unexpected msgs)
    for (int d = 0; d < 4; d++) {
        int len = (d < 2) ? nx : ny;
        MPI_Irecv(&recvbuf[d * len], len, MPI_DOUBLE, nbr[d], d, cart, &reqs[d]);
    }
    // 2. Pack non-contiguous edges & post non-blocking sends
    pack_halos(nx, ny, u, sendbuf);
    for (int d = 0; d < 4; d++) {
        int len = (d < 2) ? nx : ny;
        MPI_Isend(&sendbuf[d * len], len, MPI_DOUBLE, nbr[d], d ^ 1, cart, &reqs[4 + d]);
    }
    // 3. Compute INTERIOR [2..ny-1][2..nx-1] — needs ZERO ghost halo cells!
    compute_interior(nx, ny, u, unew);

    // 4. Synchronize RDMA transfers & unpack incoming ghost strips
    MPI_Waitall(8, reqs, MPI_STATUSES_IGNORE);
    unpack_halos(nx, ny, u, recvbuf);

    // 5. Compute BOUNDARY ring [1] and [nx/ny] using fresh ghost halos
    compute_boundary(nx, ny, u, unew);
}`}
                steps={[
                  {
                    title: 'Pre-post MPI_Irecv before MPI_Isend',
                    lines: [6, 7, 8, 9, 10],
                    tag: 'Zero-Copy Ready',
                    explanation:
                      'Posting MPI_Irecv early ensures the Network Interface Controller (NIC) / MPI tag-matching queue already holds the destination buffer when Request-to-Send (RTS) or data arrives from neighbors, avoiding unexpected-message bounce copies.',
                  },
                  {
                    title: 'Pack edges & issue MPI_Isend',
                    lines: [11, 12, 13, 14, 15, 16],
                    tag: 'Async NIC Post',
                    explanation:
                      'Pack strided column edges into contiguous sendbuf slices, then submit Remote Direct Memory Access (RDMA) work requests via MPI_Isend. Do NOT touch sendbuf[..] until MPI_Waitall completes!',
                  },
                  {
                    title: 'Overlap window: compute_interior()',
                    lines: [17, 18],
                    tag: 'Latency Hiding',
                    explanation:
                      'Interior cells [2..ny-1][2..nx-1] only read neighbors inside our own rank. While the CPU/GPU computes interior flops, the NIC transfers ghost faces in the background.',
                  },
                  {
                    title: 'MPI_Waitall & boundary sweep',
                    lines: [20, 21, 22, 24, 25],
                    tag: 'Completion Barrier',
                    explanation:
                      'MPI_Waitall guarantees both recvbuf is populated AND sendbuf is safe to reuse next timestep. Finally, compute the 1-cell perimeter ring using the freshly arrived halos.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Staff Internals: The MPI Progress Engine & GPU-Direct RDMA (GDR)">
                  Wait—posting <code>MPI_Isend</code> does <em>not</em> guarantee background transfer if your MPI library relies on
                  software progress! Without an async progress thread (e.g., <code>MPICH_ASYNC_PROGRESS=1</code>) or hardware
                  tag-matching offload (Portals/OFI), Rendezvous CTS/data stalls until the CPU calls <code>MPI_Test</code> or{' '}
                  <code>MPI_Waitall</code>! On GPU nodes, pass device pointers directly to CUDA-aware MPI so{' '}
                  <strong>GPU-Direct RDMA (GDR)</strong> transfers halos NIC-to-HBM without staging through host CPU RAM.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the three-phase structure in the overlap code listing above:
              </p>
              <ul>
                <li>
                  <strong>Post early:</strong> Queue all <code>MPI_Irecv</code> and <code>MPI_Isend</code> descriptors
                  first, using <code>tag = d ^ 1</code> (assuming North=0, South=1, West=2, East=3) so my South send matches
                  my southern neighbor’s North receive cleanly with zero tag collisions.
                </li>
                <li>
                  <strong>Hide transfer latency:</strong> Immediately run <code>compute_interior()</code> on cells that do
                  not touch the ghost layer while the NIC moves halos asynchronously. Finish with <code>MPI_Waitall</code>{' '}
                  before computing boundary cells. For long-running timestep loops, switch to persistent requests (
                  <code>MPI_Recv_init</code> / <code>MPI_Send_init</code> + <code>MPI_Startall</code>) to amortize handle
                  setup cost.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Using MPI: Portable Parallel Programming with the Message-Passing Interface (3rd ed.)',
              authors: 'Gropp, W., Lusk, E., & Skjellum, A.',
              venue: 'MIT Press',
              year: 2014,
            },
          ],
        },
        {
          id: 'check-halo-overlap-decomp',
          title: 'Diagnostic Check: Ghost Halo Overlap & MPI Progress',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 9.1.2',
          fragments: 0,
          takeaway:
            'Effective halo overlap requires posting MPI_Irecv/MPI_Isend before interior work, keeping interior work free of halo dependencies, and ensuring async NIC/progress execution.',
          visual: (
            <CheckQuestion
              scenario="An engineer refactors a 3D stencil solver to use MPI_Irecv and MPI_Isend before computing the interior subdomain (which takes 4.0 ms), followed by MPI_Waitall and boundary cells (0.5 ms). Even though the 2.0 ms ghost halo transfer should hide behind 4.0 ms interior compute, profiling shows total step time is still 6.5 ms (4.0 + 2.0 + 0.5) with MPI_Waitall blocking for 2.0 ms."
              prompt="Which root cause explains why MPI_Waitall still stalls for the full 2.0 ms transfer time?"
              options={[
                {
                  id: 'a',
                  label: '3D block decomposition has a higher surface-to-volume ratio than 1D slab decomposition',
                  detail: '3D block decomposition has the LOWEST surface-to-volume ratio of the three.',
                },
                {
                  id: 'b',
                  label: 'MPI_Irecv cannot receive messages larger than the eager threshold',
                  detail: 'MPI_Irecv supports arbitrary Rendezvous sizes via non-blocking RTS/CTS.',
                },
                {
                  id: 'c',
                  label: 'The MPI transport lacks asynchronous progress (no background progress thread or hardware offload), so the Rendezvous CTS/RDMA transfer does not advance until the CPU enters MPI_Waitall',
                  detail: 'Calling MPI_Test periodically during interior chunks or enabling async progress (e.g., MPICH_ASYNC_PROGRESS=1 / hardware tag matching) restores overlap.',
                },
                {
                  id: 'd',
                  label: 'MPI_Waitall forces a global MPI_Barrier across MPI_COMM_WORLD',
                  detail: 'MPI_Waitall only waits for the local rank’s 8 point-to-point requests, not a global barrier.',
                },
              ]}
              correctId="c"
              explanation="Non-blocking MPI_Isend/MPI_Irecv only initiates descriptors; in many software MPI stacks (especially over Rendezvous), the state machine only polls the NIC and completes CTS/RDMA handshakes when the thread enters an MPI progress call (MPI_Test or MPI_Waitall). Without hardware Rendezvous offload or an async progress thread, all 2.0 ms of transfer gets deferred until MPI_Waitall!"
            />
          ),
          notes: (
            <>
              <p>
                Check the timing arithmetic in the scenario: total runtime is <code>4.0 + 2.0 + 0.5 = 6.5 ms</code>, meaning
                the 2.0 ms halo transfer and 4.0 ms interior computation ran <em>sequentially</em> despite calling{' '}
                <code>MPI_Irecv</code> and <code>MPI_Isend</code> before interior work!
              </p>
              <p>
                That signature—<code>MPI_Waitall</code> absorbing 100% of the network time—points straight to missing{' '}
                <strong>asynchronous progress</strong>: in software-polled MPI transports, Rendezvous CTS/RDMA handshakes wait
                until your CPU thread enters MPI. Production fixes either enable a background progress thread (
                <code>MPICH_ASYNC_PROGRESS=1</code> / <code>UCX_IB_ASYNC_EVENTS</code>) or slice{' '}
                <code>compute_interior()</code> into 4–8 cache tiles and call{' '}
                <code>MPI_Testall(8, reqs, &amp;flag, MPI_STATUSES_IGNORE)</code> between tiles to kick the progress engine.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
