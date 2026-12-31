import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'step-index-knot' | 'rustbelt-refcell' | 'std-bug-mutexguard' | 'ffi-tree-borrows';

interface LabRow {
  id: string;
  title: string;
  badge: string;
  value: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger';
}

interface LabScene {
  leftRows: LabRow[];
  leftBottomTitle: string;
  leftBottomLine1: string;
  leftBottomLine2: string;
  leftBottomTone: 'accent' | 'ok' | 'warn' | 'danger';
  arrowLabel: string;
  arrowTone: 'accent' | 'ok' | 'warn' | 'danger';
  rightRows: LabRow[];
  resultTitle: string;
  resultText: string;
  resultTone: 'accent' | 'ok' | 'warn' | 'danger';
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
}

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  ruleTag: string;
  exprSnippet: string;
  predictionQuestion: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictNote: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'step-index-knot': {
    id: 'step-index-knot',
    shortLabel: "1. Step-Indexed Landin's Knot",
    title: "Breaking Heap/Type Circularity with Step-Index k and Later Modality ▷",
    ruleTag: 'Appel–McAllester · V_k⟦Ref<τ>⟧',
    exprSnippet: `let r: Ref<() -> ()> = ref(λ_. ());\n*r := λ_. (!r)();   // recursive heap cycle (Landin's knot)\n(!r)();             // executes via deref step k -> k-1`,
    predictionQuestion:
      "Why does naive structural induction on ⟦Ref<() -> ()>⟧ diverge on `*r := λ_. (!r)()`, and how does step-indexing resolve it?",
    options: [
      { id: 'later-breaks-cycle', label: 'Heap lookup takes 1 step (▷ drops k to k-1), making recursion well-founded' },
      { id: 'gc-collects-knot', label: 'Garbage collection breaks cycles before typing runs' },
      { id: 'syntactic-only', label: 'Wright–Felleisen Preservation forbids storing closures in Ref' },
      { id: 'step-0-unsound', label: 'It fails at k = 0 and proves the program has Undefined Behavior' },
    ],
    truth: 'later-breaks-cycle',
    stepSummaries: [
      "Observe `*r := λ_. (!r)()` at budget k = 3: defining ⟦Ref<τ>⟧ directly in terms of ⟦τ⟧ without steps creates a non-well-founded circular equation.",
      'Step k = 3: Allocate `r` on the semantic heap. The heap invariant stores ▷⟦() → ()⟧, so at step k = 3 we only need the closure to be valid at k − 1 = 2!',
      'Step k = 2: Backpatch `*r := λ_. (!r)()`. When called, reading `!r` consumes 1 operational step (k = 2 → 1), needing only ⟦() → ()⟧₁ inside the body.',
      'Every finite step budget k ∈ ℕ satisfies downward closure (V_k ⊆ V_{k-1}) and never gets stuck—proving semantic soundness for all executions!',
    ],
    verdictNote:
      'Step-indexing stratifies circular heap invariants by remaining step count k: dereferencing or unfolding steps k → k−1 under the ▷ (later) modality.',
  },
  'rustbelt-refcell': {
    id: 'rustbelt-refcell',
    shortLabel: '2. RustBelt RefCell Protocol',
    title: 'Semantic Encapsulation of Interior Mutability: RefCell<T> Protocol',
    ruleTag: 'RustBelt / Iris · Shared Invariant Protocol',
    exprSnippet: `let c: RefCell<i32> = RefCell::new(10);\nlet mut g1 = c.borrow_mut();  // &RefCell -> &mut i32 via unsafe!\n*g1 += 5; drop(g1);           // protocol restores exclusive token`,
    predictionQuestion:
      'How does RustBelt prove `&RefCell<i32>::borrow_mut(&self) -> RefMut<i32>` semantically sound despite mutating behind `&self`?',
    options: [
      { id: 'protocol-invariant', label: 'Invariant ties borrow_state counter to UnsafeCell ownership; -1 grants exclusive &mut' },
      { id: 'syntactic-ok', label: 'Rustc syntactically verifies UnsafeCell::get() using NLL alone' },
      { id: 'disables-ub', label: 'unsafe blocks disable LLVM noalias rules for the whole crate' },
      { id: 'panics-are-ub', label: 'Double borrow_mut triggers Undefined Behavior instead of panicking' },
    ],
    truth: 'protocol-invariant',
    stepSummaries: [
      'Inspect `RefCell::borrow_mut(&self)`: syntactic typing rejects `&self` producing `&mut T`, so RustBelt verifies a semantic invariant protocol over `UnsafeCell`.',
      'State `borrow_state == 0` (Unborrowed): `borrow_mut` reads `state == 0`, writes `state := -1`, and extracts the full exclusive ownership of `i32` from the invariant.',
      'While `g1` is live (`state == -1`): caller mutates `*g1 = 15` safely. A re-entrant `c.borrow_mut()` sees `state != 0` and safely panics before handing out a second `&mut`!',
      'On `drop(g1)`: `RefMut::drop` returns exclusive ownership of `15` back into the `RefCell` invariant and sets `state := 0`—semantic contract ⟦RefCell<i32>⟧ holds!',
    ],
    verdictNote:
      'Safe Rust clients only see ⟦RefCell<T>⟧; RustBelt proves the unsafe internals preserve exclusive ownership via a state-machine invariant.',
  },
  'std-bug-mutexguard': {
    id: 'std-bug-mutexguard',
    shortLabel: '3. RustBelt Bug: MutexGuard<Cell>',
    title: 'Real Soundness Bug (Rust #41622): MutexGuard<Cell<i32>> Sync Race',
    ruleTag: 'RustBelt POPL 2018 · Trait Bound Bug',
    exprSnippet: `// BUGGY pre-fix bound: impl<T: Send> Sync for MutexGuard<'_, T>\nlet m = Mutex::new(Cell::new(0));\nlet g = m.lock().unwrap();       // Cell<i32>: Send, !Sync\nrayon::join(|| g.set(1), || g.set(2)); // two threads share &g!`,
    predictionQuestion:
      'Under the historical pre-fix bound `impl<T: Send> Sync for MutexGuard<T>`, what happens when `rayon::join` shares `&MutexGuard<Cell<i32>>` across two threads?',
    options: [
      { id: 'cell-data-race', label: 'Data race UB: T1 & T2 run non-atomic Cell::set concurrently via &MutexGuard' },
      { id: 'mutex-blocks', label: 'Mutex re-locks inside Cell::set so both threads serialize cleanly' },
      { id: 'compile-error', label: 'Rust already rejected it because Cell<i32> is !Send' },
      { id: 'deadlock-only', label: 'It deadlocks deterministically without any data race' },
    ],
    truth: 'cell-data-race',
    stepSummaries: [
      'Inspect `MutexGuard<Cell<i32>>`: `Cell<i32>` is `Send` (safe to move) yet `!Sync` (unsynchronized interior mutability). Predict what the old `T: Send` bound allows.',
      'Trait Resolution (Pre-Fix): Old std checked `Cell<i32>: Send` → TRUE! So `MutexGuard<Cell<i32>>` implemented `Sync`, permitting `&g` to be shared across threads.',
      'Concurrent Execution: Thread 1 and Thread 2 hold `&MutexGuard` simultaneously and invoke `g.set(1)` / `g.set(2)` — two non-atomic writes to the same address (Data Race UB)!',
      'RustBelt Proof Blocked → Fix (#41622): Semantic soundness requires `T: Sync` for `MutexGuard<T>: Sync`. Requiring `T: Sync` rejects `MutexGuard<Cell<i32>>: Sync` statically!',
    ],
    verdictNote:
      'Attempting the semantic soundness proof in Iris caught #41622: MutexGuard protects lock acquisition, NOT concurrent shared reads/interior mutability of &T.',
  },
  'ffi-tree-borrows': {
    id: 'ffi-tree-borrows',
    shortLabel: '4. Unsafe Audit & Tree Borrows',
    title: 'Auditing Unsafe Split-Slice Boundary with Safety Invariants & Miri',
    ruleTag: 'Production Audit · Tree Borrows',
    exprSnippet: `// Buggy: let r1 = &mut *p; let r2 = &mut *p.add(mid); (reborrow conflict!)\n// Fixed: derive BOTH from single root let p = s.as_mut_ptr();\nunsafe { (from_raw_parts_mut(p, mid), from_raw_parts_mut(p.add(mid), len - mid)) }`,
    predictionQuestion:
      'When auditing `split_at_mut_raw(s, mid)` under Tree Borrows in Miri, why does creating `&mut *p` before `p.add(mid)` fail while deriving from one root `p` succeeds?',
    options: [
      { id: 'single-root-disjoint', label: 'Two &mut roots conflict on overlap; one raw root p with disjoint ranges passes Miri' },
      { id: 'raw-ptrs-unchecked', label: 'Miri skips Tree Borrows checks inside unsafe blocks' },
      { id: 'ffi-needs-arc', label: 'Slices can only be split safely using Arc<Mutex<[u8]>>' },
      { id: 'miri-rejects-add', label: 'Pointer `.add(mid)` is always UB under Tree Borrows' },
    ],
    truth: 'single-root-disjoint',
    stepSummaries: [
      'Audit boundary `fn split_at_mut_raw(s: &mut [u8], mid: usize)`: safe callers assume two disjoint `&mut [u8]` slices with `mid <= s.len()`.',
      'Check Precondition & Bounds: Must assert `mid <= s.len()` first! Otherwise `from_raw_parts_mut` creates out-of-bounds provenance (violating safety invariant).',
      'Buggy Aliased Reborrow: Forming `let r1 = &mut *s.as_mut_ptr()` over the full slice first, then touching `s` again disables `r1` in Tree Borrows → Miri UB trap!',
      'Sound Single-Root Split: Derive `let p = s.as_mut_ptr()` once, split disjoint `[0..mid)` and `[mid..len)` into separate leaf tags—Miri (`-Zmiri-tree-borrows`) passes!',
    ],
    verdictNote:
      'Combine explicit safety invariants (disjoint provenance + bounds checks) with Miri under Tree Borrows to audit unsafe boundaries systematically.',
  },
};

const STEP_LABELS = ['0. Predict', '1. Setup / Contract', '2. Step / Protocol', '3. Soundness Verdict'];

function getScene(presetId: PresetId, step: number): LabScene {
  if (presetId === 'step-index-knot') {
    if (step === 0) {
      return {
        leftRows: [
          { id: 'l1', title: 'r : Ref<() -> ()>', badge: 'heap ref', value: 'stores closure in mutable cell', tone: 'accent' },
          { id: 'l2', title: '*r := λ_. (!r)()', badge: 'self-cycle', value: 'closure reads r recursively', tone: 'warn' },
        ],
        leftBottomTitle: 'NAIVE INDUCTION DIVERGES',
        leftBottomLine1: 'Defining ⟦Ref<τ>⟧ requires ⟦τ⟧ at the SAME depth',
        leftBottomLine2: 'Predict how step-index k breaks the cycle',
        leftBottomTone: 'warn',
        arrowLabel: 'PREDICT',
        arrowTone: 'accent',
        rightRows: [
          { id: 'r1', title: 'Step budget k', badge: 'pending', value: 'k = 3', tone: 'accent' },
          { id: 'r2', title: 'V_k⟦Ref<()→()>⟧', badge: 'pending', value: '???', tone: 'warn' },
        ],
        resultTitle: 'STEP-INDEX CHECK',
        resultText: 'Select your prediction above, then step.',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        leftRows: [
          { id: 'l1', title: 'Allocate ref r', badge: 'k = 3', value: 'r ↦ λ_. () in heap Φ', tone: 'ok' },
          { id: 'l2', title: 'Later Modality ▷', badge: 'k → k − 1', value: 'Heap invariant stores ▷⟦() → ()⟧', tone: 'accent' },
        ],
        leftBottomTitle: 'STRATIFIED HEAP INVARIANT',
        leftBottomLine1: 'At step k = 3, heap Φ(r) demands payload at k − 1 = 2',
        leftBottomLine2: 'Strict decrease k → k − 1 makes definition well-founded!',
        leftBottomTone: 'ok',
        arrowLabel: 'ALLOC (k=3)',
        arrowTone: 'ok',
        rightRows: [
          { id: 'r1', title: 'Budget remaining', badge: 'k = 3', value: '3 operational steps left', tone: 'accent' },
          { id: 'r2', title: 'Payload contract', badge: '▷ (k=2)', value: 'Valid in V₂⟦() → ()⟧ ✓', tone: 'ok' },
        ],
        resultTitle: 'HEAP CELL STRATIFIED',
        resultText: '▷ shifts payload requirement from k=3 down to k=2.',
        resultTone: 'ok',
        bannerTone: '',
      };
    }
    if (step === 2) {
      return {
        leftRows: [
          { id: 'l1', title: '*r := λ_. (!r)()', badge: 'backpatch', value: 'writes self-referential closure', tone: 'ok' },
          { id: 'l2', title: 'Call (!r)()', badge: 'deref = 1 step', value: 'k = 2 drops to k = 1 on !r', tone: 'accent' },
        ],
        leftBottomTitle: 'DEREFERENCE CONSUMES STEP BUDGET',
        leftBottomLine1: 'Body (!r)() only runs AFTER reading r (1 step spent)',
        leftBottomLine2: 'By downward closure, V₂ ⊆ V₁ supplies the inner call!',
        leftBottomTone: 'ok',
        arrowLabel: 'STEP (k→k-1)',
        arrowTone: 'ok',
        rightRows: [
          { id: 'r1', title: 'Outer call step', badge: 'k = 2 → 1', value: 'Reads r cleanly (no stuck state)', tone: 'ok' },
          { id: 'r2', title: 'Inner (!r)() check', badge: 'needs V₁', value: 'Satisfied by ▷V₂ = V₁ ✓', tone: 'ok' },
        ],
        resultTitle: 'CYCLE BROKEN BY k − 1',
        resultText: 'Each dereference eats 1 budget step; induction terminates at 0.',
        resultTone: 'ok',
        bannerTone: 'lab-banner--ok',
      };
    }
    return {
      leftRows: [
        { id: 'l1', title: 'Base case k = 0', badge: 'trivially safe', value: '0 steps remaining → cannot get stuck', tone: 'ok' },
        { id: 'l2', title: '∀k ∈ ℕ Quantification', badge: 'FTLR', value: 'Safe for every finite prefix k ⇒ sound!', tone: 'ok' },
      ],
      leftBottomTitle: 'APPEL–MCALLESTER SOUNDNESS',
      leftBottomLine1: 'Divergence is allowed (never gets stuck at any k)',
      leftBottomLine2: 'No circular set equation needed in Rocq/Iris!',
      leftBottomTone: 'ok',
      arrowLabel: 'VERDICT',
      arrowTone: 'ok',
      rightRows: [
        { id: 'r1', title: 'Models μ-types & heap', badge: 'contractive ▷', value: 'Recursive types + mutable refs ✓', tone: 'ok' },
        { id: 'r2', title: 'Key caveat', badge: 'partial safety', value: 'Proves safety (non-stuck), not termination', tone: 'accent' },
      ],
      resultTitle: 'SEMANTICALLY SOUND FOR ALL k',
      resultText: 'Step-indexing + ▷ breaks heap/type circularity cleanly ✓',
      resultTone: 'ok',
      bannerTone: 'lab-banner--ok',
    };
  }

  if (presetId === 'rustbelt-refcell') {
    if (step === 0) {
      return {
        leftRows: [
          { id: 'l1', title: 'c : &RefCell<i32>', badge: 'shared ref', value: 'Syntactically read-only (&T)', tone: 'accent' },
          { id: 'l2', title: 'c.borrow_mut()', badge: 'unsafe inside', value: 'Returns RefMut<i32> (&mut i32)', tone: 'warn' },
        ],
        leftBottomTitle: 'SYNTACTIC PRESERVATION FAILS HERE',
        leftBottomLine1: 'AST rule forbids &T yielding &mut T directly',
        leftBottomLine2: 'Predict how RustBelt proves RefCell sound',
        leftBottomTone: 'warn',
        arrowLabel: 'PREDICT',
        arrowTone: 'accent',
        rightRows: [
          { id: 'r1', title: 'borrow_state', badge: 'initial', value: '0 (Unborrowed)', tone: 'accent' },
          { id: 'r2', title: 'UnsafeCell<i32>', badge: 'protected', value: '???', tone: 'warn' },
        ],
        resultTitle: 'INTERIOR MUTABILITY',
        resultText: 'Select your prediction above, then step.',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        leftRows: [
          { id: 'l1', title: 'Protocol State 0', badge: 'Unborrowed', value: 'Invariant holds full ownership of i32', tone: 'ok' },
          { id: 'l2', title: 'Check & Update', badge: 'state: 0 → -1', value: 'Sets state := -1 (MutBorrowed)', tone: 'ok' },
        ],
        leftBottomTitle: 'IRIS / RUSTBELT INVARIANT PROTOCOL',
        leftBottomLine1: 'state == 0 ⇔ Invariant owns val : i32',
        leftBottomLine2: 'state == -1 ⇔ RefMut guard owns val exclusively',
        leftBottomTone: 'ok',
        arrowLabel: 'BORROW_MUT',
        arrowTone: 'ok',
        rightRows: [
          { id: 'r1', title: 'borrow_state', badge: 'updated', value: '-1 (Exclusive lock)', tone: 'accent' },
          { id: 'r2', title: 'g1 : RefMut<i32>', badge: '⟦&mut i32⟧', value: 'Exclusive token transferred ✓', tone: 'ok' },
        ],
        resultTitle: 'OWNERSHIP EXTRACTED',
        resultText: 'State transition 0 → -1 legally hands out exclusive &mut i32.',
        resultTone: 'ok',
        bannerTone: '',
      };
    }
    if (step === 2) {
      return {
        leftRows: [
          { id: 'l1', title: '*g1 += 5', badge: 'exclusive', value: 'Mutates UnsafeCell (10 → 15) safely', tone: 'ok' },
          { id: 'l2', title: '2nd c.borrow_mut()', badge: 'state == -1', value: 'Sees -1 ≠ 0 → panics cleanly!', tone: 'warn' },
        ],
        leftBottomTitle: 'DYNAMIC ENFORCEMENT PREVENTS ALIASING',
        leftBottomLine1: 'No second &mut i32 can ever be minted while state == -1',
        leftBottomLine2: 'Panic unwinds safely (not Undefined Behavior!)',
        leftBottomTone: 'ok',
        arrowLabel: 'MUTATE / GUARD',
        arrowTone: 'ok',
        rightRows: [
          { id: 'r1', title: 'UnsafeCell value', badge: 'exclusive', value: '15 (single writer)', tone: 'ok' },
          { id: 'r2', title: 'Aliasing UB check', badge: 'blocked', value: 'Panic before 2nd &mut ✓', tone: 'ok' },
        ],
        resultTitle: 'NO ALIASED &mut POSSIBLE',
        resultText: 'Runtime counter enforces Aliasing XOR Mutability dynamically.',
        resultTone: 'ok',
        bannerTone: 'lab-banner--ok',
      };
    }
    return {
      leftRows: [
        { id: 'l1', title: 'drop(g1)', badge: 'lifetime κ ends', value: 'Returns i32 ownership to invariant', tone: 'ok' },
        { id: 'l2', title: 'Restore state', badge: 'state: -1 → 0', value: 'Next borrow_mut / borrow unlocked', tone: 'ok' },
      ],
      leftBottomTitle: 'SEMANTIC TYPING COMPOSITION',
      leftBottomLine1: 'unsafe internals satisfy ⊨ RefCell<T> : semantic contract',
      leftBottomLine2: 'Safe callers inherit soundness via FTLR!',
      leftBottomTone: 'ok',
      arrowLabel: 'DROP / SEAL',
      arrowTone: 'ok',
      rightRows: [
        { id: 'r1', title: 'borrow_state', badge: 'restored', value: '0 (Unborrowed)', tone: 'ok' },
        { id: 'r2', title: 'Module boundary', badge: 'sound ✓', value: 'Safe callers cannot trigger UB', tone: 'ok' },
      ],
      resultTitle: 'ENCAPSULATION VERIFIED',
      resultText: 'RefCell satisfies ⟦RefCell<T>⟧ semantic contract end-to-end ✓',
      resultTone: 'ok',
      bannerTone: 'lab-banner--ok',
    };
  }

  if (presetId === 'std-bug-mutexguard') {
    if (step === 0) {
      return {
        leftRows: [
          { id: 'l1', title: 'Cell<i32> traits', badge: 'Send, !Sync', value: 'Safe to move, NOT thread-safe to share', tone: 'warn' },
          { id: 'l2', title: 'Buggy std bound', badge: 'Rust #41622', value: 'impl<T: Send> Sync for MutexGuard<T>', tone: 'danger' },
        ],
        leftBottomTitle: 'AUDIT TRAIT BOUND VS. SEMANTIC CONTRACT',
        leftBottomLine1: 'MutexGuard<T> derefs to &T across &MutexGuard<T>',
        leftBottomLine2: 'Predict if T: Send suffices for MutexGuard: Sync',
        leftBottomTone: 'warn',
        arrowLabel: 'PREDICT',
        arrowTone: 'accent',
        rightRows: [
          { id: 'r1', title: '&g shared via rayon', badge: 'pending', value: 'T1 & T2 hold &Cell<i32>', tone: 'warn' },
          { id: 'r2', title: 'g.set(1) || g.set(2)', badge: 'pending', value: '???', tone: 'danger' },
        ],
        resultTitle: 'TRAIT BOUND CHECK',
        resultText: 'Select your prediction above, then step.',
        resultTone: 'accent',
        bannerTone: '',
      };
    }
    if (step === 1) {
      return {
        leftRows: [
          { id: 'l1', title: 'm.lock() -> g', badge: 'MutexGuard', value: 'MutexGuard<Cell<i32>> created on main', tone: 'accent' },
          { id: 'l2', title: 'Check g: Sync?', badge: 'old bound', value: 'Cell<i32>: Send == TRUE → compiles!', tone: 'danger' },
        ],
        leftBottomTitle: 'COMPILER ACCEPTS UNSOUND SHARING',
        leftBottomLine1: 'Because MutexGuard: Sync, &MutexGuard is Send',
        leftBottomLine2: 'Zero unsafe blocks needed in caller code!',
        leftBottomTone: 'danger',
        arrowLabel: 'TRAIT CHECK',
        arrowTone: 'danger',
        rightRows: [
          { id: 'r1', title: 'Thread 1 receives', badge: '&MutexGuard', value: 'Deref gives &Cell<i32>', tone: 'warn' },
          { id: 'r2', title: 'Thread 2 receives', badge: '&MutexGuard', value: 'Deref gives &Cell<i32>', tone: 'warn' },
        ],
        resultTitle: 'UNSYNCHRONIZED ALIASES SHARED',
        resultText: 'Both threads obtain &Cell<i32> in 100% safe Rust!',
        resultTone: 'warn',
        bannerTone: 'lab-banner--warn',
      };
    }
    if (step === 2) {
      return {
        leftRows: [
          { id: 'l1', title: 'Thread 1: g.set(1)', badge: 'non-atomic', value: 'Unsynchronized write to Cell<i32>', tone: 'danger' },
          { id: 'l2', title: 'Thread 2: g.set(2)', badge: 'non-atomic', value: 'Concurrent write to SAME memory!', tone: 'danger' },
        ],
        leftBottomTitle: 'DATA RACE = UNDEFINED BEHAVIOR',
        leftBottomLine1: 'Mutex only serialized lock(); it does NOT serialize &MutexGuard!',
        leftBottomLine2: 'RustBelt proof of Sync obligation fails here!',
        leftBottomTone: 'danger',
        arrowLabel: 'DATA RACE!',
        arrowTone: 'danger',
        rightRows: [
          { id: 'r1', title: 'Memory Ordering', badge: 'NONE', value: 'Non-atomic concurrent stores', tone: 'danger' },
          { id: 'r2', title: 'Soundness Status', badge: 'BROKEN', value: 'Safe Rust triggered UB!', tone: 'danger' },
        ],
        resultTitle: 'DATA RACE IN SAFE RUST',
        resultText: 'Bug #41622 violated ⟦Sync⟧ semantic contract!',
        resultTone: 'danger',
        bannerTone: 'lab-banner--danger',
      };
    }
    return {
      leftRows: [
        { id: 'l1', title: 'RustBelt Diagnosis', badge: 'POPL 2018', value: '⟦MutexGuard<T>: Sync⟧ demands ⟦T: Sync⟧', tone: 'ok' },
        { id: 'l2', title: 'Stdlib Patch (#41622)', badge: 'fixed bound', value: 'impl<T: Sync> Sync for MutexGuard<T>', tone: 'ok' },
      ],
      leftBottomTitle: 'SEMANTIC INVARIANT RESTORED',
      leftBottomLine1: 'Cell<i32> is !Sync, so MutexGuard<Cell<i32>> is !Sync',
      leftBottomLine2: 'Compiler now rejects rayon::join(&g) at compile time',
      leftBottomTone: 'ok',
      arrowLabel: 'PATCHED',
      arrowTone: 'ok',
      rightRows: [
        { id: 'r1', title: 'MutexGuard<Cell<i32>>', badge: '!Sync', value: 'Cannot share &g across threads ✓', tone: 'ok' },
        { id: 'r2', title: 'MutexGuard<AtomicUsize>', badge: 'Sync', value: 'Still Sync because AtomicUsize: Sync ✓', tone: 'ok' },
      ],
      resultTitle: 'BUG #41622 FIXED VIA RUSTBELT',
      resultText: 'Semantic Sync invariant matches trait bound T: Sync ✓',
      resultTone: 'ok',
      bannerTone: 'lab-banner--ok',
    };
  }

  // Preset 4: ffi-tree-borrows
  if (step === 0) {
    return {
      leftRows: [
        { id: 'l1', title: 'slice: &mut [u8]', badge: 'len = 8', value: 'Single exclusive root allocation', tone: 'accent' },
        { id: 'l2', title: 'split_raw(s, mid=4)', badge: 'unsafe fn', value: 'Returns (&mut [u8], &mut [u8])', tone: 'warn' },
      ],
      leftBottomTitle: 'UNSAFE SOUNDNESS BOUNDARY AUDIT',
      leftBottomLine1: 'Safe callers expect disjoint writable slices [0..4) & [4..8)',
      leftBottomLine2: 'Predict buggy reborrow vs. single-root pointer split',
      leftBottomTone: 'warn',
      arrowLabel: 'PREDICT',
      arrowTone: 'accent',
      rightRows: [
        { id: 'r1', title: 'Bounds check', badge: 'pending', value: 'mid <= s.len()?', tone: 'warn' },
        { id: 'r2', title: 'Tree Borrows Miri', badge: 'pending', value: '???', tone: 'warn' },
      ],
      resultTitle: 'UNSAFE / FFI AUDIT',
      resultText: 'Select your prediction above, then step.',
      resultTone: 'accent',
      bannerTone: '',
    };
  }
  if (step === 1) {
    return {
      leftRows: [
        { id: 'l1', title: 'Guard: assert!(mid <= len)', badge: 'precondition', value: 'Prevents OOB ptr.add(mid) UB', tone: 'ok' },
        { id: 'l2', title: 'Safety Contract', badge: '// SAFETY:', value: 'Ranges [0..mid) and [mid..len) disjoint', tone: 'accent' },
      ],
      leftBottomTitle: 'STEP 1: EXPLICIT SAFETY INVARIANT',
      leftBottomLine1: 'Safe callers can pass ANY mid: usize (even mid > len)',
      leftBottomLine2: 'Boundary must panic on invalid mid before unsafe block',
      leftBottomTone: 'ok',
      arrowLabel: 'CHECK BOUNDS',
      arrowTone: 'ok',
      rightRows: [
        { id: 'r1', title: 'mid = 4 <= len = 8', badge: 'verified', value: 'In-bounds provenance guaranteed ✓', tone: 'ok' },
        { id: 'r2', title: 'Overlap check', badge: 'disjoint', value: '[0..4) ∩ [4..8) = ∅', tone: 'ok' },
      ],
      resultTitle: 'PRECONDITIONS VALIDATED',
      resultText: 'Now compare buggy vs. sound pointer derivation inside unsafe.',
      resultTone: 'ok',
      bannerTone: '',
    };
  }
  if (step === 2) {
    return {
      leftRows: [
        { id: 'l1', title: 'Buggy: r1 = &mut *p', badge: 'Tag #1 (full)', value: 'Covers all 8 bytes [0..8)', tone: 'warn' },
        { id: 'l2', title: 'Then: s.as_mut_ptr()', badge: 'parent access', value: 'Creates sibling Tag #2 over [0..8)!', tone: 'danger' },
      ],
      leftBottomTitle: 'TREE BORROWS CATCHES ALIASING UB',
      leftBottomLine1: 'Re-deriving from `s` disables earlier child `r1` on write',
      leftBottomLine2: 'Miri (-Zmiri-tree-borrows) traps on write through Disabled Tag #1',
      leftBottomTone: 'danger',
      arrowLabel: 'MIRI TRAP',
      arrowTone: 'danger',
      rightRows: [
        { id: 'r1', title: 'Tag #1 state', badge: 'Disabled', value: 'Foreign access invalidated r1!', tone: 'danger' },
        { id: 'r2', title: 'Miri verdict', badge: 'UB CAUGHT', value: 'Undefined Behavior: Disabled tag write', tone: 'danger' },
      ],
      resultTitle: 'BUGGY DERIVATION REJECTED',
      resultText: 'Re-borrowing `s` after `r1` broke exclusivity in Tree Borrows!',
      resultTone: 'danger',
      bannerTone: 'lab-banner--danger',
    };
  }
  return {
    leftRows: [
      { id: 'l1', title: 'Fixed: let p = s.as_mut_ptr()', badge: 'single root', value: 'One raw root tag for [0..8)', tone: 'ok' },
      { id: 'l2', title: 'p (0..4) & p.add(4) (4..8)', badge: 'disjoint leaves', value: 'Non-overlapping byte ranges', tone: 'ok' },
    ],
    leftBottomTitle: 'SOUNDNESS BOUNDARY VERIFIED',
    leftBottomLine1: 'Disjoint byte ranges never conflict in Tree Borrows',
    leftBottomLine2: 'Matches semantic contract ⟦(&mut [u8], &mut [u8])⟧!',
    leftBottomTone: 'ok',
    arrowLabel: 'MIRI PASS',
    arrowTone: 'ok',
    rightRows: [
      { id: 'r1', title: 'Left [0..4) & Right [4..8)', badge: 'Active / Active', value: 'Independent non-overlapping bytes ✓', tone: 'ok' },
      { id: 'r2', title: 'Miri + Tree Borrows', badge: '0 UB', value: 'Passes dynamic & semantic audit ✓', tone: 'ok' },
    ],
    resultTitle: 'SOUND BOUNDARY ACHIEVED',
    resultText: 'Bounds guard + single-root disjoint provenance passes Miri ✓',
    resultTone: 'ok',
    bannerTone: 'lab-banner--ok',
  };
}

export function SemanticSoundnessLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('step-index-knot');
  const [step, setStep] = useState<number>(0);
  const [selectedPrediction, setSelectedPrediction] = useState<string | null>(null);
  const [predictionLocked, setPredictionLocked] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];
  const scene = getScene(presetId, step);
  const isPredictionCorrect = selectedPrediction === preset.truth;

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current.querySelectorAll('.lab-anim'),
        { opacity: 0, y: 7 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { dependencies: [presetId, step, reducedMotion] }
  );

  const handleSelectPreset = (nextId: PresetId) => {
    setPresetId(nextId);
    setStep(0);
    setSelectedPrediction(null);
    setPredictionLocked(false);
  };

  const handleSelectPrediction = (optId: string) => {
    setSelectedPrediction(optId);
    setPredictionLocked(true);
    if (step === 0) setStep(1);
  };

  const handleReset = () => {
    setStep(0);
    setSelectedPrediction(null);
    setPredictionLocked(false);
  };

  return (
    <CustomLab title="Interactive Lab: Step-Indexing, RustBelt Protocols, Std Bugs & Tree Borrows">
      <div className="lab-controls">
        <div className="lab-preset-row">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-btn ${presetId === id ? 'active' : ''}`}
              onClick={() => handleSelectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        <div className="lab-step-row">
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            Step {step + 1} / 4
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3}
            onClick={() => {
              if (step === 0 && !predictionLocked) setPredictionLocked(true);
              setStep((s) => Math.min(3, s + 1));
            }}
          >
            Next <ChevronRight size={14} />
          </button>
          <button type="button" className="step-btn" onClick={handleReset} title="Reset scenario">
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      </div>

      <div className="step-pills">
        {STEP_LABELS.map((lbl, idx) => (
          <button
            key={lbl}
            type="button"
            className={`step-pill ${step === idx ? 'active' : ''}`}
            onClick={() => {
              if (idx > 0 && !predictionLocked) setPredictionLocked(true);
              setStep(idx);
            }}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="lab-expr-bar">
        <div>
          <div className="lab-expr-title">{preset.title}</div>
          <pre className="lab-expr-code">{preset.exprSnippet}</pre>
        </div>
        <span className="lab-rule-tag">{preset.ruleTag}</span>
      </div>

      <div className="lab-poe-box">
        <div className="lab-poe-header">
          <HelpCircle size={14} style={{ color: 'var(--accent)' }} />
          <span>Predict → Observe → Explain:</span>
          <strong>{preset.predictionQuestion}</strong>
        </div>
        <div className="lab-poe-options">
          {preset.options.map((opt) => {
            const chosen = selectedPrediction === opt.id;
            const isRight = opt.id === preset.truth;
            let cls = 'lab-poe-opt';
            if (predictionLocked) {
              if (isRight) cls += ' is-correct';
              else if (chosen) cls += ' is-wrong';
            } else if (chosen) {
              cls += ' is-selected';
            }
            return (
              <button
                key={opt.id}
                type="button"
                className={cls}
                onClick={() => handleSelectPrediction(opt.id)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        {predictionLocked && selectedPrediction && (
          <div className={`lab-poe-feedback ${isPredictionCorrect ? 'ok' : 'warn'}`}>
            {isPredictionCorrect ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
            <span>
              {isPredictionCorrect ? 'Prediction matched! ' : 'Compare with the formal derivation: '}
              {preset.verdictNote}
            </span>
          </div>
        )}
      </div>

      <div ref={stageRef} className="lab-stage">
        <div className={`lab-banner ${scene.bannerTone}`}>
          <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
        </div>

        <div className="lab-flow-grid">
          <div className="lab-col lab-anim">
            <div className="lab-col-title">Invariant / Pre-State</div>
            {scene.leftRows.map((row) => (
              <div key={row.id} className={`lab-card tone-${row.tone}`}>
                <div className="lab-card-top">
                  <span className="lab-card-title">{row.title}</span>
                  <span className={`lab-badge tone-${row.tone}`}>{row.badge}</span>
                </div>
                <div className="lab-card-val mono">{row.value}</div>
              </div>
            ))}
            <div className={`lab-callout tone-${scene.leftBottomTone}`}>
              <div className="lab-callout-title">{scene.leftBottomTitle}</div>
              <div className="lab-callout-line mono">{scene.leftBottomLine1}</div>
              <div className="lab-callout-line">{scene.leftBottomLine2}</div>
            </div>
          </div>

          <div className="lab-arrow-col lab-anim">
            <div className={`lab-arrow-pill tone-${scene.arrowTone}`}>{scene.arrowLabel}</div>
            <div className="lab-arrow-line">→</div>
          </div>

          <div className="lab-col lab-anim">
            <div className="lab-col-title">Semantic Contract / Outcome</div>
            {scene.rightRows.map((row) => (
              <div key={row.id} className={`lab-card tone-${row.tone}`}>
                <div className="lab-card-top">
                  <span className="lab-card-title">{row.title}</span>
                  <span className={`lab-badge tone-${row.tone}`}>{row.badge}</span>
                </div>
                <div className="lab-card-val mono">{row.value}</div>
              </div>
            ))}
            <div className={`lab-callout tone-${scene.resultTone}`}>
              <div className="lab-callout-title">{scene.resultTitle}</div>
              <div className="lab-callout-line">{scene.resultText}</div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
