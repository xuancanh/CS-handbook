import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { GraphColorRegAllocLab } from './labs/GraphColorRegAllocLab';

function InterferenceGraphColorSvg() {
  const intervals = [
    { name: 'v0', def: 1, lastUse: 3, x1: 112, x2: 244, reg: 'R0', tone: 'accent' as const },
    { name: 'v1', def: 1, lastUse: 5, x1: 112, x2: 376, reg: 'R1', tone: 'ok' as const },
    { name: 'v2', def: 2, lastUse: 4, x1: 178, x2: 310, reg: 'R2', tone: 'purple' as const },
    { name: 'v3', def: 4, lastUse: 6, x1: 310, x2: 432, reg: 'R0', tone: 'accent' as const },
    { name: 'v4', def: 5, lastUse: 6, x1: 376, x2: 432, reg: 'R2', tone: 'purple' as const },
  ];

  const palette = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
  };

  const nodes = [
    { id: 'v0', x: 562, y: 98, reg: 'R0', tone: 'accent' as const },
    { id: 'v1', x: 676, y: 98, reg: 'R1', tone: 'ok' as const },
    { id: 'v2', x: 619, y: 174, reg: 'R2', tone: 'purple' as const },
    { id: 'v3', x: 562, y: 246, reg: 'R0', tone: 'accent' as const },
    { id: 'v4', x: 742, y: 222, reg: 'R2', tone: 'purple' as const },
  ];

  const edges: Array<[string, string]> = [
    ['v0', 'v1'],
    ['v0', 'v2'],
    ['v1', 'v2'],
    ['v1', 'v3'],
    ['v2', 'v3'],
    ['v1', 'v4'],
    ['v3', 'v4'],
  ];

  return (
    <svg
      viewBox="0 0 840 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Live ranges of five virtual registers mapped onto a 3-colorable interference graph using three physical registers R0, R1, and R2"
    >
      <defs>
        <marker
          id="comp3-ig-arr"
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
        x="8"
        y="8"
        width="824"
        height="294"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        From Live Ranges (Liveness) to Interference Graph G(V, E) · K = 3 Physical Registers
      </text>

      {/* Left Panel: Live Intervals */}
      <rect
        x="22"
        y="44"
        width="436"
        height="244"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border)"
      />
      <text x="36" y="64" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        LIVE INTERVALS ACROSS PROGRAM POINTS I1..I6
      </text>

      {/* Program point vertical gridlines */}
      {[1, 2, 3, 4, 5, 6].map((pt, i) => {
        const gx = 112 + i * 64;
        return (
          <g key={pt}>
            <line x1={gx} y1={74} x2={gx} y2={236} stroke="var(--border)" strokeDasharray="3 3" />
            <text x={gx} y={86} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              I{pt}
            </text>
          </g>
        );
      })}

      {/* Peak register pressure marker at I3 */}
      <rect x="234" y="72" width="22" height="168" rx="4" fill="var(--warn-soft)" fillOpacity="0.45" />
      <text x="245" y="254" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Peak=3
      </text>

      {intervals.map((iv, idx) => {
        const y = 104 + idx * 28;
        const p = palette[iv.tone];
        return (
          <g key={iv.name}>
            <text x="38" y={y + 12} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {iv.name}
            </text>
            <rect
              x={iv.x1}
              y={y}
              width={iv.x2 - iv.x1}
              height={17}
              rx={5}
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth="1.5"
            />
            <text
              x={(iv.x1 + iv.x2) / 2}
              y={y + 12}
              textAnchor="middle"
              fontSize="9.4"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={p.stroke}
            >
              {iv.reg}
            </text>
          </g>
        );
      })}

      <text x="36" y="274" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        v0 &amp; v3 do not overlap → reuse R0!  v2 &amp; v4 disjoint → reuse R2!
      </text>

      {/* Connector arrow */}
      <line x1="464" y1="166" x2="494" y2="166" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#comp3-ig-arr)" />

      {/* Right Panel: Interference Graph */}
      <rect
        x="500"
        y="44"
        width="318"
        height="244"
        rx="10"
        fill="var(--bg-subtle)"
        stroke="var(--border)"
      />
      <text x="514" y="64" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        INTERFERENCE GRAPH (3-COLORED)
      </text>

      {edges.map(([a, b]) => {
        const na = nodes.find((n) => n.id === a);
        const nb = nodes.find((n) => n.id === b);
        if (!na || !nb) return null;
        return (
          <line
            key={`${a}-${b}`}
            x1={na.x}
            y1={na.y}
            x2={nb.x}
            y2={nb.y}
            stroke="var(--border-strong)"
            strokeWidth="1.7"
          />
        );
      })}

      {nodes.map((n) => {
        const p = palette[n.tone];
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={22} fill={p.fill} stroke={p.stroke} strokeWidth="1.8" />
            <text x={n.x} y={n.y - 2} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {n.id}
            </text>
            <text x={n.x} y={n.y + 11} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={p.stroke}>
              {n.reg}
            </text>
          </g>
        );
      })}

      <text x="659" y="278" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Edge (u, v) iff u is live at definition of v
      </text>
    </svg>
  );
}

export const registerAllocationAndCodegenTopic: Topic = {
  id: 'register-allocation-and-codegen',
  number: '7.2',
  title: 'Register Allocation, ABI Lowering, LTO/BOLT & Codegen',
  summary:
    'Map unbounded virtual registers onto K physical registers via Chaitin–Briggs graph coloring, Linear Scan, and SSA chordal-graph properties; then lower System V AMD64 / AAPCS64 ABIs, ThinLTO, PGO/BOLT binary layout, and DWARF debug tables.',
  status: 'ready',
  sections: [
    {
      id: 'regalloc-coloring-linear-scan-ssa',
      number: '7.2.1',
      title: 'Liveness, Chaitin–Briggs Coloring, Linear Scan & SSA Chordal Graphs',
      depth: 'internals',
      summary:
        'Build interference graphs from backward liveness dataflow, execute Chaitin–Briggs Simplify → Spill → Select with conservative coalescing and rematerialization, and compare Linear Scan JIT speed against SSA chordal coloring.',
      prerequisites: ['Section 7.1.2 (LLVM SelectionDAG, GlobalISel & List Scheduling)'],
      terms: [
        'Live Range & Interference Graph',
        'Chaitin–Briggs Coloring',
        'Conservative Coalescing & Rematerialization',
        'Linear Scan & SSA Chordal Graphs',
      ],
      slides: [
        {
          id: 'liveness-and-interference-graphs',
          title: 'Liveness Analysis & Interference Graphs',
          subtitle:
            'Mapping unbounded Virtual Registers (vregs) onto K Physical Registers (pregs) by tracking overlapping Live Ranges and Register Pressure',
          tag: 'Internals · Graph Formulation',
          fragments: 2,
          takeaway:
            'Two virtual registers (vregs) interfere—and cannot share a physical register (preg)—if one is live at the point where the other is defined.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <InterferenceGraphColorSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Backward Liveness Equations</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A variable is <strong>live</strong> at program point <code>p</code> if its
                      value may be read along some path from <code>p</code> before being redefined:
                      <br />
                      <code>LiveIn[B] = Use[B] ∪ (LiveOut[B] \ Def[B])</code>
                      <br />
                      <code>LiveOut[B] = ⋃ LiveIn[S]</code> across successors <code>S</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why K-Coloring Is NP-Complete
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For an arbitrary Control-Flow Graph (CFG), Chaitin proved any undirected graph
                      can arise as an interference graph—reducing <strong>Register Allocation</strong>{' '}
                      to NP-complete Graph <strong>K-Coloring</strong>, where <strong>K</strong> is
                      the CPU&apos;s available register count (e.g., 14–16 GPRs on x86-64).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Observe a sharp edge-case nuance in the interference definition: we add edge{' '}
                <code>(u, v)</code> when <code>v</code> is defined while <code>u</code> is live,{' '}
                <em>except</em> when the defining instruction is a copy <code>v = mov u</code> and{' '}
                <code>u</code> and <code>v</code> still hold identical values. Treating move-related
                pairs separately enables <strong>coalescing</strong>!
              </p>
              <Callout kind="invariant" title="Register Pressure vs. Coloring">
                Maximum live count at any single point is a <em>lower bound</em> on required
                registers, not always sufficient on general CFGs—even a graph with max pressure 2
                can form an odd cycle or non-chordal bottleneck requiring 3 colors if live ranges
                twist around loop backedges.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Register Allocation via Coloring',
              authors: 'Chaitin, G. J., Auslander, M. A., Chandra, A. K., Cocke, J., Hopkins, M. E., & Markstein, P. W.',
              venue: 'Computer Languages, 6(1)',
              year: 1981,
              note: 'Formulates register allocation as graph K-coloring over liveness interference graphs.',
            },
          ],
          terms: ['Live Range & Interference Graph'],
        },
        {
          id: 'chaitin-briggs-simplify-spill-select',
          title: 'Chaitin–Briggs Coloring: Simplify, Coalesce, Spill & Rematerialize',
          subtitle:
            'How optimistic coloring rescues degree >= K nodes, conservative coalescing avoids K-clique spills, and rematerialization beats stack loads',
          tag: 'Internals · Chaitin–Briggs',
          fragments: 0,
          takeaway:
            'Briggs optimistic coloring delays spill insertion until Select (rescuing nodes whose neighbors share colors), while Briggs/George coalescing merges moves only when colorability stays safe.',
          visual: (
            <Derivation
              title="Chaitin–Briggs Iterated Register Coalescing & Optimistic Coloring"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Simplify (Degree < K Peeling)',
                  tex: '\\deg(v) < K \\implies \\text{push}(v,\\; \\text{Stack}),\\; G \\leftarrow G \\setminus \\{v\\}',
                  note: 'Any non-move-related node with fewer than K neighbors is trivially colorable regardless of what colors its neighbors eventually receive.',
                },
                {
                  label: '2. Conservative Coalescing (Briggs Criterion)',
                  tex: '\\big|\\{w \\in N(u) \\cup N(v) : \\deg(w) \\ge K\\}\\big| < K \\implies \\text{merge}(u, v)',
                  note: 'Only coalesce a MOVE u <- v if the merged node has strictly fewer than K neighbors of significant degree (>= K). George’s rule alternatively checks high-degree neighbors of u already interfere with v.',
                },
                {
                  label: '3. Optimistic Potential Spill (Briggs 1994)',
                  tex: 'v^* = \\arg\\min_{v} \\frac{\\text{SpillCost}(v)}{\\deg(v)}, \\quad \\text{push}(v^*,\\; \\text{Stack})',
                  note: 'When every active node has deg >= K, Chaitin spilled immediately. Briggs instead marks the lowest cost/degree node as a *potential spill* and pushes it—continuing Simplify!',
                },
                {
                  label: '4. Select & Rematerialization',
                  tex: '\\text{color}(v) \\in \\{R_0,\\dots,R_{K-1}\\} \\setminus \\text{colors}(N(v))',
                  note: 'Pop stack in reverse. If neighbors reused colors so |colors(N(v))| < K, v* colors with 0 spills! If 0 colors remain, either spill to stack OR rematerialize cheap constants/addresses (e.g., lea / mov imm) at uses.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>SpillCost</strong> weights uses/defs by estimated execution frequency (e.g.,{' '}
                <code>10^loopDepth</code>), so values inside nested loops are protected while
                outside-loop values or cheap constants absorb any eviction.
              </p>
              <Callout kind="pitfall" title="Spill-Code Blowup & Live-Range Splitting">
                When an actual spill occurs, inserting a stack <code>store</code> after defs and a{' '}
                <code>load</code> before uses replaces one long live range with tiny short-lived
                reload temporaries—requiring another Build/Simplify iteration.{' '}
                <strong>Rematerialization</strong> avoids the stack slot completely when a value is a
                pure constant, global address, or stack-frame offset.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Improvements to Graph Coloring Register Allocation',
              authors: 'Briggs, P., Cooper, K. D., & Torczon, L.',
              venue: 'ACM TOPLAS, 16(3)',
              year: 1994,
              note: 'Introduces optimistic coloring, conservative coalescing criteria, and rematerialization.',
            },
          ],
          terms: ['Chaitin–Briggs Coloring', 'Conservative Coalescing & Rematerialization'],
        },
        {
          id: 'linear-scan-vs-ssa-chordal-coloring',
          title: 'Linear Scan (JITs) vs. LLVM Greedy vs. SSA Chordal Coloring',
          subtitle:
            'Trading quadratic interference graphs for O(V log V) active-interval sweeps in Just-In-Time (JIT) engines, and why Static Single Assignment (SSA) dominance turns graphs chordal',
          tag: 'Internals · Allocator Taxonomy',
          fragments: 0,
          takeaway:
            'Linear Scan trades ~5–10% spill overhead for O(V log V) JIT compile speed, whereas Static Single Assignment (SSA) programs yield chordal interference graphs where max clique equals chromatic number in polynomial time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Allocator Compile-Time Complexity & Typical Spill-Reduction Profile"
                defaultScale="linear"
                items={[
                  {
                    label: 'Linear Scan (Poletto & Sarkar 1999)',
                    sublabel: 'O(V log V) sorted interval sweep · V8 Sparkplug/Maglev & Cranelift Fast',
                    value: 15,
                    displayValue: '1x compile · JIT fast',
                    tone: 'ok',
                  },
                  {
                    label: 'LLVM RegAllocGreedy (Priority Split + Evict)',
                    sublabel: 'Live-interval queue by spill weight + region/hole splitting (-O2/-O3)',
                    value: 52,
                    displayValue: '~3.5x · top codegen',
                    tone: 'accent',
                  },
                  {
                    label: 'Chaitin–Briggs Iterated Graph Coloring',
                    sublabel: 'O(V^2) bitmatrix interference graph + Simplify/Spill loop (GCC IRA / classical)',
                    value: 80,
                    displayValue: '~5–8x · strong coalescing',
                    tone: 'purple',
                  },
                  {
                    label: 'SSA Chordal Coloring (Hack et al. 2006)',
                    sublabel:
                      'Decouples Belady MIN (furthest-next-use) spilling (max clique <= K) from poly-time coloring',
                    value: 62,
                    displayValue: 'Poly-time optimal coloring',
                    tone: 'teal',
                  },
                ]}
                footnote="Relative compile-time cost bars illustrate scaling order (O(V log V) vs. O(V^2) interference graphs), not a single fixed benchmark."
              />
              <Callout kind="research" title="Why SSA Interference Graphs Are Chordal (Hack, Grund & Goos 2006)">
                In <strong>Static Single Assignment (SSA)</strong> form, every variable&apos;s live
                range is a connected subtree of the dominator tree. Intersection graphs of subtrees
                of a tree are mathematically <strong>chordal graphs</strong> (no induced cycle of
                length &ge; 4)! On a chordal graph, a reverse dominance pre-order gives a{' '}
                <em>Simplicial Elimination Ordering</em> where coloring takes polynomial time and
                never fails once max clique &omega;(G) &le; K—splitting spilling cleanly from
                coloring before &phi;-destruction!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                In <strong>Linear Scan</strong>, the allocator orders basic blocks linearly (typically
                reverse postorder), summarizes each virtual register as <code>[start, end]</code>{' '}
                intervals (or split segments with lifetime holes), and maintains an active heap of
                at most <code>K</code> live intervals sorted by endpoint—spilling whichever active
                interval ends furthest in the future (or lowest spill weight).
              </p>
              <p>
                Meanwhile, LLVM&apos;s <strong>Greedy Register Allocator</strong> abandons the
                monolithic Chaitin–Briggs interference matrix: it allocates highest-priority
                (longest/hottest) live ranges first, uses <em>eviction chains</em> to bump colder
                ranges, and performs <em>live-range splitting</em> into register-free gaps around
                calls or loops.
              </p>
            </>
          ),
          references: [
            {
              label: 'Linear Scan Register Allocation',
              authors: 'Poletto, M. & Sarkar, V.',
              venue: 'ACM TOPLAS, 21(5)',
              year: 1999,
              note: 'Establishes the O(V log V) active-interval scan used in JIT compilers.',
            },
            {
              label: 'Register Allocation for Programs in SSA-Form',
              authors: 'Hack, S., Grund, D., & Goos, G.',
              venue: 'Compiler Construction (CC), Springer LNCS',
              year: 2006,
              note: 'Proves SSA interference graphs are chordal, decoupling spilling from polynomial-time coloring.',
            },
          ],
          terms: ['Linear Scan & SSA Chordal Graphs'],
        },
        {
          id: 'check-regalloc-algorithms',
          title: 'Diagnostic Check: Briggs Optimistic Coloring vs. SSA Chordal Property',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Briggs optimistic coloring defers spill decisions to Select so shared neighbor colors rescue degree >= K nodes; SSA chordal graphs ensure coloring succeeds whenever max live count <= K.',
          visual: (
            <CheckQuestion
              scenario="An interference graph is a 4-node cycle C4 (v0-v1-v2-v3-v0) with K = 2 physical registers {R0, R1}, and every node has degree 2."
              prompt="Why does Briggs (1994) color C4 with zero spills while Chaitin (1981) spills, and why can this C4 cycle never occur inside pure SSA before phi-destruction?"
              options={[
                {
                  id: 'a',
                  label: 'Chaitin spills because C4 has a K3 clique; SSA eliminates cycles by forcing Linear Scan',
                  detail: 'Four-cycles contain triangles that violate K = 2 and require interval sorting.',
                },
                {
                  id: 'b',
                  label: 'Briggs coalesces all four nodes into one register; SSA requires at least three colors',
                  detail: 'Conservative coalescing merges adjacent nodes whenever degree equals K.',
                },
                {
                  id: 'c',
                  label: 'Chaitin spills due to rematerialization limits; SSA turns C4 into a non-chordal tree',
                  detail: 'Pessimistic allocators refuse constants inside cyclic loops when K is even.',
                },
                {
                  id: 'd',
                  label: 'Briggs pushes v0 optimistically and v1,v2 share one color; SSA graphs are chordal (no C4)',
                  detail: 'Dominator subtrees forbid chordless 4-cycles, so max pressure 2 guarantees 2-coloring.',
                },
              ]}
              correctId="d"
              explanation="In C4 with K=2, every node has degree 2 >= K, so pessimistic Chaitin immediately spills a node. Briggs pushes v0 as a potential spill, simplifies v1, v2, v3, and at Select discovers v1 and v2 both got R1—leaving R0 free for v0! Moreover, Hack et al. (2006) showed pure SSA live ranges are subtrees of the dominator tree, whose intersection graph is chordal and therefore can never contain a chordless C4."
            />
          ),
          notes: (
            <p>
              You will test this exact <code>C4</code> diamond preset hands-on in the interactive{' '}
              <code>GraphColorRegAllocLab</code> at the end of Section 7.2.2!
            </p>
          ),
        },
      ],
    },
    {
      id: 'abi-thinlto-bolt-dwarf-and-lab',
      number: '7.2.2',
      title: 'Target ABIs, ThinLTO, PGO/BOLT, DWARF & Graph-Coloring Lab',
      depth: 'sota',
      summary:
        'Lower System V AMD64 / ARM64 AAPCS64 Application Binary Interfaces (ABIs) and Tail-Call Optimization (TCO), scale interprocedural codegen with ThinLTO and PGO/BOLT binary layout, preserve DWARF unwind tables, and master Chaitin–Briggs in the interactive POE lab.',
      prerequisites: ['Section 7.2.1 (Chaitin–Briggs Coloring, Linear Scan & SSA Chordal Graphs)'],
      terms: [
        'System V AMD64 / AAPCS64 ABI',
        'Tail-Call Optimization (TCO)',
        'ThinLTO',
        'PGO & BOLT (LBR Layout)',
        'DWARF & CFI Unwind Tables',
      ],
      slides: [
        {
          id: 'abi-lowering-sysv-aapcs64-tailcall',
          title: 'Target ABI Lowering: System V AMD64, AAPCS64 & Tail-Call Optimization',
          subtitle:
            'Caller-saved vs. callee-saved register classes under an Application Binary Interface (ABI), the 128-byte Red Zone, ARM Architecture Procedure Call Standard (AAPCS64), and Tail-Call Optimization (TCO)',
          tag: 'SOTA · ABI & Frame Lowering',
          fragments: 2,
          takeaway:
            'Register Allocation (RA) pre-colors ABI argument/return physical registers and weighs caller-saved clobbering against callee-saved prologue/epilogue push-pop costs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="System V AMD64 ABI Lowering: Caller/Callee-Saved vs. Leaf Red Zone vs. Tail Call"
                filename="abi_lowering.asm"
                language="nasm"
                code={`; Non-leaf callee: arg0=rdi, arg1=rsi, ret=rax
sum_via_helper:
  push rbx              ; save callee-saved rbx (aligns rsp to 16B!)
  mov  rbx, rsi         ; keep arg1 live across call in callee-saved rbx
  call helper           ; clobbers caller-saved rax,rcx,rdx,rsi,rdi,r8..r11
  add  rax, rbx         ; rax = helper(rdi) + saved rbx
  pop  rbx              ; restore caller's rbx
  ret

; Leaf function using 128B Red Zone (no rsp adjustment needed):
leaf_scratch:
  mov  [rsp - 8], rdi   ; safe below rsp (no signals/calls clobber Red Zone)
  lea  rax, [rdi + 42]
  ret

; Tail-Call Optimization (TCO): sibling call in tail position
dispatch_tail:
  mov  rdi, [rdi + 8]   ; set up arg0 in rdi (same stack frame!)
  jmp  target_fn        ; reuse caller's return address; 0 stack growth`}
                steps={[
                  {
                    title: '16-Byte Stack Alignment & Callee-Saved Save',
                    lines: [3, 4, 7],
                    tag: 'SysV AMD64',
                    explanation:
                      'Upon `call`, the CPU pushes an 8-byte return address, leaving RSP 8 mod 16. Pushing one 8-byte callee-saved register (`rbx`) restores the mandatory 16-byte alignment before the nested `call` (needed for aligned SSE/AVX spills).',
                  },
                  {
                    title: 'Pre-Coloring & Call Clobbering',
                    lines: [5, 6],
                    tag: 'RA Interference',
                    explanation:
                      'Calling `helper` inserts implicit physical-register interference edges between every variable live across the call and all caller-saved registers (`rax, rcx, rdx, rsi, rdi, r8–r11`). Placing `arg1` in `rbx` avoids a stack spill.',
                  },
                  {
                    title: '128-Byte Red Zone (Leaf Functions)',
                    lines: [11, 12, 13],
                    tag: 'Leaf Optimization',
                    explanation:
                      'System V AMD64 guarantees 128 bytes below RSP are untouched by OS signal handlers—letting leaf functions stash locals at `[rsp - 8]` without `sub rsp, N` / `add rsp, N`. (AAPCS64 and Win64 lack a Red Zone!).',
                  },
                  {
                    title: 'Tail-Call Optimization (TCO)',
                    lines: [17, 18],
                    tag: 'Sibling jmp',
                    explanation:
                      'When the return value of `target_fn` is returned directly and no local stack pointers escape (and callee-saved regs are already restored), lowering `call + ret` to `jmp` enables unbounded tail recursion in O(1) stack space.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">System V AMD64 vs. ARM64 AAPCS64</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>SysV AMD64:</strong> passes 6 integer args in{' '}
                      <code>rdi, rsi, rdx, rcx, r8, r9</code>, 8 floats in <code>xmm0–xmm7</code>;
                      callee-saved = <code>rbx, rbp, r12–r15</code>. <strong>AAPCS64:</strong>{' '}
                      passes 8 args in <code>x0–x7</code> + <code>v0–v7</code>, uses link register{' '}
                      <code>x30</code> (no memory return-push on leaf calls!), callee-saved ={' '}
                      <code>x19–x28</code>, frame pointer <code>x29</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Shrink-Wrapping (Lazy Prologue Saves)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If an early-exit fast path (<code>if (err) return -1;</code>) never touches{' '}
                      <code>rbx</code>, <strong>shrink-wrapping</strong> sinks{' '}
                      <code>push rbx / pop rbx</code> down into the cold slow-path block so fast
                      returns pay zero stack-save overhead.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Register Allocation encodes ABI rules directly in the interference graph:
                parameter virtual registers are <em>pre-colored</em> to physical registers{' '}
                <code>rdi, rsi, ...</code> (or <code>x0, x1, ...</code>), and every{' '}
                <code>call</code> instruction acts as a barrier interfering with all caller-saved
                physical registers!
              </p>
              <Callout kind="pitfall" title="When Tail-Call Optimization Fails Silently">
                Even in tail position, compilers must abort TCO if a local stack address{' '}
                <code>&amp;buf</code> is passed to the callee, if C++ non-trivial destructors run
                after the call, or if caller/callee argument slots overflow onto stack frames with
                mismatched sizes.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'System V Application Binary Interface: AMD64 Architecture Processor Supplement',
              authors: 'Matz, M., Hubička, J., Jaeger, A., & Mitchell, M.',
              venue: 'x86-64 psABI Specification',
              year: 2018,
              note: 'Defines register calling conventions, 16-byte stack alignment, and the 128-byte Red Zone.',
            },
            {
              label: 'Procedure Call Standard for the Arm 64-bit Architecture (AAPCS64)',
              authors: 'Arm Limited',
              venue: 'Arm ABI Documentation',
              year: 2023,
              note: 'Specifies x0–x7 argument passing, x19–x28 callee-saved registers, and x29/x30 frame/link registers.',
            },
          ],
          terms: ['System V AMD64 / AAPCS64 ABI', 'Tail-Call Optimization (TCO)'],
        },
        {
          id: 'thinlto-pgo-bolt-and-dwarf',
          title: 'Whole-Program Scaling: ThinLTO, PGO, BOLT & DWARF Preservation',
          subtitle:
            'Cross-module inlining via Thin Link-Time Optimization (ThinLTO), hardware Last Branch Record (LBR) Profile-Guided Optimization (PGO) & Binary Optimization and Layout Tool (BOLT) for Instruction Cache (I-cache) / Instruction Translation Lookaside Buffer (iTLB) locality, and Debugging With Attributed Record Formats (DWARF) Call Frame Information (CFI)',
          tag: 'SOTA · Link-Time & Post-Link Codegen',
          fragments: 0,
          takeaway:
            'ThinLTO scales cross-module inlining across cores using compact bitcode summaries, BOLT reorders linked binaries via hardware LBR samples to cut I-cache/iTLB misses, and DWARF + CFI keep debuggers and stack unwinders exact.',
          visual: (
            <SequenceDiagram
              title="End-to-End SOTA Release Pipeline: ThinLTO → Linker → PGO/BOLT → DWARF/CFI"
              actors={[
                { id: 'fe', label: 'Parallel Frontends', sublabel: 'clang -flto=thin' },
                { id: 'thin', label: 'ThinLTO Indexer', sublabel: 'Global Summary' },
                { id: 'be', label: 'Parallel Backends', sublabel: 'ISel + RegAlloc' },
                { id: 'bolt', label: 'Linker + BOLT', sublabel: 'LBR + DWARF/CFI' },
              ]}
              steps={[
                {
                  from: 'fe',
                  to: 'thin',
                  label: 'Emit Bitcode + Compact Module Summaries',
                  detail:
                    'Each translation unit emits LLVM bitcode plus a tiny function/call-graph summary (instruction counts, hotness, refs)—never loading all ASTs/IRs into one process like monolithic Full LTO.',
                  cost: 'O(N) parallel',
                },
                {
                  from: 'thin',
                  to: 'be',
                  label: 'Compute Cross-Module Import Lists',
                  detail:
                    'ThinLTO performs a fast global whole-program index merge, deciding which hot cross-file functions to import into each worker without serializing full IR optimization.',
                  cost: 'Seconds, low RAM',
                },
                {
                  from: 'be',
                  to: 'bolt',
                  label: 'Parallel Middle-End + Backend + PGO Weights',
                  detail:
                    'Workers import hot callees, run SSA inlining + ISel + RegAlloc + DWARF variable-location tracking in parallel, and emit ELF objects + `.eh_frame` Call Frame Information (CFI) for linking.',
                  cost: 'Multi-core scale',
                },
                {
                  from: 'bolt',
                  to: 'bolt',
                  label: 'BOLT Post-Link LBR Reordering & DWARF/CFI Rewrite',
                  detail:
                    'Sampling hardware Last Branch Record (LBR) traces (`perf`) on the linked binary, BOLT disassembles functions, splits hot vs. cold basic blocks across 2 MB / 4 KB pages to slash I-cache & iTLB misses, and updates DWARF `DW_AT_location` + `.eh_frame` CFI offsets!',
                  cost: 'I-cache + iTLB win',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why run <strong>BOLT</strong> <em>after</em> linking even if the compiler already ran
                compile-time <strong>PGO</strong>? At compile time, the compiler does not yet know
                final linker function order across static archives or exact branch-predictor /
                4 KB / 2 MB <strong>Instruction Translation Lookaside Buffer (iTLB)</strong> page
                boundaries. Hardware <strong>LBR</strong> sampling captures exact taken/not-taken
                branches in production with negligible overhead.
              </p>
              <Callout kind="production" title="Production ThinLTO + PGO + BOLT CLI Workflow">
                Build with relocations preserved so BOLT can rewrite linked binaries:{' '}
                <code>
                  clang++ -O3 -flto=thin -fprofile-use=prof.data -fuse-ld=lld -Wl,--emit-relocs
                  app.cc -o app
                </code>
                , sample hardware LBR branches via{' '}
                <code>perf record -e branches:u -j any,u -o perf.data -- ./app</code>, convert
                traces with <code>perf2bolt -p perf.data -o perf.fdata ./app</code>, and emit the
                reordered binary using{' '}
                <code>
                  llvm-bolt ./app -o ./app.bolt -data=perf.fdata -reorder-blocks=ext-tsp
                  -reorder-functions=hfsort -split-functions
                </code>
                .
              </Callout>
              <Callout kind="invariant" title="DWARF Debug & CFI Unwind Preservation">
                Aggressive register reuse, rematerialization, tail calls, and BOLT hot/cold block
                splitting scatter a variable&apos;s lifetime across multiple registers and stack
                offsets. Backends emit <strong>DWARF</strong> (Debugging With Attributed Record
                Formats) location lists (<code>DW_AT_location</code> range tables) and{' '}
                <code>.eh_frame</code> <strong>Call Frame Information (CFI)</strong> directives (
                <code>.cfi_offset</code>, <code>.cfi_def_cfa_offset</code>) at every PC range so{' '}
                <code>gdb</code>, C++ exceptions, and stack profilers never corrupt unwinds.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'ThinLTO: Scalable and Incremental LTO',
              authors: 'Johnson, T., Amini, M., & Li, X. D.',
              venue: 'IEEE/ACM CGO',
              year: 2017,
              note: 'Introduces summary-based parallel link-time optimization avoiding monolithic Full LTO bottlenecks.',
            },
            {
              label: 'BOLT: A Practical Binary Optimizer for Data Centers and Beyond',
              authors: 'Panchenko, M., Auler, R., Nell, B., & Ottoni, G.',
              venue: 'IEEE/ACM CGO',
              year: 2019,
              note: 'Demonstrates LBR-guided post-link hot/cold code splitting and automatic DWARF/CFI table rewriting.',
            },
            {
              label: 'DWARF Debugging Information Format Standard, Version 5',
              authors: 'DWARF Standards Committee',
              venue: 'dwarfstd.org',
              year: 2017,
              note: 'Defines location lists and Call Frame Information (CFI) for optimized machine code.',
            },
          ],
          terms: ['ThinLTO', 'PGO & BOLT (LBR Layout)', 'DWARF & CFI Unwind Tables'],
        },
        {
          id: 'graph-color-regalloc-lab',
          title: 'Interactive Lab: Chaitin–Briggs Graph Coloring, Coalescing & Rematerialization',
          subtitle:
            'Predict → Observe → Explain (POE) across Simplify peeling, Briggs optimistic coloring on C4, conservative coalescing, and rematerialization',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Stepping through Simplify, Briggs optimistic potential spills, conservative coalescing checks, and rematerialization reveals how graph-coloring allocators pack overlapping live ranges into K registers.',
          visual: <GraphColorRegAllocLab />,
          notes: (
            <p>
              Begin every preset at <strong>Step 0 (0. Predict)</strong> before stepping: verify why
              degree &lt; K peeling unravels a high-degree hub (Preset 1), how Briggs optimistic
              coloring rescues a uniform <code>C4</code> cycle at <code>K=2</code> (Preset 2), why
              conservative coalescing refuses a <code>K4</code>-creating move (Preset 3), and how
              rematerialization avoids stack traffic on pure constants (Preset 4).
            </p>
          ),
        },
        {
          id: 'check-backend-abi-lto-synthesis',
          title: 'Diagnostic Check: ABI Lowering, ThinLTO, BOLT & DWARF CFI',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Variables live across calls rely on callee-saved registers, ThinLTO scales cross-module inlining via summaries, and BOLT updates DWARF/CFI metadata after hot/cold binary reordering.',
          visual: (
            <CheckQuestion
              scenario="A hot C++ function on Linux x86-64 (System V AMD64 ABI) keeps `user_id` live across a `call verify_token`, then runs in production compiled with ThinLTO and post-link BOLT LBR layout."
              prompt="Which combination correctly explains how the backend allocates `user_id` across the call and keeps C++ exception unwinding valid after BOLT splits blocks?"
              options={[
                {
                  id: 'a',
                  label: 'Place `user_id` in caller-saved `r10`, and let BOLT discard `.eh_frame` tables safely',
                  detail: 'Hardware call instructions preserve `r10` while BOLT reuses static stack frames.',
                },
                {
                  id: 'b',
                  label: 'Store `user_id` in the 128B Red Zone across calls, and freeze ThinLTO summaries',
                  detail: 'Red Zone bytes remain intact across nested calls and signal deliveries.',
                },
                {
                  id: 'c',
                  label: 'Assign `user_id` to callee-saved `rbx`/`r12`, and rewrite DWARF + `.eh_frame` CFI ranges',
                  detail: 'Callee-saved registers survive `call`, and BOLT updates CFI for split hot/cold PCs.',
                },
                {
                  id: 'd',
                  label: 'Convert the call to a Tail-Call `jmp` before `user_id` is added, skipping CFI updates',
                  detail: 'Sibling jumps keep the current frame live so caller variables stay in `rdi`.',
                },
              ]}
              correctId="c"
              explanation="Under the System V AMD64 ABI, `call verify_token` can clobber all caller-saved registers (`rax, rcx, rdx, rsi, rdi, r8–r11`) and overwrites the Red Zone below RSP—so keeping `user_id` in a register across the call requires a callee-saved register like `rbx` or `r12` (pushed/popped in the prologue/epilogue). When BOLT splits hot and cold basic blocks post-link using LBR profiles, it must also rewrite DWARF location lists and `.eh_frame` Call Frame Information (CFI) so stack unwinding and debugging match the new PC addresses."
            />
          ),
          notes: (
            <p>
              With Instruction Selection, Scheduling, Register Allocation, ABI Lowering, ThinLTO,
              and BOLT in place, you have the complete AOT native backend needed for Chapter 8
              (Object Linking, Exceptions &amp; Coroutines), Chapter 9 (E-Graphs &amp; Formal
              Verification), Chapter 10 (Tiered JITs &amp; Concurrent GC), and Chapter 11
              (MLIR/Triton/Wasm).
            </p>
          ),
        },
      ],
    },
  ],
};
