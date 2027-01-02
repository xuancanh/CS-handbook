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
        FatLTO Object (foo.o)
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
      <text x="162" y="178" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Release ThinLTO (--fat-lto-objects)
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
        Replaces fixed magic 225 threshold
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
    'Trace Interprocedural Constant Propagation (IPCP/IPSCCP), inlining cost models, Whole-Program Devirtualization (WPD), and Escape Analysis; examine L1i instruction-cache bloat and ThinLTO summary precision boundaries; explore 2024–2026 MLGO and FatLTO; audit -Rpass=inline bloat in production; and practice in IpaPointsToLab.',
  status: 'ready',
  sections: [
    {
      id: 'ipcp-inlining-wpd-escape-and-thinlto',
      number: '6.2.1',
      title: 'IPCP, Inlining Cost Models, WPD, Escape Analysis & ThinLTO Limits',
      depth: 'internals',
      summary:
        'See how bottom-up SCC passes execute IPCP/IPSCCP, inlining cost heuristics, Whole-Program Devirtualization (WPD), and Connection-Graph Escape Analysis—and where L1i cache bloat and ThinLTO summary boundaries create performance cliffs.',
      prerequisites: ['Section 6.1.2 (Andersen vs. Steensgaard & Abstract Interpretation)'],
      terms: [
        'IPCP / IPSCCP',
        'Inlining Cost Model',
        'Whole-Program Devirtualization (WPD)',
        'Escape Analysis & Stack Promotion',
        'Full LTO vs. ThinLTO Summary Index',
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
            'IPCP / IPSCCP propagates constant arguments and return values over the call graph; LLVM\'s bottom-up SCC inliner adds a call-site bonus whenever constant arguments fold branches inside the callee.',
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
                      'Naively, dispatch_mode contains roughly 185 instructions—close to LLVM\'s default inline threshold (225 cost units at -O2).',
                  },
                  {
                    title: 'Call-Site Constant Bonus',
                    lines: [9, 10, 11],
                    tag: 'CallAnalyzer',
                    explanation:
                      'LLVM\'s CallAnalyzer symbolically evaluates mode == 0 at the call site, deducting the dead 180-instruction branch from the inline cost so cost drops to ~15.',
                  },
                  {
                    title: 'IPSCCP Alternative',
                    lines: [9],
                    tag: 'Whole-Program',
                    explanation:
                      'If ALL callers pass mode = 0 (for internal linkage), IPSCCP (Interprocedural Sparse Conditional Constant Propagation) simplifies dispatch_mode itself before inlining runs.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. IPCP / IPSCCP &amp; Bottom-Up SCC Order</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>IPCP</strong> (Interprocedural Constant Propagation) and{' '}
                      <strong>IPSCCP</strong> (its sparse conditional version that also tracks dead
                      branches) push known constant arguments and return values across the call
                      graph. LLVM&apos;s <code>CGSCCPassManager</code> walks{' '}
                      <strong>SCCs</strong> (Strongly Connected Components—groups of mutually
                      recursive functions) bottom-up, optimizing callees first so callers never pay
                      inline cost for unsimplified dead boilerplate!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Inline Cost Model: Bonuses &amp; Penalties
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The <strong>Inlining Cost Model</strong> scores whether pasting a callee body
                      into its caller stays under a budget threshold (<code>225</code> at{' '}
                      <code>-O2</code>, <code>275</code> at <code>-O3</code>, <code>45</code> for
                      cold call sites). It subtracts bonuses for removing call/ret overhead,
                      folding constant branches, and exposing stack pointers to register promotion,
                      while guarding instruction-cache (L1i) footprint!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 12-line C++ snippet top to bottom. On lines 1–5,{' '}
                <code>dispatch_mode(int mode, int x)</code> looks huge—about 185 instructions—only
                because its fallback branch carries heavy error formatting. Now look at{' '}
                <code>hot_caller(v)</code> on line 11, which passes the literal constant{' '}
                <code>0</code> for <code>mode</code>. A naive inliner that only counted raw callee
                lines would hesitate to inline it; instead, LLVM solves this in two complementary
                ways. First, <strong>IPSCCP</strong> (Interprocedural Sparse Conditional Constant
                Propagation) checks every reachable caller of an internal function: if every single
                caller passes <code>mode = 0</code>, IPSCCP folds the branch away directly inside{' '}
                <code>dispatch_mode</code> so every caller benefits with zero code duplication.
              </p>
              <p>
                Second, even when another caller passes a dynamic <code>mode</code>, LLVM&apos;s{' '}
                <strong>Inlining Cost Model</strong> (<code>CallAnalyzer</code>) symbolically
                evaluates <code>mode == 0</code> specifically for the call site on line 11. It sees
                that 180 instructions become dead, drops the effective inline cost from 210 down to
                15, and easily clears the default <code>-O2</code> threshold of <code>225</code>.
                Notice why bottom-up SCC ordering is crucial: by simplifying leaves in the call
                graph first (and iterating with a bounded cap inside mutually recursive SCCs while
                preventing infinite self-inlining via a recursion guard), callers always measure the
                true post-cleanup cost of each callee rather than raw unoptimized IR.
              </p>
            </>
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
            'WPD turns virtual calls into direct jumps or constants when LTO sees the closed class hierarchy; Escape Analysis promotes NoEscape heap objects onto the stack for SROA scalarization.',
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
                    detail: 'If only 1 subclass overrides slot[0] (or all overrides return the same constant), replace indirect call *(%rax) with a direct call or constant!',
                    cost: '0 indirect br',
                  },
                  {
                    from: 'vcall',
                    to: 'escape',
                    label: 'Inline Callee -> Expose new Point',
                    detail: 'Once devirtualized and inlined, the Connection Graph checks whether Point* reaches globals, return values, or unknown calls.',
                    cost: 'NoEscape',
                  },
                  {
                    from: 'escape',
                    to: 'sroa',
                    label: 'Stack Promote -> Scalar Registers',
                    detail: 'NoEscape objects replace malloc / operator new with stack alloca, and SROA (Scalar Replacement of Aggregates) dissolves struct fields into SSA registers.',
                    cost: '0 heap bytes',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. WPD: Three Devirtualization Modes</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Whole-Program Devirtualization (WPD)</strong> uses{' '}
                      <strong>LTO</strong> (Link-Time Optimization) visibility over all vtables to
                      optimize three patterns: (a) <strong>Single-Implementation</strong> (only 1
                      live override → direct call); (b) <strong>Unique Return Value</strong> (all
                      overrides return the same constant like <code>true</code> → fold to constant);
                      (c) <strong>Virtual Constant Propagation</strong> (read a pure constant bit
                      directly from a vtable slot without any function call!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Escape Analysis &amp; SROA Lattice
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Escape Analysis</strong> tracks object reachability in a{' '}
                      <strong>Connection Graph</strong> using three ordered states:{' '}
                      <code>NoEscape ⊑ ArgEscape ⊑ GlobalEscape</code>. Once inlining turns an{' '}
                      <code>ArgEscape</code> call into local code, <code>NoEscape</code> objects
                      are <strong>stack-promoted</strong> (heap <code>new</code> → stack{' '}
                      <code>alloca</code>), and <strong>SROA</strong> (Scalar Replacement of
                      Aggregates) breaks struct fields into plain CPU registers!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four-actor <code>SequenceDiagram</code> from left to right—it shows how
                two seemingly separate whole-program passes actually multiply each other&apos;s
                impact. In step 1, a virtual call <code>s-&gt;cost()</code> cannot be inlined
                because the target function pointer lives inside a runtime vtable. During link-time
                optimization, the compiler attaches <code>@llvm.type.test</code> metadata to each
                vtable and checks the global <code>TypeId</code> index in step 2. When{' '}
                <strong>WPD</strong> proves only one subclass overrides that slot—or that every live
                override returns the exact same constant—it eliminates the indirect branch
                completely.
              </p>
              <p>
                That single unlock triggers steps 3 and 4: once the devirtualized callee is
                inlined, temporary heap allocations (like <code>new Point</code> or an iterator
                object) that previously looked opaque (<code>ArgEscape</code>) become fully visible
                inside the caller&apos;s <strong>Connection Graph</strong>. When no path connects
                the allocation to a global variable, return value, or escaping call, the object is
                classified <code>NoEscape</code>: the allocator call vanishes, the struct moves onto
                the stack frame, and <strong>SROA</strong> dissolves its fields straight into
                scalar SSA registers. Watch out for one subtle soundness boundary: WPD relies on a{' '}
                <em>closed-world</em> assumption. If your application uses <code>dlopen()</code> at
                runtime to load a plugin inheriting from a base class compiled with{' '}
                <code>-fwhole-program-vtables</code>, mark public plugin base classes with default
                visibility or <code>[[clang::lto_visibility_public]]</code> so WPD does not
                unsoundly assume no external override exists!
              </p>
            </>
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
            'Aggressive inlining bloats hot loops past 32 KiB L1i and decoded uop caches; ThinLTO avoids Full LTO\'s memory bottleneck via compact summaries, losing global cross-module alias precision unless functions are imported.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ThinLtoSummaryLimitsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The I-Cache &amp; Decoded uop-Cache Cliff</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Modern x86/ARM cores have tiny <strong>32–64 KiB L1i</strong> (Level-1
                      instruction) caches and 1.5K–4K entry decoded <strong>uop</strong>{' '}
                      (micro-op) caches. Inlining cold error handlers or rare log formatting into a
                      hot request path bloats machine-code footprint, causes branch-predictor (BTB)
                      aliasing, and raises frontend stalls—often slowing apps down even though
                      dynamic instruction count fell!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Full LTO vs. ThinLTO Summary Limits
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Full LTO</strong> merges every translation unit&apos;s full bitcode
                      IR into one giant single-threaded link—maximum alias precision, huge RAM and
                      slow links. <strong>ThinLTO</strong>&apos;s global <code>ThinLink</code> step
                      reads only compact <strong>Module Summary Indexes</strong> (instruction
                      counts, call edges, <code>readonly</code>/<code>norecurse</code> flags, and{' '}
                      <code>TypeId</code> records), scaling in parallel to 100M+ LOC—but skipping
                      global field-sensitive Andersen graphs across non-imported modules.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Hidden Cross-TU Alias Loss Under ThinLTO">
                If a large callee in b.o exceeds ThinLTO&apos;s import instruction threshold, a.o
                never imports its body and sees only coarse summary attributes. Raising
                -import-instr-limit blindly recovers cross-TU optimizations at the cost of link-time
                RAM and L1i code bloat!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the amber top lane and green bottom lane of the SVG side by side. In{' '}
                <strong>Full LTO</strong> (Link-Time Optimization), the linker takes every{' '}
                <code>.bc</code> bitcode file, stitches them into one monolithic IR module inside a
                single thread, and runs whole-program optimization over the entire binary at once.
                Precision is maximized because every pointer and callee body lives in the same IR
                graph—but peak RAM and link times grow painfully on large services (minutes to tens
                of minutes for a single relink).
              </p>
              <p>
                <strong>ThinLTO</strong> breaks that bottleneck with a two-phase architecture. First,
                each translation unit emits a tiny summary index alongside its bitcode (function
                sizes, call edges, <code>readonly</code> / <code>readnone</code> /{' '}
                <code>norecurse</code> / <code>returned</code> attributes, and vtable{' '}
                <code>TypeId</code> records). During <code>ThinLink</code>, the linker merges only
                those lightweight summaries—no full function bodies—decides which small hot callees
                to import across files, and resolves global WPD. Then all backend codegen workers
                run in parallel! That gives 5–10× faster links, with one exact precision boundary:
                non-imported large callees never expose their internal heap pointer flow across
                translation units. Paired with the L1i/uop-cache cliff on the left card, this
                explains why modern compilers carefully balance <em>both</em> link-time visibility and
                hot-loop code size.
              </p>
            </>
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
          terms: ['Full LTO vs. ThinLTO Summary Index'],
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
              scenario="A latency-critical C++ service switches from Full LTO to ThinLTO (-flto=thin). Link times drop 6x, and -fwhole-program-vtables still devirtualizes a Parser interface, yet one hot caller fails to eliminate a heap allocation passed to a 400-line helper in another .cpp file."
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
                  detail: 'Without importing/inlining the large cross-TU helper (or a nocapture summary proof), the caller cannot prove NoEscape.',
                },
                {
                  id: 'd',
                  label: 'ThinLTO converts every NoEscape stack alloca back into malloc to protect stack size',
                  detail: 'Cross-module summaries force heap allocation for all structs > 16 bytes.',
                },
              ]}
              correctId="c"
              explanation="ThinLTO propagates TypeId vtable summaries globally during ThinLink, so Whole-Program Devirtualization works across modules. However, because ThinLTO does not merge all IR into one module, a 400-line callee in another TU exceeds the default import instruction limit—leaving the caller unable to inline it or prove NoEscape across the opaque boundary."
            />
          ),
          notes: (
            <p>
              Separate the two mechanisms in your head as you evaluate the options: what data
              actually travels through <code>ThinLink</code>? Vtable <code>TypeId</code> records are
              tiny metadata summaries, so WPD works globally across the whole program without
              importing giant callee bodies. By contrast, proving a passed pointer never escapes
              requires either a compact <code>nocapture</code> summary proof or importing the
              callee&apos;s IR body so the caller can inline it and check the Connection Graph. When
              you are ready, Section 6.2.2 explores 2024–2026 MLGO/FatLTO, production{' '}
              <code>-Rpass=inline</code> audits, and the interactive lab.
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
        'Examine ML-guided inlining (MLGO) and Clang FatLTO dual-payload objects, audit -Rpass=inline and L1i bloat in production binaries, and synthesize Chapter 6 inside IpaPointsToLab.',
      prerequisites: ['Section 6.2.1 (Inlining Cost Models, WPD & ThinLTO Limits)'],
      terms: ['MLGO (ML-Guided Inlining)', 'FatLTO (-ffat-lto-objects)', '-Rpass=inline Forensics'],
      slides: [
        {
          id: 'sota-mlgo-and-fatlto',
          title: '2024–2026 SOTA: MLGO Learned Inlining & FatLTO Objects',
          subtitle:
            'Replacing brittle hand-tuned inline thresholds with reinforcement-learned policies and shipping one .o file for both debug and LTO links',
          tag: 'SOTA · 2024–2026 Production',
          fragments: 2,
          takeaway:
            'LLVM MLGO trains RL/behavioral-cloning models compiled via TFLite into Clang to minimize code bloat and improve performance; FatLTO embeds both native machine code and .llvm.lto bitcode in one ELF object.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MlgoFatLtoPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. MLGO: ML-Guided Compiler Optimizations</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Traditional inlining relies on dozens of fragile integer weights (like{' '}
                      <code>Threshold=225</code>) tuned years ago. LLVM&apos;s{' '}
                      <strong>MLGO</strong> (Machine Learning Guided Compiler Optimizations,
                      deployed across Android, Fuchsia, and Google server fleets) embeds an
                      ahead-of-time compiled <strong>TFLite</strong> neural policy trained via
                      Reinforcement Learning / behavioral cloning to jointly optimize binary size (
                      <code>-Oz</code>) and runtime speed (<code>-O3</code> + PGO) with zero
                      runtime Python overhead!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. FatLTO (-ffat-lto-objects in Clang/LLVM 17+)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Shipping static libraries (<code>.a</code>) compiled purely as LLVM bitcode
                      breaks downstream linkers that disable LTO. <strong>FatLTO</strong> emits both
                      native ELF <code>.text</code> machine code AND an embedded{' '}
                      <code>.llvm.lto</code> bitcode section inside the exact same <code>.o</code>{' '}
                      file—so fast dev links use native code directly while release builds pass{' '}
                      <code>--fat-lto-objects</code> to <code>lld</code> to unlock full ThinLTO!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Beyond Inlining: MLGO Register Allocation & Eviction">
                MLGO has expanded beyond inlining into LLVM&apos;s greedy register allocator eviction
                policy, demonstrating how learned cost models handle complex combinatorial compiler
                heuristics without sacrificing formal soundness—because every IR transform itself
                remains strictly verified!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three-stage pipeline SVG from left to right to see how two major
                2024–2026 production advances solve completely different real-world pain points. On
                the left, <strong>FatLTO</strong> solves a packaging and build-velocity problem:
                library maintainers previously had to ship two separate archives (one native for
                debug/non-LTO consumers, one LLVM bitcode for release LTO). With{' '}
                <code>-ffat-lto-objects</code>, Clang writes native <code>.text</code> machine code
                and an embedded <code>.llvm.lto</code> bitcode section into a single ELF{' '}
                <code>foo.o</code> object. Regular linkers read <code>.text</code> immediately for
                fast dev builds; release builds pass <code>--fat-lto-objects</code> to{' '}
                <code>lld</code> and consume the embedded bitcode for full ThinLTO and WPD.
              </p>
              <p>
                In the middle box, <strong>MLGO</strong> tackles the inliner&apos;s brittle magic
                threshold (<code>225</code>). Instead of hand-tuning integer bonuses across dozens
                of benchmarks, researchers train a small neural policy using features like
                caller/callee size, loop depth, block frequency, and call-site count, then compile
                that model straight into Clang via TFLite C++ bindings—no Python interpreter at
                compile time! Crucially, the ML model <em>only</em> makes policy choices (inline vs.
                do-not-inline); it never invents arbitrary IR, so soundness guarantees remain 100%
                intact. On the right, production deployments routinely report 5–10% smaller{' '}
                <code>.text</code> segments alongside stronger L1i and decoded uop-cache hit rates.
              </p>
            </>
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
            'Audit -Rpass=inline and -Rpass-missed=inline alongside perf stat -e L1-icache-load-misses to catch cold-path inlining regressions and verify ThinLTO devirtualization.',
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
                      '-Rpass=inline prints accepted inlines with exact (cost, threshold) scores; -Rpass-missed=inline prints rejections; -Rpass=wholeprogramdevirt confirms every virtual call devirtualized by WPD.',
                  },
                  {
                    title: 'Correlate With Hardware L1i Misses',
                    lines: [11],
                    tag: 'perf stat',
                    explanation:
                      'If L1-icache-load-misses spikes after enabling -O3 or raising inline thresholds, cold callees were likely pulled into hot loops.',
                  },
                  {
                    title: 'Rank Bloated Functions',
                    lines: [14],
                    tag: 'llvm-nm',
                    explanation:
                      'llvm-nm --size-sort exposes oversized functions inflated by repeated template instantiations or cold-branch inlining.',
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
                      AutoFDO / instrumented <strong>PGO</strong>—Profile-Guided Optimization).
                      Marking a callee <code>cold</code> drops its inline threshold sharply and lets
                      the backend split it into a separate <code>.text.unlikely</code> section!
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
                      devirtualization across ThinLTO while remaining safe against plugin loads!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Treat the three commands in this bash script as your practical debugging checklist
                whenever a compiler flag change unexpectedly slows down production or inflates
                binary size. Step 1 asks the compiler to narrate its own interprocedural decisions:
                <code>-Rpass=inline</code> prints every call site that got inlined along with its
                exact <code>cost</code> versus <code>threshold</code> score,{' '}
                <code>-Rpass-missed=inline</code> shows why a hot helper failed to inline, and{' '}
                <code>-Rpass=wholeprogramdevirt</code> confirms which virtual calls WPD actually
                collapsed into direct calls.
              </p>
              <p>
                Step 2 connects those compiler remarks directly to CPU hardware counters via{' '}
                <code>perf stat</code>. A classic regression fingerprint is{' '}
                <code>instructions</code> dropping slightly (because <code>call</code>/
                <code>ret</code> overhead vanished) while <code>L1-icache-load-misses</code> and{' '}
                <code>icache_16b.ifdata_stall</code> jump sharply—proving the hot loop outgrew the
                L1i / uop cache. Step 3 uses <code>llvm-nm --size-sort</code> to name the exact
                bloated symbols. In CI pipelines, you can also pass{' '}
                <code>-fsave-optimization-record</code> (with{' '}
                <code>-fuse-ld=lld -Wl,--thinlto-jobs=all</code>) to export structured YAML remark
                files and gate binary-size regressions automatically!
              </p>
            </>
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
            <>
              <p>
                Use this interactive simulator to verify every major mechanism from Chapter 6 in a
                strict <strong>Predict → Observe → Explain</strong> loop. Always start at{' '}
                <strong>Step 0 (Predict)</strong> and lock in a choice before stepping forward—that
                forces your brain to commit to a mental model before seeing the graph update!
              </p>
              <p>
                In <strong>Preset 1 (Andersen vs. Steensgaard)</strong>, watch how{' '}
                <code>p = q</code> keeps <code>pts(q) = {'{b}'}</code> disjoint from <code>a</code>{' '}
                under Andersen inclusion, while Steensgaard&apos;s Union-Find merges both pointers
                into one equivalence class. In <strong>Preset 2 (CHA → RTA → VTA)</strong>, step
                through all three call-graph tiers to see why <code>Triangle</code> drops at RTA
                while <code>Square</code> only separates at VTA. In{' '}
                <strong>Preset 3 (Escape &amp; Stack Promo)</strong>, compare how{' '}
                <code>NoEscape</code> dissolves a heap struct into CPU registers whereas a single
                cold <code>global_log = p</code> branch forces heap allocation. Finally, in{' '}
                <strong>Preset 4 (I-Cache Bloat &amp; ThinLTO)</strong>, connect summary-index
                importing directly to 32 KiB L1i cache residency and PGO/MLGO cold outlining.
              </p>
            </>
          ),
        },
        {
          id: 'check-ch6-2-2',
          title: 'Diagnostic Check: Auditing -Rpass=inline, WPD & I-Cache Regressions',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Spikes in L1i misses paired with cold-path -Rpass=inline hits signal over-inlining bloat; PGO/MLGO or [[gnu::cold]] attributes restore hot-loop I-cache fit.',
          visual: (
            <CheckQuestion
              scenario="After switching a microservice from -O2 to -O3 without PGO, throughput drops 7%. perf stat shows instructions fell 3%, but L1-icache-load-misses jumped 4.2x, and -Rpass=inline logs format_diagnostic_trace inlined into handle_packet (cost=210, threshold=275)."
              prompt="What caused the throughput regression, and what is the most targeted fix?"
              options={[
                {
                  id: 'a',
                  label: 'Steensgaard unification merged packet pointers; switch to -fno-strict-aliasing',
                  detail: 'Disabling TBAA prevents false pointer unification in the frontend.',
                },
                {
                  id: 'b',
                  label: 'Whole-Program Devirtualization removed too many virtual calls; pass -fno-whole-program-vtables',
                  detail: 'Indirect vtable branches keep the instruction pipeline warm.',
                },
                {
                  id: 'c',
                  label: 'FatLTO embedded .llvm.lto inside the runtime .text segment, overflowing L1d',
                  detail: 'FatLTO bitcode executes alongside instructions at runtime.',
                },
                {
                  id: 'd',
                  label: 'Inlining cold diagnostic formatting pushed handle_packet past 32 KiB L1i; mark it [[gnu::cold]] / noinline or use PGO/MLGO',
                  detail: 'Outlining cold error paths restores hot-loop L1i / uop-cache residency while keeping hot paths inlined.',
                },
              ]}
              correctId="d"
              explanation="Even though inlining eliminated call/ret instructions (-3% dynamic instructions), pulling a bulky cold error formatter into handle_packet under -O3's higher inline threshold (275) bloated the hot loop beyond L1i / decoded uop cache capacity. Marking cold helpers [[gnu::cold]] (or enabling PGO/MLGO) prevents cold-path inlining and restores frontend throughput."
            />
          ),
          notes: (
            <p>
              Read the two clues in the scenario together: dynamic instruction count went{' '}
              <em>down</em> 3%, yet L1i misses jumped 4.2× right alongside a{' '}
              <code>-Rpass=inline</code> line showing <code>cost=210</code> clearing the bumped{' '}
              <code>-O3</code> threshold of <code>275</code> (it would have stayed right below{' '}
              <code>-O2</code>&apos;s <code>225</code> threshold if not for cold-call weighting, and
              even a slight bump pulls rare formatting code straight onto the hot path). Note also
              that <code>.llvm.lto</code> bitcode is never executed at runtime. With Chapter 6
              complete, you are ready for <strong>Chapter 7: Instruction Selection, Register
              Allocation &amp; Codegen</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
