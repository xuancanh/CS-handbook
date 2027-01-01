import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { ConcurrentIndexLab } from './labs/ConcurrentIndexLab';

function SkipListBottomUpSvg() {
  return (
    <svg
      viewBox="0 0 840 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Lock-free SkipList showing bottom-up linking for insert linearized at Level 0 and top-down logical marking for delete from upper tower levels down to Level 0"
    >
      <defs>
        <marker id="sl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sl-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        Fraser / Herlihy–Shavit Lock-Free SkipList: Bottom-Up Insert (L0 First) vs. Top-Down Mark Delete (Lh → L0)
      </text>

      {/* Columns: Head, 10, 25 (Inserted), 40 (Deleted), 70 */}
      {[
        { x: 28, key: 'HEAD', h: 3, role: 'sentinel' },
        { x: 176, key: '10', h: 2, role: 'normal' },
        { x: 334, key: '25 (NEW)', h: 3, role: 'insert' },
        { x: 492, key: '40 (DEL)', h: 3, role: 'delete' },
        { x: 650, key: '70', h: 2, role: 'normal' },
      ].map((col) => (
        <g key={col.key}>
          {[2, 1, 0].map((lvl) => {
            if (lvl >= col.h) return null;
            const y = 148 - lvl * 44;
            const isL0 = lvl === 0;
            const fill =
              col.role === 'insert'
                ? isL0
                  ? 'var(--ok-soft)'
                  : 'var(--accent-soft)'
                : col.role === 'delete'
                ? 'var(--danger-soft)'
                : 'var(--bg-subtle)';
            const stroke =
              col.role === 'insert'
                ? isL0
                  ? 'var(--ok)'
                  : 'var(--accent)'
                : col.role === 'delete'
                ? 'var(--danger)'
                : 'var(--border-strong)';
            return (
              <g key={lvl} transform={`translate(${col.x}, ${y})`}>
                <rect x="0" y="0" width="114" height="34" rx="5" fill={fill} stroke={stroke} strokeWidth={isL0 && col.role !== 'normal' ? '2' : '1.3'} />
                <text x="57" y="15" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {col.key} [L{lvl}]
                </text>
                <text x="57" y="28" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill={col.role === 'delete' ? 'var(--danger)' : col.role === 'insert' && isL0 ? 'var(--ok)' : 'var(--text-muted)'}>
                  {col.role === 'insert'
                    ? isL0
                      ? 'Step 1: CAS (Linearize!)'
                      : `Step ${lvl + 1}: CAS L${lvl}`
                    : col.role === 'delete'
                    ? isL0
                      ? 'Last: Mark L0 (Lin!)'
                      : `First: Mark L${3 - lvl} (LSB=1)`
                    : 'next ptr'}
                </text>
              </g>
            );
          })}
        </g>
      ))}

      {/* Level arrows */}
      <path d="M 142 165 L 174 165" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#sl-arr)" />
      <path d="M 290 165 L 332 165" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#sl-arr-ok)" />
      <path d="M 448 165 L 490 165" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#sl-arr)" />
      <path d="M 606 165 L 648 165" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#sl-arr)" />

      <text x="420" y="200" textAnchor="middle" fontSize="9.4" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Invariant: Every node present in any upper level L1..Lh MUST already be reachable at Level 0 (source of truth)!
      </text>
    </svg>
  );
}

function BwTreeVsOlcSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Bw-Tree linked delta-chain pointer chasing and ART-OLC or B+Tree-OLC contiguous cache-friendly node layouts"
    >
      <defs>
        <marker id="bw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Bw-Tree */}
      <rect x="12" y="10" width="400" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Bw-Tree: Mapping Table + Delta-Chain Pointer Chasing
      </text>

      <rect x="26" y="46" width="110" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="81" y="65" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        MapTbl[PID]
      </text>
      <text x="81" y="80" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        CAS hotspot!
      </text>

      {[
        { x: 156, label: 'Δ Ins(42)', miss: 'LLC miss #2' },
        { x: 242, label: 'Δ Del(19)', miss: 'LLC miss #3' },
        { x: 328, label: 'Base Page', miss: 'LLC miss #4' },
      ].map((d, i) => (
        <g key={d.label} transform={`translate(${d.x}, 46)`}>
          <rect x="0" y="0" width="72" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
          <text x="36" y="19" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {d.label}
          </text>
          <text x="36" y="35" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
            {d.miss}
          </text>
          {i === 0 && <path d="M -20 22 L -2 22" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#bw-arr)" />}
          {i > 0 && <path d="M -14 22 L -2 22" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#bw-arr)" />}
        </g>
      ))}

      <rect x="26" y="106" width="372" height="86" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="38" y="126" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Wang et al. (SIGMOD 2018) Findings:
      </text>
      <text x="38" y="144" fontSize="9.2" fill="var(--text-secondary)">
        • Every insert prepends a heap Δ node via CAS on Mapping Table[PID].
      </text>
      <text x="38" y="160" fontSize="9.2" fill="var(--text-secondary)">
        • Readers suffer N dependent cache misses chasing Δ → Δ → Base Page!
      </text>
      <text x="38" y="176" fontSize="9.2" fill="var(--text-secondary)">
        • Consolidation scans + EBR garbage hurt throughput 2–5× vs. B+Tree-OLC.
      </text>

      {/* Right: OLC */}
      <rect x="428" y="10" width="400" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="442" y="31" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. B+Tree-OLC / ART-OLC: Contiguous Nodes + Version Check
      </text>

      <rect x="442" y="46" width="372" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="456" y="65" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf Node: [versionLock=0x44] | [10, 18, 25, 42, 60, ...]
      </text>
      <text x="456" y="83" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Contiguous array (1–2 cache lines) · Binary/SIMD search · 0 read RFOs!
      </text>

      <rect x="442" y="106" width="372" height="86" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="454" y="126" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Why OLC Dominates In-Memory Ordered Indexes:
      </text>
      <text x="454" y="144" fontSize="8.7" fill="var(--text-secondary)">
        • Readers load versionLock (even), search dense array, re-check version.
      </text>
      <text x="454" y="160" fontSize="8.6" fill="var(--text-secondary)">
        • Zero Mapping Table indirection, zero delta chains, L1/L2 prefetcher friendly.
      </text>
      <text x="454" y="176" fontSize="8.6" fill="var(--text-secondary)">
        • Writers mutate in-place under node lock; splits use EBR for obsolete nodes.
      </text>
    </svg>
  );
}

const OLC_CODE = `// Optimistic Lock Coupling (Leis et al., ICDE 2016 - ART-OLC / B+Tree-OLC)
// versionLock bits: [63:2 version] | [bit 1: LOCKED] | [bit 0: OBSOLETE]
uint64_t read_lock_or_restart(Node *n, bool *need_restart) {
  uint64_t v = atomic_load_explicit(&n->version_lock, memory_order_acquire);
  if (v & 0b11) { *need_restart = true; return 0; }  // locked or obsolete -> restart!
  return v;
}

bool read_unlock_or_restart(Node *n, uint64_t v_start) {
  atomic_thread_fence(memory_order_acquire);         // order payload reads BEFORE recheck!
  uint64_t v_end = atomic_load_explicit(&n->version_lock, memory_order_relaxed);
  return (v_start != v_end);                         // true => retry from root!
}

// Hand-over-hand lookup inside EBR epoch::pin() guard:
Node *cur = root;
uint64_t v = read_lock_or_restart(cur, &restart);
while (!cur->is_leaf) {
  Node *child = lookup_child(cur, key);              // speculative read of child ptr
  if (read_unlock_or_restart(cur, v)) goto restart_from_root;
  uint64_t v_child = read_lock_or_restart(child, &restart);
  if (restart || read_unlock_or_restart(cur, v)) goto restart_from_root;
  cur = child; v = v_child;
}`;

const PERF_C2C_INDEX_CLI = `# 1. Benchmark 95/5 uniform vs. 50/50 Zipfian hot-key skew under perf c2c
perf c2c record -F 60000 -a -- ./idx_bench --engine olc --rw 95_5 --zipf 0.0 --threads 64
perf c2c report --stdio -d rmt,lcl --coalesce tid,offset | head -n 45

# 2. Repeat under 50/50 skewed load to isolate hot versionLock / CounterCell bouncing
perf c2c record -F 60000 -a -- ./idx_bench --engine olc --rw 50_50 --zipf 0.99 --threads 64
perf c2c report --stdio -d rmt,lcl

# 3. Compare L1d / LLC pointer-chasing misses (Bw-Tree/SkipList vs. ART-OLC)
perf stat -e cycles,instructions,L1-dcache-load-misses,LLC-load-misses,dTLB-load-misses \\
  -- ./idx_bench --engine art_olc --rw 95_5 --threads 64`;

export const skiplistsOlcAndProductionEnginesTopic: Topic = {
  id: 'ordered-skiplists-olc-and-sota',
  number: '7.2',
  title: 'Lock-Free SkipLists, Optimistic Lock Coupling & 2024–2026 Engines',
  summary:
    'Fraser/Herlihy–Shavit lock-free SkipLists, range-scan linearizability traps under SMR, Optimistic Lock Coupling (OLC), Bw-Tree delta-chain pitfalls (SIGMOD 2018), 2024–2026 engines, and perf c2c HITM attribution.',
  status: 'ready',
  sections: [
    {
      id: 'lock-free-skiplists-and-olc',
      number: '7.2.1',
      title: 'Lock-Free SkipLists, Range-Scan Traps & Optimistic Lock Coupling',
      depth: 'internals',
      summary:
        'Bottom-up SkipList linking and top-down mark deletion, why EBR/HP range scans violate linearizability without snapshots, Optimistic Lock Coupling (OLC) versioned nodes, and Interactive Index Lab.',
      prerequisites: [
        'Topic 7.1: Concurrent hash maps and cooperative/lock-free resizing',
        'Chapter 4: Optimistic version-clock validation (TL2)',
        'Chapter 5: Harris mark-bit lists, Hazard Pointers, and Epoch-Based Reclamation',
      ],
      terms: [
        'Lock-Free SkipList',
        'Bottom-Up Linking',
        'Range-Scan Linearizability',
        'Optimistic Lock Coupling (OLC)',
        'versionLock (OBSOLETE bit)',
      ],
      slides: [
        {
          id: 'lock-free-skiplist-linking',
          title: 'Lock-Free SkipLists: Bottom-Up Insert & Top-Down Mark Delete',
          subtitle: 'Why randomized tower heights bypass tree rotations—and why Level 0 is the sole linearization point',
          tag: 'Internals · Lock-Free SkipList',
          fragments: 2,
          takeaway:
            'Insert links Level 0 first (linearization point) and adds upper tower shortcuts bottom-up; Delete marks upper levels top-down before marking Level 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SkipListBottomUpSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Why AVL / Red-Black Trees Break Lock-Freedom</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Balanced search trees require structural rotations across 3–4 parent/child/sibling pointers
                      atomically—impossible with single-word CAS without complex multi-word descriptor state machines.
                      SkipLists replace global rotations with probabilistic level heights (<span className="mono">p=1/2</span> or{' '}
                      <span className="mono">1/4</span>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Why Bottom-Up Insert &amp; Top-Down Delete?</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If an insert linked Level 2 before Level 0, a concurrent <code>find()</code> descending Level 2
                      would see the key while a concurrent <code>delete()</code> at Level 0 couldn’t find it yet!
                      Linking <code>L0 → L1 → ...</code> and deleting <code>Lh → ... → L0</code> preserves Level 0 as the
                      single source of truth.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Subtlety During Upper-Level Linking:</strong> Suppose Thread <code>T1</code> inserts key{' '}
                <code>25</code> at Level 0 (linearizing the insert!), and gets preempted before linking Level 1 and Level
                2. Meanwhile, Thread <code>T2</code> deletes <code>25</code>—marking <code>25.next[2..0]</code> top-down!
                When <code>T1</code> wakes up and tries to link <code>25.next[1]</code>, it checks if{' '}
                <code>25.next[1]</code> is already marked deleted; if so, <code>T1</code> stops building the tower
                immediately and lets physical unlinking retire <code>25</code> to EBR!
              </p>
            </>
          ),
          references: [
            {
              label: 'Practical Lock-Freedom',
              authors: 'Keir Fraser',
              venue: 'Cambridge TR UCAM-CL-TR-579',
              year: 2004,
            },
            {
              label: 'The Art of Multiprocessor Programming (Ch. 14: SkipLists)',
              authors: 'Maurice Herlihy & Nir Shavit',
              venue: 'Morgan Kaufmann',
              year: 2020,
            },
          ],
        },
        {
          id: 'range-scan-linearizability-traps',
          title: 'Range-Scan Linearizability Traps Under SMR (EBR / HP)',
          subtitle: 'Why an EBR-guarded iterator across Level 0 still observes non-linearizable phantom combinations',
          tag: 'Internals · Range-Scan Trap',
          takeaway:
            'Pinning an EBR epoch protects node pointers from Use-After-Free, NOT from observing a half-before, half-after phantom range across concurrent updates.',
          visual: (
            <SequenceDiagram
              title="Phantom Range Scan: T1 Scans [10..30] Under EBR While T2 Atomically Moves Key 10 → 30"
              actors={[
                { id: 't1', label: 'T1 (Range Scan)', sublabel: 'EBR pin(), scan [10..30]' },
                { id: 'l0', label: 'SkipList Level 0', sublabel: 'Initially {10, 20}' },
                { id: 't2', label: 'T2 (Updater)', sublabel: 'delete(10); insert(30)' },
              ]}
              steps={[
                {
                  from: 't1',
                  to: 'l0',
                  label: 'T1 pins EBR epoch and reads key=10 at Level 0',
                  detail: 'EBR guarantees node 10 will not be freed, so T1 safely records {10} in its scan result.',
                  cost: 'EBR protected',
                },
                {
                  from: 't2',
                  to: 'l0',
                  label: 'T2 deletes key=10 (completed!), then inserts key=30',
                  detail: 'At EVERY single instant in real time, the set was either {10, 20}, {20}, or {20, 30}—NEVER {10, 20, 30}!',
                  kind: 'fault',
                },
                {
                  from: 't1',
                  to: 'l0',
                  label: 'T1 advances pointer along L0: reads key=20, then key=30!',
                  detail: 'T1 returns {10, 20, 30}—a phantom combination that NEVER existed at any single point in time!',
                  kind: 'fault',
                },
                {
                  from: 'l0',
                  to: 't1',
                  label: 'Fixes: MVCC Versioned Nodes, Double-Collect, or KiWi Timestamps',
                  detail: 'Linearizable scans either attach monotonic version timestamps (MVCC/KiWi, PPoPP 2017) so readers skip versions > scan_ts, or validate node versions.',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This is one of the most common misconceptions in concurrent data structures: engineers assume{' '}
                <code>crossbeam_skiplist::SkipMap::range()</code> inside an <code>EBR</code> guard gives an atomic
                point-in-time snapshot. In reality, EBR/HP only provide <strong>memory safety + single-key
                linearizability</strong>! For linearizable multi-key range scans, engines either use{' '}
                <strong>MVCC (Multi-Version Concurrency Control)</strong> with a read timestamp (e.g., <code>KiWi</code>{' '}
                by Basin et al. PPoPP 2017; <code>B+Tree</code> MVCC in PostgreSQL/HyPer/LeanStore) or repeat-scan
                snapshots (Petrank &amp; Timnat).
              </p>
            </>
          ),
        },
        {
          id: 'optimistic-lock-coupling-olc',
          title: 'Optimistic Lock Coupling (OLC — Leis et al., ICDE 2016)',
          subtitle: 'Combining versioned optimistic reads (0 read RFOs) with cache-dense ART and B+Tree nodes',
          tag: 'Internals · OLC Protocol',
          takeaway:
            'OLC embeds a 64-bit [version | lock | obsolete] word in every tree node: readers validate parent/child versions using pure loads (0 atomic writes) and restart only on concurrent split/write.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BitField
                title="64-bit OLC Node version_lock Word (Leis et al., ICDE 2016)"
                wordWidthLabel="64-bit atomic uint64_t"
                defaultSelectedId="obsolete"
                segments={[
                  {
                    id: 'version',
                    bits: '63:2',
                    name: 'version_counter',
                    value: '62 bits',
                    widthWeight: 4.5,
                    tone: 'teal',
                    description:
                      'Incremented by +4 (or +2 if using 1-bit lock/obsolete encoding) on every unlock. Readers compare v_start == v_end to verify no writer mutated the node mid-read.',
                  },
                  {
                    id: 'lock',
                    bits: '1',
                    name: 'LOCK',
                    value: '1 bit',
                    widthWeight: 1.1,
                    tone: 'warn',
                    description:
                      'Exclusive writer lock bit. Readers seeing LOCK=1 immediately spin or restart from root without executing any atomic store/CAS!',
                  },
                  {
                    id: 'obsolete',
                    bits: '0',
                    name: 'OBSOLETE',
                    value: '1 bit',
                    widthWeight: 1.1,
                    tone: 'danger',
                    description:
                      'Set permanently to 1 when a node is retired during a split/merge and handed to EBR/QSBR—forcing any reader still holding a pointer to this node to restart from root!',
                  },
                ]}
              />
              <CodeWalkthrough
                title="OLC Hand-Over-Hand Optimistic Traversal (Zero Read RFOs!)"
                filename="olc_lookup.c"
                language="c"
                code={OLC_CODE}
                steps={[
                  {
                    title: 'Check lock & obsolete bits with zero writes',
                    lines: [3, 4, 5, 6, 7],
                    tag: 'readLockOrRestart',
                    explanation:
                      'Readers only issue an atomic acquire load on version_lock. If LOCK (bit 1) or OBSOLETE (bit 0) is set, restart immediately without bouncing cache lines.',
                  },
                  {
                    title: 'Acquire fence before re-validating version',
                    lines: [9, 10, 11, 12, 13],
                    tag: 'readUnlockOrRestart',
                    explanation:
                      'Crucial Ch 2 memory-model step: an acquire fence ensures all node key/child pointer loads finish BEFORE re-reading version_lock. Note: read inside an EBR pin() so child memory cannot be freed mid-read!',
                  },
                  {
                    title: 'Coupled parent → child validation',
                    lines: [16, 17, 18, 19, 20, 21, 22, 23],
                    tag: 'Coupling',
                    explanation:
                      'Validate parent v BEFORE trusting child, then acquire child version v_child and re-validate parent v—proving child was still linked inside parent when child v_child was sampled!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why OLC Requires Safe Memory Reclamation (EBR / QSBR):</strong> Because an optimistic reader does{' '}
                <em>not</em> hold a lock on a tree node while reading its fields, a concurrent writer performing a node
                split or merge can unlink and retire that node! Wrapping each traversal inside an{' '}
                <code>epoch::pin()</code> (Chapter 5 EBR) guarantees the node’s memory remains valid until the reader
                sees the <code>OBSOLETE</code> bit and restarts cleanly—never hitting Use-After-Free or tearing pointers!
              </p>
              <Callout kind="invariant" title="Hand-Over-Hand Coupling Proof">
                Suppose <code>T1</code> reads <code>child</code> from <code>parent</code> while <code>parent</code>’s
                version was <code>v_p</code>, samples <code>child</code>’s version <code>v_c</code>, and then confirms{' '}
                <code>parent</code> is <em>still</em> at <code>v_p</code>. That proves <code>parent</code> did not
                split, delete, or retire <code>child</code> in between—so <code>v_c</code> is a genuine consistent child
                state along the search path!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The ART of Practical Synchronization (ART-OLC & B+Tree-OLC)',
              authors: 'Viktor Leis, Florian Scheibner, Alfons Kemper, Thomas Neumann',
              venue: 'IEEE ICDE / DaMoN',
              year: 2016,
            },
          ],
        },
        {
          id: 'interactive-concurrent-index-lab',
          title: 'Interactive Simulator: RWLock vs. Split-Order vs. SkipList vs. OLC',
          subtitle: 'Vary workload (95/5, 50/50 Zipf, Resize/Split) and core count (1–64) to observe HITM bouncing & scaling cliffs',
          tag: 'Interactive Lab',
          takeaway:
            'Explore firsthand why global RWLocks collapse past 8 cores on 95/5 loads, why Split-Ordered Lists resize with zero node moves, and why OLC delivers peak ordered locality.',
          visual: <ConcurrentIndexLab />,
          notes: (
            <>
              <p>
                <strong>Suggested Lab Experiments:</strong>
              </p>
              <ol>
                <li>
                  Set workload to <strong>95% Read / 5% Write</strong> at <strong>64 cores</strong> and compare{' '}
                  <strong>Coarse RWLock Map</strong> (retrograde collapse on <code>__readers</code>) against{' '}
                  <strong>ART / B+Tree OLC</strong> (zero read-side RFOs!).
                </li>
                <li>
                  Switch to <strong>Resize / Node Split</strong> under <strong>Split-Ordered Map</strong> to watch table
                  doubling add lazy sentinels without moving data nodes.
                </li>
                <li>
                  Switch to <strong>50/50 Hot-Key Zipf</strong> to see how extreme write skew creates localized CAS /{' '}
                  <code>versionLock</code> HITM contention even in lock-free and OLC structures.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-olc-and-skiplist',
          title: 'Diagnostic Check: OLC Obsolete Bit & SkipList Linearization',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          takeaway:
            'OLC readers need EBR/QSBR plus the OBSOLETE bit to prevent dereferencing freed/retired nodes or looping on unlinked nodes after a concurrent split/merge.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements B+Tree-OLC with 64-bit versionLock counters (LOCK bit + version counter), omits the OBSOLETE bit, and immediately calls free(old_node) when merging an underfull leaf."
              prompt="Which two concurrency failures can occur for concurrent read_lock_or_restart() readers?"
              options={[
                {
                  id: 'a',
                  label: 'Readers never hit Use-After-Free because they don’t write to old_node, and version increment alone catches all merges',
                  detail: 'Optimistic read-only traversals are immune to reclamation races.',
                },
                {
                  id: 'b',
                  label: 'Readers can hit Use-After-Free / SIGSEGV when dereferencing old_node after free(), or read stale keys from a retired unlinked node if the allocator reuses its address with an even version',
                  detail: 'Without EBR/QSBR + OBSOLETE bit, an optimistic reader mid-traversal can touch freed memory or miss that the node was removed from the tree!',
                },
                {
                  id: 'c',
                  label: 'Writers deadlock in AB–BA order because leaf splits always acquire root locks before parent locks',
                  detail: 'Bottom-up splits invert lock hierarchy.',
                },
                {
                  id: 'd',
                  label: 'Level-0 SkipList towers fail to link upward because OLC uses bit-reversed keys',
                  detail: 'Split-ordered hashing conflicts with versionLock bits.',
                },
              ]}
              correctId="b"
              explanation="In OLC, readers traverse nodes without holding any lock! If a writer frees old_node immediately on merge/split, a stalled reader holding old_node hits Use-After-Free. Even with EBR keeping memory alive, omitting the OBSOLETE bit lets a reader who enters old_node right as it is unlinked miss that old_node is no longer reachable in the tree (observing deleted/stale keys!). Setting OBSOLETE=1 before unlinking and retiring via EBR fixes both."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Optimistic Readers Need Both SMR and OBSOLETE:</strong> Unlike lock coupling, an OLC reader
                acquires zero locks while descending the tree—so Option A is dangerous (read-only access does not stop a
                writer from calling <code>free(old_node)</code> and triggering <code>SIGSEGV</code>). Even if you defer{' '}
                <code>free()</code> with EBR/QSBR, omitting the <code>OBSOLETE</code> bit allows a reader who entered{' '}
                <code>old_node</code> right before a split/merge to finish reading stale keys out of a detached node
                whose version stays even forever!
              </p>
              <p>
                Setting <code>OBSOLETE = 1</code> under the writer lock before retiring the node to EBR/QSBR forces every
                concurrent reader to detect the retirement and restart cleanly from the root—just as Harris’s mark bit
                protected lock-free linked lists and SkipLists in Chapter 5.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'bwtree-sota-engines-and-perf-c2c',
      number: '7.2.2',
      title: 'Bw-Tree Pitfalls, 2024–2026 Engines & perf c2c HITM Attribution',
      depth: 'sota',
      summary:
        'Why Bw-Tree delta chains lost to OLC (Wang et al., SIGMOD 2018), 2024–2026 SOTA engines (Dash, folly, scc, papaya, crossbeam-skiplist, LeanStore/ART-OLC), resize tail stalls, and perf c2c 95/5 vs. 50/50 forensics.',
      prerequisites: [
        'Section 7.2.1: Lock-Free SkipLists and Optimistic Lock Coupling (OLC)',
      ],
      terms: [
        'Bw-Tree (Delta Chains)',
        'Dash Hashing',
        'folly::ConcurrentHashMap',
        'Rust scc / papaya',
        'LeanStore / ART-OLC',
        'perf c2c HITM',
      ],
      slides: [
        {
          id: 'bw-tree-delta-chain-pitfalls',
          title: 'Bw-Tree (ICDE 2013) & Delta-Chain CAS Pitfalls (Wang et al., SIGMOD 2018)',
          subtitle: 'Why theoretical lock-freedom lost 2–5× in real throughput to cache-dense Optimistic Lock Coupling',
          tag: 'SOTA · Bw-Tree Postmortem',
          takeaway:
            'Bw-Tree’s lock-free Mapping Table + linked Delta Records eliminate in-place locks at the cost of dependent L3/DRAM pointer-chasing misses—losing badly to ART-OLC and B+Tree-OLC.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BwTreeVsOlcSvg />
              <MetricChart
                title="Representative 40-Core Ordered Index Throughput Comparison (Read-Heavy / Mixed, Wang et al. SIGMOD 2018 Trends)"
                defaultScale="linear"
                items={[
                  {
                    label: 'ART-OLC (Radix + Optimistic Lock Coupling)',
                    sublabel: 'Compact radix nodes, zero delta chains, zero read RFOs',
                    value: 92,
                    displayValue: '~92 Mops/s (1.0×)',
                    tone: 'ok',
                  },
                  {
                    label: 'B+Tree-OLC (Contiguous 4 KiB / 1 KiB Nodes)',
                    sublabel: 'Dense sorted arrays + binary search + versionLock',
                    value: 68,
                    displayValue: '~68 Mops/s',
                    tone: 'teal',
                  },
                  {
                    label: 'Lock-Free SkipList (Fraser / EBR)',
                    sublabel: 'Tower pointer chasing, no consolidation pauses',
                    value: 34,
                    displayValue: '~34 Mops/s',
                    tone: 'accent',
                  },
                  {
                    label: 'OpenBw-Tree (Mapping Table + Delta Chains)',
                    sublabel: 'Dependent Δ-record misses + consolidation + EBR overhead',
                    value: 19,
                    displayValue: '~19 Mops/s (4.8× slower!)',
                    tone: 'danger',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                In 2013, Microsoft’s <strong>Bw-Tree</strong> (Levandoski et al., ICDE 2013, used in Hekaton) became
                famous for claiming a completely latch-free B+Tree via logical Page IDs (<code>PID</code>) mapped through
                a CAS-updated Mapping Table to chains of prepended <strong>Delta Records</strong>. Five years later, Wang
                et al. (CMU, <em>SIGMOD 2018</em> — <em>&ldquo;Building a Bw-Tree Takes More Than Just Buzz Words&rdquo;</em>)
                built <code>OpenBw-Tree</code> and proved empirically why Bw-Tree underperformed OLC by 2–5×:
              </p>
              <ul>
                <li>
                  <strong>Delta-Chain Cache Misses:</strong> Every lookup walks an unpredictable chain of small
                  heap-allocated delta records before reaching the base page—defeating hardware stream prefetchers.
                </li>
                <li>
                  <strong>Mapping Table False/True Contention:</strong> Installing a delta still bounces the Mapping Table
                  cache line via CAS, and periodic page consolidation copies the whole base node + retires chains via
                  EBR.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Building a Bw-Tree Takes More Than Just Buzz Words',
              authors: 'Ziqi Wang, Andrew Pavlo, Hyeontaek Lim, Viktor Leis, Huanchen Zhang, Michael Kaminsky, David G. Andersen',
              venue: 'ACM SIGMOD',
              year: 2018,
            },
            {
              label: 'The Bw-Tree: A B-tree for New Hardware Platforms',
              authors: 'Justin J. Levandoski, David B. Lomet, Sudipta Sengupta',
              venue: 'IEEE ICDE',
              year: 2013,
            },
          ],
        },
        {
          id: 'sota-2024-2026-concurrent-engines',
          title: '2024–2026 Production Concurrent Index Engines',
          subtitle: 'Mapping the modern C++ and Rust landscape across hash maps, skiplists, and ordered trees',
          tag: 'SOTA · 2024–2026 Engines',
          takeaway:
            'Modern engines converge on cache-line fingerprinting (Dash/folly/scc), incremental lock-free resizing (papaya), EBR SkipLists (crossbeam), and OLC trees (LeanStore/ART-OLC).',
          visual: (
            <div className="panel-box" style={{ padding: '0.55rem 0.75rem', overflowX: 'auto' }}>
              <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                <thead>
                  <tr>
                    <th>Engine / Crate</th>
                    <th>Language</th>
                    <th>Core Concurrency Design</th>
                    <th>SMR / Reclamation</th>
                    <th>Key Advantage &amp; Trade-Off</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono"><strong>Dash</strong> (Lu et al.)</td>
                    <td>C++</td>
                    <td>Extendible hashing + inline 1-byte fingerprints + optimistic bucket version locks</td>
                    <td>Epoch / PMEM-safe</td>
                    <td>Only splits overflowing segments; 1-cache-line SIMD probes (VLDB 2020)</td>
                  </tr>
                  <tr>
                    <td className="mono"><strong>folly::ConcurrentHashMap</strong></td>
                    <td>C++</td>
                    <td>Segment-sharded buckets + SIMD F14 probing / lock-free reads</td>
                    <td>Hazard Pointers / EBR</td>
                    <td>Zero-allocation lookups; deterministic HP memory bounds</td>
                  </tr>
                  <tr>
                    <td className="mono"><strong>scc::HashMap</strong></td>
                    <td>Rust</td>
                    <td>Cache-line-aligned bucket arrays + async/sync fine-grained entry locks + incremental resize</td>
                    <td><code>sdd</code> EBR</td>
                    <td>Async-friendly (lock-free/yieldable buckets); avoids long resize stalls</td>
                  </tr>
                  <tr>
                    <td className="mono"><strong>papaya</strong></td>
                    <td>Rust</td>
                    <td>Lock-free open addressing + incremental cooperative copying on resize</td>
                    <td><code>seize</code> SMR</td>
                    <td>Wait-free / lock-free reads &amp; smooth P99 tail latency during growth</td>
                  </tr>
                  <tr>
                    <td className="mono"><strong>crossbeam-skiplist</strong></td>
                    <td>Rust</td>
                    <td>Fraser / Herlihy–Shavit lock-free SkipList (bottom-up link)</td>
                    <td><code>crossbeam-epoch</code></td>
                    <td>Ordered iteration + concurrent mutations; watch Guard lifetime!</td>
                  </tr>
                  <tr>
                    <td className="mono"><strong>LeanStore / ART-OLC</strong></td>
                    <td>C++</td>
                    <td>Optimistic Lock Coupling (<code>versionLock</code>) + pointer swizzling</td>
                    <td>QSBR / Epoch</td>
                    <td>Peak ordered TPS &amp; out-of-memory SSD buffer-pool scaling (VLDB/ICDE)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why Rust <code>scc</code> and <code>papaya</code> Displaced Naive <code>DashMap</code> on Hot
                Contended Workloads:</strong> A coarse sharded <code>RwLock&lt;HashMap&gt;</code> wrapper like{' '}
                <code>DashMap</code> (e.g. 64 shards) still holds a blocking shard lock across resize and forces
                readers to mutate each shard’s <code>RwLock</code> reader count (and holding a <code>DashMap</code> guard
                across <code>.await</code> in Tokio risks deadlocks!). By contrast, <code>scc::HashMap</code> provides
                async-aware bucket locking with incremental resize, and <code>papaya</code> provides lock-free reads and
                cooperative incremental migration backed by <code>seize</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'Dash: Scalable Hashing on Persistent Memory',
              authors: 'Baotong Lu, Xiangpeng Hao, Tianzheng Wang, Eric Lo',
              venue: 'VLDB (PVLDB 13(8))',
              year: 2020,
            },
          ],
        },
        {
          id: 'resizing-tail-stalls-and-skew-cliffs',
          title: 'Production Cliffs: Resize Tail Stalls, Zipfian Skew & False Sharing',
          subtitle: 'Why uniform benchmarks hide P99.9 production collapses',
          tag: 'SOTA · Production Cliffs',
          fragments: 3,
          takeaway:
            'Real workloads fail on three cliffs: stop-the-world resize latency spikes, Zipfian hot-key write skew overwhelming single buckets/nodes, and unpadded size/bucket false sharing.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Resizing Tail-Latency Spikes
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    At 10M entries, a synchronous single-threaded rehash stalls writes for 50–300 ms! Always use
                    extendible segment hashing (<code>Dash</code>), Split-Ordered Lists, or incremental cooperative
                    migration (<code>CHM</code> / <code>papaya</code> / <code>scc</code>) and pre-size capacity at
                    startup.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Zipfian Hot-Key Skew (50/50)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Even with 1M buckets or OLC leaf nodes, if 40% of writes mutate a single hot key (<code>zipf=0.99</code>),
                    every update bounces that ONE bucket/leaf’s cache line across cores—reverting to single-core RTT
                    unless updates use read-check-before-write or Flat Combining / sharded accumulators.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                  <div className="panel-box-title">3. Unpadded Metadata &amp; Prefetchers</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Co-locating <code>size</code>, <code>capacity</code>, or <code>epoch</code> next to read-mostly
                    root pointers poisons reads with constant invalidations. Keep read-only root/table metadata on
                    isolated 128-byte-padded lines away from mutable counters!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking Through the Three Production Cliffs:</strong> (1) <strong>Resize tail stalls</strong>{' '}
                occur when a map locks or rehashes 10M+ entries synchronously—mitigate by pre-sizing and using
                incremental/extendible designs (<code>Dash</code>, <code>papaya</code>, <code>scc</code>). (2){' '}
                <strong>Zipfian hot-key skew</strong> turns a 1M-bucket table back into single-core bottleneck whenever
                most writes hit one key; for idempotent updates (e.g., <code>upsert(hot_key, same_val)</code> or
                deduplication caches), checking the value optimistically <em>before</em> acquiring the write lock cuts
                90%+ of write-side RFO bouncing! (3) <strong>Unpadded metadata</strong> co-locating mutable counters
                with read-mostly root pointers invalidates every reader’s cache line on writes.
              </p>
            </>
          ),
        },
        {
          id: 'perf-c2c-95-5-vs-50-50-benchmark',
          title: 'Benchmarking 95/5 vs. 50/50 Skew with perf c2c HITM Attribution',
          subtitle: 'Separating counter false sharing from true hot-key contention and pointer-chasing LLC misses',
          tag: 'Live Diagnostics · perf c2c',
          takeaway:
            'Run perf c2c across both 95/5 uniform and 50/50 skewed runs: HITM on a global offset means an unsharded counter/lock, while HITM on leaf versionLock means hot-key Zipfian contention.',
          visual: (
            <CodeWalkthrough
              title="Staff Playbook: perf c2c & LLC Attribution Across 95/5 vs. 50/50 Skew"
              filename="bench_index_c2c.sh"
              language="bash"
              code={PERF_C2C_INDEX_CLI}
              steps={[
                {
                  title: 'Baseline 95/5 uniform workload with perf c2c',
                  lines: [1, 2, 3],
                  tag: '95/5 Uniform',
                  explanation:
                    'Under 95/5 uniform traffic, any healthy concurrent index (OLC, papaya, Split-Order) should show near-zero Remote HITM. Any RmtHitm spike here immediately exposes a shared read-side lock (__readers), unpadded table header, or global size counter!',
                },
                {
                  title: 'Stress 50/50 Zipf=0.99 hot-key skew',
                  lines: [5, 6, 7],
                  tag: '50/50 Skew',
                  explanation:
                    'Under 50/50 Zipf skew, compare HITM cache-line offsets: if HITM lands on offset +0x00 (versionLock) of one leaf or bucket, that is true hot-key contention; if HITM hits multiple offsets on one 64 B line, that is false sharing in your bucket/cell array!',
                },
                {
                  title: 'Quantify pointer-chasing misses with perf stat',
                  lines: [9, 10, 11],
                  tag: 'Cache Misses',
                  explanation:
                    'Compare LLC-load-misses and dTLB-load-misses per operation between pointer-heavy structures (Bw-Tree delta chains, SkipLists) and cache-dense structures (ART-OLC, Dash, papaya).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to Read <code>perf c2c</code> Output on a Hash Map or Tree:</strong>
              </p>
              <ul>
                <li>
                  <strong>Multiple offsets (<code>+0x00, +0x08, +0x10</code>) on 1 cache line:</strong> False sharing in
                  unpadded bucket locks or <code>CounterCell[]</code> slots → pad structs to <code>alignas(64)</code> /{' '}
                  <code>CachePadded</code>.
                </li>
                <li>
                  <strong>Single offset on 1 global address (in 95/5):</strong> Global <code>RWLock</code>, global{' '}
                  <code>size</code>, or unsharded <code>GVC</code> → switch to OLC / <code>LongAdder</code> / EBR.
                </li>
                <li>
                  <strong>Single offset on 1 bucket/leaf (only in 50/50 Zipf):</strong> True hot-key skew → add
                  optimistic no-op check, per-core combining, or key-level sharding.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-ch6-synthesis',
          title: 'Chapter 7 Synthesis Check: perf c2c Attribution & Engine Selection',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          takeaway:
            'When 95/5 ordered range scans scale poorly due to delta-chain LLC misses and reader lock RFOs, ART-OLC / B+Tree-OLC with EBR+MVCC or padded CounterCells fixes both.',
          visual: (
            <CheckQuestion
              scenario={`A 64-core storage engine benchmarks an ordered in-memory index under 95% point/range reads and 5% inserts:\n  • Global RWLock B+Tree collapses at 8 cores (perf c2c: 62,000 RmtHitm on +0x00 __readers)\n  • OpenBw-Tree eliminates the __readers HITM, yet single-thread & 64-core read latency is 4x slower than expected with high LLC-load-misses per lookup.`}
              prompt="Why did OpenBw-Tree suffer 4x slower lookups with high LLC misses, and which architecture resolves BOTH bottlenecks?"
              options={[
                {
                  id: 'a',
                  label: 'OpenBw-Tree chases heap-allocated delta-record linked lists and Mapping Table indirections per lookup; switch to B+Tree-OLC or ART-OLC (versionLock + EBR + contiguous nodes)',
                  detail: 'OLC eliminates read-side RFOs like Bw-Tree while scanning dense contiguous nodes in L1/L2 without delta chains.',
                },
                {
                  id: 'b',
                  label: 'OpenBw-Tree uses Split-Ordered bit-reversal, which destroys B+Tree key ordering',
                  detail: 'Bit-reversed keys scatter adjacent ranges across memory.',
                },
                {
                  id: 'c',
                  label: 'OpenBw-Tree lacks a global atomic size() counter, causing threads to scan the whole tree on every insert',
                  detail: 'Missing CounterCells forces O(N) size traversals.',
                },
                {
                  id: 'd',
                  label: 'Replace OpenBw-Tree with a single-threaded TSX RTM global fallback lock',
                  detail: 'Hardware transactions eliminate LLC misses by locking L1d across all 64 cores.',
                },
              ]}
              correctId="a"
              explanation="Wang et al. (SIGMOD 2018) showed OpenBw-Tree's Mapping Table indirection and prepended delta chains force multiple dependent L3/DRAM cache misses on every lookup (plus Mapping Table CAS bouncing and consolidation pauses). Switching to Optimistic Lock Coupling (B+Tree-OLC or ART-OLC with EBR and LongAdder-style padded counters) keeps reads zero-RFO while operating on dense, prefetcher-friendly contiguous nodes—and pairs cleanly with MVCC versions when linearizable range scans are needed!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how Chapters 1–7 now form a unified systems foundation: from Linearizability and memory models
                (Ch 1–2), locks and contention physics (Ch 3), Transactional Memory &amp; Opacity (Ch 4), lock-free
                primitives &amp; SMR (Ch 5), Elimination, Wait-Free Helping &amp; Durable Linearizability (Ch 6), to
                production concurrent hash tables and ordered indexes (Ch 7). Next,{' '}
                <strong>Chapter 8</strong> moves up to work-stealing runtime schedulers (Go GMP, Tokio, Java Virtual
                Threads)!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
