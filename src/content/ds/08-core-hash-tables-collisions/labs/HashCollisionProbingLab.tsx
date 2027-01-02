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

type PresetId = 'linear-cluster' | 'double-hash' | 'tombstone-rot' | 'backward-shift';

interface SlotCell {
  idx: number;
  state: 'empty' | 'occupied' | 'deleted';
  keyLabel?: string;
  homeIdx?: number;
  dist?: number;
  highlight?: 'active' | 'collision' | 'target' | 'fault' | 'shifted' | 'ok';
}

interface ProbeHop {
  fromIdx?: number;
  toIdx: number;
  label: string;
  kind: 'probe' | 'hit' | 'fault' | 'shift';
}

interface PredictOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  hashRule: string;
  tableSize: number;
  predictionQuestion: string;
  options: PredictOption[];
  truth: string;
  stepLabels: [string, string, string, string];
  stepSummaries: [string, string, string, string];
  slotsByStep: [SlotCell[], SlotCell[], SlotCell[], SlotCell[]];
  hopsByStep: [ProbeHop[], ProbeHop[], ProbeHop[], ProbeHop[]];
  verdict: string;
}

function emptySlots(m: number): SlotCell[] {
  return Array.from({ length: m }, (_, idx) => ({ idx, state: 'empty' }));
}

function withUpdates(base: SlotCell[], overrides: Partial<SlotCell>[]): SlotCell[] {
  const map = new Map(overrides.map((o) => [o.idx!, o]));
  return base.map((cell) => (map.has(cell.idx) ? { ...cell, ...map.get(cell.idx)! } : { ...cell }));
}

const LINEAR_BASE = withUpdates(emptySlots(11), [
  { idx: 2, state: 'occupied', keyLabel: '13', homeIdx: 2, dist: 0 },
  { idx: 3, state: 'occupied', keyLabel: '25', homeIdx: 3, dist: 0 },
  { idx: 4, state: 'occupied', keyLabel: '4', homeIdx: 4, dist: 0 },
  { idx: 5, state: 'occupied', keyLabel: '16', homeIdx: 5, dist: 0 },
  { idx: 9, state: 'occupied', keyLabel: '20', homeIdx: 9, dist: 0 },
]);

const TOMB_BASE = withUpdates(emptySlots(8), [
  { idx: 1, state: 'occupied', keyLabel: '9', homeIdx: 1, dist: 0 },
  { idx: 2, state: 'occupied', keyLabel: '17', homeIdx: 1, dist: 1 },
  { idx: 3, state: 'occupied', keyLabel: '25', homeIdx: 1, dist: 2 },
  { idx: 6, state: 'occupied', keyLabel: '14', homeIdx: 6, dist: 0 },
]);

const BSHIFT_BASE = withUpdates(emptySlots(8), [
  { idx: 1, state: 'occupied', keyLabel: '9', homeIdx: 1, dist: 0 },
  { idx: 2, state: 'occupied', keyLabel: '17', homeIdx: 1, dist: 1 },
  { idx: 3, state: 'occupied', keyLabel: '25', homeIdx: 1, dist: 2 },
  { idx: 4, state: 'occupied', keyLabel: '4', homeIdx: 4, dist: 0 },
  { idx: 6, state: 'occupied', keyLabel: '14', homeIdx: 6, dist: 0 },
]);

const PRESETS: Record<PresetId, LabPreset> = {
  'linear-cluster': {
    id: 'linear-cluster',
    shortLabel: '1. Linear Probing Cluster',
    title: 'Linear Probing Primary Clustering (m = 11)',
    hashRule: 'h(k, i) = (h₁(k) + i) mod 11, where h₁(k) = k mod 11',
    tableSize: 11,
    predictionQuestion:
      'Inserting k = 24 (h₁(24) = 2) hits the occupied cluster [2..5]. How many probes does insert(24) take, and how many probes does a subsequent miss lookup(35) (h₁(35) = 2) require?',
    options: [
      { id: '3-and-4', label: '3 probes / 4 probes' },
      { id: '5-and-6', label: '5 probes / 6 probes' },
      { id: '2-and-2', label: '2 probes / 2 probes' },
      { id: '1-and-5', label: '1 probe / 5 probes' },
    ],
    truth: '5-and-6',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Probe insert(24)',
      '3. Cluster + lookup(35)',
      '4. Cost Verdict',
    ],
    stepSummaries: [
      'Slots [2..5] form a contiguous run of length 4. Commit your prediction above, then click Next to trace insert(24) followed by miss lookup(35).',
      'insert(24): h₁(24) = 24 mod 11 = 2. Slots 2, 3, 4, and 5 all collide before finding EMPTY at slot 6 (5 probes total).',
      'Key 24 lands at slot 6, expanding the cluster to [2..6] (length 5). A miss lookup(35) (h₁=2) must walk all 5 occupied slots [2..6] plus EMPTY at slot 7 (6 probes)!',
      'Primary Clustering Feedback Loop: a cluster of length L absorbs any key hashing into [2..6] (5/11 ≈ 45% of all new keys!) and grows to length L + 1.',
    ],
    slotsByStep: [
      LINEAR_BASE,
      withUpdates(LINEAR_BASE, [
        { idx: 2, highlight: 'collision' },
        { idx: 3, highlight: 'collision' },
        { idx: 4, highlight: 'collision' },
        { idx: 5, highlight: 'collision' },
        { idx: 6, highlight: 'target' },
      ]),
      withUpdates(LINEAR_BASE, [
        { idx: 2, highlight: 'collision' },
        { idx: 3, highlight: 'collision' },
        { idx: 4, highlight: 'collision' },
        { idx: 5, highlight: 'collision' },
        { idx: 6, state: 'occupied', keyLabel: '24', homeIdx: 2, dist: 4, highlight: 'ok' },
        { idx: 7, highlight: 'target' },
      ]),
      withUpdates(LINEAR_BASE, [
        { idx: 2, highlight: 'collision' },
        { idx: 3, highlight: 'collision' },
        { idx: 4, highlight: 'collision' },
        { idx: 5, highlight: 'collision' },
        { idx: 6, state: 'occupied', keyLabel: '24', homeIdx: 2, dist: 4, highlight: 'ok' },
      ]),
    ],
    hopsByStep: [
      [],
      [
        { toIdx: 2, label: 'h₁(24)=2 (busy)', kind: 'probe' },
        { fromIdx: 2, toIdx: 3, label: '+1', kind: 'probe' },
        { fromIdx: 3, toIdx: 4, label: '+1', kind: 'probe' },
        { fromIdx: 4, toIdx: 5, label: '+1', kind: 'probe' },
        { fromIdx: 5, toIdx: 6, label: '+1 → EMPTY', kind: 'hit' },
      ],
      [
        { toIdx: 2, label: 'lookup(35): 2', kind: 'probe' },
        { fromIdx: 2, toIdx: 6, label: 'scan 3..6', kind: 'probe' },
        { fromIdx: 6, toIdx: 7, label: 'slot 7 EMPTY → miss', kind: 'fault' },
      ],
      [],
    ],
    verdict: 'insert(24) = 5 probes (lands at slot 6); lookup(35) miss = 6 probes (stops at slot 7)',
  },
  'double-hash': {
    id: 'double-hash',
    shortLabel: '2. Double Hashing Jump',
    title: 'Double Hashing Eliminates Clustering (m = 11)',
    hashRule: 'h(k, i) = (h₁(k) + i · h₂(k)) mod 11, h₁(k) = k mod 11, h₂(k) = 1 + (k mod 10)',
    tableSize: 11,
    predictionQuestion:
      'On the exact same occupied cluster [2..5], we insert k = 24 using Double Hashing (h₁(24) = 2, h₂(24) = 1 + 4 = 5). Which slot receives k = 24 and in how many probes?',
    options: [
      { id: 'slot-6-5', label: 'Slot 6 (5 probes)' },
      { id: 'slot-7-2', label: 'Slot 7 (2 probes)' },
      { id: 'slot-0-3', label: 'Slot 0 (3 probes)' },
      { id: 'slot-9-4', label: 'Slot 9 (4 probes)' },
    ],
    truth: 'slot-7-2',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Compute h₁ & h₂',
      '3. Jump Over Cluster',
      '4. Cost Verdict',
    ],
    stepSummaries: [
      'Same cluster [2..5] as Preset 1, but each key now carries an independent step size h₂(k). Predict where k = 24 lands and how many probes it needs.',
      'Step i = 0 hits occupied slot 2 (h₁(24) = 2). Instead of stepping +1 into slot 3, Double Hashing computes stride h₂(24) = 1 + (24 mod 10) = 5.',
      'Step i = 1 computes (2 + 1 × 5) mod 11 = 7. Slot 7 is EMPTY! Key 24 inserts at slot 7 in just 2 probes, leaving cluster [2..5] untouched.',
      'Double Hashing breaks primary AND secondary clustering: keys sharing h₁ = 2 diverge along independent strides h₂(k), keeping miss cost near 1/(1 − α).',
    ],
    slotsByStep: [
      LINEAR_BASE,
      withUpdates(LINEAR_BASE, [{ idx: 2, highlight: 'collision' }]),
      withUpdates(LINEAR_BASE, [
        { idx: 2, highlight: 'collision' },
        { idx: 7, state: 'occupied', keyLabel: '24', homeIdx: 2, dist: 1, highlight: 'ok' },
      ]),
      withUpdates(LINEAR_BASE, [
        { idx: 2, highlight: 'active' },
        { idx: 7, state: 'occupied', keyLabel: '24', homeIdx: 2, dist: 1, highlight: 'ok' },
      ]),
    ],
    hopsByStep: [
      [],
      [{ toIdx: 2, label: 'i=0: h₁(24)=2 (busy)', kind: 'probe' }],
      [
        { toIdx: 2, label: 'i=0: 2', kind: 'probe' },
        { fromIdx: 2, toIdx: 7, label: 'i=1: (2+5) mod 11 = 7 (EMPTY)', kind: 'hit' },
      ],
      [
        { fromIdx: 2, toIdx: 7, label: 'stride h₂ = 5 jumps cluster [2..5]', kind: 'hit' },
      ],
    ],
    verdict: 'Slot 7 in 2 probes (stride h₂ = 5 skips slots 3..5 completely)',
  },
  'tombstone-rot': {
    id: 'tombstone-rot',
    shortLabel: '3. Tombstone vs. Naive Delete',
    title: 'Why Open Addressing Needs Tombstones on Delete (m = 8)',
    hashRule: 'Linear Probing: h(k, i) = ((k mod 8) + i) mod 8 · Keys 9, 17, 25 all hash to h₁ = 1',
    tableSize: 8,
    predictionQuestion:
      'Key 25 (h₁ = 1) sits at slot 3 behind key 17 at slot 2. If delete(17) naively writes EMPTY into slot 2 (without shifting), what happens when lookup(25) runs?',
    options: [
      { id: 'finds-25', label: 'Finds 25 at slot 3' },
      { id: 'false-miss', label: 'False miss at slot 2' },
      { id: 'infinite-loop', label: 'Infinite probe loop' },
      { id: 'rehash-now', label: 'Triggers table rehash' },
    ],
    truth: 'false-miss',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Naive EMPTY Bug',
      '3. Tombstone Fix (DEL)',
      '4. Contamination Risk',
    ],
    stepSummaries: [
      'Keys 9, 17, and 25 all hashed to slot 1 and probed linearly into [1, 2, 3]. Predict what happens to lookup(25) if delete(17) simply clears slot 2 to EMPTY.',
      'BUG: Writing EMPTY at slot 2 severs the probe chain! lookup(25) checks slot 1 (key 9 != 25), sees EMPTY at slot 2, and wrongly returns "NOT FOUND".',
      'FIX: delete(17) writes a DELETED tombstone (DEL) at slot 2. lookup(25) treats DEL as occupied-keep-probing, advances to slot 3, and finds key 25!',
      'Tradeoff: DEL restores correctness, but under heavy delete+insert churn DEL slots accumulate ("Tombstone Contamination"), forcing lookups to scan long DEL chains until rehash.',
    ],
    slotsByStep: [
      TOMB_BASE,
      withUpdates(TOMB_BASE, [
        { idx: 1, highlight: 'active' },
        { idx: 2, state: 'empty', keyLabel: undefined, homeIdx: undefined, dist: undefined, highlight: 'fault' },
        { idx: 3, highlight: 'target' },
      ]),
      withUpdates(TOMB_BASE, [
        { idx: 1, highlight: 'collision' },
        { idx: 2, state: 'deleted', keyLabel: 'DEL', homeIdx: undefined, dist: undefined, highlight: 'active' },
        { idx: 3, highlight: 'ok' },
      ]),
      withUpdates(TOMB_BASE, [
        { idx: 2, state: 'deleted', keyLabel: 'DEL', homeIdx: undefined, dist: undefined, highlight: 'fault' },
        { idx: 3, highlight: 'ok' },
      ]),
    ],
    hopsByStep: [
      [],
      [
        { toIdx: 1, label: 'h₁(25)=1 (key 9)', kind: 'probe' },
        { fromIdx: 1, toIdx: 2, label: 'slot 2 EMPTY → FALSE MISS!', kind: 'fault' },
      ],
      [
        { toIdx: 1, label: 'h₁(25)=1', kind: 'probe' },
        { fromIdx: 1, toIdx: 2, label: 'skip DEL', kind: 'probe' },
        { fromIdx: 2, toIdx: 3, label: 'HIT key 25!', kind: 'hit' },
      ],
      [],
    ],
    verdict: 'Naive EMPTY causes a false miss at slot 2; DELETED tombstone preserves lookup(25) at slot 3',
  },
  'backward-shift': {
    id: 'backward-shift',
    shortLabel: '4. Backward-Shift Delete',
    title: 'Zero-Tombstone Backward-Shift Deletion (m = 8)',
    hashRule: 'Linear Probing: h₁(k) = k mod 8 · Shift next slot back while dist(next) > 0',
    tableSize: 8,
    predictionQuestion:
      'We delete key 17 at slot 2 and run Backward-Shift. Slot 3 holds key 25 (h₁ = 1, dist = 2) and slot 4 holds key 4 (h₁ = 4, dist = 0). Which slot ends up EMPTY?',
    options: [
      { id: 'slot-2-empty', label: 'Slot 2 becomes EMPTY' },
      { id: 'slot-3-empty', label: 'Slot 3 becomes EMPTY' },
      { id: 'slot-4-empty', label: 'Slot 4 becomes EMPTY' },
      { id: 'none-empty', label: 'No slot becomes EMPTY' },
    ],
    truth: 'slot-3-empty',
    stepLabels: [
      '1. Inspect & Predict',
      '2. Check Slot 3 (dist=2)',
      '3. Shift 25 & Stop at 4',
      '4. Zero-Tombstone State',
    ],
    stepSummaries: [
      'Notice each occupied slot’s probe distance d = (idx − h₁) mod 8. Predict which slot finally becomes EMPTY when Backward-Shift deletes key 17 at slot 2.',
      'Hole is at slot 2. Inspect slot 3: key 25 has home h₁ = 1 and probe distance d = 2 (> 0), meaning it probed past slot 2 and can legally slide left!',
      'Shift key 25 from slot 3 → slot 2 (its distance drops d: 2 → 1). Now the hole is at slot 3. Inspect slot 4: key 4 has h₁ = 4 (d = 0, already home) — STOP!',
      'Slot 3 is marked EMPTY with ZERO tombstones! Both lookup(25) (1 → 2) and lookup(4) (4) remain 100% valid with shorter probe lengths.',
    ],
    slotsByStep: [
      BSHIFT_BASE,
      withUpdates(BSHIFT_BASE, [
        { idx: 2, state: 'empty', keyLabel: undefined, homeIdx: undefined, dist: undefined, highlight: 'fault' },
        { idx: 3, highlight: 'active' },
        { idx: 4, highlight: 'target' },
      ]),
      withUpdates(BSHIFT_BASE, [
        { idx: 2, state: 'occupied', keyLabel: '25', homeIdx: 1, dist: 1, highlight: 'shifted' },
        { idx: 3, state: 'empty', keyLabel: undefined, homeIdx: undefined, dist: undefined, highlight: 'ok' },
        { idx: 4, highlight: 'active' },
      ]),
      withUpdates(BSHIFT_BASE, [
        { idx: 1, highlight: 'ok' },
        { idx: 2, state: 'occupied', keyLabel: '25', homeIdx: 1, dist: 1, highlight: 'ok' },
        { idx: 3, state: 'empty', keyLabel: undefined, homeIdx: undefined, dist: undefined, highlight: 'ok' },
        { idx: 4, highlight: 'ok' },
      ]),
    ],
    hopsByStep: [
      [],
      [{ fromIdx: 3, toIdx: 2, label: 'd(25)=2 > 0 → eligible to shift', kind: 'shift' }],
      [
        { fromIdx: 3, toIdx: 2, label: 'shift 25 (3→2)', kind: 'shift' },
        { toIdx: 4, label: 'd(4)=0 → STOP!', kind: 'hit' },
      ],
      [],
    ],
    verdict: 'Slot 3 becomes EMPTY (key 25 shifts 3 → 2; key 4 has d = 0 so backward-shift halts)',
  },
};

export function HashCollisionProbingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('linear-cluster');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const slots = preset.slotsByStep[step] ?? preset.slotsByStep[0];
  const hops = preset.hopsByStep[step] ?? [];
  const showVerdict = step === 3;
  const showTrace = step >= 1;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ds8-lab-anim',
        { opacity: 0.5, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  // SVG geometry carefully sized so labels & pills never collide with boxes or borders
  const svgW = 840;
  const svgH = 272;
  const m = preset.tableSize;
  const boxW = m === 11 ? 62 : 78;
  const gap = m === 11 ? 8 : 12;
  const totalW = m * boxW + (m - 1) * gap;
  const startX = (svgW - totalW) / 2;
  const boxY = 128;
  const boxH = 68;

  const slotCenterX = (idx: number) => startX + idx * (boxW + gap) + boxW / 2;

  const slotColors = (cell: SlotCell) => {
    if (cell.highlight === 'fault') {
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    }
    if (cell.highlight === 'collision') {
      return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    }
    if (cell.highlight === 'ok' || cell.highlight === 'shifted') {
      return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
    }
    if (cell.highlight === 'active' || cell.highlight === 'target') {
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
    }
    if (cell.state === 'deleted') {
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger-border)', text: 'var(--danger)' };
    }
    if (cell.state === 'occupied') {
      return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', text: 'var(--text)' };
    }
    return { fill: 'var(--bg-subtle)', stroke: 'var(--border)', text: 'var(--text-faint)' };
  };

  const bannerClass = !showVerdict
    ? ''
    : prediction === null || predictionMatched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  return (
    <CustomLab
      title="Interactive Hash Table Probing, Tombstone & Backward-Shift Lab"
      badge="Step-0 POE · Trace Lab"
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
            {step + 1} / {preset.stepLabels.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === preset.stepLabels.length - 1}
            onClick={() => setStep((s) => Math.min(preset.stepLabels.length - 1, s + 1))}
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Scenario Presets */}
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
          {preset.stepLabels.map((lbl, idx) => (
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
            {preset.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table SVG Stage */}
        <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            <defs>
              <marker id="ds8-arr-probe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="ds8-arr-hit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="ds8-arr-fault" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="ds8-arr-shift" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            {/* Outer clean container */}
            <rect
              x="12"
              y="8"
              width={svgW - 24}
              height={svgH - 16}
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border)"
              strokeWidth="1.2"
            />

            {/* Header text inside SVG well above probe arcs */}
            <text x="28" y="28" fontSize="11.6" fontWeight="700" fill="var(--text)">
              {preset.title}
            </text>
            <text x="28" y="44" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
              {preset.hashRule}
            </text>

            {/* Probe / Shift Arcs above slot index labels */}
            {showTrace &&
              hops.map((hop, idx) => {
                const targetX = slotCenterX(hop.toIdx);
                const strokeColor =
                  hop.kind === 'hit'
                    ? 'var(--ok)'
                    : hop.kind === 'fault'
                    ? 'var(--danger)'
                    : hop.kind === 'shift'
                    ? 'var(--accent)'
                    : 'var(--warn)';
                const markerId =
                  hop.kind === 'hit'
                    ? 'url(#ds8-arr-hit)'
                    : hop.kind === 'fault'
                    ? 'url(#ds8-arr-fault)'
                    : hop.kind === 'shift'
                    ? 'url(#ds8-arr-shift)'
                    : 'url(#ds8-arr-probe)';

                if (hop.fromIdx === undefined) {
                  return (
                    <g key={`hop-${idx}`} className="ds8-lab-anim">
                      <line
                        x1={targetX}
                        y1={72}
                        x2={targetX}
                        y2={104}
                        stroke={strokeColor}
                        strokeWidth="1.8"
                        markerEnd={markerId}
                      />
                      <text
                        x={targetX}
                        y={65}
                        textAnchor="middle"
                        fontSize="9.2"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={strokeColor}
                      >
                        {hop.label}
                      </text>
                    </g>
                  );
                }

                const srcX = slotCenterX(hop.fromIdx);
                const span = Math.abs(targetX - srcX);
                const arcPeakY = Math.max(64, 100 - span * 0.14 - idx * 6);
                const midX = (srcX + targetX) / 2;
                return (
                  <g key={`hop-${idx}`} className="ds8-lab-anim">
                    <path
                      d={`M ${srcX} 106 Q ${midX} ${arcPeakY} ${targetX} 106`}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="1.8"
                      markerEnd={markerId}
                    />
                    <text
                      x={midX}
                      y={arcPeakY - 4}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={strokeColor}
                    >
                      {hop.label}
                    </text>
                  </g>
                );
              })}

            {/* Hash Table Array Slots */}
            {slots.map((cell) => {
              const x = startX + cell.idx * (boxW + gap);
              const c = slotColors(cell);
              return (
                <g key={cell.idx} className="ds8-lab-anim">
                  {/* Index label above box */}
                  <text
                    x={x + boxW / 2}
                    y={boxY - 6}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    [{cell.idx}]
                  </text>

                  {/* Slot Box */}
                  <rect
                    x={x}
                    y={boxY}
                    width={boxW}
                    height={boxH}
                    rx="7"
                    fill={c.fill}
                    stroke={c.stroke}
                    strokeWidth={cell.highlight ? '2' : '1.2'}
                  />

                  {/* Slot Value */}
                  <text
                    x={x + boxW / 2}
                    y={boxY + 29}
                    textAnchor="middle"
                    fontSize={cell.state === 'occupied' ? '13' : '10'}
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={c.text}
                  >
                    {cell.state === 'empty'
                      ? 'EMPTY'
                      : cell.state === 'deleted'
                      ? 'DEL'
                      : `k=${cell.keyLabel}`}
                  </text>

                  {/* Home Bucket / Distance inside lower part of box */}
                  <text
                    x={x + boxW / 2}
                    y={boxY + 51}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {cell.state === 'occupied'
                      ? `h₁=${cell.homeIdx}, d=${cell.dist}`
                      : cell.state === 'deleted'
                      ? 'tombstone'
                      : 'free'}
                  </text>
                </g>
              );
            })}

            {/* Legend / Invariant footer inside SVG */}
            <text x="28" y={svgH - 22} fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Notation: h₁ = home slot · d = probe distance (idx − h₁) mod m · DEL = tombstone sentinel
            </text>
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{preset.stepLabels[step]}:</strong> {preset.stepSummaries[step]}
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
                  <strong>Observed Verdict:</strong> {preset.verdict}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Compare against your prediction'}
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
