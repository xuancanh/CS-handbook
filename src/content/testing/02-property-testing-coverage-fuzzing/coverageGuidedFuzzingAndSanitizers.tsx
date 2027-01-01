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
import { FuzzerCoverageShrinkLab } from './labs/FuzzerCoverageShrinkLab';

function FuzzingLoopSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Evolutionary coverage-guided fuzzing loop showing Corpus Queue, Power Schedule and Mutator, Instrumented Target writing edge hits into Shared Memory bitmap, and Novelty Filter saving new seeds or crashes"
    >
      <defs>
        <marker id="fz-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fz-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fz-arr-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Evolutionary Greybox Fuzzing Loop (AFL++ / libFuzzer): Feedback-Driven Search Over Control-Flow Graph (CFG) Edges
      </text>

      {/* Box 1: Corpus Queue */}
      <rect x="26" y="48" width="154" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="103" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Corpus Queue
      </text>
      <text x="103" y="86" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Initial seeds + saved
      </text>
      <text x="103" y="100" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        interesting mutants
      </text>

      <line x1="180" y1="81" x2="214" y2="81" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fz-arr)" />

      {/* Box 2: Power Schedule + Mutator */}
      <rect x="220" y="48" width="170" height="66" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="305" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        2. Mutator Stage
      </text>
      <text x="305" y="86" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Bitflip, havoc, splice
      </text>
      <text x="305" y="100" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Power schedule budget
      </text>

      <line x1="390" y1="81" x2="424" y2="81" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fz-arr)" />

      {/* Box 3: Instrumented Binary */}
      <rect x="430" y="48" width="184" height="66" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="522" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        3. Target + SHM Map
      </text>
      <text x="522" y="86" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        idx = cur ^ (prev &gt;&gt; 1)
      </text>
      <text x="522" y="100" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        trace_bits[idx]++
      </text>

      <line x1="614" y1="81" x2="648" y2="81" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fz-arr)" />

      {/* Box 4: Novelty Check */}
      <rect x="654" y="48" width="140" height="66" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="724" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4. New Coverage?
      </text>
      <text x="724" y="86" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        New edge OR new
      </text>
      <text x="724" y="100" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        hit-count bucket?
      </text>

      {/* Feedback arrow back to Corpus Queue */}
      <path
        d="M 724 114 L 724 148 L 103 148 L 103 120"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2"
        markerEnd="url(#fz-arr-ok)"
      />
      <rect x="260" y="135" width="300" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="151" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        YES ⇒ Append mutant to Corpus Queue!
      </text>

      {/* Crash Path */}
      <line x1="522" y1="114" x2="522" y2="164" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#fz-arr-err)" />
      <rect x="380" y="168" width="284" height="24" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="522" y="184" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        SIGSEGV / Sanitizer Trap ⇒ Save Crash + Minimize
      </text>
    </svg>
  );
}

function StructureAwareCmpLogSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two complementary solutions to syntax and magic-byte walls: Comparison Logging (CmpLog) operand extraction on the left, and Structure-Aware AST mutators on the right"
    >
      {/* Left: CmpLog / LAF-Intel */}
      <rect x="14" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. CmpLog &amp; Comparison Splitting (Magic Bytes)
      </text>
      <text x="30" y="50" fontSize="9.8" fill="var(--text-muted)">
        Solves narrow multi-byte comparisons &amp; memcmp() without guessing 2^32
      </text>

      <rect x="30" y="64" width="354" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="207" y="82" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        if (hdr == 0x504E4721)  // "PNG!"
      </text>
      <text x="207" y="99" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        CmpLog hooks cmp: observes (lhs="AAAA", rhs="PNG!")
      </text>

      <rect x="30" y="120" width="170" height="62" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="115" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        REDQUEEN / CmpLog
      </text>
      <text x="115" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Finds input bytes matching
      </text>
      <text x="115" y="170" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        lhs, patches rhs directly!
      </text>

      <rect x="214" y="120" width="170" height="62" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="299" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">
        LAF-Intel Splitting
      </text>
      <text x="299" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Rewrites 32-bit cmp into
      </text>
      <text x="299" y="170" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        4 nested 1-byte checks
      </text>

      {/* Right: Structure-Aware Mutators */}
      <rect x="420" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Structure-Aware Fuzzing (Protobuf / Arbitrary)
      </text>
      <text x="436" y="50" fontSize="9.1" fill="var(--text-muted)">
        Mutates ASTs instead of breaking syntax with bitflips
      </text>

      <rect x="436" y="64" width="354" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="613" y="82" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Raw Bytes → Arbitrary / Protobuf AST → Valid SQL / IR
      </text>
      <text x="613" y="99" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        99% of raw bitflips die in lexer; typed mutators reach semantic optimizer!
      </text>

      <rect x="436" y="120" width="170" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="521" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        libprotobuf-mutator
      </text>
      <text x="521" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Mutates Protobuf fields,
      </text>
      <text x="521" y="170" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        serializes to SQL / JSON
      </text>

      <rect x="620" y="120" width="170" height="62" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="705" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Rust Arbitrary / FuzzTest
      </text>
      <text x="705" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Turns fuzzer bytes into
      </text>
      <text x="705" y="170" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        typed PBT domain values!
      </text>
    </svg>
  );
}

function AsanShadowMemorySvg() {
  const blocks = [
    { label: 'Left Redzone', bytes: '16 B', shadow: '0xfa', tone: 'danger' as const },
    { label: 'Valid Heap Obj', bytes: '16 B', shadow: '0x00 0x00', tone: 'ok' as const },
    { label: 'Right Redzone', bytes: '16 B', shadow: '0xfa', tone: 'danger' as const },
    { label: 'Quarantine (Freed)', bytes: '16 B', shadow: '0xfd', tone: 'warn' as const },
  ];

  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="AddressSanitizer 1-to-8 shadow memory layout mapping 8-byte aligned user heap regions and redzones to 1-byte shadow states, plus UndefinedBehaviorSanitizer inline arithmetic checks"
    >
      <rect x="14" y="10" width="792" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.8" fontWeight="700" fill="var(--text)">
        AddressSanitizer (ASan) 1:8 Shadow Memory Mapping: ShadowAddr = (Addr &gt;&gt; 3) + Offset
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        Every 8 bytes of application Random-Access Memory (RAM) map to 1 shadow byte checked before every load/store
      </text>

      {blocks.map((b, idx) => {
        const x = 28 + idx * 194;
        const fill =
          b.tone === 'ok'
            ? 'var(--ok-soft)'
            : b.tone === 'warn'
            ? 'var(--warn-soft)'
            : 'var(--danger-soft)';
        const stroke =
          b.tone === 'ok' ? 'var(--ok)' : b.tone === 'warn' ? 'var(--warn)' : 'var(--danger)';
        return (
          <g key={b.label} transform={`translate(${x}, 64)`}>
            <rect x="0" y="0" width="182" height="52" rx="7" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text x="91" y="21" textAnchor="middle" fontSize="10.4" fontWeight="700" fill={stroke}>
              {b.label}
            </text>
            <text x="91" y="39" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              App RAM: {b.bytes}
            </text>

            <line x1="91" y1="52" x2="91" y2="74" stroke={stroke} strokeWidth="1.6" strokeDasharray="3 2" />

            <rect x="16" y="76" width="150" height="44" rx="6" fill="var(--bg-subtle)" stroke={stroke} strokeWidth="1.4" />
            <text x="91" y="95" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              shadow = {b.shadow}
            </text>
            <text x="91" y="111" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
              {b.tone === 'ok' ? '0x00 => all 8B valid' : '!= 0 => TRAP!'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function SotaContinuousFuzzingSvg() {
  return (
    <svg
      viewBox="0 0 820 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Modern continuous fuzzing architecture combining Open Source Software Fuzzing (OSS-Fuzz) fleet orchestration, hybrid PBT plus fuzzing harnesses (FuzzTest and cargo-fuzz), and Large Language Model harness generation"
    >
      <rect x="14" y="8" width="792" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        State of the Art (SOTA): Continuous Fleet Fuzzing, Hybrid PBT+Fuzz Harnesses &amp; Automated Synthesis
      </text>

      <rect x="28" y="46" width="244" height="122" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="150" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. OSS-Fuzz + ClusterFuzz
      </text>
      <text x="150" y="88" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        24/7 distributed fuzzing across
      </text>
      <text x="150" y="103" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        1,000+ critical open-source repos;
      </text>
      <text x="150" y="118" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        auto-minimizes, bisects git commit
      </text>
      <text x="150" y="133" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        and files deduplicated bug reports.
      </text>
      <text x="150" y="154" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        10,000+ vulnerabilities / 30k+ bugs
      </text>

      <rect x="288" y="46" width="244" height="122" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Hybrid PBT + Coverage Fuzz
      </text>
      <text x="410" y="88" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Google FuzzTest (C++), Rust
      </text>
      <text x="410" y="103" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        cargo-fuzz + Arbitrary, Python
      </text>
      <text x="410" y="118" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Atheris + Hypothesis feed fuzzer
      </text>
      <text x="410" y="133" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        bytes into structured PBT domains!
      </text>
      <text x="410" y="154" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Coverage feedback + rich invariants
      </text>

      <rect x="548" y="46" width="244" height="122" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="670" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. OSS-Fuzz-Gen (LLM Harnesses)
      </text>
      <text x="670" y="88" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Large Language Models (LLMs)
      </text>
      <text x="670" y="103" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        synthesize LLVMFuzzerTestOneInput
      </text>
      <text x="670" y="118" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        harnesses, compile-check, and rank
      </text>
      <text x="670" y="133" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        by real edge-coverage expansion.
      </text>
      <text x="670" y="154" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Closes the manual harness gap
      </text>
    </svg>
  );
}

export const coverageGuidedFuzzingAndSanitizersTopic: Topic = {
  id: 'coverage-guided-fuzzing-sanitizers',
  number: '4.2',
  title: 'Coverage-Guided Fuzzing, Structure-Aware Mutations & Sanitizers',
  summary:
    'Instrument binaries with edge-hit bitmaps (__sanitizer_cov_trace_pc_guard) in AFL++ and libFuzzer, schedule energy toward rare paths, break magic-byte/syntax walls via CmpLog and structure-aware mutators, trap memory/UB bugs with ASan/UBSan, and explore FuzzerCoverageShrinkLab.',
  status: 'ready',
  sections: [
    {
      id: 'edge-bitmap-and-power-schedules',
      number: '4.2.1',
      title: 'Evolutionary Greybox Fuzzing: Edge-Hit Bitmaps & Power Schedules',
      depth: 'mechanism',
      summary:
        'Understand how AFL++ and libFuzzer turn control-flow edges and power-of-2 hit-count buckets into a fast evolutionary search signal.',
      prerequisites: ['Section 4.1.2 (Why Blind Random PBT Hits the Magic-Constant Wall)'],
      terms: [
        'Coverage-Guided Fuzzing',
        'Edge Coverage',
        'Hit-Count Bucketing',
        'Power Schedule (AFLFast)',
        'LLVM SanitizerCoverage',
      ],
      slides: [
        {
          id: 'fuzzing-loop-and-edge-bitmap',
          title: 'The Evolutionary Fuzzing Loop: AFL++ & libFuzzer Architecture',
          subtitle: 'Instrumenting Control-Flow Graph (CFG) edges into a Shared Memory (SHM) Exclusive-OR (XOR) bitmap',
          tag: 'Mechanism · Greybox Loop',
          fragments: 2,
          takeaway:
            'Coverage-guided fuzzers treat execution feedback as a fitness function: any mutant that hits a brand-new edge or a new power-of-2 hit-count bucket joins the corpus queue for further mutation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FuzzingLoopSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Edge Coverage Beats Basic Blocks</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose seed 1 runs <code>A → B → C → D</code> and mutant 2 runs <code>A → C → B → D</code>. Both
                      visit the exact same set of basic blocks <code>{'{A, B, C, D}'}</code>! Only tracking{' '}
                      <strong>directed edges</strong> <code>cur ^ (prev &gt;&gt; 1)</code> distinguishes{' '}
                      <code>A → C</code> from <code>B → C</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Eight Power-of-2 Hit-Count Buckets
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      American Fuzzy Lop Plus Plus (AFL++) compresses raw 8-bit loop counters into 8 logarithmic buckets:{' '}
                      <code>[1]</code>, <code>[2]</code>, <code>[3]</code>, <code>[4–7]</code>, <code>[8–15]</code>,{' '}
                      <code>[16–31]</code>, <code>[32–127]</code>, <code>[128+]</code>—distinguishing loop-count
                      regimes without saving 1,000 near-identical inputs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Zalewski’s <code>cur ^ (prev &gt;&gt; 1)</code> shift-XOR trick is so clever:
              </p>
              <ul>
                <li>
                  If you used plain symmetric XOR <code>cur ^ prev</code>, then <code>A → B</code> and <code>B → A</code>{' '}
                  would hash to the exact same slot! Shifting <code>prev</code> right by 1 bit breaks symmetry so{' '}
                  <code>A → B</code> and <code>B → A</code> map to distinct slots, and self-loops <code>A → A</code>{' '}
                  stay non-zero.
                </li>
                <li>
                  <strong>Forkserver &amp; Persistent Mode:</strong> Forking a fresh OS process per input caps throughput at
                  ~300 exec/s. AFL++’s <em>forkserver</em> pauses after dynamic linking, and{' '}
                  <code>__AFL_LOOP(10000)</code> / <code>libFuzzer</code>’s in-process{' '}
                  <code>LLVMFuzzerTestOneInput</code> resets state in-memory to reach 10,000–100,000+ exec/s!
                </li>
              </ul>
              <Callout kind="invariant" title="Stateless Target Requirement">
                In-process persistent fuzzing assumes the target function leaves zero dirty global state across calls;
                leaked globals make crashes non-reproducible when replayed on a single isolated input.
              </Callout>
            </>
          ),
          terms: ['Coverage-Guided Fuzzing', 'Edge Coverage', 'Hit-Count Bucketing'],
          references: [
            {
              label: 'American Fuzzy Lop (AFL) Technical "Whitepaper"',
              authors: 'Michał Zalewski',
              venue: 'lcamtuf.coredump.cx',
              year: 2014,
            },
            {
              label: 'AFL++: Combining Incremental Steps of Fuzzing Research',
              authors: 'Andrea Fioraldi, Dominik Maier, Heiko Eißfeldt & Marc Heuse',
              venue: 'USENIX WOOT',
              year: 2020,
            },
          ],
        },
        {
          id: 'fuzzing-trace-pc-guard-code',
          title: 'Inside Edge Instrumentation: __sanitizer_cov_trace_pc_guard & Virgin Bits',
          subtitle: 'How Low Level Virtual Machine (LLVM) SanitizerCoverage hooks Program Counter (PC) edges at compile time',
          tag: 'Mechanism · Instrumentation',
          fragments: 0,
          takeaway:
            'Compiling with -fsanitize-coverage=trace-pc-guard injects a tiny callback on every control-flow edge; the runtime updates trace_bits, buckets loop counts, and saves the input whenever ~virgin_bits reveals an unseen bit.',
          visual: (
            <CodeWalkthrough
              title="SanitizerCoverage Edge Callback + AFL++ Hit-Bucket Novelty Check"
              filename="sancov_edge_runtime.c"
              language="c"
              code={`static uint8_t trace_bits[65536];    // Per-run edge hit counters
static uint8_t virgin_bits[65536];   // 1 = unseen edge/bucket across corpus
static __thread uint32_t prev_loc = 0;

// Injected by clang -fsanitize-coverage=trace-pc-guard on every CFG edge
void __sanitizer_cov_trace_pc_guard(uint32_t *guard) {
    uint32_t cur_loc = *guard;
    uint32_t edge_idx = (cur_loc ^ (prev_loc >> 1)) & 0xFFFF;
    trace_bits[edge_idx]++;          // Wrap-safe or saturating 8-bit counter
    prev_loc = cur_loc;
}

static const uint8_t bucket_lut[256] = {
    [0]=0, [1]=1, [2]=2, [3]=4, [4 ... 7]=8, [8 ... 15]=16, /* ... */ [128 ... 255]=128
};

int has_new_bits(void) {
    int found = 0;
    for (int i = 0; i < 65536; i++) {
        uint8_t cls = bucket_lut[trace_bits[i]];
        if (cls & virgin_bits[i]) {  // Unseen edge OR unseen hit-count bucket!
            virgin_bits[i] &= ~cls;  // Mark bucket seen globally
            found = 1;
        }
    }
    return found;
}`}
              steps={[
                {
                  title: '1. Thread-Local Previous Block State',
                  lines: [1, 2, 3],
                  tag: 'Bitmap State',
                  explanation:
                    'trace_bits is cleared to zero before each test input; virgin_bits starts as all 0xFF and only clears bits permanently when a corpus input reaches a new edge or bucket.',
                },
                {
                  title: '2. Directional Edge Hash Callback',
                  lines: [6, 7, 8, 9, 10],
                  tag: 'LLVM SanitizerCoverage',
                  explanation:
                    'Every compiled basic-block edge calls __sanitizer_cov_trace_pc_guard(guard). Using (cur_loc ^ (prev_loc >> 1)) distinguishes A->B from B->A in a single shift-XOR.',
                },
                {
                  title: '3. Bucketed Novelty Check (O(64 KB) Scan)',
                  lines: [13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 25],
                  tag: 'Corpus Filter',
                  explanation:
                    'After the target returns, bucket_lut maps raw counts into 8 power-of-2 bitflags. One bitwise AND (cls & virgin_bits[i]) detects both brand-new edges and new loop-iteration regimes!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 3 steps in <code>sancov_edge_runtime.c</code>: first, <code>trace_bits</code> is
                zeroed before every input while <code>virgin_bits</code> starts at all <code>0xFF</code> (meaning every
                edge and hit-count bucket is unseen). Second, on every compiled branch edge,{' '}
                <code>__sanitizer_cov_trace_pc_guard</code> computes <code>(cur_loc ^ (prev_loc &gt;&gt; 1))</code> and
                increments that slot. Third, after the input finishes, <code>has_new_bits()</code> scans{' '}
                <code>65,536</code> bytes using 64-bit word loads (skipping zeroed words in one CPU cycle) and checks{' '}
                <code>bucket_lut[trace_bits[i]] &amp; virgin_bits[i]</code> to decide whether to save the mutant.
              </p>
              <Callout kind="production" title="Counter Overflow Subtlety">
                In classic AFL, <code>trace_bits[i]++</code> wraps around modulo 256: if an inner loop executes exactly 256
                times, <code>trace_bits[i]</code> wraps back to <code>0</code> and vanishes! Modern <code>AFL++</code>{' '}
                and <code>libFuzzer</code> (inline 8-bit counters) avoid wrapping to zero via saturating or non-zero
                clamp arithmetic.
              </Callout>
            </>
          ),
          terms: ['LLVM SanitizerCoverage'],
          references: [
            {
              label: 'Continuous Fuzzing with libFuzzer and AddressSanitizer',
              authors: 'Kostya Serebryany',
              venue: 'IEEE Cybersecurity Development (SecDev)',
              year: 2016,
            },
          ],
        },
        {
          id: 'fuzzing-collision-and-power-derivation',
          title: 'Bitmap Hash Collisions vs. PCGUARD & AFLFast Power Schedules',
          subtitle: 'Why 64 KB Link-Time Optimization (LTO) / Program Counter Guard (PCGUARD) fixes collisions, and why rare paths get more energy',
          tag: 'Mechanism · Math & Scheduling',
          fragments: 0,
          takeaway:
            'A 64 KB XOR bitmap suffers heavy Birthday-Paradox collisions on binaries above ~40k edges (fixed by dense LTO/PCGUARD guard IDs), while AFLFast power schedules allocate exponentially more mutations to rare low-frequency paths.',
          visual: (
            <Derivation
              title="64 KB Bitmap Collision Bound & AFLFast Exponential Power Schedule"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Expected Colliding Edges in a 64 KB Map (M = 65,536)',
                  tex: 'E[\\text{collisions}] \\approx E - M\\left(1 - e^{-E/M}\\right),\\quad M = 2^{16} = 65{,}536',
                  note: 'For a parser with E = 50,000 reachable edges, ~14,900 edges collide on hash slots—causing silent false-negatives when dropping "uninteresting" mutants!',
                },
                {
                  label: 'Eliminating Collisions via Dense LTO / PCGUARD IDs',
                  tex: '\\text{edge\\_id} \\in \\{0, 1, \\dots, |E|-1\\} \\implies P(\\text{collision}) = 0',
                  note: 'LLVM SanitizerCoverage trace-pc-guard and AFL++ Link-Time Optimization (afl-clang-lto) assign unique sequential IDs to every CFG edge, resizing the bitmap to |E| bytes.',
                },
                {
                  label: 'Markov Chain Bottleneck in Uniform Corpus Selection',
                  tex: '\\pi(\\text{hot path}) \\gg \\pi(\\text{cold path}) \\implies \\text{uniform scheduling wastes 99\\% energy on shallow paths}',
                  note: 'Most mutations from any seed fall right back onto high-probability error-handling paths.',
                },
                {
                  label: 'AFLFast Exponential Power Schedule',
                  tex: 'E(s) = \\min\\!\\left(M_{\\max},\\; \\frac{\\alpha(s)}{f(p(s))^{a}}\\right)',
                  note: 'Seeds exercising low-frequency paths f(p(s)) receive exponentially higher mutation budgets (capped at M_max) until they unlock downstream branches.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step Derivation above: Step 1 uses the Birthday Paradox formula to show why a fixed
                64 KB (<code>65,536</code>-slot) hash bitmap breaks down on medium-sized binaries—with 50,000 edges,
                roughly 14,900 edges collide onto the same slots and hide novel coverage! Step 2 shows how{' '}
                <code>PCGUARD</code> and Link-Time Optimization (<code>afl-clang-lto</code>) assign unique sequential
                IDs to eliminate collisions completely. Steps 3–4 model fuzzing as a Markov chain (Böhme et al., CCS 2016)
                showing why <strong>AFLFast</strong> allocates exponentially more mutation energy to seeds hitting rare
                low-frequency paths.
              </p>
            </>
          ),
          terms: ['Power Schedule (AFLFast)'],
          references: [
            {
              label: 'Coverage-based Greybox Fuzzing as Markov Chain',
              authors: 'Marcel Böhme, Van-Thuan Pham & Abhik Roychoudhury',
              venue: 'ACM CCS',
              year: 2016,
            },
          ],
        },
        {
          id: 'check-fuzzing-edge-bitmap',
          title: 'Diagnostic Check: Edge Bitmaps & Hit-Count Buckets',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'Directional edge hashing cur ^ (prev >> 1) distinguishes A->C from B->C even when all basic blocks are already covered, and hit-count bucketing saves inputs only when crossing a power-of-2 boundary.',
          visual: (
            <CheckQuestion
              scenario="Earlier corpus seeds have already executed two paths: `A -> B -> D -> E` (where loop `D -> D` ran 4 times) and `A -> C -> E`. Every basic block `{A, B, C, D, E}` is 100% covered. Now a mutant executes `A -> B -> C -> D -> E` with loop `D -> D` running 5 times."
              prompt="Does AFL++'s edge-hit bitmap save this mutant to the queue, and which exact signal triggers (or fails to trigger) the save?"
              options={[
                {
                  id: 'a',
                  label: 'YES — saved because directed edge `B -> C` (and `C -> D`) flips a brand-new unseen edge bit in `virgin_bits`, even though 5 loop hits stays in the same `[4..7]` bucket as 4',
                  detail: 'Block coverage stayed at 100%, and loop count 5 shares bucket 0x08 with 4, but directed edges `B->C` and `C->D` are novel.',
                },
                {
                  id: 'b',
                  label: 'NO — discarded because basic blocks `{A, B, C, D, E}` were already 100% visited by prior seeds',
                  detail: 'AFL++ only tracks basic-block entry flags, ignoring transition pairs.',
                },
                {
                  id: 'c',
                  label: 'YES — saved solely because loop `D -> D` increased from 4 to 5 hits, crossing a bucket boundary',
                  detail: 'Every increment by 1 hit allocates a dedicated bit in `virgin_bits`.',
                },
                {
                  id: 'd',
                  label: 'NO — discarded because `cur ^ (prev >> 1)` hashes `B -> C` identically to `C -> B`',
                  detail: 'Right-shifting `prev` makes the XOR operator commutative.',
                },
              ]}
              correctId="a"
              explanation="Look closely at both signals: (1) Hit-count bucketing groups counts 4, 5, 6, and 7 into the exact same bucket (`0x08`), so 4 → 5 hits does NOT flip a new bit. (2) However, directed edge coverage tracks transitions `(prev, cur)` via `cur ^ (prev >> 1)`! Even though every basic block `{A, B, C, D, E}` was visited earlier, the transitions `B -> C` and `C -> D` were never taken before—so `virgin_bits` marks new bits and saves the mutant!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this question tests both halves of AFL++’s bitmap design: directional transitions vs.
                basic-block sets, AND power-of-2 bucket boundaries (<code>4..7</code> vs. <code>8..15</code>).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'structure-aware-sanitizers-triage',
      number: '4.2.2',
      title: 'Structure-Aware Fuzzing, Sanitizers (ASan/UBSan) & Crash Triage',
      depth: 'internals',
      summary:
        'Bypass syntax and checksum bottlenecks with Comparison Logging (CmpLog) and typed mutators, detect silent memory and arithmetic bugs using AddressSanitizer (ASan) and UndefinedBehaviorSanitizer (UBSan), and minimize corpora/crashes.',
      prerequisites: ['Section 4.2.1 (Edge-Hit Bitmaps & Power Schedules)'],
      terms: [
        'Comparison Logging (CmpLog)',
        'Structure-Aware Fuzzing',
        'AddressSanitizer (ASan)',
        'UndefinedBehaviorSanitizer (UBSan)',
        'Corpus Minimization (afl-cmin)',
      ],
      slides: [
        {
          id: 'structure-aware-and-cmplog',
          title: 'Breaking Syntax & Magic-Byte Walls: CmpLog & Structure-Aware Mutators',
          subtitle: 'Handling Comparison Logging (CmpLog) on binary headers and Abstract Syntax Tree (AST) mutations for Structured Query Language (SQL) / Protocol Buffers (Protobuf)',
          tag: 'Internals · Smart Mutation',
          fragments: 2,
          takeaway:
            'Use CmpLog/LAF-Intel when magic constants or checksums block byte fuzzers, and use structure-aware mutators (libprotobuf-mutator, Rust Arbitrary) when grammar parsers reject 99% of raw bitflips.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StructureAwareCmpLogSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Input-to-State via CmpLog (REDQUEEN)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of guessing <code>0x504E4721</code> across <MathFormula tex="2^{32}" /> runs,{' '}
                      <code>CmpLog</code> instruments comparison/<code>memcmp</code> operands at runtime, identifies
                      which input offset holds the observed left-hand side, and patches the target constant directly!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Typed AST Mutations &amp; Checksum Bypass
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For compilers or SQL engines, mutating a Protobuf/AST representation and rendering valid syntax
                      skips lexer rejection entirely. For compressed formats (ZIP/PNG), custom mutators repair{' '}
                      <code>CRC32</code> trailers after mutating payloads.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panel A and Panel B in <code>StructureAwareCmpLogSvg</code>:
              </p>
              <ul>
                <li>
                  <strong>Panel A (<code>CmpLog</code> / <code>LAF-Intel</code>):</strong> Handles binary magic bytes and
                  multi-byte integer checks like <code>if (hdr == 0x504E4721)</code>. <code>CmpLog</code> logs the
                  actual compared operands at runtime and patches matching bytes directly, while <code>LAF-Intel</code>{' '}
                  splits one 32-bit check into four nested 1-byte checks so byte-by-byte progress yields new coverage.
                </li>
                <li>
                  <strong>Panel B (Structure-Aware Mutators):</strong> For text/grammar parsers (SQL, JSON, WebAssembly),{' '}
                  <code>libprotobuf-mutator</code> and Rust <code>arbitrary</code> decode fuzzer bytes into valid syntax
                  trees so mutations test the semantic optimizer instead of dying in the lexer!
                </li>
              </ul>
            </>
          ),
          terms: ['Comparison Logging (CmpLog)', 'Structure-Aware Fuzzing'],
          references: [
            {
              label: 'REDQUEEN: Fuzzing with Input-to-State Correspondence',
              authors: 'Cornelius Aschermann, Sergej Schumilo, Tim Blazytko, Robert Gawlik & Thorsten Holz',
              venue: 'NDSS',
              year: 2019,
            },
          ],
        },
        {
          id: 'sanitizers-asan-ubsan-internals',
          title: 'Sanitizer Oracles: AddressSanitizer (ASan) & UndefinedBehaviorSanitizer (UBSan)',
          subtitle: 'Turning silent Out-of-Bounds (OOB), Use-After-Free (UAF), and Undefined Behavior (UB) into instant crashes',
          tag: 'Internals · Shadow Memory',
          fragments: 2,
          takeaway:
            'Without sanitizers, a 1-byte heap Out-of-Bounds write or Use-After-Free often corrupts unrelated memory silently; ASan’s 1:8 shadow memory and UBSan’s inline traps convert silent corruption into deterministic crash signals.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AsanShadowMemorySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. ASan Redzones &amp; Quarantine</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Before every memory access, compiler instrumentation checks{' '}
                      <code>*(uint8_t*)((addr &gt;&gt; 3) + Offset)</code>. Poisoned redzones (<code>0xfa</code>) catch
                      1-byte heap/stack overflows immediately, while a delayed-reuse quarantine (<code>0xfd</code>) traps
                      dangling Use-After-Free accesses.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. UBSan Catches Logic &amp; Arithmetic UB
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <code>-fsanitize=undefined -fno-sanitize-recover=all</code> inserts inline checks for signed
                      integer overflow (e.g., <code>n * 4 + 16</code> wrapping negative before <code>malloc</code>),
                      shift out-of-bounds, and misaligned/null dereferences—aborting cleanly so the fuzzer logs them!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace <code>AsanShadowMemorySvg</code> from left to right: <strong>AddressSanitizer (ASan)</strong>{' '}
                divides every 8-byte aligned heap/stack slot by 8 (<code>Addr &gt;&gt; 3</code>) to map it to a single
                shadow byte. Valid heap bytes carry shadow <code>0x00</code> (all 8 bytes accessible), whereas poisoned
                left/right redzones carry <code>0xfa</code> and recently freed quarantine memory carries{' '}
                <code>0xfd</code>. Every load/store checks that shadow byte first and traps immediately on Out-of-Bounds
                or Use-After-Free accesses. Pair ASan with <strong>UBSan</strong> to trap signed overflows too!
              </p>
              <Callout kind="pitfall" title="Critical Flag: -fno-sanitize-recover=all">
                By default, <code>UBSan</code> prints a warning to <code>stderr</code> and <em>keeps executing</em>—so
                <code>AFL++</code> and <code>libFuzzer</code> do NOT register a crash! Always pass{' '}
                <code>-fno-sanitize-recover=all</code> (or <code>UBSAN_OPTIONS=halt_on_error=1:abort_on_error=1</code>)
                during fuzzing builds.
              </Callout>
            </>
          ),
          terms: ['AddressSanitizer (ASan)', 'UndefinedBehaviorSanitizer (UBSan)'],
          references: [
            {
              label: 'AddressSanitizer: A Fast Address Sanity Checker',
              authors: 'Konstantin Serebryany, Derek Bruening, Alexander Potapenko & Dmitry Vyukov',
              venue: 'USENIX ATC',
              year: 2012,
            },
          ],
        },
        {
          id: 'sanitizer-overhead-and-triage',
          title: 'Sanitizer Throughput Tradeoffs, Corpus Minimization & Crash Triage',
          subtitle: 'Balancing Central Processing Unit (CPU) slowdown across UBSan, ASan, and MemorySanitizer (MSan), plus afl-cmin / afl-tmin',
          tag: 'Internals · Fleet Economics',
          fragments: 0,
          takeaway:
            'Run fast ASan+UBSan builds for most fuzzing cores (accepting ~2x CPU overhead for huge bug yield), run MSan separately for uninitialized reads, and minimize both corpora (afl-cmin) and crash reproducers (afl-tmin) before Continuous Integration (CI).',
          visual: (
            <MetricChart
              title="Typical Fuzzing Build Throughput & Sanitizer Cost (Higher exec/s = Faster Exploration)"
              defaultScale="linear"
              items={[
                {
                  label: 'Native (-O2 + PCGUARD only)',
                  sublabel: 'Catches only SIGSEGV / assert(); misses silent OOB & UB',
                  value: 100,
                  displayValue: '1.0x cost (~15k exec/s)',
                  tone: 'accent',
                },
                {
                  label: 'UBSan (-fsanitize=undefined)',
                  sublabel: 'Inline overflow, shift, null-deref traps (~1.2x overhead)',
                  value: 82,
                  displayValue: '~1.2x cost (~12k exec/s)',
                  tone: 'teal',
                },
                {
                  label: 'ASan + UBSan (Default Fuzz Build)',
                  sublabel: 'Catches heap/stack OOB, UAF, double-free & integer UB (~2x CPU, ~2.5x RAM)',
                  value: 48,
                  displayValue: '~2.1x cost (~7k exec/s)',
                  tone: 'ok',
                },
                {
                  label: 'MSan (-fsanitize=memory)',
                  sublabel: 'Tracks bit-level uninitialized RAM reads (requires instrumented libc++)',
                  value: 32,
                  displayValue: '~3.1x cost (~4.8k exec/s)',
                  tone: 'warn',
                },
              ]}
              footnote="Representative C/C++ parser harness ratios (Serebryany et al. 2012; OSS-Fuzz docs). Note: ASan and MSan cannot be combined in a single binary; OSS-Fuzz runs them as separate builds sharing one minimized corpus."
            />
          ),
          notes: (
            <>
              <p>
                Once a fuzzing campaign runs overnight and produces 12,000 corpus files and 400 crash files, raw triage
                would overwhelm any engineer. Three automated cleanup steps turn noise into signal:
              </p>
              <ul>
                <li>
                  <strong>Corpus Minimization (<code>afl-cmin</code> / <code>libFuzzer -merge=1</code>):</strong> Uses a
                  greedy set-cover algorithm to keep the smallest, fastest subset of corpus inputs that achieves the exact
                  same edge-bucket coverage—shrinking 12,000 files down to ~300 fast regression seeds for CI.
                </li>
                <li>
                  <strong>Crash Minimization (<code>afl-tmin</code> / <code>-minimize_crash=1</code>):</strong> Applies
                  Delta Debugging Minimization (DDMin) to strip unused bytes from a crashing input while verifying the
                  sanitizer still traps on the exact same failure.
                </li>
                <li>
                  <strong>Stack-Hash Deduplication:</strong> Clusters 400 crash files by top-3–5 symbolized stack frames
                  plus sanitizer bug type (e.g., <code>heap-use-after-free @ parse_chunk+0x42</code>) so engineers triage
                  4 distinct root causes instead of 400 duplicate variants.
                </li>
              </ul>
              <Callout kind="production" title="Dual-Mode Multi-Core Fuzzing">
                In multi-core <code>AFL++</code> setups (<code>-M main</code> + <code>-S worker</code>), run one fast
                non-ASan main instance with <code>CmpLog</code> to discover deep edges at maximum speed, and pair it with
                ASan + UBSan secondary workers syncing from the same corpus queue!
              </Callout>
            </>
          ),
          terms: ['Corpus Minimization (afl-cmin)'],
          references: [
            {
              label: 'Simplifying and Isolating Failure-Inducing Input',
              authors: 'Andreas Zeller & Ralf Hildebrandt',
              venue: 'IEEE Transactions on Software Engineering',
              year: 2002,
            },
          ],
        },
      ],
    },
    {
      id: 'sota-oss-fuzz-and-lab',
      number: '4.2.3',
      title: 'Continuous Fuzzing (OSS-Fuzz), Hybrid PBT+Fuzzing & Interactive Lab',
      depth: 'sota',
      summary:
        'Connect Property-Based Testing and coverage-guided fuzzing into unified harnesses (FuzzTest, cargo-fuzz + Arbitrary, OSS-Fuzz), then test your intuition in the interactive POE FuzzerCoverageShrinkLab.',
      prerequisites: [
        'Topic 4.1 (Property-Based Testing & Shrinking)',
        'Section 4.2.1–4.2.2 (Edge Bitmaps, CmpLog & Sanitizers)',
      ],
      terms: [
        'Open Source Software Fuzzing (OSS-Fuzz)',
        'Hybrid PBT + Fuzzing',
        'FuzzTest',
        'OSS-Fuzz-Gen',
      ],
      slides: [
        {
          id: 'sota-oss-fuzz-hybrid-harness',
          title: 'State of the Art (SOTA): OSS-Fuzz, Unified FuzzTest & cargo-fuzz + Arbitrary',
          subtitle: 'Bridging Open Source Software Fuzzing (OSS-Fuzz) fleets, Common Vulnerabilities and Exposures (CVEs), and Large Language Model (LLM) harnesses',
          tag: 'SOTA · Unified Verification',
          fragments: 3,
          takeaway:
            'Modern testing unifies Property-Based Testing and coverage-guided fuzzing: fuzzer-evolved byte streams drive typed PBT strategies (FuzzTest, cargo-fuzz + Arbitrary), run 24/7 on OSS-Fuzz, and bootstrap coverage via OSS-Fuzz-Gen.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SotaContinuousFuzzingSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Continuous Regression Bisection</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Running fuzzers only once misses bugs introduced later. <code>OSS-Fuzz</code> /{' '}
                      <code>ClusterFuzz</code> runs harnesses continuously on every commit, auto-bisects the exact
                      introducing commit, and verifies fixes before closing issues.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Unifying PBT + Coverage Feedback
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In <code>Zest</code>, Google <code>FuzzTest</code> (C++), and Rust <code>cargo-fuzz</code> +{' '}
                      <code>Arbitrary</code>, the fuzzer mutates a choice byte stream that constructs typed objects—giving
                      PBT properties full edge-bitmap &amp; <code>CmpLog</code> guidance!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Automated Harness Synthesis &amp; Ch 5–6
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>OSS-Fuzz-Gen</code> uses LLMs to write initial harnesses vetted by real branch coverage.
                      Next in <strong>Chapter 5</strong>, we unblock magic-constant walls via{' '}
                      <em>Symbolic &amp; Concolic Execution</em>, and in <strong>Chapter 6</strong> we tackle
                      distributed non-determinism with <em>Deterministic Simulation Testing</em>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Chapters 2, 4, 5, and 6 form a cohesive verification ladder:
              </p>
              <ul>
                <li>
                  <strong>Chapter 2 (Hermetic Tests &amp; Mutation Testing):</strong> Verify deterministic logic on known
                  scenarios and ensure assertions are strong enough to kill mutants.
                </li>
                <li>
                  <strong>Chapter 4 (PBT &amp; Coverage-Guided Fuzzing):</strong> Explore huge unexpected input spaces
                  and state-machine sequences using algebraic invariants, edge-hit bitmaps, and sanitizer traps.
                </li>
                <li>
                  <strong>Chapter 5 (Symbolic/Concolic, MBT &amp; LLM Eval):</strong> Solve tight algebraic path
                  constraints with SMT (<code>KLEE</code>/<code>SymCC</code>) and evaluate stateful &amp; stochastic
                  pipelines.
                </li>
                <li>
                  <strong>Chapter 6 (Deterministic Simulation Testing &amp; Chaos):</strong> Virtualize time, network
                  faults, and task scheduling so distributed systems become 100% seed-replayable under fuzzing!
                </li>
              </ul>
              <Callout kind="research" title="Zest: Structure-Aware Coverage-Guided PBT (ISSTA 2019)">
                Padhye et al. showed that interpreting the coverage-guided fuzzer’s byte buffer as the PRNG choice
                sequence of a QuickCheck-style generator combines semantic validity (passing parser preconditions) with
                coverage guidance—discovering deep semantic bugs far faster than either blind PBT or raw byte fuzzing.
              </Callout>
            </>
          ),
          terms: ['Open Source Software Fuzzing (OSS-Fuzz)', 'Hybrid PBT + Fuzzing', 'FuzzTest', 'OSS-Fuzz-Gen'],
          references: [
            {
              label: 'Semantic Fuzzing with Zest',
              authors: 'Rohan Padhye, Caroline Lemieux, Koushik Sen, Mike Papadakis & Yves Le Traon',
              venue: 'ACM SIGSOFT ISSTA',
              year: 2019,
            },
            {
              label: 'OSS-Fuzz: Google’s Continuous Fuzzing Service for Open Source Software',
              authors: 'Konstantin Serebryany',
              venue: 'USENIX Security (Invited Talk) / IEEE SecDev',
              year: 2017,
            },
          ],
        },
        {
          id: 'lab-fuzzer-coverage-shrink',
          title: 'Interactive Lab: Edge Bitmaps, Collisions & Counterexample Shrinking',
          subtitle: 'Predict–Observe–Explain (POE) trace explorer across CmpLog, Hit-Count Buckets, Hypothesis Conjecture, and PCGUARD',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Predict each scenario at Step 0 before stepping through trace_bits, virgin_bits, sanitizer traps, and minimal witness shrinking.',
          visual: <FuzzerCoverageShrinkLab />,
          notes: (
            <>
              <p>
                Walk through all four presets in <code>FuzzerCoverageShrinkLab</code> using the{' '}
                <strong>Predict → Observe → Explain</strong> cycle:
              </p>
              <ol>
                <li>
                  <strong>Magic Header Wall:</strong> Observe why a 32-bit <code>cmp</code> gives zero gradient to naive
                  byte-flips until <code>CmpLog</code> / dictionary tokens unlock the edge and <code>afl-tmin</code>{' '}
                  shrinks the <code>UBSan</code> reproducer from 24 B down to 8 B.
                </li>
                <li>
                  <strong>Hit-Count Buckets &amp; UAF:</strong> Verify why 4 vs. 5 loop iterations collide in bucket{' '}
                  <code>0x08 [4..7]</code>, why 8 hits crosses into <code>0x10 [8..15]</code>, and how <code>ASan</code>{' '}
                  <code>0xfd</code> shadow memory traps on the freed object.
                </li>
                <li>
                  <strong>Hypothesis Choice Shrink:</strong> Watch Conjecture delete intervals and binary-search values
                  toward 0 on the choice stream so <code>.filter(len &gt;= 2)</code> stays satisfied by construction.
                </li>
                <li>
                  <strong>Bitmap Collision Hazard:</strong> Contrast classic 64 KB XOR hash shadowing against collision-free{' '}
                  <code>LLVM PCGUARD</code> edge IDs.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-fuzzing-sanitizers-sota',
          title: 'Diagnostic Check: Structure-Aware Fuzzing, Sanitizers & Triage',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.3',
          fragments: 0,
          takeaway:
            'Combine coverage-guided structure-aware generation (Arbitrary / libprotobuf-mutator) with ASan + UBSan (-fno-sanitize-recover=all) and DDMin minimization to catch silent memory/UB bugs in deep semantic paths.',
          visual: (
            <CheckQuestion
              scenario="Your team fuzzes a C++ SQL query planner using raw byte-flips on a native `-O2` binary (no sanitizers). After 24 hours, 99.4% of inputs abort in the lexer with syntax errors, and one input silently overflows a signed 32-bit row estimate (`int32_t`) and reads 4 bytes past a heap buffer without crashing."
              prompt="Which combination of fixes directly resolves BOTH the shallow syntax bottleneck AND the silent overflow/out-of-bounds miss?"
              options={[
                {
                  id: 'a',
                  label: 'Switch from edge coverage to basic-block coverage and run `afl-cmin` before fuzzing starts',
                  detail: 'Reducing coverage granularity forces the lexer to accept random bytes.',
                },
                {
                  id: 'b',
                  label: 'Compile with `-fsanitize=undefined` (default recovery mode) and disable `CmpLog` so bitflips stay uniform',
                  detail: 'Default UBSan prints to stderr and exits 0, letting the fuzzer continue.',
                },
                {
                  id: 'c',
                  label: 'Drive a structure-aware mutator (`libprotobuf-mutator` / `FuzzTest` AST) and compile with `ASan + UBSan (-fno-sanitize-recover=all)`, then minimize findings with `DDMin` (`afl-tmin`)',
                  detail: 'Typed AST mutations bypass lexer rejection to reach the planner, while ASan traps the 4-byte heap OOB read and non-recoverable UBSan aborts on signed overflow.',
                },
                {
                  id: 'd',
                  label: 'Replace the fuzzer with 20 hand-written example unit tests and run `MSan` without an instrumented standard library',
                  detail: 'Hand-picked examples explore all AST depths faster than coverage-guided fuzzers.',
                },
              ]}
              correctId="c"
              explanation="Two orthogonal gaps caused the failure: (1) Raw byte-flips starve deep semantic planner code because the lexer rejects almost every mutated byte stream—solved by structure-aware AST mutation (`libprotobuf-mutator` / `FuzzTest` / `Arbitrary`). (2) Native `-O2` misses both signed `int32_t` overflow and small heap OOB reads—solved by `ASan` (1:8 shadow redzones trap the 4-byte OOB) paired with `UBSan` + `-fno-sanitize-recover=all` (turning signed overflow into an aborting trap). Finally, `DDMin` (`afl-tmin` / `-minimize_crash=1`) shrinks any discovered crash into a minimal regression test."
            />
          ),
          notes: (
            <>
              <p>
                Notice the subtle trap in Option B: compiling with <code>-fsanitize=undefined</code> <em>without</em>{' '}
                <code>-fno-sanitize-recover=all</code> prints a log line to <code>stderr</code> and keeps running, so
                fuzzers never flag the input as a crash!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
