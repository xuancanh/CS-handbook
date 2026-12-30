import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
} from '@/primitives';
import { IpaPointsToLab } from './labs/IpaPointsToLab';

export function ThinLtoSummaryLimitsSvg() {
  return (
    <svg
      viewBox="0 0 840 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Full LTO merging complete bitcode modules for global alias analysis versus ThinLTO merging lightweight FunctionSummary and TypeIdSummary indexes for parallel per-module codegen"
    >
      <defs>
        <marker id="comp09-lto-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="230"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        Full LTO vs. ThinLTO: Summary Precision Limits vs. Link Scalability
      </text>

      {/* Top row: Full LTO */}
      <rect x="24" y="44" width="792" height="82" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="40" y="64" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        Full LTO (Single Monolithic Bitcode Merge)
      </text>
      <rect x="40" y="76" width="144" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="112" y="98" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">a.bc + b.bc + c.bc</text>

      <rect x="228" y="76" width="236" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="346" y="98" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">1-Thread Global IR + Full Alias</text>

      <rect x="508" y="76" width="290" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="653" y="98" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">Max Precision, O(RAM) &amp; Slow Link!</text>

      <line x1="184" y1="94" x2="224" y2="94" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp09-lto-arr)" />
      <line x1="464" y1="94" x2="504" y2="94" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp09-lto-arr)" />

      {/* Bottom row: ThinLTO */}
      <rect x="24" y="138" width="792" height="86" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="40" y="158" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        ThinLTO (Summary Index ThinLink + Parallel Cross-TU Imports)
      </text>
      <rect x="40" y="170" width="144" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="112" y="193" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">Summary Indexes Only</text>

      <rect x="228" y="170" width="236" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="346" y="193" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">ThinLink: Import + TypeId WPD</text>

      <rect x="508" y="170" width="290" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="653" y="187" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">Parallel Backends (Fast Link)</text>
      <text x="653" y="201" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">No global Andersen heap graph!</text>

      <line x1="184" y1="189" x2="224" y2="189" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp09-lto-arr)" />
      <line x1="464" y1="189" x2="504" y2="189" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp09-lto-arr)" />
    </svg>
  );
}

export function MlgoFatLtoPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="FatLTO dual-section object file embedding both native ELF machine code and LLVM bitcode alongside MLGO reinforcement-learning guided inlining policy"
    >
      <defs>
        <marker id="comp09-mlgo-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="216"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        2024–2026 SOTA: FatLTO Dual-Payload Objects &amp; MLGO Learned Inlining
      </text>

      {/* Left: FatLTO Object */}
      <rect x="24" y="48" width="276" height="158" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="162" y="70" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        FatLTO Object (`foo.o`)
      </text>
      <rect x="40" y="84" width="244" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="162" y="104" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        .text + .data (Native ELF)
      </text>
      <text x="162" y="120" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fast non-LTO dev link path
      </text>

      <rect x="40" y="142" width="244" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="162" y="162" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        .llvm.lto (Embedded Bitcode)
      </text>
      <text x="162" y="178" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Release ThinLTO link path (`--fat-lto-objects`)
      </text>

      {/* Middle: MLGO */}
      <rect x="342" y="48" width="244" height="158" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="464" y="70" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        MLGO Inliner Policy (TFLite)
      </text>
      <text x="464" y="96" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Features: caller/callee size,
      </text>
      <text x="464" y="114" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        loop depth, block freq, call count
      </text>
      <rect x="360" y="132" width="208" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="464" y="154" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        RL / BC Neural Policy
      </text>
      <text x="464" y="172" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Replaces fixed magic `225` threshold
      </text>

      {/* Right: Joint Reward */}
      <rect x="628" y="48" width="188" height="158" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="722" y="70" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Production Outcome
      </text>
      <text x="722" y="102" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        -5% to -10% .text size
      </text>
      <text x="722" y="128" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Better L1i / uop hit rate
      </text>
      <text x="722" y="154" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 build artifact feeds both
      </text>
      <text x="722" y="172" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        fast debug &amp; LTO release!
      </text>

      <line x1="300" y1="127" x2="338" y2="127" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#comp09-mlgo-arr)" />
      <line x1="586" y1="127" x2="624" y2="127" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#comp09-mlgo-arr)" />
    </svg>
  );
}

export const wholeProgramOptThinLtoAndLabTopic: Topic = {
  id: 'whole-program-opt-thinlto-sota',
  number: '6.2',
  title: 'Whole-Program Optimization, ThinLTO Limits, SOTA & Lab',
  summary:
    'Trace Interprocedural Constant Propagation (IPCP), inlining cost models, Whole-Program Devirtualization (WPD), and Escape Analysis; examine L1i instruction-cache bloat and ThinLTO summary precision boundaries; explore 2024–2026 MLGO and FatLTO; audit `-Rpass=inline` bloat in production; and practice in IpaPointsToLab.',
  status: 'ready',
  sections: [
    {
      id: 'ipcp-inlining-wpd-escape-and-thinlto',
      number: '6.2.1',
      title: 'IPCP, Inlining Cost Models, WPD, Escape Analysis & ThinLTO Limits',
      depth: 'internals',
      summary:
        'See how bottom-up SCC passes execute IPCP/IPSCCP, inlining cost heuristics, Whole-Program Devirtualization, and Connection-Graph Escape Analysis—and where L1i cache bloat and ThinLTO summary boundaries create performance cliffs.',
      prerequisites: ['Section 6.1.2 (Andersen vs. Steensgaard & Abstract Interpretation)'],
      terms: [
        'IPCP / IPSCCP',
        'Inlining Cost Model',
        'Whole-Program Devirtualization (WPD)',
        'Escape Analysis & Stack Promotion',
        'ThinLTO Summary Index',
      ],
      slides: [
        {
          id: 'ipcp-and-inlining-cost-model',
          title: 'IPCP / IPSCCP & Bottom-Up Inlining Cost Models',
          subtitle:
            'Propagating constants across function boundaries and scoring inline profitability via dead-branch folding bonuses',
          tag: 'Internals · IPCP & Inlining',
          fragments: 2,
          takeaway:
            'IPSCCP propagates constant arguments and return values over the call graph; LLVM\'s bottom-up SCC inliner adds a call-site' +
            ' bonus when constant arguments fold branches inside the callee.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="LLVM IPSCCP & Inline Cost Evaluation on Constant Arguments"
                filename="ipcp_inline_cost.cpp"
                language="c"
                code={`static int dispatch_mode(int mode, int x) {
  if (mode == 0) return x + 1;   // Dead when mode == 1!
  // ... 180 instructions of cold error/logging formatting ...
  return x * 3;
}

int hot_caller(int v) {
  // Call site passes constant mode = 0:
  // 1) IPSCCP sees all callers pass mode=0 -> simplifies callee!
  // 2) Or Inliner simulates SROA/DCE: cost drops from 210 to 15 (< 225)!
  return dispatch_mode(0, v);
}`}
                steps={[
                  {
                    title: 'Raw Static Callee Cost',
                    lines: [1, 2, 3, 4],
                    tag: 'Static Size',
                    explanation:
                      'Naively, `dispatch_mode` contains ~185 instructions—close to LLVM\'s default inline threshold (225 at -O2/-O3).',
                  },
                  {
                    title: 'Call-Site Constant Bonus',
                    lines: [9, 10, 11],
                    tag: 'CallAnalyzer',
                    explanation:
                      'LLVM\'s `CallAnalyzer` symbolically evaluates `mode == 0` at the call site, deducting the dead 180-instruction branch from the inline cost!',
                  },
                  {
                    title: 'IPSCCP Alternative',
                    lines: [9],
                    tag: 'Whole-Program',
                    explanation:
                      'If ALL callers pass `mode=0` (for internal linkage), IPSCCP simplifies `dispatch_mode` itself before inlining even runs.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Bottom-Up SCC Pass Order</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      LLVM&apos;s <code>CGSCCPassManager</code> walks Strongly Connected Components
                      bottom-up (leaves first). Callees are simplified by SROA/InstCombine before
                      callers compute inline costs—preventing callers from accidentally paying for
                      dead boilerplate inside unoptimized callees!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Inline Cost Bonuses &amp; Penalties
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Inlining eliminates call/ret + callee prologue/epilogue spills (bonus) and
                      unlocks constant folding/SROA on <code>alloca</code> pointers passed by
                      reference. Cold call sites (<code>__builtin_expect</code> or PGO count 0) get
                      a drastically lowered threshold (<code>45</code>) to guard I-cache!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Note that mutually recursive functions form a multi-node SCC in the call graph: the
              bottom-up SCC pass runs iteratively up to a cap, and direct self-recursion is blocked
              from infinite inlining by a recursion-depth guard.
            </p>
          ),
          terms: ['IPCP / IPSCCP', 'Inlining Cost Model'],
        },
        {
          id: 'wpd-and-escape-analysis',
          title: 'Whole-Program Devirtualization (WPD) & Escape Analysis',
          subtitle:
            'Eliminating indirect vtable jumps and converting heap allocations into zero-overhead stack registers',
          tag: 'Internals · WPD & Escape',
          fragments: 2,
          takeaway:
            'WPD turns virtual calls into direct jumps or bitset-indexed returns when LTO sees the closed class hierarchy; Escape Analysis promotes NoEscape heap objects onto the stack for SROA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SequenceDiagram
                title="Whole-Program Devirtualization & Connection-Graph Escape Pipeline"
                actors={[
                  { id: 'vcall', label: 'Virtual Call Site', sublabel: 's->cost()' },
                  { id: 'lto', label: 'LTO TypeId Index', sublabel: '-fwhole-program-vtables' },
                  { id: 'escape', label: 'Escape Analysis', sublabel: 'Connection Graph' },
                  { id: 'sroa', label: 'SROA / Codegen', sublabel: 'Registers' },
                ]}
                steps={[
                  {
                    from: 'vcall',
                    to: 'lto',
                    label: 'Check TypeId vtable slot[0]',
                    detail: 'Compiler attaches @llvm.type.test metadata to each vtable and virtual call site.',
                    cost: 'LTO summary',
                  },
                  {
                    from: 'lto',
                    to: 'vcall',
                    label: 'Single-Impl / Unique-Return WPD',
                    detail: 'If only 1 subclass overrides slot[0] (or all overrides return the same constant), replace indirect `call *(%rax)` with direct call or constant!',
                    cost: '0 indirect br',
                  },
                  {
                    from: 'vcall',
                    to: 'escape',
                    label: 'Inline Callee -> Expose `new Point`',
                    detail: 'Once devirtualized and inlined, the Connection Graph checks if `Point*` reaches globals, return values, or unknown calls.',
                    cost: 'NoEscape',
                  },
                  {
                    from: 'escape',
                    to: 'sroa',
                    label: 'Stack Promote -> Scalar Registers',
                    detail: 'NoEscape objects drop `malloc`/`operator new` into stack `alloca`, and SROA dissolves struct fields into SSA registers.',
                    cost: '0 heap bytes',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Three WPD Optimization Modes</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      LLVM&apos;s <code>WholeProgramDevirt</code> handles three cases: (a){' '}
                      <strong>Single-Implementation</strong> (1 live override → direct call); (b){' '}
                      <strong>Unique Return Value</strong> (all overrides return <code>true</code>{' '}
                      → fold to constant!); (c) <strong>Virtual Constant Propagation</strong> (read
                      a pure-constant bit directly from a vtable offset without calling any
                      function!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Escape Lattice: NoEscape → ArgEscape → GlobalEscape
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In Choi et al.&apos;s Connection Graph, allocation nodes have state{' '}
                      <code>NoEscape ⊑ ArgEscape ⊑ GlobalEscape</code>. Inlining converts{' '}
                      <code>ArgEscape</code> callees into local scope, revealing{' '}
                      <code>NoEscape</code>—critical in JVM/Go/Rust/C++ where temporary iterators
                      would otherwise flood the allocator!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Watch the closed-world assumption of WPD: if your binary loads plugins at runtime via{' '}
              <code>dlopen()</code> that inherit from a base class compiled with{' '}
              <code>-fwhole-program-vtables</code>, WPD could unsoundly assume no external
              subclass exists unless public classes are marked with default visibility or{' '}
              <code>[[clang::lto_visibility_public]]</code>!
            </p>
          ),
          references: [
            {
              label: 'Escape Analysis for Java',
              authors: 'Choi, J.-D. et al.',
              venue: 'ACM OOPSLA, pp. 1–19',
              year: 1999,
              note: 'Defines the Connection Graph lattice (NoEscape / ArgEscape / GlobalEscape) and stack allocation.',
            },
          ],
          terms: ['Whole-Program Devirtualization (WPD)', 'Escape Analysis & Stack Promotion'],
        },
        {
          id: 'icache-bloat-and-thinlto-limits',
          title: 'Deep Trade-Offs: I-Cache Bloat & ThinLTO Summary Precision Limits',
          subtitle:
            'Why unlimited inlining degrades IPC via 32 KiB L1i thrashing, and what ThinLTO sacrifices relative to monolithic Full LTO',
          tag: 'Internals · Scaling Cliffs',
          fragments: 2,
          takeaway:
            'Aggressive inlining bloats hot loops past 32 KiB L1i / uop caches; ThinLTO avoids Full LTO\'s memory bottleneck via compact summaries, losing global cross-module alias precision unless functions are imported.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ThinLtoSummaryLimitsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The I-Cache &amp; Decoded uop-Cache Cliff</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Modern x86/ARM cores have tiny <strong>32–64 KiB L1i caches</strong> and
                      1.5K–4K entry decoded uop caches. Inlining cold error handlers or rare log
                      formatting into a hot request path bloats code footprint, triggers branch
                      predictor (BTB) aliasing, and raises frontend stalls—often slowing apps down
                      even though dynamic instruction count dropped!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. ThinLTO Summary Precision Boundaries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      ThinLTO&apos;s global link step (<code>ThinLink</code>) reads only{' '}
                      <strong>Module Summary Indexes</strong> (instruction counts, call edges,
                      read/write/norecurse flags, and vtable <code>TypeId</code> records)—not full
                      IR! It scales to 100M+ LOC in seconds, but cannot run a whole-program
                      field-sensitive Andersen points-to solve across non-imported modules.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Hidden Cross-TU Alias Loss Under ThinLTO">
                If a large callee in <code>b.o</code> exceeds ThinLTO&apos;s import instruction
                threshold, <code>a.o</code> never imports its body and sees only coarse summary
                attributes. Raising <code>-import-instr-limit</code> blindly recovers cross-TU
                optimizations at the cost of link-time RAM and L1i code bloat!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              ThinLTO does propagate function attributes (<code>readonly</code>,{' '}
              <code>readnone</code>, <code>norecurse</code>, <code>returned</code>) and vtable{' '}
              <code>TypeId</code> summaries globally across all bitcode units during ThinLink—so
              Whole-Program Devirtualization works across ThinLTO modules even without importing
              huge cold functions!
            </p>
          ),
          references: [
            {
              label: 'ThinLTO: Scalable and Incremental LTO',
              authors: 'Johnson, T., Amini, M. & Li, X. D.',
              venue: 'IEEE/ACM CGO, pp. 111–121',
              year: 2017,
              note: 'Introduces summary-driven parallel cross-module importing and ThinLink.',
            },
          ],
          terms: ['ThinLTO Summary Index'],
        },
        {
          id: 'check-ch6-2-1',
          title: 'Diagnostic Check: Escape Analysis & ThinLTO Summary Boundaries',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'Only NoEscape allocations (unreachable from globals, returns, and escaping calls) can be stack-promoted; ThinLTO trades global full-IR alias graphs for fast summary-driven cross-TU imports.',
          visual: (
            <CheckQuestion
              scenario="A latency-critical C++ service switches from Full LTO to ThinLTO (`-flto=thin`). Link times drop 6x, and `-fwhole-program-vtables` still devirtualizes a `Parser` interface, yet one hot caller fails to eliminate a heap allocation passed to a 400-line helper in another `.cpp` file."
              prompt="Why did devirtualization still succeed under ThinLTO while heap-allocation elimination stalled?"
              options={[
                {
                  id: 'a',
                  label: 'ThinLTO disables Escape Analysis completely inside every translation unit',
                  detail: 'Escape analysis and SROA only run inside Monolithic Full LTO.',
                },
                {
                  id: 'b',
                  label: 'ThinLTO runs WPD only on static functions and skips virtual calls',
                  detail: 'Vtable devirtualization requires Full LTO bitcode merging.',
                },
                {
                  id: 'c',
                  label: 'ThinLink exports TypeId summaries for WPD, but the 400-line helper exceeded the ThinLTO import threshold so the pointer stayed ArgEscape',
                  detail: 'Without importing/inlining the large cross-TU helper (or a `nocapture` summary proof), the caller cannot prove NoEscape.',
                },
                {
                  id: 'd',
                  label: 'ThinLTO converts every `NoEscape` stack `alloca` back into `malloc` to protect stack size',
                  detail: 'Cross-module summaries force heap allocation for all structs > 16 bytes.',
                },
              ]}
              correctId="c"
              explanation="ThinLTO propagates `TypeId` vtable summaries globally during ThinLink, so Whole-Program Devirtualization works across modules. However, because ThinLTO does not merge all IR into one module, a 400-line callee in another TU exceeds the default import instruction limit—leaving the caller unable to inline it or prove `NoEscape` across the opaque boundary."
            />
          ),
          notes: (
            <p>
              Section 6.2.2 now explores 2024–2026 SOTA (`MLGO` ML-guided inlining and `FatLTO`),
              real `-Rpass=inline` production auditing, and the interactive{' '}
              <code>IpaPointsToLab</code>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'mlgo-fatlto-rpass-inline-and-lab',
      number: '6.2.2',
      title: '2024–2026 SOTA (MLGO & FatLTO), -Rpass=inline Audits & Interactive Lab',
      depth: 'sota',
      summary:
        'Examine ML-guided inlining (MLGO) and Clang FatLTO dual-payload objects, audit `-Rpass=inline` and L1i bloat in production binaries, and synthesize Chapter 6 inside IpaPointsToLab.',
      prerequisites: ['Section 6.2.1 (Inlining Cost Models, WPD & ThinLTO Limits)'],
      terms: ['MLGO (ML-Guided Inlining)', 'FatLTO (-ffat-lto-objects)', '-Rpass=inline Forensics'],
      slides: [
        {
          id: 'sota-mlgo-and-fatlto',
          title: '2024–2026 SOTA: MLGO Learned Inlining & FatLTO Objects',
          subtitle:
            'Replacing brittle hand-tuned inline thresholds with reinforcement-learned policies and shipping one `.o` for both debug and LTO links',
          tag: 'SOTA · 2024–2026 Production',
          fragments: 2,
          takeaway:
            'LLVM MLGO trains RL/behavioral-cloning models compiled via TFLite into Clang to minimize code bloat and improve performance; FatLTO embeds both native machine code and `.llvm.lto` bitcode in one ELF object.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MlgoFatLtoPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. MLGO: ML-Guided Compiler Optimization</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Traditional inlining heuristics rely on dozens of fragile integer weights (like{' '}
                      <code>Threshold=225</code>) tuned years ago. LLVM&apos;s{' '}
                      <strong>MLGO</strong> (Trofin et al., deployed across Android, Fuchsia, and
                      Google server binaries) embeds an ahead-of-time compiled TFLite neural policy
                      trained via Reinforcement Learning / Evolutionary Search to jointly optimize
                      binary size (<code>-Oz</code>) and runtime speed (<code>-O3</code> + PGO) with
                      zero runtime Python overhead!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. FatLTO (`-ffat-lto-objects` in Clang/LLVM 17+)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Shipping static libraries (<code>.a</code>) compiled purely as LLVM bitcode
                      breaks downstream linkers that don&apos;t enable LTO. <strong>FatLTO</strong>{' '}
                      emits both native ELF <code>.text</code> machine code AND an embedded{' '}
                      <code>.llvm.lto</code> bitcode section inside the exact same <code>.o</code>{' '}
                      file—so fast dev links use native code directly while release builds pass{' '}
                      <code>--fat-lto-objects</code> to <code>lld</code> to unlock full ThinLTO!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Beyond Inlining: MLGO Register Allocation & RegAlloc Eviction">
                MLGO has expanded beyond inlining into LLVM&apos;s greedy register allocator eviction
                policy (Chapter 7), demonstrating how learned cost models handle complex
                combinatorial compiler heuristics without sacrificing formal soundness—because the
                IR transform itself remains strictly verified!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Notice the clean separation of concerns in MLGO: the machine-learning model ONLY makes
              policy choices (inline vs. do-not-inline; evict reg A vs. reg B). It never generates
              arbitrary IR, so compiler correctness and soundness invariants stay 100% intact!
            </p>
          ),
          references: [
            {
              label: 'MLGO: a Machine Learning Guided Compiler Optimizations Framework',
              authors: 'Trofin, M. et al.',
              venue: 'arXiv:2101.04808 / LLVM Upstream',
              year: 2021,
              note: 'Introduces RL-trained TFLite inline policies integrated into LLVM.',
            },
            {
              label: 'LLVM FatLTO Documentation & lld --fat-lto-objects',
              authors: 'LLVM Project Contributors',
              venue: 'LLVM Releases 17–19 Documentation',
              year: 2024,
              note: 'Documents .llvm.lto dual-section ELF objects for hybrid native + ThinLTO builds.',
            },
          ],
          terms: ['MLGO (ML-Guided Inlining)', 'FatLTO (-ffat-lto-objects)'],
        },
        {
          id: 'prod-rpass-inline-audit',
          title: 'Staff Prod Forensics: Auditing -Rpass=inline, WPD & I-Cache Bloat',
          subtitle:
            'Diagnosing silent ThinLTO inline explosions, verifying Whole-Program Devirtualization, and tracking L1i misses with perf',
          tag: 'Production · Forensics & CLI',
          fragments: 2,
          takeaway:
            'Audit `-Rpass=inline` and `-Rpass-missed=inline` alongside `perf stat -e L1-icache-load-misses` to catch cold-path inlining regressions and verify ThinLTO devirtualization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Auditing Inliner Bloat, ThinLTO Devirtualization & L1i Misses"
                filename="audit_ipa_thinlto.sh"
                language="bash"
                code={`# 1. Inspect every inline decision (and cost vs threshold) during build:
clang++ -O2 -flto=thin -fwhole-program-vtables \\
  -Rpass=inline -Rpass-missed=inline -Rpass=wholeprogramdevirt \\
  -fuse-ld=lld server.cpp parser.cpp -o server

# Typical remark output:
# remark: cold_err_fmt inlined into hot_loop with (cost=195, threshold=225)
# remark: single-impl devirtualized call to FastParser::parse [wholeprogramdevirt]

# 2. Measure whether code bloat blew out 32 KiB L1i / frontend uop cache:
perf stat -e cycles,instructions,L1-icache-load-misses,icache_16b.ifdata_stall ./server

# 3. Inspect top bloated symbols if .text grew >15%:
llvm-nm --size-sort --reverse-sort -S server | head -n 20`}
                steps={[
                  {
                    title: 'Trace Inline & WPD Remarks',
                    lines: [2, 3, 4, 7, 8],
                    tag: '-Rpass',
                    explanation:
                      'Clang and lld print exact `(cost, threshold)` scores for every inlined call and report every virtual call devirtualized by WPD.',
                  },
                  {
                    title: 'Correlate With Hardware L1i Misses',
                    lines: [11],
                    tag: 'perf stat',
                    explanation:
                      'If `L1-icache-load-misses` spikes after enabling `-O3` or raising inline thresholds, cold callees were pulled into hot loops.',
                  },
                  {
                    title: 'Rank Bloated Functions',
                    lines: [14],
                    tag: 'llvm-nm',
                    explanation:
                      '`llvm-nm --size-sort` exposes oversized functions inflated by repeated template or cold-branch inlining.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Production Fix for Cold-Branch Bloat</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Annotate rare error/logging paths with{' '}
                      <code>[[gnu::cold]]</code> / <code>__attribute__((noinline))</code> (or use
                      AutoFDO / instrumented PGO). Marking a callee <code>cold</code> drops its
                      inlining threshold sharply and lets the backend split it into{' '}
                      <code>.text.unlikely</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Verifying Closed-World WPD Safety
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Pair <code>-fwhole-program-vtables</code> with{' '}
                      <code>-fvisibility=hidden</code> on internal engine binaries so LLVM knows no
                      external shared library overrides internal vtables—unlocking cross-TU
                      devirtualization across ThinLTO!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              With <code>-fuse-ld=lld -Wl,--thinlto-jobs=all</code>, ThinLTO remark flags can also
              emit YAML optimization records via <code>-fsave-optimization-record</code> for
              automated CI regression gates on binary size and hot-loop inlining!
            </p>
          ),
          terms: ['-Rpass=inline Forensics'],
        },
        {
          id: 'ipa-points-to-lab',
          title: 'Interactive Lab: Andersen/Steensgaard, CHA→VTA, Escape & ThinLTO',
          subtitle:
            'Predict → Observe → Explain (POE) across inclusion vs. unification aliasing, virtual call pruning, stack scalarization & L1i inline bloat',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Points-to precision, call-graph resolution, escape analysis, and inline cost models interact tightly across whole-program boundaries.',
          visual: <IpaPointsToLab />,
          notes: (
            <p>
              Step through all four presets starting at <strong>0. Predict</strong>: compare
              directional Andersen vs. symmetric Steensgaard (Preset 1), trace CHA→RTA→VTA virtual
              devirtualization (Preset 2), observe NoEscape stack promotion vs. cold GlobalEscape
              (Preset 3), and weigh ThinLTO summaries against 32 KiB L1i cache bloat (Preset 4).
            </p>
          ),
        },
        {
          id: 'check-ch6-2-2',
          title: 'Diagnostic Check: Auditing -Rpass=inline, WPD & I-Cache Regressions',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Spikes in L1i misses paired with cold-path `-Rpass=inline` hits signal over-inlining bloat; PGO/MLGO or `[[gnu::cold]]` attributes restore hot-loop I-cache fit.',
          visual: (
            <CheckQuestion
              scenario="After switching a microservice from `-O2` to `-O3` without PGO, throughput drops 7%. `perf stat` shows `instructions` fell 3%, but `L1-icache-load-misses` jumped 4.2x, and `-Rpass=inline` logs `format_diagnostic_trace inlined into handle_packet (cost=210, threshold=275)`."
              prompt="What caused the throughput regression, and what is the most targeted fix?"
              options={[
                {
                  id: 'a',
                  label: 'Steensgaard unification merged packet pointers; switch to `-fno-strict-aliasing`',
                  detail: 'Disabling TBAA prevents false pointer unification in the frontend.',
                },
                {
                  id: 'b',
                  label: 'Whole-Program Devirtualization removed too many virtual calls; pass `-fno-whole-program-vtables`',
                  detail: 'Indirect vtable branches keep the instruction pipeline warm.',
                },
                {
                  id: 'c',
                  label: '`FatLTO` embedded `.llvm.lto` inside the runtime `.text` segment, overflowing L1d',
                  detail: 'FatLTO bitcode executes alongside instructions at runtime.',
                },
                {
                  id: 'd',
                  label: 'Inlining cold diagnostic formatting pushed `handle_packet` past 32 KiB L1i; mark it `[[gnu::cold]]` / `noinline` or use PGO/MLGO',
                  detail: 'Outlining cold error paths restores hot-loop L1i / uop-cache residency while keeping hot paths inlined.',
                },
              ]}
              correctId="d"
              explanation="Even though inlining eliminated call/ret instructions (-3% dynamic instructions), pulling a bulky cold error formatter into `handle_packet` under `-O3`'s higher inline threshold (275) bloated the hot loop beyond L1i / decoded uop cache capacity. Marking cold helpers `[[gnu::cold]]` (or enabling PGO/MLGO) prevents cold-path inlining and restores frontend throughput."
            />
          ),
          notes: (
            <p>
              With Interprocedural Analysis, Points-To Aliasing, Call-Graph Devirtualization,
              Escape Analysis, and ThinLTO/MLGO mastered, you are ready for{' '}
              <strong>Chapter 7: Instruction Selection, Register Allocation &amp; Codegen</strong>,
              where the whole-program optimized SSA IR is lowered to machine instructions and
              physical registers!
            </p>
          ),
        },
      ],
    },
  ],
};
