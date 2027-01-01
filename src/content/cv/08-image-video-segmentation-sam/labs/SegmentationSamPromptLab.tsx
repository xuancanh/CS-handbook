import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Film, MousePointerClick, RotateCcw, Square } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'sam-prompt' | 'sam2-video';
type ClickKind = 'pos' | 'neg';

interface PromptPoint {
  id: number;
  x: number;
  y: number;
  kind: ClickKind;
  region: 'strap' | 'backpack' | 'person' | 'bg';
}

function classifyRegion(x: number, y: number): PromptPoint['region'] {
  // Strap rect: x [142..164], y [82..136]
  if (x >= 142 && x <= 164 && y >= 82 && y <= 136) return 'strap';
  // Backpack rect: x [134..206], y [78..146]
  if (x >= 134 && x <= 206 && y >= 78 && y <= 146) return 'backpack';
  // Person silhouette: x [96..226], y [34..186]
  if (x >= 96 && x <= 226 && y >= 34 && y <= 186) return 'person';
  return 'bg';
}

const VIDEO_FRAMES = [
  { t: 0, skaterX: 46, occluded: false, label: 't=0 (Prompted Frame)' },
  { t: 1, skaterX: 102, occluded: false, label: 't=1 (Visible Approach)' },
  { t: 2, skaterX: 162, occluded: true, label: 't=2 (Behind Pillar — Occluded)' },
  { t: 3, skaterX: 196, occluded: true, label: 't=3 (Still Occluded)' },
  { t: 4, skaterX: 256, occluded: false, label: 't=4 (Re-emerges!)' },
  { t: 5, skaterX: 312, occluded: false, label: 't=5 (Clear Track)' },
];

export function SegmentationSamPromptLab() {
  const { reducedMotion } = useSlidePlayback();
  const stageRef = useRef<HTMLDivElement>(null);

  const [tab, setTab] = useState<LabTab>('sam-prompt');

  // SAM 1 prompt state
  const [clickMode, setClickMode] = useState<ClickKind>('pos');
  const [useBoxPrompt, setUseBoxPrompt] = useState<boolean>(false);
  const [points, setPoints] = useState<PromptPoint[]>([
    { id: 1, x: 153, y: 110, kind: 'pos', region: 'strap' },
  ]);

  // SAM 2 streaming video state
  const [frameIdx, setFrameIdx] = useState<number>(2);
  const [memoryBankOn, setMemoryBankOn] = useState<boolean>(true);
  const [memCapacity, setMemCapacity] = useState<number>(7);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
      );
    },
    { dependencies: [tab, useBoxPrompt, memoryBankOn, frameIdx] }
  );

  // Compute SAM 3-mask ambiguity scores from points & box
  const samOutputs = useMemo(() => {
    const posPoints = points.filter((p) => p.kind === 'pos');
    const negPoints = points.filter((p) => p.kind === 'neg');

    const hasStrapPos = posPoints.some((p) => p.region === 'strap');
    const hasPackPos = posPoints.some((p) => p.region === 'backpack' || p.region === 'strap');
    const hasPersonPos = posPoints.some((p) => p.region === 'person');

    const hasPersonNeg = negPoints.some((p) => p.region === 'person');
    const hasPackNeg = negPoints.some((p) => p.region === 'backpack');

    let scoreSubpart = hasStrapPos ? 0.86 : 0.35;
    let scorePart = hasPackPos ? 0.89 : 0.42;
    let scoreWhole = hasPackPos || hasPersonPos ? 0.84 : 0.28;

    if (hasPersonNeg) {
      scoreWhole -= 0.68;
      scorePart += 0.06;
    }
    if (hasPackNeg) {
      scorePart -= 0.62;
      scoreSubpart += 0.06;
    }
    if (useBoxPrompt) {
      // Box tightly around Backpack kills both subpart-only ambiguity & whole-person bleed
      scorePart = 0.96;
      scoreWhole = 0.21;
      scoreSubpart = 0.32;
    }

    const candidates = [
      { id: 'subpart', name: 'Mask 0 · Subpart (Strap)', iou: Math.max(0.05, Math.min(0.98, scoreSubpart)), color: 'var(--warn)' },
      { id: 'part', name: 'Mask 1 · Part (Backpack)', iou: Math.max(0.05, Math.min(0.98, scorePart)), color: 'var(--ok)' },
      { id: 'whole', name: 'Mask 2 · Whole (Person + Pack)', iou: Math.max(0.05, Math.min(0.98, scoreWhole)), color: 'var(--accent)' },
    ].sort((a, b) => b.iou - a.iou);

    const ambiguous = candidates[0].iou - candidates[1].iou < 0.12;
    return { candidates, winner: candidates[0], ambiguous };
  }, [points, useBoxPrompt]);

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 340;
    const y = ((e.clientY - rect.top) / rect.height) * 205;
    const region = classifyRegion(x, y);
    setPoints((prev) => [
      ...prev.slice(-5),
      { id: Date.now(), x: Math.round(x), y: Math.round(y), kind: clickMode, region },
    ]);
  };

  // SAM 2 streaming state at frameIdx
  const videoState = useMemo(() => {
    const cur = VIDEO_FRAMES[frameIdx];
    const bankSlots = [];
    // Slot 0 is always conditioned prompted frame t=0
    bankSlots.push({ t: 0, kind: 'Prompted (Pinned)' });
    const recentCount = Math.min(frameIdx, memCapacity - 1);
    for (let i = Math.max(1, frameIdx - recentCount + 1); i <= frameIdx; i++) {
      if (!VIDEO_FRAMES[i].occluded) {
        bankSlots.push({ t: i, kind: 'Recent Visible' });
      } else {
        bankSlots.push({ t: i, kind: 'Skipped (Occluded!)' });
      }
    }

    let predStatus: 'locked' | 'occluded-held' | 'lost-drift' = 'locked';
    let iou = 0.93;
    let dice = 0.96;
    let occScore = 0.95;

    if (cur.occluded) {
      occScore = -2.4;
      if (memoryBankOn) {
        predStatus = 'occluded-held';
        iou = 0.0; // hidden behind pillar
        dice = 0.0;
      } else {
        predStatus = 'lost-drift';
        iou = 0.0;
        dice = 0.0;
      }
    } else if (frameIdx >= 4 && !memoryBankOn) {
      predStatus = 'lost-drift';
      iou = 0.12;
      dice = 0.21;
      occScore = 0.31;
    } else {
      occScore = 0.94;
      iou = frameIdx === 0 ? 0.95 : 0.91;
      dice = (2 * iou) / (1 + iou);
    }

    return { cur, bankSlots, predStatus, iou, dice, occScore };
  }, [frameIdx, memoryBankOn, memCapacity]);

  const resetAll = () => {
    setClickMode('pos');
    setUseBoxPrompt(false);
    setPoints([{ id: 1, x: 153, y: 110, kind: 'pos', region: 'strap' }]);
    setFrameIdx(2);
    setMemoryBankOn(true);
    setMemCapacity(7);
  };

  return (
    <CustomLab
      title="SAM Ambiguity Prompt Decoder & SAM 2 Streaming Video Memory Lab"
      badge="Chapter 8 Lab"
    >
      <div className="lab-card">
        <div className="prim-header">
          <div className="step-pills">
            <button
              type="button"
              className={`step-pill ${tab === 'sam-prompt' ? 'active' : ''}`}
              onClick={() => setTab('sam-prompt')}
            >
              <MousePointerClick size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
              1. SAM Prompt &amp; 3-Mask Ambiguity
            </button>
            <button
              type="button"
              className={`step-pill ${tab === 'sam2-video' ? 'active' : ''}`}
              onClick={() => setTab('sam2-video')}
            >
              <Film size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
              2. SAM 2 Streaming Video Memory
            </button>
          </div>
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset Defaults
          </button>
        </div>

        <div ref={stageRef}>
          {tab === 'sam-prompt' ? (
            <div className="lab-grid-2">
              {/* Left: Clickable Nested Scene */}
              <div className="panel-box">
                <div className="panel-box-title">Click Image to Prompt (Person + Backpack + Strap)</div>
                <div className="step-pills" style={{ marginBottom: '0.6rem' }}>
                  <button
                    type="button"
                    className={`step-pill ${clickMode === 'pos' ? 'active' : ''}`}
                    onClick={() => setClickMode('pos')}
                  >
                    + Positive Click
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${clickMode === 'neg' ? 'active' : ''}`}
                    onClick={() => setClickMode('neg')}
                  >
                    − Negative Click
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${useBoxPrompt ? 'active' : ''}`}
                    onClick={() => setUseBoxPrompt((v) => !v)}
                  >
                    <Square size={11} style={{ marginRight: 4, verticalAlign: -1 }} />
                    {useBoxPrompt ? 'Box Prompt: ON' : 'Box Prompt: OFF'}
                  </button>
                </div>

                <svg
                  viewBox="0 0 340 205"
                  onClick={handleSvgClick}
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    background: 'var(--bg-subtle)',
                    borderRadius: 8,
                    border: '1px solid var(--border)',
                    cursor: 'crosshair',
                  }}
                  role="img"
                  aria-label="Interactive nested segmentation scene with person, backpack, and strap"
                >
                  {/* Person silhouette (Whole) */}
                  <rect
                    x="96"
                    y="34"
                    width="130"
                    height="152"
                    rx="18"
                    fill={samOutputs.winner.id === 'whole' ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
                    stroke={samOutputs.winner.id === 'whole' ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth={samOutputs.winner.id === 'whole' ? 2.4 : 1.4}
                  />
                  <circle cx="152" cy="54" r="14" fill="var(--bg-muted)" stroke="var(--border-strong)" />
                  <text x="110" y="176" fontSize="8.2" fontWeight="700" fill="var(--accent)">Person (Whole)</text>

                  {/* Backpack (Part) */}
                  <rect
                    x="134"
                    y="78"
                    width="72"
                    height="68"
                    rx="9"
                    fill={samOutputs.winner.id === 'part' ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                    stroke={samOutputs.winner.id === 'part' ? 'var(--ok)' : 'var(--border-strong)'}
                    strokeWidth={samOutputs.winner.id === 'part' ? 2.4 : 1.4}
                  />
                  <text x="172" y="138" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">Backpack</text>

                  {/* Strap (Subpart) */}
                  <rect
                    x="142"
                    y="82"
                    width="22"
                    height="54"
                    rx="4"
                    fill={samOutputs.winner.id === 'subpart' ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
                    stroke={samOutputs.winner.id === 'subpart' ? 'var(--warn)' : 'var(--border)'}
                    strokeWidth={samOutputs.winner.id === 'subpart' ? 2.2 : 1.2}
                  />
                  <text x="153" y="112" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="var(--warn)">Strap</text>

                  {/* Box Prompt */}
                  {useBoxPrompt && (
                    <rect
                      x="128"
                      y="72"
                      width="84"
                      height="80"
                      rx="4"
                      fill="none"
                      stroke="var(--purple)"
                      strokeWidth="2"
                      strokeDasharray="5 3"
                    />
                  )}

                  {/* Clicks */}
                  {points.map((pt) => (
                    <g key={pt.id}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="6"
                        fill={pt.kind === 'pos' ? 'var(--ok)' : 'var(--danger)'}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                      <text x={pt.x} y={pt.y + 3} textAnchor="middle" fontSize="9" fontWeight="800" fill="#ffffff">
                        {pt.kind === 'pos' ? '+' : '−'}
                      </text>
                    </g>
                  ))}
                </svg>

                <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.55rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => {
                      setUseBoxPrompt(false);
                      setPoints([
                        { id: 1, x: 153, y: 110, kind: 'pos', region: 'strap' },
                        { id: 2, x: 110, y: 100, kind: 'neg', region: 'person' },
                      ]);
                    }}
                  >
                    Demo: +Strap &amp; −Person
                  </button>
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => {
                      setUseBoxPrompt(false);
                      setPoints([{ id: 1, x: 153, y: 110, kind: 'pos', region: 'strap' }]);
                    }}
                  >
                    Demo: Single Ambiguous Click
                  </button>
                </div>
              </div>

              {/* Right: 3-Mask Ambiguity Ranking */}
              <div className="panel-box">
                <div className="panel-box-title">SAM Two-Way Decoder: 3 Ambiguity-Aware Output Masks</div>
                <div className="kv-list" style={{ marginBottom: '0.75rem' }}>
                  {samOutputs.candidates.map((cand, idx) => (
                    <div
                      key={cand.id}
                      className="panel-box"
                      style={{
                        padding: '0.55rem 0.75rem',
                        borderColor: idx === 0 ? cand.color : 'var(--border)',
                        background: idx === 0 ? 'var(--bg-subtle)' : 'var(--bg-elevated)',
                      }}
                    >
                      <div className="kv-row">
                        <strong style={{ color: cand.color, fontSize: '0.83rem' }}>
                          {idx === 0 ? '★ ' : ''}{cand.name}
                        </strong>
                        <span className="mono" style={{ fontWeight: 700 }}>
                          Pred IoU = {cand.iou.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className={`lab-banner ${samOutputs.ambiguous ? 'lab-banner--warn' : 'lab-banner--ok'}`}
                  style={{ fontSize: '0.81rem' }}
                >
                  <div>
                    <strong>
                      {samOutputs.ambiguous
                        ? 'High Point Ambiguity (3 masks tied near ~0.85)!'
                        : `Ambiguity Collapsed → ${samOutputs.winner.name}`}
                    </strong>
                    <div style={{ marginTop: 3, color: 'var(--text-secondary)' }}>
                      {samOutputs.ambiguous
                        ? 'A single positive click on the strap sits inside all three nested objects (Strap ⊂ Backpack ⊂ Person). Add a negative (−) click on the person or turn Box Prompt ON to resolve!'
                        : useBoxPrompt
                        ? 'A bounding box prompt bounds outer spatial extent, instantly suppressing both whole-person bleed and subpart fragmentation.'
                        : 'Negative clicks push down surrounding masks while keeping the shared encoder embedding cached (~5 ms decoder re-run!).'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="lab-grid-2">
              {/* Left: Video Timeline & Scene */}
              <div className="panel-box">
                <div className="panel-box-title">Video Stream Scrubbing Through Full Occlusion</div>
                <div className="step-pills" style={{ marginBottom: '0.6rem' }}>
                  <button
                    type="button"
                    className={`step-pill ${memoryBankOn ? 'active' : ''}`}
                    onClick={() => setMemoryBankOn(true)}
                  >
                    SAM 2 Memory Bank: ON
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${!memoryBankOn ? 'active' : ''}`}
                    onClick={() => setMemoryBankOn(false)}
                  >
                    Frame-by-Frame SAM 1 (No Memory)
                  </button>
                </div>

                <div className="lab-grid-2" style={{ gap: '0.5rem', marginBottom: '0.65rem' }}>
                  <label className="slider-control">
                    <span>Frame t: <strong>{videoState.cur.label}</strong></span>
                    <input
                      type="range"
                      min={0}
                      max={5}
                      step={1}
                      value={frameIdx}
                      onChange={(e) => setFrameIdx(parseInt(e.target.value, 10))}
                    />
                  </label>
                  <label className="slider-control">
                    <span>FIFO Bank Capacity K: <strong>{memCapacity}</strong></span>
                    <input
                      type="range"
                      min={2}
                      max={7}
                      step={1}
                      value={memCapacity}
                      onChange={(e) => setMemCapacity(parseInt(e.target.value, 10))}
                    />
                  </label>
                </div>

                <svg
                  viewBox="0 0 360 155"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="Skater moving across frames behind an opaque pillar with SAM 2 occlusion handling"
                >
                  {/* Ground */}
                  <line x1="12" y1="130" x2="348" y2="130" stroke="var(--border-strong)" strokeWidth="1.5" />

                  {/* True Skater */}
                  <circle cx={videoState.cur.skaterX} cy="72" r="11" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
                  <rect x={videoState.cur.skaterX - 10} y="84" width="20" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />

                  {/* Predicted Mask overlay */}
                  {videoState.predStatus === 'locked' && (
                    <rect
                      x={videoState.cur.skaterX - 14}
                      y="58"
                      width="28"
                      height="72"
                      rx="6"
                      fill="var(--ok)"
                      fillOpacity="0.25"
                      stroke="var(--ok)"
                      strokeWidth="2"
                    />
                  )}
                  {videoState.predStatus === 'lost-drift' && frameIdx >= 4 && (
                    <rect
                      x="150"
                      y="52"
                      width="56"
                      height="78"
                      rx="4"
                      fill="var(--danger)"
                      fillOpacity="0.22"
                      stroke="var(--danger)"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                  )}

                  {/* Opaque Pillar Occluder */}
                  <rect x="148" y="24" width="60" height="106" rx="4" fill="var(--bg-muted)" stroke="var(--border-strong)" strokeWidth="1.8" />
                  <text x="178" y="80" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text-muted)">
                    Pillar
                  </text>
                  <text x="178" y="94" textAnchor="middle" fontSize="7.4" fill="var(--text-faint)">
                    Occluder
                  </text>

                  <text x="16" y="20" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill={videoState.predStatus === 'lost-drift' ? 'var(--danger)' : 'var(--ok)'}>
                    {videoState.predStatus === 'locked'
                      ? `Track Locked · IoU=${videoState.iou.toFixed(2)} Dice=${videoState.dice.toFixed(2)}`
                      : videoState.predStatus === 'occluded-held'
                      ? 'Occlusion Head < 0 · Memory Held (Zero Drift!)'
                      : 'TRACK LOST · Drifted onto Pillar!'}
                  </text>
                </svg>
              </div>

              {/* Right: FIFO Memory Bank Slots & Metrics */}
              <div className="panel-box">
                <div className="panel-box-title">SAM 2 Streaming Memory Bank &amp; Occlusion Head</div>
                <div className="kv-list" style={{ marginBottom: '0.65rem' }}>
                  <div className="kv-row">
                    <span>Occlusion Logit (vis &gt; 0 means visible)</span>
                    <strong className="mono" style={{ color: videoState.occScore > 0 ? 'var(--ok)' : 'var(--warn)' }}>
                      {videoState.occScore.toFixed(2)} ({videoState.occScore > 0 ? 'VISIBLE' : 'OCCLUDED'})
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Active Bank Slots Used</span>
                    <strong className="mono">{videoState.bankSlots.length} / {memCapacity} (O(1) bounded)</strong>
                  </div>
                </div>

                <table className="state-trace-table" style={{ marginBottom: '0.65rem' }}>
                  <thead>
                    <tr>
                      <th>Frame</th>
                      <th>Memory Bank Entry</th>
                    </tr>
                  </thead>
                  <tbody>
                    {videoState.bankSlots.map((slot) => (
                      <tr key={slot.t}>
                        <td className="mono" style={{ fontWeight: 700 }}>t={slot.t}</td>
                        <td className="mono" style={{ color: slot.kind.includes('Skipped') ? 'var(--warn)' : 'var(--ok)' }}>
                          {slot.kind}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div
                  className={`lab-banner ${videoState.predStatus === 'lost-drift' ? 'lab-banner--danger' : 'lab-banner--ok'}`}
                  style={{ fontSize: '0.8rem' }}
                >
                  {memoryBankOn
                    ? 'When the skater hides behind the pillar (t=2..3), the Occlusion Head suppresses empty mask predictions so blank pillar pixels never overwrite the FIFO Memory Bank. At t=4, Frame 0 & Frame 1 object pointers re-acquire the skater immediately!'
                    : 'Without a streaming memory bank and occlusion gating, tracking collapses onto the pillar at t=2 and never recovers when the skater exits at t=4!'}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
