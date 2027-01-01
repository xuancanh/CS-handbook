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

function HtmL1dTrackingSvg() {
  return (
    <svg
      viewBox="0 0 840 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Hardware Transactional Memory piggybacking on L1d cache 64-byte lines with Read-Set and speculative Write-Set bits and MESI snoop conflict detection"
    >
      <defs>
        <marker id="htm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Core 0 L1d */}
      <rect x="12" y="10" width="410" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Core 0 (Inside XBEGIN / TSTART): L1d Cache Tracks R/W Sets
      </text>

      <g transform="translate(26, 46)">
        <rect x="0" y="0" width="382" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="12" y="18" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          Line 0x1000 (Account A) · MESI: Shared
        </text>
        <text x="12" y="35" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
          HW Tag: [R-bit = 1, W-bit = 0] — Read-Set Monitored
        </text>
      </g>

      <g transform="translate(26, 100)">
        <rect x="0" y="0" width="382" height="48" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
        <text x="12" y="18" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          Line 0x1040 (Account B) · Speculative Buffered
        </text>
        <text x="12" y="35" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
          HW Tag: [R-bit = 1, W-bit = 1] — Hidden from coherence until XEND!
        </text>
      </g>

      <rect x="26" y="158" width="382" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="217" y="175" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        On XEND / TCOMMIT:
      </text>
      <text x="217" y="190" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        W-bit=1 lines become Modified atomically; R/W clear in 1 cycle!
      </text>

      {/* Core 1 Coherence Conflict */}
      <rect x="440" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="454" y="31" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Core 1 Write Triggers Hardware Snoop Conflict Abort
      </text>

      <rect x="454" y="46" width="360" height="50" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="466" y="66" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 1 executes: *0x1000 = 999 (RFO Snoop!)
      </text>
      <text x="466" y="83" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Coherence mesh broadcasts Invalidate(0x1000) to Core 0 L1d
      </text>

      <path d="M 454 70 L 414 68" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#htm-arr)" />

      <rect x="454" y="108" width="360" height="90" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="466" y="128" fontSize="10" fontWeight="700" fill="var(--text)">
        Hardware Abort Sequence on Core 0:
      </text>
      <text x="466" y="146" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Core 0 sees Snoop(0x1000) hit line with R=1 or W=1.
      </text>
      <text x="466" y="162" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. Flash-invalidate W=1 lines; restore register checkpoint.
      </text>
      <text x="466" y="178" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        3. Jump to XBEGIN fallback: EAX = CONFLICT | RETRY.
      </text>
    </svg>
  );
}

function AssociativityAbortSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="L1d 8-way set-associative eviction causing a capacity abort even when total L1d capacity is mostly unused"
    >
      <rect x="12" y="10" width="816" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Why 9 Strided Reads Abort a 32 KiB L1d Cache (Set-Associativity Overflow: 8 Ways in Set 0!)
      </text>

      {/* 8 ways */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((w) => (
        <g key={w} transform={`translate(${26 + w * 86}, 46)`}>
          <rect x="0" y="0" width="78" height="62" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="39" y="20" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            Way {w}
          </text>
          <text x="39" y="38" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
            +{w * 4} KiB
          </text>
          <text x="39" y="53" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
            R=1 (Set 0)
          </text>
        </g>
      ))}

      {/* 9th way */}
      <g transform="translate(722, 46)">
        <rect x="0" y="0" width="92" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
        <text x="46" y="20" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
          9th Line!
        </text>
        <text x="46" y="38" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
          +32 KiB
        </text>
        <text x="46" y="53" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
          EVICTS Way 0!
        </text>
      </g>

      <rect x="26" y="120" width="788" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="40" y="139" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Address Math (32 KiB, 8-way, 64 B line ⇒ 64 sets; Set Index = bits [11:6]):
      </text>
      <text x="40" y="157" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        Any 9 lines spaced 4096 B (2¹²) apart map to Set 0! Evicting a tracked R=1/W=1 line forces _XABORT_CAPACITY (only 576 B touched!).
      </text>
    </svg>
  );
}

const PERF_TSX_CLI = `# 1. Verify hardware RTM/HLE support & whether TAA microcode disabled TSX
lscpu | grep -E "rtm|hle"
dmesg | grep -i -E "tsx|taa|microcode"
cat /sys/devices/system/cpu/vulnerabilities/tsx_async_abort

# 2. Profile HTM transactions & abort breakdown with Linux perf stat
perf stat -e \\
  tx-start,tx-commit,tx-abort,tx-capacity,tx-conflict,el-start,el-abort \\
  -- ./tm_benchmark --threads 16

# 3. Raw Intel PMU event fallback (when generic tx-* aliases are unavailable)
perf stat -e \\
  rtm_retired.start,rtm_retired.commit,rtm_retired.aborted,rtm_retired.aborted_mem,rtm_retired.aborted_unfriendly \\
  -- ./tm_benchmark --threads 16

# 4. Catch false sharing inside 64B TSX lines via perf c2c
perf c2c record -F 60000 -- ./tm_benchmark --threads 16 && perf c2c report --stdio`;

export const htmAbortsTaaAndProductionTopic: Topic = {
  id: 'htm-silicon-aborts-and-production',
  number: '4.2',
  title: 'Hardware TM (TSX / TME), Aborts, TAA & Production Matrix',
  summary:
    'L1d cache-line R/W tracking in Intel TSX and ARM TME, capacity/associativity/syscall aborts, fallback global-lock lemming cascades, Hybrid TM, CVE-2019-11135 (TAA) silicon disabling, C++/Rust status, and perf stat abort profiling.',
  status: 'ready',
  sections: [
    {
      id: 'htm-l1d-aborts-lemming-hytm',
      number: '4.2.1',
      title: 'HTM Microarchitecture (Intel TSX, ARM TME), Aborts & Hybrid TM',
      depth: 'internals',
      summary:
        'How Intel TSX (RTM/HLE) and ARM TME track R/W sets inside L1d cache tags, structural abort causes (set-associativity, syscalls, false conflicts), the fallback lemming effect, and Hybrid TM.',
      prerequisites: [
        'Topic 4.1: Opacity, STM read/write sets, and TL2 global version clocks',
        'Chapter 2–3: MESI cache coherence, RFO invalidations, and 64-byte cache lines',
      ],
      terms: [
        'Intel TSX (RTM / HLE)',
        'ARM TME',
        'Capacity / Associativity Abort',
        'Lemming Effect',
        'Hybrid TM (HyTM)',
      ],
      slides: [
        {
          id: 'htm-l1d-microarchitecture',
          title: 'Hardware Transactional Memory: Intel TSX (RTM/HLE) & ARM TME',
          subtitle: 'Reusing L1d cache tags and MESI coherence snoops to eliminate software read/write logging',
          tag: 'Internals · Silicon HTM',
          fragments: 2,
          takeaway:
            'HTM turns every 64 B L1d cache line into a hardware read/write-set entry—giving zero software instrumentation on the fast path, but inheriting 64 B false conflicts and L1d size limits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <HtmL1dTrackingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Intel TSX: RTM vs. HLE</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>RTM</strong> (Restricted Transactional Memory) adds explicit{' '}
                      <code>XBEGIN rel_fallback</code>, <code>XEND</code>, <code>XABORT imm8</code>, and{' '}
                      <code>XTEST</code>. <strong>HLE</strong> (Hardware Lock Elision) prefixes existing mutex{' '}
                      <code>XCHG</code> instructions with <code>XACQUIRE</code>/<code>XRELEASE</code> (NOPs on older
                      CPUs!) to execute lock critical sections optimistically.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">ARM TME (Transactional Memory Extension)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      ARMv8.x TME introduces <code>TSTART Xd</code>, <code>TCOMMIT</code>, <code>TCANCEL #imm</code>,
                      and <code>TTEST</code>—similarly tracking speculative reads/writes in L1d/store-buffer hardware
                      with register checkpoint rollback to the instruction after <code>TSTART</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the critical difference between <strong>Hardware TM</strong> and <strong>Software TM</strong>:
                HTM requires <strong>zero compiler instrumentation</strong> inside the transaction body for reads and
                writes—ordinary <code>MOV</code>/<code>LDR</code>/<code>STR</code> instructions run at native L1d speed!
                However, because tracking happens per <strong>64-byte cache line</strong> (not per 4-byte or 8-byte word),
                two transactions modifying disjoint 8-byte fields on the same 64 B line trigger a{' '}
                <strong>false-sharing conflict abort</strong>!
              </p>
              <BitField
                title="Intel RTM XBEGIN Abort Status Register (EAX on Fallback Entry)"
                wordWidthLabel="32-bit EAX register"
                defaultSelectedId="conflict"
                segments={[
                  {
                    id: 'code',
                    bits: '31:24',
                    name: 'XABORT_CODE',
                    value: 'imm8',
                    widthWeight: 2.0,
                    tone: 'purple',
                    description: 'Software-supplied 8-bit abort code when aborted explicitly via XABORT #imm8.',
                  },
                  {
                    id: 'res',
                    bits: '23:6',
                    name: 'reserved',
                    value: '0',
                    widthWeight: 1.6,
                    tone: 'default',
                    description: 'Reserved bits (0).',
                  },
                  {
                    id: 'nested',
                    bits: '5',
                    name: 'NESTED',
                    value: '1 b',
                    widthWeight: 1.1,
                    tone: 'teal',
                    description: 'Set if abort occurred inside a nested transaction.',
                  },
                  {
                    id: 'cap',
                    bits: '4',
                    name: 'CAPACITY',
                    value: '1 b',
                    widthWeight: 1.2,
                    tone: 'warn',
                    description: 'L1d / tracking buffer overflow or set-associativity eviction.',
                  },
                  {
                    id: 'dbg',
                    bits: '3',
                    name: 'DEBUG',
                    value: '1 b',
                    widthWeight: 1.0,
                    tone: 'default',
                    description: 'Hardware debug breakpoint triggered.',
                  },
                  {
                    id: 'conflict',
                    bits: '2',
                    name: 'CONFLICT',
                    value: '1 b',
                    widthWeight: 1.2,
                    tone: 'danger',
                    description: 'Another logical core accessed a tracked cache line in a conflicting mode.',
                  },
                  {
                    id: 'retry',
                    bits: '1',
                    name: 'RETRY',
                    value: '1 b',
                    widthWeight: 1.1,
                    tone: 'ok',
                    description: 'Hardware hint: retrying XBEGIN may succeed (always 0 on syscalls/XABORT unless bit 0 set).',
                  },
                  {
                    id: 'explicit',
                    bits: '0',
                    name: 'EXPLICIT',
                    value: '1 b',
                    widthWeight: 1.1,
                    tone: 'accent',
                    description: 'Aborted via explicit XABORT instruction.',
                  },
                ]}
              />
            </>
          ),
        },
        {
          id: 'four-structural-abort-causes',
          title: 'Four HTM Abort Causes & L1d Set-Associativity Math',
          subtitle: 'Why HTM is strictly best-effort (zero progress guarantee) and can abort at < 1 KiB of data',
          tag: 'Internals · Best-Effort Limits',
          fragments: 4,
          takeaway:
            'HTM offers zero forward-progress guarantees: L1d set-associativity evictions, timer interrupts, page faults, and syscalls abort transactions unconditionally—making a fallback path mandatory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AssociativityAbortSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">1. Coherence Conflict</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Any remote RFO/read snoop on a tracked line (including 64 B false sharing or Hyper-Threading sibling
                      evictions sharing one L1d!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Capacity &amp; Set Associativity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Write-set exceeds L1d/store-buffer capacity (typically ~16–48 KiB), OR 9 lines (8-way L1d) / 13
                      lines (12-way L1d) alias into the <em>same cache set</em>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Syscalls, Faults &amp; Timer IRQs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>SYSCALL</code>, <code>CPUID</code>, page faults (first-touch CoW!), floating-point/vector
                      exceptions, or OS timer interrupts immediately abort TSX.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={4} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">4. Explicit XABORT / Lock Busy</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Software executes <code>_xabort(code)</code> when checking a busy fallback lock inside the
                      transaction, or hits max nesting depth (typically 7–8 levels).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Hidden Production Trap — First-Touch Page Faults Inside HTM:</strong> Suppose a thread allocates a
                new buffer via <code>malloc()</code> / <code>mmap()</code> and writes to it for the very first time inside
                <code>XBEGIN ... XEND</code>. Linux demand-zeroes anonymous pages lazily on the first write via a minor{' '}
                <code>#PF</code> page fault—which aborts the HTM transaction! If the fallback path does not touch the
                page or retry after faulting it in, every fresh allocation forces fallback serialization.
              </p>
            </>
          ),
        },
        {
          id: 'fallback-lemming-effect',
          title: 'The Global-Lock Lemming Effect & Subscription Mitigations',
          subtitle: 'How one aborting thread writing fallback_lock forces all 63 healthy HTM cores to abort in unison',
          tag: 'Internals · Lemming Effect',
          takeaway:
            'Because HTM transactions read fallback_lock inside XBEGIN to stay serialized against fallback holders, acquiring fallback_lock sends an RFO that aborts every active HTM core simultaneously.',
          visual: (
            <SequenceDiagram
              title="The Lemming Effect (Dice et al.): Cascading Abort Storm on Global Fallback Lock"
              actors={[
                { id: 't1', label: 'Core 0 (T1)', sublabel: 'Hits capacity abort' },
                { id: 'lock', label: 'fallback_lock', sublabel: 'Global mutex line' },
                { id: 'others', label: 'Cores 1..63', sublabel: 'Healthy disjoint HTM txs' },
              ]}
              steps={[
                {
                  from: 'others',
                  to: 'lock',
                  label: 'Cores 1..63 inside XBEGIN: if (fallback_lock != 0) _xabort()',
                  detail: 'Subscribing to fallback_lock places its 64 B cache line in the L1d Read-Set of ALL 63 concurrent HTM transactions!',
                  cost: 'Shared L1d R=1',
                },
                {
                  from: 't1',
                  to: 't1',
                  label: 'Core 0 aborts (page fault or capacity) → exhausts retries',
                  detail: 'Core 0 falls back to acquiring the global fallback_lock so it can make forward progress.',
                  kind: 'fault',
                },
                {
                  from: 't1',
                  to: 'lock',
                  label: 'Core 0 executes lock(&fallback_lock) → RFO write!',
                  detail: 'Core 0 acquires Modified ownership of fallback_lock’s cache line, broadcasting Invalidate to Cores 1..63.',
                  kind: 'fault',
                },
                {
                  from: 'lock',
                  to: 'others',
                  label: 'ALL 63 Cores receive Snoop Conflict on fallback_lock → ABORT!',
                  detail: 'Even though Cores 1..63 touched completely disjoint keys, all 63 abort simultaneously and retry or pile onto fallback_lock!',
                  kind: 'fault',
                },
                {
                  from: 'others',
                  to: 'lock',
                  label: 'Mitigation: Spin (while fallback_lock != 0) BEFORE XBEGIN!',
                  detail: 'By waiting until fallback_lock == 0 outside XBEGIN, retries do not re-abort into fallback_lock while T1 is finishing. Still, T1’s initial lock() aborts active HTM peers once.',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why this is called the <strong>Lemming Effect</strong> (coined in TSX performance studies, Dice et
                al.): like lemmings following one another off a cliff, one core falling back to the global lock causes
                every healthy concurrent transaction to abort into the fallback path!
              </p>
              <Callout kind="production" title="Three Mandatory Rules for TSX Fallback Paths">
                <ol>
                  <li>
                    <strong>Spin Outside XBEGIN:</strong> Always check <code>while (fallback_locked()) _mm_pause();</code>{' '}
                    <em>before</em> calling <code>_xbegin()</code>, and only subscribe inside <code>_xbegin()</code>{' '}
                    after it looks free.
                  </li>
                  <li>
                    <strong>Bounded Retry with Adaptive Backoff:</strong> Only retry when <code>(status &amp; _XABORT_RETRY)</code>{' '}
                    is set (and not on capacity/syscall aborts!), using randomized backoff to break conflict livelock.
                  </li>
                  <li>
                    <strong>Isolate <code>fallback_lock</code>:</strong> Put <code>fallback_lock</code> on its own{' '}
                    <code>alignas(64)</code> cache line so adjacent writes don’t trigger spurious fallback-lock snoops!
                  </li>
                </ol>
              </Callout>
            </>
          ),
        },
        {
          id: 'hybrid-tm-hytm',
          title: 'Hybrid Transactional Memory (HyTM): HTM Fast Path + STM Slow Path',
          subtitle: 'Replacing the serializing global fallback lock with an STM slow path while preserving unified Opacity',
          tag: 'Internals · Hybrid TM',
          fragments: 3,
          takeaway:
            'HyTM pairs an L1d HTM fast path with a concurrent STM slow path—using a shared sequence clock or versioned locks so small HTM txs don’t stall behind large STM txs.',
          visual: (
            <div className="lab-card">
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">1. Why Pure Global Fallback Fails</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If even 1% of transactions exceed L1d capacity (e.g., range scans or hash-table resizes), a
                      single global fallback lock periodically stops all 63 other cores (Lemming Effect).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. HyTM (Damron et al. ASPLOS 2006)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Aborted/large transactions fall back to an <strong>STM slow path</strong> instead of a single
                      mutex. Naive mixing breaks Opacity—because HTM hardware knows nothing about STM write-sets unless
                      metadata overlaps!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. NOrec-HyTM &amp; InvysWB Protocol
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In <strong>NOrec-HyTM</strong> (Dalessandro et al. ASPLOS 2011), HTM transactions read a global{' '}
                      <code>seq_lock</code> (must be even). STM writers flip <code>seq_lock</code> odd <em>only</em>{' '}
                      during final write-back—allowing read-only &amp; speculative STM work to run concurrently with HTM!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walkthrough of Hybrid TM Coordination:</strong> Notice why mixing HTM and STM naively fails
                (Card 2): hardware HTM only monitors cache lines inside L1d and has zero knowledge of an STM’s software
                read/write logs unless both paths touch a shared metadata word.
              </p>
              <p>
                Card 3 shows two classic solutions: in TL2-HyTM, HTM fast-path transactions still check the{' '}
                <code>vlock</code> of every address they touch (adding ~1 load per read, still far cheaper than software
                read-set logging), whereas <strong>NOrec-HyTM</strong> shrinks HTM instrumentation to a <em>single</em>{' '}
                global <code>seq_lock</code> read at the start (and commit if writing)—only aborting concurrent HTM
                threads during the brief odd-clock write-back window.
              </p>
            </>
          ),
          references: [
            {
              label: 'Hybrid Transactional Memory',
              authors: 'Peter Damron, Alexandra Fedorova, Yossi Lev, Victor Luchangco, Mark Moir, Daniel Nussbaum',
              venue: 'ACM ASPLOS',
              year: 2006,
            },
            {
              label: 'Hybrid NOrec: A Case Study in the Effectiveness of Best Effort Hardware Transactional Memory',
              authors: 'Luke Dalessandro, Francois Carouge, Sean White, Yossi Lev, Mark Moir, Michael L. Scott, Michael F. Spear',
              venue: 'ACM ASPLOS',
              year: 2011,
            },
          ],
        },
        {
          id: 'check-htm-aborts-lemming',
          title: 'Diagnostic Check: Set-Associativity Aborts & The Lemming Effect',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          takeaway:
            'A transaction touching 10 lines spaced 4 KiB apart overflows an 8-way L1d set, forcing a capacity abort—and naive fallback_lock subscription causes every peer core to abort too.',
          visual: (
            <CheckQuestion
              scenario="A 32-core server runs an Intel TSX loop where each transaction updates 10 integers spaced exactly 4096 bytes apart inside a 32 KiB, 8-way set-associative L1d cache (64 B cache lines). Only ~640 bytes total are touched per transaction, yet throughput collapses to 1x single-thread speed."
              prompt="What explains BOTH the high abort rate at 640 bytes AND the 32-core collapse?"
              options={[
                {
                  id: 'a',
                  label: '4096 B stride aliases all 10 addresses into the SAME L1d cache set (overflowing 8 ways → capacity abort), and falling back to fallback_lock invalidates all other cores via the Lemming Effect',
                  detail: 'With 32 KiB / 8 ways / 64 B = 64 sets, bits [11:6] select the set—so +4 KiB strides hit identical sets, causing _XABORT_CAPACITY followed by fallback_lock RFO cascades.',
                },
                {
                  id: 'b',
                  label: 'TSX requires 16-byte aligned memory for XBEGIN, causing TL2 GVC wrap-around after 640 bytes',
                  detail: 'Misaligned stores trigger immediate XABORT_EXPLICIT.',
                },
                {
                  id: 'c',
                  label: 'L1d cache uses FIFO write-back queues that limit HTM transactions to 8 total instructions',
                  detail: 'Instruction count rather than cache set mapping triggers _XABORT_CAPACITY.',
                },
                {
                  id: 'd',
                  label: 'ARM TME TSTART instructions cannot execute in user mode on 64-bit Linux',
                  detail: 'Ring-3 transactions always trap to kernel mode.',
                },
              ]}
              correctId="a"
              explanation="A 32 KiB, 8-way, 64 B-line L1d has 64 sets (bits [11:6]). Any addresses spaced by multiples of 4096 bytes (2^12) share the exact same bits [11:6] and land in the same set! Accessing 10 such lines exceeds 8 ways, triggering _XABORT_CAPACITY even though total data is tiny. When that thread falls back to acquiring fallback_lock, its RFO write invalidates fallback_lock in every peer core's L1d Read-Set—cascading all 32 cores into the Lemming Effect!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>Set-Index Math &amp; Cascade Breakdown:</strong> Compute the exact geometry of a 32 KiB, 8-way,
                64-byte-line L1d cache: <code>32,768 / (8 × 64) = 64 sets</code>. Bits <code>[5:0]</code> select the
                byte within the 64-byte line, and bits <code>[11:6]</code> select one of the 64 sets. Any addresses
                spaced by multiples of <code>4,096 bytes (2¹²)</code> share identical bits <code>[11:6]</code> and collide
                into the <em>same</em> set—so 10 accesses overflow 8 ways and trigger <code>_XABORT_CAPACITY</code>{' '}
                despite touching only 640 bytes!
              </p>
              <p>
                Once one thread falls back to acquiring <code>fallback_lock</code>, its write invalidates{' '}
                <code>fallback_lock</code> in every peer core’s L1d read-set, aborting all 31 other cores into the{' '}
                <strong>Lemming Effect</strong>. Always pad or avoid power-of-two strides (4 KiB, 8 KiB, 64 KiB) in hot
                arrays.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'taa-silicon-status-and-perf',
      number: '4.2.2',
      title: 'TAA (CVE-2019-11135), Modern C++/Rust/Silicon & perf stat Diagnostics',
      depth: 'sota',
      summary:
        'TSX Asynchronous Abort (CVE-2019-11135) silicon disabling, C++ SG5 & Rust STM status, production architectural trade-off matrix, and perf stat tx-start/tx-abort profiling.',
      prerequisites: [
        'Section 4.2.1: Intel TSX, ARM TME, structural aborts, and HyTM',
      ],
      terms: [
        'TAA (CVE-2019-11135)',
        'tsx=off',
        'C++ TM TS (SG5)',
        'Rust stm crate',
        'perf stat tx-abort',
      ],
      slides: [
        {
          id: 'taa-cve-2019-11135-silicon-status',
          title: 'TSX Asynchronous Abort (CVE-2019-11135) & Hardware RTM Status',
          subtitle: 'How speculative transient execution inside TSX aborts forced microcode disablement across Intel fleets',
          tag: 'SOTA · Security & Silicon',
          fragments: 3,
          takeaway:
            'CVE-2019-11135 (TAA) exposed MDS-class transient leaks during asynchronous TSX aborts, leading Intel/cloud operators to default tsx=off and remove RTM from client/many newer SKUs.',
          visual: (
            <div className="lab-card">
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. TAA (CVE-2019-11135, Nov 2019)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When an Intel TSX transaction aborts asynchronously, transient speculative loads before
                      architectural rollback can forward stale values from CPU microarchitectural buffers (Line Fill
                      Buffers, Store Buffers, Load Ports)—leaking secrets across SMT/kernel boundaries via cache
                      side-channels (akin to MDS/ZombieLoad).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Intel Mitigation &amp; SKU Disabling
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Linux kernels &amp; cloud hypervisors defaulted to <code>tsx=off</code> (via{' '}
                      <code>IA32_TSX_CTRL</code> MSR) or <code>VERW</code> buffer clearing. Starting with newer client
                      and server generations (e.g. Alder Lake+ client / Sapphire Rapids+ restricted SKUs), Intel
                      removed or disabled TSX RTM broadly outside legacy/opt-in enterprise SKUs.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">3. ARM TME &amp; IBM POWER / zSystems</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>ARM TME</strong> (Neoverse/ARMv8) remains rare in mainstream cloud VMs (AWS Graviton /
                      Ampere Altra do not expose user-space TME). By contrast, <strong>IBM z16</strong> and{' '}
                      <strong>POWER9</strong> retained HTM in enterprise mainframes, while x86 cloud fleets rely on
                      lock-free / OLC / RCU designs instead of TSX.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Practical Consequence for Staff Engineers:</strong> Never ship a production algorithm whose
                correctness or scalability <em>depends</em> on Intel TSX being enabled in cloud VMs (AWS EC2, GCP,
                Azure). Check <code>/sys/devices/system/cpu/vulnerabilities/tsx_async_abort</code> and{' '}
                <code>lscpu</code>—on nearly all modern public cloud instances, <code>rtm</code>/<code>hle</code> are
                masked off by microcode or hypervisor CPUID policies!
              </p>
              <Callout kind="production" title="Note on TSXLDTRK (Sapphire Rapids)">
                Intel later introduced <code>TSXLDTRK</code> (<code>XRESLDTRK</code> / <code>XSUSLDTRK</code>) to let
                trusted software suspend/resume read-set tracking inside a transaction (useful for avoiding false
                conflicts on version checks in HyTM), yet broad default-off policies after TAA mean general-purpose
                server software largely moved away from HTM.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'CVE-2019-11135: Intel TSX Asynchronous Abort (TAA)',
              authors: 'Intel Security Advisory INTEL-SA-00270 / van Schaik et al.',
              venue: 'USENIX Security / Intel SA',
              year: 2019,
            },
          ],
        },
        {
          id: 'modern-cpp-and-rust-stm-status',
          title: 'Modern C++ & Rust STM Ecosystem Status (2024–2026)',
          subtitle: 'Why C++ TM TS stalled before C++26 and where Rust STM crates fit cleanly',
          tag: 'SOTA · Language Ecosystem',
          fragments: 2,
          takeaway:
            'C++ standardized Hazard Pointers and RCU in C++26 instead of STM (SG5), while Rust STM crates remain niche tools for low-contention composable state rather than high-throughput maps.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
                  <h4 className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    C++ SG5 (ISO/IEC TS 19841) → Not in C++20/23/26
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    The 2015 C++ Transactional Memory TS (<code>synchronized</code> and <code>atomic_noexcept</code> /{' '}
                    <code>transaction_safe</code>, implemented behind GCC <code>-fgnu-tm</code> / <code>libitm</code>)
                    was never merged into the C++ standard. Marking every transitive function <code>transaction_safe</code>{' '}
                    and paying ~2–5× read-barrier overhead proved unviable for general C++ libraries; WG21 SG5 shifted
                    toward simpler <em>TM Lite</em> proposals while C++26 standardized <code>&lt;hazard_pointer&gt;</code>{' '}
                    and <code>&lt;rcu&gt;</code> (Ch 5).
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
                  <h4 className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Rust STM (<code>stm</code> crate) &amp; Haskell Lineage
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Inspired by Haskell’s <code>Control.Concurrent.STM</code> (Harris et al. PPoPP 2005 — where pure
                    types forbid side effects inside <code>atomically</code> and enable composable <code>retry</code> /{' '}
                    <code>orElse</code> blocking!), Rust’s <code>stm</code> crate provides <code>TVar&lt;T&gt;</code>{' '}
                    and <code>atomically(|tx| ...)</code>. Because Rust closures can still capture non-<code>TVar</code>{' '}
                    state or mutate interior types if misused, it fits low-TPS control planes rather than hot data
                    paths (which use <code>scc</code>, <code>papaya</code>, or <code>crossbeam</code> in Ch 7).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why Haskell STM Succeeded Where C++ STM Struggled:</strong> In Haskell, mutability is explicit in
                the type system (<code>IO</code> vs. <code>STM</code> monads). The compiler statically prevents an{' '}
                <code>STM</code> block from performing irreversible I/O (like sending a network packet or writing a file)
                before commit—making arbitrary transaction retries 100% safe and giving composable blocking via{' '}
                <code>retry</code> (block until any read <code>TVar</code> changes) and <code>orElse</code>! In C/C++,
                legacy pointers, raw syscalls, and uninstrumented third-party binaries broke compiler instrumentation.
              </p>
            </>
          ),
          references: [
            {
              label: 'Composable Memory Transactions',
              authors: 'Tim Harris, Simon Marlow, Simon Peyton Jones, Maurice Herlihy',
              venue: 'ACM SIGPLAN PPoPP',
              year: 2005,
            },
          ],
        },
        {
          id: 'tm-vs-locks-olc-rcu-matrix',
          title: 'Staff Architectural Matrix: Sharded Locks vs. OLC vs. STM vs. RCU',
          subtitle: 'Quantitative latency/throughput trade-offs across modern multi-core workloads',
          tag: 'SOTA · Decision Matrix',
          takeaway:
            'Use RCU/Left-Right for 99% read control planes, Sharded Locks for simple bucketed state, OLC (Ch 7) for ordered trees, and reserve STM for rare composable multi-invariant logic.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Typical Single-Lookup Read Overhead on 64-Core Server (Normalized Relative Cost)"
                defaultScale="linear"
                items={[
                  {
                    label: 'RCU / Left–Right (Read-Mostly)',
                    sublabel: '0 write RFOs, ~0.4–1 ns wait-free read',
                    value: 1,
                    displayValue: '1× (~1 ns)',
                    tone: 'ok',
                  },
                  {
                    label: 'Optimistic Lock Coupling (OLC, Ch 7)',
                    sublabel: 'Version check without atomic RMW on read path',
                    value: 2.5,
                    displayValue: '~2.5× (zero RFO)',
                    tone: 'teal',
                  },
                  {
                    label: 'Sharded Futex / Spinlock (64-way)',
                    sublabel: '2 atomic RMWs (lock + unlock) per read',
                    value: 8,
                    displayValue: '~8× (RFO per read)',
                    tone: 'accent',
                  },
                  {
                    label: 'Software TM (TL2 / TinySTM)',
                    sublabel: 'vlock lookup + fence + read-set log per word',
                    value: 22,
                    displayValue: '~15–30× overhead',
                    tone: 'warn',
                  },
                ]}
              />
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem', overflowX: 'auto' }}>
                <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                  <thead>
                    <tr>
                      <th>Mechanism</th>
                      <th>Multi-Key Composability</th>
                      <th>Read RFO Traffic</th>
                      <th>Tail-Latency Risk</th>
                      <th>Best Production Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono"><strong>Sharded Locks</strong></td>
                      <td>Manual lock order</td>
                      <td>1 RFO pair / read</td>
                      <td>Convoy on hot shard</td>
                      <td>Partitioned KV caches, bucket locks</td>
                    </tr>
                    <tr>
                      <td className="mono"><strong>OLC (Ch 7)</strong></td>
                      <td>Parent-child versioned</td>
                      <td><strong>0 read RFOs</strong></td>
                      <td>Restart under write skew</td>
                      <td>In-memory B+Trees, ART, LeanStore</td>
                    </tr>
                    <tr>
                      <td className="mono"><strong>STM (TL2/TinySTM)</strong></td>
                      <td><strong>Automatic atomic&#123;&#125;</strong></td>
                      <td>0 write RFOs; fence/read</td>
                      <td>Long-tx starvation / aborts</td>
                      <td>Complex composable graphs / Haskell</td>
                    </tr>
                    <tr>
                      <td className="mono"><strong>RCU / Left–Right</strong></td>
                      <td>Single-pointer publish</td>
                      <td><strong>0 read RFOs</strong></td>
                      <td>Grace-period / 2× RAM</td>
                      <td>Routing tables, config snapshots</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Reading the Chart &amp; Decision Matrix Together:</strong> The chart above ranks single-lookup
                read latency across 64 cores: <strong>RCU / Left–Right</strong> (~1 ns) and{' '}
                <strong>Optimistic Lock Coupling (OLC)</strong> (~2.5×) keep reads free of shared atomic writes (zero
                read RFOs), whereas sharded locks (~8×) pay lock/unlock RMWs and <strong>STM</strong> (~15–30×) pays
                per-read <code>vlock</code> checks, fences, and read-set logging.
              </p>
              <p>
                That explains the direct bridge to <strong>Chapter 7</strong>: in-memory database engines (like
                HyPer/LeanStore <code>ART-OLC</code> and <code>B+Tree-OLC</code>) adopted OLC precisely because it
                borrows TL2’s core insight—<em>optimistic version-stamped reads with zero read-side atomic writes</em>—without
                paying generic STM read-set logging overhead on every memory load.
              </p>
            </>
          ),
        },
        {
          id: 'perf-stat-tsx-abort-profiling',
          title: 'Profiling HTM Aborts & Silicon Status via perf stat',
          subtitle: 'Separating conflict, capacity, and syscall aborts—and verifying tsx=off in fleet environments',
          tag: 'Live Diagnostics · perf stat',
          takeaway:
            'Always measure tx-abort / tx-start and break down tx-capacity vs. tx-conflict with perf stat—and check /sys/.../tsx_async_abort before trusting RTM in production.',
          visual: (
            <CodeWalkthrough
              title="Production TSX Abort Attribution & TAA Silicon Audit"
              filename="profile_htm.sh"
              language="bash"
              code={PERF_TSX_CLI}
              steps={[
                {
                  title: 'Audit CPUID flags & TAA mitigation state',
                  lines: [1, 2, 3, 4],
                  tag: 'Silicon Check',
                  explanation:
                    'Check whether rtm/hle are exposed by CPUID and inspect /sys/devices/system/cpu/vulnerabilities/tsx_async_abort (prints "Mitigation: TSX disabled" when tsx=off is active!).',
                },
                {
                  title: 'Measure tx-start vs. tx-abort breakdown',
                  lines: [6, 7, 8, 9],
                  tag: 'PMU Counters',
                  explanation:
                    'perf stat hardware PMU events report total XBEGINs (tx-start), successful XENDs (tx-commit), and exact abort causes (tx-capacity vs. tx-conflict). If tx-abort / tx-start > 20%, HTM is hurting throughput!',
                },
                {
                  title: 'Raw Intel PMU events for older perf builds',
                  lines: [11, 12, 13, 14],
                  tag: 'Raw RTM PMU',
                  explanation:
                    'rtm_retired.aborted_unfriendly specifically flags syscall/CPUID/ring-transition aborts (fixable by moving malloc/syscalls outside XBEGIN!), while aborted_mem flags memory conflicts/capacity.',
                },
                {
                  title: 'Pinpoint 64 B false-sharing lines with perf c2c',
                  lines: [16, 17],
                  tag: 'HITM Lines',
                  explanation:
                    'When tx-conflict is high despite disjoint logical keys, perf c2c reveals two fields sharing one 64-byte cache line—pad hot counters or fallback_lock with alignas(64).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Sizing &amp; Abort-Rate Math:</strong> Let{' '}
                <span className="mono">p_abort = tx-abort / tx-start</span>. If an HTM critical section takes{' '}
                <span className="mono">T_tx = 40 ns</span>, an abort+retry costs <span className="mono">T_ab = 80 ns</span>,
                and the fallback mutex takes <span className="mono">T_fb = 300 ns</span> (including contention), then at{' '}
                <span className="mono">p_abort &gt; 0.30</span> with 3 retries, expected latency exceeds the direct
                mutex path—and if fallback triggers the Lemming Effect, effective multi-core speedup drops below{' '}
                <span className="mono">1×</span>!
              </p>
            </>
          ),
        },
        {
          id: 'check-ch4-synthesis',
          title: 'Chapter 4 Synthesis Check: Production TSX Collapse & TAA Audit',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          takeaway:
            'High tx-capacity + tx-conflict aborts signal L1d working-set overflow cascading into fallback_lock Lemming aborts—or tsx=off microcode forcing 100% fallback execution.',
          visual: (
            <CheckQuestion
              scenario={`A team deploys an Intel TSX-accelerated in-memory index to a new fleet of cloud servers. P99 latency degrades 12x.\nperf stat -e tx-start,tx-commit,tx-abort,tx-capacity,tx-conflict reports:\n  tx-start: 0\n  tx-commit: 0\n  tx-abort: 0\nand /sys/devices/system/cpu/vulnerabilities/tsx_async_abort prints "Mitigation: TSX disabled".`}
              prompt="What happened on the new fleet, and what is the correct long-term fix?"
              options={[
                {
                  id: 'a',
                  label: 'The heap allocator needs huge pages so L1d set-associativity increases to 16 ways',
                  detail: '2 MiB pages eliminate cache-set aliasing inside hardware transactions.',
                },
                {
                  id: 'b',
                  label: 'RTM is disabled in silicon/microcode for CVE-2019-11135 (TAA) or unavailable on this CPU; XBEGIN immediately aborts or code fell back permanently to the single global fallback mutex—replace TSX with Sharded Locks, OLC, or RCU',
                  detail: 'With tsx=off, every transaction executes serially on the fallback lock (or never starts RTM), collapsing multicore scaling.',
                },
                {
                  id: 'c',
                  label: 'TinySTM Timestamp Extension should be enabled via sysctl kernel.tsx_extend=1',
                  detail: 'Kernel sysctl flags automatically convert hardware XBEGIN into software TL2.',
                },
                {
                  id: 'd',
                  label: 'tx-start == 0 means every transaction committed in 0 cycles via HLE lock elision',
                  detail: 'Elided locks hide start/commit counts from perf PMU counters.',
                },
              ]}
              correctId="b"
              explanation="When TAA mitigation (CVE-2019-11135) sets tsx=off (or the new cloud SKU drops RTM support), hardware transactions cannot commit (or the runtime detects !cpu_has_rtm() and routes 100% of traffic through the single global fallback mutex!). At 32+ cores, that single global fallback mutex serializes the entire index. The durable production fix is migrating from HTM to Sharded Locks, Optimistic Lock Coupling (OLC, Ch 7), or RCU/Left–Right."
            />
          ),
          notes: (
            <>
              <p>
                With Transactional Memory mastered—and its hardware limitations understood—we now turn in{' '}
                <strong>Chapter 5</strong> to lock-free data structures built from single-word CAS and Safe Memory
                Reclamation (HP/EBR), <strong>Chapter 6</strong> to Elimination, Wait-Free Helping &amp; Durable
                Linearizability, and <strong>Chapter 7</strong> to how modern concurrent maps and ordered
                indexes (<code>Split-Ordered Lists</code>, <code>SkipLists</code>, and <code>OLC</code>) achieve
                scalable multicore performance without TSX.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
