import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { SeparationLogicFrameLab } from './labs/SeparationLogicFrameLab';

function AbaVsGhostTokenSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Lock-free Treiber stack ABA address reuse bug versus Iris monotonic ghost epoch invariant"
    >
      <rect x="12" y="8" width="796" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Subtle Concurrency Trap: Lock-Free Treiber Stack ABA Bug vs. Iris Ghost Epoch Protocol
      </text>

      {/* Left: Physical ABA Bug */}
      <rect x="26" y="46" width="380" height="152" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="42" y="66" fontSize="10" fontWeight="700" fill="var(--danger)">
        A. Physical Pointer Equality Passes (Corrupts Stack!)
      </text>
      <text x="42" y="86" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        1. T1 reads head = A (0x100), next = B (0x200), preempted
      </text>
      <text x="42" y="105" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        2. T2 pops A, pops B, free(A), alloc() reuses 0x100 = A!
      </text>
      <text x="42" y="124" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        3. T2 pushes new A (next = C) -&gt; head == 0x100 again!
      </text>
      <rect x="42" y="138" width="348" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="216" y="158" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        T1 CAS(&amp;head, 0x100, 0x200) SUCCEEDS!
      </text>
      <text x="216" y="174" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Sets head = freed node B (0x200) -&gt; Use-After-Free &amp; lost C!
      </text>

      {/* Right: Iris Ghost Epoch + Tagged / Hazard Proof */}
      <rect x="418" y="46" width="376" height="152" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="66" fontSize="10" fontWeight="700" fill="var(--ok)">
        B. Iris Ghost State &amp; Monotonic Epoch / Hazard Token
      </text>
      <text x="434" y="86" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Inv(head): ∃ (tag, ptr). head ↦ (ptr, tag) * own γ (• tag)
      </text>
      <text x="434" y="105" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Each pop/push increments monotone PCM tag: t0 &lt; t1 &lt; t2
      </text>
      <text x="434" y="124" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Or Hazard Ptr: T1 holds persistent ghost witness (ptr ↦ _)
      </text>
      <rect x="434" y="138" width="344" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="606" y="158" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        T1 Proof Blocked Unless Tag Matches OR Reclaim Waits
      </text>
      <text x="606" y="174" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Iris rejects unguarded free(A) while T1 holds hazard snapshot!
      </text>
    </svg>
  );
}

const VERUS_SLAB_RUST = `// Verus (SMT + Linear Ghost Types in Rust): Verified Slab Chunk Split
verus! {
  pub struct SlabChunk { pub ptr: *mut u8, pub tracked perm: PointsToRaw }

  pub fn slab_alloc(free_list: &mut Vec<SlabChunk>) -> (res: Option<SlabChunk>)
    ensures match res {
      Some(c) => c.perm.is_range(c.ptr as int, 64) && c.perm.provenance() == c.ptr@.provenance,
      None    => old(free_list).len() == 0,
    }
  {
    free_list.pop()  // Moves linear tracked PointsToRaw token out of Vec!
  }
}`;

export const concurrentIrisAndProductionVerifyTopic: Topic = {
  id: 'concurrent-iris-production-verify',
  number: '5.2',
  title: 'Footprint Bugs, RustBelt/Verus SOTA & Production CI',
  summary:
    'Analyze how Separation Logic and Iris catch Use-After-Free (UAF), double-free, data races, and lock-free ABA bugs; explore 2024–2026 SOTA (Iris, RustBelt, Tree Borrows, Verus, RefinedC, Meta Infer Pulse); and verify allocators and run Infer in CI.',
  status: 'ready',
  sections: [
    {
      id: 'uaf-aba-datarace-footprints',
      number: '5.2.1',
      title: 'UAF, Double-Free, Data Races & Lock-Free ABA vs. Ghost Invariants',
      depth: 'internals',
      summary:
        'Trace how linear heaplet ownership eliminates Use-After-Free (UAF), double-free, and data races by construction, and why subtle lock-free ABA pointer reuse requires Iris monotonic ghost protocols or hazard-pointer tokens.',
      prerequisites: ['Topic 5.1 (Separation Logic, Fractional Permissions & Iris Ghost State)'],
      terms: [
        'Use-After-Free (UAF)',
        'Double-Free',
        'Data Race',
        'ABA Problem',
        'Hazard Pointer Token',
        'Authoritative Ghost State',
      ],
      slides: [
        {
          id: 'uaf-double-free-race-trace',
          title: 'Memory-Safety Bugs as Missing Ownership Tokens',
          subtitle: 'Why Use-After-Free (UAF), double-free, and data races fail proof obligations before a single line executes',
          tag: 'Advanced Concepts · Footprint Bugs',
          fragments: 0,
          takeaway:
            'Because `free(p)` permanently consumes `p ↦ _`, any subsequent dereference (UAF) or `free(p)` (double-free) fails with a missing token; data races fail because two threads cannot both possess writable `π = 1` ownership.',
          visual: (
            <StateTrace
              title="Separation Logic Ownership Trace Across Three Classic Memory-Safety Failures"
              columns={['Bug Class', 'Heaplet Obligation & Fault', 'Why Static Proof Rejects It']}
              steps={[
                {
                  label: '1. Use-After-Free (UAF)',
                  summary: '`free(p); return *p;` fails immediately after `free(p)` consumes `p ↦ v` into `emp`.',
                  status: 'fault',
                  state: {
                    'Pre free(p)': 'p ↦ 42',
                    'Post free(p)': 'emp (token destroyed)',
                    'Dereference *p': 'FAIL: requires p ↦ _, have emp!',
                  },
                },
                {
                  label: '2. Double-Free',
                  summary: 'Two aliases or error paths invoke `free(p)` twice; linear `*` forbids duplicating `p ↦ _`.',
                  status: 'fault',
                  state: {
                    'First free(p)': 'consumes p ↦ _ → emp',
                    'Second free(p)': 'FAIL: emp ⊬ p ↦ _',
                    'Allocator safety': 'Freelist invariant preserved!',
                  },
                },
                {
                  label: '3. Unsynchronized Data Race',
                  summary: 'Thread T1 writes `*x := 1` while T2 reads `*x` concurrently without a mutex or split.',
                  status: 'fault',
                  state: {
                    'T1 write *x := 1': 'demands x ↦[1.0] _',
                    'T2 read *x': 'demands x ↦[π>0] _',
                    'Disjoint split': 'FAIL: 1.0 + π > 1.0 impossible!',
                  },
                },
                {
                  label: '4. Verified Safe Access',
                  summary: 'Mutex or read-only fork cleanly partitions permissions so every dereference owns its footprint.',
                  status: 'ok',
                  state: {
                    'Read fork': '0.5 + 0.5 ≤ 1.0 (parallel reads OK)',
                    'Lock write': 'lock(m) grants π = 1.0 exclusively',
                    'Runtime UB': '0 UAF, 0 Double-Free, 0 Data Races',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Contrast this with AddressSanitizer (ASan) or Valgrind: dynamic sanitizers only catch a UAF if a
                specific test input hits the bad branch and the freed slot has not yet been reallocated. Separation Logic
                makes the <strong>absence of UAF and data races</strong> an algebraic invariant across all paths!
              </p>
            </>
          ),
          terms: ['Use-After-Free (UAF)', 'Double-Free', 'Data Race'],
        },
        {
          id: 'aba-lock-free-and-ghost-state',
          title: 'The Lock-Free ABA Trap & How Iris Ghost State Blocks It',
          subtitle: 'Why naive pointer equality in Compare-and-Swap (CAS) breaks under memory reuse—and how monotonic ghost epochs catch it',
          tag: 'Deep Trade-Offs · Lock-Free Concurrency',
          fragments: 2,
          takeaway:
            'Physical pointer equality `head == 0x100` cannot distinguish an old node from a reallocated node at the same address; Iris ghost protocols force either monotonic version tags or hazard-pointer protection before `free()`.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AbaVsGhostTokenSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Naive Heaplet Invariants Fail on ABA</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If Thread 1 tries to verify <code>CAS(&amp;head, A, B)</code> assuming{' '}
                      <code>A</code>&rsquo;s <code>next</code> pointer is still <code>B</code>, Iris demands proof
                      that <code>A</code> was <em>not freed and reallocated</em> between T1&rsquo;s read and CAS.
                      Without a tag or reclamation guard, T1 simply cannot discharge the CAS proof obligation!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Two Verified Fixes in Iris / Verus</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      (a) <strong>Tagged 128-bit CAS</strong> coupled with a monotonic ghost counter{' '}
                      <MathFormula tex="\text{own}\;\gamma\;(\bullet\, t)" />: any push/pop advances{' '}
                      <MathFormula tex="t" />, so stale tag <MathFormula tex="t_0 < t_2" /> fails CAS. (b){' '}
                      <strong>Hazard Pointers / Epoch Reclamation</strong>: registering <code>A</code> in a hazard slot
                      transfers a fractional ghost permission preventing <code>free(A)</code> until T1 unpublishes!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Jung et al. formalized both lock-free reclamation protocols (Hazard Pointers and Read-Copy-Update / RCU)
                in Iris—showing how ghost-state <strong>one-shot tokens</strong> and{' '}
                <strong>monotone auth/frag PCMs</strong> give machine-checked proofs for subtle lock-free algorithms!
              </p>
            </>
          ),
          terms: ['ABA Problem', 'Hazard Pointer Token', 'Authoritative Ghost State'],
          references: [
            {
              label: 'Hazards, Epochs, and RCU: Modular Verification of Safe Memory Reclamation in Iris',
              authors: 'Jaehwang Jung, Janggun Lee, Jaemin Choi, Jaewoo Kim, Sungho Park, Jeehoon Kang',
              venue: 'ACM PLDI',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-aba-ghost-invariant',
          title: 'Diagnostic Check: Lock-Free ABA & Ghost Ownership',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Treiber stack ABA occurs because reusing an address breaks the logical identity between reads and CAS; monotonic tags or hazard-pointer ghost permissions prevent premature reclamation.',
          visual: (
            <CheckQuestion
              scenario="A lock-free Treiber stack in C stores 64-bit node pointers `head` without version tags and immediately calls `free(node)` inside `pop()`. During an Iris proof attempt, Thread T1 reads `old = head; next = old->next;` before executing `CAS(&head, old, next)`."
              prompt="At which proof step does Iris reject the naive implementation, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Iris rejects `pop()` because freeing `old` requires full `π = 1` ownership, OR rejects T1’s read of `old->next` because T1 holds no persistent witness preventing concurrent `free(old)` (ABA / UAF)',
                  detail: 'Without hazard pointers or epoch grace periods, T1 cannot prove old stays allocated until CAS or that CAS sees the same logical node.',
                },
                {
                  id: 'b',
                  label: 'Iris accepts the naive stack because CAS is an atomic hardware instruction',
                  detail: 'Hardware atomicity of CAS does not prevent logical ABA address reuse or freeing an address another thread still dereferences.',
                },
                {
                  id: 'c',
                  label: 'Adding `volatile` to `head` satisfies Iris’s fractional permission invariant automatically',
                  detail: 'C `volatile` does not provide atomic ordering or memory-reclamation ownership.',
                },
                {
                  id: 'd',
                  label: 'Iris rejects `CAS` because Separation Logic cannot reason about shared mutable pointers at all',
                  detail: 'Concurrent Separation Logic and Iris specifically handle shared atomics via invariants and ghost state.',
                },
              ]}
              correctId="a"
              explanation="In Concurrent Separation Logic / Iris, dereferencing `old->next` and surviving until `CAS(&head, old, next)` requires either (1) a hazard-pointer / epoch ghost invariant blocking `free(old)` while T1 reads it, or (2) a monotonic generation tag on `head` with type-stable memory so a stale `old` cannot silently match a reallocated node."
            />
          ),
          notes: (
            <>
              <p>
                Real systems bugs in lock-free queues almost always live at the boundary between{' '}
                <em>CAS linearization</em> and <em>memory reclamation</em>—which is why Iris proofs force you to specify
                both together.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-iris-rustbelt-verus-pulse',
      number: '5.2.2',
      title: '2024–2026 SOTA: Iris, RustBelt, Tree Borrows, Verus, RefinedC & Pulse',
      depth: 'sota',
      summary:
        'Survey the modern verification ecosystem built on Separation Logic: RustBelt & Tree Borrows formalizing Rust unsafe code in Iris/Rocq, Verus combining linear ghost types with Z3 SMT for systems Rust, RefinedC, and Meta Infer Pulse.',
      prerequisites: ['Section 5.2.1 (Footprint Bugs & Ghost-State Invariants)'],
      terms: [
        'RustBelt',
        'Tree Borrows',
        'Verus',
        'RefinedC',
        'Meta Infer Pulse',
        'Incorrectness Separation Logic (ISL)',
      ],
      slides: [
        {
          id: 'rustbelt-tree-borrows-verus-sota',
          title: '2024–2026 SOTA: RustBelt, Tree Borrows, Verus, RefinedC & Infer Pulse',
          subtitle: 'From manual Coq/Rocq Iris proofs of Rust’s standard library to automated SMT-backed linear Rust verification and bug-finding',
          tag: 'State of the Art (2024–2026)',
          fragments: 2,
          takeaway:
            'Separation Logic now spans the entire spectrum: foundational soundness in Iris/Rocq (`RustBelt`, `Tree Borrows`), high-automation systems verification (`Verus`, `RefinedC`), and zero-annotation CI bug finding (`Meta Infer Pulse`).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Separation Logic Verification Landscape: Automation vs. Foundational Assurance"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Meta Infer Pulse (ISL)',
                    sublabel: 'Under-approx bug finder; zero annotations, low false positives in CI',
                    value: 95,
                    displayValue: 'Max Automation (Bug-Finding)',
                    tone: 'teal',
                  },
                  {
                    label: 'Verus (Rust + Ghost + Z3)',
                    sublabel: 'Linear tracked ghost tokens + Z3 SMT; verifies OS/storage Rust',
                    value: 72,
                    displayValue: 'High Automation (SMT Proof)',
                    tone: 'ok',
                  },
                  {
                    label: 'RefinedC (C + Iris/Rocq)',
                    sublabel: 'Ownership + refinement types compiled to automated Rocq/Iris tactics',
                    value: 58,
                    displayValue: 'Semi-Auto + Rocq Kernel',
                    tone: 'accent',
                  },
                  {
                    label: 'Iris / RustBelt / Tree Borrows',
                    sublabel: 'Foundational semantic models of Rust unsafe libs & aliasing in Rocq',
                    value: 30,
                    displayValue: 'Max Assurance (Rocq Kernel)',
                    tone: 'warn',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. RustBelt &amp; Tree Borrows (PLDI 2025)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>RustBelt</strong> (POPL 2018) used Iris in Rocq/Coq to prove that Rust&rsquo;s{' '}
                      <code>unsafe</code> primitives (<code>Mutex&lt;T&gt;</code>, <code>Arc&lt;T&gt;</code>,{' '}
                      <code>RefCell&lt;T&gt;</code>) preserve type safety. Extending this line,{' '}
                      <strong>Tree Borrows</strong> (Villani, Hostettler, Dreyer, Jung — <strong>PLDI 2025</strong>)
                      formalized Rust&rsquo;s next-generation aliasing semantics in Coq/Rocq, fixing two-phase borrow
                      and interior-mutability false positives in Stacked Borrows.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Verus, RefinedC &amp; Meta Infer Pulse</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Verus</strong> (Lattuada et al., OOPSLA 2023 / SOSP 2024) embeds linear{' '}
                      <code>tracked</code> ghost permissions straight into Rust&rsquo;s borrow checker and discharges
                      proofs via <strong>Z3</strong>—verifying real concurrent allocators and page tables.{' '}
                      <strong>RefinedC</strong> (PLDI 2021) automates Iris proofs for C, while{' '}
                      <strong>Meta Infer Pulse</strong> uses <em>Incorrectness Separation Logic</em> (OOPSLA 2022) to
                      report real UAF/null-deref witnesses with near-zero false alarms.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the philosophical duality between <strong>Correctness Separation Logic</strong> (Iris, Verus,
                RefinedC: prove <em>zero bugs exist</em>) and <strong>Incorrectness Separation Logic (ISL)</strong>{' '}
                (Meta Infer Pulse: prove a <em>reachable bug witness exists</em>, avoiding false-positive alert fatigue
                in large CI pipelines!).
              </p>
            </>
          ),
          terms: ['RustBelt', 'Tree Borrows', 'Verus', 'RefinedC', 'Meta Infer Pulse', 'Incorrectness Separation Logic (ISL)'],
          references: [
            {
              label: 'RustBelt: Securing the Foundations of the Rust Programming Language',
              authors: 'Ralf Jung, Jacques-Henri Jourdan, Robbert Krebbers, Derek Dreyer',
              venue: 'ACM POPL',
              year: 2018,
            },
            {
              label: 'Tree Borrows',
              authors: 'Neven Villani, Johannes Hostettler, Derek Dreyer, Ralf Jung',
              venue: 'ACM PLDI',
              year: 2025,
            },
            {
              label: 'Verus: Verifying Rust Programs using Linear Ghost Types',
              authors: 'Andrea Lattuada, Travis Hance, Chanhee Cho, Matthias Brun, Isitha Subasinghe, Yi Zhou, Jon Howell, Bryan Parno, Chris Hawblitzel',
              venue: 'ACM OOPSLA',
              year: 2023,
            },
            {
              label: 'RefinedC: Automating the Foundational Verification of C Code with Refined Ownership Types',
              authors: 'Michael Sammler, Rodolphe Lepigre, Robbert Krebbers, Kayvan Memarian, Derek Dreyer, Deepak Garg',
              venue: 'ACM PLDI',
              year: 2021,
            },
          ],
        },
      ],
    },
    {
      id: 'production-allocators-ci-lab',
      number: '5.2.3',
      title: 'Verifying Allocators, CI Bi-Abduction & Interactive Frame Lab',
      depth: 'sota',
      summary:
        'Apply Separation Logic to verify `unsafe` Rust / C slab allocators and lock-free queues, integrate Meta Infer Pulse into CI pipelines, and explore all 4 ownership mechanics interactively in SeparationLogicFrameLab.',
      prerequisites: ['Section 5.1.1–5.2.2 (Frame Rule, CSL, Bi-Abduction, Iris & Verus)'],
      terms: ['Slab Allocator Invariant', 'PointsToRaw Token', 'CI Pulse Gate', 'Predict-Observe-Explain (POE)'],
      slides: [
        {
          id: 'verus-slab-allocator-and-ci',
          title: 'Production Engineering: Slab Allocators in Verus & Meta Infer in CI',
          subtitle: 'Combining linear ghost memory tokens for verified `unsafe` Rust with zero-annotation Pulse checks for C/C++',
          tag: 'Production Applications · Allocators & CI',
          fragments: 2,
          takeaway:
            'A slab allocator invariant splits raw page memory into disjoint `PointsToRaw` tokens held by a freelist; meanwhile, `infer run --pulse` catches UAF and double-free regressions in existing C/C++/Rust CI.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Verus (Rust): Moving Linear `PointsToRaw` Ownership Out of a Slab Freelist"
                filename="slab_allocator.rs"
                language="rust"
                code={VERUS_SLAB_RUST}
                steps={[
                  {
                    title: 'Linear Ghost Token Inside Struct',
                    lines: [3],
                    tag: 'Ghost Token',
                    explanation:
                      '`tracked perm: PointsToRaw` costs 0 bytes at runtime (erased during compilation!) yet carries Rust linear move semantics for raw pointer ownership.',
                  },
                  {
                    title: 'Formal Allocation Postcondition',
                    lines: [5, 6, 7, 8],
                    tag: 'Footprint',
                    explanation:
                      'Verus guarantees that every returned `Some(c)` owns an exclusive, disjoint 64-byte raw memory range matching `c.ptr`’s provenance.',
                  },
                  {
                    title: 'Zero-Copy Move via `pop()`',
                    lines: [11],
                    tag: 'Disjointness',
                    explanation:
                      'Popping `SlabChunk` transfers `PointsToRaw` from the freelist invariant to the caller—statically proving two `slab_alloc()` calls can never return aliased pointers!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Running Meta Infer Pulse in CI</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For legacy C/C++ systems without annotations, add <code>infer run --pulse -- cmake --build build</code>{' '}
                      to CI. Pulse runs compositional bi-abduction on every modified translation unit to flag concrete
                      UAF, double-free, and memory-leak witnesses before merge.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. When to Upgrade from Infer to Verus/Iris</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Use <strong>Infer Pulse</strong> for broad, low-friction bug hunting across large services; invest
                      in <strong>Verus</strong> (or <strong>Iris/RefinedC</strong>) for small, security-critical{' '}
                      <code>unsafe</code> kernels (slab allocators, lock-free MPSC queues, hypervisor page tables) where
                      full soundness proofs justify annotation effort.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In <strong>SOSP 2024</strong> (&ldquo;Verus: A Practical Foundation for Systems Verification&rdquo; /
                Asterinas &amp; Ironclad line of systems work), teams verified non-trivial OS page-table allocators and
                storage layers in Rust with 2×–4× proof-to-code ratios—orders of magnitude faster to write than raw Coq
                scripts thanks to Z3 automation plus Rust&rsquo;s native affine ownership!
              </p>
            </>
          ),
          terms: ['Slab Allocator Invariant', 'PointsToRaw Token', 'CI Pulse Gate'],
        },
        {
          id: 'interactive-lab-separation-logic',
          title: 'Interactive Lab: Heaplets, Frame Rule, Bi-Abduction & CSL Ownership',
          subtitle:
            'Predict-Observe-Explain (POE) across 4 ownership scenarios: Aliasing vs. Frame Rule, Meta Infer Bi-Abduction, Fractional Permissions, and CSL/UAF Lock Invariants',
          tag: 'State of the Art (SOTA) · Interactive Lab',
          fragments: 0,
          takeaway:
            'Separation Logic turns aliasing, data races, and Use-After-Free into local heaplet accounting: match what you consume, frame what you leave untouched, and abduct what is missing.',
          visual: <SeparationLogicFrameLab />,
          notes: (
            <>
              <p>Work through all four interactive presets in order:</p>
              <ol>
                <li>
                  <strong>Aliasing &amp; Frame Rule:</strong> Contrast classical clobbering when <code>x == y</code>{' '}
                  against disjoint heaplets <code>h1 ⊎ h2</code> preserving Frame <code>R</code>.
                </li>
                <li>
                  <strong>Meta Infer Bi-Abduction:</strong> Derive Antiframe <code>M</code> and Frame <code>F</code>{' '}
                  solving <code>A * M ⊢ B * F</code>.
                </li>
                <li>
                  <strong>Fractional Permissions:</strong> Observe parallel reads at <code>π = 0.5</code> while blocking
                  an unsynchronized write that needs <code>π = 1.0</code>.
                </li>
                <li>
                  <strong>CSL Lock &amp; UAF/ABA:</strong> Watch <code>free(buf)</code> consume linear ownership so{' '}
                  <code>unlock(m)</code> and subsequent <code>*buf</code> both fail statically.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-final-sep-logic-synthesis',
          title: 'Diagnostic Check: Choosing Separation Logic Tooling in Production',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.3',
          fragments: 0,
          takeaway:
            'Match verification depth to the component’s criticality: Verus or RefinedC/Iris for small unsafe memory kernels; Meta Infer Pulse for large C/C++ codebases in CI.',
          visual: (
            <CheckQuestion
              scenario="A Principal Systems Engineer owns: (1) a 600-line `unsafe` Rust slab allocator + lock-free ring buffer shared by all tenant sandboxes, and (2) a 900,000-line legacy C++ networking daemon with frequent PRs."
              prompt="Which verification strategy matches Separation Logic tooling to each component’s ROI?"
              options={[
                {
                  id: 'a',
                  label: 'Run `infer run --pulse` in CI across the 900k-LOC C++ daemon to catch UAF/leaks without annotations, and verify the 600-line unsafe Rust allocator/queue with Verus linear ghost tokens (or Iris/RefinedC)',
                  detail: 'Compositional bi-abduction/ISL scales to 900k LOC with zero manual proofs, while Verus gives full SMT-backed soundness on the 600-line unsafe TCB.',
                },
                {
                  id: 'b',
                  label: 'Write manual Rocq/Iris proofs for all 900,000 lines of C++ before accepting any PR',
                  detail: 'Foundational Iris proofs typically require 5×–20× proof lines per code line, making 900k LOC infeasible.',
                },
                {
                  id: 'c',
                  label: 'Use classical Hoare logic without `*` on the 600-line allocator so aliased pointers verify automatically',
                  detail: 'Classical Hoare logic suffers quadratic alias explosion and lacks linear ownership tokens.',
                },
                {
                  id: 'd',
                  label: 'Use Bounded Model Checking (unroll 5 steps) on the 900k-LOC daemon and skip the allocator',
                  detail: 'Unrolling 5 steps misses deep heap lifecycles and leaves the critical unsafe allocator unproven.',
                },
              ]}
              correctId="a"
              explanation="Staff engineering matches the verification engine to the target's TCB size and budget: Meta Infer Pulse uses compositional bi-abduction / Incorrectness Separation Logic to catch high-signal UAF and double-free bugs across 900k LOC of C++ in CI with zero proof annotations, while Verus (or Iris) proves full memory and concurrency safety on the compact 600-line unsafe Rust allocator."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing Chapter 5! You now understand how Separation Logic unlocks modular heap
                and concurrency proofs—and next, in Chapter 6, you will see how <strong>Interactive Theorem Proving</strong>{' '}
                (Lean 4 &amp; Rocq) underpins foundational systems like Iris, Cedar, and CompCert!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
