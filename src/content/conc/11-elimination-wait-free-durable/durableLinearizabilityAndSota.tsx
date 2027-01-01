import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { EliminationWaitFreeDurableLab } from './labs/EliminationWaitFreeDurableLab';

function PersistHierarchySvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Volatile CPU write-back caches L1/L2/L3 versus Persistence Domain NVRAM or CXL.mem showing how missing clwb and sfence causes out-of-order cache-line eviction and torn pointers"
    >
      <defs>
        <marker id="pm-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="pm-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Volatile Domain */}
      <rect x="12" y="10" width="388" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="30" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Volatile Domain (Wiped on Power Loss!)
      </text>

      <rect x="26" y="44" width="166" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="109" y="63" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        L1d / L2 / L3 Cache
      </text>
      <text x="109" y="79" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Line A: node-&gt;key = 42
      </text>
      <text x="109" y="94" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        (STILL DIRTY IN L1d!)
      </text>

      <rect x="210" y="44" width="176" height="62" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="298" y="63" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L1d / Store Buffer
      </text>
      <text x="298" y="79" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Line B: head = &amp;node
      </text>
      <text x="298" y="94" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Evicted first by LRU!
      </text>

      <rect x="26" y="122" width="360" height="70" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="206" y="141" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Why Plain Release/Acquire Is NOT Enough!
      </text>
      <text x="206" y="158" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Coherence orders visibility in L1/L3, NOT eviction to NVM.
      </text>
      <text x="206" y="174" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Without clwb(node)+sfence, Line B reaches NVM before Line A!
      </text>

      {/* Persistence Domain */}
      <rect x="440" y="10" width="388" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="454" y="30" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Persistence Domain (ADR / eADR / CXL.mem GPF)
      </text>

      <rect x="454" y="44" width="360" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="634" y="63" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Correct Persist Fence: clwb(node); sfence; CAS(&amp;head);
      </text>
      <text x="634" y="81" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Forces Line A (node) out of CPU cache BEFORE Line B (head)
      </text>

      <rect x="454" y="110" width="174" height="82" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="541" y="130" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ADR / CXL Device
      </text>
      <text x="541" y="147" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        WPQ + Media durable;
      </text>
      <text x="541" y="162" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        CPU caches volatile -&gt;
      </text>
      <text x="541" y="177" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        clwb + sfence REQUIRED
      </text>

      <rect x="640" y="110" width="174" height="82" rx="6" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="727" y="130" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        eADR / Full GPF
      </text>
      <text x="727" y="147" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Battery flushes L1/L2/L3
      </text>
      <text x="727" y="162" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        on power fail, EXCEPT
      </text>
      <text x="727" y="177" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        CPU registers still lost!
      </text>

      <path d="M 386 75 L 452 71" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#pm-arr-ok)" />
      <path d="M 386 156 L 452 156" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#pm-arr-warn)" />
    </svg>
  );
}

const LINK_AND_PERSIST_CODE = `// Link-and-Persist Lock-Free Push (David et al., PLDI 2018)
// Uses bit 0 of pointer as a DIRTY (unpersisted) mark bit!
void durable_push(atomic<uintptr_t>* head, Node* n, int key) {
  n->key = key;
  uintptr_t cur = head->load(memory_order_acquire);
  if (cur & 1ULL) { clwb(head); _mm_sfence(); } // Help persist prior!
  n->next = (Node*)(cur & ~1ULL);
  clwb_range(n, sizeof(Node));                   // 1. Flush payload line(s)
  _mm_sfence();                                  // 2. Order BEFORE publish!

  uintptr_t dirty_n = ((uintptr_t)n) | 1ULL;
  while (!head->compare_exchange_weak(cur, dirty_n, acq_rel)) {
    if (cur & 1ULL) { clwb(head); _mm_sfence(); }
    n->next = (Node*)(cur & ~1ULL);
    clwb_range(&n->next, sizeof(Node*));
    _mm_sfence();
  }
  clwb(head);                                    // 3. Flush head pointer
  _mm_sfence();
  head->compare_exchange_strong(dirty_n, (uintptr_t)n, release);
}

int durable_peek(atomic<uintptr_t>* head) {
  uintptr_t p = head->load(memory_order_acquire);
  if (p & 1ULL) {                                // Flush-on-Read!
    clwb(head); _mm_sfence();                    // Cannot return unpersisted
    head->compare_exchange_strong(p, p & ~1ULL, release);
  }
  Node* n = (Node*)(p & ~1ULL);
  return n ? n->key : EMPTY;
}`;

const PM_DIAGNOSTICS_CLI = `# 1. Measure CAS retry / RFO cache misses vs. elimination hit rate
perf stat -e cycles,instructions,LLC-load-misses,L1-dcache-load-misses \\
  -e offcore_response.demand_rfo.llc_miss.remote_hitm ./elim_stack_bench

# 2. Check for unpadded helping-array false sharing across cores
perf c2c record -F 60000 -- ./wait_free_bench && perf c2c report --stdio

# 3. Verify clwb/sfence persistency invariants with PMTest / Witcher
# PMTest asserts: IS_PERSISTED(node) BEFORE IS_PERSISTED(head)
./witcher_verify --trace ./pmem_trace.log --binary ./durable_index

# 4. Inspect emitted clwb / sfence barriers in compiled machine code
objdump -d -S ./durable_index | grep -E "clwb|clflushopt|sfence|lock cmpxchg"`;

export const durableLinearizabilityAndSotaTopic: Topic = {
  id: 'durable-linearizability-and-sota',
  number: '6.2',
  title: 'Crash Consistency, Durable Linearizability & CXL.mem SOTA',
  summary:
    'Extending Linearizability across power failures on NVRAM and CXL.mem byte-addressable tiers: Durable Linearizability vs. Buffered Durable Linearizability (DISC 2016), clwb/sfence ordering & Link-and-Persist, SOFT & Recipe (2019–2026), CXL.mem Global Persistent Flush, PMTest/Witcher verification, and an interactive multi-mode simulator.',
  status: 'ready',
  sections: [
    {
      id: 'durable-linearizability-and-persist-ordering',
      number: '6.2.1',
      title: 'NVRAM / CXL.mem Persistency, Durable Linearizability & Torn Pointers',
      depth: 'internals',
      summary:
        'Why volatile L1/L3 caches break standard Linearizability on crash, formal Durable vs. Buffered Durable Linearizability (Izraelevitz–Mendes–Scott DISC 2016), Link-and-Persist flush-on-read, and detectable vs. undetectable torn durable pointers.',
      prerequisites: [
        'Topic 6.1 (Elimination, MCAS & Fast-Path/Slow-Path helping)',
        'Chapter 2 (Store Buffers, x86-TSO / ARM64 memory barriers)',
        'Chapter 5 (Pointer LSB mark bits & SMR)',
      ],
      terms: [
        'Durable Linearizability',
        'Buffered Durable Linearizability',
        'clwb / sfence',
        'Link-and-Persist',
        'Flush-on-Read',
        'Torn Durable Pointer',
      ],
      slides: [
        {
          id: 'volatile-caches-and-persistence-domain',
          title: 'Why Cache Coherence Does Not Imply Crash Persistence',
          subtitle: 'CPU L1/L2/L3 write-back caches reorder evictions freely unless constrained by clwb + sfence',
          tag: 'Internals · Persist Ordering',
          fragments: 2,
          takeaway:
            'Acquire/release fences order visibility between CPU caches, NOT write-back eviction order to NVRAM/CXL.mem; every publish pointer needs an explicit clwb + sfence boundary before linking.',
          visual: (
            <div className="lab-card">
              <PersistHierarchySvg />
              <div className="lab-grid-2" style={{ marginTop: '0.6rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title">The Cache-Eviction Reordering Hazard</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In Chapter 2, <code>release</code>/<code>acquire</code> prevented Thread 2 from seeing{' '}
                      <code>head = &amp;node</code> before <code>node-&gt;key = 42</code> inside the CPU coherence
                      fabric. Yet a write-back L3 cache may evict <code>head</code> to NVRAM/CXL first while{' '}
                      <code>node</code> stays dirty in L1d—so a power loss leaves a <strong>torn pointer</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                      <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title">x86-64 &amp; ARM64 Persist Instructions (ADR / WPQ)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Under <strong>ADR</strong> (Asynchronous DRAM Refresh), only the memory controller’s{' '}
                      <strong>Write-Pending Queue (WPQ)</strong> and non-volatile media survive power loss (CPU L1/L2/L3
                      vanish; <strong>eADR</strong> battery-flushes caches too, though registers still vanish).{' '}
                      <code>clwb</code> (Cache Line Write Back) flushes a 64 B line toward the persistence domain while
                      keeping it clean in L1/L2 (unlike <code>clflushopt</code>, which invalidates it);{' '}
                      <code>sfence</code> stalls until all prior <code>clwb</code>s reach the persistence domain (ADR
                      WPQ or CXL controller). ARMv8.2 uses <code>DC CVAP</code> / <code>DC CVADP</code> +{' '}
                      <code>DSB ISH</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Under Intel <strong>ADR</strong> (Asynchronous DRAM Refresh) or CXL device write-pending queues (WPQ),
                only the memory controller’s WPQ and non-volatile media survive power failure—CPU L1/L2/L3 caches are
                wiped. Even under <strong>eADR</strong> (Enhanced ADR, which battery-flushes CPU caches on power loss),
                CPU registers remain volatile and disaggregated <code>CXL.mem</code> pools outside the socket eADR
                domain still require explicit persist barriers unless CXL Global Persistent Flush (GPF) covers the full
                fabric.
              </p>
            </>
          ),
        },
        {
          id: 'dl-vs-bdl-formal-theory',
          title: 'Durable Linearizability vs. Buffered Durable Linearizability (DISC 2016)',
          subtitle: 'Izraelevitz, Mendes & Scott: extending Herlihy–Wing Linearizability to crash-recovery histories',
          tag: 'Theory · DISC 2016',
          takeaway:
            'Durable Linearizability requires every returned operation to survive crashes immediately (per-op clwb+sfence); Buffered Durable Linearizability batches persistence in consistent happens-before prefixes.',
          visual: (
            <Derivation
              title="Crash-Recovery Correctness Axioms (Izraelevitz, Mendes, Scott — DISC 2016)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Crash-Recovery History H with Crash Markers c_1, c_2',
                  tex: String.raw`H \text{ contains } \text{inv}(op), \text{resp}(op), \text{ and crash events } c_1, c_2, \dots`,
                  note: 'When crash c_k occurs, all active threads fail, volatile L1d/registers vanish, and recovery runs before new ops start.',
                },
                {
                  label: '2. Durable Linearizability (Strict DL)',
                  tex: String.raw`\text{ops}(H) \setminus \{\text{uncommitted crashed ops}\} \text{ is Linearizable}`,
                  note: 'Every operation that returned resp(op) BEFORE c_k MUST persist in the sequential witness! An operation interrupted mid-flight may either appear or vanish.',
                },
                {
                  label: '3. Buffered Durable Linearizability (BDL) — Consistent Prefix',
                  tex: String.raw`\exists \text{ prefix } P \subseteq H: \text{durably linearizable}(P) \;\land\; (op_1 \prec_{hb} op_2 \in P \implies op_1 \in P)`,
                  note: 'Ops may return from volatile cache at DRAM speed, and a crash may drop recent volatile ops—as long as the surviving persistent state forms a happens-before-closed consistent prefix!',
                },
                {
                  label: '4. No Orphan Reads (Causal Closure)',
                  tex: String.raw`\text{If } op_2 \text{ reads value written by } op_1,\text{ then } op_2 \text{ persisted} \implies op_1 \text{ persisted}`,
                  note: 'Under both DL and BDL, if a crash loses op_1 while preserving op_2 (which observed op_1), crash consistency is violated!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the practical engineering trade-off formalized by DISC 2016:
              </p>
              <ul>
                <li>
                  <strong>Strict Durable Linearizability (DL):</strong> Zero lost acknowledged operations—if a microservice
                  receives <code>OK</code> from <code>push(tx_id)</code>, that item survives a power cut 1 ms later. Cost:
                  paying an <code>sfence</code> (~150–450 ns) on the critical path of every write <em>and</em> potentially
                  every read that observes an unpersisted write!
                </li>
                <li>
                  <strong>Buffered Durable Linearizability (BDL):</strong> Avoids per-op <code>sfence</code> stalls by
                  grouping operations into asynchronous persistence epochs (<code>sync()</code> flushes an entire epoch at
                  once). After a crash, the latest incomplete epoch rolls back cleanly like a database group commit, while
                  guaranteeing no orphan causal anomalies.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'link-and-persist-and-flush-on-read',
          title: 'Link-and-Persist & The Flush-on-Read Invariant (PLDI 2018)',
          subtitle: 'Why even read-only operations must flush a dirty pointer before returning under Durable Linearizability',
          tag: 'Internals · PLDI 2018',
          takeaway:
            'In Link-and-Persist, writers tag newly published pointers with a DIRTY bit (LSB=1) and readers observing bit 0=1 execute clwb+sfence before returning, sealing the causal-closure gap.',
          visual: (
            <CodeWalkthrough
              title="Link-and-Persist with Flush-on-Read (David et al., PLDI 2018)"
              filename="link_and_persist.c"
              language="c"
              code={LINK_AND_PERSIST_CODE}
              steps={[
                {
                  title: '1. Flush node payload BEFORE publishing pointer',
                  lines: [4, 5, 6, 7, 8, 9],
                  tag: 'Order Data < Ptr',
                  explanation:
                    'clwb_range(n) + _mm_sfence() guarantees n->key and n->next reach NVRAM/CXL BEFORE head is updated. A crash at any point can never expose a dangling or uninitialized Node.',
                },
                {
                  title: '2. Publish with DIRTY bit (LSB=1), then flush head & clear bit',
                  lines: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
                  tag: 'Publish + Persist',
                  explanation:
                    'CAS installs (uintptr_t)n | 1ULL. The LSB=1 tells concurrent readers "head might still sit only in volatile L1d!". Once the writer flushes head and fences, it clears LSB=1 via CAS.',
                },
                {
                  title: '3. Reader Flush-on-Read prevents lost-writer causal inversion',
                  lines: [23, 24, 25, 26, 27, 28, 29, 30],
                  tag: 'Causal Closure',
                  explanation:
                    'Suppose Writer pauses right after line 12 (before line 18). Reader calls durable_peek(), sees LSB=1, and executes clwb(head) + sfence BEFORE returning n->key! Now power loss cannot erase Writer’s push after Reader already returned it externally.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Flush-on-Read Is Non-Negotiable for Strict DL:</strong> Without lines 25–28, suppose Writer
                executes <code>CAS(&amp;head, old, n)</code> and gets preempted before <code>clwb(head)</code>. Reader
                loads <code>head</code> from coherent L1/L3, returns <code>42</code> to an external client (who prints a
                receipt), and then power fails! Because <code>head</code> was never flushed to NVM, reboot shows the old
                stack without <code>42</code>—meaning <code>peek()=42</code> happened-before the crash yet its causal
                parent <code>push(42)</code> vanished!
              </p>
              <Callout kind="invariant" title="Combining LSB Tag Bits Safely">
                On 64-bit aligned structs (<code>alignas(16)</code> or <code>alignas(64)</code>), bits 0–3 of pointers
                are always zero: Harris deletion uses bit 0 (Ch 5), Link-and-Persist uses bit 1 (when paired with Harris
                mark bit) or bit 0 (in structures without logical mark deletion). Always clear tag bits with a mask
                before dereferencing and during crash recovery!
              </Callout>
            </>
          ),
        },
        {
          id: 'torn-pointers-detectable-vs-undetectable',
          title: 'Failure Modes: Detectable vs. Undetectable Crash Corruption',
          subtitle: 'Tracing exact L1d vs. NVM divergence when clwb or sfence is omitted',
          tag: 'Internals · Crash Forensics',
          takeaway:
            'Missing clwb/sfence creates either detectable corruption (checksum mismatch, invalid magic/dangling pointer) or silent undetectable corruption (valid-looking stale memory or lost acknowledged writes).',
          visual: (
            <StateTrace
              title="Crash Trace: Missing clwb(node)+sfence Before CAS(&head)"
              columns={['Location / Tier', 'State', 'Persist Transition']}
              steps={[
                {
                  label: 'Initial NVM',
                  summary: 'head = 0x1000 persisted safely with node A{key:10, next:NULL}.',
                  status: 'ok',
                  state: {
                    'NVM head': '0x1000',
                    'NVM 0x2000 (new)': '{magic:0, key:0, next:0xDEAD} (old freed bytes)',
                    'L1d dirty lines': 'none',
                  },
                },
                {
                  label: 'Write node & CAS (no clwb)',
                  summary: 'T1 writes 0x2000={key:42, next:0x1000} and runs CAS(&head, 0x1000, 0x2000)—NO clwb/sfence.',
                  status: 'normal',
                  state: {
                    'NVM head': '0x1000 (stale)',
                    'NVM 0x2000 (new)': '{magic:0, key:0, next:0xDEAD}',
                    'L1d dirty lines': 'head=0x2000, 0x2000={key:42, next:0x1000}',
                  },
                },
                {
                  label: 'L3 evicts head line FIRST',
                  summary: 'Cache pressure evicts line containing head=0x2000 to NVM before 0x2000 payload line!',
                  status: 'fault',
                  state: {
                    'NVM head': '0x2000 (EVICTED!)',
                    'NVM 0x2000 (new)': '{magic:0, key:0, next:0xDEAD} (STILL IN L1d!)',
                    'L1d dirty lines': '0x2000={key:42, next:0x1000}',
                  },
                },
                {
                  label: 'Power Loss & Reboot',
                  summary: 'L1d vanishes! NVM head points to uninitialized/stale bytes at 0x2000.',
                  status: 'fault',
                  state: {
                    'NVM head': '0x2000 (TORN POINTER!)',
                    'NVM 0x2000 (new)': 'Detectable if magic/checksum checked; UNDETECTABLE if old valid node!',
                    'L1d dirty lines': 'WIPED',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Detectable vs. Undetectable Crash States:</strong>
              </p>
              <ul>
                <li>
                  <strong>Detectable Torn State:</strong> If every persistent node starts with a magic header + CRC32C (or
                  an 8-byte monotonic epoch tag) and is zeroed on allocation, recovery can spot <code>magic != VALID</code>{' '}
                  when <code>0x2000</code> wasn’t flushed—though if <code>head</code> already overwrote <code>0x1000</code>,
                  the rest of the stack is still lost unless backed by an undo/redo log!
                </li>
                <li>
                  <strong>Undetectable Corruption:</strong> If <code>0x2000</code> was recycled from a previously freed
                  persistent node (so its old <code>magic</code>, <code>key:99</code>, and <code>next:0x0800</code> look
                  100% valid!), or if an in-place 16-byte struct splits across a 64 B cache-line boundary (half new bytes
                  evicted, half old bytes remaining), recovery <em>silently accepts</em> corrupted data!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-durable-lin',
          title: 'Internals Check: Link-and-Persist & Durable Linearizability',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          takeaway:
            'Durable Linearizability requires flush-on-read (or flushing before visibility) so no reader can return an operation whose producing write has not yet reached persistence.',
          visual: (
            <CheckQuestion
              scenario="An engineer optimizes a persistent lock-free stack by flushing new_node (clwb+sfence) BEFORE CAS(&head) and flushing &head (clwb+sfence) AFTER CAS(&head) in push(), while peek() simply does a plain acquire load of head without any DIRTY bit or clwb."
              prompt="Which exact failure can still violate Durable Linearizability during a power-loss crash?"
              options={[
                {
                  id: 'a',
                  label: 'T1 pauses right after CAS(&head) before its clwb(&head); T2 peek() returns the new key from L1d/L3, then power fails—leaving the key missing after reboot',
                  detail: 'T2 externally linearized an observation of T1’s unpersisted head pointer (orphan read).',
                },
                {
                  id: 'b',
                  label: 'T1’s new_node->next pointer tears across two 64 B cache lines on reboot',
                  detail: 'clwb(new_node)+sfence before CAS already persisted the entire new_node.',
                },
                {
                  id: 'c',
                  label: 'peek() using memory_order_acquire suffers an x86-TSO Store-Buffering anomaly',
                  detail: 'x86-TSO loads never reorder before prior loads; the bug is L1d vs NVM, not TSO.',
                },
                {
                  id: 'd',
                  label: 'CAS(&head) has Consensus Number 2 and cannot order concurrent pushes',
                  detail: 'CAS has Consensus Number ∞, not 2.',
                },
              ]}
              correctId="a"
              explanation="Even though new_node is safely persisted before CAS(&head), there is a window between T1's CAS(&head) (which makes the new head visible in CPU caches) and T1's clwb(&head)+sfence. If T2 calls peek() in that window, reads the new key from L3, and returns it externally, T2 has established a real-time happens-before dependency on T1's push! A power failure before T1's clwb(&head) wipes head back to the old value—violating Durable Linearizability. Link-and-Persist's DIRTY bit + Flush-on-Read closes this exact window."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Tracing the Orphan-Read Window:</strong> Notice how cleanly the DISC 2016 causal-closure axiom
                explains Option A: <code>T1</code> has already flushed <code>new_node</code>, yet between{' '}
                <code>CAS(&amp;head)</code> (making the new pointer visible in volatile L1/L3 caches) and{' '}
                <code>clwb(&amp;head) + sfence</code>, <code>head</code> still sits volatile in cache. If{' '}
                <code>T2</code> calls <code>peek()</code> in that window and returns the new key externally before a
                power failure, <code>push</code> vanishes on reboot while <code>peek</code> already returned its value!
              </p>
              <p>
                Options B, C, and D are false: <code>new_node</code> was already flushed before linking, x86-TSO never
                reorders load-after-load, and <code>CAS</code> has Consensus Number <code>∞</code>. Link-and-Persist’s
                DIRTY bit (<code>LSB = 1</code>) + Flush-on-Read closes this exact window.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'persistent-sota-cxl-and-production-lab',
      number: '6.2.2',
      title: '2024–2026 SOTA: SOFT, Recipe, CXL.mem Persistency & Production Lab',
      depth: 'sota',
      summary:
        'Modern hybrid DRAM+PMEM/CXL designs (SOFT, Recipe for ART-OLC/B+Tree-OLC), CXL 3.0/3.1 disaggregated memory & Global Persistent Flush (GPF), perf stat / PMTest / Witcher crash diagnostics, and our interactive Chapter 6 lab.',
      prerequisites: [
        'Section 6.2.1 (clwb/sfence ordering, DL vs. BDL, Link-and-Persist)',
        'Chapter 5 (Hazard Pointers, EBR)',
      ],
      terms: [
        'SOFT (OOPSLA 2019)',
        'Recipe (SOSP 2019)',
        'CXL.mem Persistency',
        'Global Persistent Flush (GPF)',
        'PMTest / Witcher',
      ],
      slides: [
        {
          id: 'sota-soft-recipe-and-cxl',
          title: '2024–2026 SOTA: SOFT, Recipe & CXL.mem Persistency Models',
          subtitle: 'Bridging DRAM read speeds with crash-consistent NVRAM and disaggregated CXL 3.0/3.1 memory pools',
          tag: 'SOTA · 2019–2026',
          fragments: 3,
          takeaway:
            'SOFT keeps fast reads in volatile DRAM with async persistent shadows, Recipe systematically converts OLC/lock-free DRAM indexes to NVM, and CXL.mem GPF/explicit flushes govern disaggregated memory.',
          visual: (
            <div className="lab-card">
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. SOFT (OOPSLA 2019)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Zur, Friedman, Morrison &amp; Petrank observed that NVM reads are 2–4× slower than DRAM and
                      flush-on-read stalls readers. <strong>SOFT</strong> maintains a volatile DRAM structure for
                      zero-flush reads alongside a persistent NVM node shadow—achieving DRAM read throughput while
                      reconstructing the DRAM index on crash recovery!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2. Recipe (SOSP 2019)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Lee et al. proved 3 systematic conditions convert existing DRAM indexes (including{' '}
                      <code>ART-OLC</code> and <code>B+Tree-OLC</code> from Ch 7!) into crash-consistent persistent
                      indexes: (a) isolate in-place vs. out-of-place atomic writes, (b) insert <code>clwb+sfence</code>{' '}
                      on structural splits/writes, and (c) repair transient inconsistencies lazily during lookup or
                      recovery.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. CXL.mem &amp; Global Persistent Flush
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Following Intel Optane’s wind-down, byte-addressable persistence migrated to{' '}
                      <strong>CXL 3.0/3.1 (<code>CXL.mem</code>)</strong> battery/SSD-backed memory expanders and NVDIMM-N.
                      Without CXL <strong>Global Persistent Flush (GPF)</strong> across the switch fabric, remote{' '}
                      <code>clwb+sfence</code> crosses PCIe (~300–600 ns)—making <strong>BDL epoch batching</strong>{' '}
                      and <strong>SOFT</strong> essential.
                    </p>
                  </div>
                </Fragment>
              </div>
              <MetricChart
                title="Per-Operation Persist Latency & Throughput Trade-Off (Local DRAM vs. PMEM vs. CXL.mem)"
                defaultScale="log"
                items={[
                  {
                    label: 'Volatile DRAM / BDL Buffered Fast Path',
                    sublabel: 'L1/L3 coherent only; epoch sync() amortized',
                    value: 18,
                    displayValue: '~18 ns',
                    tone: 'ok',
                  },
                  {
                    label: 'Local eADR (Cache-Battery Protected)',
                    sublabel: 'sfence without clwb; registers still volatile',
                    value: 45,
                    displayValue: '~45 ns',
                    tone: 'accent',
                  },
                  {
                    label: 'Local ADR NVRAM (clwb + sfence)',
                    sublabel: 'Strict Durable Linearizability per-op flush',
                    value: 180,
                    displayValue: '~180 ns',
                    tone: 'warn',
                  },
                  {
                    label: 'Disaggregated CXL.mem (clwb + sfence over PCIe)',
                    sublabel: 'Remote CXL fabric round-trip without local GPF',
                    value: 480,
                    displayValue: '~480 ns',
                    tone: 'danger',
                  },
                ]}
                footnote="Approximate per-op latency orders of magnitude showing why strict per-op DL over CXL.mem (~480 ns/op) motivates Buffered DL, SOFT, or hardware GPF."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How Recipe Converts DRAM OLC Trees (Bridging to Chapter 7):</strong> In Chapter 7, you will study{' '}
                <code>ART-OLC</code> and <code>B+Tree-OLC</code>—cache-dense trees using optimistic version locks. Under
                Recipe’s taxonomy, if every leaf mutation fits in an 8-byte atomic store (or uses copy-on-write shadow
                nodes + pointer swap), adding <code>clwb+sfence</code> around node initialization and structural split
                pointers turns an entire OLC index into a crash-consistent persistent index without rewriting its
                concurrency protocol from scratch!
              </p>
              <Callout kind="production" title="Sizing Math: Elimination Array & Persist Epoch Budget">
                <strong>1) Elimination Array Sizing:</strong> Allocate{' '}
                <span className="mono">min(64, next_pow2(cores / 2))</span> slots, each padded to{' '}
                <span className="mono">64 B</span> (<span className="mono">≤ 4 KiB</span> total—fits entirely in L1d/L2!).
                <br />
                <strong>2) BDL vs. Strict DL Budget:</strong> On a CXL.mem pool with <span className="mono">480 ns</span>{' '}
                <code>clwb+sfence</code> RTT, strict DL caps a single thread at <span className="mono">~2.08 Mops/s</span>;
                batching 1,000 ops per BDL epoch amortizes that <span className="mono">480 ns</span> fence to{' '}
                <span className="mono">0.48 ns/op</span>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linearizability of Persistent Memory Objects Under a Full-System-Crash Failure Model',
              authors: 'Joseph Izraelevitz, Hammurabi Mendes & Michael L. Scott',
              venue: 'DISC (LNCS 9888)',
              year: 2016,
            },
            {
              label: 'SOFT: A Concurrent Lock-Free Set for Persistent Memory',
              authors: 'Yoav Zur, Michal Friedman, Adam Morrison & Erez Petrank',
              venue: 'ACM OOPSLA',
              year: 2019,
            },
            {
              label: 'Recipe: Converting Concurrent DRAM Indexes to Persistent-Memory Indexes',
              authors: 'Se Kwon Lee, Jayashree Mohan, Sanidhya Kashyap, Taesoo Kim & Vijay Chidambaram',
              venue: 'ACM SOSP',
              year: 2019,
            },
          ],
        },
        {
          id: 'diagnosing-rfo-and-crash-testing',
          title: 'Production Diagnostics: CAS RFO Storms, Elimination Hit Rate & PMTest/Witcher',
          subtitle: 'Measuring contention collapse in Linux perf and proving crash consistency before deployment',
          tag: 'Production · Diagnostics & Testing',
          takeaway:
            'Track userspace elimination hit rate alongside perf stat RFO misses and perf c2c HITM, and run PMTest / Witcher on persistent paths to catch missing clwb/sfence ordering before power-loss testing.',
          visual: (
            <CodeWalkthrough
              title="Staff Playbook: Contention RFO Profiling & Crash-Consistency Verification"
              filename="audit_wf_durable.sh"
              language="bash"
              code={PM_DIAGNOSTICS_CLI}
              steps={[
                {
                  title: '1. Correlate RFO misses with Elimination hit rate',
                  lines: [1, 2, 3],
                  tag: 'CAS Storm Audit',
                  explanation:
                    'Compare perf stat LLC-load-misses and remote HITM RFO events against per-thread elimination hit counters. If RFOs spike while elimination hits stay <5%, either push/pop traffic is skewed (90/10) or collision[] range is mistuned!',
                },
                {
                  title: '2. Catch unpadded helping/collision arrays with perf c2c',
                  lines: [5, 6],
                  tag: 'False Sharing',
                  explanation:
                    'perf c2c report exposes adjacent offsets (+0x00, +0x08, +0x10) bouncing on the same 64 B cache line inside unpadded state[] or collision[] arrays.',
                },
                {
                  title: '3. Automated crash-order verification (PMTest & Witcher)',
                  lines: [8, 9, 10],
                  tag: 'Crash Testing',
                  explanation:
                    'PMTest (ASPLOS 2019) checks explicit IS_PERSISTED_BEFORE annotations in C/C++; Witcher (SOSP 2021) infers data/control dependencies and tests simulated out-of-order cache evictions to expose torn pointers automatically.',
                },
                {
                  title: '4. Inspect emitted flush/fence instructions in assembly',
                  lines: [12, 13],
                  tag: 'Binary Audit',
                  explanation:
                    'Verify the compiler did not elide or reorder your persist macro and that clwb/sfence actually emit around every structural pointer publish.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Incident Forensics — Why Plain Unit Tests Never Catch Torn Persistent Pointers:</strong> On a
                healthy server running without power loss, CPU caches retain dirty lines coherently across all cores—so
                an omitted <code>clwb</code> or <code>sfence</code> passes 100% of functional and TSan/loom tests! Only
                when power fails mid-eviction does the bug surface as unrecoverable heap corruption. Always pair persist
                code with cache-line reorder tools like <strong>PMTest</strong>, <strong>Witcher</strong>, or{' '}
                <strong>Jaaru</strong> in CI.
              </p>
            </>
          ),
          references: [
            {
              label: 'PMTest: A Fast and Flexible Testing Framework for Persistent Memory Programs',
              authors: 'Sihang Liu, Yizhou Wei, Jishen Zhao, Aasheesh Kolli & Samira Khan',
              venue: 'ACM ASPLOS',
              year: 2019,
            },
            {
              label: 'Witcher: Systematic Crash Consistency Testing for Non-Volatile Memory Key-Value Stores',
              authors: 'Xinwei Fu, Wook-Hee Kim, Ajay Paddayuru Shreepathi, Mohannad Ismail, Sunny Wadkar, Dongyoon Lee & Changwoo Min',
              venue: 'ACM SOSP',
              year: 2021,
            },
          ],
        },
        {
          id: 'lab-elimination-wait-free-durable',
          title: 'Interactive Lab: Elimination, Wait-Free Helping & Durable Linearizability',
          subtitle: 'Experiment with symmetric vs. skewed contention, padded vs. unpadded state[], and crash injection',
          tag: 'Interactive Lab · Ch 6',
          takeaway:
            'Explore firsthand how side-array elimination collapses RFOs under 50/50 load, how padded fast-path/slow-path bounds stalled threads, and how clwb+sfence prevents torn pointers on power failure.',
          visual: <EliminationWaitFreeDurableLab />,
          notes: (
            <>
              <p>
                <strong>Guided Lab Experiments:</strong>
              </p>
              <ol>
                <li>
                  <strong>Tab 1 (Elimination):</strong> Switch between <code>50/50 Push+Pop</code> and{' '}
                  <code>90/10 Push Skew</code> at <code>64C</code>. Observe why 50/50 achieves ~78% off-path elimination
                  while 90/10 collapses back to the <code>top</code> CAS hotspot.
                </li>
                <li>
                  <strong>Tab 2 (Wait-Free Helping):</strong> Toggle <code>Unpadded (False Sharing)</code> vs.{' '}
                  <code>alignas(64) Padded</code> with <code>T3 Preempt Stall: ON</code> to see peer helping finish
                  T3’s phase=42 push while padded slots eliminate cross-core invalidations.
                </li>
                <li>
                  <strong>Tab 3 (Durable Linearizability):</strong> Step through <code>Step 3: Power-Loss Crash!</code>{' '}
                  across all three persistency modes to compare torn pointers, Link-and-Persist strict durability, and
                  BDL consistent-prefix rollback.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-chapter6-synthesis',
          title: 'Chapter 6 Synthesis Check: CXL.mem Persistency & Contention Collapse',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          takeaway:
            'High CAS retry storms under balanced Push/Pop load indicate missing elimination; silent post-crash torn pointers over ADR/CXL.mem require Link-and-Persist (clwb+sfence) or SOFT/BDL validated by Witcher.',
          visual: (
            <CheckQuestion
              scenario={`A storage team deploys a persistent lock-free LIFO free-list on a 64-core server attached to a CXL.mem byte-addressable pool (no CXL GPF battery cover):\n  1) Under 50/50 alloc/free load, throughput drops 4× past 16 cores (perf stat shows extreme remote HITM RFOs on head).\n  2) After a simulated sudden power cut, reboot finds head pointing to a node whose next pointer is 0x0000DEAD, even though push() ran clwb(&head)+sfence after CAS(&head).`}
              prompt="Which pair of fixes resolves BOTH the 64-core scaling collapse and the post-crash torn pointer?"
              options={[
                {
                  id: 'a',
                  label: 'Switch CAS(&head) to memory_order_seq_cst and run ThreadSanitizer in CI',
                  detail: 'TSan catches missing clwb flushes while seq_cst eliminates RFO bouncing on head.',
                },
                {
                  id: 'b',
                  label: 'Add a global pthread_rwlock around push/pop and enable Linux lockdep',
                  detail: 'Reader-writer locks allow concurrent pushes without RFOs and persist L1d automatically.',
                },
                {
                  id: 'c',
                  label: 'Replace head with an unpadded 8-byte global helping state[] array using eager full-array scans',
                  detail: 'Scanning all 64 slots on every push eliminates RFO contention and persists nodes automatically.',
                },
                {
                  id: 'd',
                  label: 'Add a 64 B padded Elimination Backoff array for 50/50 alloc/free + flush/fence node payload BEFORE CAS(&head) (Link-and-Persist + Flush-on-Read), verified with Witcher/PMTest',
                  detail: 'Elimination offloads balanced push/pop traffic off head; Link-and-Persist orders node payload durability before pointer publication.',
                },
              ]}
              correctId="d"
              explanation="Symptom 1 is classic single-hotspot RFO collapse under balanced 50/50 Push/Pop traffic: adding a cache-padded Elimination Backoff array (Hendler–Shavit–Yerushalmi) cancels opposite alloc/free operations in parallel without touching head. Symptom 2 occurs because push() flushed head AFTER CAS(&head) without flushing+fencing the newly allocated node BEFORE CAS(&head), allowing cache write-back to evict head before node->next! Link-and-Persist (clwb(node)+sfence before publish, plus DIRTY bit + Flush-on-Read, or SOFT/BDL batching over CXL.mem) verified by Witcher/PMTest prevents torn pointers."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Connecting Both Symptoms to Their Fixes:</strong> Symptom 1 (4× collapse under balanced 50/50
                alloc/free traffic with high Remote HITM on <code>head</code>) comes from single-cache-line CAS
                serialization; adding a 64-byte padded Elimination Backoff array lets matching alloc/free pairs cancel
                in parallel off-path without touching <code>head</code>. Symptom 2 (torn pointer <code>0x0000DEAD</code>{' '}
                after power loss) comes from flushing <code>head</code> <em>after</em> CAS without flushing{' '}
                <code>node</code> <em>before</em> CAS; Link-and-Persist + Flush-on-Read (verified by Witcher/PMTest)
                enforces payload persistence before publication.
              </p>
              <p>
                With Elimination, Multi-Word CAS (<code>MCAS</code>), Fast-Path/Slow-Path wait-freedom, and Durable
                Linearizability across NVRAM/<code>CXL.mem</code> under your belt, <strong>Chapter 7</strong> scales up
                from single hotspots to full multi-key collections: <strong>Concurrent Hash Tables, Split-Ordered Lists,
                Lock-Free SkipLists, and Optimistic Lock Coupling (<code>ART-OLC</code> / <code>B+Tree-OLC</code>)</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
