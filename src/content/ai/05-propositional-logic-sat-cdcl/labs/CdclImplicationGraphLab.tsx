import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, GitBranch, RotateCcw, Eye } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface GraphNode {
  id: string;
  lit: string;
  level: number;
  kind: 'decision' | 'propagated' | 'conflict';
  reason?: string;
  x: number;
  y: number;
  isUip?: boolean;
}

interface GraphEdge {
  from: string;
  to: string;
  clause: string;
}

interface WatchEntry {
  clauseId: string;
  literals: string[];
  w1: number;
  w2: number;
  status: 'satisfied' | 'watching' | 'unit' | 'conflict';
  note: string;
}

interface LabStep {
  title: string;
  phase: 'decide' | 'bcp' | 'conflict' | 'resolve' | 'backjump';
  trail: { lit: string; level: number; reason: string }[];
  visibleNodes: string[];
  visibleEdges: [string, string][];
  highlightCut?: boolean;
  resolvedClause?: string;
  learnedClause?: string;
  assertionLevel?: number;
  bannerTone: 'default' | 'ok' | 'warn' | 'danger';
  bannerText: string;
  watches: WatchEntry[];
}

interface ScenarioPreset {
  id: 'diamond-backjump' | 'mid-uip-unit';
  label: string;
  subtitle: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
  steps: LabStep[];
}

const PRESETS: ScenarioPreset[] = [
  {
    id: 'diamond-backjump',
    label: 'Preset A: Diamond 1-UIP & Backjump (DL 3 → DL 1)',
    subtitle: 'Skips unrelated Decision Level 2 (x7, x8) via non-chronological backjump.',
    nodes: [
      { id: 'nx2', lit: '¬x2', level: 1, kind: 'decision', x: 76, y: 54 },
      { id: 'x1', lit: 'x1', level: 1, kind: 'propagated', reason: 'C1', x: 204, y: 54 },
      { id: 'x7', lit: 'x7', level: 2, kind: 'decision', x: 76, y: 122 },
      { id: 'x8', lit: 'x8', level: 2, kind: 'propagated', reason: 'C7', x: 204, y: 122 },
      { id: 'x3', lit: 'x3', level: 3, kind: 'decision', x: 76, y: 206, isUip: true },
      { id: 'x4', lit: 'x4', level: 3, kind: 'propagated', reason: 'C2', x: 244, y: 174 },
      { id: 'x5', lit: 'x5', level: 3, kind: 'propagated', reason: 'C3', x: 244, y: 238 },
      { id: 'x6', lit: 'x6', level: 3, kind: 'propagated', reason: 'C4', x: 422, y: 174 },
      { id: 'kap', lit: 'κ (C5)', level: 3, kind: 'conflict', reason: 'C5', x: 576, y: 206 },
    ],
    edges: [
      { from: 'nx2', to: 'x1', clause: 'C1' },
      { from: 'x7', to: 'x8', clause: 'C7' },
      { from: 'x3', to: 'x4', clause: 'C2' },
      { from: 'x3', to: 'x5', clause: 'C3' },
      { from: 'x1', to: 'x4', clause: '' },
      { from: 'x1', to: 'x6', clause: 'C4' },
      { from: 'x4', to: 'x6', clause: 'C4' },
      { from: 'x6', to: 'kap', clause: 'C5' },
      { from: 'x5', to: 'kap', clause: 'C5' },
    ],
    steps: [
      {
        title: 'Decision @1 + BCP (¬x2 ⇒ x1)',
        phase: 'decide',
        trail: [
          { lit: '¬x2', level: 1, reason: 'Decision' },
          { lit: 'x1', level: 1, reason: 'C1: (x1 ∨ x2)' },
        ],
        visibleNodes: ['nx2', 'x1'],
        visibleEdges: [['nx2', 'x1']],
        bannerTone: 'default',
        bannerText:
          'Level 1: Decide ¬x2. Watch pointer on C1:(x1 ∨ x2) sees x2=False with no replacement → propagates x1=True.',
        watches: [
          { clauseId: 'C1', literals: ['x1*', 'x2*'], w1: 0, w2: 1, status: 'unit', note: 'x2 falsified → forces x1=T' },
          { clauseId: 'C2', literals: ['¬x3*', 'x4*'], w1: 0, w2: 1, status: 'watching', note: 'Both unassigned' },
          { clauseId: 'C3', literals: ['¬x3*', 'x5*'], w1: 0, w2: 1, status: 'watching', note: 'Both unassigned' },
          { clauseId: 'C4', literals: ['¬x4*', 'x6*', '¬x1'], w1: 0, w2: 1, status: 'watching', note: '¬x1=F is NOT watched — C4 untouched!' },
          { clauseId: 'C5', literals: ['¬x5*', '¬x6*'], w1: 0, w2: 1, status: 'watching', note: 'Both unassigned' },
        ],
      },
      {
        title: 'Decision @2 (Unrelated x7 ⇒ x8)',
        phase: 'decide',
        trail: [
          { lit: '¬x2', level: 1, reason: 'Decision' },
          { lit: 'x1', level: 1, reason: 'C1' },
          { lit: 'x7', level: 2, reason: 'Decision' },
          { lit: 'x8', level: 2, reason: 'C7: (¬x7 ∨ x8)' },
        ],
        visibleNodes: ['nx2', 'x1', 'x7', 'x8'],
        visibleEdges: [
          ['nx2', 'x1'],
          ['x7', 'x8'],
        ],
        bannerTone: 'default',
        bannerText:
          'Level 2: Decide x7=True, propagating x8=True via C7. Neither variable interacts with x3, x4, x5, x6.',
        watches: [
          { clauseId: 'C1', literals: ['x1*', 'x2*'], w1: 0, w2: 1, status: 'satisfied', note: 'Satisfied by x1=T' },
          { clauseId: 'C7', literals: ['¬x7*', 'x8*'], w1: 0, w2: 1, status: 'unit', note: '¬x7 falsified → forces x8=T' },
          { clauseId: 'C4', literals: ['¬x4*', 'x6*', '¬x1'], w1: 0, w2: 1, status: 'watching', note: 'Still watching ¬x4, x6' },
          { clauseId: 'C5', literals: ['¬x5*', '¬x6*'], w1: 0, w2: 1, status: 'watching', note: 'Still watching ¬x5, ¬x6' },
        ],
      },
      {
        title: 'Decision @3 & BCP Cascade (x3 ⇒ x4, x5 ⇒ x6)',
        phase: 'bcp',
        trail: [
          { lit: '¬x2', level: 1, reason: 'Decision' },
          { lit: 'x1', level: 1, reason: 'C1' },
          { lit: 'x7', level: 2, reason: 'Decision' },
          { lit: 'x8', level: 2, reason: 'C7' },
          { lit: 'x3', level: 3, reason: 'Decision' },
          { lit: 'x4', level: 3, reason: 'C2: (¬x3 ∨ x4)' },
          { lit: 'x5', level: 3, reason: 'C3: (¬x3 ∨ x5)' },
          { lit: 'x6', level: 3, reason: 'C4: (¬x1 ∨ ¬x4 ∨ x6)' },
        ],
        visibleNodes: ['nx2', 'x1', 'x7', 'x8', 'x3', 'x4', 'x5', 'x6'],
        visibleEdges: [
          ['nx2', 'x1'],
          ['x7', 'x8'],
          ['x3', 'x4'],
          ['x3', 'x5'],
          ['x1', 'x6'],
          ['x4', 'x6'],
        ],
        bannerTone: 'warn',
        bannerText:
          'Level 3: Decide x3=True. C2 forces x4=T, C3 forces x5=T. Then C4 sees ¬x4=F and ¬x1=F, forcing x6=T!',
        watches: [
          { clauseId: 'C2', literals: ['¬x3*', 'x4*'], w1: 0, w2: 1, status: 'unit', note: '¬x3=F forces x4=T' },
          { clauseId: 'C3', literals: ['¬x3*', 'x5*'], w1: 0, w2: 1, status: 'unit', note: '¬x3=F forces x5=T' },
          { clauseId: 'C4', literals: ['¬x4*', 'x6*', '¬x1'], w1: 0, w2: 1, status: 'unit', note: '¬x4=F checks ¬x1 (also F) → forces x6=T' },
          { clauseId: 'C5', literals: ['¬x5*', '¬x6*'], w1: 0, w2: 1, status: 'watching', note: 'About to conflict!' },
        ],
      },
      {
        title: 'Conflict κ Detected on C5: (¬x5 ∨ ¬x6)',
        phase: 'conflict',
        trail: [
          { lit: '¬x2', level: 1, reason: 'Decision' },
          { lit: 'x1', level: 1, reason: 'C1' },
          { lit: 'x7', level: 2, reason: 'Decision' },
          { lit: 'x8', level: 2, reason: 'C7' },
          { lit: 'x3', level: 3, reason: 'Decision' },
          { lit: 'x4', level: 3, reason: 'C2' },
          { lit: 'x5', level: 3, reason: 'C3' },
          { lit: 'x6', level: 3, reason: 'C4' },
        ],
        visibleNodes: ['nx2', 'x1', 'x7', 'x8', 'x3', 'x4', 'x5', 'x6', 'kap'],
        visibleEdges: [
          ['nx2', 'x1'],
          ['x7', 'x8'],
          ['x3', 'x4'],
          ['x3', 'x5'],
          ['x1', 'x6'],
          ['x4', 'x6'],
          ['x6', 'kap'],
          ['x5', 'kap'],
        ],
        resolvedClause: '(¬x5@3 ∨ ¬x6@3)',
        bannerTone: 'danger',
        bannerText:
          'Conflict κ! In C5:(¬x5 ∨ ¬x6), both watched literals are False at DL 3. Begin 1-UIP backward resolution.',
        watches: [
          { clauseId: 'C5', literals: ['¬x5*', '¬x6*'], w1: 0, w2: 1, status: 'conflict', note: 'Both ¬x5=F and ¬x6=F!' },
          { clauseId: 'C4', literals: ['¬x4*', 'x6*', '¬x1'], w1: 0, w2: 1, status: 'satisfied', note: 'Reason for x6' },
          { clauseId: 'C3', literals: ['¬x3*', 'x5*'], w1: 0, w2: 1, status: 'satisfied', note: 'Reason for x5' },
        ],
      },
      {
        title: '1-UIP Cut & Resolution → Learn (¬x1 ∨ ¬x3)',
        phase: 'resolve',
        trail: [
          { lit: '¬x2', level: 1, reason: 'Decision' },
          { lit: 'x1', level: 1, reason: 'C1' },
          { lit: 'x7', level: 2, reason: 'Decision' },
          { lit: 'x8', level: 2, reason: 'C7' },
          { lit: 'x3', level: 3, reason: 'Decision (1-UIP!)' },
          { lit: 'x4', level: 3, reason: 'C2' },
          { lit: 'x5', level: 3, reason: 'C3' },
          { lit: 'x6', level: 3, reason: 'C4' },
        ],
        visibleNodes: ['nx2', 'x1', 'x7', 'x8', 'x3', 'x4', 'x5', 'x6', 'kap'],
        visibleEdges: [
          ['nx2', 'x1'],
          ['x7', 'x8'],
          ['x3', 'x4'],
          ['x3', 'x5'],
          ['x1', 'x6'],
          ['x4', 'x6'],
          ['x6', 'kap'],
          ['x5', 'kap'],
        ],
        highlightCut: true,
        resolvedClause: 'C5 ⋈ C4(x6) ⋈ C3(x5) ⋈ C2(x4) = (¬x1@1 ∨ ¬x3@3)',
        learnedClause: '(¬x1 ∨ ¬x3)',
        assertionLevel: 1,
        bannerTone: 'warn',
        bannerText:
          'Resolving x6, x5, x4 leaves ONLY one literal at DL 3 (¬x3) plus ¬x1@1. 1-UIP cut yields C8:(¬x1 ∨ ¬x3), assertion level = 1!',
        watches: [
          { clauseId: 'C8 (new)', literals: ['¬x3*', '¬x1*'], w1: 0, w2: 1, status: 'unit', note: 'Asserting clause at DL 1!' },
          { clauseId: 'C5', literals: ['¬x5*', '¬x6*'], w1: 0, w2: 1, status: 'conflict', note: 'Unwinding DL 2 & DL 3 without touching watches' },
        ],
      },
      {
        title: 'Backjump DL 3 → DL 1 & Assert ¬x3 @1',
        phase: 'backjump',
        trail: [
          { lit: '¬x2', level: 1, reason: 'Decision' },
          { lit: 'x1', level: 1, reason: 'C1' },
          { lit: '¬x3', level: 1, reason: 'C8 (Learned!)' },
        ],
        visibleNodes: ['nx2', 'x1'],
        visibleEdges: [['nx2', 'x1']],
        learnedClause: '(¬x1 ∨ ¬x3)',
        assertionLevel: 1,
        bannerTone: 'ok',
        bannerText:
          'Backjumped directly from DL 3 to DL 1 (skipping DL 2!). Learned clause C8:(¬x1 ∨ ¬x3) immediately forces ¬x3=True at DL 1.',
        watches: [
          { clauseId: 'C8 (new)', literals: ['¬x3*', '¬x1*'], w1: 0, w2: 1, status: 'satisfied', note: '¬x1=F forces ¬x3=T @1' },
          { clauseId: 'C2', literals: ['¬x3*', 'x4*'], w1: 0, w2: 1, status: 'satisfied', note: 'Watches valid after backjump — zero unwatch work!' },
          { clauseId: 'C3', literals: ['¬x3*', 'x5*'], w1: 0, w2: 1, status: 'satisfied', note: 'Watches valid after backjump' },
          { clauseId: 'C7', literals: ['¬x7*', 'x8*'], w1: 0, w2: 1, status: 'watching', note: 'x7, x8 reset to unassigned' },
        ],
      },
    ],
  },
  {
    id: 'mid-uip-unit',
    label: 'Preset B: Mid-Graph 1-UIP (Stops Before Decision!)',
    subtitle: 'Shows an implied bottleneck node x4 becoming the 1-UIP and learning unit clause (¬x4).',
    nodes: [
      { id: 'x1', lit: 'x1', level: 1, kind: 'decision', x: 76, y: 54 },
      { id: 'x2', lit: 'x2', level: 2, kind: 'decision', x: 76, y: 174 },
      { id: 'x3', lit: 'x3', level: 2, kind: 'propagated', reason: 'C1', x: 186, y: 174 },
      { id: 'x4', lit: 'x4', level: 2, kind: 'propagated', reason: 'C2', x: 304, y: 174, isUip: true },
      { id: 'x5', lit: 'x5', level: 2, kind: 'propagated', reason: 'C3', x: 428, y: 132 },
      { id: 'x6', lit: 'x6', level: 2, kind: 'propagated', reason: 'C4', x: 428, y: 216 },
      { id: 'kap', lit: 'κ (C5)', level: 2, kind: 'conflict', reason: 'C5', x: 564, y: 174 },
    ],
    edges: [
      { from: 'x2', to: 'x3', clause: 'C1' },
      { from: 'x1', to: 'x4', clause: 'C2' },
      { from: 'x3', to: 'x4', clause: 'C2' },
      { from: 'x4', to: 'x5', clause: 'C3' },
      { from: 'x4', to: 'x6', clause: 'C4' },
      { from: 'x5', to: 'kap', clause: 'C5' },
      { from: 'x6', to: 'kap', clause: 'C5' },
    ],
    steps: [
      {
        title: 'Decisions @1 (x1) & @2 (x2 ⇒ x3 ⇒ x4)',
        phase: 'bcp',
        trail: [
          { lit: 'x1', level: 1, reason: 'Decision' },
          { lit: 'x2', level: 2, reason: 'Decision' },
          { lit: 'x3', level: 2, reason: 'C1: (¬x2 ∨ x3)' },
          { lit: 'x4', level: 2, reason: 'C2: (¬x1 ∨ ¬x3 ∨ x4)' },
        ],
        visibleNodes: ['x1', 'x2', 'x3', 'x4'],
        visibleEdges: [
          ['x2', 'x3'],
          ['x1', 'x4'],
          ['x3', 'x4'],
        ],
        bannerTone: 'default',
        bannerText:
          'Level 1 decides x1=T. Level 2 decides x2=T, propagating x3=T (C1) and then x4=T (C2).',
        watches: [
          { clauseId: 'C1', literals: ['¬x2*', 'x3*'], w1: 0, w2: 1, status: 'satisfied', note: 'x3=T' },
          { clauseId: 'C2', literals: ['¬x3*', 'x4*', '¬x1'], w1: 0, w2: 1, status: 'satisfied', note: 'x4=T' },
          { clauseId: 'C3', literals: ['¬x4*', 'x5*'], w1: 0, w2: 1, status: 'unit', note: 'About to force x5=T' },
          { clauseId: 'C4', literals: ['¬x4*', 'x6*'], w1: 0, w2: 1, status: 'unit', note: 'About to force x6=T' },
        ],
      },
      {
        title: 'Fan-Out & Conflict κ on C5: (¬x5 ∨ ¬x6)',
        phase: 'conflict',
        trail: [
          { lit: 'x1', level: 1, reason: 'Decision' },
          { lit: 'x2', level: 2, reason: 'Decision' },
          { lit: 'x3', level: 2, reason: 'C1' },
          { lit: 'x4', level: 2, reason: 'C2' },
          { lit: 'x5', level: 2, reason: 'C3: (¬x4 ∨ x5)' },
          { lit: 'x6', level: 2, reason: 'C4: (¬x4 ∨ x6)' },
        ],
        visibleNodes: ['x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'kap'],
        visibleEdges: [
          ['x2', 'x3'],
          ['x1', 'x4'],
          ['x3', 'x4'],
          ['x4', 'x5'],
          ['x4', 'x6'],
          ['x5', 'kap'],
          ['x6', 'kap'],
        ],
        resolvedClause: '(¬x5@2 ∨ ¬x6@2)',
        bannerTone: 'danger',
        bannerText:
          'x4=T fans out to force both x5=T (C3) and x6=T (C4), immediately falsifying C5:(¬x5 ∨ ¬x6)!',
        watches: [
          { clauseId: 'C3', literals: ['¬x4*', 'x5*'], w1: 0, w2: 1, status: 'satisfied', note: 'x5=T' },
          { clauseId: 'C4', literals: ['¬x4*', 'x6*'], w1: 0, w2: 1, status: 'satisfied', note: 'x6=T' },
          { clauseId: 'C5', literals: ['¬x5*', '¬x6*'], w1: 0, w2: 1, status: 'conflict', note: 'Both ¬x5=F and ¬x6=F!' },
        ],
      },
      {
        title: '1-UIP Cut Stops at Implied x4 → Learn Unit (¬x4)',
        phase: 'resolve',
        trail: [
          { lit: 'x1', level: 1, reason: 'Decision' },
          { lit: 'x2', level: 2, reason: 'Decision' },
          { lit: 'x3', level: 2, reason: 'C1' },
          { lit: 'x4', level: 2, reason: 'C2 (1-UIP!)' },
          { lit: 'x5', level: 2, reason: 'C3' },
          { lit: 'x6', level: 2, reason: 'C4' },
        ],
        visibleNodes: ['x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'kap'],
        visibleEdges: [
          ['x2', 'x3'],
          ['x1', 'x4'],
          ['x3', 'x4'],
          ['x4', 'x5'],
          ['x4', 'x6'],
          ['x5', 'kap'],
          ['x6', 'kap'],
        ],
        highlightCut: true,
        resolvedClause: 'C5 ⋈ C4(x6) ⋈ C3(x5) = (¬x4@2)',
        learnedClause: '(¬x4)',
        assertionLevel: 0,
        bannerTone: 'ok',
        bannerText:
          'Every path from decision x2@2 to κ passes through implied node x4@2! Stopping at 1-UIP learns unit clause (¬x4), backjumping to DL 0!',
        watches: [
          { clauseId: 'C6 (unit)', literals: ['¬x4*'], w1: 0, w2: 0, status: 'unit', note: 'Permanent unit assignment ¬x4=T at DL 0!' },
          { clauseId: 'C5', literals: ['¬x5*', '¬x6*'], w1: 0, w2: 1, status: 'watching', note: 'DL 1 & DL 2 unwound cleanly' },
        ],
      },
    ],
  },
];

export function CdclImplicationGraphLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetIdx, setPresetIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [show2WL, setShow2WL] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  const preset = PRESETS[presetIdx];
  const step = preset.steps[stepIdx] ?? preset.steps[0];
  const visibleNodeSet = new Set(step.visibleNodes);
  const visibleEdgeSet = new Set(step.visibleEdges.map(([a, b]) => `${a}->${b}`));

  useEffect(() => {
    if (reducedMotion || !svgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cdcl-active-pulse',
        { opacity: 0.45, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.32, ease: 'power2.out', transformOrigin: 'center center' }
      );
    }, svgRef);
    return () => ctx.revert();
  }, [presetIdx, stepIdx, reducedMotion]);

  const selectPreset = (idx: number) => {
    setPresetIdx(idx);
    setStepIdx(0);
  };

  return (
    <CustomLab
      title="CDCL 1-UIP Implication Graph & Two-Watched-Literals Simulator"
      badge="Interactive SAT Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${show2WL ? 'active' : ''}`}
            onClick={() => setShow2WL((v) => !v)}
          >
            <Eye size={13} /> {show2WL ? 'Hide 2WL Watches' : 'Show 2WL Watches'}
          </button>
          <button type="button" className="step-btn" onClick={() => setStepIdx(0)}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {/* Preset selector */}
      <div className="step-pills">
        {PRESETS.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            className={`step-pill ${idx === presetIdx ? 'active' : ''}`}
            onClick={() => selectPreset(idx)}
          >
            <GitBranch size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
            {p.label}
          </button>
        ))}
      </div>

      {/* Step navigation */}
      <div className="lab-banner" style={{ padding: '0.45rem 0.75rem' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          <strong>{preset.subtitle}</strong>
        </div>
        <div className="prim-controls">
          <button
            type="button"
            className="step-btn"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {stepIdx + 1} / {preset.steps.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={stepIdx === preset.steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(preset.steps.length - 1, i + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Status banner */}
      <div
        className={`lab-banner ${
          step.bannerTone === 'ok'
            ? 'lab-banner--ok'
            : step.bannerTone === 'danger'
            ? 'lab-banner--danger'
            : step.bannerTone === 'warn'
            ? 'lab-banner--warn'
            : ''
        }`}
      >
        <div style={{ fontSize: '0.83rem', color: 'var(--text)' }}>
          <strong>{step.title}:</strong> {step.bannerText}
        </div>
      </div>

      {/* Graph + Trail Grid */}
      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">Implication Graph (with 1-UIP Cut)</div>
          <svg
            ref={svgRef}
            viewBox="0 0 640 278"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Interactive CDCL implication graph showing decision nodes, propagated literals, conflict node, and 1-UIP cut"
          >
            <defs>
              <marker id="cdclArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
              </marker>
              <marker id="cdclArrRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {/* Decision level guide lanes */}
            <rect x="8" y="14" width="624" height="76" rx="8" fill="var(--bg-subtle)" opacity="0.55" />
            <text x="18" y="30" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
              DL 1
            </text>
            {preset.id === 'diamond-backjump' && (
              <>
                <rect x="8" y="96" width="624" height="52" rx="8" fill="var(--bg-subtle)" opacity="0.4" />
                <text x="18" y="114" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
                  DL 2 (Unrelated)
                </text>
                <rect x="8" y="154" width="624" height="114" rx="8" fill="var(--accent-soft)" opacity="0.35" />
                <text x="18" y="170" fontSize="9.5" fontWeight="700" fill="var(--accent)">
                  DL 3 (Conflict Level)
                </text>
              </>
            )}
            {preset.id === 'mid-uip-unit' && (
              <>
                <rect x="8" y="98" width="624" height="162" rx="8" fill="var(--accent-soft)" opacity="0.35" />
                <text x="18" y="116" fontSize="9.5" fontWeight="700" fill="var(--accent)">
                  DL 2 (Conflict Level)
                </text>
              </>
            )}

            {/* 1-UIP Cut line */}
            {step.highlightCut && (
              <g className="cdcl-active-pulse">
                <path
                  d={
                    preset.id === 'diamond-backjump'
                      ? 'M 155 150 Q 170 212 155 268'
                      : 'M 366 96 Q 382 178 366 260'
                  }
                  fill="none"
                  stroke="var(--warn)"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                <text
                  x={preset.id === 'diamond-backjump' ? 162 : 374}
                  y={preset.id === 'diamond-backjump' ? 262 : 112}
                  fontSize="10"
                  fontWeight="700"
                  fill="var(--warn)"
                >
                  1-UIP Cut
                </text>
              </g>
            )}

            {/* Edges */}
            {preset.edges.map((e) => {
              const key = `${e.from}->${e.to}`;
              if (!visibleEdgeSet.has(key)) return null;
              const fromNode = preset.nodes.find((n) => n.id === e.from);
              const toNode = preset.nodes.find((n) => n.id === e.to);
              if (!fromNode || !toNode) return null;
              const isConflictEdge = toNode.kind === 'conflict';
              const dx = toNode.x - fromNode.x;
              const dy = toNode.y - fromNode.y;
              const len = Math.hypot(dx, dy) || 1;
              const x1 = fromNode.x + (dx / len) * 28;
              const y1 = fromNode.y + (dy / len) * 18;
              const x2 = toNode.x - (dx / len) * 28;
              const y2 = toNode.y - (dy / len) * 18;
              return (
                <g key={key}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isConflictEdge ? 'var(--danger)' : 'var(--text-muted)'}
                    strokeWidth={isConflictEdge ? 2 : 1.5}
                    markerEnd={isConflictEdge ? 'url(#cdclArrRed)' : 'url(#cdclArr)'}
                  />
                  {e.clause && (
                    <text
                      x={(x1 + x2) / 2}
                      y={(y1 + y2) / 2 - 5}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontFamily="var(--font-mono)"
                      fill={isConflictEdge ? 'var(--danger)' : 'var(--text-muted)'}
                    >
                      {e.clause}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Nodes */}
            {preset.nodes.map((n) => {
              if (!visibleNodeSet.has(n.id)) return null;
              const fill =
                n.kind === 'conflict'
                  ? 'var(--danger-soft)'
                  : n.kind === 'decision'
                  ? 'var(--accent-soft)'
                  : 'var(--ok-soft)';
              const stroke =
                n.kind === 'conflict'
                  ? 'var(--danger)'
                  : n.isUip && step.highlightCut
                  ? 'var(--warn)'
                  : n.kind === 'decision'
                  ? 'var(--accent)'
                  : 'var(--ok)';
              const textFill =
                n.kind === 'conflict' ? 'var(--danger)' : n.kind === 'decision' ? 'var(--accent)' : 'var(--ok)';
              return (
                <g key={n.id} className="cdcl-active-pulse">
                  <rect
                    x={n.x - 32}
                    y={n.y - 18}
                    width="64"
                    height="36"
                    rx={n.kind === 'decision' ? 5 : 14}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={n.isUip && step.highlightCut ? 2.6 : 1.6}
                  />
                  <text
                    x={n.x}
                    y={n.y - 1}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={textFill}
                  >
                    {n.lit}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + 11}
                    textAnchor="middle"
                    fontSize="8"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    @{n.level} {n.isUip && step.highlightCut ? '★UIP' : ''}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <div className="panel-box-title">Assignment Trail &amp; Conflict Analysis</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {step.trail.map((t, i) => (
              <span
                key={`${t.lit}-${i}`}
                className="mono"
                style={{
                  fontSize: '0.75rem',
                  padding: '0.2rem 0.48rem',
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--border-strong)',
                  background: t.reason.includes('Decision')
                    ? 'var(--accent-soft)'
                    : t.reason.includes('Learned')
                    ? 'var(--warn-soft)'
                    : 'var(--bg-subtle)',
                  color: 'var(--text)',
                }}
              >
                <strong>{t.lit}</strong>@{t.level}{' '}
                <span style={{ color: 'var(--text-muted)', fontSize: '0.69rem' }}>({t.reason})</span>
              </span>
            ))}
          </div>

          {step.resolvedClause && (
            <div className="check-scenario mono" style={{ fontSize: '0.76rem' }}>
              <strong>Resolution chain:</strong> {step.resolvedClause}
            </div>
          )}

          {step.learnedClause && (
            <div className="lab-banner lab-banner--ok" style={{ padding: '0.5rem 0.7rem' }}>
              <div style={{ fontSize: '0.8rem' }}>
                <strong>Learned Clause:</strong> <code className="mono">{step.learnedClause}</code>
                {' · '}
                <strong>Assertion Level:</strong> <code className="mono">DL {step.assertionLevel}</code>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Two-Watched-Literals Inspector */}
      {show2WL && (
        <div className="panel-box">
          <div className="panel-box-title">Two-Watched-Literals (2WL) Clause Watch Table (* = watched)</div>
          <div style={{ overflowX: 'auto' }}>
            <table className="state-trace-table">
              <thead>
                <tr>
                  <th>Clause</th>
                  <th>Literals (* = Watched)</th>
                  <th>Status</th>
                  <th>2WL Action</th>
                </tr>
              </thead>
              <tbody>
                {step.watches.map((w) => (
                  <tr
                    key={w.clauseId}
                    className={`state-trace-row ${
                      w.status === 'conflict' ? 'fault' : w.status === 'unit' ? 'changed' : ''
                    }`}
                  >
                    <td className="mono" style={{ fontWeight: 700 }}>
                      {w.clauseId}
                    </td>
                    <td className="mono">({w.literals.join(' ∨ ')})</td>
                    <td className="mono" style={{ fontWeight: 600 }}>
                      {w.status.toUpperCase()}
                    </td>
                    <td style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>{w.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
