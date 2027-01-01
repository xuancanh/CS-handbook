import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function TwoSidedVsOneSidedSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Bulk-Synchronous Two-Sided MPI_Send and MPI_Recv requiring global metadata matching against One-Sided RMA direct RDMA access into exposed windows"
    >
      <defs>
        <marker id="rma-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="rma-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Two-Sided BSP */}
      <rect x="12" y="10" width="388" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        A. Two-Sided BSP MPI (Send / Recv Matching)
      </text>
      <text x="28" y="48" fontSize="8.5" fill="var(--text-muted)">
        Target must know WHO, WHEN, and HOW MANY bytes beforehand
      </text>

      <rect x="28" y="64" width="144" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="100" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Rank 0 (Origin)
      </text>
      <text x="100" y="98" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--warn)">
        MPI_Send(target=?)
      </text>

      <rect x="240" y="64" width="144" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="312" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Rank 1 (Target)
      </text>
      <text x="312" y="98" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Must post MPI_Recv!
      </text>

      <line x1="172" y1="86" x2="236" y2="86" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#rma-arr-warn)" />

      <rect x="28" y="124" width="356" height="64" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="206" y="144" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Irregular AMR / Sparse Lookup Trap:
      </text>
      <text x="206" y="160" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        1) Global MPI_Alltoall just to exchange dynamic counts!
      </text>
      <text x="206" y="175" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        2) Tag-queue scan + BSP barrier stalls on slowest rank
      </text>

      {/* Right: One-Sided RMA */}
      <rect x="420" y="10" width="388" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. One-Sided RMA / PGAS (Decoupled Transfer + Sync)
      </text>
      <text x="436" y="48" fontSize="8.5" fill="var(--text-muted)">
        Origin reads/writes remote Window directly via RDMA NIC; target computes!
      </text>

      <rect x="436" y="64" width="144" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="508" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Rank 0 (Origin)
      </text>
      <text x="508" y="98" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        MPI_Put / Get / CAS
      </text>

      <rect x="648" y="64" width="144" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="720" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Rank 1 Window (NIC)
      </text>
      <text x="720" y="98" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        0 Recv calls! CPU free
      </text>

      <line x1="580" y1="86" x2="644" y2="86" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#rma-arr-ok)" />

      <rect x="436" y="124" width="356" height="64" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="614" y="144" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Zero Sender–Receiver Envelope Matching:
      </text>
      <text x="614" y="160" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Origin supplies (target_rank, disp, len); NIC handles DMA
      </text>
      <text x="614" y="175" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Synchronized only at Epoch boundaries (Fence / Flush / Quiet)
      </text>
    </svg>
  );
}

export const oneSidedRmaAndPgasModelsTopic: Topic = {
  id: 'one-sided-rma-and-pgas-models',
  number: '10.1',
  title: 'One-Sided RMA, Progress Engines & PGAS Memory Models',
  summary:
    'Understand why two-sided bulk-synchronous MPI breaks on irregular adaptive workloads, master one-sided RMA progress and memory-consistency invariants, and compare MPI-3 RMA, UPC++, OpenSHMEM, and NVSHMEM GPU-initiated transfers.',
  status: 'ready',
  sections: [
    {
      id: 'two-sided-limits-and-rma-invariants',
      number: '10.1.1',
      title: 'Limits of Two-Sided BSP MPI & One-Sided RMA Consistency Invariants',
      depth: 'concept',
      summary:
        'Contrast two-sided Send/Recv matching overhead against one-sided Remote Memory Access (RMA) access/exposure epochs, local vs. remote completion, and asynchronous progress engines.',
      prerequisites: [
        'Chapter 3 (parallel-07-pram-bsp-logp): BSP supersteps & synchronization barriers',
        'Chapter 9 (parallel-06-mpi-collectives): MPI Eager/Rendezvous matching & RDMA NICs',
      ],
      terms: [
        'One-Sided RMA (Remote Memory Access)',
        'Access Epoch vs. Exposure Epoch',
        'Local vs. Remote Completion',
        'Asynchronous Progress Engine',
      ],
      slides: [
        {
          id: 'why-two-sided-breaks-irregular',
          title: 'Why Two-Sided MPI_Send / Recv Breaks Under Irregular Workloads',
          subtitle: 'Hand-traceable 4-rank adaptive lookup vs. one-sided RDMA windows',
          tag: 'Concept & Basics · Section 10.1.1',
          fragments: 1,
          takeaway:
            'Two-sided MPI couples data transfer to receiver participation—forcing O(P) metadata Alltoall exchanges and BSP straggler barriers whenever communication partners are dynamic or sparse.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TwoSidedVsOneSidedSvg />
              <Fragment index={1}>
                <Callout kind="invariant" title="First-Principles Example: Distributed Hash-Table & AMR Refinement">
                  Imagine 4 ranks holding a partitioned hash table (1M keys) or Adaptive Mesh Refinement (AMR) tree.
                  Rank 0 dynamically hashes 3 keys and discovers it needs entries from Ranks 1 and 3—while Rank 2 needs
                  0 entries. Under <strong>two-sided MPI</strong>, Rank 1 and Rank 3 do not even know they must call{' '}
                  <code>MPI_Recv</code>! To avoid deadlock, every rank must first execute a global{' '}
                  <code>MPI_Alltoall</code> just to announce message counts (<MathFormula tex="O(P)" /> overhead + BSP
                  barrier). With <strong>one-sided RMA</strong>, Ranks 1 and 3 expose their hash buckets once in an{' '}
                  <code>MPI_Win</code>, and Rank 0 immediately issues <code>MPI_Get</code> directly over RDMA without
                  interrupting Ranks 1–3!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panels A and B of the diagram above. In <strong>Panel A (Two-Sided MPI)</strong>, Rank 1
                never knows in advance that Rank 0 wants 3 hash buckets, so every rank must first stop at a global{' '}
                <code>MPI_Alltoall</code> metadata exchange just to share send counts—adding <MathFormula tex="O(P)" />{' '}
                coordination latency and an implicit Bulk Synchronous Parallel (BSP) barrier before a single byte of data
                moves.
              </p>
              <p>
                In <strong>Panel B (One-Sided RDMA)</strong>, Ranks 1 and 3 publish their hash tables into an{' '}
                <code>MPI_Win</code> memory window once at setup. Rank 0 then reads remote entries directly via{' '}
                <code>MPI_Get</code> over the Network Interface Controller (NIC) while Ranks 1–3 keep computing with zero
                interruption—cleanly bridging regular dense grids (Chapters 5, 6, 9) to irregular adaptive workloads in
                Chapter 10.
              </p>
            </>
          ),
          references: [
            {
              label: 'MPI: A Message-Passing Interface Standard, Version 4.0 (Ch. 12: One-Sided Communications)',
              authors: 'MPI Forum',
              venue: 'University of Tennessee',
              year: 2021,
            },
          ],
        },
        {
          id: 'rma-epochs-completion-trace',
          title: 'Worked Trace: RMA Access Epochs & Local vs. Remote Completion',
          subtitle: 'Hand-tracing Origin Rank 0 → Target Rank 1 step by step to expose the MPI_Win_flush_local race trap',
          tag: 'Trace · Section 10.1.1',
          fragments: 0,
          takeaway:
            'One-sided RMA separates origin-buffer reuse (MPI_Win_flush_local) from target memory visibility (MPI_Win_flush / MPI_Win_unlock); reading target DRAM before remote flush is a silent data race.',
          visual: (
            <StateTrace
              title="Tracing MPI-3 RMA Consistency & Race Hazard (Origin Rank 0 → Target Rank 1)"
              columns={['Operation / State', 'Origin Buffer & NIC', 'Target Window & Consistency']}
              steps={[
                {
                  label: 'Win_lock(SHARED, 1)',
                  status: 'normal',
                  summary: 'Origin Rank 0 opens a passive-target Access Epoch on Rank 1 without Rank 1 calling any MPI function.',
                  state: {
                    'Origin Access Epoch': 'OPEN (SHARED lock on Rank 1)',
                    'Origin Local src_buf': 'Pinned [42, 99]',
                    'Target Rank 1 Window': 'Stale [0, 0] (NO read allowed yet)',
                  },
                },
                {
                  label: 'MPI_Put(src_buf → 1)',
                  status: 'normal',
                  summary: 'Non-blocking initiation: RMA op is queued. NEITHER src_buf reuse NOR target visibility is guaranteed yet!',
                  state: {
                    'Origin Access Epoch': 'Put in-flight / queued in UCX/IB',
                    'Origin Local src_buf': 'LOCKED (modifying src_buf = UB!)',
                    'Target Rank 1 Window': 'Indeterminate (partial DMA possible)',
                  },
                },
                {
                  label: 'Win_flush_local(1) [TRAP]',
                  status: 'fault',
                  summary: 'Local completion ONLY: src_buf can now be reused, BUT if Rank 1 reads its window now it triggers a DATA RACE!',
                  state: {
                    'Origin Access Epoch': 'Local DMA drained; NIC ACK pending',
                    'Origin Local src_buf': 'SAFE to overwrite on Rank 0',
                    'Target Rank 1 Window': 'RACE HAZARD if read now (bytes may still be on wire!)',
                  },
                },
                {
                  label: 'Win_flush(1) / Unlock',
                  status: 'ok',
                  summary: 'Remote completion: all preceding Put/Accumulate ops are globally visible in Rank 1’s window (provided async progress ran).',
                  state: {
                    'Origin Access Epoch': 'Remote RDMA ACK received',
                    'Origin Local src_buf': 'SAFE',
                    'Target Rank 1 Window': 'CONSISTENT [42, 99] (safe for Rank 1 read)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through all four rows of the state trace above carefully—notice the stark difference between Step 3
                and Step 4:
              </p>
              <ul>
                <li>
                  <strong>Step 1–2 (<code>Win_lock</code> + <code>MPI_Put</code>):</strong> Submitting <code>MPI_Put</code>{' '}
                  only enqueues a descriptor; Rank 0 cannot touch <code>src_buf</code> yet, and Rank 1 cannot read its
                  window.
                </li>
                <li>
                  <strong>Step 3 (<code>Win_flush_local</code> trap):</strong> The NIC finished copying{' '}
                  <code>[42, 99]</code> out of Rank 0’s memory, so Rank 0 can reuse <code>src_buf</code>—<em>but the
                  bytes may still be crossing InfiniBand switches!</em> Signaling Rank 1 here produces intermittent stale
                  reads.
                </li>
                <li>
                  <strong>Step 4 (<code>Win_flush</code>):</strong> Rank 0 waits for the remote RDMA acknowledgment,
                  making <code>[42, 99]</code> guaranteed visible inside Rank 1’s DRAM.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'rma-progress-and-consistency-invariants',
          title: 'Formal Theory: Progress Engines & One-Sided RMA Consistency Invariants',
          subtitle: 'The four rules governing Unified vs. Separate windows, atomics, and background RDMA progress',
          tag: 'Formal Theory · Section 10.1.1',
          fragments: 1,
          takeaway:
            'Safe RMA demands explicit remote epoch completion, conflict-free writes (exclusive locks or MPI_Accumulate), Unified vs. Separate window synchronization (MPI_Win_sync), and hardware/thread async progress.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="invariant" title="Four Non-Negotiable One-Sided RMA Invariants">
                <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.83rem' }}>
                  <li>
                    <strong>Local vs. Remote Completion:</strong> <code>MPI_Win_flush_local</code> /{' '}
                    <code>MPI_Rput</code>+<code>MPI_Wait</code> only free the <em>origin</em> buffer. Target DRAM
                    visibility requires <code>MPI_Win_flush</code>, <code>MPI_Win_unlock</code>, or{' '}
                    <code>MPI_Win_fence</code>.
                  </li>
                  <li>
                    <strong>Non-Conflicting Concurrent Writes:</strong> Two <code>MPI_Put</code>s (or a{' '}
                    <code>Put</code> + local store) targeting overlapping bytes in the same epoch are an{' '}
                    <strong>undefined data race</strong> unless serialized via <code>MPI_LOCK_EXCLUSIVE</code> or
                    ordered atomically via <code>MPI_Accumulate</code>.
                  </li>
                  <li>
                    <strong>Unified vs. Separate Memory Model:</strong> On cache-coherent RDMA (<code>MPI_WIN_UNIFIED</code>),
                    public and private windows alias; on non-coherent accelerators (<code>MPI_WIN_SEPARATE</code>),
                    an explicit <code>MPI_Win_sync</code> is required to reconcile private caches!
                  </li>
                  <li>
                    <strong>Asynchronous Progress Engine:</strong> Passive-target RMA fails to progress if the target
                    spends 100 ms in compute without entering MPI—unless hardware RDMA offload (<code>UCX</code> /{' '}
                    <code>IB</code>) or an async progress thread (<code>MPICH_ASYNC_PROGRESS=1</code>) is active!
                  </li>
                </ol>
              </Callout>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Signaling Protocol After Win_flush
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Wait: once Origin Rank 0 completes <code>MPI_Win_flush(1, win)</code>, how does Target Rank 1 know
                    data is ready without calling <code>MPI_Recv</code>? Rank 0 either issues a second ordered flag write
                    (<code>MPI_Put</code> / <code>MPI_Fetch_and_op</code> after <code>Win_flush</code>) or enters an
                    active-target <code>MPI_Win_fence</code> / lightweight barrier.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Review these four invariants together because breaking any single one causes silent memory corruption rather
                than clean crashes:
              </p>
              <ul>
                <li>
                  <strong>Ordering (Rule 1 + Notification):</strong> Always sequence{' '}
                  <code>MPI_Put(payload) → MPI_Win_flush() → flag update</code> so Target Rank 1 never polls a ready
                  flag whose payload DMA is still in flight.
                </li>
                <li>
                  <strong>Hardware Offload (Rule 3 + 4):</strong> Query <code>MPI_WIN_MODEL</code> at startup; if your
                  system reports <code>MPI_WIN_SEPARATE</code>, call <code>MPI_Win_sync</code> before local loads, and
                  confirm UCX/OFI hardware RDMA or <code>MPICH_ASYNC_PROGRESS=1</code> is enabled so target compute loops
                  never starve remote requests.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-rma-consistency',
          title: 'Diagnostic Check: Two-Sided Limits & RMA Epoch Completion',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 10.1.1',
          fragments: 0,
          takeaway:
            'Win_flush_local only guarantees origin-buffer reusability; remote visibility requires Win_flush / Win_unlock plus a progress engine when the target is busy computing.',
          visual: (
            <CheckQuestion
              scenario="An engineer replaces an irregular MPI_Alltoallv halo exchange with passive-target MPI-3 RMA: Rank 0 calls MPI_Win_lock(MPI_LOCK_SHARED, 1), MPI_Put(sendbuf → Rank 1), MPI_Win_flush_local(1), and immediately sets a flag notifying Rank 1 to read the data. Under load over InfiniBand, Rank 1 intermittently reads stale or half-written values."
              prompt="Why does Rank 1 observe torn/stale values even though MPI_Win_flush_local(1) returned before the notification?"
              options={[
                {
                  id: 'a',
                  label: 'MPI_LOCK_SHARED disables RDMA and forces Rank 1 to call MPI_Recv',
                  detail: 'Passive-target RMA never requires MPI_Recv; SHARED locks allow concurrent non-conflicting Puts.',
                },
                {
                  id: 'b',
                  label: 'MPI_Win_flush_local(1) only guarantees Rank 0 can safely overwrite sendbuf locally—bytes may still be buffered in the NIC/network; Rank 0 must call MPI_Win_flush(1) (or MPI_Win_unlock(1)) before signaling Rank 1',
                  detail: 'Remote completion (Win_flush) waits for the target NIC/memory acknowledgment, whereas flush_local only drains the local DMA copy.',
                },
                {
                  id: 'c',
                  label: 'MPI_Put cannot write into an MPI_Win allocated with MPI_Win_allocate',
                  detail: 'MPI_Win_allocate is specifically the preferred way to allocate symmetric RDMA-registered RMA memory.',
                },
                {
                  id: 'd',
                  label: 'Rank 0 should replace MPI_Put with MPI_Bcast inside the lock epoch',
                  detail: 'Collectives like MPI_Bcast are invalid ways to synchronize point-to-point passive RMA windows.',
                },
              ]}
              correctId="b"
              explanation="MPI-3 RMA separates local completion (MPI_Win_flush_local: origin buffer is free to reuse) from remote completion (MPI_Win_flush / MPI_Win_unlock: data has landed in the target window). Signaling Rank 1 after flush_local creates a classic RMA window race where Rank 1 reads before the RDMA write arrives or flushes from PCIe."
            />
          ),
          notes: (
            <>
              <p>
                Match this scenario back to Step 3 of the worked trace two slides earlier: calling{' '}
                <code>MPI_Win_flush_local(1)</code> only means the NIC is done reading <code>sendbuf</code> out of Rank
                0’s RAM—packets can still be crossing InfiniBand switches when Rank 0 flips the notification flag!
              </p>
              <p>
                Replacing <code>MPI_Win_flush_local(1)</code> with <code>MPI_Win_flush(1, win)</code> waits for the
                remote RDMA acknowledgment from Rank 1 before notifying. This exact missing-remote-flush bug is caught
                deterministically by runtime verifiers like <code>MUST</code> (covered in Section 10.2.2).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mpi3-pgas-and-nvshmem',
      number: '10.1.2',
      title: 'MPI-3 RMA, PGAS (UPC++, OpenSHMEM) & NVSHMEM GPU-Initiated Transfers',
      depth: 'mechanism',
      summary:
        'Implement passive-target MPI-3 RMA atomics, compare PGAS global pointers & RPC active messages (UPC++, OpenSHMEM), and eliminate GPU kernel-launch barriers with NVSHMEM IBGDA while avoiding PCIe doorbell storms.',
      prerequisites: ['Section 10.1.1 (One-Sided RMA Epochs & Progress Invariants)'],
      terms: [
        'MPI-3 RMA (Win_allocate / Accumulate / Flush)',
        'PGAS (UPC++ / OpenSHMEM)',
        'NVSHMEM & IBGDA (GPUDirect Async)',
        'GPU Doorbell Overhead',
      ],
      slides: [
        {
          id: 'mpi3-rma-vs-pgas-code',
          title: 'MPI-3 One-Sided RMA Walkthrough: Win_allocate, Lock_all & Fetch_and_op',
          subtitle: 'Claiming remote atomic slots and writing payloads without interrupting the target CPU',
          tag: 'Code Walkthrough · Section 10.1.2',
          fragments: 0,
          takeaway:
            'MPI_Win_allocate registers symmetric RDMA memory, MPI_Win_lock_all avoids per-call lock round trips, and MPI_Fetch_and_op + MPI_Win_flush executes lock-free remote queue appends in hardware.',
          visual: (
            <CodeWalkthrough
              title="MPI-3 Passive-Target RMA Lock-Free Counter & Window Update"
              filename="mpi3_rma_atomic.c"
              language="c"
              code={`// Allocate RDMA-ready symmetric memory directly via MPI_Win_allocate
int *win_mem;
MPI_Win win;
MPI_Win_allocate(sizeof(int) * N, sizeof(int), MPI_INFO_NULL, MPI_COMM_WORLD, &win_mem, &win);

// Open persistent passive-target epoch across all ranks (no target calls needed!)
MPI_Win_lock_all(MPI_MODE_NOCHECK, win);

int one = 1, prev_idx = 0;
// Atomic remote fetch-and-add on Rank 0's slot 0 -> returns old index!
MPI_Fetch_and_op(&one, &prev_idx, MPI_INT, /*target=*/0, /*disp=*/0, MPI_SUM, win);
MPI_Win_flush(0, win);  // Guarantees prev_idx is valid locally AND Rank 0 updated

// Write payload to claimed slot on Rank 0, then flush remotely
MPI_Put(&payload, 1, MPI_DOUBLE, /*target=*/0, prev_idx, 1, MPI_DOUBLE, win);
MPI_Win_flush(0, win);
MPI_Win_unlock_all(win);`}
              steps={[
                {
                  title: 'Allocate RDMA-pinned window memory',
                  lines: [2, 3, 4],
                  tag: 'Win_allocate',
                  explanation:
                    'MPI_Win_allocate lets the MPI/UCX runtime allocate contiguous, NIC-registered memory (or shared memory intra-node) for zero-copy Put/Get/Atomics.',
                },
                {
                  title: 'Open persistent lock_all passive epoch',
                  lines: [7],
                  tag: 'Passive Epoch',
                  explanation:
                    'MPI_Win_lock_all opens a shared access epoch to all ranks once per phase, avoiding per-transfer lock round-trips.',
                },
                {
                  title: 'Atomic Fetch_and_op + remote Win_flush',
                  lines: [11, 12],
                  tag: 'RMA Atomic',
                  explanation:
                    'Hardware InfiniBand/RoCE NIC atomics execute fetch-and-add on Rank 0 without interrupting Rank 0’s CPU; Win_flush ensures prev_idx is ready before using it.',
                },
                {
                  title: 'Write payload & flush before signaling',
                  lines: [15, 16, 17],
                  tag: 'Remote Completion',
                  explanation:
                    'MPI_Put writes directly into the claimed slot, and Win_flush guarantees Rank 0 memory holds the payload prior to barrier/unlock.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk down the 17 lines of C above step by step to see a lock-free distributed append without a single{' '}
                <code>MPI_Send</code> or <code>MPI_Recv</code>:
              </p>
              <ul>
                <li>
                  <strong>Lines 4 &amp; 7:</strong> <code>MPI_Win_allocate</code> pins RDMA-capable memory on every rank,
                  and <code>MPI_Win_lock_all(MPI_MODE_NOCHECK)</code> opens one long-lived shared epoch instead of paying
                  lock/unlock handshakes per item.
                </li>
                <li>
                  <strong>Lines 11–16:</strong> Notice the two separate <code>MPI_Win_flush(0, win)</code> barriers! The
                  first ensures <code>prev_idx</code> returned from the remote InfiniBand atomic fetch-and-add before
                  Rank 0 uses it as an array offset; the second ensures <code>payload</code> actually lands in Rank 0’s
                  slot before unlocking.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'pgas-openshmem-and-upcxx-rpc',
          title: 'PGAS Models: OpenSHMEM Symmetric Heap vs. UPC++ Futures & RPC',
          subtitle: 'Partitioned Global Address Space (PGAS) typed pointers and 1-RTT Active Messages for pointer-chasing',
          tag: 'Mechanism · Section 10.1.2',
          fragments: 1,
          takeaway:
            'PGAS frameworks expose remote memory as global pointers with ~1 μs RDMA overhead (OpenSHMEM) or composable Futures + 1-RTT Active Message RPCs (UPC++) that turn multi-hop pointer chasing into one round trip.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ borderColor: 'var(--accent)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    OpenSHMEM (Symmetric Heap RMA)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Every Processing Element (PE / rank) allocates identical virtual offsets via{' '}
                    <code>shmem_malloc()</code>. Calls like <code>shmem_put_nbi()</code> +{' '}
                    <code>shmem_quiet()</code> strip away MPI communicators, tags, and derived datatypes for ultra-low{' '}
                    <MathFormula tex="\alpha" /> latency (<MathFormula tex="\sim 1\,\mu\text{s}" />) on Cray Slingshot and
                    InfiniBand.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    UPC++ (Global Pointers, Futures &amp; RPC)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Wraps <code>(rank, addr)</code> inside typed <code>upcxx::global_ptr&lt;T&gt;</code>;{' '}
                    <code>upcxx::rget()</code> returns a composable <code>upcxx::future&lt;T&gt;</code>, and{' '}
                    <code>upcxx::rpc(target, fn, args)</code> ships a lightweight <strong>Active Message</strong> to
                    execute a pointer chase or hash insert directly on the owner node in 1 RTT!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Worked Latency Win: Linked-Bucket Insert in 1 RTT vs. 3 RTTs">
                  Suppose Rank 0 wants to insert key <code>k</code> into a chained hash bucket owned by Rank 1. Using raw
                  one-sided <code>Get</code>/<code>Put</code> requires: (1) fetch bucket head pointer (1 RTT), (2) acquire
                  remote CAS lock (1 RTT), (3) write new node + release (1 RTT) = <strong>3+ sequential round trips (~6–12 μs)</strong>.
                  With <code>upcxx::rpc(1, insert_fn, k, v)</code>, Rank 0 sends the key/value once and Rank 1 updates its
                  local bucket in L1 cache in <strong>1 RTT (~2 μs)</strong>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare both PGAS columns above against raw MPI-3 RMA on the previous slide. In <strong>OpenSHMEM</strong>,
                all ranks mirror offsets on a symmetric heap so remote writes compile straight to NIC RDMA offsets with
                zero envelope overhead. In <strong>UPC++</strong>, <code>global_ptr&lt;T&gt;</code> and futures let you
                pipeline hundreds of non-blocking reads cleanly, while Active Messages (<code>upcxx::rpc</code>) flip the
                paradigm whenever pointer-chasing would take multiple network round trips: instead of pulling data to the
                compute, ship a tiny lambda to the node holding the data!
              </p>
            </>
          ),
          references: [
            {
              label: 'UPC++: A High-Performance Communication Framework for Asynchronous Computation',
              authors: 'Bachan, J., Baden, S. B., Hofmeyr, S., Jacquelin, M., Kamil, A., et al.',
              venue: 'IEEE International Parallel and Distributed Processing Symposium (IPDPS)',
              year: 2019,
            },
          ],
        },
        {
          id: 'nvshmem-ibgda-and-doorbell',
          title: 'NVSHMEM GPU-Initiated Transfers & The PCIe Doorbell Overhead Trap',
          subtitle: 'Eliminating CPU stream-sync round trips via IBGDA—and why per-thread WQEs collapse throughput',
          tag: 'Internals & Scaling Wall · Section 10.1.2',
          fragments: 1,
          takeaway:
            'NVSHMEM lets GPU threads issue Put/Signal directly inside CUDA kernels via NVLink/IBGDA, eliminating ~15–40 μs CPU proxy round trips—but calls MUST be warp/CTA-coalesced to avoid PCIe MMIO doorbell saturation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SequenceDiagram
                title="Fine-Grained GPU Halo/Token Sync: CPU-MPI Proxy vs. NVSHMEM IBGDA"
                actors={[
                  { id: 'gpu', label: 'GPU SM / Warp', sublabel: 'CUDA Kernel' },
                  { id: 'cpu', label: 'Host CPU Proxy', sublabel: 'Launch + Sync' },
                  { id: 'nic', label: 'NVLink / IB NIC', sublabel: 'RDMA / IBGDA' },
                ]}
                steps={[
                  {
                    from: 'gpu',
                    to: 'cpu',
                    label: 'Legacy Path: cudaStreamSynchronize() to CPU',
                    detail: 'GPU kernel must terminate and notify host CPU before MPI_Isend can even be called.',
                    cost: '~8–15 μs',
                    kind: 'fault',
                  },
                  {
                    from: 'cpu',
                    to: 'nic',
                    label: 'Legacy Path: CPU rings NIC WQE + relaunches GPU',
                    detail: 'CPU posts MPI_Isend, waits/polls, and submits next CUDA kernel launch (~19–40 μs total overhead per step!).',
                    cost: '+11–25 μs',
                    kind: 'fault',
                  },
                  {
                    from: 'gpu',
                    to: 'nic',
                    label: 'NVSHMEM IBGDA: nvshmemx_putmem_signal_warp()',
                    detail: 'Single warp leader writes 1 coalesced Work Queue Element (WQE) + PCIe doorbell directly from GPU SM to NIC/NVLink—ZERO CPU involvement!',
                    cost: '~2.4 μs',
                    kind: 'return',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="GPU Doorbell Overhead & WQE Contention">
                  In <strong>NVSHMEM</strong>, every <code>nvshmem_malloc()</code> allocates a symmetric slice on every
                  GPU’s HBM mapped across <code>NVLink</code> (load/store) and <code>InfiniBand GPUDirect Async (IBGDA)</code>.
                  However, if <strong>1,024 CUDA threads</strong> inside a block each call <code>nvshmem_int_p()</code>{' '}
                  independently, they emit 1,024 separate PCIe MMIO 64-bit doorbell writes and serialize on NIC Queue Pair
                  (QP) locks—collapsing bandwidth! Production kernels always use{' '}
                  <strong>warp- or CTA-collective calls</strong> (<code>nvshmemx_putmem_nbi_warp</code> /{' '}
                  <code>_block</code>) so 1 leader thread issues 1 large WQE for the entire tile.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the red fault path against the green return path in the sequence diagram above. In legacy GPU
                pipelines, a kernel must stop (<code>cudaStreamSynchronize</code>, ~8–15 µs), notify the host CPU to post{' '}
                <code>MPI_Isend</code>, and relaunch the next GPU kernel (+11–25 µs)—turning sub-millisecond MoE token
                hops into CPU launch stalls!
              </p>
              <p>
                <strong>NVSHMEM</strong> removes the CPU entirely: intra-node, <code>nvshmem_put</code> compiles to a
                direct GPU global store (<code>STG</code>) across NVLink; inter-node via <strong>IBGDA</strong>, a single
                warp leader writes one Work Queue Element (WQE) and rings the ConnectX-7/8 InfiniBand doorbell straight
                from GPU memory (~2.4 µs), avoiding per-thread doorbell storms.
              </p>
            </>
          ),
          references: [
            {
              label: 'NVSHMEM: GPU-Initiated OpenSHMEM & InfiniBand GPUDirect Async (IBGDA)',
              authors: 'NVIDIA Corporation',
              venue: 'NVIDIA Technical Documentation & Developer Blog',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-pgas-and-nvshmem',
          title: 'Diagnostic Check: PGAS RPC vs. MPI RMA & NVSHMEM Doorbell Coalescing',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 10.1.2',
          fragments: 0,
          takeaway:
            'Moving fine-grained irregular GPU communication into warp-coalesced NVSHMEM IBGDA eliminates CPU launch latency while preventing per-thread PCIe doorbell storms.',
          visual: (
            <CheckQuestion
              scenario="A Mixture-of-Experts (MoE) inference kernel dispatches small 1 KiB token embeddings across 32 GPUs on 4 nodes. Switching from CPU-synchronized NCCL/MPI to per-thread nvshmem_float_put() inside the CUDA kernel improves small-batch latency slightly, but profiling reveals PCIe MMIO stalls and NIC Queue Pair contention when 256 threads per block each push 4-byte floats."
              prompt="Which fix unlocks peak NVSHMEM IBGDA throughput for these 1 KiB token transfers?"
              options={[
                {
                  id: 'a',
                  label: 'Replace per-thread scalar puts with warp- or block-coalesced nvshmemx_putmem_nbi_warp() / _block() plus IBGDA per-warp Queue Pairs so 1 leader thread issues 1 contiguous WQE + doorbell per token',
                  detail: 'Coalescing reduces PCIe MMIO doorbell writes by 32×–256× and lets RDMA stream 1 KiB contiguously.',
                },
                {
                  id: 'b',
                  label: 'Insert cudaDeviceSynchronize() after every 4-byte float put on the GPU',
                  detail: 'Host synchronization re-introduces the 15–40 μs CPU round-trip barrier that NVSHMEM was meant to avoid.',
                },
                {
                  id: 'c',
                  label: 'Switch from NVSHMEM to two-sided MPI_Alltoall with 1-byte tags',
                  detail: 'Two-sided CPU MPI adds host launch latency and tag matching per step.',
                },
                {
                  id: 'd',
                  label: 'Disable GPUDirect RDMA so token puts bounce through host pinned memory first',
                  detail: 'Host bouncing doubles PCIe traversals and stalls on CPU memory copies.',
                },
              ]}
              correctId="a"
              explanation="Each per-thread scalar nvshmem_float_put() across nodes attempts to post a separate InfiniBand Work Queue Element (WQE) and ring a PCIe MMIO doorbell—serializing 256 threads on QP locks and PCIe writes. Using warp- or CTA-level collective puts (nvshmemx_putmem_nbi_warp / _block) packs the 1 KiB token into a single RDMA descriptor and cuts doorbell traffic 32×–256×."
            />
          ),
          notes: (
            <>
              <p>
                Re-read the two bottlenecks side by side to lock in the hardware mental model: calling scalar{' '}
                <code>nvshmem_float_put()</code> from 256 threads per block turns one 1 KiB token transfer into 256 tiny
                PCIe MMIO doorbell writes hammering the same NIC Queue Pair lock.
              </p>
              <p>
                Switching to warp-coalesced <code>nvshmemx_putmem_nbi_warp()</code> elects one leader lane to post a
                single contiguous 1 KiB WQE over IBGDA—the exact pattern behind 2024–2026 fused Mixture-of-Experts (MoE)
                All-to-All and disaggregated LLM KV-cache kernels.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
