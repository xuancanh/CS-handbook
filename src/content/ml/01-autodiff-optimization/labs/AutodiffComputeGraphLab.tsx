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
  HardDrive,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'active' | 'dead-relu' | 'exploding';
type MemoryPolicy = 'store-all' | 'checkpoint';

interface PresetConfig {
  id: PresetId;
  label: string;
  x: number;
  w: number;
  b: number;
  y: number;
  lr: number;
  blurb: string;
}

const PRESETS: Record<PresetId, PresetConfig> = {
  active: {
    id: 'active',
    label: 'Active Neuron (z > 0)',
    x: 2.0,
    w: 1.5,
    b: 0.5,
    y: 5.0,
    lr: 0.1,
    blurb: 'z = 3.5 > 0 keeps the ReLU gate open (slope = 1), so clean gradients flow to w and b.',
  },
  'dead-relu': {
    id: 'dead-relu',
    label: 'Dead ReLU (z ≤ 0!)',
    x: 2.0,
    w: -1.5,
    b: 0.5,
    y: 5.0,
    lr: 0.1,
    blurb: 'z = −2.5 ≤ 0 snaps the ReLU gate shut (slope = 0): ∂L/∂w and ∂L/∂b collapse to 0!',
  },
  exploding: {
    id: 'exploding',
    label: 'Exploding Gradient',
    x: 8.0,
    w: 0.5,
    b: 0.0,
    y: 8.0,
    lr: 0.1,
    blurb: 'Large x = 8.0 amplifies ∂L/∂w = −64.0: one SGD step overshoots w to 6.9 and explodes loss 16.0 → 2304.0!',
  },
};

const STEP_LABELS = [
  '1. Forward Pass',
  '2. Compute Loss',
  '3. Backward Pass (Chain Rule)',
  '4. SGD Weight Update',
] as const;

function fmt(n: number): string {
  if (!Number.isFinite(n)) return 'NaN';
  const rounded = Math.abs(n) < 1e-9 ? 0 : n;
  if (Math.abs(rounded) >= 100) return rounded.toFixed(1);
  return rounded.toFixed(2);
}

function fmtSigned(n: number): string {
  const s = fmt(n);
  if (n > 1e-9) return `+${s}`;
  return s;
}

export function AutodiffComputeGraphLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('active');
  const [x, setX] = useState<number>(PRESETS.active.x);
  const [w, setW] = useState<number>(PRESETS.active.w);
  const [b, setB] = useState<number>(PRESETS.active.b);
  const [y, setY] = useState<number>(PRESETS.active.y);
  const [step, setStep] = useState<number>(0); // Start at Step 0 (Forward Pass) so learners trace Forward -> Loss -> Backward
  const [memoryPolicy, setMemoryPolicy] = useState<MemoryPolicy>('store-all');
  const lr = PRESETS[presetId].lr;

  const containerRef = useRef<HTMLDivElement>(null);

  // Forward pass math
  const p = w * x;
  const z = p + b;
  const reluOpen = z > 0;
  const a = reluOpen ? z : 0;
  const diff = a - y;
  const loss = diff * diff;

  // Backward pass math (Chain Rule)
  const dLdA = 2 * (a - y);
  const dAdZ = reluOpen ? 1 : 0;
  const dLdZ = dLdA * dAdZ;
  const dLdP = dLdZ;
  const dLdB = dLdZ;
  const dLdW = dLdP * x;
  const dLdX = dLdP * w;

  // Step 4: SGD Weight Update
  const wNew = w - lr * dLdW;
  const bNew = b - lr * dLdB;
  const zNew = wNew * x + bNew;
  const aNew = zNew > 0 ? zNew : 0;
  const lossNew = (aNew - y) * (aNew - y);

  const isDeadRelu = !reluOpen;
  const isExploding = Math.abs(dLdW) > 50 || lossNew > loss * 2 + 1;

  const showForward = step >= 0;
  const showLoss = step >= 1;
  const showBackward = step >= 2;
  const showUpdate = step >= 3;

  const applyPreset = (id: PresetId) => {
    const cfg = PRESETS[id];
    setPresetId(id);
    setX(cfg.x);
    setW(cfg.w);
    setB(cfg.b);
    setY(cfg.y);
    setStep(0);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const targets =
        step === 0
          ? '.dag-fwd-badge'
          : step === 1
          ? '.dag-loss-node'
          : step === 2
          ? '.dag-bwd-badge'
          : '.dag-upd-badge';
      gsap.fromTo(
        targets,
        { scale: 0.92, opacity: 0.55 },
        { scale: 1, opacity: 1, duration: 0.28, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, memoryPolicy, reducedMotion] }
  );

  const bannerTone =
    step >= 2 && isDeadRelu
      ? 'lab-banner--warn'
      : step >= 2 && isExploding
      ? 'lab-banner--danger'
      : step === 3 && lossNew < loss
      ? 'lab-banner--ok'
      : '';

  const stepExplanation = (() => {
    if (step === 0) {
      return `Forward pass evaluates left-to-right: p = w·x = ${fmt(p)}, z = p + b = ${fmt(z)}, a = ReLU(${fmt(z)}) = ${fmt(a)}. ${
        memoryPolicy === 'store-all'
          ? 'Autograd caches p, z, and a in RAM so the backward pass can read them.'
          : 'Checkpointing discards intermediate activations (p, z, a) after forward—keeping only segment input x to recompute them in backward.'
      }`;
    }
    if (step === 1) {
      return `Scalar loss compares prediction a = ${fmt(a)} against target y = ${fmt(y)}: L = (${fmt(a)} − ${fmt(y)})² = ${fmt(loss)}. All gradients will measure sensitivity of this single scalar L.`;
    }
    if (step === 2) {
      if (isDeadRelu) {
        return `Dead ReLU! Because z = ${fmt(z)} ≤ 0, local slope ∂a/∂z = 0. Multiplying upstream ∂L/∂a = ${fmtSigned(dLdA)} by 0 zeroes out ∂L/∂z, ∂L/∂w, and ∂L/∂b—the neuron cannot learn.`;
      }
      if (isExploding) {
        return `Chain Rule flows right-to-left: ∂L/∂a = ${fmtSigned(dLdA)} → ∂L/∂z = ${fmtSigned(dLdZ)} → ∂L/∂w = ∂L/∂p · x = ${fmtSigned(dLdW)}! Large inputs amplify the gradient dramatically.`;
      }
      return `Reverse-mode Chain Rule runs right-to-left in one sweep: ∂L/∂a = 2(a−y) = ${fmtSigned(dLdA)}, ∂L/∂z = ${fmtSigned(dLdZ)}, ∂L/∂b = ${fmtSigned(dLdB)}, and ∂L/∂w = ∂L/∂p · x = ${fmtSigned(dLdW)}.`;
    }
    if (isDeadRelu) {
      return `SGD step (η = ${lr}): w ← ${fmt(w)} − 0.1·(0) = ${fmt(wNew)}, b ← ${fmt(bNew)}. Loss stays frozen at L = ${fmt(lossNew)} because zero gradient produces zero weight change.`;
    }
    if (lossNew > loss) {
      return `Overshoot! w jumps from ${fmt(w)} to ${fmt(wNew)} and b to ${fmt(bNew)}. Loss worsens from ${fmt(loss)} → ${fmt(lossNew)}—a classic step-size / exploding-gradient instability.`;
    }
    return `SGD nudges weights opposite the gradient (η = ${lr}): w: ${fmt(w)} → ${fmt(wNew)}, b: ${fmt(b)} → ${fmt(bNew)}. New loss drops from ${fmt(loss)} → ${fmt(lossNew)}!`;
  })();

  const isCheckpointed = memoryPolicy === 'checkpoint';

  return (
    <CustomLab
      title="Interactive 4-Node Autodiff Compute Graph"
      badge="Forward · Backward · Checkpointing"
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
            onClick={() => applyPreset(presetId)}
            title="Reset preset values"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Top Row: Presets + Memory Strategy Toggle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills" role="group" aria-label="Graph Presets">
            {(Object.keys(PRESETS) as PresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${presetId === id ? 'active' : ''}`}
                onClick={() => applyPreset(id)}
              >
                {PRESETS[id].label}
              </button>
            ))}
          </div>

          <div className="prim-controls" role="group" aria-label="Activation Memory Policy">
            <button
              type="button"
              className={`step-btn ${memoryPolicy === 'store-all' ? 'active' : ''}`}
              onClick={() => setMemoryPolicy('store-all')}
            >
              <HardDrive size={13} /> Store All Activations
            </button>
            <button
              type="button"
              className={`step-btn ${memoryPolicy === 'checkpoint' ? 'active' : ''}`}
              onClick={() => setMemoryPolicy('checkpoint')}
            >
              <Cpu size={13} /> Activation Checkpointing
            </button>
          </div>
        </div>

        {/* Step selector pills */}
        <div className="step-pills" role="tablist" aria-label="Autodiff Steps">
          {STEP_LABELS.map((label, idx) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={step === idx}
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Interactive SVG Compute DAG */}
        <div
          className="panel-box"
          style={{ padding: '0.55rem 0.65rem', background: 'var(--bg-subtle)' }}
        >
          <svg
            viewBox="0 0 880 228"
            style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 228 }}
            role="img"
            aria-label="4-node compute graph showing forward values and backward chain-rule gradients"
          >
            <defs>
              <marker id="arrow-fwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="arrow-bwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
            </defs>

            {/* Legend top right */}
            <g transform="translate(565, 6)">
              <rect x="0" y="0" width="12" height="12" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
              <text x="17" y="10" fontSize="10.5" fill="var(--text-muted)">Forward value</text>
              <rect x="108" y="0" width="12" height="12" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.2" />
              <text x="125" y="10" fontSize="10.5" fill="var(--text-muted)">Backward ∂L/∂node</text>
            </g>

            {/* === INPUT / PARAM NODES (Left Column) === */}
            {/* x */}
            <rect
              x="14"
              y="24"
              width="112"
              height="46"
              rx="8"
              fill={isCheckpointed ? 'var(--teal-soft)' : 'var(--bg-elevated)'}
              stroke={isCheckpointed ? 'var(--teal)' : 'var(--border-strong)'}
              strokeWidth={isCheckpointed ? '1.8' : '1.5'}
            />
            {isCheckpointed && (
              <g>
                <rect x="20" y="10" width="100" height="15" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
                <text x="70" y="20.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  BOUNDARY KEPT
                </text>
              </g>
            )}
            <text x="24" y="42" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              x = {fmt(x)}
            </text>
            <text x="24" y="59" fontSize="10" fontFamily="var(--font-mono)" fill={showBackward ? 'var(--purple)' : 'var(--text-faint)'}>
              {showBackward ? `∂L/∂x = ${fmtSigned(dLdX)}` : 'input (pinned)'}
            </text>

            {/* w */}
            <rect
              x="14"
              y="88"
              width="112"
              height="52"
              rx="8"
              fill={showUpdate ? (lossNew > loss ? 'var(--danger-soft)' : 'var(--ok-soft)') : 'var(--bg-elevated)'}
              stroke={showUpdate ? (lossNew > loss ? 'var(--danger)' : 'var(--ok)') : 'var(--accent)'}
              strokeWidth="1.8"
            />
            <text x="24" y="106" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              w = {fmt(w)}
            </text>
            <text
              className="dag-bwd-badge"
              x="24"
              y="121"
              fontSize="10"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              fill={showBackward ? (isDeadRelu ? 'var(--warn)' : isExploding ? 'var(--danger)' : 'var(--purple)') : 'var(--text-faint)'}
            >
              {showBackward ? `∂L/∂w = ${fmtSigned(dLdW)}` : 'weight param'}
            </text>
            {showUpdate && (
              <text className="dag-upd-badge" x="24" y="135" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={lossNew > loss ? 'var(--danger)' : 'var(--ok)'}>
                w′ = {fmt(wNew)}
              </text>
            )}

            {/* b */}
            <rect
              x="14"
              y="156"
              width="112"
              height="52"
              rx="8"
              fill={showUpdate ? (lossNew > loss ? 'var(--danger-soft)' : 'var(--ok-soft)') : 'var(--bg-elevated)'}
              stroke={showUpdate ? (lossNew > loss ? 'var(--danger)' : 'var(--ok)') : 'var(--accent)'}
              strokeWidth="1.8"
            />
            <text x="24" y="174" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              b = {fmt(b)}
            </text>
            <text
              className="dag-bwd-badge"
              x="24"
              y="189"
              fontSize="10"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              fill={showBackward ? (isDeadRelu ? 'var(--warn)' : 'var(--purple)') : 'var(--text-faint)'}
            >
              {showBackward ? `∂L/∂b = ${fmtSigned(dLdB)}` : 'bias param'}
            </text>
            {showUpdate && (
              <text className="dag-upd-badge" x="24" y="203" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={lossNew > loss ? 'var(--danger)' : 'var(--ok)'}>
                b′ = {fmt(bNew)}
              </text>
            )}

            {/* === FORWARD EDGES === */}
            {/* x -> p */}
            <path d="M 126 47 L 184 74" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow-fwd)" />
            {/* w -> p */}
            <path d="M 126 112 L 184 92" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow-fwd)" />
            {/* p -> z */}
            <line x1="316" y1="88" x2="364" y2="112" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow-fwd)" />
            {/* b -> z */}
            <path d="M 126 182 L 364 136" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow-fwd)" />
            {/* z -> a */}
            <line x1="496" y1="118" x2="544" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow-fwd)" />
            {/* a -> L */}
            <line x1="676" y1="118" x2="724" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow-fwd)" />

            {/* === BACKWARD EDGES (dashed purple, right-to-left) === */}
            {showBackward && (
              <g className="dag-bwd-badge">
                <line x1="724" y1="134" x2="679" y2="134" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#arrow-bwd)" />
                <line x1="544" y1="134" x2="499" y2="134" stroke={isDeadRelu ? 'var(--warn)' : 'var(--purple)'} strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#arrow-bwd)" />
                <line x1="364" y1="126" x2="319" y2="104" stroke={isDeadRelu ? 'var(--warn)' : 'var(--purple)'} strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#arrow-bwd)" />
                <path d="M 184 106 L 129 124" fill="none" stroke={isDeadRelu ? 'var(--warn)' : 'var(--purple)'} strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#arrow-bwd)" />
              </g>
            )}

            {/* === NODE 1: MUL (p = w * x) === */}
            <g transform="translate(186, 48)">
              <rect
                x="0"
                y="0"
                width="130"
                height="86"
                rx="9"
                fill="var(--bg-elevated)"
                stroke={isCheckpointed ? 'var(--warn)' : 'var(--accent)'}
                strokeWidth="1.8"
                strokeDasharray={isCheckpointed ? '5 3' : undefined}
              />
              <text x="65" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                1. Multiply
              </text>
              <text x="65" y="33" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                p = w · x
              </text>
              <rect className="dag-fwd-badge" x="10" y="40" width="110" height="17" rx="4" fill="var(--accent-soft)" />
              <text className="dag-fwd-badge" x="65" y="52" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showForward ? `p = ${fmt(p)}` : 'p = ?'}
              </text>
              <text className="dag-bwd-badge" x="65" y="72" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)" fill={showBackward ? 'var(--purple)' : 'var(--text-faint)'}>
                {showBackward ? `∂L/∂p = ${fmtSigned(dLdP)}` : '∂L/∂p = …'}
              </text>
              {/* RAM pill */}
              <rect x="18" y="-12" width="94" height="15" rx="7" fill={isCheckpointed ? 'var(--warn-soft)' : 'var(--teal-soft)'} stroke={isCheckpointed ? 'var(--warn-border)' : 'var(--teal-border)'} />
              <text x="65" y="-1.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={isCheckpointed ? 'var(--warn)' : 'var(--teal)'}>
                {isCheckpointed ? 'RECOMPUTED' : 'CACHED IN RAM'}
              </text>
            </g>

            {/* === NODE 2: ADD (z = p + b) === */}
            <g transform="translate(366, 76)">
              <rect
                x="0"
                y="0"
                width="130"
                height="86"
                rx="9"
                fill="var(--bg-elevated)"
                stroke={isCheckpointed ? 'var(--warn)' : 'var(--accent)'}
                strokeWidth="1.8"
                strokeDasharray={isCheckpointed ? '5 3' : undefined}
              />
              <text x="65" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                2. Add Bias
              </text>
              <text x="65" y="33" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                z = p + b
              </text>
              <rect className="dag-fwd-badge" x="10" y="40" width="110" height="17" rx="4" fill="var(--accent-soft)" />
              <text className="dag-fwd-badge" x="65" y="52" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showForward ? `z = ${fmt(z)}` : 'z = ?'}
              </text>
              <text className="dag-bwd-badge" x="65" y="72" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)" fill={showBackward ? (isDeadRelu ? 'var(--warn)' : 'var(--purple)') : 'var(--text-faint)'}>
                {showBackward ? `∂L/∂z = ${fmtSigned(dLdZ)}` : '∂L/∂z = …'}
              </text>
              <rect x="18" y="-12" width="94" height="15" rx="7" fill={isCheckpointed ? 'var(--warn-soft)' : 'var(--teal-soft)'} stroke={isCheckpointed ? 'var(--warn-border)' : 'var(--teal-border)'} />
              <text x="65" y="-1.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={isCheckpointed ? 'var(--warn)' : 'var(--teal)'}>
                {isCheckpointed ? 'RECOMPUTED' : 'CACHED IN RAM'}
              </text>
            </g>

            {/* === NODE 3: ReLU (a = max(0, z)) === */}
            <g transform="translate(546, 76)">
              <rect
                x="0"
                y="0"
                width="130"
                height="86"
                rx="9"
                fill={isDeadRelu && showBackward ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
                stroke={isCheckpointed || isDeadRelu ? 'var(--warn)' : 'var(--accent)'}
                strokeWidth="1.8"
                strokeDasharray={isCheckpointed ? '5 3' : undefined}
              />
              <text x="65" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                3. ReLU Gate
              </text>
              <text x="65" y="33" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                a = max(0, z)
              </text>
              <rect className="dag-fwd-badge" x="10" y="40" width="110" height="17" rx="4" fill={isDeadRelu ? 'var(--warn-soft)' : 'var(--accent-soft)'} />
              <text className="dag-fwd-badge" x="65" y="52" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={isDeadRelu ? 'var(--warn)' : 'var(--accent)'}>
                {showForward ? `a = ${fmt(a)} (slope ${dAdZ})` : 'a = ?'}
              </text>
              <text className="dag-bwd-badge" x="65" y="72" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)" fill={showBackward ? 'var(--purple)' : 'var(--text-faint)'}>
                {showBackward ? `∂L/∂a = ${fmtSigned(dLdA)}` : '∂L/∂a = …'}
              </text>
              <rect x="18" y="-12" width="94" height="15" rx="7" fill={isCheckpointed ? 'var(--warn-soft)' : 'var(--teal-soft)'} stroke={isCheckpointed ? 'var(--warn-border)' : 'var(--teal-border)'} />
              <text x="65" y="-1.5" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={isCheckpointed ? 'var(--warn)' : 'var(--teal)'}>
                {isCheckpointed ? 'RECOMPUTED' : 'CACHED IN RAM'}
              </text>
            </g>

            {/* === NODE 4: LOSS (L = (a - y)^2) === */}
            <g className="dag-loss-node" transform="translate(726, 76)">
              <rect
                x="0"
                y="0"
                width="140"
                height="86"
                rx="9"
                fill={showLoss ? 'var(--purple-soft)' : 'var(--bg-elevated)'}
                stroke={showLoss ? 'var(--purple)' : 'var(--border-strong)'}
                strokeWidth="2"
              />
              <text x="70" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
                4. Squared Loss
              </text>
              <text x="70" y="33" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                L = (a − y)² · y={fmt(y)}
              </text>
              <rect x="10" y="40" width="120" height="19" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
              <text x="70" y="53" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                {showLoss ? `L = ${fmt(loss)}` : 'L = ?'}
              </text>
              <text x="70" y="74" textAnchor="middle" fontSize="9.8" fontWeight="600" fontFamily="var(--font-mono)" fill={showUpdate ? (lossNew > loss ? 'var(--danger)' : 'var(--ok)') : 'var(--text-muted)'}>
                {showUpdate ? `After SGD: L′ = ${fmt(lossNew)}` : showBackward ? 'Seed: ∂L/∂L = +1.00' : 'scalar objective'}
              </text>
            </g>

            {/* Bottom Chain Rule strip */}
            <rect x="186" y="186" width="680" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="200" y="206" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Chain Rule: ∂L/∂w = (∂L/∂a)·(∂a/∂z)·(∂z/∂p)·(∂p/∂w) = ({fmtSigned(dLdA)})·({dAdZ})·(1)·({fmt(x)}) ={' '}
            </text>
            <text
              x="795"
              y="206"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isDeadRelu ? 'var(--warn)' : isExploding ? 'var(--danger)' : 'var(--purple)'}
            >
              {fmtSigned(dLdW)}
            </text>
          </svg>
        </div>

        {/* Status Banner */}
        <div className={`lab-banner ${bannerTone}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
            {step >= 2 && (isDeadRelu || isExploding) ? (
              <AlertTriangle size={16} style={{ color: isExploding ? 'var(--danger)' : 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            ) : step === 3 && lossNew < loss ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ArrowRight size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <span>{stepExplanation}</span>
          </div>
        </div>

        {/* Bottom 2-Column Strip: Interactive Sliders + Memory vs. Compute Trade-off */}
        <div className="lab-grid-2">
          <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.4rem' }}>
              Edit Inputs &amp; Parameters (<span style={{ textTransform: 'none' }}>η</span> = {lr})
            </div>
            <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
              <label className="slider-control">
                <span className="kv-row">
                  <span>Input <strong className="mono">x</strong></span>
                  <strong className="mono">{fmt(x)}</strong>
                </span>
                <input
                  type="range"
                  min={-4}
                  max={8}
                  step={0.5}
                  value={x}
                  onChange={(e) => setX(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="kv-row">
                  <span>Weight <strong className="mono">w</strong></span>
                  <strong className="mono">{fmt(w)}</strong>
                </span>
                <input
                  type="range"
                  min={-4}
                  max={5}
                  step={0.5}
                  value={w}
                  onChange={(e) => setW(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="kv-row">
                  <span>Bias <strong className="mono">b</strong></span>
                  <strong className="mono">{fmt(b)}</strong>
                </span>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  step={0.5}
                  value={b}
                  onChange={(e) => setB(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="kv-row">
                  <span>Target <strong className="mono">y</strong></span>
                  <strong className="mono">{fmt(y)}</strong>
                </span>
                <input
                  type="range"
                  min={-2}
                  max={8}
                  step={0.5}
                  value={y}
                  onChange={(e) => setY(Number(e.target.value))}
                />
              </label>
            </div>
          </div>

          <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
            <div className="panel-box-title" style={{ marginBottom: '0.4rem' }}>
              Memory Policy: {isCheckpointed ? 'Activation Checkpointing' : 'Store All Activations'}
            </div>
            <div className="kv-list" style={{ gap: '0.32rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-secondary)' }}>Intermediate tensors cached</span>
                <strong className="mono" style={{ color: isCheckpointed ? 'var(--ok)' : 'var(--accent)' }}>
                  {isCheckpointed ? '0 / 3 (keep x only)' : '3 / 3 (p, z, a)'}
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-secondary)' }}>Deep L-layer scaling</span>
                <strong className="mono" style={{ color: isCheckpointed ? 'var(--ok)' : 'var(--warn)' }}>
                  {isCheckpointed ? 'O(√L) activation RAM' : 'O(L) activation RAM'}
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-secondary)' }}>Forward ops run per step</span>
                <strong className="mono" style={{ color: isCheckpointed ? 'var(--warn)' : 'var(--text)' }}>
                  {isCheckpointed ? '2× fwd (~+33% total FLOPs)' : '1× fwd (0% recompute)'}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
