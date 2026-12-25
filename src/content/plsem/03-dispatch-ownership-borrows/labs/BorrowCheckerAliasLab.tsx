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

type PresetId = 'nll-last-use' | 'polonius-branch' | 'stacked-borrows-ub' | 'tree-borrows-reserved';
type PredictionChoice = 'nll-safe' | 'polonius-only' | 'miri-ub' | 'tree-reserved';

interface TraceLine {
  id: string;
  label: string;
  detail: string;
  badge: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'muted';
}

interface AliasNode {
  id: string;
  title: string;
  detail: string;
  statusText: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'muted';
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  modelTag: string;
  codeSnippet: string;
  predictionQuestion: string;
  truth: PredictionChoice;
  leftTitle: string;
  leftSubtitle: string;
  rightTitle: string;
  rightSubtitle: string;
  stepSummaries: [string, string, string, string];
  verdictNote: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'nll-last-use': {
    id: 'nll-last-use',
    shortLabel: '1. NLL Last-Use Release',
    title: 'Non-Lexical Lifetimes (NLL): Loan Ends at Last Use in CFG',
    modelTag: 'Rust 2018+ · MIR Control-Flow Graph',
    codeSnippet: `let mut x = 10;
let r = &mut x;   // Loan L0 starts
*r += 5;          // Last use of r
println!("{x}");  // Read x before '}'!`,
    predictionQuestion:
      'Variable r is still in lexical scope at println!("{x}"), but its last use was on the previous line. What does the borrow checker decide?',
    truth: 'nll-safe',
    leftTitle: 'CFG Execution Points',
    leftSubtitle: 'Mid-level IR (MIR) statements',
    rightTitle: 'NLL Loan & Liveness State',
    rightSubtitle: 'Region inference on CFG edges',
    stepSummaries: [
      'Inspect the 4 MIR statements. Under pre-2018 Lexical Lifetimes, r stayed alive until the closing brace "}". Predict what NLL decides.',
      'Statement 2 creates exclusive loan L0 = &mut x inside origin \'r. Reading or mutating x directly while L0 is live would conflict.',
      'Statement 3 executes *r += 5. Dataflow liveness sees r is never read again after this point, so region \'r drops L0 before statement 4!',
      'Verified: NLL kills loan L0 immediately after r’s last use in the Control-Flow Graph, so println!("{x}") compiles cleanly without extra braces.',
    ],
    verdictNote: 'NLL replaces syntactic block scopes with CFG liveness + outlives constraints (\'a: \'b), releasing loans right after last use.',
  },
  'polonius-branch': {
    id: 'polonius-branch',
    shortLabel: '2. Polonius Problem Case #3',
    title: 'Polonius Origin Dataflow: Conditional Return From HashMap Lookup',
    modelTag: 'Polonius · Path-Sensitive Origins',
    codeSnippet: `match map.get_mut(&k) {
    Some(v) => return v, // Loan L0 escapes
    None => {}           // L0 dead on None!
}
map.insert(k, 0);        // NLL vs Polonius?`,
    predictionQuestion:
      'In the Some arm, loan L0 flows into the return reference; in the None arm, L0 is unused. How do NLL and Polonius treat map.insert(k, 0)?',
    truth: 'polonius-only',
    leftTitle: 'Branching CFG Paths',
    leftSubtitle: 'Some(v) returns vs. None falls through',
    rightTitle: 'Origin-Contains-Loan Relation',
    rightSubtitle: 'NLL coarse region vs. Polonius Datalog',
    stepSummaries: [
      'Inspect Problem Case #3: the match creates loan L0 on &mut map. Only the Some(v) arm returns v. Predict how NLL vs. Polonius classify map.insert.',
      'Branch A (Some(v)): return v forces L0 to live for the entire caller lifetime \'ret. Under NLL, \'ret is a single global CFG set, infecting all points.',
      'Branch B (None): Polonius tracks origin_contains_loan_on_entry(P, O, L) per CFG point! On the None edge, v is uninitialized so L0 is NOT in any live origin.',
      'Polonius Accepts, NLL Rejects: Polonius proves L0 escapes solely along the Some(v) return edge and is completely dead at map.insert(k, 0).',
    ],
    verdictNote: 'Polonius models lifetimes as sets of loans flowing along CFG edges rather than coarse region-to-point sets, solving Problem Case #3.',
  },
  'stacked-borrows-ub': {
    id: 'stacked-borrows-ub',
    shortLabel: '3. Stacked Borrows UB',
    title: 'Stacked Borrows in Miri: Overlapping Raw Pointer Reborrows',
    modelTag: 'Stacked Borrows · Miri UB Detector',
    codeSnippet: `let mut x = 0;
let p1 = &mut x as *mut i32; // Tag #1 (SRW)
let p2 = &mut x as *mut i32; // Reborrow #2!
unsafe { *p1 = 1; *p2 = 2; } // *p1 valid?`,
    predictionQuestion:
      'Both p1 and p2 are raw pointers derived sequentially from &mut x. When unsafe code writes *p1 = 1 first and *p2 = 2 second, what does Miri report?',
    truth: 'miri-ub',
    leftTitle: 'Unsafe Operations Trace',
    leftSubtitle: 'Pointer creation & raw dereferences',
    rightTitle: 'Borrow Stack for Location x',
    rightSubtitle: 'Top of stack = active permission',
    stepSummaries: [
      'Inspect the unsafe snippet: p1 is cast from &mut x, then &mut x is taken AGAIN to create p2, and finally *p1 = 1 runs. Predict Miri’s verdict.',
      'Creating p1 reborrows x as Unique(#1) then casts to SharedReadWrite(#1) on top of Base(#0). Now stack = [#0 Unique, #1 SRW].',
      'Creating p2 takes &mut x from Base(#0)! Using #0 pops every tag above #0, discarding #1 from the borrow stack, and pushes #2!',
      'Undefined Behavior (UB) in Miri! Writing *p1 = 1 searches the borrow stack for tag #1, fails because #1 was popped, and aborts execution.',
    ],
    verdictNote: 'Under Stacked Borrows, taking a new &mut from a parent tag pops all descendant raw-pointer tags; accessing a popped tag is immediate UB.',
  },
  'tree-borrows-reserved': {
    id: 'tree-borrows-reserved',
    shortLabel: '4. Tree Borrows Reserved',
    title: 'Tree Borrows (PLDI 2025): Two-Phase Borrows via Reserved State',
    modelTag: 'Tree Borrows · Miri SOTA',
    codeSnippet: `// Desugared v.push(v.len()):
let tmp_mut = &mut v;   // Tag #1: Reserved
let len = v.len();      // Tag #2: Frozen read
Vec::push(tmp_mut, len);// #1 writes -> Active`,
    predictionQuestion:
      'In v.push(v.len()), &mut v is evaluated first, then v.len() reads v before push() mutates it. How does Tree Borrows handle this two-phase borrow?',
    truth: 'tree-reserved',
    leftTitle: 'Two-Phase Evaluation Order',
    leftSubtitle: 'Receiver borrow before argument read',
    rightTitle: 'Borrow Tree Automaton (v)',
    rightSubtitle: 'Parent #0 → Child #1, Child #2',
    stepSummaries: [
      'Inspect desugared v.push(v.len()): tmp_mut (&mut v) is created BEFORE v.len() reads v. Predict how Tree Borrows models this sequence.',
      'Step 1 creates child #1 under root #0 in the Reserved state (not yet Active!). A Reserved child tolerates foreign reads by sibling tags.',
      'Step 2 runs v.len(), creating sibling #2 (Frozen) and reading v. Because #1 is Reserved (and has no Protector yet), reading #2 leaves #1 intact!',
      'Allowed! When Vec::push actually writes through #1, #1 transitions Reserved → Active and disables sibling #2 (Frozen → Disabled), matching Rust.',
    ],
    verdictNote: 'Tree Borrows replaces the linear stack with a tree of tags and adds the Reserved state so two-phase borrows and raw reads remain sound.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Create Borrow / Tag',
  '3. Intervening Op',
  '4. Verdict & Proof',
] as const;

const CHOICE_LABELS: Record<PredictionChoice, string> = {
  'nll-safe': 'Allowed by NLL (Last-Use)',
  'polonius-only': 'NLL Rejects / Polonius Allows',
  'miri-ub': 'Miri Undefined Behavior (UB)',
  'tree-reserved': 'Allowed (Tree Borrows Reserved)',
};

function getSceneData(presetId: PresetId, step: number): {
  lines: TraceLine[];
  nodes: AliasNode[];
  bannerTone: '' | 'lab-banner--ok' | 'lab-banner--warn' | 'lab-banner--danger';
} {
  if (presetId === 'nll-last-use') {
    const lines: TraceLine[] = [
      {
        id: 'l0',
        label: '1. let mut x = 10;',
        detail: 'Owner x initialized on stack',
        badge: step >= 0 ? 'INIT' : '',
        tone: 'accent',
      },
      {
        id: 'l1',
        label: '2. let r = &mut x;',
        detail: 'Starts exclusive loan L0 on x',
        badge: step >= 1 ? 'LOAN L0' : 'PENDING',
        tone: step >= 1 ? 'warn' : 'muted',
      },
      {
        id: 'l2',
        label: '3. *r += 5;',
        detail: 'Last use of r in CFG',
        badge: step >= 2 ? 'LAST USE' : 'PENDING',
        tone: step >= 2 ? 'ok' : 'muted',
      },
      {
        id: 'l3',
        label: '4. println!("{x}");',
        detail: 'Shared read of x before "}"',
        badge: step >= 3 ? 'VALID ✓' : 'PENDING',
        tone: step >= 3 ? 'ok' : 'muted',
      },
    ];
    const nodes: AliasNode[] =
      step === 0
        ? [
            {
              id: 'n0',
              title: 'Owner x (i32)',
              detail: 'No active loans yet',
              statusText: 'OWNED',
              tone: 'accent',
            },
          ]
        : step === 1
        ? [
            {
              id: 'n0',
              title: 'Region \'r (at stmt 2)',
              detail: 'Contains Loan L0 (&mut x)',
              statusText: 'L0 LIVE',
              tone: 'warn',
            },
            {
              id: 'n1',
              title: 'Direct access to x',
              detail: 'Blocked while L0 is in live region',
              statusText: 'LOCKED',
              tone: 'danger',
            },
          ]
        : [
            {
              id: 'n0',
              title: 'Region \'r (after stmt 3)',
              detail: 'Liveness: r is dead -> L0 dropped!',
              statusText: 'L0 DEAD',
              tone: 'ok',
            },
            {
              id: 'n1',
              title: 'Direct read x (stmt 4)',
              detail: 'Zero conflicting live loans at CFG pt 4',
              statusText: 'ALLOWED',
              tone: 'ok',
            },
          ];
    return { lines, nodes, bannerTone: step === 3 ? 'lab-banner--ok' : '' };
  }

  if (presetId === 'polonius-branch') {
    const lines: TraceLine[] = [
      {
        id: 'l0',
        label: '1. map.get_mut(&k)',
        detail: 'Issues loan L0 (&mut map)',
        badge: step >= 1 ? 'LOAN L0' : 'PENDING',
        tone: step >= 1 ? 'warn' : 'muted',
      },
      {
        id: 'l1',
        label: '2a. Some(v) => return v',
        detail: 'L0 flows into return origin \'ret',
        badge: step >= 1 ? 'ESCAPES' : 'PENDING',
        tone: step >= 1 ? 'purple' : 'muted',
      },
      {
        id: 'l2',
        label: '2b. None => {}',
        detail: 'v absent; L0 dies on this edge',
        badge: step >= 2 ? 'L0 KILLED' : 'PENDING',
        tone: step >= 2 ? 'ok' : 'muted',
      },
      {
        id: 'l3',
        label: '3. map.insert(k, 0)',
        detail: 'Needs &mut map on None path',
        badge: step >= 3 ? 'POLONIUS ✓' : 'NLL ERR',
        tone: step >= 3 ? 'ok' : step >= 1 ? 'warn' : 'muted',
      },
    ];
    const nodes: AliasNode[] =
      step === 0
        ? [
            {
              id: 'n0',
              title: 'Loan L0 = &mut map',
              detail: 'Created before match branch split',
              statusText: 'READY',
              tone: 'accent',
            },
          ]
        : step === 1
        ? [
            {
              id: 'n0',
              title: 'NLL Region Inference',
              detail: 'L0 outlives \'ret -> \'ret covers whole fn!',
              statusText: 'COARSE SET',
              tone: 'danger',
            },
            {
              id: 'n1',
              title: 'NLL Check @ map.insert',
              detail: 'Sees \'ret still active -> Error E0499!',
              statusText: 'FALSE ERR',
              tone: 'danger',
            },
          ]
        : [
            {
              id: 'n0',
              title: 'Polonius @ Some(v) edge',
              detail: 'origin(\'ret) contains {L0} -> returns',
              statusText: 'LIVE ON RET',
              tone: 'purple',
            },
            {
              id: 'n1',
              title: 'Polonius @ None edge',
              detail: 'origin_contains_loan(P3, O, L0) = {}',
              statusText: 'EMPTY SET',
              tone: 'ok',
            },
            {
              id: 'n2',
              title: 'Polonius @ map.insert',
              detail: 'Zero live loans on None path -> Compiles!',
              statusText: 'SOUND ✓',
              tone: 'ok',
            },
          ];
    return { lines, nodes, bannerTone: step === 3 ? 'lab-banner--warn' : '' };
  }

  if (presetId === 'stacked-borrows-ub') {
    const lines: TraceLine[] = [
      {
        id: 'l0',
        label: '1. let mut x = 0;',
        detail: 'Root allocation Base(#0)',
        badge: 'TAG #0',
        tone: 'accent',
      },
      {
        id: 'l1',
        label: '2. p1 = &mut x as *mut i32',
        detail: 'Pushes Tag #1 (SRW) onto stack',
        badge: step >= 2 ? 'POPPED ✗' : step >= 1 ? 'TAG #1' : 'PENDING',
        tone: step >= 2 ? 'danger' : step >= 1 ? 'ok' : 'muted',
      },
      {
        id: 'l2',
        label: '3. p2 = &mut x as *mut i32',
        detail: 'Reborrows #0 -> pops #1, pushes #2',
        badge: step >= 2 ? 'TAG #2' : 'PENDING',
        tone: step >= 2 ? 'warn' : 'muted',
      },
      {
        id: 'l3',
        label: '4. unsafe { *p1 = 1; }',
        detail: 'Dereferences dangling Tag #1!',
        badge: step >= 3 ? 'MIRI UB!' : 'PENDING',
        tone: step >= 3 ? 'danger' : 'muted',
      },
    ];
    const nodes: AliasNode[] =
      step === 0
        ? [
            {
              id: 'n0',
              title: '[0] Base(x): Unique(#0)',
              detail: 'Root owner on x’s borrow stack',
              statusText: 'TOP',
              tone: 'accent',
            },
          ]
        : step === 1
        ? [
            {
              id: 'n1',
              title: '[1] p1: SharedReadWrite(#1)',
              detail: 'Derived from #0 via &mut x -> *mut',
              statusText: 'TOP (LIVE)',
              tone: 'ok',
            },
            {
              id: 'n0',
              title: '[0] Base(x): Unique(#0)',
              detail: 'Parent below #1 on borrow stack',
              statusText: 'BASE',
              tone: 'accent',
            },
          ]
        : step === 2
        ? [
            {
              id: 'n2',
              title: '[1] p2: SharedReadWrite(#2)',
              detail: 'Reborrowing #0 pushed #2 to top',
              statusText: 'TOP (LIVE)',
              tone: 'warn',
            },
            {
              id: 'n1',
              title: '[✗] p1: Tag #1 POPPED!',
              detail: 'Evicted when parent #0 was reused',
              statusText: 'INVALIDATED',
              tone: 'danger',
            },
            {
              id: 'n0',
              title: '[0] Base(x): Unique(#0)',
              detail: 'Root owner of x',
              statusText: 'BASE',
              tone: 'accent',
            },
          ]
        : [
            {
              id: 'n2',
              title: 'Miri Check: *p1 = 1 (Tag #1)',
              detail: 'Walks stack [#2, #0] — #1 missing!',
              statusText: 'UB TRAP',
              tone: 'danger',
            },
            {
              id: 'n1',
              title: 'Error: attempted write with',
              detail: 'tag #1 which is no longer on stack',
              statusText: 'ABORTED',
              tone: 'danger',
            },
          ];
    return { lines, nodes, bannerTone: step === 3 ? 'lab-banner--danger' : '' };
  }

  // tree-borrows-reserved
  const lines: TraceLine[] = [
    {
      id: 'l0',
      label: '0. let mut v = vec![1, 2];',
      detail: 'Root Tag #0 (Active)',
      badge: 'TAG #0',
      tone: 'accent',
    },
    {
      id: 'l1',
      label: '1. tmp = &mut v (receiver)',
      detail: 'Two-phase child #1 starts Reserved',
      badge: step >= 3 ? 'ACTIVE' : step >= 1 ? 'RESERVED' : 'PENDING',
      tone: step >= 3 ? 'ok' : step >= 1 ? 'warn' : 'muted',
    },
    {
      id: 'l2',
      label: '2. let len = v.len();',
      detail: 'Sibling #2 (Frozen) reads v safely',
      badge: step >= 3 ? 'DISABLED' : step >= 2 ? 'READ OK' : 'PENDING',
      tone: step >= 3 ? 'muted' : step >= 2 ? 'ok' : 'muted',
    },
    {
      id: 'l3',
      label: '3. Vec::push(tmp, len);',
      detail: 'Write activates #1, disables #2',
      badge: step >= 3 ? 'SOUND ✓' : 'PENDING',
      tone: step >= 3 ? 'ok' : 'muted',
    },
  ];
  const nodes: AliasNode[] =
    step === 0
      ? [
          {
            id: 'n0',
            title: 'Root #0: Vec buffer',
            detail: 'Permission: Active (read + write)',
            statusText: 'ACTIVE',
            tone: 'accent',
          },
        ]
      : step === 1
      ? [
          {
            id: 'n0',
            title: 'Root #0 (Active)',
            detail: 'Spawns child #1 before arg eval',
            statusText: 'PARENT',
            tone: 'accent',
          },
          {
            id: 'n1',
            title: '├─ Child #1 (tmp: &mut v)',
            detail: 'Tolerates foreign reads until write',
            statusText: 'RESERVED',
            tone: 'warn',
          },
        ]
      : step === 2
      ? [
          {
            id: 'n0',
            title: 'Root #0 (Active)',
            detail: 'Foreign read via #2 reaches #0',
            statusText: 'PARENT',
            tone: 'accent',
          },
          {
            id: 'n1',
            title: '├─ Child #1 (tmp: &mut v)',
            detail: 'Still Reserved -> NOT invalidated!',
            statusText: 'RESERVED',
            tone: 'warn',
          },
          {
            id: 'n2',
            title: '└─ Sibling #2 (v.len())',
            detail: 'Reads len=2 cleanly under Frozen',
            statusText: 'FROZEN',
            tone: 'ok',
          },
        ]
      : [
          {
            id: 'n0',
            title: 'Root #0 (Active)',
            detail: 'Child #1 write propagates up',
            statusText: 'PARENT',
            tone: 'accent',
          },
          {
            id: 'n1',
            title: '├─ Child #1 (tmp: &mut v)',
            detail: 'Promoted Reserved -> Active on write',
            statusText: 'ACTIVE ✓',
            tone: 'ok',
          },
          {
            id: 'n2',
            title: '└─ Sibling #2 (v.len())',
            detail: 'Frozen -> Disabled after #1 writes',
            statusText: 'DISABLED',
            tone: 'muted',
          },
        ];
  return { lines, nodes, bannerTone: step === 3 ? 'lab-banner--ok' : '' };
}

export function BorrowCheckerAliasLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('nll-last-use');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const scene = getSceneData(presetId, step);

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.borrow-lab-anim',
        { opacity: 0.55, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step === 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const toneStyle = (tone: AliasNode['tone']) => {
    if (tone === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
    if (tone === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    if (tone === 'danger') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    if (tone === 'purple') return { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' };
    if (tone === 'muted') return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-muted)' };
    return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
  };

  return (
    <CustomLab
      title="Interactive Lab: NLL, Polonius & Stacked / Tree Borrows Tracer"
      badge="Step-0 POE · Borrow & Alias Tracer"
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
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector */}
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

        {/* Step Pills */}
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

        {/* Prediction Question Stem DIRECTLY ABOVE Predict: buttons */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent-border)' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.45rem' }}>
            <strong>Predict before stepping:</strong> {preset.predictionQuestion}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(['nll-safe', 'polonius-only', 'miri-ub', 'tree-reserved'] as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {CHOICE_LABELS[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* Code + Borrow State Diagram */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.4rem',
              flexWrap: 'wrap',
              gap: '0.35rem',
            }}
          >
            <strong className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
              {preset.modelTag}
            </span>
          </div>

          <pre
            className="mono"
            style={{
              margin: '0 0 0.55rem',
              padding: '0.5rem 0.7rem',
              background: 'var(--bg-code)',
              borderRadius: 6,
              border: '1px solid var(--border)',
              fontSize: '0.76rem',
              lineHeight: 1.5,
              overflowX: 'auto',
              color: 'var(--text)',
            }}
          >
            <code>{preset.codeSnippet}</code>
          </pre>

          <svg
            viewBox="0 0 760 268"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
            role="img"
            aria-label={`Borrow checker and aliasing state diagram for ${preset.title}`}
          >
            {/* Left Panel: Execution Trace */}
            <rect
              x="12"
              y="10"
              width="328"
              height="248"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
              {preset.leftTitle}
            </text>
            <text x="26" y="45" fontSize="9.5" fill="var(--text-muted)">
              {preset.leftSubtitle}
            </text>

            {scene.lines.map((line, i) => {
              const y = 58 + i * 48;
              const st = toneStyle(line.tone);
              return (
                <g key={line.id} className="borrow-lab-anim">
                  <rect
                    x="24"
                    y={y}
                    width="304"
                    height="38"
                    rx="6"
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth="1.4"
                  />
                  <text
                    x="34"
                    y={y + 15}
                    fontSize="10.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {line.label}
                  </text>
                  {line.badge && (
                    <text
                      x="318"
                      y={y + 15}
                      textAnchor="end"
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={st.text}
                    >
                      {line.badge}
                    </text>
                  )}
                  <text x="34" y={y + 30} fontSize="9.5" fill="var(--text-secondary)">
                    {line.detail}
                  </text>
                </g>
              );
            })}

            {/* Right Panel: Borrow Stack / Tree / Origin Set */}
            <rect
              x="354"
              y="10"
              width="394"
              height="248"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--accent)"
              strokeWidth="1.5"
            />
            <text x="368" y="30" fontSize="11.5" fontWeight="700" fill="var(--accent)">
              {preset.rightTitle}
            </text>
            <text x="368" y="45" fontSize="9.5" fill="var(--text-muted)">
              {preset.rightSubtitle}
            </text>

            {scene.nodes.map((node, j) => {
              const y = 58 + j * 48;
              const st = toneStyle(node.tone);
              return (
                <g key={node.id} className="borrow-lab-anim">
                  <rect
                    x="368"
                    y={y}
                    width="366"
                    height="38"
                    rx="6"
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth="1.5"
                  />
                  <text
                    x="378"
                    y={y + 15}
                    fontSize="10.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.title}
                  </text>
                  <text
                    x="724"
                    y={y + 15}
                    textAnchor="end"
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={st.text}
                  >
                    {node.statusText}
                  </text>
                  <text x="378" y={y + 30} fontSize="9.5" fill="var(--text-secondary)">
                    {node.detail}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${scene.bannerTone}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (preset.truth === 'nll-safe' || preset.truth === 'tree-reserved') && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth === 'polonius-only' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth === 'miri-ub' && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong> {CHOICE_LABELS[preset.truth]} — {preset.verdictNote}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${CHOICE_LABELS[prediction]}) differed`}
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
