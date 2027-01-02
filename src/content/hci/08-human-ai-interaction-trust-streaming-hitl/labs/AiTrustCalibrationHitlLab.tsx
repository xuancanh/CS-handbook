import { useMemo, useState } from 'react';
import { ShieldCheck, Bot, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface AgentAction {
  id: string;
  label: string;
  blastRadius: string;
  reversible: boolean;
  risk: 'low' | 'medium' | 'high' | 'critical';
  gate: string;
  uiPattern: string;
}

const AGENT_ACTIONS: AgentAction[] = [
  {
    id: 'read',
    label: 'Summarize PR #842 diff',
    blastRadius: 'Read-only context window',
    reversible: true,
    risk: 'low',
    gate: 'Auto-Execute',
    uiPattern: 'Silent inline result + source citations',
  },
  {
    id: 'draft',
    label: 'Draft customer reply email',
    blastRadius: 'Local unsent draft buffer',
    reversible: true,
    risk: 'medium',
    gate: 'Notify + One-Click Undo',
    uiPattern: 'Editable draft card with provenance highlight',
  },
  {
    id: 'send',
    label: 'Send refund email ($450)',
    blastRadius: 'External customer + ledger entry',
    reversible: false,
    risk: 'high',
    gate: 'Explicit HITL Approval',
    uiPattern: 'Diff preview + recipient check + scoped "Approve once"',
  },
  {
    id: 'drop',
    label: 'Run migration DROP COLUMN legacy_id',
    blastRadius: 'Production DB (2.4M rows)',
    reversible: false,
    risk: 'critical',
    gate: 'Block / Dual-Approval + Dry-Run',
    uiPattern: 'Typed confirmation + backup snapshot hash + 2-person sign-off',
  },
];

export function AiTrustCalibrationHitlLab() {
  useSlidePlayback();

  // Horvitz Mixed-Initiative utilities
  const [pGoal, setPGoal] = useState(0.68);
  const [uRightAct, setURightAct] = useState(60); // U(G, A)
  const [uWrongAct, setUWrongAct] = useState(-85); // U(~G, A)
  const [uMissAct, setUMissAct] = useState(-25); // U(G, ~A)
  const [cDialog, setCDialog] = useState(14); // interruption/cognitive cost of asking

  // Calibration simulator
  const [modelAcc, setModelAcc] = useState(0.8);
  const [biasShift, setBiasShift] = useState(0.15); // + = overconfident, - = underconfident
  const [selectedAction, setSelectedAction] = useState<string>('send');

  const horvitz = useMemo(() => {
    const eu = (p: number) => {
      const act = p * uRightAct + (1 - p) * uWrongAct;
      const noop = p * uMissAct;
      // Simplified dialog utility: asks user, incurs cost cDialog, gets right outcome if user agrees
      const ask = p * uRightAct - cDialog;
      return { act, noop, ask };
    };
    const curr = eu(pGoal);
    // Find approximate thresholds p1 (ask > noop) and p2 (act > ask)
    let p1 = 1;
    let p2 = 1;
    for (let i = 0; i <= 100; i++) {
      const p = i / 100;
      const v = eu(p);
      if (p1 === 1 && v.ask > v.noop) p1 = p;
      if (p2 === 1 && v.act > v.ask) p2 = p;
    }
    const decision =
      curr.act >= curr.ask && curr.act >= curr.noop
        ? 'Act Autonomously'
        : curr.ask >= curr.noop
          ? 'Ask / Dialog First'
          : 'Do Nothing';

    // Build SVG polyline points
    const w = 440;
    const h = 150;
    const padL = 36;
    const padR = 14;
    const padT = 14;
    const padB = 24;
    const yMin = Math.min(uWrongAct, uMissAct, -100);
    const yMax = Math.max(uRightAct, 80);
    const toX = (p: number) => padL + p * (w - padL - padR);
    const toY = (u: number) => padT + ((yMax - u) / (yMax - yMin)) * (h - padT - padB);

    const pts = (fn: (p: number) => number) =>
      Array.from({ length: 41 }, (_, i) => {
        const p = i / 40;
        return `${i === 0 ? 'M' : 'L'} ${toX(p).toFixed(1)} ${toY(fn(p)).toFixed(1)}`;
      }).join(' ');

    return {
      curr,
      p1,
      p2,
      decision,
      toX,
      toY,
      pathAct: pts((p) => eu(p).act),
      pathNoop: pts((p) => eu(p).noop),
      pathAsk: pts((p) => eu(p).ask),
      zeroY: toY(0),
    };
  }, [pGoal, uRightAct, uWrongAct, uMissAct, cDialog]);

  const calibration = useMemo(() => {
    const displayedConf = Math.max(0.05, Math.min(0.99, modelAcc + biasShift));
    const eceApprox = Math.abs(displayedConf - modelAcc);
    // Trust model: user relies when displayedConf >= 0.65 (scaled smoothly)
    const userTrustProb = Math.max(0.05, Math.min(0.98, 0.5 + (displayedConf - 0.55) * 1.35));
    const appropriateReliance = modelAcc * userTrustProb * 100;
    const automationBias = (1 - modelAcc) * userTrustProb * 100; // follows wrong AI
    const algorithmAversion = modelAcc * (1 - userTrustProb) * 100; // rejects right AI
    const correctRejection = (1 - modelAcc) * (1 - userTrustProb) * 100;
    return {
      displayedConf,
      eceApprox,
      appropriateReliance,
      automationBias,
      algorithmAversion,
      correctRejection,
    };
  }, [modelAcc, biasShift]);

  const activeAction = AGENT_ACTIONS.find((a) => a.id === selectedAction) ?? AGENT_ACTIONS[0];

  const reset = () => {
    setPGoal(0.68);
    setURightAct(60);
    setUWrongAct(-85);
    setUMissAct(-25);
    setCDialog(14);
    setModelAcc(0.8);
    setBiasShift(0.15);
    setSelectedAction('send');
  };

  return (
    <CustomLab
      title="AI Trust Calibration, Horvitz Utility & HITL Gate Lab"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={reset}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="lab-grid-2" style={{ gap: '1rem', alignItems: 'start' }}>
        {/* Left: Horvitz Expected Utility */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Bot size={13} /> Horvitz Mixed-Initiative Decision Curves
          </div>

          <svg
            viewBox="0 0 440 150"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-code)', borderRadius: 8, border: '1px solid var(--border)' }}
            role="img"
            aria-label="Expected utility of Act Autonomously, Ask Dialog, and Do Nothing as a function of P(G)"
          >
            <line x1="36" y1={horvitz.zeroY} x2="426" y2={horvitz.zeroY} stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1={horvitz.toX(pGoal)} y1="14" x2={horvitz.toX(pGoal)} y2="126" stroke="var(--text)" strokeWidth="1.2" strokeDasharray="4 2" />
            <path d={horvitz.pathNoop} fill="none" stroke="var(--text-faint)" strokeWidth="2" />
            <path d={horvitz.pathAsk} fill="none" stroke="var(--warn)" strokeWidth="2.2" />
            <path d={horvitz.pathAct} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
            <text x="36" y="142" fontSize="9.5" fill="var(--text-faint)">P(G)=0</text>
            <text x="230" y="142" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">0.5</text>
            <text x="424" y="142" textAnchor="end" fontSize="9.5" fill="var(--text-faint)">1.0</text>
            <text x={horvitz.toX(pGoal)} y="11" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
              P={pGoal.toFixed(2)}
            </text>
          </svg>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', fontSize: '0.71rem', marginTop: 6, color: 'var(--text-muted)' }}>
            <span><strong style={{ color: 'var(--accent)' }}>━━</strong> Act Auto ({horvitz.curr.act.toFixed(0)})</span>
            <span><strong style={{ color: 'var(--warn)' }}>━━</strong> Ask/Dialog ({horvitz.curr.ask.toFixed(0)})</span>
            <span><strong style={{ color: 'var(--text-faint)' }}>━━</strong> Do Nothing ({horvitz.curr.noop.toFixed(0)})</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem 0.8rem', marginTop: 10 }}>
            <label className="slider-control">
              <span>Belief P(G): <strong>{pGoal.toFixed(2)}</strong></span>
              <input type="range" min={0} max={1} step={0.02} value={pGoal} onChange={(e) => setPGoal(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>Dialog Cost: <strong>{cDialog}</strong></span>
              <input type="range" min={0} max={45} step={1} value={cDialog} onChange={(e) => setCDialog(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>U(Right Act): <strong>+{uRightAct}</strong></span>
              <input type="range" min={10} max={100} step={5} value={uRightAct} onChange={(e) => setURightAct(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>U(Wrong Act): <strong>{uWrongAct}</strong></span>
              <input type="range" min={-150} max={-10} step={5} value={uWrongAct} onChange={(e) => setUWrongAct(Number(e.target.value))} />
            </label>
          </div>

          <div
            style={{
              marginTop: 10,
              padding: '8px 10px',
              borderRadius: 6,
              background:
                horvitz.decision === 'Act Autonomously'
                  ? 'var(--accent-soft)'
                  : horvitz.decision === 'Ask / Dialog First'
                    ? 'var(--warn-soft)'
                    : 'var(--bg-subtle)',
              border: '1px solid var(--border-strong)',
              fontSize: '0.79rem',
            }}
          >
            Optimal Policy: <strong>{horvitz.decision}</strong> · Ask ≥ <strong>{horvitz.p1.toFixed(2)}</strong> · Auto ≥ <strong>{horvitz.p2.toFixed(2)}</strong>
          </div>
        </div>

        {/* Right: Trust Calibration + Risk-Tiered HITL */}
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <ShieldCheck size={13} /> Reliance Matrix &amp; Agent Risk Tiers
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem 0.8rem', marginBottom: 8 }}>
            <label className="slider-control">
              <span>True Accuracy: <strong>{Math.round(modelAcc * 100)}%</strong></span>
              <input type="range" min={0.4} max={0.98} step={0.02} value={modelAcc} onChange={(e) => setModelAcc(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>UI Confidence Shift: <strong>{biasShift >= 0 ? `+${Math.round(biasShift * 100)}%` : `${Math.round(biasShift * 100)}%`}</strong></span>
              <input type="range" min={-0.35} max={0.35} step={0.05} value={biasShift} onChange={(e) => setBiasShift(Number(e.target.value))} />
            </label>
          </div>

          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 8 }}>
            Displayed Confidence: <strong>{Math.round(calibration.displayedConf * 100)}%</strong> · Calibration Gap |ECE|: <strong>{Math.round(calibration.eceApprox * 100)}%</strong>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 6, marginBottom: 12, fontSize: '0.75rem' }}>
            <div style={{ padding: 8, borderRadius: 6, background: 'var(--ok-soft)', border: '1px solid var(--ok-border)' }}>
              <div style={{ color: 'var(--ok)', fontWeight: 700 }}>Appropriate Reliance</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 800 }}>{calibration.appropriateReliance.toFixed(1)}%</div>
            </div>
            <div style={{ padding: 8, borderRadius: 6, background: 'var(--danger-soft)', border: '1px solid var(--danger-border)' }}>
              <div style={{ color: 'var(--danger)', fontWeight: 700 }}>Automation Bias (Over-trust)</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 800 }}>{calibration.automationBias.toFixed(1)}%</div>
            </div>
            <div style={{ padding: 8, borderRadius: 6, background: 'var(--warn-soft)', border: '1px solid var(--warn-border)' }}>
              <div style={{ color: 'var(--warn)', fontWeight: 700 }}>Algorithm Aversion (Under-trust)</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 800 }}>{calibration.algorithmAversion.toFixed(1)}%</div>
            </div>
            <div style={{ padding: 8, borderRadius: 6, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
              <div style={{ color: 'var(--text-secondary)', fontWeight: 700 }}>Correct Rejection</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 800 }}>{calibration.correctRejection.toFixed(1)}%</div>
            </div>
          </div>

          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>
            Select Autonomous Agent Action:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
            {AGENT_ACTIONS.map((a) => (
              <button
                key={a.id}
                type="button"
                className={`step-pill ${selectedAction === a.id ? 'active' : ''}`}
                onClick={() => setSelectedAction(a.id)}
              >
                {a.risk.toUpperCase()}: {a.id}
              </button>
            ))}
          </div>
          <div
            style={{
              padding: 9,
              borderRadius: 6,
              background: 'var(--bg-code)',
              border: '1px solid var(--border)',
              fontSize: '0.76rem',
              lineHeight: 1.5,
            }}
          >
            <div><strong>Action:</strong> {activeAction.label}</div>
            <div><strong>Blast Radius:</strong> {activeAction.blastRadius} ({activeAction.reversible ? 'Reversible' : 'Irreversible'})</div>
            <div><strong>Required Gate:</strong> <span style={{ fontWeight: 700, color: activeAction.risk === 'critical' ? 'var(--danger)' : activeAction.risk === 'high' ? 'var(--warn)' : activeAction.risk === 'medium' ? 'var(--accent)' : 'var(--ok)' }}>{activeAction.gate}</span></div>
            <div><strong>UI Pattern:</strong> {activeAction.uiPattern}</div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
