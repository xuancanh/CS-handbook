import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lock,
  Network,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'rewrite-union'
  | 'rewrite-exclusion'
  | 'leopard-index'
  | 'new-enemy-race'
  | 'zookie-fence';

type PredictionChoice = 'allow' | 'deny';

interface GraphNode {
  id: string;
  x: number;
  y: number;
  w: number;
  label: string;
  sub: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'muted';
  stepMin: number;
}

interface GraphEdge {
  from: string;
  to: string;
  label: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple';
  dashed?: boolean;
  stepMin: number;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  category: 'Userset Rewrite' | 'Leopard Index' | 'Consistency & Zookie';
  truth: PredictionChoice;
  verdictTone: 'ok' | 'danger';
  query: string;
  zookieToken: string;
  replicaState: string;
  latencyLabel: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
  tuples: Array<{ tuple: string; role: string; tone?: 'ok' | 'danger' | 'warn' }>;
  traceChecks: Array<{ stepMin: number; check: string; result: 'pass' | 'fail' | 'warn' }>;
  stepSummaries: [string, string, string, string];
  invariant: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'rewrite-union': {
    id: 'rewrite-union',
    shortLabel: '1. Rewrite Union',
    title: 'Userset Rewrite Tree: Computed Union + Group Membership',
    category: 'Userset Rewrite',
    truth: 'allow',
    verdictTone: 'ok',
    query: 'Check(doc:readme#viewer, alice)',
    zookieToken: 'none (read-only metadata)',
    replicaState: 'Snapshot t=104 (fresh)',
    latencyLabel: '3.1 ms (2 tuple lookups)',
    nodes: [
      { id: 'doc', x: 12, y: 82, w: 150, label: 'doc:readme#viewer', sub: 'union(_this, editor)', tone: 'accent', stepMin: 0 },
      { id: 'editor', x: 256, y: 30, w: 178, label: 'doc:readme#editor', sub: 'computed_userset', tone: 'purple', stepMin: 1 },
      { id: 'direct', x: 256, y: 134, w: 178, label: 'doc:readme#viewer (_this)', sub: 'no direct alice tuple', tone: 'muted', stepMin: 1 },
      { id: 'grp', x: 526, y: 30, w: 148, label: 'group:eng#member', sub: 'userset pointer', tone: 'ok', stepMin: 2 },
      { id: 'user', x: 766, y: 82, w: 102, label: 'user:alice', sub: 'Subject', tone: 'ok', stepMin: 0 },
    ],
    edges: [
      { from: 'doc', to: 'editor', label: 'rewrite', tone: 'purple', stepMin: 1 },
      { from: 'doc', to: 'direct', label: 'union', tone: 'accent', dashed: true, stepMin: 1 },
      { from: 'editor', to: 'grp', label: 'member', tone: 'ok', stepMin: 2 },
      { from: 'grp', to: 'user', label: 'MATCH', tone: 'ok', stepMin: 3 },
    ],
    tuples: [
      { tuple: 'doc:readme#editor@group:eng#member', role: 'Userset grant', tone: 'ok' },
      { tuple: 'group:eng#member@alice', role: 'Group membership', tone: 'ok' },
      { tuple: 'viewer rewrite rule', role: 'union(_this, editor)' },
    ],
    traceChecks: [
      { stepMin: 1, check: 'Expand doc:readme#viewer -> _this ∪ editor', result: 'pass' },
      { stepMin: 2, check: 'Dereference group:eng#member tuple', result: 'pass' },
      { stepMin: 3, check: 'alice ∈ group:eng#member -> ALLOW', result: 'pass' },
    ],
    stepSummaries: [
      'Alice requests read access to doc:readme. Zanzibar checks the viewer relation rewrite rule: union(_this, computed_userset(editor)). Predict the outcome.',
      'Zanzibar expands the Userset Rewrite Tree into two parallel union branches: direct viewer tuples (_this) and computed editors (doc:readme#editor).',
      'On the editor branch, Zanzibar finds the userset tuple group:eng#member and follows the pointer to check whether alice belongs to group:eng.',
      'ACCESS GRANTED (ALLOW): union succeeds as soon as any branch proves membership. Alice inherits viewer rights from her editor group membership.',
    ],
    invariant: 'Zanzibar Userset Rewrites separate schema rules (union/computed_userset) from per-object relationship tuples.',
  },
  'rewrite-exclusion': {
    id: 'rewrite-exclusion',
    shortLabel: '2. Exclusion (- banned)',
    title: 'Userset Exclusion: Blocking Compromised User Despite Group Grant',
    category: 'Userset Rewrite',
    truth: 'deny',
    verdictTone: 'ok',
    query: 'Check(doc:roadmap#viewer, bob)',
    zookieToken: 'z_t110 (fresh)',
    replicaState: 'Snapshot t=110 (consistent)',
    latencyLabel: '4.2 ms (both exclusion branches evaluated)',
    nodes: [
      { id: 'doc', x: 12, y: 82, w: 156, label: 'doc:roadmap#viewer', sub: 'exclusion(editor, banned)', tone: 'accent', stepMin: 0 },
      { id: 'base', x: 264, y: 30, w: 172, label: 'doc:roadmap#editor', sub: 'base: group:eng#member', tone: 'ok', stepMin: 1 },
      { id: 'excl', x: 264, y: 134, w: 172, label: 'doc:roadmap#banned', sub: 'subtract: user:bob', tone: 'danger', stepMin: 2 },
      { id: 'grp', x: 528, y: 30, w: 148, label: 'group:eng#member', sub: 'contains user:bob', tone: 'warn', stepMin: 1 },
      { id: 'user', x: 766, y: 82, w: 102, label: 'user:bob', sub: 'Subject', tone: 'danger', stepMin: 0 },
    ],
    edges: [
      { from: 'doc', to: 'base', label: 'include (+)', tone: 'ok', stepMin: 1 },
      { from: 'doc', to: 'excl', label: 'exclude (-)', tone: 'danger', stepMin: 2 },
      { from: 'base', to: 'grp', label: 'member', tone: 'warn', stepMin: 1 },
      { from: 'excl', to: 'user', label: 'VETO', tone: 'danger', stepMin: 3 },
    ],
    tuples: [
      { tuple: 'doc:roadmap#editor@group:eng#member', role: 'Base inclusion', tone: 'warn' },
      { tuple: 'group:eng#member@bob', role: 'Bob is in eng', tone: 'warn' },
      { tuple: 'doc:roadmap#banned@bob', role: 'Explicit exclusion', tone: 'danger' },
    ],
    traceChecks: [
      { stepMin: 1, check: 'Base branch: bob ∈ group:eng#member -> true', result: 'warn' },
      { stepMin: 2, check: 'Exclusion branch: bob ∈ doc:roadmap#banned -> true', result: 'fail' },
      { stepMin: 3, check: 'Set difference (base - banned) -> DENY', result: 'pass' },
    ],
    stepSummaries: [
      'Bob belongs to group:eng (which has editor access on doc:roadmap), but an admin also wrote doc:roadmap#banned@bob. Predict Zanzibar’s Check verdict.',
      'Unlike union, an exclusion node cannot short-circuit on the first positive match: Zanzibar verifies Bob IS in the base group:eng#member set.',
      'Zanzibar concurrently evaluates the subtracted exclusion branch (doc:roadmap#banned) and discovers an explicit ban tuple for user:bob.',
      'ACCESS DENIED (DENY): Set difference removes Bob from the allowed userset. Exclusions let apps model deny/block lists cleanly inside ReBAC.',
    ],
    invariant: 'Exclusion (A - B) requires checking the subtracted set even when A matches, making negative overrides explicit in the graph.',
  },
  'leopard-index': {
    id: 'leopard-index',
    shortLabel: '3. Leopard M2G∩G2G',
    title: 'Leopard Reachability Index vs. 6-Hop Nested Group Walk',
    category: 'Leopard Index',
    truth: 'allow',
    verdictTone: 'ok',
    query: 'Check(doc:specs#viewer, charlie)',
    zookieToken: 'z_t205 (Leopard seq=205)',
    replicaState: 'Leopard M2G + G2G sorted int sets',
    latencyLabel: '2.4 ms via Leopard (vs 38 ms naive walk)',
    nodes: [
      { id: 'doc', x: 12, y: 82, w: 142, label: 'doc:specs#viewer', sub: 'org:acme#member', tone: 'accent', stepMin: 0 },
      { id: 'g2g', x: 242, y: 30, w: 208, label: 'G2G_desc(org:acme)', sub: '{101, 204, 309, 412, 518}', tone: 'purple', stepMin: 1 },
      { id: 'walk', x: 242, y: 134, w: 208, label: 'Naive 6-Hop BFS Walk', sub: 'org->div->dept->team (38 ms)', tone: 'warn', stepMin: 1 },
      { id: 'm2g', x: 540, y: 30, w: 132, label: 'M2G(charlie)', sub: '{518, 902}', tone: 'ok', stepMin: 2 },
      { id: 'user', x: 766, y: 82, w: 102, label: 'charlie', sub: '518 ∈ both!', tone: 'ok', stepMin: 0 },
    ],
    edges: [
      { from: 'doc', to: 'g2g', label: 'target ID', tone: 'purple', stepMin: 1 },
      { from: 'doc', to: 'walk', label: 'avoided', tone: 'warn', dashed: true, stepMin: 1 },
      { from: 'g2g', to: 'm2g', label: 'intersect', tone: 'ok', stepMin: 2 },
      { from: 'm2g', to: 'user', label: '518 HIT', tone: 'ok', stepMin: 3 },
    ],
    tuples: [
      { tuple: 'doc:specs#viewer@org:acme#member', role: '6-hop root group', tone: 'ok' },
      { tuple: 'G2G_desc(org:acme)', role: '{101, 204, 309, 412, 518}', tone: 'ok' },
      { tuple: 'M2G(charlie)', role: '{518 (squad:kv), 902}', tone: 'ok' },
    ],
    traceChecks: [
      { stepMin: 1, check: 'Target org:acme expands to precomputed G2G set', result: 'pass' },
      { stepMin: 2, check: 'Lookup M2G(charlie) = {518, 902} in RAM', result: 'pass' },
      { stepMin: 3, check: 'Sorted intersection {518} != ∅ in 2.4 ms -> ALLOW', result: 'pass' },
    ],
    stepSummaries: [
      'Charlie is in squad:kv (518), nested 6 hops beneath org:acme (101). Checking doc:specs#viewer via Breadth-First Search (BFS) would chase 6 Remote Procedure Calls (RPCs) across thousands of subgroups.',
      'Instead of walking the tree at query time, Zanzibar routes the group check to Leopard, which maintains transitive Group-to-Group (G2G) sorted integer sets in RAM.',
      'Leopard intersects G2G_descendants(org:acme) with Charlie’s Member-to-Group set M2G(charlie) = {518, 902} in a single O(min(|A|,|B|)) merge scan.',
      'ACCESS GRANTED in 2.4 ms (<10 ms P99)! Shared group ID 518 confirms reachability in one hop regardless of whether nesting depth is 2 or 20.',
    ],
    invariant: 'Leopard trades bounded asynchronous index builds for constant-depth M2G ∩ G2G set intersections, keeping transitive checks <10 ms at P99.',
  },
  'new-enemy-race': {
    id: 'new-enemy-race',
    shortLabel: '4. New Enemy (No Zookie)',
    title: 'New Enemy Problem: Stale ACL Cache Leak Without Zookie',
    category: 'Consistency & Zookie',
    truth: 'allow',
    verdictTone: 'danger',
    query: 'Check(doc:ma#viewer, bob) [no zookie]',
    zookieToken: 'OMITTED (stale cache allowed!)',
    replicaState: 'Cache at t=100 (PRE-REVOCATION!)',
    latencyLabel: '1.1 ms (FAST BUT DANGEROUS)',
    nodes: [
      { id: 't1', x: 12, y: 30, w: 160, label: 't=102: Revoke Bob', sub: 'DEL doc:ma#viewer@bob', tone: 'warn', stepMin: 1 },
      { id: 't2', x: 12, y: 134, w: 160, label: 't=105: New Secret', sub: 'Write "Acquire CorpX"', tone: 'danger', stepMin: 2 },
      { id: 'cache', x: 258, y: 82, w: 202, label: 'Stale ACL Replica (t=100)', sub: 'Still caches bob ∈ viewer!', tone: 'danger', stepMin: 2 },
      { id: 'chk', x: 548, y: 82, w: 128, label: 'Zanzibar Check', sub: 'zookie = null', tone: 'warn', stepMin: 0 },
      { id: 'bob', x: 776, y: 82, w: 92, label: 'Bob', sub: 'LEAKED!', tone: 'danger', stepMin: 3 },
    ],
    edges: [
      { from: 't1', to: 'cache', label: 'lagging', tone: 'warn', dashed: true, stepMin: 1 },
      { from: 't2', to: 'cache', label: 'unaware', tone: 'danger', dashed: true, stepMin: 2 },
      { from: 'cache', to: 'chk', label: 't=100 hit', tone: 'danger', stepMin: 2 },
      { from: 'chk', to: 'bob', label: 'STALE ALLOW', tone: 'danger', stepMin: 3 },
    ],
    tuples: [
      { tuple: 't=100 (stale cache)', role: 'doc:ma#viewer@bob PRESENT', tone: 'danger' },
      { tuple: 't=102 (Spanner commit)', role: 'doc:ma#viewer@bob DELETED', tone: 'warn' },
      { tuple: 't=105 (App content write)', role: 'No Zookie requested!', tone: 'danger' },
    ],
    traceChecks: [
      { stepMin: 1, check: 't=102: Alice removes Bob before posting secret', result: 'warn' },
      { stepMin: 2, check: 't=105: Secret saved, but Check() hits t=100 cache', result: 'fail' },
      { stepMin: 3, check: 'Causal order broken -> Bob reads t=105 secret!', result: 'fail' },
    ],
    stepSummaries: [
      'Alice removes Bob from doc:ma at t=102, then pastes confidential M&A plans at t=105. At t=106, Bob requests doc:ma WITHOUT a Zookie token. Predict Zanzibar’s raw response.',
      'Although Spanner committed Bob’s removal at t=102, a read replica / ACL cache serving at timestamp t=100 has not yet applied the invalidation.',
      'Because the app sent no Zookie consistency floor, Zanzibar optimizes for latency and serves the Check from the stale t=100 snapshot.',
      'NEW ENEMY BREACH (Returns ALLOW!): Bob is wrongly allowed to read content written AFTER he was evicted. Causal consistency between content and ACL failed!',
    ],
    invariant: 'Serving ACL checks from an arbitrary stale snapshot violates causal ordering between permission revocations and subsequent data writes.',
  },
  'zookie-fence': {
    id: 'zookie-fence',
    shortLabel: '5. Zookie Snapshot Fence',
    title: 'Zookie Consistency Token Anchored to Spanner TrueTime Snapshot',
    category: 'Consistency & Zookie',
    truth: 'deny',
    verdictTone: 'ok',
    query: 'Check(doc:ma#viewer, bob, zookie=z_105)',
    zookieToken: 'z_105 (Spanner TS >= 105)',
    replicaState: 'Stale t=100 rejected; reads t=105',
    latencyLabel: '5.8 ms (bounded fresh read)',
    nodes: [
      { id: 't1', x: 12, y: 30, w: 176, label: 't=102: Revoke Bob', sub: 'DEL doc:ma#viewer@bob', tone: 'ok', stepMin: 1 },
      { id: 't2', x: 12, y: 134, w: 176, label: 't=105: Content + Zookie', sub: 'stores z_105 with doc', tone: 'ok', stepMin: 1 },
      { id: 'cache', x: 290, y: 30, w: 206, label: 'Stale Cache (t=100 < 105)', sub: 'FENCED OUT BY ZOOKIE', tone: 'muted', stepMin: 2 },
      { id: 'spanner', x: 290, y: 134, w: 206, label: 'Spanner Snapshot (t >= 105)', sub: 'Bob absent at t=105!', tone: 'ok', stepMin: 2 },
      { id: 'bob', x: 594, y: 82, w: 274, label: 'Zanzibar Verdict: DENY', sub: 'New Enemy defeated', tone: 'ok', stepMin: 3 },
    ],
    edges: [
      { from: 't2', to: 'spanner', label: 'z_105 fence', tone: 'ok', stepMin: 2 },
      { from: 't1', to: 'spanner', label: 'committed', tone: 'ok', stepMin: 1 },
      { from: 'cache', to: 'bob', label: 'skipped', tone: 'warn', dashed: true, stepMin: 2 },
      { from: 'spanner', to: 'bob', label: 'DENY', tone: 'ok', stepMin: 3 },
    ],
    tuples: [
      { tuple: 'doc:ma content metadata', role: 'Carries zookie = z_105', tone: 'ok' },
      { tuple: 'Cache snapshot t=100', role: '100 < 105 -> INELIGIBLE', tone: 'warn' },
      { tuple: 'Spanner snapshot t>=105', role: 'Bob deleted at t=102 -> ABSENT', tone: 'ok' },
    ],
    traceChecks: [
      { stepMin: 1, check: 't=105: App stores Zookie z_105 alongside new secret', result: 'pass' },
      { stepMin: 2, check: 't=106: Check requires snapshot >= 105 (skips t=100)', result: 'pass' },
      { stepMin: 3, check: 'Evaluates at t >= 105 -> sees t=102 delete -> DENY', result: 'pass' },
    ],
    stepSummaries: [
      'Now the application requests a Zookie (z_105) from Zanzibar when saving the t=105 secret and passes zookie=z_105 on Bob’s read. Predict the outcome.',
      'Alice’s revocation committed at t=102 and the document metadata records z_105, establishing a causal floor without global write locks.',
      'When Bob’s Check arrives with z_105, Zanzibar rejects the stale t=100 cache (100 < 105) and evaluates at a Spanner TrueTime snapshot >= 105.',
      'NEW ENEMY DEFEATED (Returns DENY): Snapshot >= 105 is guaranteed by Spanner external consistency to include Bob’s t=102 revocation!',
    ],
    invariant: 'A Zookie encodes a Spanner TrueTime timestamp bound so ACL reads are at least as fresh as the content write they protect.',
  },
};

const STEP_LABELS = [
  '1. Setup & Predict',
  '2. Graph / Snapshot',
  '3. Index / Fence Check',
  '4. Verdict & Invariant',
] as const;

export function ZanzibarAuthzGraphLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('rewrite-union');
  const [step, setStep] = useState<number>(0); // Strictly Step 0 for POE
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const showVerdict = step >= 3;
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
        '.zanz-lab-anim',
        { opacity: 0.45, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const toneVars = (tone: GraphNode['tone']) => {
    switch (tone) {
      case 'ok':
        return { fg: 'var(--ok)', bg: 'var(--ok-soft)', bd: 'var(--ok-border)' };
      case 'danger':
        return { fg: 'var(--danger)', bg: 'var(--danger-soft)', bd: 'var(--danger-border)' };
      case 'warn':
        return { fg: 'var(--warn)', bg: 'var(--warn-soft)', bd: 'var(--warn-border)' };
      case 'purple':
        return { fg: 'var(--purple)', bg: 'var(--purple-soft)', bd: 'var(--purple-border)' };
      case 'muted':
        return { fg: 'var(--text-muted)', bg: 'var(--bg-subtle)', bd: 'var(--border)' };
      default:
        return { fg: 'var(--accent)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)' };
    }
  };

  const nodeById = new Map(preset.nodes.map((n) => [n.id, n]));

  const bannerClass = !showVerdict
    ? ''
    : preset.verdictTone === 'ok'
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Google Zanzibar Simulator: Userset Rewrites, Leopard Index & Zookie Fence"
      badge="POE Lab · Step 0"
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
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector */}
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
          <span className="status-pill">{preset.category}</span>
        </div>

        {/* Step Pills & POE Prediction Row */}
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

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict Zanzibar Output:
            </span>
            <button
              type="button"
              className={`step-btn ${prediction === 'allow' ? 'active' : ''}`}
              onClick={() => setPrediction('allow')}
            >
              Returns ALLOW
            </button>
            <button
              type="button"
              className={`step-btn ${prediction === 'deny' ? 'active' : ''}`}
              onClick={() => setPrediction('deny')}
            >
              Returns DENY
            </button>
          </div>
        </div>

        {/* Interactive Graph / Snapshot SVG */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', fontSize: '0.79rem', gap: '0.5rem', flexWrap: 'wrap' }}>
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.73rem' }}>
              {preset.query}
            </span>
          </div>

          <svg
            viewBox="0 0 880 208"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 880, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive Zanzibar authorization trace for ${preset.title}`}
          >
            <defs>
              <marker id="znz-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="znz-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="znz-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="znz-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="znz-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
            </defs>

            {/* Edges */}
            {preset.edges.map((edge, idx) => {
              const src = nodeById.get(edge.from);
              const dst = nodeById.get(edge.to);
              if (!src || !dst) return null;
              const visible = step >= edge.stepMin;
              const isCurrent = step === edge.stepMin;
              const x1 = src.x + src.w;
              const y1 = src.y + 24;
              const x2 = dst.x - 4;
              const y2 = dst.y + 24;
              const midX = (x1 + x2) / 2;
              const midY = (y1 + y2) / 2;
              const gap = Math.max(40, dst.x - (src.x + src.w));
              const pillW = Math.min(gap - 12, Math.max(48, Math.ceil(edge.label.length * 5.15 + 14)));
              const pillY = y1 === y2 ? y1 - 21 : midY - 17;
              const edgeColor = toneVars(edge.tone).fg;

              return (
                <g
                  key={`${edge.from}-${edge.to}-${idx}`}
                  className={isCurrent ? 'zanz-lab-anim' : undefined}
                  opacity={visible ? (isCurrent ? 1 : 0.78) : 0.14}
                >
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={edgeColor}
                    strokeWidth={isCurrent ? 2.4 : 1.7}
                    strokeDasharray={edge.dashed ? '5 3' : undefined}
                    markerEnd={`url(#znz-arr-${edge.tone})`}
                  />
                  <rect
                    x={midX - pillW / 2}
                    y={pillY}
                    width={pillW}
                    height="15"
                    rx="4"
                    fill="var(--bg-elevated)"
                    stroke={isCurrent ? edgeColor : 'var(--border)'}
                    strokeWidth="0.9"
                  />
                  <text
                    x={midX}
                    y={pillY + 10.5}
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight={isCurrent ? '700' : '600'}
                    fontFamily="var(--font-mono)"
                    fill={edgeColor}
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {/* Nodes */}
            {preset.nodes.map((node) => {
              const visible = step >= node.stepMin;
              const isCurrent = step === node.stepMin;
              const { fg, bg, bd } = toneVars(node.tone);
              return (
                <g
                  key={node.id}
                  className={isCurrent ? 'zanz-lab-anim' : undefined}
                  opacity={visible ? 1 : 0.25}
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={48}
                    rx="7"
                    fill={bg}
                    stroke={isCurrent ? fg : bd}
                    strokeWidth={isCurrent ? 2 : 1.3}
                  />
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 19}
                    textAnchor="middle"
                    fontSize="9.6"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 36}
                    textAnchor="middle"
                    fontSize="8.4"
                    fontFamily="var(--font-mono)"
                    fill={fg}
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Tuples & Evaluator Checks */}
        <div className="lab-grid-2">
          <div className="panel-box">
            <div className="panel-box-title">
              <Network size={13} style={{ display: 'inline', marginRight: 5 }} />
              Relation Tuples &amp; Snapshot Metadata
            </div>
            <div className="kv-list">
              <div className="kv-row">
                <span className="mono" style={{ color: 'var(--text-muted)' }}>Zookie Token</span>
                <span className="mono" style={{ fontWeight: 600 }}>{preset.zookieToken}</span>
              </div>
              <div className="kv-row">
                <span className="mono" style={{ color: 'var(--text-muted)' }}>Replica State</span>
                <span className="mono" style={{ fontWeight: 600 }}>{preset.replicaState}</span>
              </div>
              <div className="kv-row">
                <span className="mono" style={{ color: 'var(--text-muted)' }}>Check Latency</span>
                <span className="mono" style={{ fontWeight: 600, color: 'var(--accent)' }}>{preset.latencyLabel}</span>
              </div>
              {preset.tuples.map((t) => (
                <div key={t.tuple} className="kv-row">
                  <span className="mono" style={{ color: 'var(--text-secondary)', fontSize: '0.74rem' }}>{t.tuple}</span>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      color:
                        t.tone === 'ok'
                          ? 'var(--ok)'
                          : t.tone === 'danger'
                          ? 'var(--danger)'
                          : t.tone === 'warn'
                          ? 'var(--warn)'
                          : 'var(--text)',
                    }}
                  >
                    {t.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">
              <Lock size={13} style={{ display: 'inline', marginRight: 5 }} />
              Zanzibar Evaluator Trace
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {preset.traceChecks.map((chk) => {
                const active = step >= chk.stepMin;
                const badgeColor = !active
                  ? 'var(--text-faint)'
                  : chk.result === 'pass'
                  ? 'var(--ok)'
                  : chk.result === 'warn'
                  ? 'var(--warn)'
                  : 'var(--danger)';
                const badgeLabel = !active
                  ? 'PENDING'
                  : chk.result === 'pass'
                  ? 'PASS'
                  : chk.result === 'warn'
                  ? 'WARN'
                  : 'FAIL';

                return (
                  <div
                    key={chk.check}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      padding: '0.35rem 0.55rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      opacity: active ? 1 : 0.45,
                    }}
                  >
                    <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      {chk.check}
                    </span>
                    <span className="mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: badgeColor, flexShrink: 0 }}>
                      {badgeLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step Explanation & POE Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {!showVerdict ? (
              <AlertTriangle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            ) : preset.verdictTone === 'ok' ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ShieldAlert size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>
              <div>{preset.stepSummaries[step]}</div>
              {showVerdict && (
                <div style={{ marginTop: '0.35rem', fontSize: '0.8rem' }}>
                  <strong>Core Invariant:</strong> {preset.invariant}
                  {prediction !== null && (
                    <span
                      className="mono"
                      style={{
                        marginLeft: '0.5rem',
                        fontWeight: 700,
                        color: predictionMatched ? 'var(--ok)' : 'var(--warn)',
                      }}
                    >
                      [{predictionMatched ? 'Prediction matched!' : `Predicted ${prediction.toUpperCase()}, observed ${preset.truth.toUpperCase()}`}]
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
