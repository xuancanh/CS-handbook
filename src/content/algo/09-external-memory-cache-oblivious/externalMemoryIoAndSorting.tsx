import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function MemoryHierarchyGapSvg() {
  return (
    <svg
      viewBox="0 0 840 216"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Central Processing Unit cache, Dynamic Random-Access Memory, and Non-Volatile Memory Express Solid-State Drive block transfer sizes and latencies"
    >
      <defs>
        <marker
          id="algo9-hier-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="200"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Physical Memory Hierarchy: Every Boundary Moves Contiguous B-Byte Blocks, Never Single Words
      </text>

      {[
        {
          title: 'L1 / L2 / Last-Level Cache (LLC)',
          cap: '32 KiB – 64 MiB',
          blk: 'B = 64 B cache line',
          lat: '~1 – 15 ns',
          tone: 'ok',
        },
        {
          title: 'Main Memory (DRAM)',
          cap: '16 GiB – 512 GiB',
          blk: 'B = 64 B / 4 KiB page',
          lat: '~80 – 100 ns',
          tone: 'accent',
        },
        {
          title: 'NVMe Solid-State Drive (SSD)',
          cap: '1 TB – 64 TB (SSD)',
          blk: 'B = 4 KiB – 128 KiB',
          lat: '~50 – 150 µs',
          tone: 'warn',
        },
      ].map((tier, idx) => {
        const x = 24 + idx * 270;
        const color = `var(--${tier.tone})`;
        const soft = `var(--${tier.tone}-soft)`;
        const border = `var(--${tier.tone}-border)`;
        return (
          <g key={tier.title}>
            <rect x={x} y="48" width="246" height="106" rx="8" fill={soft} stroke={border} strokeWidth="1.5" />
            <text x={x + 123} y="70" textAnchor="middle" fontSize="10.4" fontWeight="700" fill={color}>
              {tier.title}
            </text>
            <rect x={x + 14} y="82" width="218" height="24" rx="5" fill="var(--bg-elevated)" stroke={border} />
            <text x={x + 123} y="98" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {tier.blk}
            </text>
            <text x={x + 123} y="123" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Capacity M: {tier.cap}
            </text>
            <text x={x + 123} y="141" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              Miss latency: {tier.lat}
            </text>
            {idx < 2 && (
              <line
                x1={x + 246}
                y1="101"
                x2={x + 266}
                y2="101"
                stroke="var(--accent)"
                strokeWidth="2"
                markerEnd="url(#algo9-hier-arr)"
              />
            )}
          </g>
        );
      })}

      <rect x="24" y="166" width="792" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="184" textAnchor="middle" fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1,000×–100,000× latency cliff: sequential scan amortizes B items/block; unaligned pointer chasing wastes B−1 items!
      </text>
    </svg>
  );
}

function AggarwalVitterModelSvg() {
  return (
    <svg
      viewBox="0 0 840 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Aggarwal-Vitter (M, B) external-memory model transferring B-item blocks between N-item slow disk and M-item fast internal memory"
    >
      <defs>
        <marker
          id="algo9-av-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="198"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Aggarwal–Vitter (M, B) External-Memory Input/Output (I/O) Model (1988)
      </text>

      {/* External storage */}
      <rect x="26" y="50" width="290" height="114" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="171" y="72" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Slow External Storage (Size N ≫ M)
      </text>
      <text x="171" y="90" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Partitioned into ⌈N / B⌉ blocks of B records
      </text>
      {[0, 1, 2, 3].map((b) => (
        <g key={`blk-${b}`}>
          <rect x={42 + b * 66} y="106" width="58" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.3" />
          <text x={71 + b * 66} y="128" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            B rec
          </text>
        </g>
      ))}

      {/* Transfer bridge */}
      <line x1="316" y1="107" x2="404" y2="107" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#algo9-av-arr)" />
      <rect x="322" y="72" width="76" height="24" rx="12" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="360" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1 I/O = B
      </text>

      {/* Internal Memory M */}
      <rect x="410" y="50" width="220" height="114" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="520" y="72" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Fast Memory (Size M)
      </text>
      <text x="520" y="90" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Holds M / B resident blocks
      </text>
      <rect x="426" y="106" width="188" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="520" y="128" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0 I/O random access inside M
      </text>

      {/* CPU */}
      <line x1="630" y1="107" x2="664" y2="107" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo9-av-arr)" />
      <rect x="670" y="50" width="144" height="114" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="742" y="74" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Central Processing
      </text>
      <text x="742" y="88" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Unit (CPU) Registers
      </text>
      <text x="742" y="102" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Comparisons &amp;
      </text>
      <text x="742" y="118" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        arithmetic: FREE
      </text>
      <text x="742" y="142" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Count ONLY I/Os!
      </text>

      <text x="420" y="188" textAnchor="middle" fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Core Primitives: scan(N) = Θ(N / B)  ·  search(N) = Θ(log_B N)  ·  sort(N) = Θ((N / B) log_{'{M/B}'}(N / B))
      </text>
    </svg>
  );
}

function KWayMergeSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Two-phase k-way external merge sort creating N/M sorted runs then merging k equals M/B minus 1 runs using M/B memory blocks"
    >
      <defs>
        <marker
          id="algo9-kw-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        k-Way External Merge Sort: Phase 1 (Sorted Runs) → Phase 2 (k = M/B − 1 Merge Pass)
      </text>

      {/* Phase 1 */}
      <rect x="24" y="46" width="246" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="147" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Phase 1: Run Generation
      </text>
      <text x="147" y="86" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Read M records → sort → flush
      </text>
      {[0, 1, 2].map((r) => (
        <rect
          key={`run-${r}`}
          x="42"
          y={98 + r * 26}
          width="210"
          height="20"
          rx="4"
          fill="var(--bg-elevated)"
          stroke="var(--accent)"
        />
      ))}
      <text x="147" y="112" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Run 1 (M sorted items)
      </text>
      <text x="147" y="138" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Run 2 (M sorted items)
      </text>
      <text x="147" y="164" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        ... Run N/M (2·N/B I/Os)
      </text>

      <line x1="270" y1="120" x2="306" y2="120" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo9-kw-arr)" />

      {/* Phase 2 Memory Layout */}
      <rect x="312" y="46" width="504" height="148" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="564" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Phase 2: Multi-Way Merge inside M / B Memory Blocks
      </text>

      {[0, 1, 2].map((i) => (
        <g key={`inb-${i}`}>
          <rect x={330 + i * 110} y="84" width="98" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
          <text x={379 + i * 110} y="103" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            In Buf {i + 1}
          </text>
          <text x={379 + i * 110} y="119" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            1 block (B)
          </text>
        </g>
      ))}
      <rect x="660" y="84" width="138" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="729" y="103" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1 Out Buf (B)
      </text>
      <text x="729" y="119" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        flushes when full
      </text>

      <rect x="330" y="142" width="468" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="564" y="165" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        k = M/B − 1 Input Buffers + Tournament Min-Heap ⇒ ⌈log_k(N/M)⌉ Passes!
      </text>
    </svg>
  );
}

function PageCacheVsDirectIoSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of buffered I/O copying blocks twice through the Operating System page cache versus Direct Input/Output (O_DIRECT) streaming into user merge buffers"
    >
      <defs>
        <marker
          id="algo9-dio-bad"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="algo9-dio-ok"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Operating System (OS) Page Cache Double-Buffering vs. Direct Input/Output (O_DIRECT)
      </text>

      {/* Left: Buffered I/O */}
      <rect x="24" y="46" width="388" height="148" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="218" y="67" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. Buffered read()/write() via OS Page Cache
      </text>

      <rect x="40" y="84" width="96" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="88" y="104" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        NVMe SSD
      </text>
      <text x="88" y="120" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Block storage
      </text>

      <line x1="136" y1="107" x2="162" y2="107" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#algo9-dio-bad)" />

      <rect x="168" y="84" width="110" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="223" y="104" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        OS Page Cache
      </text>
      <text x="223" y="120" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Copy #1 (kernel)
      </text>

      <line x1="278" y1="107" x2="304" y2="107" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#algo9-dio-bad)" />

      <rect x="310" y="84" width="88" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="354" y="104" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        User M
      </text>
      <text x="354" y="120" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Copy #2
      </text>

      <text x="218" y="160" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2× RAM + LRU cache thrashing + writeback stalls
      </text>

      {/* Right: O_DIRECT */}
      <rect x="428" y="46" width="388" height="148" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="622" y="67" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. O_DIRECT + User-Space Double-Buffered Pool
      </text>

      <rect x="446" y="84" width="100" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="496" y="104" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        NVMe SSD
      </text>
      <text x="496" y="120" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        4 KiB aligned
      </text>

      <line x1="546" y1="107" x2="640" y2="107" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#algo9-dio-ok)" />
      <rect x="552" y="79" width="82" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="593" y="93" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Direct DMA
      </text>

      <rect x="646" y="84" width="152" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="722" y="104" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        User Buffer Pool (M)
      </text>
      <text x="722" y="120" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Buf A compute || Buf B I/O
      </text>

      <text x="622" y="160" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1× RAM footprint · deterministic io_uring / async DMA overlap
      </text>
    </svg>
  );
}

const REPLACEMENT_SELECTION_CODE = `import heapq

def replacement_selection_runs(stream, M):
    # Maintain one M-slot min-heap divided into active (run_id = cur)
    # and frozen next-run items (run_id = cur + 1) via tuple ordering.
    cur_run = 0
    heap = []
    for key in stream:
        heap.append((cur_run, key))
        if len(heap) == M:
            break
    heapq.heapify(heap)

    runs = [[]]
    for next_key in stream:
        run_id, min_key = heapq.heappop(heap)
        if run_id != cur_run:
            cur_run = run_id
            runs.append([])
        runs[-1].append(min_key)
        # Keys smaller than min_key cannot join cur_run: freeze into cur_run + 1
        target_run = cur_run if next_key >= min_key else cur_run + 1
        heapq.heappush(heap, (target_run, next_key))

    while heap:
        run_id, min_key = heapq.heappop(heap)
        if run_id != cur_run:
            cur_run = run_id
            runs.append([])
        runs[-1].append(min_key)
    return runs`;

export const externalMemoryIoAndSortingTopic: Topic = {
  id: 'external-memory-io-model-and-sorting',
  number: '11.1',
  title: 'The (M, B) External-Memory Model & Multi-Way Sorting',
  summary:
    'Why the unit-cost Random-Access Machine (RAM) model breaks on large datasets, Aggarwal–Vitter (M, B) Input/Output (I/O) lower bounds, Replacement Selection (2M expected runs), k-way External Merge Sort, and OS Page Cache vs. Direct I/O.',
  status: 'ready',
  sections: [
    {
      id: 'aggarwal-vitter-io-model',
      number: '11.1.1',
      title: 'The Aggarwal–Vitter (M, B) External-Memory I/O Model',
      depth: 'concept',
      summary:
        'Replacing the flat unit-cost Random-Access Machine (RAM) assumption with block transfers of size B between external storage and an M-item fast memory.',
      prerequisites: ['Chapter 2 (algo-01-amortized: Asymptotic bounds & recurrences)'],
      terms: [
        'External-Memory (M, B) Model',
        'Spatial Locality & Block Transfer',
        'External Sorting Lower Bound',
      ],
      slides: [
        {
          id: 'ram-model-breakdown-hierarchy',
          title: 'Why the Random-Access Machine (RAM) Model Breaks Beyond Cache',
          subtitle:
            'Hardware always moves contiguous blocks of size B—turning unaligned random access into an O(B)-fold Input/Output (I/O) penalty',
          tag: 'Concept · Memory Hierarchy',
          fragments: 2,
          takeaway:
            'Because every cache and storage boundary transfers contiguous blocks of size B, sequential scans cost Θ(N/B) transfers while random pointer chasing degrades to Θ(N) transfers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--accent-border)',
                  background: 'var(--bg-subtle)',
                  padding: '0.55rem 0.75rem',
                }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                  Why Jumping Randomly in a 100 GB File Is 1,000× Slower Than Scanning
                </div>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  Imagine a library warehouse storing 100 GB of books in crates of <strong>B</strong> books each. To
                  grab one random book, the forklift still hauls an entire crate and ignores the other{' '}
                  <strong>B − 1</strong> books. Reading a shelf straight through keeps every book in the crate.
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '0.45rem',
                    fontSize: '0.76rem',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  <div style={{ minWidth: 0, padding: '0.32rem 0.48rem', borderRadius: 6, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                    <strong>N</strong> = total items (ex: <strong>1,000</strong>)
                  </div>
                  <div style={{ minWidth: 0, padding: '0.32rem 0.48rem', borderRadius: 6, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                    <strong>M</strong> = fast memory (ex: <strong>100</strong>)
                  </div>
                  <div style={{ minWidth: 0, padding: '0.32rem 0.48rem', borderRadius: 6, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                    <strong>B</strong> = block size (ex: <strong>10</strong>/crate)
                  </div>
                  <div style={{ minWidth: 0, padding: '0.32rem 0.48rem', borderRadius: 6, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                    <strong>1 I/O</strong> = move 1 block of B
                  </div>
                  <div style={{ minWidth: 0, padding: '0.32rem 0.48rem', borderRadius: 6, background: 'var(--ok-soft)', border: '1px solid var(--ok-border)', color: 'var(--ok)' }}>
                    <strong>scan(N)</strong> = N/B = <strong>100 I/Os</strong>
                  </div>
                  <div style={{ minWidth: 0, padding: '0.32rem 0.48rem', borderRadius: 6, background: 'var(--accent-soft)', border: '1px solid var(--accent-border)', color: 'var(--accent)' }}>
                    <strong>sort(N)</strong> = (N/B)log<sub>M/B</sub>(N/B) = <strong>200</strong>
                  </div>
                </div>
              </div>
              <MemoryHierarchyGapSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Sequential Scan: scan(N) = ⌈N / B⌉ I/Os
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Reading <MathFormula tex="N" /> contiguous elements amortizes every single block fetch across all{' '}
                      <MathFormula tex="B" /> words inside that cache line or Solid-State Drive (SSD) page—exploiting{' '}
                      <strong>spatial locality</strong> and hardware prefetching.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Random Pointer Chasing: Θ(N) I/Os
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Traversing a heap-allocated linked list or unbalanced binary tree when{' '}
                      <MathFormula tex="N \gg M" /> forces a full <MathFormula tex="B" />-byte block load per pointer
                      hop, discarding <MathFormula tex="B - 1" /> neighboring items on every step.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Introductory algorithms courses pretend every memory read costs one unit of time, whether it hits a
                register or a disk drive. That shortcut breaks completely once your dataset exceeds fast memory. Think
                of a warehouse storing books inside crates of size <MathFormula tex="B" />: fetching one random book
                still dispatches the forklift for the entire crate, wasting <MathFormula tex="B - 1" /> neighbors, while
                reading straight down a shelf uses every single item you paid to carry.
              </p>
              <p>
                Follow the hierarchy diagram from left to right. Every boundary—CPU cache lines (64 B), memory pages
                (4 KiB), and NVMe SSD blocks (4–128 KiB)—moves contiguous chunks, and miss latency jumps by up to
                100,000×. Plugging tiny numbers into the cheat sheet shows the payoff: with{' '}
                <MathFormula tex="N = 1{,}000" />, <MathFormula tex="M = 100" />, and <MathFormula tex="B = 10" />, a
                sequential scan needs only 100 block transfers (I/Os), and optimal sorting needs roughly{' '}
                <MathFormula tex="(N/B)\log_{M/B}(N/B) = 100 \cdot \log_{10}(100) = 200" /> I/Os.
              </p>
              <Callout kind="invariant" title="Uniform Cost vs. Block I/O Cost">
                An <MathFormula tex="O(N \log N)" /> algorithm with <MathFormula tex="\Theta(N \log N)" /> random jumps
                on disk can run <strong>orders of magnitude slower</strong> than an{' '}
                <MathFormula tex="O(N \log N)" /> algorithm that streams in <MathFormula tex="\Theta(N/B)" /> blocks.
                Next, we formalize this picture as the Aggarwal–Vitter <MathFormula tex="(M, B)" /> model.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Input/Output Complexity of Sorting and Related Problems',
              authors: 'Aggarwal, A. & Vitter, J. S.',
              venue: 'Communications of the ACM, 31(9), pp. 1116–1127',
              year: 1988,
            },
          ],
        },
        {
          id: 'aggarwal-vitter-mb-model',
          title: 'The Aggarwal–Vitter (M, B) Model & External Sorting Lower Bound',
          subtitle:
            'Counting block transfers between N-item external storage and M-item memory proves sort(N) = Θ((N/B) log_{M/B}(N/B))',
          tag: 'Concept · I/O Complexity',
          fragments: 2,
          takeaway:
            'In the (M, B) model, sorting N records requires Ω((N/B) log_{M/B}(N/B)) block I/Os—replacing base-2 binary logarithm with base-(M/B) multi-way fan-in.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <AggarwalVitterModelSvg />
              <Derivation
                title="Aggarwal–Vitter Comparison Sorting Lower Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Count initial distinguishable permutations',
                    tex: '\\text{Assuming each input block of size } B \\text{ is internally sorted: } \\frac{N!}{(B!)^{N/B}} \\text{ orderings}',
                    note: 'Total permutations are N!, factored by (B!)^{N/B} internal block orders already free to read.',
                  },
                  {
                    label: 'Bound information gained per B-element block I/O',
                    tex: '\\text{Each block read reveals at most } \\binom{M}{B} \\text{ interleavings with } M-B \\text{ resident keys}',
                    note: 'Under the indivisible-record comparison model, 1 block I/O multiplies distinguishable outcomes by at most C(M, B).',
                  },
                  {
                    label: 'Solve for minimum block transfers T',
                    tex: '\\binom{M}{B}^T \\ge \\frac{N!}{(B!)^{N/B}} \\implies T = \\Omega\\!\\left(\\frac{N}{B} \\log_{M/B}\\!\\frac{N}{B}\\right)',
                    note: 'Taking log₂ and applying Stirling’s approximation yields log₂(N/B) / log₂(M/B) = log_{M/B}(N/B) passes.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Search Bound: Θ(log_B N)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <MathFormula tex="B" />-ary search tree (B-tree) packs <MathFormula tex="\Theta(B)" /> keys per
                      node block, cutting search depth from <MathFormula tex="\log_2 N" /> to{' '}
                      <MathFormula tex="\log_B N" /> I/Os.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Permute Bound: Θ(min{'{'}N, sort(N){'}'})
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Arbitrary permutation either scatters one record per I/O (<MathFormula tex="N" />) or tags items
                      with destination addresses and sorts (<MathFormula tex="\text{sort}(N)" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                The Aggarwal–Vitter model deliberately simplifies hardware to highlight the true bottleneck. Because CPU
                comparisons take nanoseconds while storage transfers take tens of microseconds, the model treats all
                computation inside fast memory <MathFormula tex="M" /> as free and counts <em>only</em> how many{' '}
                <MathFormula tex="B" />-item blocks cross the wire between slow storage and <MathFormula tex="M" />.
              </p>
              <p>
                Walk through the three derivation steps above to see why sorting cannot beat{' '}
                <MathFormula tex="\Theta((N/B)\log_{M/B}(N/B))" />. Step 1 counts all distinguishable input orderings
                after assuming each block arrives pre-sorted. Step 2 bounds how many outcomes a single block read can
                separate when merged with the <MathFormula tex="M - B" /> records already sitting in memory. Step 3
                takes base-2 logarithms and simplifies with Stirling’s approximation, turning the familiar binary{' '}
                <MathFormula tex="\log_2" /> into the much flatter <MathFormula tex="\log_{M/B}" />.
              </p>
              <p>
                That base change is enormous in practice. If <MathFormula tex="M = 4\text{ GiB}" /> and{' '}
                <MathFormula tex="B = 64\text{ KiB}" />, then <MathFormula tex="M/B = 65{,}536" />—so sorting{' '}
                <MathFormula tex="4\text{ TiB}" /> (<MathFormula tex="N/B \approx 6.7 \times 10^7" /> blocks) needs{' '}
                <MathFormula tex="\log_{65536}(6.7 \times 10^7) &lt; 2" /> merge passes! Meanwhile, B-trees match the{' '}
                <MathFormula tex="\log_B N" /> search bound, and arbitrary permutations either touch{' '}
                <MathFormula tex="N" /> random blocks or tag and sort items in <MathFormula tex="\text{sort}(N)" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Input/Output Complexity of Sorting and Related Problems',
              authors: 'Aggarwal, A. & Vitter, J. S.',
              venue: 'Communications of the ACM, 31(9), pp. 1116–1127',
              year: 1988,
            },
          ],
        },
        {
          id: 'check-mb-io-bound',
          title: 'Diagnostic Check: External-Memory (M, B) Cost Scaling',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 11.1.1',
          fragments: 0,
          takeaway:
            'Contiguous block scans scale as Θ(N/B), external sorting scales as Θ((N/B) log_{M/B}(N/B)), and unaligned pointer chasing collapses to Θ(N) I/Os.',
          visual: (
            <CheckQuestion
              scenario="A batch pipeline processes N = 10¹⁰ records on an NVMe Solid-State Drive (SSD) with fast memory capacity M = 10⁷ records and transfer block size B = 10³ records (so M/B = 10⁴)."
              prompt="How do sequential scan, optimal external sorting, and linked-list pointer chasing scale in block Input/Output (I/O) transfers?"
              options={[
                {
                  id: 'a',
                  label: 'Sort costs Θ((N/B) log_{M/B}(N/B)), scan costs Θ(N/B), chasing stalls at Θ(N)',
                  detail: 'Sequential passes amortize B records per block; random jumps miss every hop.',
                },
                {
                  id: 'b',
                  label: 'Sort costs Θ((N/B) log₂ N), scan costs Θ(N), chasing stalls at Θ(N log₂ N)',
                  detail: 'Binary comparison trees force log₂ N disk passes regardless of M/B.',
                },
                {
                  id: 'c',
                  label: 'Sort costs Θ(N log₂(N/M)), scan costs Θ(N/M), chasing stalls at Θ(log_B N)',
                  detail: 'Memory capacity M replaces block size B as the denominator of scans.',
                },
                {
                  id: 'd',
                  label: 'Sort costs Θ(N/B), scan costs Θ(1), chasing stalls at Θ((N/B) log_B N)',
                  detail: 'Sorting requires only a single linear pass once blocks align with pages.',
                },
              ]}
              correctId="a"
              explanation="In the Aggarwal–Vitter (M, B) model, reading N contiguous items touches Θ(N/B) blocks, sorting requires Θ((N/B) log_{M/B}(N/B)) block transfers (here only ~10⁷ I/Os per pass and ⌈log_{10000}(1000)⌉ = 1 merge pass), while unaligned random pointer chasing triggers up to 1 full block transfer per record—Θ(N) = 10¹⁰ I/Os."
            />
          ),
          notes: (
            <p>
              Before picking an option, compare how many useful records come back from each single block fetch across
              all three access patterns: reading neighbors straight down a file, sorting through{' '}
              <MathFormula tex="M/B" /> memory blocks, and hopping to an arbitrary next pointer in RAM-less storage.
            </p>
          ),
        },
      ],
    },
    {
      id: 'kway-merge-replacement-direct-io',
      number: '11.1.2',
      title: 'Replacement Selection, k-Way Merge Sort & OS Page Cache vs. Direct I/O',
      depth: 'mechanism',
      summary:
        'Matching the Aggarwal–Vitter sorting bound via k = M/B − 1 multi-way merging, doubling initial runs via Replacement Selection, and bypassing OS page-cache double buffering with O_DIRECT.',
      prerequisites: ['Section 11.1.1 (Aggarwal–Vitter (M, B) I/O model)'],
      terms: [
        'k-Way External Merge Sort',
        'Replacement Selection (Snowplow)',
        'Direct Input/Output (O_DIRECT)',
        'Double Buffering',
      ],
      slides: [
        {
          id: 'k-way-external-merge-sort',
          title: 'k-Way External Merge Sort: Maximizing Fan-In k = M/B − 1',
          subtitle:
            'Dedicated input/output block buffers inside Random-Access Memory (RAM) shrink Input/Output (I/O) merge passes from log₂(N/M) to log_{M/B}(N/M)',
          tag: 'Mechanism · External Sorting',
          fragments: 2,
          takeaway:
            'Allocating k = M/B − 1 single-block input buffers and 1 output block buffer reduces merge depth to ⌈log_k(N/M)⌉, matching the optimal Θ((N/B) log_{M/B}(N/B)) I/O bound.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--ok-border)',
                  background: 'var(--bg-subtle)',
                  padding: '0.45rem 0.7rem',
                  fontSize: '0.79rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Plain-English Fan-In Intuition:</strong> If fast memory holds{' '}
                <strong className="mono">M = 10</strong> blocks of size <strong className="mono">B = 1</strong>, keep{' '}
                <strong>9 input buffers</strong> (each reading one sorted run) and <strong>1 output buffer</strong>{' '}
                (writing the merged result). So fan-in is <strong className="mono">k = M/B − 1 = 9</strong>—you merge 9
                runs at once instead of just 2!
              </div>
              <KWayMergeSvg />
              <Derivation
                title="Exact I/O Count for Two-Phase k-Way External Merge Sort"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Phase 1: Generate N/M sorted runs',
                    tex: '\\text{Read } \\frac{N}{B} \\text{ blocks, sort } M \\text{ keys in RAM, write } \\frac{N}{B} \\text{ blocks} \\implies 2\\!\\left\\lceil \\frac{N}{B} \\right\\rceil \\text{ I/Os}',
                    note: 'Internal sorting inside M uses zero external I/Os and produces ⌈N/M⌉ runs of size M.',
                  },
                  {
                    label: 'Phase 2: Partition M into k input buffers + 1 output buffer',
                    tex: 'k = \\frac{M}{B} - 1 \\text{ simultaneous run streams} \\implies \\text{passes } P = \\left\\lceil \\log_k \\!\\left(\\frac{N}{M}\\right) \\right\\rceil',
                    note: 'Whenever an input buffer empties, 1 block I/O refills it; whenever the output buffer fills, 1 block I/O flushes it.',
                  },
                  {
                    label: 'Sum total I/Os across all passes',
                    tex: '\\text{Total I/Os} = 2\\!\\left\\lceil \\frac{N}{B} \\right\\rceil \\left(1 + \\left\\lceil \\log_{M/B - 1}\\!\\left(\\frac{N}{M}\\right) \\right\\rceil\\right) = \\Theta\\!\\left(\\frac{N}{B} \\log_{M/B}\\!\\frac{N}{B}\\right)',
                    note: 'Assuming M ≥ 2B (at least 1 input + 1 output block; practically M/B ≫ 2), this hits the Aggarwal–Vitter optimum.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Binary Merge (k = 2) Wastes Passes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Using only <MathFormula tex="k = 2" /> leaves <MathFormula tex="M - 3B" /> memory idle and takes{' '}
                      <MathFormula tex="\lceil \log_2(N/M) \rceil" /> passes—multiplying disk traffic by{' '}
                      <MathFormula tex="\log_2(M/B)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Tournament Tree (Loser Tree) in RAM</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In memory, a <MathFormula tex="k" />-way loser tree selects the next minimum record in{' '}
                      <MathFormula tex="\lceil \log_2 k \rceil" /> comparisons with fewer swaps and branch misses than a
                      standard binary heap.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Now let us build an algorithm that actually achieves the Aggarwal–Vitter sorting lower bound. Why can we
                not run standard binary merge sort on disk? Binary merge reads only two sorted lists at a time, which
                leaves almost all of fast memory <MathFormula tex="M" /> sitting empty and forces{' '}
                <MathFormula tex="\lceil \log_2(N/M) \rceil" /> slow trips over the entire dataset.
              </p>
              <p>
                Look at the two-phase diagram above. In Phase 1, you load <MathFormula tex="M" /> records at a time,
                sort them in memory for zero external I/O, and write out <MathFormula tex="\lceil N/M \rceil" /> sorted
                runs (reading and writing each block once, so <MathFormula tex="2\lceil N/B \rceil" /> I/Os total). In
                Phase 2, you carve memory into <MathFormula tex="M/B" /> block-sized buffers: one block gathers outgoing
                sorted keys, and the remaining <MathFormula tex="k = M/B - 1" /> blocks stream the heads of{' '}
                <MathFormula tex="k" /> runs simultaneously. A tiny in-memory loser tree picks the next smallest key in{' '}
                <MathFormula tex="\lceil \log_2 k \rceil" /> comparisons with fewer swaps and branch misses than a
                regular heap.
              </p>
              <p>
                Whenever <MathFormula tex="N/M \le M/B - 1" /> (roughly <MathFormula tex="N \le M^2/B" />), Phase 2
                finishes in <strong>a single merge pass</strong>! For example, <MathFormula tex="M = 4\text{ GiB}" />{' '}
                and <MathFormula tex="B = 1\text{ MiB}" /> can sort <MathFormula tex="16\text{ TiB}" /> in just two
                full reads and writes of the file. Next, we ask whether Phase 1 can produce even fewer, longer initial
                runs from the same memory budget.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Input/Output Complexity of Sorting and Related Problems',
              authors: 'Aggarwal, A. & Vitter, J. S.',
              venue: 'Communications of the ACM, 31(9), pp. 1116–1127',
              year: 1988,
            },
            {
              label: 'The Art of Computer Programming, Volume 3: Sorting and Searching (2nd ed.)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley, Section 5.4',
              year: 1998,
            },
          ],
        },
        {
          id: 'replacement-selection-snowplow',
          title: 'Replacement Selection (Snowplow): 2M-Length Runs from M Memory',
          subtitle:
            'Keeping a single M-element priority queue split into Active and Frozen keys doubles expected run size without extra Random-Access Memory (RAM)',
          tag: 'Mechanism · Run Generation',
          fragments: 2,
          takeaway:
            'Replacement Selection produces runs of expected length 2M on uniform random keys (and up to N on nearly sorted inputs), halving initial run count before merging.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--accent-border)',
                  background: 'var(--bg-subtle)',
                  padding: '0.45rem 0.7rem',
                  fontSize: '0.79rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Tiny Snowplow Example (M = 3 slots):</strong> Heap starts with{' '}
                <code className="mono">[6, 14, 22]</code>. Emit <strong>6</strong>; incoming <strong>3 &lt; 6</strong>{' '}
                is too small for Run 1, so it <em>freezes</em> for Run 2. Next emit <strong>14</strong>; incoming{' '}
                <strong>18 ≥ 14</strong> stays <em>active</em>! Run 1 reaches <strong>5 items</strong> from only 3
                memory slots—and averages <strong>2M</strong> on random data.
              </div>
              <CodeWalkthrough
                title="Replacement Selection Run Generator (Active vs. Frozen Heap)"
                filename="replacement_selection.py"
                language="python"
                code={REPLACEMENT_SELECTION_CODE}
                steps={[
                  {
                    title: 'Fill M-slot min-heap with initial records',
                    lines: [6, 7, 8, 9, 10, 11],
                    explanation:
                      'Load M elements tagged with cur_run = 0 into a single M-element array and heapify in O(M) time.',
                  },
                  {
                    title: 'Emit minimum & detect run boundary',
                    lines: [14, 15, 16, 17, 18],
                    explanation:
                      'Pop the smallest (run_id, key). Whenever run_id advances past cur_run, all active keys for the old run are exhausted—open a new sorted run.',
                  },
                  {
                    title: 'Snowplow rule: Active vs. Frozen tag',
                    lines: [20, 21],
                    explanation:
                      'If next_key >= min_key it can still be emitted after min_key in cur_run; otherwise freeze it into cur_run + 1 so it stays out of the way until the next run.',
                  },
                  {
                    title: 'Drain remaining active & frozen items',
                    lines: [23, 24, 25, 26, 27, 28],
                    explanation:
                      'Once the input stream ends, popping the remaining heap items emits the tail of cur_run followed cleanly by cur_run + 1.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Knuth’s Snowplow Proof (E[Run] = 2M)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Picture a snowplow clearing a circular track of circumference <MathFormula tex="M" /> while snow
                      falls uniformly. At steady state, half the <MathFormula tex="M" /> items in front are swept into
                      Run 1 and half freeze behind for Run 2—so clearing <MathFormula tex="M" /> slots sweeps{' '}
                      <MathFormula tex="2M" /> keys!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. CPU Cost Trade-Off on Non-Volatile Memory Express (NVMe)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="N/M \le M/B" />, 1 merge pass already suffices—so modern engines (DuckDB,
                      RocksDB) prefer Single Instruction, Multiple Data (SIMD) radix/quicksort runs over pointer-heavy
                      heaps unless runs narrowly exceed <MathFormula tex="M/B" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A straightforward Phase 1 reads <MathFormula tex="M" /> keys, sorts them, flushes a run of length{' '}
                <MathFormula tex="M" />, and empties memory completely. Replacement Selection asks a cleverer question:
                as soon as we emit the smallest key from our <MathFormula tex="M" />-slot heap, why not read the next
                incoming key right away? If that newcomer is at least as large as the key we just emitted, it still fits
                in the current sorted run—so the run keeps growing past <MathFormula tex="M" />.
              </p>
              <p>
                Walk through the Python code above to see the neat trick that avoids rebuilding the heap. Every entry
                stores a pair <code>(run_id, key)</code>. Line 20 tags newcomers smaller than <code>min_key</code> with{' '}
                <code>cur_run + 1</code>, effectively parking them in a frozen partition at the back of the same
                priority queue. Only after every active <code>cur_run</code> element leaves does the popped{' '}
                <code>run_id</code> tick forward (lines 16–18), seamlessly starting the next run.
              </p>
              <p>
                Knuth explained the expected <MathFormula tex="2M" /> length with a snowplow circling a track of
                circumference <MathFormula tex="M" /> as snow falls evenly: at steady state, half the heap holds frozen
                snow behind the plow and half holds active snow ahead, so sweeping <MathFormula tex="M" /> slots clears{' '}
                <MathFormula tex="2M" /> keys—and on nearly sorted data, runs can stretch all the way to{' '}
                <MathFormula tex="N" />. On modern NVMe SSDs, however, if a single merge pass already fits, engines like
                DuckDB often favor cache-friendly SIMD quicksort or radix sort over pointer-heavy heaps.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Art of Computer Programming, Volume 3: Sorting and Searching (2nd ed.)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley, Section 5.4.1',
              year: 1998,
            },
          ],
        },
        {
          id: 'os-page-cache-vs-direct-io',
          title: 'Operating System (OS) Page Cache vs. Direct Input/Output (O_DIRECT) & Double Buffering',
          subtitle:
            'Eliminating kernel double-buffering, writeback tail stalls, and synchronous I/O wait inside external merge engines',
          tag: 'Mechanism · Storage Systems',
          fragments: 2,
          takeaway:
            'Using O_DIRECT with an explicit user-space double-buffered pool avoids OS page-cache duplication and overlaps block I/O with in-memory merging at k = M/(2B) − 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--warn-border)',
                  background: 'var(--bg-subtle)',
                  padding: '0.45rem 0.7rem',
                  fontSize: '0.79rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--warn)' }}>Plain-English Terms:</strong>{' '}
                <strong>OS page cache double-buffering</strong> happens when Linux keeps its own hidden RAM copy of
                temporary run files that your sorter already buffers—wasting 2× RAM and stalling on flush bursts.{' '}
                <strong>O_DIRECT</strong> is a file-open flag telling the OS to DMA page-aligned blocks straight into
                your user buffer pool, skipping that hidden copy.
              </div>
              <PageCacheVsDirectIoSvg />
              <MetricChart
                title="Buffered OS Page Cache vs. O_DIRECT + Async Double-Buffering (Qualitative Profile)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Buffered I/O RAM Usage',
                    sublabel: 'User merge pool M + duplicate kernel page cache copy',
                    value: 200,
                    displayValue: '2.0× M',
                    tone: 'danger',
                  },
                  {
                    label: 'O_DIRECT Buffer Pool RAM',
                    sublabel: 'Zero kernel copy; Direct Memory Access (DMA) straight to M',
                    value: 100,
                    displayValue: '1.0× M',
                    tone: 'ok',
                  },
                  {
                    label: 'O_DIRECT Double-Buffered Fan-In',
                    sublabel: 'Half of buffers merge in CPU while half stream async DMA',
                    value: 50,
                    displayValue: 'k = M/(2B) − 1',
                    tone: 'accent',
                  },
                ]}
                footnote="Halving fan-in from M/B to M/(2B) barely changes log_{M/B}(N/B) while completely hiding NVMe I/O latency behind CPU merge work."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Double Buffering &amp; Async Prefetch</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Give each of the <MathFormula tex="k" /> input runs and 1 output stream <strong>two</strong>{' '}
                      <MathFormula tex="B" />-sized blocks (<MathFormula tex="k = M/(2B) - 1" />): while the loser tree
                      consumes Buffer A, <code>io_uring</code> asynchronously refills Buffer B.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Databases Bypass the OS Page Cache
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      An Operating System (OS) Least Recently Used (LRU) page cache evicts hot index pages during giant
                      sequential scans and causes unpredictable dirty-page flush stalls; <code>O_DIRECT</code> requires
                      sector/page-aligned buffers (e.g., 4 KiB) in exchange for predictable tail latency.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                On paper, <MathFormula tex="k" />-way merge sort only worries about disk block count. On a real Linux
                server, however, calling ordinary <code>read()</code> and <code>write()</code> silently routes every
                block through the Operating System (OS) page cache. That cache is wonderful for small files read
                repeatedly, but terrible for giant one-pass merge runs: as shown on the left side of the diagram, every
                block is copied twice—once into kernel RAM and once into your user-space buffer—doubling memory use,
                evicting genuinely hot application pages, and triggering sudden writeback stalls when dirty pages hit
                kernel limits.
              </p>
              <p>
                The right side fixes this with <code>O_DIRECT</code> plus explicit user-space double buffering. Passing{' '}
                <code>O_DIRECT</code> asks the storage controller to transfer aligned blocks straight into your{' '}
                <MathFormula tex="M" />-byte pool via Direct Memory Access (DMA). Giving each stream two{' '}
                <MathFormula tex="B" />-sized buffers lets the CPU merge from Buffer A while <code>io_uring</code>{' '}
                refills Buffer B in the background. Cutting fan-in from <MathFormula tex="M/B" /> to{' '}
                <MathFormula tex="M/(2B)" /> barely affects <MathFormula tex="\log_{M/B}(N/B)" /> while keeping the
                CPU and SSD busy together.
              </p>
              <Callout kind="production" title="Choosing Block Size B for SSDs vs. Spinning Disks">
                Although physical flash pages are 4 KiB–16 KiB, production external sorters choose logical transfer
                blocks <MathFormula tex="B = 256\text{ KiB} \text{–} 2\text{ MiB}" /> so NVMe command submission and
                syscall overhead stay amortized while <MathFormula tex="M/B" /> still easily exceeds{' '}
                <MathFormula tex="10^3" />!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-kway-and-direct-io',
          title: 'Diagnostic Check: Merge Fan-In & Page-Cache Double Buffering',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 11.1.2',
          fragments: 0,
          takeaway:
            'O_DIRECT eliminates kernel page-cache double-buffering so an M-byte user buffer pool stays within budget and sustains k = Θ(M/B) merge fan-in.',
          visual: (
            <CheckQuestion
              scenario="An out-of-core sort allocates M = 1 GiB of Random-Access Memory (RAM) merge buffers inside a 1.5 GiB container using buffered read()/write() on B = 64 KiB blocks. Mid-sort, the Operating System (OS) Out-Of-Memory (OOM) killer terminates the worker."
              prompt="Why did the container exceed 1.5 GiB, and how does switching to Direct Input/Output (O_DIRECT) resolve both memory pressure and latency?"
              options={[
                {
                  id: 'a',
                  label: 'Buffered I/O copies run files into user heap twice; O_DIRECT turns merge passes into O(1)',
                  detail: 'Kernel bypass skips both run generation and k-way tournament heap updates.',
                },
                {
                  id: 'b',
                  label: 'Buffered I/O forces binary k = 2 merging; O_DIRECT shrinks physical block size B to 64 B',
                  detail: 'Smaller disk blocks reduce each buffer slot from 64 KiB down to one cache line.',
                },
                {
                  id: 'c',
                  label: 'OS page cache double-buffered the run files; O_DIRECT keeps 1× RAM and k = Θ(M/B)',
                  detail: 'Aligned Direct Memory Access (DMA) skips kernel caching and pairs with async buffers.',
                },
                {
                  id: 'd',
                  label: 'Replacement Selection froze 2M keys outside M; O_DIRECT disables frozen heap partitioning',
                  detail: 'Direct transfers allocate frozen keys inside kernel slab pages instead of user RAM.',
                },
              ]}
              correctId="c"
              explanation="Buffered read()/write() stages every temporary run block in the OS page cache in addition to the 1 GiB user buffer pool (double buffering ~2 GiB total), pushing the 1.5 GiB container into OOM and writeback stalls. Using O_DIRECT with aligned buffers transfers blocks straight into user memory via DMA, preserving 1× RAM and k = Θ(M/B) fan-in."
            />
          ),
          notes: (
            <p>
              Trace where every temporary run block actually resides in memory when a process uses standard{' '}
              <code>read()</code> and <code>write()</code> inside a strict container cap. Ask which layers hold a copy
              before picking how <code>O_DIRECT</code> changes the footprint.
            </p>
          ),
        },
      ],
    },
  ],
};
