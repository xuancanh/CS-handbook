import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ScenarioId = 'lifo-fifo' | 'last-item-race' | 'wrap-resize';
type FencePolicy = 'seq-cst' | 'relaxed-bug';

interface DequeStep {
  label: string;
  top: number;
  bottom: number;
  visibleTopToOwner: number;
  visibleBottomToThief: number;
  cap: number;
  slots: (string | null)[];
  ownerAction: string;
  ownerLocal: string;
  thiefAction: string;
  thiefLocal: string;
  fenceNote: string;
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
  explanation: string;
  highlightOwner?: boolean;
  highlightThief?: boolean;
  raceConflict?: boolean;
}

const SCENARIO_META: Record<
  ScenarioId,
  { id: ScenarioId; short: string; title: string }
> = {
  'lifo-fifo': {
    id: 'lifo-fifo',
    short: '1. Owner LIFO vs Thief FIFO',
    title: 'Owner pushes/pops hot bottom (LIFO) while Thief steals oldest top (FIFO)',
  },
  'last-item-race': {
    id: 'last-item-race',
    short: '2. Store-Buffer Race (t=3, b=5)',
    title: 'Owner pop() vs Thief steal() under Store Buffering (SeqCst Fence vs Relaxed Bug)',
  },
  'wrap-resize': {
    id: 'wrap-resize',
    short: '3. Wrap-Around & Grow (SMR)',
    title: 'Monotonic 64-bit indices mask into circular buffer & trigger 2× array grow',
  },
};

function getSteps(scenario: ScenarioId, fencePolicy: FencePolicy): DequeStep[] {
  if (scenario === 'lifo-fifo') {
    return [
      {
        label: 'Initial Empty',
        top: 0,
        bottom: 0,
        visibleTopToOwner: 0,
        visibleBottomToThief: 0,
        cap: 4,
        slots: [null, null, null, null],
        ownerAction: 'Idle (ready to spawn root task)',
        ownerLocal: 'b = 0, t = —',
        thiefAction: 'Idle (scanning victim P0)',
        thiefLocal: 't = —, b = —',
        fenceNote: 'top = 0, bottom = 0 → empty (size = b − t = 0)',
        bannerTone: '',
        explanation:
          'Step 0 (POE Predict): Worker 0 owns a 4-slot circular array (buf[0..3]). If Owner pushes T0, T1, T2 and calls pop() while Thief steals concurrently, which task does each take and which side skips CAS? Click Next to observe.',
      },
      {
        label: 'Owner push(T0, T1, T2)',
        top: 0,
        bottom: 3,
        visibleTopToOwner: 0,
        visibleBottomToThief: 3,
        cap: 4,
        slots: ['T0', 'T1', 'T2', null],
        ownerAction: '3× push(): buf[0]=T0, buf[1]=T1, buf[2]=T2; bottom.store(3, release)',
        ownerLocal: 'b = 3 (no CAS needed!)',
        thiefAction: 'Idle (waking up)',
        thiefLocal: 't = —, b = —',
        fenceNote: 'Owner-only writes to bottom need 0 atomic RMWs (store-release publishes buf slots)',
        bannerTone: 'lab-banner--ok',
        explanation:
          'Owner forks 3 subtasks: T0 (largest root remainder), T1, and T2 (smallest leaf). Because only the Owner mutates bottom, push() uses a plain store(release) — zero CAS or RFO retries.',
        highlightOwner: true,
      },
      {
        label: 'Owner pop() → T2 (LIFO)',
        top: 0,
        bottom: 2,
        visibleTopToOwner: 0,
        visibleBottomToThief: 2,
        cap: 4,
        slots: ['T0', 'T1', 'T2', null],
        ownerAction: 'pop(): b = 3−1 = 2; seq_cst fence; reads t = 0 (< 2) → takes T2!',
        ownerLocal: 'b = 2, t = 0, took T2',
        thiefAction: 'steal() begins: t = top.load(acquire) = 0',
        thiefLocal: 't = 0, b = 2',
        fenceNote: 'size = 2 − 0 = 2 > 0: Owner takes T2 directly WITHOUT a CAS!',
        bannerTone: 'lab-banner--ok',
        explanation:
          'Owner immediately executes T2 (just pushed → hot in L1/L2 cache!). Since t = 0 < b = 2, the deque has ≥ 2 elements before pop, so Owner skips CAS completely and simply returns T2.',
        highlightOwner: true,
      },
      {
        label: 'Thief steal() → T0 (FIFO)',
        top: 1,
        bottom: 2,
        visibleTopToOwner: 1,
        visibleBottomToThief: 2,
        cap: 4,
        slots: ['T0', 'T1', 'T2', null],
        ownerAction: 'Running T2 locally (L1 cache hit)',
        ownerLocal: 'b = 2, running T2',
        thiefAction: 'CAS(&top, 0 → 1, seq_cst) SUCCEEDS → steals T0!',
        thiefLocal: 't: 0→1, stole T0',
        fenceNote: 'Disjoint ends: Owner touched slot[2], Thief took slot[0] → zero contention',
        bannerTone: 'lab-banner--ok',
        explanation:
          'Thief steals from top = 0 (T0, the oldest and largest subtree!) via CAS(&top, 0, 1). Notice Owner and Thief touched opposite ends of the deque, maximizing stolen work per cross-core cache miss.',
        highlightThief: true,
      },
    ];
  }

  if (scenario === 'last-item-race') {
    const isSeqCst = fencePolicy === 'seq-cst';
    return [
      {
        label: '2 Items Left (t=3, b=5)',
        top: 3,
        bottom: 5,
        visibleTopToOwner: 3,
        visibleBottomToThief: 5,
        cap: 4,
        slots: ['T4', null, null, 'T3'],
        ownerAction: 'Ready to call pop() to take T4 (at index 4 → slot 0)',
        ownerLocal: 'b = 5, t = ?',
        thiefAction: 'Thieves ready to call steal() at top (index 3 → slot 3)',
        thiefLocal: 't = ?, b = ?',
        fenceNote: isSeqCst
          ? 'Fence Mode: memory_order_seq_cst Store-Load barrier enabled in pop()'
          : 'Fence Mode: RELAXED ONLY (Core 0 store buffer hides bottom=4!)',
        bannerTone: '',
        explanation:
          isSeqCst
            ? 'Step 0 (POE Predict · SeqCst Mode): T3 sits at index 3 and T4 at index 4 (top = 3, bottom = 5). Predict what happens when Owner calls pop() while Thief A & Thief B steal concurrently with a SeqCst fence: can both Owner and Thief B claim T4? Click Next to observe.'
            : 'Step 0 (POE Predict · Relaxed Bug Mode): T3 sits at index 3 and T4 at index 4 (top = 3, bottom = 5). Predict what happens when Owner calls pop() WITHOUT a SeqCst fence while Thief A & Thief B steal concurrently: how can store buffering run T4 twice? Click Next to observe.',
      },
      {
        label: 'Store(b=4) + Fence',
        top: 3,
        bottom: 4,
        visibleTopToOwner: 3,
        visibleBottomToThief: isSeqCst ? 4 : 5,
        cap: 4,
        slots: ['T4', null, null, 'T3'],
        ownerAction: isSeqCst
          ? 'bottom.store(4, relaxed) + SEQ_CST FENCE (drains store buffer!)'
          : 'bottom.store(4, relaxed) — buffered in Core 0 Store Buffer!',
        ownerLocal: 'b = 4',
        thiefAction: 'Thief A steals T3: CAS(&top, 3 → 4) succeeds; Thief B starts steal()',
        thiefLocal: 'Thief B reads t = 4',
        fenceNote: isSeqCst
          ? 'MFENCE / DMB ISH orders Owner store(b=4) before Owner load(top)'
          : 'NO MFENCE: Core 0 store(b=4) is invisible to Core 1 while Core 0 reads top!',
        bannerTone: isSeqCst ? 'lab-banner--warn' : 'lab-banner--danger',
        explanation: isSeqCst
          ? 'Owner writes bottom = 4 and issues a SeqCst fence, draining its store buffer before loading top. Concurrently, Thief A steals T3 (top: 3 → 4) and Thief B begins steal().'
          : 'BUG PATH: Without a SeqCst fence, bottom = 4 sits in Owner’s store buffer. Thief A steals T3 (top: 3 → 4), while Owner speculatively loads stale top = 3 and Thief B loads stale bottom = 5!',
        highlightOwner: true,
        highlightThief: true,
      },
      {
        label: 'Cross-Check Indices',
        top: 4,
        bottom: 4,
        visibleTopToOwner: isSeqCst ? 4 : 3,
        visibleBottomToThief: isSeqCst ? 4 : 5,
        cap: 4,
        slots: ['T4', null, null, null],
        ownerAction: isSeqCst
          ? 'Owner loads top = 4 (sees Thief A’s CAS!) → t == b (4 == 4), enters CAS path!'
          : 'Owner loaded stale t = 3 (< b = 4) → SKIPS CAS and claims T4!',
        ownerLocal: isSeqCst ? 't = 4, b = 4 → must CAS!' : 't = 3 < b = 4 → NO CAS!',
        thiefAction: isSeqCst
          ? 'Thief B loads b = 4 (t >= b → EMPTY, aborts!) or races CAS(4→5)'
          : 'Thief B loads STALE b = 5 from coherence → sees 4 < 5 → runs CAS!',
        thiefLocal: isSeqCst ? 't = 4, b = 4 → ABORT' : 't = 4, stale b = 5 → CAS!',
        fenceNote: isSeqCst
          ? 'SeqCst total order forbids both missing each other’s update (SB litmus test, Ch 2)'
          : 'SB Litmus Failure: Owner missed top=4 AND Thief B missed bottom=4!',
        bannerTone: isSeqCst ? 'lab-banner--ok' : 'lab-banner--danger',
        explanation: isSeqCst
          ? 'The SeqCst Store-Load barrier enforces the SB invariant (Ch 2): Thief B observes bottom = 4 (t >= b → EMPTY) and aborts, while Owner sees top = 4 and enters the CAS arbitration branch.'
          : 'Store Buffering hazard (Ch 2)! Owner loaded top = 3 before Thief A’s update (or before bottom = 4 drained), so Owner thinks ≥ 2 items remain and skips CAS—while Thief B sees stale bottom = 5!',
        highlightOwner: true,
        highlightThief: true,
      },
      {
        label: 'CAS Arbitration / Outcome',
        top: 5,
        bottom: 5,
        visibleTopToOwner: 5,
        visibleBottomToThief: 5,
        cap: 4,
        slots: [null, null, null, null],
        ownerAction: isSeqCst
          ? 'Owner runs CAS(&top, 4 → 5): WINS! Takes T4, restores bottom = 5.'
          : 'Owner ALREADY returned T4 without CAS (thinks size was ≥ 2)!',
        ownerLocal: isSeqCst ? 'Won CAS(4→5) → owns T4!' : 'Returned T4 (no CAS!)',
        thiefAction: isSeqCst
          ? 'Thief B already aborted (or loses CAS(4→5) and returns EMPTY)'
          : 'Thief B wins CAS(&top, 4 → 5) → ALSO steals and runs T4!',
        thiefLocal: isSeqCst ? 'Returned EMPTY (safe)' : 'Stole T4! (BOTH ran T4!)',
        fenceNote: isSeqCst
          ? 'EXACTLY ONE thread executes T4; empty invariant top == bottom == 5 holds'
          : 'SAFETY VIOLATION: Both Owner and Thief B execute T4! SeqCst fence is mandatory.',
        bannerTone: isSeqCst ? 'lab-banner--ok' : 'lab-banner--danger',
        explanation: isSeqCst
          ? 'Linearizable Outcome: Only Owner executes T4 (via winning CAS(4→5)) and restores bottom = top + 1 = 5. Note that even if Owner had lost CAS(4→5), Owner still sets bottom = t + 1 so bottom never lags below top.'
          : 'Without SeqCst in pop(), Owner bypassed CAS because t=3 < b=4, while Thief B saw stale b=5 and won CAS(4→5). Both threads execute T4 once—a silent memory/logic corruption!',
        raceConflict: !isSeqCst,
      },
    ];
  }

  // wrap-resize scenario
  return [
    {
      label: 'Near Capacity (b−t = 4)',
      top: 10,
      bottom: 14,
      visibleTopToOwner: 10,
      visibleBottomToThief: 14,
      cap: 4,
      slots: ['T12', 'T13', 'T10', 'T11'],
      ownerAction: 'Deque holds 4 tasks across wrapped indices 10..13 (mod 4)',
      ownerLocal: 'b = 14, t = 10 (cap = 4)',
      thiefAction: 'Thief currently reading old buf[10 & 3] = buf[2]',
      thiefLocal: 't = 10 (reading old array!)',
      fenceNote: 'Index masking: 10&3=2, 11&3=3, 12&3=0, 13&3=1 (monotonic indices never wrap)',
      bannerTone: '',
      explanation:
        'Step 0 (POE Predict): Notice top = 10 and bottom = 14 never reset to 0 (preventing index-ABA), and the 4-slot array is full. When Owner pushes T14 and calls grow() to double capacity to 8, why is immediate free(old_arr) unsafe while a Thief is reading slot[2]? Click Next to observe.',
    },
    {
      label: 'Allocate & Copy 2× Array',
      top: 10,
      bottom: 14,
      visibleTopToOwner: 10,
      visibleBottomToThief: 14,
      cap: 8,
      slots: ['—', '—', 'T10', 'T11', 'T12', 'T13', '—', '—'],
      ownerAction: 'grow(): allocates new buf[8]; copies i ∈ [10..13] into i & 7 (slots 2..5)',
      ownerLocal: 'new_arr (cap=8) populated',
      thiefAction: 'Still holds pointer to OLD buf[4]!',
      thiefLocal: 'reading old_arr[2] = T10',
      fenceNote: 'Slots copied preserving (i & new_mask): 10→2, 11→3, 12→4, 13→5',
      bannerTone: 'lab-banner--warn',
      explanation:
        'Owner allocates a 2× array (cap = 8) and copies items [top..bottom−1] to their new modulo-8 positions BEFORE publishing the pointer. Crucially, a concurrent Thief may still hold a pointer to the old cap = 4 array!',
      highlightOwner: true,
    },
    {
      label: 'Publish Array + Push T14',
      top: 10,
      bottom: 15,
      visibleTopToOwner: 10,
      visibleBottomToThief: 15,
      cap: 8,
      slots: ['—', '—', 'T10', 'T11', 'T12', 'T13', 'T14', '—'],
      ownerAction: 'array.store(new_arr, release); buf[14 & 7]=T14; bottom.store(15, release)',
      ownerLocal: 'b = 15, cap = 8',
      thiefAction: 'Finishes steal on old_arr[2], OR retries & loads new_arr(acquire)',
      thiefLocal: 'old_arr retired to SMR!',
      fenceNote: 'NEVER free(old_arr) immediately → retire via EBR/HP or keep garbage list (Ch 4)',
      bannerTone: 'lab-banner--ok',
      explanation:
        'Owner publishes new_arr with release semantics, writes T14 at slot 6 (14 & 7), and advances bottom to 15. Because an idle Thief could still be reading old_arr[2], Chase–Lev MUST NOT free(old_arr) immediately — production runtimes either retire old arrays via Epoch SMR (Ch 4) or keep a linked garbage list until join.',
      highlightOwner: true,
      highlightThief: true,
    },
  ];
}

export function WorkStealingDequeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenario, setScenario] = useState<ScenarioId>('lifo-fifo');
  const [fencePolicy, setFencePolicy] = useState<FencePolicy>('seq-cst');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const steps = getSteps(scenario, fencePolicy);
  const clampedIdx = Math.min(stepIdx, steps.length - 1);
  const current = steps[clampedIdx] ?? steps[0];

  const selectScenario = (id: ScenarioId) => {
    setScenario(id);
    setStepIdx(0);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ws-slot-active',
        { scale: 0.94, opacity: 0.65 },
        { scale: 1, opacity: 1, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [clampedIdx, scenario, fencePolicy, reducedMotion] }
  );

  const mask = current.cap - 1;

  return (
    <CustomLab
      title="Interactive Chase–Lev Work-Stealing Deque Simulator"
      badge="POE · LIFO Owner · FIFO Thief · SeqCst Fence"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={clampedIdx === 0}
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {clampedIdx + 1} / {steps.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={clampedIdx === steps.length - 1}
            onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => setStepIdx(0)}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Top Row: Scenario selector + Fence policy toggle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills" role="group" aria-label="Deque Scenarios">
            {(Object.keys(SCENARIO_META) as ScenarioId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${scenario === id ? 'active' : ''}`}
                onClick={() => selectScenario(id)}
              >
                {SCENARIO_META[id].short}
              </button>
            ))}
          </div>

          {scenario === 'last-item-race' && (
            <div className="prim-controls" role="group" aria-label="Memory Ordering Policy">
              <button
                type="button"
                className={`step-btn ${fencePolicy === 'seq-cst' ? 'active' : ''}`}
                onClick={() => {
                  setFencePolicy('seq-cst');
                  setStepIdx(0);
                }}
              >
                <ShieldCheck size={13} /> SeqCst Fence (Safe)
              </button>
              <button
                type="button"
                className={`step-btn ${fencePolicy === 'relaxed-bug' ? 'danger-active' : ''}`}
                onClick={() => {
                  setFencePolicy('relaxed-bug');
                  setStepIdx(0);
                }}
              >
                <ShieldAlert size={13} /> Relaxed Only (Bug!)
              </button>
            </div>
          )}
        </div>

        {/* Step pills */}
        <div className="step-pills" role="tablist" aria-label="Simulation Steps">
          {steps.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              role="tab"
              aria-selected={clampedIdx === idx}
              className={`step-pill ${clampedIdx === idx ? 'active' : ''}`}
              onClick={() => setStepIdx(idx)}
            >
              {idx + 1}. {s.label}
            </button>
          ))}
        </div>

        {/* Circular Array Ring Buffer Visualization */}
        <div className="panel-box" style={{ padding: '0.65rem 0.85rem', background: 'var(--bg-subtle)' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.55rem',
            }}
          >
            <div className="panel-box-title" style={{ margin: 0 }}>
              Circular Array <span className="mono">buf[0..{current.cap - 1}]</span> (mask ={' '}
              <span className="mono">idx &amp; {mask}</span>)
            </div>
            <div style={{ display: 'flex', gap: '0.7rem', fontSize: '0.78rem' }} className="mono">
              <span style={{ color: 'var(--purple)', fontWeight: 700 }}>
                top = {current.top} (slot {current.top & mask})
              </span>
              <span style={{ color: 'var(--accent)', fontWeight: 700 }}>
                bottom = {current.bottom} (slot {current.bottom & mask})
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                size = {Math.max(0, current.bottom - current.top)}
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${current.cap}, minmax(0, 1fr))`,
              gap: '0.45rem',
            }}
          >
            {current.slots.map((val, idx) => {
              const isTopSlot = (current.top & mask) === idx;
              const isBotSlot = (current.bottom & mask) === idx;
              const hasTask = val !== null && val !== '—';
              const isConflict = current.raceConflict && isTopSlot;

              return (
                <div
                  key={idx}
                  className={hasTask ? 'ws-slot-active' : ''}
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    border: `1.6px solid ${
                      isConflict
                        ? 'var(--danger)'
                        : isTopSlot && isBotSlot
                        ? 'var(--warn)'
                        : isTopSlot
                        ? 'var(--purple)'
                        : isBotSlot
                        ? 'var(--accent)'
                        : hasTask
                        ? 'var(--ok-border)'
                        : 'var(--border)'
                    }`,
                    background: isConflict
                      ? 'var(--danger-soft)'
                      : hasTask
                      ? 'var(--bg-elevated)'
                      : 'var(--bg)',
                    padding: '0.45rem 0.35rem',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.2rem',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>
                    slot[{idx}]
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      color: isConflict
                        ? 'var(--danger)'
                        : hasTask
                        ? 'var(--text)'
                        : 'var(--text-faint)',
                    }}
                  >
                    {val ?? 'empty'}
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      minHeight: '1rem',
                      color: isTopSlot && isBotSlot
                        ? 'var(--warn)'
                        : isTopSlot
                        ? 'var(--purple)'
                        : isBotSlot
                        ? 'var(--accent)'
                        : 'transparent',
                    }}
                  >
                    {isTopSlot && isBotSlot
                      ? 'TOP & BOT'
                      : isTopSlot
                      ? '← TOP (steal)'
                      : isBotSlot
                      ? 'BOT (own) →'
                      : '·'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Owner vs Thief Actor Panels */}
        <div className="lab-grid-2">
          <div
            className="panel-box"
            style={{
              padding: '0.65rem 0.85rem',
              borderColor: current.highlightOwner ? 'var(--accent)' : undefined,
              background: current.raceConflict ? 'var(--danger-soft)' : undefined,
            }}
          >
            <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.35rem' }}>
              <Cpu size={12} style={{ display: 'inline', marginRight: 5 }} />
              Worker 0 — Owner (LIFO at bottom)
            </div>
            <div className="kv-list" style={{ gap: '0.25rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Operation</span>
                <strong className="mono" style={{ fontSize: '0.76rem', textAlign: 'right' }}>
                  {current.ownerAction}
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Local view</span>
                <strong className="mono" style={{ color: current.raceConflict ? 'var(--danger)' : 'var(--accent)' }}>
                  {current.ownerLocal}
                </strong>
              </div>
            </div>
          </div>

          <div
            className="panel-box"
            style={{
              padding: '0.65rem 0.85rem',
              borderColor: current.highlightThief ? 'var(--purple)' : undefined,
              background: current.raceConflict ? 'var(--danger-soft)' : undefined,
            }}
          >
            <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.35rem' }}>
              <Cpu size={12} style={{ display: 'inline', marginRight: 5 }} />
              Worker 1 — Thief (FIFO at top)
            </div>
            <div className="kv-list" style={{ gap: '0.25rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Operation</span>
                <strong className="mono" style={{ fontSize: '0.76rem', textAlign: 'right' }}>
                  {current.thiefAction}
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Local view</span>
                <strong className="mono" style={{ color: current.raceConflict ? 'var(--danger)' : 'var(--purple)' }}>
                  {current.thiefLocal}
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* Memory Barrier / Fence Invariant Strip */}
        <div
          className="panel-box mono"
          style={{
            padding: '0.45rem 0.8rem',
            fontSize: '0.77rem',
            color: current.raceConflict ? 'var(--danger)' : 'var(--text-secondary)',
            background: 'var(--bg-code)',
          }}
        >
          <strong>Invariant / Barrier:</strong> {current.fenceNote}
        </div>

        {/* Status Explanation Banner */}
        <div className={`lab-banner ${current.bannerTone}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
            {current.bannerTone === 'lab-banner--danger' || current.bannerTone === 'lab-banner--warn' ? (
              <AlertTriangle
                size={16}
                style={{
                  color: current.bannerTone === 'lab-banner--danger' ? 'var(--danger)' : 'var(--warn)',
                  flexShrink: 0,
                  marginTop: 2,
                }}
              />
            ) : current.bannerTone === 'lab-banner--ok' ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ArrowRight size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{current.explanation}</span>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
