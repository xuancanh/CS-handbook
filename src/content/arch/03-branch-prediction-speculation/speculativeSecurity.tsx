import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, SequenceDiagram } from '@/primitives';

function ArchVsMicroarchFlushReloadSvg() {
  return (
    <svg
      viewBox="0 0 840 364"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Architectural state (rolled back on branch misprediction) vs Microarchitectural state (L1D 64-byte cache lines survive ROB squash), followed by a 3-step Flush+Reload cache timing side-channel diagram"
    >
      <defs>
        <marker
          id="secArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="secArrowDanger"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top Section: Architectural vs Microarchitectural State */}
      <text x="16" y="18" fontSize="11.4" fontWeight="700" fill="var(--text)">
        1. What Happens When a Mispredicted Branch Triggers a Reorder Buffer (ROB) Squash?
      </text>

      <rect x="16" y="28" width="398" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="30" y="48" fontSize="11" fontWeight="700" fill="var(--ok)">
        Architectural State — Strictly ROLLED BACK ✓
      </text>
      <text x="30" y="67" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        • CPU Registers (rax..r15) &amp; Condition Flags (EFLAGS)
      </text>
      <text x="30" y="85" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        • Committed RAM Writes &amp; Precise Exceptions
      </text>
      <text x="30" y="103" fontSize="9.4" fill="var(--text-secondary)">
        ISA guarantee: wrong-path instructions appear to have
      </text>
      <text x="30" y="119" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        NEVER executed — zero visible program-state change!
      </text>

      <rect x="426" y="28" width="398" height="106" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="440" y="48" fontSize="11" fontWeight="700" fill="var(--danger)">
        Microarchitectural State — SURVIVES Squash! ⚠
      </text>
      <text x="440" y="67" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        • L1 Data Cache (L1D): 64 B lines fetched into fast SRAM
      </text>
      <text x="440" y="85" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        • Address Translation Cache (TLB, Ch. 6) &amp; BTB entries
      </text>
      <text x="440" y="103" fontSize="9.4" fill="var(--text-secondary)">
        Pre-Ch. 6 Cache Primer: CPU caches load data in 64-byte
      </text>
      <text x="440" y="119" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        chunks. L1D hit ≈ 4 cycles vs. DRAM miss ≈ 200 cycles (50×)!
      </text>

      {/* Bottom Section: 3-Step Flush+Reload Primer */}
      <text x="16" y="156" fontSize="11.4" fontWeight="700" fill="var(--text)">
        2. 60-Second Pre-Ch. 6 Primer: How Flush+Reload Reads a Secret Byte via Cache Timing
      </text>

      {/* Step A: Flush */}
      <rect x="16" y="166" width="250" height="186" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="186" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        Step A: FLUSH Probe Array
      </text>
      <text x="30" y="204" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        uint8_t array2[256 * 4096];
      </text>
      <text x="30" y="222" fontSize="9.2" fill="var(--text-secondary)">
        Attacker evicts all 256 pages from
      </text>
      <text x="30" y="236" fontSize="9.2" fill="var(--text-secondary)">
        cache via <tspan fontFamily="var(--font-mono)" fill="var(--text)">clflush</tspan> (or eviction set).
      </text>
      <rect x="30" y="248" width="222" height="50" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="40" y="264" fontSize="9" fontWeight="700" fill="var(--accent)">
        Why 4,096 B (4 KiB) Stride?
      </text>
      <text x="40" y="278" fontSize="8.8" fill="var(--text-secondary)">
        1) Avoids sharing a 64 B cache line
      </text>
      <text x="40" y="291" fontSize="8.8" fill="var(--text-secondary)">
        2) Defeats HW adjacent/stride prefetcher
      </text>
      <text x="30" y="318" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        L1D status: [0..255] all COLD (DRAM)
      </text>
      <text x="30" y="336" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Every probe currently costs ~200 cyc
      </text>

      <line x1="266" y1="259" x2="292" y2="259" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#secArrowDanger)" />

      {/* Step B: Transient Victim Access */}
      <rect x="296" y="166" width="248" height="186" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="310" y="186" fontSize="10.6" fontWeight="700" fill="var(--danger)">
        Step B: Transient Secret Load
      </text>
      <text x="310" y="204" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        secret = 0x4B (&apos;K&apos;);
      </text>
      <text x="310" y="220" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        tmp &amp;= array2[0x4B * 4096];
      </text>
      <text x="310" y="239" fontSize="9.2" fill="var(--text-secondary)">
        CPU speculatively fetches ONLY
      </text>
      <text x="310" y="253" fontSize="9.2" fill="var(--text-secondary)">
        cache line <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">0x4B</tspan> into L1D!
      </text>
      {/* Mini cache lines */}
      {[
        { lbl: '0x4A', hot: false },
        { lbl: '0x4B', hot: true },
        { lbl: '0x4C', hot: false },
      ].map((c, idx) => (
        <g key={c.lbl}>
          <rect
            x={310 + idx * 74}
            y="268"
            width="66"
            height="32"
            rx="4"
            fill={c.hot ? 'var(--danger)' : 'var(--bg-elevated)'}
            stroke={c.hot ? 'var(--danger)' : 'var(--border)'}
          />
          <text
            x={310 + idx * 74 + 33}
            y="282"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={c.hot ? '#ffffff' : 'var(--text-muted)'}
          >
            {c.lbl}
          </text>
          <text
            x={310 + idx * 74 + 33}
            y="294"
            textAnchor="middle"
            fontSize="8.2"
            fontFamily="var(--font-mono)"
            fill={c.hot ? '#ffffff' : 'var(--text-faint)'}
          >
            {c.hot ? 'IN L1D!' : 'cold'}
          </text>
        </g>
      ))}
      <text x="310" y="320" fontSize="9" fontWeight="700" fill="var(--danger)">
        Branch resolves → ROB squashed!
      </text>
      <text x="310" y="336" fontSize="9" fill="var(--text-secondary)">
        tmp discarded, but line 0x4B STAYS!
      </text>

      <line x1="544" y1="259" x2="570" y2="259" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#secArrowOk)" />

      {/* Step C: Reload & Time */}
      <rect x="574" y="166" width="250" height="186" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="588" y="186" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Step C: RELOAD &amp; Time (rdtscp)
      </text>
      <text x="588" y="204" fontSize="9.2" fill="var(--text-secondary)">
        Attacker reads each page and measures
      </text>
      <text x="588" y="218" fontSize="9.2" fill="var(--text-secondary)">
        cycles with <tspan fontFamily="var(--font-mono)" fill="var(--text)">rdtscp</tspan> (cycle counter):
      </text>

      {/* Latency bars */}
      <text x="588" y="242" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        k=0x4A:
      </text>
      <rect x="634" y="232" width="144" height="14" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="784" y="243" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        200c
      </text>

      <text x="588" y="266" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        k=0x4B:
      </text>
      <rect x="634" y="256" width="16" height="14" rx="3" fill="var(--danger)" />
      <text x="656" y="267" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        4 cyc (L1D HIT! → &apos;K&apos;)
      </text>

      <text x="588" y="290" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        k=0x4C:
      </text>
      <rect x="634" y="280" width="144" height="14" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="784" y="291" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        200c
      </text>

      <text x="588" y="318" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        50× timing gap leaks secret byte!
      </text>
      <text x="588" y="336" fontSize="8.9" fill="var(--text-secondary)">
        Zero ISA violation — pure timing leak
      </text>
    </svg>
  );
}

function SoftwareMitigationsVisual() {
  return (
    <div className="lab-grid-2">
      {/* Left: Spectre v1 cmp + sbb numeric trace */}
      <Fragment index={0} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', display: 'flex', flexDirection: 'column', gap: '0.5rem', height: '100%' }}>
          <div className="panel-box-title" style={{ margin: 0 }}>
            1. Spectre v1: Linux <code>array_index_nospec(i, size)</code>
          </div>
          <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
            Instead of halting speculation with a slow <code>lfence</code> barrier, clamp <code>i</code> with a{' '}
            <strong>branchless data-dependent bitmask</strong> (<code>cmp + sbb</code>):
          </div>
          <pre
            className="mono"
            style={{
              margin: 0,
              padding: '0.5rem 0.65rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-strong)',
              fontSize: '0.73rem',
              lineHeight: 1.45,
              overflowX: 'auto',
            }}
          >{`cmp  i, size     ; Sets Carry Flag CF=1 iff i < size (unsigned)
sbb  mask, mask  ; mask = mask - mask - CF = -CF
                 ;   CF=1 -> 0xFFFF_FFFF_FFFF_FFFF (all 1s)
                 ;   CF=0 -> 0x0000_0000_0000_0000 (all 0s)
and  i, mask     ; Clamps OOB index to 0 — even speculatively!`}</pre>
          <div className="lab-grid-2" style={{ gap: '0.45rem' }}>
            <div
              className="mono"
              style={{
                padding: '0.4rem 0.55rem',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--ok-soft)',
                border: '1px solid var(--ok)',
                fontSize: '0.72rem',
              }}
            >
              <strong style={{ color: 'var(--ok)' }}>In-Bounds (i=5, size=16)</strong>
              <div>cmp 5, 16 → CF = 1</div>
              <div>sbb → mask = 0xFF..FF</div>
              <div>5 &amp; ~0 = <strong>5 (unchanged)</strong></div>
            </div>
            <div
              className="mono"
              style={{
                padding: '0.4rem 0.55rem',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--warn-soft)',
                border: '1px solid var(--warn)',
                fontSize: '0.72rem',
              }}
            >
              <strong style={{ color: 'var(--warn)' }}>Transient OOB (i=9999)</strong>
              <div>cmp 9999, 16 → CF = 0</div>
              <div>sbb → mask = 0x00..00</div>
              <div>9999 &amp; 0 = <strong>0 (clamped!)</strong></div>
            </div>
          </div>
        </div>
      </Fragment>

      {/* Right: Spectre v2 Retpoline assembly + RSB vs Stack SVG */}
      <Fragment index={1} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', display: 'flex', flexDirection: 'column', gap: '0.5rem', height: '100%' }}>
          <div className="panel-box-title" style={{ margin: 0 }}>
            2. Spectre v2: Google <code>Retpoline</code> (RSB vs. Stack Divergence)
          </div>
          <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
            Replaces vulnerable indirect jump <code>jmp *%rax</code> by intentionally splitting the hardware{' '}
            <strong>RSB</strong> from the <strong>RAM Stack</strong>:
          </div>
          <pre
            className="mono"
            style={{
              margin: 0,
              padding: '0.5rem 0.65rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-strong)',
              fontSize: '0.72rem',
              lineHeight: 1.4,
              overflowX: 'auto',
            }}
          >{`  call set_up_target    ; (1) Pushes capture_spec to RSB & Stack
capture_spec:           ; (2) Speculation trapped in benign loop!
  pause; lfence; jmp capture_spec
set_up_target:
  mov  [rsp], %rax      ; (3) Overwrites ONLY RAM stack with %rax
  ret                   ; (4) Spec->RSB(trap) | Retire->Stack(%rax)`}</pre>
          <svg
            viewBox="0 0 400 94"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Retpoline divergence: Hardware RSB top points to benign capture_spec loop for speculation while RAM stack top holds real target %rax for architectural retirement"
          >
            <rect x="4" y="6" width="186" height="82" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
            <text x="14" y="23" fontSize="9.8" fontWeight="700" fill="var(--purple)">
              Hardware RSB (Speculation)
            </text>
            <rect x="14" y="31" width="166" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
            <text x="97" y="46" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
              Top → capture_spec (trap)
            </text>
            <text x="14" y="70" fontSize="8.8" fill="var(--text-secondary)">
              Speculative ret spins safely —
            </text>
            <text x="14" y="82" fontSize="8.8" fontWeight="700" fill="var(--purple)">
              poisoned BTB is NEVER used!
            </text>

            <rect x="210" y="6" width="186" height="82" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
            <text x="220" y="23" fontSize="9.8" fontWeight="700" fill="var(--ok)">
              RAM Stack [rsp] (Retirement)
            </text>
            <rect x="220" y="31" width="166" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
            <text x="303" y="46" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              Top → real %rax target
            </text>
            <text x="220" y="70" fontSize="8.8" fill="var(--text-secondary)">
              At retire, CPU sees mismatch,
            </text>
            <text x="220" y="82" fontSize="8.8" fontWeight="700" fill="var(--ok)">
              squashes trap &amp; jumps to %rax!
            </text>
          </svg>
        </div>
      </Fragment>
    </div>
  );
}

const SPECTRE_V1_CODE = `// ── Victim gadget (e.g., kernel syscall, eBPF JIT, or browser JS runtime) ───
uint8_t array1[16] = { 1, 2, 3, /* ... */ 16 };
size_t  array1_size = 16;          // Evicted from L1/L2/L3 -> ~200 cyc DRAM miss!
uint8_t array2[256 * 4096];        // Flush+Reload probe array (4 KiB stride)
uint8_t temp = 0;

void victim_function(size_t x) {
    if (x < array1_size) {         // (1) Mistrained TAKEN; slow DRAM load widens window
        uint8_t secret = array1[x];        // (2) Speculative OOB read of victim secret!
        temp &= array2[secret * 4096];     // (3) Secret byte encodes L1D cache line!
    }                              // (4) array1_size arrives -> ROB squashed, L1D stays!
}

// ── Attacker Flush+Reload side-channel extraction ────────────────────────────
int recover_secret_byte(void) {
    for (int i = 0; i < 256; i++) {
        int k = ((i * 167) + 13) & 255;    // Mix order to defeat HW stride prefetcher
        uint64_t t0 = rdtscp();
        volatile uint8_t v = array2[k * 4096];  // (5) Time access to each probe line
        uint64_t dt = rdtscp() - t0;
        if (dt < 80) return k;             // L1D hit (~4 cyc) vs DRAM (~200 cyc) => LEAK!
    }
    return -1;
}`;

export const speculativeSecurityTopic: Topic = {
  id: 'speculative-execution-security',
  number: '4.3',
  title: 'Speculative Execution Security — Spectre, Meltdown & Mitigations',
  summary:
    'How speculative execution shatters the ISA security abstraction by leaving microarchitectural cache residue after architectural squash: Spectre v1/v2, Meltdown, Retbleed, and production hardware/software defenses.',
  status: 'ready',
  sections: [
    {
      id: 'spectre-v1-bounds-check-bypass',
      number: '4.3.1',
      title: 'Spectre v1 (Bounds-Check Bypass) & Transient Cache Side-Channels',
      depth: 'internals',
      summary:
        'Line-by-line internals and microarchitectural sequence of how a mistrained conditional branch executes an out-of-bounds secret load and leaks it into the L1 data cache before the Reorder Buffer squashes the instruction.',
      prerequisites: ['Section 4.2.1 (Dynamic Branch Predictors & Speculation)'],
      terms: [
        'Spectre v1',
        'CVE-2017-5753',
        'transient execution',
        'bounds-check bypass',
        'Flush+Reload',
        'microarchitectural state',
        'architectural squash',
        'speculation window',
        'rdtscp',
      ],
      slides: [
        {
          id: 'arch-vs-microarch-and-flush-reload',
          title: 'Architectural vs. Microarchitectural State & the Flush+Reload Primer',
          subtitle:
            'Before reading Spectre exploit code, understand why L1 cache fills survive a pipeline squash — and how a 50× L1D vs. DRAM timing gap extracts hidden bytes.',
          tag: 'Pre-Ch. 6 Primer',
          takeaway:
            'ROB squash restores architectural state (registers, memory) perfectly, but leaves microarchitectural L1D cache fills intact — letting Flush+Reload read secret bytes via a 4-cycle vs. 200-cycle timing spike.',
          visual: <ArchVsMicroarchFlushReloadSvg />,
          terms: [
            'architectural state',
            'microarchitectural state',
            'L1D cache line',
            'Flush+Reload',
            'clflush',
            'eviction set',
            'rdtscp',
            'prefetcher',
          ],
          notes: (
            <>
              <p>
                Because CPU caches are taught in depth in Chapter 6, here is the exact 60-second microarchitectural
                primer needed for speculative security:
              </p>
              <ul>
                <li>
                  <strong>L1 Data Cache (L1D) &amp; 64-Byte Cache Lines:</strong> Whenever the CPU loads 1 byte from
                  DRAM (~200 cycles away), hardware fetches its enclosing <strong>64-byte aligned block</strong>{' '}
                  (a <em>cache line</em>) into the tiny L1D cache next to the core. Subsequent loads to that line
                  return in just <strong>~4 cycles</strong>!
                </li>
                <li>
                  <strong><code>clflush</code> vs. Eviction Sets:</strong> On x86-64, the unprivileged{' '}
                  <code>clflush</code> instruction evicts a specific 64 B cache line back to DRAM. Inside a browser
                  JavaScript/WASM sandbox (where <code>clflush</code> is unavailable), attackers use an{' '}
                  <strong>eviction set</strong> — reading enough conflicting addresses to force the target line out
                  of the cache.
                </li>
                <li>
                  <strong>Why 4,096 B (4 KiB) Stride?</strong> Spacing probe slots 4 KiB apart ensures no two probe
                  entries share the same 64 B cache line AND prevents the CPU’s{' '}
                  <strong>hardware prefetcher</strong> (which automatically pulls adjacent or sequential lines into
                  L1D) from creating false ~4-cycle hits.
                </li>
                <li>
                  <strong><code>rdtscp</code>:</strong> x86 instruction that waits for prior instructions to finish
                  and reads the CPU’s high-resolution cycle counter — turning the 4-cycle vs. 200-cycle gap into an
                  unmistakable signal! Other microarchitectural side channels also exploit{' '}
                  <strong>TLB entries</strong> (virtual-to-physical page translation cache, Ch. 6),{' '}
                  <strong>MESI coherence</strong> (multi-core cache synchronization, Ch. 7),{' '}
                  <strong>DRAM row buffers</strong>, and <strong>execution port contention</strong>.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'FLUSH+RELOAD: A High Resolution, Low Noise, L3 Cache Side-Channel Attack',
              authors: 'Yuval Yarom & Katrina Falkner',
              venue: 'USENIX Security Symposium',
              year: 2014,
              note: 'Canonical cache timing side channel reused as the extraction step in Spectre and Meltdown.',
            },
          ],
        },
        {
          id: 'spectre-v1-code-walkthrough',
          title: 'Spectre v1 (Bounds-Check Bypass): Turning Speculation Into a Covert Channel',
          subtitle:
            'The CPU faithfully obeys the ISA by rolling back registers and memory writes on misprediction — yet L1 cache fills triggered transiently survive the squash.',
          tag: 'Attack Internals',
          takeaway:
            'A mistrained bounds-check branch transiently executes an out-of-bounds read and encodes the secret byte into an L1D cache line before the ROB squash arrives.',
          visual: (
            <CodeWalkthrough
              title="Canonical Spectre v1 Gadget & Flush+Reload Extraction (Kocher et al., IEEE S&P 2019)"
              filename="spectre_v1.c"
              language="c"
              code={SPECTRE_V1_CODE}
              steps={[
                {
                  title: 'Step 1 — Mistrain the Branch Predictor & Flush Bounds',
                  tag: 'Setup',
                  lines: [2, 3, 4, 8],
                  explanation:
                    'The attacker invokes victim_function(x) repeatedly with valid in-bounds indices (0..15) so the predictor saturates to Strongly Taken for `x < array1_size`. The attacker then evicts `array1_size` and all 256 probe pages of `array2` from CPU caches (`clflush` or eviction set) using a 4096 B stride.',
                },
                {
                  title: 'Step 2 — Speculative Out-of-Bounds Secret Read',
                  tag: 'Transient Load',
                  lines: [8, 9],
                  explanation:
                    'The attacker calls victim_function(malicious_x), where `array1 + malicious_x` points to an out-of-bounds secret byte in the victim’s address space (e.g., a TLS private key or kernel memory in an eBPF JIT — Linux’s in-kernel bytecode compiler). Waiting on `array1_size` from DRAM opens a ~200-cycle speculation window! Predicting TAKEN, the OOO core speculatively loads `secret = array1[malicious_x]` (say 0x4B = \'K\').',
                },
                {
                  title: 'Step 3 — Secret-Dependent L1D Cache Encoding',
                  tag: 'Covert Channel',
                  lines: [10],
                  explanation:
                    'Still inside the transient window, the CPU executes the dependent load `array2[secret * 4096]` (page 0x4B). Even though this instruction will NEVER retire, the load unit fetches the 64 B cache line for `array2[0x4B * 4096]` from DRAM into L1D!',
                },
                {
                  title: 'Step 4 — Architectural Squash Leaves Cache Residue',
                  tag: 'Microarch Leak',
                  lines: [11],
                  explanation:
                    '~200 cycles later, `array1_size` returns from DRAM. The branch unit detects `malicious_x >= 16`, squashes the Reorder Buffer, and discards the speculative update to `temp` cleanly. Zero architectural trace remains — EXCEPT cache line `array2[0x4B * 4096]` is still sitting warm in L1D!',
                },
                {
                  title: 'Step 5 — Flush+Reload Timing Recovery (Bijective Permutation)',
                  tag: 'Extraction',
                  lines: [16, 17, 18, 19, 20, 21],
                  explanation:
                    'Why `k = ((i * 167) + 13) & 255` instead of `0..255`? Because 167 is odd (coprime to 256 = 2^8), this affine map visits all 256 indices exactly once in pseudo-random order — defeating the hardware stride prefetcher, which would otherwise preload sequential pages and create false ~4-cycle hits! Using `rdtscp`, 255 pages take ~200 cycles while `k = 0x4B` returns in ~4 cycles, leaking secret byte \'K\'!',
                },
              ]}
            />
          ),
          terms: ['Spectre v1', 'transient execution', 'Flush+Reload', 'clflush', 'rdtscp', 'speculation window', 'eBPF JIT'],
          notes: (
            <>
              <p>
                Spectre v1 (<strong>CVE-2017-5753</strong>) shattered a 40-year assumption in computer architecture:
                that the <strong>Instruction Set Architecture (ISA)</strong> is a complete security boundary. Every
                single instruction in <code>victim_function()</code> executed 100% faithfully according to the x86-64
                and ARM64 ISA specifications!
              </p>
              <p>
                Why doesn’t hardware simply roll back the L1 data cache on a branch misprediction? Because doing so
                would require buffering every speculative cache fill (and every evicted cache line and multi-core
                MESI cache-coherence state transition) until branch retirement — destroying out-of-order memory-level
                parallelism and adding massive silicon/power overhead (though academic designs like{' '}
                <em>InvisiSpec</em> and <em>CleanupSpec</em> explore selective speculative buffering).
              </p>
              <Callout kind="invariant" title="Why the Hardware Stride Prefetcher Matters in Step 5">
                Notice line 17: <code>int k = ((i * 167) + 13) &amp; 255;</code>. Because{' '}
                <code>gcd(167, 256) = 1</code>, multiplication by 167 modulo 256 is a{' '}
                <strong>bijection</strong> (every slot <code>0..255</code> is probed exactly once). A naive
                sequential <code>for (k = 0; k &lt; 256; k++)</code> loop has a constant +4 KiB stride that modern
                CPU prefetchers detect and preload ahead of the loop — washing out the timing spike with false L1D
                hits!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Spectre Attacks: Exploiting Speculative Execution',
              authors:
                'Paul Kocher, Jann Horn, Anders Fogh, Daniel Genkin, Daniel Gruss, Werner Haas, Mike Hamburg, Moritz Lipp, Stefan Mangard, Thomas Prescher, Michael Schwarz, Yuval Yarom',
              venue: 'IEEE Symposium on Security and Privacy (S&P)',
              year: 2019,
              note: 'Disclosed January 2018; introduced Spectre v1 (Bounds-Check Bypass) and Spectre v2 (Branch Target Injection).',
            },
          ],
        },
        {
          id: 'spectre-v1-transient-timeline',
          title: 'Transient Execution Timeline: Inside the 200-Cycle Speculation Window',
          subtitle:
            'Step through the exact hardware interaction between Attacker, Branch Predictor/ROB, L1D Cache, and DRAM.',
          tag: 'Microarchitectural Sequence',
          visual: (
            <SequenceDiagram
              title="Spectre v1 Transient Leakage Across the Speculation Window"
              actors={[
                { id: 'att', label: 'Attacker', sublabel: 'User / Sandbox' },
                { id: 'bpu', label: 'BPU & OOO ROB', sublabel: 'Speculative Core' },
                { id: 'l1d', label: 'L1 Data Cache', sublabel: 'Not Rolled Back!' },
                { id: 'mem', label: 'DRAM / Victim Mem', sublabel: '~200 cyc latency' },
              ]}
              steps={[
                {
                  from: 'att',
                  to: 'bpu',
                  label: 'Mistrain branch with in-bounds x < 16',
                  detail:
                    'Repeated valid calls saturate the branch predictor (2-bit / TAGE) to Strongly Taken for `if (x < array1_size)`.',
                  cost: '~10 calls',
                },
                {
                  from: 'att',
                  to: 'l1d',
                  label: 'Flush array1_size & array2[0..255*4096]',
                  detail:
                    'Evicting `array1_size` forces the bounds check to wait on DRAM (~200 cycles), while flushing `array2` prepares a clean Flush+Reload timing channel.',
                  cost: 'clflush / evict',
                },
                {
                  from: 'att',
                  to: 'bpu',
                  label: 'Call victim_function(malicious_x)',
                  detail:
                    'BPU predicts TAKEN immediately before `array1_size` returns from DRAM; ROB dispatches transient OOB instructions into the execution engine.',
                  cost: 'Cycle 0',
                },
                {
                  from: 'bpu',
                  to: 'mem',
                  label: 'Transient load: secret = array1[malicious_x]',
                  detail:
                    'If the secret byte is hot in cache (or arrives faster than `array1_size`), the transient load forwards `secret = 0x4B` directly to dependent µops.',
                  cost: '~4–15 cyc',
                },
                {
                  from: 'bpu',
                  to: 'l1d',
                  label: 'Transient load: array2[0x4B * 4096] fills L1D',
                  detail:
                    'The dependent load brings cache line 0x4B into L1D, permanently encoding the secret byte in microarchitectural state.',
                  cost: 'Cache fill!',
                  kind: 'fault',
                },
                {
                  from: 'mem',
                  to: 'bpu',
                  label: 'array1_size (=16) arrives → ROB SQUASH',
                  detail:
                    'Branch resolves Not-Taken (`malicious_x >= 16`). Core flushes the ROB and discards architectural changes to `temp` — but L1D retains line 0x4B!',
                  cost: '~200 cyc',
                  kind: 'return',
                },
                {
                  from: 'att',
                  to: 'l1d',
                  label: 'Flush+Reload: probe array2[k * 4096] via rdtscp',
                  detail:
                    'k = 0x4B returns in ~4 cycles (L1D hit) while all other 255 pages take ~200 cycles (DRAM miss). Secret byte 0x4B (\'K\') is extracted!',
                  cost: '4 cyc vs 200 cyc',
                  kind: 'fault',
                },
              ]}
            />
          ),
          terms: ['ROB squash', 'Flush+Reload', 'L1D cache', 'speculation window', 'covert channel'],
          notes: (
            <>
              <p>
                Walk through the 7 steps of the timeline diagram above to see why Spectre v1 cannot be fixed by normal
                ISA rollback alone:
              </p>
              <ol>
                <li>
                  <strong>Steps 1–2 (Setup):</strong> The attacker mistrains the branch predictor with valid indices so
                  it strongly predicts <code>x &lt; array1_size</code> is true, then evicts <code>array1_size</code> and
                  the 256 probe pages of <code>array2</code> from CPU caches.
                </li>
                <li>
                  <strong>Steps 3–5 (The 200-Cycle Transient Window):</strong> On <code>victim_function(malicious_x)</code>,
                  the slow DRAM fetch of <code>array1_size</code> stalls resolution for ~200 cycles. Predicting Taken,
                  the OOO core speculatively loads <code>secret = array1[malicious_x]</code> and uses that secret byte as
                  an address offset into <code>array2[secret * 4096]</code>, pulling one specific cache line into{' '}
                  <code>L1D</code>.
                </li>
                <li>
                  <strong>Steps 6–7 (Squash vs. Residue):</strong> When <code>array1_size</code> finally arrives, the
                  ROB squashes architectural registers cleanly — yet <code>L1D</code> keeps that cache line warm, so{' '}
                  <code>rdtscp</code> timing probes recover the secret byte via a 4-cycle hit vs. 200-cycle misses!
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'spectre-v2-meltdown-retbleed-mitigations',
      number: '4.3.2',
      title: 'Spectre v2, Meltdown, Retbleed & Production Hardware/Software Defenses',
      depth: 'sota',
      summary:
        'Cross-privilege BTB poisoning (Spectre v2), deferred-fault kernel reads (Meltdown), RSB-underflow returns (Retbleed), and the production defense stack (array_index_nospec, Retpoline, eIBRS, IBPB, STIBP) with real cloud & HFT trade-offs.',
      prerequisites: ['Section 4.3.1 (Spectre v1 & Transient Cache Side-Channels)', 'Section 4.2.1 (BTB & RAS)'],
      terms: [
        'Spectre v2',
        'BTB poisoning',
        'Meltdown',
        'KPTI',
        'Retbleed',
        'RSB underflow',
        'lfence',
        'array_index_nospec',
        'Retpoline',
        'eIBRS',
        'IBPB',
        'STIBP',
        'Core Scheduling',
      ],
      slides: [
        {
          id: 'transient-execution-taxonomy',
          title: 'The Transient Execution Family: Spectre v2, Meltdown & Retbleed',
          subtitle:
            'Every major frontend predictor structure (PHT, BTB, RAS) and exception pipeline became a cross-boundary attack vector.',
          tag: 'Vulnerability Taxonomy',
          fragments: 2,
          takeaway:
            'Meltdown exploits deferred hardware permission faults (fixable in silicon); Spectre v1/v2 and Retbleed exploit legitimate branch/target prediction structures across privilege domains.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title">Spectre v2 — BTB Poisoning</div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--danger)', marginBottom: '0.35rem' }}>
                    CVE-2017-5715 · Kocher et al. (S&amp;P 2019)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <li><strong>Target:</strong> Shared <strong>BTB / IBP</strong> (<code>jmp/call *%rax</code>).</li>
                    <li><strong>Mechanism:</strong> Mistrained BTB steers transient kernel, hypervisor, or sibling-SMT execution to a cache disclosure gadget.</li>
                    <li><strong>Crosses:</strong> Process, Ring 3 → 0, VM → Host.</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title">Meltdown — Rogue Data Cache Load</div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--warn)', marginBottom: '0.35rem' }}>
                    CVE-2017-5754 · Lipp et al. (USENIX Sec 2018)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <li><strong>Target:</strong> <strong>OoO exception deferral</strong> (not BPU).</li>
                    <li><strong>Mechanism:</strong> Ring-3 load to kernel <code>U/S=0</code> VA transiently forwards L1D bytes before retirement raises <code>#PF</code>.</li>
                    <li><strong>Fix:</strong> <strong>KPTI</strong> &amp; new silicon (<code>RDCL_NO</code>).</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title">Retbleed — RSB Underflow → BTB</div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--purple)', marginBottom: '0.35rem' }}>
                    CVE-2022-29900/1 · Wikner &amp; Razavi (2022)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <li><strong>Target:</strong> <strong>RSB / RAS</strong> underflow fallback.</li>
                    <li><strong>Mechanism:</strong> Empty 16-entry RSB falls back to poisoned <strong>BTB</strong> on <code>ret</code> (Skylake, Zen 1/2), bypassing Retpoline.</li>
                    <li><strong>Impact:</strong> Arbitrary kernel memory leaks.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Spectre v2', 'Meltdown', 'Retbleed', 'SMT', 'Ring 0/3', 'U/S=0', '#PF', 'physmap', 'RDCL_NO', 'KPTI'],
          notes: (
            <>
              <p>
                <strong>Quick Pre-Ch. 6 OS/VM Glossary:</strong> x86 privilege rings separate unprivileged user
                processes (<strong>Ring 3</strong>) from the OS kernel (<strong>Ring 0</strong>). Virtual memory
                page tables (Ch. 6) tag kernel pages with Supervisor-Only (<code>U/S=0</code>), and hardware stores
                the active page-table root pointer in register <code>CR3</code>; illegal access raises a Page Fault
                exception (<code>#PF</code>). <strong>SMT</strong> (Simultaneous Multithreading / Hyper-Threading)
                runs two hardware threads on one physical core, sharing its BTB and caches.
              </p>
              <p>
                A crucial architectural distinction separates <strong>Meltdown-class</strong> bugs from{' '}
                <strong>Spectre-class</strong> attacks:
              </p>
              <ul>
                <li>
                  <strong>Meltdown (Lipp et al., USENIX Security 2018)</strong> was a genuine <em>microarchitectural
                  permission-check bug</em>: a Ring 3 load to a <code>U/S=0</code> kernel page should never forward
                  privileged cache data to transient dependent instructions. Modern CPUs (Intel Cascade Lake / Ice
                  Lake+ advertising hardware flag <code>IA32_ARCH_CAPABILITIES.RDCL_NO</code> — “Rogue Data Cache
                  Load: Not Affected” — plus AMD Zen and modern ARM/Apple Silicon) check page permissions before
                  forwarding load data, eliminating Meltdown in hardware without needing <strong>KPTI</strong>{' '}
                  (<em>Kernel Page Table Isolation</em>, which unmaps kernel memory from user space and switches{' '}
                  <code>CR3</code> on every syscall).
                </li>
                <li>
                  <strong>Spectre v1/v2 &amp; Retbleed</strong> do <em>not</em> violate page permissions — the
                  victim’s own kernel/browser code <em>already has</em> hardware permission to read its own secrets!
                  Defending against them therefore requires explicit software clamps/traps, hardware predictor
                  partitioning, or process-level address-space isolation.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Meltdown: Reading Kernel Memory from User Space',
              authors:
                'Moritz Lipp, Michael Schwarz, Daniel Gruss, Thomas Prescher, Werner Haas, Anders Fogh, Jann Horn, Stefan Mangard, Paul Kocher, Daniel Genkin, Yuval Yarom, Mike Hamburg',
              venue: 'USENIX Security Symposium',
              year: 2018,
              note: 'Demonstrated rogue data cache loads leaking full physical memory via Linux direct map; motivated KPTI.',
            },
            {
              label: 'RETBLEED: Arbitrary Speculative Code Execution with Return Instructions',
              authors: 'Johannes Wikner & Kaveh Razavi',
              venue: 'USENIX Security Symposium',
              year: 2022,
              note: 'Showed RSB underflow falls back to BTB on Intel Skylake-era and AMD Zen 1/2 CPUs.',
            },
          ],
        },
        {
          id: 'software-mitigations-nospec-and-retpoline',
          title: 'Software Defenses Under the Hood: array_index_nospec, Retpoline & KPTI',
          subtitle:
            'How 3 branchless x86 instructions clamp Spectre v1 without pipeline serialization, and how Google’s Retpoline traps Spectre v2 speculation inside the RSB.',
          tag: 'Software Mitigations',
          fragments: 1,
          takeaway:
            'array_index_nospec uses cmp+sbb to clamp speculative OOB indices to 0 without stalling the pipeline; Retpoline splits the RSB from the RAM stack to trap speculative indirect jumps.',
          visual: <SoftwareMitigationsVisual />,
          terms: ['lfence', 'array_index_nospec', 'cmp + sbb', 'Retpoline', 'RSB', 'KPTI', 'CR3'],
          notes: (
            <>
              <p>
                Before hardware mitigations shipped in new silicon (and permanently for Spectre v1), OS kernels and
                compilers deployed three surgical software defenses:
              </p>
              <ol>
                <li>
                  <strong>Spectre v1 — <code>lfence</code> vs. Linux <code>array_index_nospec(i, size)</code>:</strong>{' '}
                  Inserting an <code>lfence</code> instruction after a bounds check forces the CPU to stop
                  dispatching younger loads until the branch resolves — safe, but expensive inside hot loops.
                  Instead, Linux’s <code>array_index_nospec()</code> uses branchless <code>cmp + sbb + and</code>{' '}
                  (Subtract with Borrow): because the mask depends on the Carry Flag via a <em>data dependency</em>{' '}
                  (not a branch!), even if the CPU speculates past the surrounding <code>if (i &lt; size)</code>,
                  the clamped index is forced to <code>0</code> with <strong>zero pipeline serialization</strong>!
                </li>
                <li>
                  <strong>Spectre v2 — Retpoline (Paul Turner / Google, 2018):</strong> Replacing{' '}
                  <code>jmp *%rax</code> with a Return Trampoline prevents the CPU from ever consulting a poisoned
                  BTB entry. The <code>call</code> pushes <code>capture_spec</code> onto both the hardware RSB and
                  the RAM stack; <code>mov [rsp], %rax</code> rewrites only the RAM stack slot. When <code>ret</code>{' '}
                  executes, speculative execution pops the RSB and spins harmlessly inside{' '}
                  <code>pause; lfence; jmp capture_spec</code>, while architectural retirement reads the real{' '}
                  <code>%rax</code> from the stack and redirects cleanly (~1–3% overhead on pre-eIBRS CPUs, though
                  broken under RSB underflow by Retbleed!).
                </li>
                <li>
                  <strong>Meltdown — KPTI (Kernel Page Table Isolation):</strong> On vulnerable pre-<code>RDCL_NO</code>{' '}
                  Intel CPUs, Linux maintains two page tables per process: a minimal user-mode table (leaving kernel{' '}
                  <code>physmap</code> completely unmapped!) and a full kernel table. Every syscall entry/exit writes
                  the hardware <code>CR3</code> page-table base register to swap tables — stopping Meltdown at a
                  cost of extra TLB/syscall latency (5%–30% on syscall-heavy I/O workloads).
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Retpoline: a software construct for preventing branch-target-injection',
              authors: 'Paul Turner',
              venue: 'Google Technical Note',
              year: 2018,
              note: 'Software mitigation replacing vulnerable indirect jumps with an RSB-trapped return trampoline.',
            },
          ],
        },
        {
          id: 'hardware-isolation-eibrs-ibpb-stibp',
          title: 'Hardware Predictor Isolation (eIBRS, IBPB, STIBP) & Cloud vs. HFT Trade-offs',
          subtitle:
            'Silicon defenses tag or flush branch predictors across privilege domains — forcing explicit security vs. tail-latency decisions in production fleets.',
          tag: 'Production Engineering',
          fragments: 2,
          takeaway:
            'Hardware eIBRS/AutoIBRS, IBPB, and STIBP isolate predictors across privilege rings, VMs, and SMT threads (~2%–30% overhead depending on fleet), auditable live via /sys/devices/system/cpu/vulnerabilities/*.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      eIBRS / AutoIBRS
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                      Enhanced / Automatic Indirect Branch Restricted Speculation
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Legacy IBRS required an expensive <strong>MSR</strong> (Model-Specific Register) write on every
                      syscall/<strong>VMExit</strong> (guest VM trap into host). <strong>eIBRS</strong> (Intel Cascade
                      Lake+) and <strong>AutoIBRS</strong> (AMD Zen 4+) tag BTB entries by privilege mode in silicon —
                      enabled once at boot for ~1–4% steady overhead!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      IBPB (Barrier MSR)
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                      Indirect Branch Prediction Barrier
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Written via an <strong>MSR</strong> on cross-tenant context switches or <strong>VMExits</strong>.
                      Completely flushes BTB &amp; indirect predictor history so Process A cannot steer Process B —
                      costing <strong>~500–2,000 cycles</strong> per switch plus cold-BTB warmup!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      STIBP (SMT Isolation)
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                      Single Thread Indirect Branch Predictors
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Prevents sibling <strong>SMT</strong> (Hyper-Thread) peers running concurrently on the same
                      physical core from cross-poisoning indirect predictors (~5–15% throughput cost on SMT workloads).
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', padding: '0.6rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>
                    Staff/Principal Production Audit — Inspect Live Kernel Mitigations on Any Linux Host
                  </div>
                  <pre
                    className="mono"
                    style={{
                      margin: 0,
                      padding: '0.45rem 0.65rem',
                      borderRadius: 'var(--radius-xs)',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border-strong)',
                      fontSize: '0.73rem',
                      lineHeight: 1.45,
                      overflowX: 'auto',
                    }}
                  >{`$ grep . /sys/devices/system/cpu/vulnerabilities/*
.../meltdown:    Not affected                                       # RDCL_NO silicon
.../spectre_v1:  Mitigation: usercopy/swapgs barriers and __user pointer sanitization
.../spectre_v2:  Mitigation: Enhanced / Automatic IBRS; IBPB: conditional; STIBP: always-on
.../retbleed:    Mitigation: Enhanced IBRS                          # BHB clear on syscall`}</pre>
                </div>
              </Fragment>
            </div>
          ),
          terms: [
            'eIBRS',
            'AutoIBRS',
            'IBPB',
            'STIBP',
            'MSR',
            'VMExit',
            'PR_SCHED_CORE',
            'Spectre-BHB',
            'SRSO',
            'Site Isolation',
            'mitigations=off',
          ],
          notes: (
            <>
              <Callout kind="production" title="Real-World Trade-Off: Public Cloud / Containers vs. Dedicated Bare-Metal HFT">
                <ul>
                  <li>
                    <strong>Multi-Tenant Public Cloud (AWS Nitro, GCP, Azure) &amp; Shared Kubernetes:</strong>{' '}
                    Untrusted tenants share physical CPUs and hypervisors. Operators MUST enable the full defense
                    stack: <code>eIBRS</code>/<code>AutoIBRS</code> + <code>IBPB</code> on cross-tenant VM/container
                    context switches + <code>STIBP</code> or <strong>Linux Core Scheduling</strong> (
                    <code>PR_SCHED_CORE</code> — kernel API forbidding untrusted processes from sharing sibling SMT
                    threads, or disabling SMT outright) + KPTI on pre-<code>RDCL_NO</code> silicon. On modern eIBRS
                    CPUs this costs <strong>~2–8%</strong> on compute workloads and up to <strong>15–30%+</strong> on
                    syscall-heavy I/O services (PostgreSQL, Redis, Envoy) on older Skylake / Zen 2 fleets.
                  </li>
                  <li>
                    <strong>Dedicated Bare-Metal HFT &amp; Single-Tenant Ultra-Low-Latency Trading:</strong> Runs
                    audited first-party binaries on physically isolated hosts with dedicated pinned cores (boot flags{' '}
                    <code>isolcpus</code> to keep the general OS scheduler off trading cores, and{' '}
                    <code>nohz_full</code> to suppress periodic scheduler timer ticks) with SMT disabled. Desks
                    routinely boot Linux with <code>mitigations=off</code> (or selective{' '}
                    <code>spectre_v2=off nopti</code>, where <code>nopti</code> disables KPTI) to eliminate
                    IBPB/eIBRS/KPTI overhead and reclaim <strong>5%–15% IPC &amp; tail-latency headroom</strong> —
                    enforcing isolation physically per server instead of inside the CPU frontend.
                  </li>
                </ul>
              </Callout>
              <Callout kind="research" title="2022–2023+ SOTA Reality: Spectre-BHB, AMD Inception/SRSO & Browser Site Isolation">
                Even hardware <code>eIBRS</code> is not a silver bullet: <strong>Spectre-BHB</strong> (Branch
                History Injection, Barberis et al., USENIX Security 2022) showed attackers can still influence Ring-0
                indirect branches via shared global branch history, and <strong>AMD Inception / SRSO</strong>{' '}
                (Speculative Return Stack Overflow, 2023) bypassed return predictors on Zen 3/4 — forcing Linux 6.x
                to run short software branch-history clearing sequences on syscall/VMExit entry. For untrusted
                JavaScript/WASM sandboxes where Spectre v1 cannot be eliminated in-process,{' '}
                <strong>Chrome’s Site Isolation</strong> (strict process-per-origin memory separation) remains the
                ultimate architectural defense.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Speculative Execution Side Channel Mitigations (Doc 336996)',
              authors: 'Intel Corporation',
              note: 'Hardware specification of IBRS, eIBRS, IBPB, STIBP, and IA32_ARCH_CAPABILITIES (RDCL_NO).',
            },
            {
              label: 'Branch History Injection: On the Effectiveness of Hardware Mitigations Against Cross-Privilege Spectre-v2 Attacks',
              authors: 'Enrico Barberis, Pietro Frigo, Marius Muench, Herbert Bos, Cristiano Giuffrida',
              venue: 'USENIX Security Symposium',
              year: 2022,
              note: 'Demonstrated Spectre-BHB bypassing hardware eIBRS via shared branch history, motivating Linux 6.x BHB-clearing loops.',
            },
          ],
        },
        {
          id: 'speculative-security-check',
          title: 'Retrieval Check: Choosing the Exact Speculative Defense Layer',
          subtitle: 'Verify that you can separate Meltdown, Spectre v2, and Spectre v1 threat models cleanly.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A kernel engineer deploys a modern x86-64 Linux server with both KPTI and hardware eIBRS enabled (and SMT disabled). During a security audit, a newly added syscall handler is found executing if (user_idx < ARRAY_LEN) val = probe[secret_table[user_idx] * 4096]; without array_index_nospec() or lfence."
              prompt="Why is this syscall STILL vulnerable, and which attack class exploits it?"
              options={[
                {
                  id: 'a',
                  label: 'Vulnerable to Meltdown — Ring 0 cannot read secret_table[] while KPTI is enabled',
                  detail: 'Misattributes Ring-0 bounds bypass to deferred Ring-3 #PF faults',
                },
                {
                  id: 'b',
                  label: 'Fully safe — eIBRS disables all conditional branch speculation inside kernel mode',
                  detail: 'Conflates indirect branch isolation with disabling all branch prediction',
                },
                {
                  id: 'c',
                  label: 'Fully safe — KPTI flushes the L1 Data Cache on every return from Ring 0 to Ring 3',
                  detail: 'KPTI switches the CR3 page-table base register; it does NOT flush L1D cache lines',
                },
                {
                  id: 'd',
                  label: 'Vulnerable to Spectre v1 — KPTI and eIBRS do not block Ring-0 conditional bounds speculation',
                  detail: 'KPTI isolates Ring 3 page tables; eIBRS isolates indirect branches (BTB), not Ring-0 conditional bounds checks',
                },
              ]}
              correctId="d"
              explanation="Once the CPU enters the syscall in Ring 0, the kernel’s full page tables are active (so KPTI does not stop Ring 0 from reading kernel secrets), and eIBRS only isolates indirect branch targets (Spectre v2) across privilege domains — it does NOT stop conditional branch speculation on if (user_idx < ARRAY_LEN)! Fixing this requires array_index_nospec(user_idx, ARRAY_LEN) (or an lfence) to clamp speculative out-of-bounds indices."
            />
          ),
          terms: ['Spectre v1', 'array_index_nospec', 'KPTI', 'eIBRS', 'defense in depth'],
          notes: (
            <p>
              This is a classic Staff/Principal systems security trap: <strong>no single mitigation covers all
              transient execution classes</strong>. KPTI/<code>RDCL_NO</code> addresses Meltdown;{' '}
              <code>eIBRS</code>/<code>IBPB</code>/<code>STIBP</code>/Retpoline address Spectre v2 &amp; Retbleed;
              and <code>array_index_nospec()</code> / <code>lfence</code> (plus browser/JIT bounds masking) address
              Spectre v1!
            </p>
          ),
        },
      ],
    },
  ],
};
