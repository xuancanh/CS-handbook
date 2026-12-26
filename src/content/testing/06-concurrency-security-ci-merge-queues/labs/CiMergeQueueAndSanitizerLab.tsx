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
  ShieldAlert,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'semantic-merge-conflict'
  | 'tsan-vector-clock'
  | 'loom-dpor-interleaving'
  | 'bazel-hermetic-cache';

interface PredictOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  modeTag: string;
  questionStem: string;
  options: PredictOption[];
  truth: string;
  toggleOffLabel: string;
  toggleOnLabel: string;
  metricsOff: [
    { k1: string; v1: string; k2: string; v2: string; k3: string; v3: string },
    { k1: string; v1: string; k2: string; v2: string; k3: string; v3: string },
    { k1: string; v1: string; k2: string; v2: string; k3: string; v3: string },
    { k1: string; v1: string; k2: string; v2: string; k3: string; v3: string },
  ];
  metricsOn: [
    { k1: string; v1: string; k2: string; v2: string; k3: string; v3: string },
    { k1: string; v1: string; k2: string; v2: string; k3: string; v3: string },
    { k1: string; v1: string; k2: string; v2: string; k3: string; v3: string },
    { k1: string; v1: string; k2: string; v2: string; k3: string; v3: string },
  ];
  stepSummariesOff: [string, string, string, string];
  stepSummariesOn: [string, string, string, string];
  verdictOff: { title: string; detail: string; status: 'ok' | 'warn' | 'danger' };
  verdictOn: { title: string; detail: string; status: 'ok' | 'warn' | 'danger' };
}

const PRESETS: Record<PresetId, LabPreset> = {
  'semantic-merge-conflict': {
    id: 'semantic-merge-conflict',
    shortLabel: '1. Semantic PR Conflict',
    title: 'Semantic Pull Request (PR) Conflict: Direct Merge vs. Speculative Merge Queue',
    modeTag: 'Continuous Integration (CI) · Merge Queue',
    questionStem:
      'PR #101 changes calcDiscount() to expect basis points (1500 = 15%) and updates pricing.ts. Concurrently, PR #102 branches from main@C0 and calls calcDiscount(15) in checkout.ts. Both pass CI individually with zero Git text conflicts. Predict what happens on direct merge:',
    options: [
      {
        id: 'main-breaks',
        label: 'Direct merge breaks main@C2; a Speculative Merge Queue catches & evicts PR #102 pre-merge',
      },
      {
        id: 'git-rejects',
        label: 'Git refuses the second merge with a textual diff conflict in checkout.ts',
      },
      {
        id: 'both-pass',
        label: 'main@C2 stays green because pricing.ts and checkout.ts are disjoint files',
      },
      {
        id: 'bisect-evicts-101',
        label: 'Bisection evicts PR #101 first even though PR #102 relies on the old signature',
      },
    ],
    truth: 'main-breaks',
    toggleOffLabel: 'Direct Merge (No Queue)',
    toggleOnLabel: 'Speculative Merge Queue + Bisect',
    metricsOff: [
      { k1: 'Base', v1: 'main@C0 (Green)', k2: 'PR #101', v2: 'pricing.ts (C0)', k3: 'PR #102', v3: 'checkout.ts (C0)' },
      { k1: 'PR #101 CI', v1: 'PASS on C0', k2: 'PR #102 CI', v2: 'PASS on C0', k3: 'Git Conflict', v3: '0 files overlap' },
      { k1: 'Merge Order', v1: '#101 -> C1, #102 -> C2', k2: 'main@C2 Build', v2: 'FAIL (0.15% vs 15%)', k3: 'Blast Radius', v3: 'All devs blocked!' },
      { k1: 'Main Health', v1: 'BROKEN RED', k2: 'Rollback Cost', v2: '18 min bisect + revert', k3: 'Root Cause', v3: 'Stale PR base C0' },
    ],
    metricsOn: [
      { k1: 'Base', v1: 'main@C0 (Green)', k2: 'Queue Depth', v2: '2 PRs queued', k3: 'Mode', v3: 'Speculative Batch' },
      { k1: 'Batch Build', v1: 'C0 + #101 + #102', k2: 'Batch Status', v2: 'FAIL (caught pre-merge!)', k3: 'main Status', v3: 'Still GREEN @ C0' },
      { k1: 'Bisection', v1: 'Test [C0 + #101]', k2: 'Result', v2: 'PASS -> fast-forward C1', k3: 'Evicted', v3: 'PR #102 rejected cleanly' },
      { k1: 'Main Health', v1: '100% GREEN', k2: 'Total Builds', v2: '2 (batch + bisect)', k3: 'Guarantee', v3: 'Tested serialized state' },
    ],
    stepSummariesOff: [
      'Inspect both Pull Requests branched from main@C0. PR #101 updates calcDiscount() to basis points; PR #102 adds a caller passing 15 (%). Commit to your prediction before advancing.',
      'Both PRs pass CI independently against stale main@C0! Because they touch disjoint files, Git auto-merge reports zero textual conflicts.',
      'PR #101 merges into main@C1, then PR #102 merges blindly on top to create main@C2. Checkout now grants a 0.15% discount instead of 15%—main turns RED for every engineer!',
      'Without a Merge Queue, green PRs routinely break main via semantic conflicts. The whole team suffers failing rebases until someone manually reverts PR #102.',
    ],
    stepSummariesOn: [
      'Inspect both queued PRs. Instead of trusting stale C0 CI results, the Speculative Merge Queue constructs temporary merge commits representing the exact future state of main.',
      'The queue runs a single speculative batch [C0 + #101 + #102] in parallel. It FAILS immediately—catching the semantic conflict BEFORE a single byte lands on main!',
      'Binary-search bisection splits the batch: [C0 + #101] passes and fast-forwards to main@C1, while PR #102 is flagged as incompatible with C1 and evicted back to its author.',
      'main remains 100% green at every commit. Speculative batching delivers O(1) latency when batches pass and O(log B) isolation when a bad PR enters.',
    ],
    verdictOff: {
      title: 'Semantic Conflict Broke main@C2 Despite Green PRs',
      detail: 'Disjoint files only avoid Git text conflicts—never behavioral or Application Programming Interface (API) drift. Testing PRs against stale base commits leaves main unprotected.',
      status: 'danger',
    },
    verdictOn: {
      title: 'Merge Queue Guaranteed Every Commit on main Passed CI',
      detail: 'By testing the serialized merge state [C0 + #101 + #102] and bisecting on failure, PR #101 landed safely and PR #102 never poisoned main.',
      status: 'ok',
    },
  },
  'tsan-vector-clock': {
    id: 'tsan-vector-clock',
    shortLabel: '2. TSan Vector Clocks',
    title: 'ThreadSanitizer (TSan) Shadow Memory & Vector-Clock Data Race Detection',
    modeTag: 'Internals · Dynamic Sanitizer',
    questionStem:
      'Thread T1 writes cache.ready = true (plain non-atomic store) and Thread T2 reads cache.ready without a mutex or Release/Acquire atomic fence. Predict what ThreadSanitizer (TSan) reports even if T1 happens to run first:',
    options: [
      {
        id: 'tsan-flags',
        label: 'TSan flags a Data Race because V_T2[T1] < write_epoch (no Happens-Before edge)',
      },
      {
        id: 'tsan-silent',
        label: 'TSan stays silent if T1 finishes its store 10 ms before T2 executes its load',
      },
      {
        id: 'asan-catches',
        label: 'AddressSanitizer (ASan) catches the race by poisoning cache.ready redzone bytes',
      },
      {
        id: 'ubsan-ignores',
        label: 'TSan only warns when both threads write different integers to the same word',
      },
    ],
    truth: 'tsan-flags',
    toggleOffLabel: 'Plain Store/Load (Racy)',
    toggleOnLabel: 'Atomic Release/Acquire (Sync)',
    metricsOff: [
      { k1: 'T1 Clock', v1: 'V_T1 = [2, 0]', k2: 'T2 Clock', v2: 'V_T2 = [0, 3]', k3: 'Shadow Cell', v3: 'Empty' },
      { k1: 'T1 Action', v1: 'WRITE 1B @ T1@2', k2: 'Shadow State', v2: '[T1, clk=2, W]', k3: 'Sync Edge', v3: 'None (plain store)' },
      { k1: 'T2 Action', v1: 'READ 1B @ T2@3', k2: 'HB Check', v2: '2 <= V_T2[T1]=0 ? NO!', k3: 'Overlap', v3: 'Same 1B offset' },
      { k1: 'TSan Verdict', v1: 'DATA RACE!', k2: 'Unit Test Result', v2: 'Passed 99.9% w/o TSan', k3: 'Risk', v3: 'Torn/stale reads on ARM' },
    ],
    metricsOn: [
      { k1: 'T1 Clock', v1: 'V_T1 = [2, 0]', k2: 'T2 Clock', v2: 'V_T2 = [0, 3]', k3: 'Sync Object', v3: 'Atomic<bool>' },
      { k1: 'T1 Action', v1: 'store(Release) @ T1@2', k2: 'Sync Slot', v2: 'S_atomic = [2, 0]', k3: 'Shadow State', v3: '[T1, clk=2, W]' },
      { k1: 'T2 Action', v1: 'load(Acquire) @ T2@4', k2: 'Clock Join', v2: 'V_T2 = max([0,4],[2,0])=[2,4]', k3: 'HB Check', v3: '2 <= V_T2[T1]=2 ? YES' },
      { k1: 'TSan Verdict', v1: 'RACE-FREE ✓', k2: 'Happens-Before', v2: 'T1@2 ->hb T2@4', k3: 'Overhead', v3: '~5-15x CPU, ~4x shadow' },
    ],
    stepSummariesOff: [
      'Inspect initial vector clocks V_T1=[2,0] and V_T2=[0,3]. Both threads access the same memory word without a shared lock or atomic synchronization. Predict TSan’s verdict.',
      'T1 executes a plain non-atomic write to cache.ready. TSan records shadow tuple [tid=T1, epoch=2, size=1B, isWrite=true] in the 4-cell shadow word.',
      'T2 executes a plain read. TSan checks whether the writer epoch (2) <= V_T2[T1] (0). Because 2 > 0, no Happens-Before (HB) edge links T1’s write to T2’s read!',
      'TSan fires WARNING: ThreadSanitizer: data race immediately—even on a single run where T1 happened to finish before T2, catching bugs that pass 99.9% of un-instrumented CI runs.',
    ],
    stepSummariesOn: [
      'Switch to Atomic Release/Acquire synchronization. Inspect the initial vector clocks before T1 publishes the ready flag.',
      'T1 performs store(true, Release), storing its vector clock [2, 0] into the synchronization object’s shadow clock S_atomic alongside the data write.',
      'T2 performs load(Acquire), joining its clock with S_atomic: V_T2 = max([0, 4], [2, 0]) = [2, 4]. Now V_T2[T1] = 2 >= write epoch 2!',
      'TSan verifies the Happens-Before (HB) edge T1@2 -> T2@4 and passes cleanly—proving both data publication and memory ordering are sound.',
    ],
    verdictOff: {
      title: 'Vector-Clock Check Caught Unsynchronized Access',
      detail: 'TSan does not wait for a crash or wrong output; any pair of conflicting accesses lacking a Happens-Before edge (write epoch > reader vector clock) is flagged deterministically.',
      status: 'danger',
    },
    verdictOn: {
      title: 'Release/Acquire Synchronizes Vector Clocks & Payload Reads',
      detail: 'Joining V_T2 with S_atomic establishes Happens-Before across threads, guaranteeing visibility of prior writes on weak memory architectures like ARM64.',
      status: 'ok',
    },
  },
  'loom-dpor-interleaving': {
    id: 'loom-dpor-interleaving',
    shortLabel: '3. Loom DPOR Capture',
    title: 'Stateless Model Checking: Standard Unit Test vs. Rust Loom DPOR',
    modeTag: 'Internals · Stateless Model Checking',
    questionStem:
      'Two threads execute `let v = c.load(Relaxed); c.store(v + 1, Relaxed);`. A standard unit test asserts `c == 2`. Predict how Loom Dynamic Partial Order Reduction (DPOR) finds the lost update (`c == 1`):',
    options: [
      {
        id: 'dpor-catches',
        label: 'Loom intercepts atomic yields and forces a preemption between load(0) and store(1) in ~2-4 schedules',
      },
      {
        id: 'needs-million',
        label: 'Loom must randomly run 1,000,000 stress iterations to trigger a CPU context switch',
      },
      {
        id: 'dpor-misses',
        label: 'DPOR skips the interleaving because load and store touch the same memory address',
      },
      {
        id: 'loom-random',
        label: 'Loom inserts random sleep() calls to perturb Operating System (OS) thread scheduling',
      },
    ],
    truth: 'dpor-catches',
    toggleOffLabel: 'Standard Unit Test',
    toggleOnLabel: 'Loom DPOR Explorer',
    metricsOff: [
      { k1: 'Scheduler', v1: 'Host OS (CFS)', k2: 'Schedule #1', v2: 'T1 runs, then T2', k3: 'Preemptions', v3: '0 mid-op' },
      { k1: 'T1 Trace', v1: 'load(0) -> store(1)', k2: 'T2 Trace', v2: 'load(1) -> store(2)', k3: 'Final Count', v3: '2 (PASS)' },
      { k1: 'Bug Exposed?', v1: 'NO (False Green)', k2: 'Confidence', v2: 'Illusion of safety', k3: 'Repro Seed', v3: 'None' },
      { k1: 'Prod Outcome', v1: 'Silent lost updates', k2: 'Escape Rate', v2: '99.9% pass in CI', k3: 'Fix Needed', v3: 'Systematic DPOR' },
    ],
    metricsOn: [
      { k1: 'Scheduler', v1: 'Loom DPOR Engine', k2: 'Conflict Edges', v2: 'load <-> store on c', k3: 'Pruned Trees', v3: 'Independent ops skipped' },
      { k1: 'Schedule #1', v1: 'T1(load,store)->T2', k2: 'Result #1', v2: 'count == 2', k3: 'Backtrack At', v3: 'T1 load(0) yield' },
      { k1: 'Schedule #2', v1: 'T1:load(0) | T2:load(0)', k2: 'Writes', v2: 'T2:store(1) -> T1:store(1)', k3: 'Final Count', v3: '1 (CAUGHT!)' },
      { k1: 'Loom Verdict', v1: 'PANIC: count 1 != 2', k2: 'Schedules Run', v2: '2 of 6 (DPOR pruned)', k3: 'Replay', v3: '100% deterministic path' },
    ],
    stepSummariesOff: [
      'Inspect the two-thread increment bug: both threads do non-atomic read-modify-write via separate load() and store() calls. Predict how standard vs. Loom execution behaves.',
      'Under a normal unit test, Thread T1 finishes load(0) and store(1) in ~5 nanoseconds before the OS even finishes spawning Thread T2!',
      'T2 observes 1, computes 1 + 1 = 2, and passes `assert_eq!(count, 2)` across 10,000 local runs—giving total false confidence.',
      'In production under multicore contention, two threads load(0) simultaneously and overwrite each other, silently losing updates.',
    ],
    stepSummariesOn: [
      'Loom replaces std::sync::atomic with instrumented mock atomics that yield control to Loom’s deterministic user-space scheduler on every atomic access.',
      'Schedule #1 runs T1 to completion then T2 (count == 2). Loom records conflicting accesses (loads/stores on the same atomic cell) and marks backtrack points.',
      'Schedule #2 backtracks right after T1’s load(0) and switches to T2! T2 also calls load(0) -> store(1), then T1 resumes and overwrites with store(1)!',
      'Assertion panics deterministically (`count == 1 != 2`) on Schedule #2! DPOR pruned redundant non-conflicting schedules and emits an exact replayable trace.',
    ],
    verdictOff: {
      title: 'Fast Local Execution Masks Non-Atomic Read-Modify-Write Bugs',
      detail: 'Because a single thread completes load+store in nanoseconds before sibling threads wake up, un-instrumented unit tests almost never hit the 2-instruction race window.',
      status: 'warn',
    },
    verdictOn: {
      title: 'Loom DPOR Systematically Hit the Exact Lost-Update Schedule',
      detail: 'Dynamic Partial Order Reduction avoids factorial schedule explosion by backtracking only at conflicting memory accesses—proving or breaking small concurrent primitives deterministically.',
      status: 'ok',
    },
  },
  'bazel-hermetic-cache': {
    id: 'bazel-hermetic-cache',
    shortLabel: '4. Bazel TIA & Cache',
    title: 'Hermetic Sandboxing, Test Impact Analysis (TIA) & Remote Action Cache',
    modeTag: 'SOTA · High-Velocity CI',
    questionStem:
      'A monorepo Directed Acyclic Graph (DAG) has //lib:crypto, //svc:billing (depends on crypto), and //svc:docs (independent). A PR edits //lib:crypto/hash.rs. Under Bazel TIA + Hermetic Action Cache, predict what executes:',
    options: [
      {
        id: 'only-affected',
        label: 'Only //lib:crypto and reverse-dependent //svc:billing run; //svc:docs hits the Remote Cache in 0 ms',
      },
      {
        id: 'all-rerun',
        label: 'All three test targets must rebuild and execute because one Rust file changed',
      },
      {
        id: 'billing-cached',
        label: '//svc:billing gets a Remote Cache Hit because its own directory files were not edited',
      },
      {
        id: 'sandbox-network',
        label: 'Hermetic sandboxing queries npm/crates.io over HTTPS on every cache miss to verify deps',
      },
    ],
    truth: 'only-affected',
    toggleOffLabel: 'Non-Hermetic Host Leak',
    toggleOnLabel: 'Hermetic Bazel Sandbox + TIA',
    metricsOff: [
      { k1: 'PR Diff', v1: '//lib:crypto/hash.rs', k2: 'Sandbox', v2: 'OFF (Host /etc read)', k3: 'Network', v3: 'Allowed (Flaky!)' },
      { k1: 'ActionKey', v1: 'Omits /etc/tz.conf', k2: 'Cache Lookup', v2: 'False HIT on stale tz!', k3: 'Docs Target', v3: 'Re-run unnecessarily' },
      { k1: 'Hidden Bug', v1: 'TZ=UTC vs PST leak', k2: 'CI Time', v2: '14m 20s (full suite)', k3: 'Trust', v3: 'Poisoned remote cache' },
      { k1: 'Verdict', v1: 'UNSOUND CACHE', k2: 'Fix', v2: 'Linux userns + no-net', k3: 'Impact', v3: 'Breaks prod on Friday' },
    ],
    metricsOn: [
      { k1: 'PR Diff', v1: '//lib:crypto/hash.rs', k2: 'Sandbox', v2: 'Linux userns (no net)', k3: 'Graph Query', v3: 'rdeps(//lib:crypto)' },
      { k1: 'crypto Key', v1: 'SHA-256 changed -> MISS', k2: 'billing Key', v2: 'Transitive input -> MISS', k3: 'docs Key', v3: 'Unchanged -> CACHE HIT' },
      { k1: 'Executed', v1: '2 of 3 targets (66%)', k2: 'Skipped', v2: '//svc:docs (0 ms)', k3: 'Total CI', v3: '1m 12s (-91% time)' },
      { k1: 'Verdict', v1: 'SOUND & FAST ✓', k2: 'Determinism', v2: 'Undeclared I/O blocked', k3: 'Cache Safety', v3: 'Content-addressed SHA-256' },
    ],
    stepSummariesOff: [
      'Inspect the 3-node monorepo DAG when //lib:crypto/hash.rs is edited. Notice the sandbox is disabled so tests can read undeclared host files and reach the internet.',
      'Because //svc:billing reads undeclared host `/etc/timezone`, two CI workers with different OS configs produce different results for the exact same ActionKey!',
      'Meanwhile, without Test Impact Analysis (TIA), CI blindly runs //svc:docs even though its transitive inputs never touched //lib:crypto—wasting 12 minutes of compute.',
      'Non-hermetic builds poison the Remote Action Cache: a passing cache entry from one host silently masks failures on another.',
    ],
    stepSummariesOn: [
      'Inspect the 3-node monorepo DAG with Bazel Hermetic Sandboxing (`--nosandbox_default_allow_network` / `tags = ["block-network"]`) and content-addressed ActionKeys enabled.',
      'Bazel computes `rdeps(//..., //lib:crypto)`: `//lib:crypto` and `//svc:billing` have updated input digests (Cache Miss), while `//svc:docs` has an identical `SHA-256` ActionKey.',
      '//svc:docs resolves instantly from the Remote Action Cache in 0 ms! Only //lib:crypto and //svc:billing execute inside network-isolated sandboxes.',
      'Hermeticity guarantees soundness (no undeclared `/etc` or network reads can poison cache keys), while TIA + Remote Caching slashes CI latency by up to 90%.',
    ],
    verdictOff: {
      title: 'Undeclared Host Inputs Poison Remote Action Caches',
      detail: 'If a test reads environment variables, system clocks, or network endpoints not hashed into its ActionKey, caching becomes unsound.',
      status: 'danger',
    },
    verdictOn: {
      title: 'Hermetic Sandboxing Makes TIA & Remote Caching 100% Sound',
      detail: 'Because every input (source, transitive libs, pinned toolchain, flags) is hashed into the SHA-256 ActionKey, skipping unchanged subgraphs is mathematically safe.',
      status: 'ok',
    },
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Trigger / Analyze',
  '3. Observe Trace',
  '4. Verdict & Fix',
] as const;

export function CiMergeQueueAndSanitizerLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('semantic-merge-conflict');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [remediationOn, setRemediationOn] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setRemediationOn(false);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ciq-anim-target',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, remediationOn, reducedMotion] }
  );

  const metrics = remediationOn ? preset.metricsOn[step] : preset.metricsOff[step];
  const stepSummary = remediationOn ? preset.stepSummariesOn[step] : preset.stepSummariesOff[step];
  const verdict = remediationOn ? preset.verdictOn : preset.verdictOff;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const bannerClass = !showVerdict
    ? ''
    : verdict.status === 'ok'
    ? 'lab-banner--ok'
    : verdict.status === 'warn'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Interactive Lab: Semantic Merge Queues, TSan/Loom Races & Hermetic Bazel Caching"
      badge="Staff CI & Concurrency · POE"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
              setRemediationOn(false);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector + Mode Toggle */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div className="step-pills">
            {(Object.keys(PRESETS) as PresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${presetId === id ? 'active' : ''}`}
                onClick={() => selectPreset(id)}
              >
                {PRESETS[id].shortLabel}
              </button>
            ))}
          </div>

          <div className="prim-controls">
            <button
              type="button"
              className={`step-btn ${!remediationOn ? 'danger-active' : ''}`}
              onClick={() => setRemediationOn(false)}
            >
              {preset.toggleOffLabel}
            </button>
            <button
              type="button"
              className={`step-btn ${remediationOn ? 'active' : ''}`}
              onClick={() => setRemediationOn(true)}
            >
              {preset.toggleOnLabel}
            </button>
          </div>
        </div>

        {/* Step Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div className="step-pills">
            {STEP_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                className={`step-pill ${step === idx ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              >
                {lbl}
              </button>
            ))}
          </div>
          <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
            {preset.modeTag}
          </span>
        </div>

        {/* Step-0 POE Prediction Question Stem Directly Above Predict: Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.6rem 0.85rem',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)', lineHeight: 1.45 }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--accent)',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {preset.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
                style={{ textAlign: 'left' }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Telemetry Bar */}
        <div className="lab-grid-3 ciq-anim-target">
          <div className="panel-box" style={{ padding: '0.45rem 0.7rem' }}>
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{metrics.k1}</div>
            <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>{metrics.v1}</div>
          </div>
          <div className="panel-box" style={{ padding: '0.45rem 0.7rem' }}>
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{metrics.k2}</div>
            <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>{metrics.v2}</div>
          </div>
          <div className="panel-box" style={{ padding: '0.45rem 0.7rem' }}>
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{metrics.k3}</div>
            <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text)' }}>{metrics.v3}</div>
          </div>
        </div>

        {/* Visual Stage SVG */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', fontSize: '0.78rem' }}>
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {remediationOn ? preset.toggleOnLabel : preset.toggleOffLabel}
            </span>
          </div>

          <LabDiagramSvg presetId={presetId} step={step} remediationOn={remediationOn} />
        </div>

        {/* Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && verdict.status === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && verdict.status === 'warn' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && verdict.status === 'danger' && (
                <ShieldAlert size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {stepSummary}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.3rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict ({verdict.title}):</strong> {verdict.detail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : 'Prediction differed — inspect Step 2–3 trace'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}

function LabDiagramSvg({
  presetId,
  step,
  remediationOn,
}: {
  presetId: PresetId;
  step: number;
  remediationOn: boolean;
}) {
  if (presetId === 'semantic-merge-conflict') {
    return (
      <svg
        viewBox="0 0 820 218"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
        role="img"
        aria-label="Semantic merge conflict timeline comparing direct merge breaking main versus speculative merge queue with bisection"
      >
        <defs>
          <marker id="ciq-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
          <marker id="ciq-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
          </marker>
          <marker id="ciq-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
        </defs>

        <rect x="8" y="8" width="804" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />

        {/* Base commit C0 */}
        <rect x="24" y="82" width="136" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
        <text x="92" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          main@C0
        </text>
        <text x="92" y="122" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
          calcDiscount(pct)
        </text>

        {/* PR #101 */}
        <path d="M 160 95 L 222 54" fill="none" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ciq-arr)" />
        <rect x="226" y="22" width="194" height="62" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="323" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          PR #101 (pricing.ts)
        </text>
        <text x="323" y="58" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
          Switch API to bps (1500 = 15%)
        </text>
        <text x="323" y="74" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={step >= 1 ? 'var(--ok)' : 'var(--text-muted)'}>
          {step >= 1 ? 'CI on C0: GREEN ✓' : 'Pending CI on C0'}
        </text>

        {/* PR #102 */}
        <path d="M 160 126 L 222 162" fill="none" stroke="var(--teal)" strokeWidth="1.7" markerEnd="url(#ciq-arr)" />
        <rect x="226" y="132" width="194" height="62" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
        <text x="323" y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
          PR #102 (checkout.ts)
        </text>
        <text x="323" y="168" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
          New caller passes calcDiscount(15)
        </text>
        <text x="323" y="184" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={step >= 1 ? 'var(--ok)' : 'var(--text-muted)'}>
          {step >= 1 ? 'CI on C0: GREEN ✓' : 'Pending CI on C0'}
        </text>

        {/* Right Side: Naive Direct Merge vs Speculative Queue */}
        {!remediationOn ? (
          <g className="ciq-anim-target">
            <path d="M 420 53 L 484 78" fill="none" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ciq-arr)" />
            <path d="M 420 163 L 484 140" fill="none" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#ciq-arr-bad)" />

            <rect
              x="488"
              y="32"
              width="306"
              height="156"
              rx="8"
              fill={step >= 2 ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
              stroke={step >= 2 ? 'var(--danger)' : 'var(--border-strong)'}
              strokeWidth="1.7"
            />
            <text x="641" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--danger)' : 'var(--text)'}>
              {step < 2 ? 'Direct Merge Target: main' : 'main@C2 = C0 + #101 + #102 [RED!]'}
            </text>
            <text x="641" y="76" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
              {step < 2
                ? '0 overlapping lines -> Git merges both blindly'
                : 'PR #101 landed -> main@C1; PR #102 landed -> main@C2'}
            </text>
            <rect x="506" y="92" width="270" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="641" y="111" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--danger)' : 'var(--text-muted)'}>
              {step >= 2 ? 'checkout calls calcDiscount(15) -> 0.15%!' : 'Awaiting blind merge onto main...'}
            </text>
            <text x="641" y="127" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
              {step >= 3 ? 'Every developer pulling main now fails CI!' : 'No pre-merge serialized verification'}
            </text>
            <text x="641" y="168" textAnchor="middle" fontSize="9.4" fontWeight="700" fill={step >= 2 ? 'var(--danger)' : 'var(--text-muted)'}>
              {step >= 2 ? '✗ Semantic Conflict Escaped to main' : 'Prediction window (Step 0/1)'}
            </text>
          </g>
        ) : (
          <g className="ciq-anim-target">
            <path d="M 420 53 L 484 72" fill="none" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ciq-arr)" />
            <path d="M 420 163 L 484 140" fill="none" stroke="var(--teal)" strokeWidth="1.7" markerEnd="url(#ciq-arr)" />

            <rect x="488" y="22" width="306" height="82" rx="8" fill={step >= 1 ? 'var(--warn-soft)' : 'var(--bg-elevated)'} stroke={step >= 1 ? 'var(--warn)' : 'var(--border-strong)'} strokeWidth="1.5" />
            <text x="641" y="42" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
              Speculative Batch [C0 + #101 + #102]
            </text>
            <text x="641" y="60" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
              {step === 0 ? 'Queued before touching main@C0' : 'Batch CI FAILED pre-merge -> trigger bisect!'}
            </text>
            <text x="641" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
              main@C0 stays 100% protected &amp; GREEN
            </text>

            <rect x="488" y="116" width="306" height="78" rx="8" fill={step >= 2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={step >= 2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
            <text x="641" y="137" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              {step < 2 ? 'Bisection Engine (Idle)' : 'Bisect Result: Fast-Forward main@C1'}
            </text>
            <text x="641" y="156" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
              {step < 2 ? 'Isolates culprit if batch fails' : '[C0 + #101] PASS -> Merged!'}
            </text>
            <text x="641" y="174" textAnchor="middle" fontSize="9" fontWeight="700" fill={step >= 2 ? 'var(--danger)' : 'var(--text-muted)'}>
              {step < 2 ? 'O(log B) isolation bound' : 'PR #102 evicted to author (stale API)'}
            </text>
          </g>
        )}
      </svg>
    );
  }

  if (presetId === 'tsan-vector-clock') {
    return (
      <svg
        viewBox="0 0 820 218"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
        role="img"
        aria-label="ThreadSanitizer vector clock and shadow memory cell comparison between unsynchronized race and Release Acquire synchronization"
      >
        <defs>
          <marker id="tsan-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
          <marker id="tsan-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
        </defs>

        <rect x="8" y="8" width="804" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />

        {/* Thread T1 */}
        <rect x="24" y="24" width="236" height="74" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="142" y="45" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          Thread T1 · V_T1 = [2, 0]
        </text>
        <text x="142" y="64" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
          {remediationOn ? 'ready.store(true, Release)' : 'cache.ready = true  // plain'}
        </text>
        <text x="142" y="82" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
          {step >= 1 ? 'Executed at epoch T1@2' : 'Pending write at T1@2'}
        </text>

        {/* Thread T2 */}
        <rect x="24" y="122" width="236" height="74" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
        <text x="142" y="143" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
          Thread T2 · V_T2 = {remediationOn && step >= 2 ? '[2, 4]' : '[0, 3]'}
        </text>
        <text x="142" y="162" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
          {remediationOn ? 'ready.load(Acquire)' : 'if (cache.ready)  // plain'}
        </text>
        <text x="142" y="180" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
          {step >= 2 ? 'Checks V_T2[T1] vs shadow clk' : 'Pending read at T2@3'}
        </text>

        {/* Shadow Memory Cell */}
        <path d="M 260 61 L 322 86" fill="none" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#tsan-arr)" />
        <path d="M 260 159 L 322 132" fill="none" stroke={remediationOn ? 'var(--ok)' : 'var(--accent)'} strokeWidth="1.7" markerEnd={remediationOn ? 'url(#tsan-arr-ok)' : 'url(#tsan-arr)'} />

        <rect x="326" y="44" width="224" height="130" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
        <text x="438" y="66" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
          TSan Shadow Cell (4x64b)
        </text>
        <rect x="342" y="78" width="192" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
        <text x="438" y="100" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          {step >= 1 ? '[tid=T1 | clk=2 | 1B | WRITE]' : '[empty shadow slot]'}
        </text>
        <rect x="342" y="122" width="192" height="38" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="438" y="139" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {remediationOn
            ? 'Sync Var S_atomic = [2, 0]'
            : 'No Sync Var (plain memory)'}
        </text>
        <text x="438" y="153" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
          {step >= 2 ? (remediationOn ? 'Join: max([0,4],[2,0])=[2,4]' : 'V_T2[T1] = 0 < write clk 2') : 'Awaiting T2 access check'}
        </text>

        {/* Verdict Box */}
        <line x1="550" y1="109" x2="584" y2="109" stroke={remediationOn ? 'var(--ok)' : 'var(--danger)'} strokeWidth="1.8" markerEnd={remediationOn ? 'url(#tsan-arr-ok)' : 'url(#tsan-arr)'} />
        <rect
          x="588"
          y="44"
          width="206"
          height="130"
          rx="8"
          fill={
            step < 2
              ? 'var(--bg-elevated)'
              : remediationOn
              ? 'var(--ok-soft)'
              : 'var(--danger-soft)'
          }
          stroke={
            step < 2
              ? 'var(--border-strong)'
              : remediationOn
              ? 'var(--ok)'
              : 'var(--danger)'
          }
          strokeWidth="1.7"
        />
        <text
          x="691"
          y="74"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill={step < 2 ? 'var(--text)' : remediationOn ? 'var(--ok)' : 'var(--danger)'}
        >
          {step < 2 ? 'HB Check Pending' : remediationOn ? 'HAPPENS-BEFORE ✓' : 'DATA RACE ✗'}
        </text>
        <text x="691" y="98" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          {step < 2 ? 'Compare clk <= V_T2[T1]' : remediationOn ? 'write(2) <= V_T2[T1](2)' : 'write(2) > V_T2[T1](0)'}
        </text>
        <text x="691" y="122" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
          {step < 2
            ? 'Step forward to check clock'
            : remediationOn
            ? 'Ordered on x86 & ARM64'
            : 'Compiler/CPU may reorder!'}
        </text>
        <text x="691" y="152" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={remediationOn ? 'var(--ok)' : 'var(--danger)'}>
          {step >= 3 ? (remediationOn ? 'Zero TSan Warnings' : 'Caught in 1 TSan Run') : ''}
        </text>
      </svg>
    );
  }

  if (presetId === 'loom-dpor-interleaving') {
    return (
      <svg
        viewBox="0 0 820 218"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
        role="img"
        aria-label="Comparison of standard unit test missing lost update versus Loom DPOR forcing preemption between load and store"
      >
        <rect x="8" y="8" width="804" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />

        {/* Schedule 1 */}
        <rect x="24" y="24" width="772" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.4" />
        <text x="38" y="45" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          Schedule #1 (Standard OS Run): Sequential Fast-Path -&gt; count == 2 (PASS)
        </text>
        <rect x="38" y="56" width="130" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="103" y="75" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">T1: load() -&gt; 0</text>
        <rect x="178" y="56" width="130" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="243" y="75" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">T1: store(1)</text>
        <rect x="332" y="56" width="130" height="30" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
        <text x="397" y="75" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">T2: load() -&gt; 1</text>
        <rect x="472" y="56" width="130" height="30" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
        <text x="537" y="75" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">T2: store(2)</text>
        <rect x="626" y="56" width="154" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="703" y="75" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">assert(2 == 2) ✓</text>

        {/* Schedule 2 */}
        <rect
          x="24"
          y="114"
          width="772"
          height="82"
          rx="8"
          fill={remediationOn && step >= 2 ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
          stroke={remediationOn && step >= 2 ? 'var(--danger)' : 'var(--border-strong)'}
          strokeWidth="1.5"
        />
        <text
          x="38"
          y="135"
          fontSize="10.2"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill={remediationOn ? 'var(--danger)' : 'var(--text-muted)'}
        >
          {remediationOn
            ? 'Schedule #2 (Loom DPOR Backtrack): Preempt After T1 load(0) -> count == 1 (BUG CAUGHT!)'
            : 'Schedule #2 (Unexplored by Standard Unit Test): Never Hit in 10,000 CI Runs'}
        </text>
        <rect x="38" y="148" width="130" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="103" y="168" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">T1: load() -&gt; 0</text>
        <rect x="178" y="148" width="130" height="32" rx="5" fill="var(--teal-soft)" stroke={remediationOn && step >= 2 ? 'var(--danger)' : 'var(--teal)'} strokeWidth={remediationOn && step >= 2 ? 1.8 : 1} />
        <text x="243" y="168" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">T2: load() -&gt; 0</text>
        <rect x="318" y="148" width="130" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
        <text x="383" y="168" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">T2: store(1)</text>
        <rect x="458" y="148" width="144" height="32" rx="5" fill="var(--accent-soft)" stroke={remediationOn && step >= 2 ? 'var(--danger)' : 'var(--accent)'} strokeWidth={remediationOn && step >= 2 ? 1.8 : 1} />
        <text x="530" y="168" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">T1: store(1) [CLOBBER]</text>
        <rect
          x="626"
          y="148"
          width="154"
          height="32"
          rx="5"
          fill={remediationOn && step >= 2 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
          stroke={remediationOn && step >= 2 ? 'var(--danger)' : 'var(--border)'}
        />
        <text
          x="703"
          y="168"
          textAnchor="middle"
          fontSize="9.4"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill={remediationOn && step >= 2 ? 'var(--danger)' : 'var(--text-muted)'}
        >
          {remediationOn && step >= 2 ? 'PANIC: 1 != 2 ✗' : 'Never sampled'}
        </text>
      </svg>
    );
  }

  // bazel-hermetic-cache
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Bazel build Directed Acyclic Graph showing selective Test Impact Analysis re-running crypto and billing while docs gets a remote cache hit"
    >
      <defs>
        <marker id="bzl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="804" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />

      {/* Node 1: //lib:crypto */}
      <rect x="26" y="28" width="224" height="74" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="138" y="50" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        //lib:crypto (EDITED)
      </text>
      <text x="138" y="68" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        hash.rs SHA-256: a94f -&gt; c21b
      </text>
      <text x="138" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        {step >= 1 ? 'Cache MISS -> Execute Test' : 'Modified input file'}
      </text>

      {/* Edge crypto -> billing */}
      <line x1="250" y1="65" x2="314" y2="65" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bzl-arr)" />
      <text x="282" y="56" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        deps
      </text>

      {/* Node 2: //svc:billing */}
      <rect
        x="318"
        y="28"
        width="234"
        height="74"
        rx="8"
        fill={remediationOn ? 'var(--accent-soft)' : 'var(--danger-soft)'}
        stroke={remediationOn ? 'var(--accent)' : 'var(--danger)'}
        strokeWidth="1.6"
      />
      <text
        x="435"
        y="50"
        textAnchor="middle"
        fontSize="10.8"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill={remediationOn ? 'var(--accent)' : 'var(--danger)'}
      >
        //svc:billing (rdep)
      </text>
      <text x="435" y="68" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        {remediationOn ? 'ActionKey includes crypto@c21b' : 'Reads undeclared /etc/tz!'}
      </text>
      <text x="435" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={remediationOn ? 'var(--accent)' : 'var(--danger)'}>
        {step >= 1 ? (remediationOn ? 'Cache MISS -> Hermetic Re-test' : 'POISONED CACHE HIT!') : 'Transitive dependent'}
      </text>

      {/* Node 3: //svc:docs */}
      <rect
        x="26"
        y="122"
        width="526"
        height="72"
        rx="8"
        fill={remediationOn ? 'var(--ok-soft)' : 'var(--warn-soft)'}
        stroke={remediationOn ? 'var(--ok)' : 'var(--warn)'}
        strokeWidth="1.5"
      />
      <text
        x="289"
        y="144"
        textAnchor="middle"
        fontSize="10.8"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill={remediationOn ? 'var(--ok)' : 'var(--warn)'}
      >
        //svc:docs (Independent Subgraph)
      </text>
      <text x="289" y="162" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        ActionKey = SHA-256(docs_srcs, pinned_toolchain, sandbox_env) = 88d1 (Unchanged)
      </text>
      <text x="289" y="180" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={remediationOn ? 'var(--ok)' : 'var(--warn)'}>
        {step >= 2
          ? remediationOn
            ? 'Remote Action Cache HIT -> 0 ms (Safely Skipped by TIA!)'
            : 'No TIA -> Waste 12 min re-running unaffected docs suite'
          : 'Zero dependency edge from //lib:crypto'}
      </text>

      {/* Right Summary Box */}
      <rect x="572" y="28" width="224" height="166" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="684" y="50" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sandbox &amp; Cache Contract
      </text>
      <text x="684" y="74" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        {remediationOn ? '• --nosandbox_default_allow_network' : '• Host network & /etc open'}
      </text>
      <text x="684" y="94" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        {remediationOn ? '• Explicit input tree digest' : '• Implicit host env leaks'}
      </text>
      <text x="684" y="114" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        {remediationOn ? '• Sound rdeps() selection' : '• Coarse full-repo rebuild'}
      </text>
      <rect
        x="588"
        y="132"
        width="192"
        height="46"
        rx="6"
        fill={remediationOn ? 'var(--ok-soft)' : 'var(--danger-soft)'}
        stroke={remediationOn ? 'var(--ok)' : 'var(--danger)'}
      />
      <text x="684" y="152" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={remediationOn ? 'var(--ok)' : 'var(--danger)'}>
        {remediationOn ? 'CI Time: 1m 12s (-91%)' : 'CI Time: 14m 20s (Unsound)'}
      </text>
      <text x="684" y="168" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        {remediationOn ? 'Zero cache poisoning' : 'Flaky cross-runner hits'}
      </text>
    </svg>
  );
}
