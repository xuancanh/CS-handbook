import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { TransactionalMemoryLab } from './labs/TransactionalMemoryLab';

function ComposabilityFailureSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between non-composable fine-grained locks causing AB-BA deadlock and composable atomic transactions"
    >
      <defs>
        <marker id="tm-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="tm-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Fine-Grained Locks */}
      <rect x="12" y="10" width="400" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Fine-Grained Locks Do NOT Compose (AB–BA Deadlock)
      </text>

      <rect x="26" y="46" width="174" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="113" y="65" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T1: transfer(A → B)
      </text>
      <text x="113" y="83" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. lock(A) ✓
      </text>
      <text x="113" y="97" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2. wait lock(B)...
      </text>

      <rect x="224" y="46" width="174" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="311" y="65" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T2: transfer(B → A)
      </text>
      <text x="311" y="83" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. lock(B) ✓
      </text>
      <text x="311" y="97" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2. wait lock(A)...
      </text>

      <path d="M 200 72 L 224 72" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#tm-arr-bad)" />
      <path d="M 224 88 L 200 88" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#tm-arr-bad)" />

      <rect x="26" y="116" width="372" height="78" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="38" y="136" fontSize="10" fontWeight="700" fill="var(--danger)">
        Why Lock Ordering Breaks Abstraction Boundaries:
      </text>
      <text x="38" y="153" fontSize="9.3" fill="var(--text-secondary)">
        • Map1.move(k1) + Map2.insert(k2) hides internal locks inside libraries.
      </text>
      <text x="38" y="169" fontSize="9.3" fill="var(--text-secondary)">
        • Naive sequential locking leaks half-updated state (A+B temporarily wrong!).
      </text>
      <text x="38" y="185" fontSize="9.3" fill="var(--text-secondary)">
        • One coarse global lock restores safety—but kills multicore parallelism.
      </text>

      {/* Right: Transactional Memory */}
      <rect x="428" y="10" width="400" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="442" y="32" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Declarative atomic &#123; ... &#125; Composes Optimistically
      </text>

      <rect x="442" y="46" width="174" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="529" y="65" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T1: atomic &#123; A-=30; B+=30 &#125;
      </text>
      <text x="529" y="83" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Disjoint from (C,D)?
      </text>
      <text x="529" y="97" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Runs in parallel! ✓
      </text>

      <rect x="640" y="46" width="174" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="727" y="65" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T3: atomic &#123; C-=10; D+=10 &#125;
      </text>
      <text x="727" y="83" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        No lock order needed
      </text>
      <text x="727" y="97" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Commits atomically! ✓
      </text>

      <rect x="442" y="116" width="372" height="78" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="454" y="136" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Transactional Guarantees (All-or-Nothing + Isolation):
      </text>
      <text x="454" y="153" fontSize="8.7" fill="var(--text-secondary)">
        • Atomicity: All writes commit together or roll back cleanly.
      </text>
      <text x="454" y="169" fontSize="8.7" fill="var(--text-secondary)">
        • Composability: Wrap f(); g(); inside atomic &#123; ... &#125; directly.
      </text>
      <text x="454" y="185" fontSize="8.7" fill="var(--text-secondary)">
        • Parallelism: Run concurrently; retry only on R/W conflict.
      </text>
    </svg>
  );
}

function ZombieOpacitySvg() {
  return (
    <svg
      viewBox="0 0 840 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Timeline showing a zombie transaction violating opacity by observing inconsistent values x=1 and y=0 before reaching commit validation"
    >
      <rect x="12" y="10" width="816" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Why Serializability Isn’t Enough: Zombie Transaction Observing Inconsistent Snapshot (x=1, y=0)
      </text>

      {/* Initial invariant */}
      <rect x="26" y="44" width="170" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="111" y="63" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Initial: x=0, y=0
      </text>
      <text x="111" y="79" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Invariant: x == y
      </text>

      {/* T1 timeline */}
      <text x="26" y="114" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">T1 (Writer)</text>
      <rect x="122" y="98" width="136" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="190" y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">tx_write(x = 1)</text>
      <rect x="380" y="98" width="196" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="478" y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">tx_write(y = 1); commit()</text>

      {/* T2 timeline */}
      <text x="26" y="156" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">T2 (Reader)</text>
      <rect x="264" y="140" width="110" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="319" y="156" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">read(y) → 0</text>
      <rect x="582" y="140" width="112" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="638" y="156" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">read(x) → 1</text>
      <rect x="700" y="140" width="116" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="758" y="156" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--danger)">1/(x-y)? BOOM!</text>

      <rect x="26" y="174" width="790" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="421" y="189" textAnchor="middle" fontSize="9.6" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--danger)">
        Even if T2 would abort at commit(), an aborted zombie reading x=1, y=0 can divide-by-zero, loop forever, or deref garbage!
      </text>
    </svg>
  );
}

function Tl2StripedVlockSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="TL2 striped version-lock table mapping heap addresses to 64-bit vlock words alongside Global Version Clock and thread-local read and write sets"
    >
      {/* Left: Global Version Clock & Thread Sets */}
      <rect x="12" y="10" width="382" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Thread-Local Logs + Global Version Clock (GVC)
      </text>

      <rect x="26" y="44" width="168" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="110" y="63" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        GVC = 42
      </text>
      <text x="110" y="80" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Monotonic atomic uint64
      </text>

      <rect x="206" y="44" width="174" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="293" y="63" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        rv = GVC (at start)
      </text>
      <text x="293" y="80" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Read-Version Snapshot = 42
      </text>

      <rect x="26" y="102" width="168" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="36" y="121" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Read-Set (R)</text>
      <text x="36" y="140" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">(addr=0x1040, ver=39)</text>
      <text x="36" y="156" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">(addr=0x2080, ver=42)</text>
      <text x="36" y="176" fontSize="8.8" fill="var(--text-muted)">Re-validated at commit!</text>

      <rect x="206" y="102" width="174" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="216" y="121" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Redo Write-Set (W)</text>
      <text x="216" y="140" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">(0x2080 → val=$70)</text>
      <text x="216" y="156" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">(0x30C0 → val=$130)</text>
      <text x="216" y="176" fontSize="8.8" fill="var(--text-muted)">Buffered until commit!</text>

      {/* Right: Striped vlock Table */}
      <rect x="410" y="10" width="418" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="424" y="31" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        Striped Ownership &amp; Version Table: vlock[hash(addr)]
      </text>

      {[
        { idx: 'stripe[12]', addr: '0x1040 (A)', lock: '0', ver: '39', tone: 'ok' },
        { idx: 'stripe[47]', addr: '0x2080 (B)', lock: '1 (T1)', ver: '42', tone: 'warn' },
        { idx: 'stripe[89]', addr: '0x30C0 (C)', lock: '1 (T1)', ver: '18', tone: 'warn' },
      ].map((row, i) => (
        <g key={row.idx} transform={`translate(424, ${46 + i * 48})`}>
          <rect
            x="0"
            y="0"
            width="390"
            height="38"
            rx="6"
            fill={row.tone === 'warn' ? 'var(--warn-soft)' : 'var(--ok-soft)'}
            stroke={row.tone === 'warn' ? 'var(--warn)' : 'var(--ok)'}
          />
          <text x="12" y="23" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.idx}
          </text>
          <text x="108" y="23" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {row.addr}
          </text>
          <text x="220" y="23" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={row.tone === 'warn' ? 'var(--warn)' : 'var(--ok)'}>
            lock={row.lock} | ver={row.ver}
          </text>
        </g>
      ))}
      <text x="424" y="196" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 word per stripe (e.g. 1M entries × 8 B = 8 MiB) — zero inline object bloat!
      </text>
    </svg>
  );
}

const TL2_CODE = `// Simplified TL2 (Dice, Shalev, Shavit - DISC 2006)
uint64_t gvc = 0; // Global Version Clock (padded to 64B)

bool tx_read(Tx *tx, uint64_t *addr, uint64_t *out) {
  if (write_set_lookup(&tx->W, addr, out)) return true; // read-your-own-writes
  uint64_t v1 = atomic_load_explicit(&vlock[stripe(addr)], memory_order_acquire);
  if ((v1 & 1) || (v1 >> 1) > tx->rv) return false;     // locked or newer -> ABORT
  uint64_t val = *addr;                                 // speculative read
  atomic_thread_fence(memory_order_acquire);            // order read before v2 check
  uint64_t v2 = atomic_load_explicit(&vlock[stripe(addr)], memory_order_relaxed);
  if (v1 != v2) return false;                           // concurrent writer -> ABORT
  read_set_append(&tx->R, addr, v1 >> 1);
  *out = val;
  return true;
}

bool tx_commit(Tx *tx) {
  if (tx->W.len == 0) return true;                      // read-only fast-path!
  if (!lock_write_set_sorted(&tx->W)) return false;     // lock in addr order (no deadlock)
  uint64_t wv = atomic_fetch_add_explicit(&gvc, 1, memory_order_acq_rel) + 1;
  if (wv != tx->rv + 1) {                               // validate R only if another tx committed
    for (each (addr, rver) in tx->R) {
      uint64_t cur = atomic_load_explicit(&vlock[stripe(addr)], memory_order_acquire);
      if ((cur & 1) && !in_write_set(&tx->W, addr)) { unlock_all(&tx->W); return false; }
      if ((cur >> 1) > tx->rv) { unlock_all(&tx->W); return false; }
    }
  }
  apply_write_set(&tx->W);                              // publish buffered writes to memory
  unlock_write_set_with_version(&tx->W, wv);            // release stores: (wv << 1) | 0
  return true;
}`;

export const transactionalMemoryAndOpacityTopic: Topic = {
  id: 'transactional-memory-and-opacity',
  number: '4.1',
  title: 'Transactional Memory, Opacity & STM Version-Clocks',
  summary:
    'Why fine-grained locks fail to compose, optimistic atomicity, Guerraoui–Kapalka Opacity & privatization safety, and the TL2 / TinySTM global version-clock algorithms.',
  status: 'ready',
  sections: [
    {
      id: 'composability-and-opacity-theory',
      number: '4.1.1',
      title: 'Why Locks Don’t Compose, Optimistic Atomicity & Opacity',
      depth: 'concept',
      summary:
        'From AB–BA lock-ordering modularity collapse to optimistic multi-key transactions, Guerraoui–Kapalka Opacity (forbidding zombie reads), and privatization/publication safety.',
      prerequisites: [
        'Chapter 1: Linearizability, Locality/Compositionality, and Progress Guarantees',
        'Chapter 2: Happens-Before, Acquire/Release fences, and Data Races',
        'Chapter 3: AB–BA lock deadlocks, coarse vs. fine-grained locking, and RFO contention',
      ],
      terms: [
        'Transactional Memory (TM)',
        'Composability',
        'Opacity',
        'Zombie Transaction',
        'Privatization Safety',
        'Publication Safety',
      ],
      slides: [
        {
          id: 'why-locks-fail-to-compose',
          title: 'Why Fine-Grained Locks Fail to Compose',
          subtitle: 'Combining two individually bug-free locked modules reintroduces AB–BA deadlocks or broken multi-key invariants',
          tag: 'Concept · Composability',
          fragments: 3,
          takeaway:
            'Fine-grained locks are not composable because safe lock acquisition requires global ordering across encapsulated abstractions; Transactional Memory composes declaratively.',
          visual: (
            <div className="lab-card">
              <ComposabilityFailureSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">1. The Composition Trap</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Suppose a hash table exposes thread-safe <code>insert()</code> and <code>remove()</code>. Moving a
                      key atomically from bucket/map <code>A</code> to <code>B</code> cannot be built from those two
                      calls without exposing internal locks!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">2. AB–BA vs. Invariant Gaps</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Unlocking <code>A</code> before locking <code>B</code> lets an observer read <code>A+B</code>{' '}
                      mid-transfer (broken invariant). Holding both locks risks <code>AB–BA</code> deadlock unless callers
                      enforce a global lock order across libraries.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Optimistic Atomicity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Transactional Memory</strong> (Herlihy &amp; Moss 1993; Shavit &amp; Touitou 1995) wraps
                      arbitrary code in <code>atomic &#123; ... &#125;</code>: threads execute speculatively in parallel
                      and abort/retry only if actual read/write sets conflict.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 1, Herlihy &amp; Wing’s <strong>Locality Theorem</strong> proved that linearizable objects
                compose effortlessly—<em>per single object</em>. However, composing an atomic multi-object operation
                (like transferring an element between two separate hash tables or two bank accounts <code>A</code> and{' '}
                <code>B</code>) cannot be done automatically by calling two separate linearizable methods sequentially.
              </p>
              <Callout kind="invariant" title="Pessimistic Locks vs. Optimistic Transactions">
                A lock is <strong>pessimistic</strong>: it assumes conflict will occur and blocks every other thread from
                touching the protected shard even when access patterns are disjoint or read-only. Transactional Memory
                is <strong>optimistic</strong>: it executes concurrently assuming conflicts are rare, tracks the Read-Set
                and Write-Set, and commits atomically—or rolls back invisibly—at the end of the block.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Transactional Memory: Architectural Support for Lock-Free Data Structures',
              authors: 'Maurice Herlihy & J. Eliot B. Moss',
              venue: 'ACM ISCA',
              year: 1993,
            },
            {
              label: 'Software Transactional Memory',
              authors: 'Nir Shavit & Dan Touitou',
              venue: 'ACM PODC',
              year: 1995,
            },
          ],
        },
        {
          id: 'optimistic-atomicity-trace',
          title: 'Worked Example: Optimistic Bank Transfer & Concurrent Audit',
          subtitle: 'Tracing buffered redo writes, read-set validation, and conflict detection on a 2-account invariant',
          tag: 'Concept · Worked Trace',
          takeaway:
            'By buffering writes in a thread-local redo log and validating the read-set at commit, disjoint transfers run in parallel while conflicting audits abort and retry cleanly.',
          visual: (
            <StateTrace
              title="Optimistic Execution: T1 transfer(A→B, $30) vs. T2 audit(A + B)"
              columns={['Component', 'State', 'Invariant A+B']}
              steps={[
                {
                  label: 'Initial State',
                  summary: 'Both accounts hold $100 each (invariant A + B = $200). T1 and T2 start optimistically.',
                  status: 'normal',
                  state: {
                    'Memory (A, B)': 'A = $100, B = $100',
                    'T1 Local Write-Set': 'empty',
                    'T2 Local Read-Set': 'empty',
                    'Invariant (A + B)': '$200 ✓',
                  },
                },
                {
                  label: 'T1 Buffers Writes',
                  summary: 'T1 reads A ($100), B ($100) and records new values A=$70, B=$130 in its private redo log—main memory stays $100/$100!',
                  status: 'normal',
                  state: {
                    'Memory (A, B)': 'A = $100, B = $100 (unchanged)',
                    'T1 Local Write-Set': '{A → $70, B → $130}',
                    'T2 Local Read-Set': 'reading A = $100 (v=0)',
                    'Invariant (A + B)': '$200 (visible to T2)',
                  },
                },
                {
                  label: 'T1 Commits Atomically',
                  summary: 'T1 validates its read-set, publishes A=$70 and B=$130 atomically, and advances version clock 0 → 1.',
                  status: 'ok',
                  state: {
                    'Memory (A, B)': 'A = $70, B = $130 (v=1)',
                    'T1 Local Write-Set': 'Committed!',
                    'T2 Local Read-Set': '{A = $100 @ v=0}',
                    'Invariant (A + B)': '$200 (at v=1)',
                  },
                },
                {
                  label: 'T2 Detects Conflict & Retries',
                  summary: 'When T2 attempts to read B (v=1) or validate A, it detects version change 0 → 1, aborts cleanly, and retries at v=1 to see $70 + $130 = $200!',
                  status: 'fault',
                  state: {
                    'Memory (A, B)': 'A = $70, B = $130 (v=1)',
                    'T1 Local Write-Set': 'Done',
                    'T2 Local Read-Set': 'Aborted → Retry reads ($70, $130)',
                    'Invariant (A + B)': '$200 ✓ (never saw $100+$130!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of the 4-Step Optimistic Trace:</strong> Follow how <code>T1</code> and{' '}
                <code>T2</code> execute concurrently without holding locks up front. In Step 2, <code>T1</code> buffers{' '}
                <code>A=$70, B=$130</code> in its private <strong>redo log</strong> (deferred update), so shared memory
                still holds <code>($100, $100)</code> and <code>T2</code> never observes a half-updated transfer. In
                Step 3, <code>T1</code> validates its read-set, applies both writes atomically, and bumps the version
                from <code>0</code> to <code>1</code>.
              </p>
              <p>
                In Step 4, when <code>T2</code> checks <code>B</code> (at version <code>1</code>) against its earlier
                read of <code>A</code> (at version <code>0</code>), the version mismatch aborts <code>T2</code> cleanly
                before it can report <code>$100 + $130 = $230</code>—then retries and reads <code>($70, $130)</code>.
                The alternative—<strong>undo-log eager updates</strong>—writes directly to shared memory and replays
                saved old values on abort (requiring write locks during execution so peers never read dirty writes).
              </p>
            </>
          ),
        },
        {
          id: 'opacity-guerraoui-kapalka',
          title: 'Opacity (Guerraoui & Kapalka 2008): Stopping Zombie Reads',
          subtitle: 'Why database Serializability is insufficient for in-memory C/C++/Rust transactions',
          tag: 'Formal Theory · Opacity',
          fragments: 3,
          takeaway:
            'Opacity strengthens Serializability by requiring EVERY transaction—including transactions that eventually abort—to observe a consistent global state at every single step.',
          visual: (
            <div className="lab-card">
              <ZombieOpacitySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">1. Serializability Gap</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Classic database <em>Serializability</em> only constrains committed transactions; an aborted
                      transaction is ignored. In SQL, an engine catches errors and rolls back cleanly.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Zombie Transactions in Memory
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In C/C++/Rust, transactional code executes directly on CPU registers and pointers! If an in-flight{' '}
                      <em>zombie</em> reads inconsistent <code>(x=1, y=0)</code>, it can divide by <code>x - y</code>,
                      spin forever in <code>while (x != y)</code>, or dereference a wild pointer before reaching commit!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Formal Definition of Opacity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Guerraoui &amp; Kapalka (PPoPP 2008): A history is <strong>Opaque</strong> iff there exists a
                      total sequential order preserving real-time precedence in which <em>every</em> read of{' '}
                      <em>both committed and aborted</em> transactions matches a single consistent prefix.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Opacity is the foundational correctness criterion for Transactional Memory, analogous to Linearizability
                for single shared objects (Chapter 1). Note the subtle cost: enforcing Opacity means a transaction{' '}
                <em>cannot</em> wait until commit time to validate its reads. Every transactional read{' '}
                <code>tx_read(addr)</code> must verify that the newly read value is mutually consistent with all
                previously read values in the transaction’s Read-Set—either via incremental re-validation (costing{' '}
                <span className="mono">O(|R|²)</span> total for <span className="mono">|R|</span> reads!) or via a{' '}
                <strong>Global Version Clock</strong> like TL2 (<span className="mono">O(1)</span> per read!).
              </p>
              <Callout kind="research" title="Strict Serializability vs. Opacity vs. TMS1">
                Notice the hierarchy: <strong>Opacity</strong> implies <strong>Strict Serializability</strong> (committed
                transactions preserve real-time precedence), plus consistency of aborted/in-flight prefixes. Weakened
                models such as <strong>TMS1</strong> (Doherty et al.) relax single-global-history visibility across
                aborted transactions while still forbidding impossible zombie states—useful when modeling subtle hardware
                HTM speculation.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'On the Correctness of Transactional Memory',
              authors: 'Rachid Guerraoui & Michal Kapalka',
              venue: 'ACM SIGPLAN PPoPP',
              year: 2008,
              note: 'Defines Opacity and proves the O(|R|) validation complexity implications.',
            },
          ],
        },
        {
          id: 'privatization-and-publication-safety',
          title: 'Privatization & Publication Safety: The Non-Transactional Boundary',
          subtitle: 'Why an STM that validates only transactional reads can still corrupt memory when pointers cross into non-transactional code',
          tag: 'Formal Theory · Safety Proofs',
          takeaway:
            'Even an Opaque STM suffers Use-After-Free or stale reads if a transaction privatizes or publishes a pointer without quiescing concurrent in-flight transactions.',
          visual: (
            <SequenceDiagram
              title="Privatization Race: T1 Unlinks & Frees Node P Outside Tx While Doomed T2 Still Reads P"
              actors={[
                { id: 't1', label: 'Thread T1 (Privatizer)', sublabel: 'tx { head = NULL } then free(P)' },
                { id: 'mem', label: 'Shared Memory', sublabel: 'head → P(val=42)' },
                { id: 't2', label: 'Thread T2 (Doomed Tx)', sublabel: 'Reads head → P inside tx' },
              ]}
              steps={[
                {
                  from: 't2',
                  to: 'mem',
                  label: 'T2 inside tx: ptr = tx_read(head) → P',
                  detail: 'T2 reads shared pointer P before T1 updates head. T2 is about to read P->val inside its transaction.',
                  cost: 'Speculative',
                },
                {
                  from: 't1',
                  to: 'mem',
                  label: 'T1 tx { head = NULL; } commits!',
                  detail: 'T1 atomically removes P from shared visibility. Under naive STM, T1 believes P is now completely private to T1!',
                  cost: 'Commit',
                },
                {
                  from: 't1',
                  to: 't1',
                  label: 'T1 runs non-transactional free(P) / memset(0)!',
                  detail: 'Outside any transaction, T1 mutates or frees P directly—bypassing STM locks/version checks!',
                  kind: 'fault',
                },
                {
                  from: 't2',
                  to: 'mem',
                  label: 'T2 reads P->val (before its next validation)',
                  detail: 'EVEN THOUGH T2 WILL ABORT, T2 hits Use-After-Free or torn memory! Fixing this requires a privatization fence / quiescent barrier in commit.',
                  kind: 'fault',
                },
                {
                  from: 'mem',
                  to: 't1',
                  label: 'Fix: Quiescent / Fence Privatization Protocol',
                  detail: 'Before T1 exits tx_commit(), T1 waits until every concurrent active transaction using old snapshot rv < wv either aborts or finishes (Menon et al. PLDI 2008).',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Privatization vs. Publication Safety</strong> (Spear et al. PPoPP 2007; Menon et al. PLDI 2008):
              </p>
              <ul>
                <li>
                  <strong>Privatization Problem:</strong> Transaction <code>T1</code> removes an object <code>P</code>{' '}
                  from shared memory and then accesses or frees <code>P</code> <em>non-transactionally</em>. If lazy
                  commit or delayed validation lets an already-started transaction <code>T2</code> read <code>P</code>{' '}
                  concurrently with <code>T1</code>’s non-transactional writes/<code>free(P)</code>, <code>T2</code>{' '}
                  suffers a data race / Use-After-Free!
                </li>
                <li>
                  <strong>Publication Problem (Dual):</strong> Thread <code>T1</code> initializes <code>P-&gt;val = 99</code>{' '}
                  non-transactionally, then executes <code>atomic &#123; shared_ptr = P; &#125;</code>. If{' '}
                  <code>T2</code> reads <code>shared_ptr == P</code> transactionally and reads <code>P-&gt;val</code>,
                  the STM must ensure a proper <code>release/acquire</code> happens-before edge so <code>T2</code> never
                  observes uninitialized <code>P-&gt;val</code> (and in eager-undo STMs, an aborting publisher must not
                  corrupt speculative readers!).
                </li>
              </ul>
              <Callout kind="invariant" title="Privatization Proof Sketch (Quiescence Barrier)">
                An STM is <strong>privatization-safe</strong> if <code>tx_commit()</code> establishes a{' '}
                <em>quiescent barrier</em> (either via a global sequence counter scan or Epoch-Based Reclamation from
                Chapter 5) ensuring no active transaction holding a read-version older than the privatizing commit
                remains in-flight before <code>tx_commit()</code> returns to non-transactional code.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Single Global Lock Semantics in a Weakly Atomic STM',
              authors: 'Vijay Menon, Steven Balensiefer, Tatiana Shpeisman, Ali-Reza Adl-Tabatabai, et al.',
              venue: 'ACM SIGPLAN PLDI',
              year: 2008,
            },
            {
              label: 'Privatization Techniques for Software Transactional Memory',
              authors: 'Michael F. Spear, Virendra J. Marathe, Luke Dalessandro, Michael L. Scott',
              venue: 'ACM PODC',
              year: 2007,
            },
          ],
        },
        {
          id: 'check-opacity-and-privatization',
          title: 'Diagnostic Check: Opacity vs. Serializability & Privatization',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          takeaway:
            'Opacity protects in-flight aborted transactions from zombie inconsistencies, while privatization safety protects non-transactional code after an object is unlinked.',
          visual: (
            <CheckQuestion
              scenario="An STM runtime guarantees Strict Serializability for all committed transactions by buffering writes and validating the entire read-set ONLY inside tx_commit(). Inside a transaction, a thread reads two integers A and B (maintained under invariant A == B) and executes: if (A != B) { int x = 1 / (A - B); } else { ... }"
              prompt="Wait: if A != B can never occur for committed transactions, why does this STM crash in production with SIGFPE?"
              options={[
                {
                  id: 'a',
                  label: 'Because Strict Serializability does not prevent in-flight aborted transactions from observing inconsistent (A, B) zombie snapshots before tx_commit()',
                  detail: 'A concurrent commit updating A and B lets a reader see old A and new B, failing Opacity and crashing before validation runs.',
                },
                {
                  id: 'b',
                  label: 'Because redo logs always invert lock acquisition order when A and B map to the same stripe',
                  detail: 'Striped vlocks deadlock when two variables hash to identical indices.',
                },
                {
                  id: 'c',
                  label: 'Because the CPU store buffer delays integer division until after tx_commit() unlocks',
                  detail: 'Hardware division traps execute speculatively outside the transaction boundary.',
                },
                {
                  id: 'd',
                  label: 'Because Strict Serializability forbids read-only transactions from sharing a global version clock',
                  detail: 'Version clocks require every reader to acquire write locks at tx_start().',
                },
              ]}
              correctId="a"
              explanation="Validating the read-set only at tx_commit() satisfies Serializability for committed transactions, but VIOLATES Opacity (Guerraoui & Kapalka 2008). A transaction that reads old A before a concurrent commit and new B after that commit sees A != B in-flight—hitting divide-by-zero (or an infinite loop) as a doomed zombie transaction before ever reaching tx_commit()!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Commit-Time Validation Alone Fails:</strong> In a database SQL engine, the runtime catches
                division-by-zero or traps inside a sandboxed VM and rolls back. In native C/C++/Rust memory, a doomed
                transaction executes directly on CPU registers and raw pointers: reading stale <code>A</code> and new{' '}
                <code>B</code> violates the invariant <code>A == B</code> <em>mid-transaction</em> and crashes with{' '}
                <code>SIGFPE</code> (or dereferences a garbage pointer) before ever reaching <code>tx_commit()</code>.
              </p>
              <p>
                This is why <strong>Opacity</strong> (Guerraoui &amp; Kapalka 2008) requires every STM read to verify
                snapshot consistency immediately (as TL2 and TinySTM do on every <code>tx_read()</code>), rather than
                deferring validation until commit.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'tl2-tinystm-and-lab',
      number: '4.1.2',
      title: 'TL2 / TinySTM Version-Clocks & Interactive Simulator',
      depth: 'mechanism',
      summary:
        'Deep dive into TL2 Global Version-Clock + striped vlocks, TinySTM encounter-time vs. commit-time locking with timestamp extension, and an interactive TM simulator.',
      prerequisites: [
        'Section 4.1.1: Opacity, optimistic read/write sets, and privatization safety',
      ],
      terms: [
        'TL2 (Transactional Locking II)',
        'Global Version Clock (GVC)',
        'Striped vlock',
        'TinySTM',
        'Encounter-Time vs. Commit-Time Locking',
        'Timestamp Extension',
      ],
      slides: [
        {
          id: 'tl2-data-structures-and-vlock',
          title: 'TL2 (Dice, Shalev, Shavit 2006): Global Version Clock & Striped vlocks',
          subtitle: 'Achieving O(1) read-time Opacity checks without O(|R|²) re-validation or inline object lock bloat',
          tag: 'Mechanism · TL2 Layout',
          fragments: 2,
          takeaway:
            'TL2 maps every address to a 64-bit striped vlock [version | lock_bit] and compares versions against a start-time Global Version Clock snapshot rv for O(1) Opacity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Tl2StripedVlockSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <BitField
                    title="64-bit TL2 Striped vlock Entry (vlock[hash(addr)])"
                    wordWidthLabel="64-bit atomic uint64_t"
                    defaultSelectedId="lock"
                    segments={[
                      {
                        id: 'version',
                        bits: '63:1',
                        name: 'version_stamp',
                        value: '63 bits',
                        widthWeight: 4.5,
                        tone: 'teal',
                        description:
                          'Stores the Global Version Clock (GVC) value of the last transaction that committed a write to any address in this stripe.',
                        hardwareEffect: 'If (vlock >> 1) <= tx->rv, the memory location has NOT changed since tx started!',
                      },
                      {
                        id: 'lock',
                        bits: '0',
                        name: 'LOCK',
                        value: '1 bit',
                        widthWeight: 1.1,
                        tone: 'warn',
                        description:
                          'Bit 0 indicates an active commit holds exclusive write ownership of this stripe (preventing concurrent commits or dirty reads).',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">Why O(1) Per-Read Opacity Works</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Because <code>rv = GVC</code> is sampled at <code>tx_start()</code> and every committed write sets{' '}
                      <code>vlock = wv &gt; rv</code>, verifying <code>!locked &amp;&amp; (vlock &gt;&gt; 1) &lt;= rv</code>{' '}
                      proves ALL locations read so far belong to the exact consistent snapshot at time <code>rv</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Reading the TL2 Diagram &amp; BitField Together:</strong> On the left side of the diagram, every
                thread maintains a private Read-Set <code>R</code>, a Redo Write-Set <code>W</code>, and a start
                snapshot <code>rv</code> sampled from the Global Version Clock (<code>GVC = 42</code>). On the right,
                all heap addresses map by hash into a shared array of 64-bit <code>vlock</code> words whose layout is
                shown in the BitField below: bit <code>0</code> is the exclusive commit lock, and bits <code>[63:1]</code>{' '}
                hold the version stamp of the last transaction that modified that stripe.
              </p>
              <p>
                Embedding a 64-bit lock inside every user struct bloats small objects and forces schema changes; hash
                striping into a fixed table (e.g., <code>2^20</code> entries = 8 MiB) avoids object bloat completely.
                False conflicts between two addresses hashing to the same stripe only cause rare aborts—never wrong
                answers.
              </p>
            </>
          ),
          references: [
            {
              label: 'Transactional Locking II',
              authors: 'Dave Dice, Ori Shalev, Nir Shavit',
              venue: 'DISC (LNCS 4167)',
              year: 2006,
            },
          ],
        },
        {
          id: 'tl2-algorithm-walkthrough',
          title: 'TL2 Read, Write & Commit Validation Walkthrough',
          subtitle: 'Exact fences, sorted write-lock acquisition, and the wv == rv + 1 fast-path optimization',
          tag: 'Mechanism · TL2 Code',
          takeaway:
            'TL2 validates v1 == v2 around every speculative load, locks write-set stripes in address order at commit, bumps GVC, and skips read-set re-validation when wv == rv + 1.',
          visual: (
            <CodeWalkthrough
              title="TL2 Commit-Time Locking & Version-Clock Protocol"
              filename="tl2_core.c"
              language="c"
              code={TL2_CODE}
              steps={[
                {
                  title: 'Speculative read + pre/post vlock sandwich',
                  lines: [4, 5, 6, 7, 8, 9, 10, 11],
                  tag: 'Opacity Read',
                  explanation:
                    'Check write-set first (read-your-own-writes). Otherwise load vlock v1 (acquire): if locked or version > rv, abort immediately! Read *addr, issue fence, reload vlock v2: if v1 != v2, a writer raced mid-read → abort!',
                },
                {
                  title: 'Read-only commit fast path',
                  lines: [16, 17],
                  tag: '0 Locks',
                  explanation:
                    'If W is empty, every read already satisfied vlock <= rv at read time—meaning the entire read-set was simultaneously valid at timestamp rv! Commit immediately with ZERO locks and ZERO GVC increments.',
                },
                {
                  title: 'Sorted write-lock + GVC increment',
                  lines: [18, 19],
                  tag: 'Linearize',
                  explanation:
                    'Acquire vlocks for all addresses in W (sorted by stripe index to eliminate AB-BA deadlock). Then atomically increment GVC via fetch_add(1) to obtain unique commit timestamp wv.',
                },
                {
                  title: 'Read-set validation & wv == rv + 1 shortcut',
                  lines: [20, 21, 22, 23, 24, 25, 26],
                  tag: 'Validate R',
                  explanation:
                    'If wv == rv + 1, NO other writer committed since tx_start()—so R is guaranteed still valid and the validation loop can be skipped! Otherwise verify every entry in R still has version <= rv and is unlocked by others.',
                },
                {
                  title: 'Write-back & release unlock with wv',
                  lines: [27, 28],
                  tag: 'Publish',
                  explanation:
                    'Write all buffered values from W to shared memory, then store (wv << 1) with memory_order_release into each locked vlock stripe so future readers observe the new version atomically.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Subtle Memory-Model Detail (Line 9):</strong> Notice the <code>v1 → *addr → fence → v2</code>{' '}
                sandwich in <code>tx_read</code>. Without a load-load barrier (or <code>acquire</code> on a dependent
                load / <code>seq_cst</code> / <code>atomic</code> read) between reading <code>*addr</code> and reading{' '}
                <code>v2</code>, a weakly ordered CPU (ARM64/RISC-V) could speculatively load <code>v2</code> before{' '}
                <code>*addr</code>, missing a concurrent commit! Moreover, in strict C++20 memory semantics, reading{' '}
                <code>*addr</code> non-atomically while another thread executes <code>apply_write_set</code> is a formal
                data race unless words are accessed via <code>atomic_load(relaxed)</code> (Dalessandro et al. / Boehm).
              </p>
              <Callout kind="pitfall" title="GVC Cache-Line Bouncing Bottleneck">
                Every writing TL2 transaction executes <code>atomic_fetch_add(&amp;gvc, 1)</code> on a single global
                cache line! On 64+ core write-heavy workloads, <code>gvc</code> becomes a severe RFO bottleneck—motivating
                <strong>TL2-GV4 / GV5</strong> (sampling GVC lazily or batching increments) and{' '}
                <strong>TinySTM</strong>’s clock tricks.
              </Callout>
            </>
          ),
        },
        {
          id: 'tinystm-and-validation-math',
          title: 'TinySTM (Felber et al. PPoPP 2008): Encounter-Time & Snapshot Extension',
          subtitle: 'Comparing Commit-Time (TL2) vs. Encounter-Time locking and avoiding needless aborts via timestamp extension',
          tag: 'Mechanism · TinySTM',
          takeaway:
            'TinySTM adds Encounter-Time Locking (early conflict detection) and Timestamp Extension—validating R once to advance rv instead of aborting whenever a disjoint writer bumps GVC.',
          visual: (
            <Derivation
              title="Why Timestamp Extension Cuts False Aborts in Long Read/Write Transactions"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. The TL2 False-Abort Problem on Read-Heavy Scans',
                  tex: 'T_1 \\text{ reads } A (v=10),\\; T_2 \\text{ commits } Z (v=11 \\implies \\text{GVC}=11),\\; T_1 \\text{ reads } X (v=11 > rv=10)',
                  note: 'Even though Z and X are unrelated to A, TL2 sees v(X) = 11 > rv (10) and aborts T1 immediately!',
                },
                {
                  label: '2. TinySTM Timestamp Extension (Re-validate R once)',
                  tex: '\\text{new\\_rv} \\leftarrow \\text{GVC};\\; \\forall (a, v_a) \\in R:\\; \\text{ver}(a) = v_a \\land \\neg\\text{locked}(a) \\implies rv \\leftarrow \\text{new\\_rv}',
                  note: 'Before aborting on ver(X) > rv, TinySTM validates that every previously read address in R STILL has its exact original version. If true, all of R + X are mutually consistent at new_rv!',
                },
                {
                  label: '3. Encounter-Time (ETL) vs. Commit-Time Locking (CTL)',
                  tex: '\\text{ETL}: \\text{lock on } \\text{tx\\_write()} + \\text{undo/wb};\\quad \\text{CTL (TL2)}: \\text{lock at } \\text{tx\\_commit()} + \\text{redo}',
                  note: 'ETL detects write–write conflicts immediately on first write (wasting less work before abort) and eliminates write-set lookup overhead on reads if in-place undo is used, at the cost of undo rollback on abort.',
                },
                {
                  label: '4. Per-Transaction Validation Complexity',
                  tex: '\\text{Cost}_{\\text{TL2}} = O(|R| + |W|);\\quad \\text{Cost}_{\\text{Extend}} = O(|R| \\cdot k_{\\text{ext}} + |W|)',
                  note: 'In typical short transactions (|R| <= 16), Timestamp Extension runs rarely (k_ext <= 1) and turns 50–80% false aborts into clean commits.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walking Through the 4-Step Derivation:</strong> Notice the false-abort problem in Step 1: in pure
                TL2, if <code>T1</code> reads <code>A</code> at <code>rv=10</code> and another thread commits an
                unrelated variable <code>Z</code> bumping <code>GVC</code> to <code>11</code>, <code>T1</code> aborts
                as soon as it reads <code>X</code> (whose version is <code>11 &gt; 10</code>).
              </p>
              <p>
                <strong>TinySTM</strong> (Felber, Fetzer &amp; Riegel, PPoPP 2008) solves this in Step 2 with{' '}
                <strong>Timestamp Extension</strong>: before aborting, it re-validates every entry already in{' '}
                <code>R</code>; if all prior reads still match their recorded versions, <code>rv</code> safely jumps to{' '}
                <code>new_rv = 11</code> and <code>T1</code> keeps running with Opacity preserved. Step 3–4 contrast
                Encounter-Time Locking (lock on write, abort early) against Commit-Time Locking (TL2).
              </p>
            </>
          ),
          references: [
            {
              label: 'Dynamic Performance Tuning of Word-Based Software Transactional Memory (TinySTM)',
              authors: 'Pascal Felber, Christof Fetzer, Torvald Riegel',
              venue: 'ACM SIGPLAN PPoPP',
              year: 2008,
            },
          ],
        },
        {
          id: 'interactive-tm-lab-slide',
          title: 'Interactive Simulator: Opacity, TL2, Intel TSX & Lemming Effect',
          subtitle: 'Step through broken non-opaque STM, TL2 version-clocks, L1d hardware HTM, and Hybrid TM side-by-side',
          tag: 'Interactive Lab',
          takeaway:
            'Compare how TL2 aborts zombie reads in software, how Intel TSX tracks 64 B lines in L1d, and how naive fallback_lock reads trigger the Lemming Effect.',
          visual: <TransactionalMemoryLab />,
          notes: (
            <>
              <p>
                <strong>Suggested Lab Experiments:</strong>
              </p>
              <ol>
                <li>
                  Select <strong>Broken STM (No Opacity)</strong> and step through <code>0 → 4</code> to watch how a
                  transaction doomed to abort still observes <code>(X=130, Y=100)</code> and crashes with{' '}
                  <code>SIGFPE</code> before commit validation runs.
                </li>
                <li>
                  Switch to <strong>TL2 (STM Version-Clock)</strong> and observe how <code>vlock(X) = 11 &gt; rv2 (10)</code>{' '}
                  aborts <code>T2</code> <em>inside</em> <code>tx_read(X)</code>, preserving Opacity.
                </li>
                <li>
                  Switch to <strong>HTM (Intel TSX RTM)</strong> and toggle the scenario to{' '}
                  <strong>9-Way Capacity + Lemming</strong> to watch a 4 KiB-strided L1d set-associativity eviction force
                  one core onto <code>fallback_lock</code>—and trigger a snoop invalidation storm across all concurrent
                  cores!
                </li>
                <li>
                  Finally inspect <strong>Hybrid TM (HyTM)</strong> to see how subscribing HTM transactions to an even{' '}
                  <code>seq_clock</code> allows large STM slow-path transactions without a global lock.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-tl2-validation',
          title: 'Diagnostic Check: TL2 Commit & Version-Clock Validation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          takeaway:
            'In TL2, if wv > rv + 1, tx_commit() MUST re-validate every read-set entry after acquiring write locks because another transaction committed between tx_start() and lock acquisition.',
          visual: (
            <CheckQuestion
              scenario="Thread T1 runs a TL2 transaction with rv = 20. It reads Account A (vlock=18 <= 20), buffers a write to Account B, locks B's vlock, and executes wv = fetch_add(&gvc, 1) + 1, obtaining wv = 23."
              prompt="Why must T1 validate its read-set {A} even though A already passed the (vlock <= 20) check during tx_read(A)?"
              options={[
                {
                  id: 'a',
                  label: 'Because A is guaranteed to be locked by T1’s own write-set stripe',
                  detail: 'Write locks always invalidate previous read-set entries inside the same transaction.',
                },
                {
                  id: 'b',
                  label: 'Because wv == 23 (> rv + 1) proves transactions 21 and 22 committed after T1 started and may have overwritten A before T1’s commit point at wv = 23',
                  detail: 'If A changed at v=21 or 22, T1’s read of A (v=18) and write to B (v=23) would violate Linearizability/Opacity.',
                },
                {
                  id: 'c',
                  label: 'Because TL2 requires every read-only transaction to bump GVC before returning',
                  detail: 'Skipping GVC increments on read-only transactions causes timestamp wrap-around.',
                },
                {
                  id: 'd',
                  label: 'Because fetch_add(&gvc, 1) resets vlock[A] back to zero on x86-64',
                  detail: 'Hardware RMW instructions clear adjacent cache-line version bits.',
                },
              ]}
              correctId="b"
              explanation="When T1 gets wv = 23 while its start snapshot was rv = 20, two other writing transactions (21 and 22) committed between T1's tx_start() and T1's commit! If one of them modified A after T1 read A (or holds a lock on A right now), linearizing T1's write to B at wv = 23 would rely on a stale value of A. Re-validating R after acquiring write locks ensures every entry in R remained unmodified right up to T1's commit linearization point."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Tracing the Version-Clock Timeline:</strong> Thread <code>T1</code> began at <code>rv = 20</code>{' '}
                and read <code>A</code> (version <code>18 ≤ 20</code>). By the time <code>T1</code> locks <code>B</code>{' '}
                and increments <code>GVC</code>, it receives commit timestamp <code>wv = 23</code>. Because{' '}
                <code>23 &gt; 20 + 1</code>, two other writers (<code>21</code> and <code>22</code>) committed in the
                interim—and either one might have modified <code>A</code> after <code>T1</code> read it.
              </p>
              <p>
                Re-validating every entry in <code>R</code> after acquiring write locks guarantees <code>A</code> stayed
                at version <code>≤ 20</code> right up to <code>T1</code>’s linearization point at <code>wv = 23</code>.
                Notice the converse fast path: when <code>wv == rv + 1</code>, no writer committed between{' '}
                <code>rv</code> and <code>wv</code>, so TL2 skips validating <code>R</code> completely!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
