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

type LabMode = 'lp-primal-dual' | 'sdp-cloud';

type LpPresetId = 'vc-half-integral' | 'set-cover-chernoff' | 'primal-dual-moat';
type LpPrediction = 'vc-15-round-2' | 'sc-ln-n-rounds' | 'pd-tight-cover' | 'tum-exact-1';

type SdpCloudPresetId = 'gw-maxsat-34' | 'gw-maxcut-0878' | 'vm-config-lp';
type SdpCloudPrediction = 'hybrid-34-clause' | 'hyperplane-0878' | 'config-lp-rounding' | 'pure-lp-05';

interface LpPreset {
  id: LpPresetId;
  shortLabel: string;
  title: string;
  modelBadge: string;
  kind: 'vc' | 'setcover' | 'primaldual';
  topPill: string;
  bottomPill: string;
  questionStem: string;
  options: { id: LpPrediction; label: string }[];
  truth: LpPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

interface SdpCloudPreset {
  id: SdpCloudPresetId;
  shortLabel: string;
  title: string;
  modelBadge: string;
  kind: 'maxsat' | 'maxcut' | 'vmpack';
  topPill: string;
  bottomPill: string;
  questionStem: string;
  options: { id: SdpCloudPrediction; label: string }[];
  truth: SdpCloudPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

const LP_PRESETS: Record<LpPresetId, LpPreset> = {
  'vc-half-integral': {
    id: 'vc-half-integral',
    shortLabel: '1. VC Half-Integrality',
    title: 'Vertex Cover LP on Triangle K_3: Half-Integral Optimum (1.5) -> 2-Approx Rounding',
    modelBadge: 'x_v in [0, 1] · x_u + x_v >= 1 · Nemhauser–Trotter',
    kind: 'vc',
    topPill: 'ILP requires x_v in {0, 1} -> OPT(K_3) = 2 | LP relaxes to x_v in [0, 1] -> x* = (0.5, 0.5, 0.5), OPT_LP = 1.5',
    bottomPill: 'Deterministic rounding S = {v : x*_v >= 0.5} selects vertices <= 2 * OPT_LP (and TUM bipartite has gap 1!)',
    questionStem:
      'Predict: On unweighted triangle K_3 (3 vertices, 3 edges), what are the fractional LP optimum OPT_LP, the integrality gap OPT_ILP / OPT_LP, and the cost after deterministic threshold rounding x*_v >= 1/2?',
    options: [
      { id: 'vc-15-round-2', label: 'OPT_LP = 1.5, Gap = 4/3 (2 - 2/n -> 2 on K_n), Round <= 2*OPT_LP' },
      { id: 'tum-exact-1', label: 'OPT_LP = 2.0, Gap = 1.0 (Total Unimodularity holds on K_3)' },
      { id: 'sc-ln-n-rounds', label: 'OPT_LP = 1.0, Gap = ln(3), Round = 3' },
      { id: 'pd-tight-cover', label: 'OPT_LP = 0.5, Gap = 4.0, Round = 1' },
    ],
    truth: 'vc-15-round-2',
    stepSummaries: [
      'Inspect the 3-edge cycle K_3: bipartite graphs are Totally Unimodular (TUM, det in {-1,0,+1}), whereas odd cycles have det = +/-2.',
      'Observe: Setting x_A = x_B = x_C = 0.5 satisfies x_u + x_v >= 1 on all 3 edges with total cost 1.5, while any integer cover needs 2 nodes (gap 2/1.5 = 4/3; on K_n gap approaches 2). Rounding x*_v >= 0.5 at most doubles every fractional variable.',
      'Explain: By Nemhauser–Trotter, every extreme point of the Vertex Cover LP lies in {0, 0.5, 1}^n, making threshold rounding both exact on bipartite TUM graphs and strictly <= 2*OPT in general.',
    ],
    verdict: 'K_3 LP = 1.5 (Gap = 4/3; K_n -> 2); threshold x*_v >= 1/2 guarantees <= 2 * OPT_LP',
  },
  'set-cover-chernoff': {
    id: 'set-cover-chernoff',
    shortLabel: '2. Set Cover Chernoff',
    title: 'Set Cover Randomized Rounding: t = 2 ln(n) Independent Draws + Chernoff Tail',
    modelBadge: 'sum_{S ni e} x*_S >= 1 · Union Bound + Chernoff Concentration',
    kind: 'setcover',
    topPill: 'Pick each set S independently w.p. x*_S for t = 2 ln(n) rounds: misses e w.p. <= (1/e)^(2 ln n) = 1/n^2',
    bottomPill: 'Union bound over n elements leaves Pr[uncovered] <= 1/n, while Chernoff concentrates cost <= O(log n) OPT_LP',
    questionStem:
      'Predict: After solving the fractional Set Cover LP (cost OPT_LP), why do we repeat independent randomized rounding t = ceil(2 ln n) times instead of 1 round?',
    options: [
      { id: 'sc-ln-n-rounds', label: 'Shrinks per-element failure from 1/e to 1/n^2 so Union Bound covers all n items w.h.p.' },
      { id: 'tum-exact-1', label: 'Makes Set Cover matrix Totally Unimodular so cost = 1.0 * OPT_LP' },
      { id: 'vc-15-round-2', label: 'Improves ratio from O(log n) down to constant 2-approx' },
      { id: 'pd-tight-cover', label: 'Avoids LP solving completely via dual ascent' },
    ],
    truth: 'sc-ln-n-rounds',
    stepSummaries: [
      'Inspect a single randomized rounding pass where set S is sampled independently with probability x*_S: element e is uncovered with probability <= 1/e ~ 36.8%.',
      'Observe: Repeating t = 2 ln(n) independent rounds multiplies miss probability to <= (e^-1)^(2 ln n) = 1/n^2. Summing across all n elements via Union Bound caps total failure <= n * (1/n^2) = 1/n, while Chernoff bounds cost at O(log n) OPT_LP.',
      'Explain: Achieving O(log n) matches Dinur–Steurer (1 - o(1)) ln(n) hardness-of-approximation unless P = NP!',
    ],
    verdict: 't = 2 ln(n) rounds suppress failure to <= 1/n via Union Bound, matching ln(n) hardness',
  },
  'primal-dual-moat': {
    id: 'primal-dual-moat',
    shortLabel: '3. Primal-Dual Moat',
    title: 'Combinatorial Primal-Dual Schema: Dual Ascent Without Solving an LP',
    modelBadge: 'Dual Feasibility y >= 0 · Complementary Slackness -> f-Approx',
    kind: 'primaldual',
    topPill: 'Raise dual y_e uniformly for uncovered elements e until a set S goes tight (sum_{e in S} y_e = c_S)',
    bottomPill: 'Add tight set S, freeze its covered duals, repeat -> cost <= f * sum y_e <= f * OPT (f = max frequency)',
    questionStem:
      'Predict: In the Primal-Dual algorithm for Weighted Set Cover (where each element belongs to at most f sets), how do we bound primal cost without ever running Simplex or Interior-Point?',
    options: [
      { id: 'pd-tight-cover', label: 'Every chosen S is dual-tight (sum y_e = c_S), and each y_e appears in <= f sets -> <= f * OPT' },
      { id: 'sc-ln-n-rounds', label: 'Draw random Gaussian hyperplanes across dual variables' },
      { id: 'vc-15-round-2', label: 'Run t = 2 ln(n) Chernoff rounds on dual variables' },
      { id: 'tum-exact-1', label: 'Dual ascent always equals exact OPT_ILP on general hypergraphs' },
    ],
    truth: 'pd-tight-cover',
    stepSummaries: [
      'Initialize primal cover C = empty and dual vector y = 0 (always dual-feasible!). Pick any uncovered element e and raise y_e.',
      'Observe: Stop raising y_e the instant some set S becomes tight: sum_{e in S} y_e = c_S. Add S to C and freeze all elements in S. Total primal cost is sum_{S in C} sum_{e in S} y_e <= f * sum_e y_e <= f * OPT.',
      'Explain: By Weak LP Duality, ANY feasible dual vector y satisfies sum_e y_e <= OPT_LP <= OPT_ILP—giving an f-approximation in pure combinatorial O(f * |E|) time (and 2-approx for f=2 Vertex Cover)!',
    ],
    verdict: 'Dual tightness + Weak Duality gives pure combinatorial f-approximation (2-approx for f=2)',
  },
};

const SDP_CLOUD_PRESETS: Record<SdpCloudPresetId, SdpCloudPreset> = {
  'gw-maxsat-34': {
    id: 'gw-maxsat-34',
    shortLabel: '1. GW 3/4 MAX-SAT',
    title: 'Goemans–Williamson 3/4-Approx MAX-SAT: Hybrid Coin-Flip + LP Rounding',
    modelBadge: 'Uniform 1/2 (1 - 2^-k) vs. Pure LP (1 - (1 - 1/k)^k)',
    kind: 'maxsat',
    topPill: '1-clauses hurt Uniform (0.50); long k-clauses hurt Pure LP (1 - 1/e ~ 0.632). Flip a fair coin between them!',
    bottomPill: 'Hybrid average 0.5*(1 - 2^-k) + 0.5*(1 - (1 - 1/k)^k) >= 3/4 (0.75) for EVERY clause length k >= 1',
    questionStem:
      'Predict: Why does Goemans–Williamson MAX-SAT flip a 50/50 coin between pure uniform assignment (Pr[x_i=1]=1/2) and pure LP rounding (Pr[x_i=1]=y*_i)?',
    options: [
      { id: 'hybrid-34-clause', label: 'Their weaknesses cancel: average satisfaction prob >= 3/4 for every k >= 1' },
      { id: 'pure-lp-05', label: 'Pure LP rounding alone already achieves >= 3/4 for all k' },
      { id: 'hyperplane-0878', label: 'It lifts the ratio to 0.878 via random Gaussian hyperplanes' },
      { id: 'config-lp-rounding', label: 'Uniform coin-flipping eliminates the need to solve any LP' },
    ],
    truth: 'hybrid-34-clause',
    stepSummaries: [
      'Evaluate Pure Uniform on k=1 vs. k=10: k=1 gets only 0.50, k=10 gets 0.999. Evaluate Pure LP on k=1 vs. k=10: k=1 gets y*_i (1.0*z*_j), while large k drops to 1 - 1/e ~ 0.632.',
      'Observe: Averaging both distributions for k=1 gives 0.5*(0.5 + 1.0) = 0.75! For k=2: 0.5*(0.75 + 0.75) = 0.75! For k->inf: 0.5*(1.0 + 0.632) = 0.816 > 0.75!',
      'Explain: Because one method improves monotonically with k while the other dominates at small k, the 50/50 mixture locks >= 0.75 * z*_j on every clause simultaneously.',
    ],
    verdict: '50/50 Hybrid of Uniform + LP Rounding guarantees >= 3/4 (0.75) across all clause sizes k',
  },
  'gw-maxcut-0878': {
    id: 'gw-maxcut-0878',
    shortLabel: '2. GW 0.878 MAX-CUT',
    title: 'Goemans–Williamson MAX-CUT: Semidefinite Programming (SDP) + Random Hyperplane',
    modelBadge: 'Unit Vectors v_i on S^{n-1} · Hyperplane r ~ N(0, I_n)',
    kind: 'maxcut',
    topPill: 'Lift s_i in {-1, +1} to unit vectors v_i in R^n maximizing 0.5*(1 - v_i . v_j) = 0.5*(1 - cos theta_{ij})',
    bottomPill: 'Random hyperplane r cuts edge (i,j) w.p. theta_{ij} / pi -> worst-case ratio min_theta (theta/pi)/((1-cos theta)/2) = 0.87856',
    questionStem:
      'Predict: When rounding unit vectors v_i on the sphere via a random hyperplane r ~ N(0, I_n) (assigning sign(r . v_i)), what is the exact cut probability for edge (i, j) at angle theta_{ij}, and its worst-case ratio?',
    options: [
      { id: 'hyperplane-0878', label: 'Pr[cut] = theta_{ij} / pi; worst-case ratio >= 0.87856 (at theta ~ 133.6 deg)' },
      { id: 'hybrid-34-clause', label: 'Pr[cut] = 3/4 independent of angle; worst-case = 0.75' },
      { id: 'pure-lp-05', label: 'Pr[cut] = 1/2 uniform; worst-case = 0.50' },
      { id: 'config-lp-rounding', label: 'Pr[cut] = cos(theta_{ij}); worst-case = 1.00' },
    ],
    truth: 'hyperplane-0878',
    stepSummaries: [
      'Contrast weak MAX-CUT LP (gap 2.0 on complete graphs) with SDP Gram matrix X = V^T V (X_{ii} = 1, X >= 0 PSD), solvable to epsilon in poly time.',
      'Observe: By spherical symmetry of r ~ N(0, I_n), projecting onto the 2D plane spanned by v_i, v_j shows r separates them iff r falls in two opposite wedges of total angle 2*theta_{ij} out of 2*pi -> Pr[cut] = theta_{ij} / pi.',
      'Explain: Minimizing (theta/pi) / ((1 - cos theta)/2) over [0, pi] yields alpha_GW ~ 0.87856 at theta ~ 2.331 rad (133.6 deg)—proved UGC-optimal by Khot et al. (2007)!',
    ],
    verdict: 'Random hyperplane cuts edge (i,j) w.p. theta_{ij}/pi, yielding UGC-tight 0.87856 MAX-CUT',
  },
  'vm-config-lp': {
    id: 'vm-config-lp',
    shortLabel: '3. Cloud VM Config-LP',
    title: 'Cloud VM Bin-Packing: Gilmore–Gomory Configuration LP + Rounding',
    modelBadge: 'Multi-Resource Vectors (CPU, RAM, GPU) · Column Generation',
    kind: 'vmpack',
    topPill: 'Each valid server configuration c packs a feasible subset of VM sizes; Config LP finds fractional host counts x_c >= 0',
    bottomPill: 'Rounding fractional x_c + residual First-Fit cuts cluster fleet size to <= OPT + O(log^2 OPT), saving 10–25% hosts',
    questionStem:
      'Predict: Why does solving the Gilmore–Gomory Configuration LP (via column-generation pricing) + rounding beat naive First-Fit-Decreasing (FFD) on multi-dimensional Cloud VM packing?',
    options: [
      { id: 'config-lp-rounding', label: 'Captures complementary CPU/RAM/GPU pairings globally -> OPT + o(OPT) hosts vs FFD fragmentation' },
      { id: 'pure-lp-05', label: 'FFD already achieves 1.00 * OPT on multi-dimensional vectors' },
      { id: 'hyperplane-0878', label: 'Config LP uses MAX-CUT hyperplanes to split each VM across 2 hosts' },
      { id: 'hybrid-34-clause', label: 'Config LP requires zero pricing subproblems and runs in O(n) comparisons' },
    ],
    truth: 'config-lp-rounding',
    stepSummaries: [
      'Inspect a host (64 vCPU, 256 GiB RAM) with CPU-heavy VMs (32c, 16G) and RAM-heavy VMs (4c, 128G): naive scalar sorting strands half of CPU or RAM.',
      'Observe: The Configuration LP assigns fractional weights x_c to whole valid host patterns c, pairing CPU-bound and memory-bound VMs on the same host. Column generation solves knapsack pricing on dual shadow prices (pi_CPU, pi_RAM) to add only profitable patterns.',
      'Explain: Rounding floor(x_c) whole patterns and packing the small fractional remainder eliminates stranding fragmentation, slashing cloud hardware spend by 10–25% at hyperscale.',
    ],
    verdict: 'Configuration LP + rounding pairs complementary workloads globally, beating FFD stranding',
  },
};

const STEP_LABELS = ['0. Predict', '1. Observe Trace', '2. Explain'] as const;

export function LpRoundingApproxLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('lp-primal-dual');
  const [lpId, setLpId] = useState<LpPresetId>('vc-half-integral');
  const [sdpId, setSdpId] = useState<SdpCloudPresetId>('gw-maxsat-34');
  const [step, setStep] = useState<number>(0);
  const [lpPred, setLpPred] = useState<LpPrediction | null>(null);
  const [sdpPred, setSdpPred] = useState<SdpCloudPrediction | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const lpPreset = LP_PRESETS[lpId];
  const sdpPreset = SDP_CLOUD_PRESETS[sdpId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.algo14-lab-anim',
        { opacity: 0.52, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, step, lpId, sdpId, reducedMotion] }
  );

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStep(0);
    setLpPred(null);
    setSdpPred(null);
  };

  const selectLp = (id: LpPresetId) => {
    setLpId(id);
    setStep(0);
    setLpPred(null);
  };

  const selectSdp = (id: SdpCloudPresetId) => {
    setSdpId(id);
    setStep(0);
    setSdpPred(null);
  };

  const showObserve = step >= 1;
  const showExplain = step >= 2;
  const hasPred = mode === 'lp-primal-dual' ? lpPred !== null : sdpPred !== null;
  const matched = mode === 'lp-primal-dual' ? lpPred === lpPreset.truth : sdpPred === sdpPreset.truth;

  const bannerClass = !showExplain ? '' : !hasPred || matched ? 'lab-banner--ok' : 'lab-banner--warn';
  const currentTopPill = mode === 'lp-primal-dual' ? lpPreset.topPill : sdpPreset.topPill;
  const currentBottomPill = mode === 'lp-primal-dual' ? lpPreset.bottomPill : sdpPreset.bottomPill;

  return (
    <CustomLab
      title="Interactive Lab: LP Relaxations, Primal-Dual Ascent, GW SDP & Cloud Rounding"
      badge="Trace Lab · POE"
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
              setLpPred(null);
              setSdpPred(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div className="prim-controls">
            <button
              type="button"
              className={`step-btn ${mode === 'lp-primal-dual' ? 'active' : ''}`}
              onClick={() => switchMode('lp-primal-dual')}
            >
              Mode A: LP, Chernoff &amp; Primal-Dual
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'sdp-cloud' ? 'active' : ''}`}
              onClick={() => switchMode('sdp-cloud')}
            >
              Mode B: MAX-SAT, GW SDP &amp; Cloud Packing
            </button>
          </div>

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
        </div>

        <div className="step-pills">
          {mode === 'lp-primal-dual'
            ? (Object.keys(LP_PRESETS) as LpPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${lpId === id ? 'active' : ''}`}
                  onClick={() => selectLp(id)}
                >
                  {LP_PRESETS[id].shortLabel}
                </button>
              ))
            : (Object.keys(SDP_CLOUD_PRESETS) as SdpCloudPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${sdpId === id ? 'active' : ''}`}
                  onClick={() => selectSdp(id)}
                >
                  {SDP_CLOUD_PRESETS[id].shortLabel}
                </button>
              ))}
        </div>

        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            borderColor: 'var(--accent-border)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', lineHeight: 1.45 }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{mode === 'lp-primal-dual' ? lpPreset.questionStem : sdpPreset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {mode === 'lp-primal-dual'
              ? lpPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${lpPred === opt.id ? 'active' : ''}`}
                    onClick={() => setLpPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))
              : sdpPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${sdpPred === opt.id ? 'active' : ''}`}
                    onClick={() => setSdpPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.35rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {mode === 'lp-primal-dual' ? lpPreset.title : sdpPreset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>
              {mode === 'lp-primal-dual' ? lpPreset.modelBadge : sdpPreset.modelBadge}
            </span>
          </div>

          <svg
            viewBox="0 0 840 318"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive trace for ${mode === 'lp-primal-dual' ? lpPreset.title : sdpPreset.title}`}
          >
            <rect
              x="10"
              y="8"
              width="820"
              height="302"
              rx="10"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            <rect x="26" y="20" width="788" height="24" rx="12" fill="var(--accent-soft)" stroke="var(--accent-border)" />
            <text x="420" y="36" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {currentTopPill}
            </text>

            {/* MODE A.1: VC Half-Integrality */}
            {mode === 'lp-primal-dual' && lpPreset.kind === 'vc' && (
              <g className="algo14-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.5" fontWeight="700" fill="var(--accent)">
                  Triangle K_3: Fractional LP vs. Integer ILP
                </text>
                <line x1="217" y1="104" x2="132" y2="196" stroke="var(--border-strong)" strokeWidth="2.2" />
                <line x1="217" y1="104" x2="302" y2="196" stroke="var(--border-strong)" strokeWidth="2.2" />
                <line x1="132" y1="196" x2="302" y2="196" stroke="var(--border-strong)" strokeWidth="2.2" />

                <circle cx="217" cy="104" r="21" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                <text x="217" y="108" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {showObserve ? 'A: 0.5' : 'A'}
                </text>
                <circle cx="132" cy="196" r="21" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                <text x="132" y="200" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {showObserve ? 'B: 0.5' : 'B'}
                </text>
                <circle cx="302" cy="196" r="21" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                <text x="302" y="200" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {showObserve ? 'C: 0.5' : 'C'}
                </text>

                <text x="217" y="240" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'OPT_LP = 1.5 vs OPT_ILP = 2 -> Gap = 4/3' : 'Edge constraints: x_u + x_v >= 1'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.5" fontWeight="700" fill="var(--ok)">
                  Threshold Rounding &amp; TUM Exactness Boundary
                </text>
                <rect x="450" y="92" width="346" height="60" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="623" y="114" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Round S = {'{'}v : x*_v &gt;= 0.5{'}'} (Every edge has max &gt;= 0.5)
                </text>
                <text x="623" y="135" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'w(S) <= sum 2*w_v*x*_v = 2 * OPT_LP <= 2 * OPT_ILP' : 'Each selected vertex scales by <= 2x'}
                </text>

                <rect x="450" y="164" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="187" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Bipartite graph = TUM (det in {-1,0,+1}) -> Gap = 1' : 'Why K_3 breaks Total Unimodularity'}
                </text>
                <text x="623" y="210" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Odd cycle K_3 incidence submatrix has det = +/-2!' : 'Advance to Step 1 to see TUM determinant'}
                </text>
              </g>
            )}

            {/* MODE A.2: Set Cover Chernoff */}
            {mode === 'lp-primal-dual' && lpPreset.kind === 'setcover' && (
              <g className="algo14-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.5" fontWeight="700" fill="var(--warn)">
                  Round 1 Failure Risk -&gt; t = 2 ln(n) Amplification
                </text>
                <rect x="44" y="92" width="346" height="60" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                <text x="217" y="114" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  Single pass: Pr[e missed] = prod (1 - x*_S) &lt;= 1/e
                </text>
                <text x="217" y="135" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? '36.8% elements uncovered in 1 pass -> invalid cover!' : 'Single independent draw leaves holes'}
                </text>

                <rect x="44" y="164" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="187" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 't = 2 ln(n) passes -> Pr[e missed] <= (1/e)^(2 ln n) = 1/n^2' : 'Amplify coverage probability'}
                </text>
                <text x="217" y="210" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Union Bound over n items: Pr[any missed] <= n*(1/n^2) = 1/n' : 'Union bound guarantees full cover'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.5" fontWeight="700" fill="var(--ok)">
                  Chernoff Cost Concentration &amp; Hardness Match
                </text>
                <rect x="450" y="92" width="346" height="60" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="623" y="114" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  E[Cost] &lt;= t * sum c_S x*_S = 2 ln(n) * OPT_LP
                </text>
                <text x="623" y="135" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Chernoff bounds total cost <= O(log n)*OPT_LP w.h.p.' : 'Cost scales linearly with round count t'}
                </text>

                <rect x="450" y="164" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="187" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Matches Dinur–Steurer (1 - o(1)) ln(n) NP-hardness!' : 'Tightness vs. PCP hardness'}
                </text>
                <text x="623" y="210" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'No poly-time alg beats ln(n) unless P = NP' : 'Advance to Step 1 to see full bound'}
                </text>
              </g>
            )}

            {/* MODE A.3: Primal-Dual Moat */}
            {mode === 'lp-primal-dual' && lpPreset.kind === 'primaldual' && (
              <g className="algo14-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.5" fontWeight="700" fill="var(--purple)">
                  Dual Ascent: Growing Duals y_e Without LP Solver
                </text>
                <rect x="44" y="92" width="346" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
                <text x="217" y="113" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                  S1={"{e1,e2}"} (c=4) | S2={"{e2,e3}"} (c=3) | y=[0,0,0]
                </text>
                <text x="217" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Raise y_e2 -> at y_e2 = 3, S2 goes tight (3 = c_S2)!' : 'Duals grow while maintaining sum y_e <= c_S'}
                </text>

                <rect x="44" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="185" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Pick S2 -> freeze e2,e3; raise y_e1 -> 1 -> S1 tight (1+3=4)' : 'Freeze covered duals on tight event'}
                </text>
                <text x="217" y="208" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">
                  {showObserve ? 'Final y = [1, 3, 0], sum y = 4 <= OPT; Primal = {S1, S2} = 7' : 'Weak duality holds at every step'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.5" fontWeight="700" fill="var(--ok)">
                  Charge-Back Proof: Cost &lt;= f * sum y_e &lt;= f * OPT
                </text>
                <rect x="450" y="92" width="346" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="623" y="113" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  sum_{'{S in C}'} c_S = sum_{'{S in C}'} sum_{'{e in S}'} y_e &lt;= f * sum y_e
                </text>
                <text x="623" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Each y_e is charged at most f=2 times (7 <= 2 * 4 = 8)!' : 'f = max number of sets containing any e'}
                </text>

                <rect x="450" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="185" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Extends to Steiner Forest via moat growth + reverse delete' : 'Combinatorial speed without IPM'}
                </text>
                <text x="623" y="208" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Guarantees <= 2 * OPT in pure combinatorial runtime!' : 'Advance to Step 1 to see dual charge-back'}
                </text>
              </g>
            )}

            {/* MODE B.1: GW 3/4 MAX-SAT */}
            {mode === 'sdp-cloud' && sdpPreset.kind === 'maxsat' && (
              <g className="algo14-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.5" fontWeight="700" fill="var(--warn)">
                  Two Complementary Weaknesses Across Clause Size k
                </text>
                <rect x="44" y="92" width="346" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                <text x="217" y="113" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  Uniform Coin (1/2): k=1 -&gt; 0.50 | k=2 -&gt; 0.75 | k=3 -&gt; 0.875
                </text>
                <text x="217" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Weak on short 1-literal clauses (only 50%)' : 'Gets stronger as k increases'}
                </text>

                <rect x="44" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="185" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Pure LP (y*_i): k=1 -&gt; 1.00 | k=2 -&gt; 0.75 | k-&gt;inf -&gt; 0.632
                </text>
                <text x="217" y="208" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Degrades toward 1 - 1/e ~ 0.632 on long clauses!' : 'Gets weaker as k increases'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.5" fontWeight="700" fill="var(--ok)">
                  Goemans–Williamson 50/50 Hybrid (&gt;= 3/4 = 0.75)
                </text>
                <rect x="450" y="92" width="346" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="623" y="113" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  k=1: 0.5*(0.5 + 1.0) = 0.75 | k=2: 0.5*(0.75 + 0.75) = 0.75
                </text>
                <text x="623" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'k=3: 0.5*(0.875 + 0.704) = 0.789 >= 0.75!' : 'Flip fair coin between Uniform & LP rounding'}
                </text>

                <rect x="450" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="185" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'E[SAT] >= 0.75 * sum z*_j >= 0.75 * OPT_MAXSAT' : 'Guaranteed floor across all k >= 1'}
                </text>
                <text x="623" y="208" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Can be derandomized via conditional expectations!' : 'Advance to Step 1 to verify hybrid floor'}
                </text>
              </g>
            )}

            {/* MODE B.2: GW 0.878 MAX-CUT */}
            {mode === 'sdp-cloud' && sdpPreset.kind === 'maxcut' && (
              <g className="algo14-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.5" fontWeight="700" fill="var(--accent)">
                  Random Hyperplane r ~ N(0, I_n) on Unit Sphere
                </text>
                <circle cx="217" cy="156" r="56" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1="217" y1="156" x2="262" y2="122" stroke="var(--accent)" strokeWidth="2.4" />
                <line x1="217" y1="156" x2="170" y2="188" stroke="var(--ok)" strokeWidth="2.4" />
                {showObserve && (
                  <line x1="156" y1="116" x2="278" y2="196" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
                )}
                <text x="268" y="120" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  v_i
                </text>
                <text x="152" y="196" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  v_j
                </text>
                <text x="217" y="238" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Angle theta_{ij} = 133.6 deg -> hyperplane cuts w.p. theta/pi' : 'Unit vectors v_i, v_j separated by angle theta'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.5" fontWeight="700" fill="var(--ok)">
                  SDP Objective vs. Cut Probability (alpha_GW = 0.87856)
                </text>
                <rect x="450" y="92" width="346" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="623" y="113" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  SDP Contrib = 0.5*(1 - cos theta) | Cut Prob = theta / pi
                </text>
                <text x="623" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'At theta = 133.6 deg: (0.742) / (0.845) = 0.87856!' : 'Minimize ratio over theta in [0, pi]'}
                </text>

                <rect x="450" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="185" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'E[CUT] >= 0.87856 * OPT_SDP >= 0.87856 * MAX-CUT' : 'Beats naive 0.50 & LP 0.50 dramatically'}
                </text>
                <text x="623" y="208" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Khot et al. (2007): 0.87856 + eps is UGC-hard!' : 'Advance to Step 1 to see worst-case angle'}
                </text>
              </g>
            )}

            {/* MODE B.3: Cloud VM Config-LP */}
            {mode === 'sdp-cloud' && sdpPreset.kind === 'vmpack' && (
              <g className="algo14-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.5" fontWeight="700" fill="var(--danger)">
                  Naive First-Fit Decreasing (Vector Stranding)
                </text>
                <rect x="44" y="92" width="346" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                <text x="217" y="113" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  Host: (64c, 256G) | VMs: 100x(32c,16G) + 100x(4c,128G)
                </text>
                <text x="217" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Greedy packs CPU-only & RAM-only -> 50 + 50 = 100 hosts!' : 'Scalar sorting separates complementary types'}
                </text>

                <rect x="44" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="185" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Stranded: 224G free on CPU hosts, 56c free on RAM hosts' : 'Multi-resource fragmentation loss'}
                </text>
                <text x="217" y="208" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showObserve ? 'Uses 100 hosts instead of ~56 hosts (78% waste!)' : 'High fleet hardware over-provisioning'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.5" fontWeight="700" fill="var(--ok)">
                  Gilmore–Gomory Config LP + Rounding (~56 Hosts)
                </text>
                <rect x="450" y="92" width="346" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="623" y="113" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Pattern c*: 1x(32c,16G) + 1x(4c,128G) + ... -&gt; 94% util
                </text>
                <text x="623" y="133" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Dual pricing discovers mixed pattern -> x_c* = 56!' : 'Column generation prices multi-resource fit'}
                </text>

                <rect x="450" y="162" width="346" height="78" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="185" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Round floor(x_c) + pack remainder <= OPT + O(log^2 OPT)' : 'Global pattern pairing'}
                </text>
                <text x="623" y="208" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Cuts 100 hosts down to 57 hosts (~43% server savings!)' : 'Advance to Step 1 to see Config LP gain'}
                </text>
              </g>
            )}

            <rect x="26" y="272" width="788" height="24" rx="12" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x="420" y="288" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              {showObserve ? currentBottomPill : 'Step 0 (Predict): Commit to an answer above before advancing to Step 1'}
            </text>
          </svg>
        </div>

        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
            {showExplain ? (
              !hasPred || matched ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : null}
            <div>
              <strong>{STEP_LABELS[step]}:</strong>{' '}
              {mode === 'lp-primal-dual' ? lpPreset.stepSummaries[step] : sdpPreset.stepSummaries[step]}
              {showExplain && (
                <div style={{ marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                  Verdict: {mode === 'lp-primal-dual' ? lpPreset.verdict : sdpPreset.verdict}
                  {hasPred && !matched && (
                    <span style={{ color: 'var(--warn)', marginLeft: '0.5rem' }}>
                      (Your Step-0 prediction differed — compare the trace above!)
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
