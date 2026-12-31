import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  Layers,
  PackageCheck,
  Play,
  RotateCcw,
  StepForward,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'pubgrub' | 'stores';

interface SolverStep {
  level: number;
  action: string;
  assignments: Record<string, string>;
  incompatibilities: string[];
  status: 'normal' | 'fault' | 'ok';
  explanation: string;
}

interface ScenarioDef {
  id: 'conflict' | 'backjump' | 'satisfied';
  label: string;
  rootConstraint: string;
  steps: SolverStep[];
  pubgrubMessage: string;
}

const SOLVER_SCENARIOS: ScenarioDef[] = [
  {
    id: 'conflict',
    label: 'Diamond Conflict (PubGrub Derivation)',
    rootConstraint: 'root 1.0 → web ^2.0, auth ^1.2',
    steps: [
      {
        level: 0,
        action: 'Unit-propagate root 1.0.0',
        assignments: { root: '1.0.0', web: '∈ [2.0.0, 3.0.0)', auth: '∈ [1.2.0, 2.0.0)' },
        incompatibilities: ['I₁: {root 1.0, not web ^2.0}', 'I₂: {root 1.0, not auth ^1.2}'],
        status: 'normal',
        explanation:
          'Root pins web ^2.0 and auth ^1.2. Unit propagation immediately narrows both domains without guessing.',
      },
      {
        level: 1,
        action: 'Decide web = 2.4.0 (highest available)',
        assignments: {
          root: '1.0.0',
          web: '2.4.0 (decided)',
          auth: '∈ [1.2.0, 2.0.0)',
          http: '∈ [1.4.0, 2.0.0)',
        },
        incompatibilities: [
          'I₁: {root 1.0, not web ^2.0}',
          'I₂: {root 1.0, not auth ^1.2}',
          'I₃: {web ^2.0, not http ^1.4}',
        ],
        status: 'normal',
        explanation:
          'Choosing web 2.4.0 introduces web 2.x → http ^1.4. Unit propagation constrains http ≥ 1.4.0.',
      },
      {
        level: 2,
        action: 'Decide auth = 1.2.0 → CONFLICT on http',
        assignments: {
          root: '1.0.0',
          web: '2.4.0',
          auth: '1.2.0 (decided)',
          http: '∅ (empty!)',
        },
        incompatibilities: [
          'I₃: {web ^2.0, not http ^1.4}',
          'I₄: {auth ^1.2, not http <1.4}',
          'I₅ (derived): {web ^2.0, auth ^1.2}',
        ],
        status: 'fault',
        explanation:
          'auth 1.2.0 requires http <1.4, colliding with web 2.x requiring http ^1.4. PubGrub resolves I₃ + I₄ on http to learn I₅: {web ^2.0, auth ^1.2}.',
      },
      {
        level: 0,
        action: 'Resolve I₅ with I₁ & I₂ → Unsatisfiable Root Cause',
        assignments: { root: '⊥ (conflict)', web: '—', auth: '—', http: '—' },
        incompatibilities: [
          'I₅: {web ^2.0, auth ^1.2}',
          'I₆ (final): {root 1.0}',
        ],
        status: 'ok',
        explanation:
          'Resolving I₅ with root incompatibilities proves {root 1.0} itself is unsatisfiable in 4 steps—no exhaustive exponential search over http patch versions!',
      },
    ],
    pubgrubMessage:
      'Because web ^2.0 depends on http ^1.4 and auth ^1.2 depends on http <1.4, web ^2.0 is incompatible with auth ^1.2. And because root depends on both, version solving failed.',
  },
  {
    id: 'backjump',
    label: 'Non-Chronological Backjump (Skip Dead Range)',
    rootConstraint: 'root 1.0 → cli ^3.0, logger ^1.0',
    steps: [
      {
        level: 1,
        action: 'Decide cli = 3.5.0 (needs tls ^2.0)',
        assignments: { root: '1.0.0', cli: '3.5.0', tls: '∈ [2.0.0, 3.0.0)' },
        incompatibilities: ['I₁: {cli [3.2, 3.6), not tls ^2.0}'],
        status: 'normal',
        explanation:
          'cli 3.2.0..3.5.0 all share the exact dependency tls ^2.0. PubGrub widens the incompatibility to the full version range [3.2, 3.6).',
      },
      {
        level: 2,
        action: 'Decide logger = 1.4.0 (needs tls ^1.0)',
        assignments: { root: '1.0.0', cli: '3.5.0', logger: '1.4.0', tls: '∅ (conflict)' },
        incompatibilities: [
          'I₁: {cli [3.2, 3.6), not tls ^2.0}',
          'I₂: {logger ^1.0, not tls ^1.0}',
          'I₃ (learned): {cli [3.2, 3.6), logger ^1.0}',
        ],
        status: 'fault',
        explanation:
          'Instead of testing cli 3.4, 3.3, 3.2 one by one (backtracking trap), PubGrub learns I₃ covering the whole cli [3.2, 3.6) interval!',
      },
      {
        level: 1,
        action: 'Backjump straight to cli = 3.1.0 (uses tls ^1.0)',
        assignments: {
          root: '1.0.0',
          cli: '3.1.0 (backjumped!)',
          logger: '1.4.0',
          tls: '1.8.2',
        },
        incompatibilities: ['I₃ (learned): {cli [3.2, 3.6), logger ^1.0}'],
        status: 'ok',
        explanation:
          'Unit propagation on I₃ + root forces cli <3.2.0 immediately, jumping over 40 doomed patch/minor releases in a single step.',
      },
    ],
    pubgrubMessage:
      'Solved: root 1.0.0, cli 3.1.0, logger 1.4.0, tls 1.8.2 (skipped cli 3.2.0..3.5.0 via interval-wide incompatibility I₃).',
  },
  {
    id: 'satisfied',
    label: 'Clean Unit Propagation (Zero Guessing)',
    rootConstraint: 'root 1.0 → api ^1.0, db ^2.1',
    steps: [
      {
        level: 0,
        action: 'Propagate root 1.0.0 constraints',
        assignments: { root: '1.0.0', api: '∈ [1.0.0, 2.0.0)', db: '∈ [2.1.0, 3.0.0)' },
        incompatibilities: ['I₁: {root 1.0, not api ^1.0}', 'I₂: {root 1.0, not db ^2.1}'],
        status: 'normal',
        explanation: 'Both direct dependencies are narrowed before any version selection.',
      },
      {
        level: 1,
        action: 'Select api = 1.3.0 & db = 2.4.0 (both want json ^2.0)',
        assignments: { root: '1.0.0', api: '1.3.0', db: '2.4.0', json: '2.1.5' },
        incompatibilities: ['No conflicts encountered'],
        status: 'ok',
        explanation:
          'Overlapping constraint intersection [2.0, 3.0) ∩ [2.1, 3.0) = [2.1, 3.0) resolves json = 2.1.5 cleanly.',
      },
    ],
    pubgrubMessage:
      'Solved without backtracking: root 1.0.0, api 1.3.0, db 2.4.0, json 2.1.5.',
  },
];

type StoreKind = 'npm_flat' | 'pnpm_cas' | 'nix_input' | 'nix_ca';

interface StoreSpec {
  id: StoreKind;
  label: string;
  phantomLeak: string;
  phantomTone: 'danger' | 'ok';
  diskLayout: string;
  hashModel: string;
  commentEditImpact: string;
  closureGuarantee: string;
}

const STORE_SPECS: Record<StoreKind, StoreSpec> = {
  npm_flat: {
    id: 'npm_flat',
    label: 'Flat node_modules (Legacy Hoisting)',
    phantomLeak: 'LEAKS! `import "ansi-styles"` succeeds even if undeclared in package.json.',
    phantomTone: 'danger',
    diskLayout: 'Copies duplicated packages per repo; hoists transitive deps to top-level node_modules/.',
    hashModel: 'Lockfile SHA-512 integrity on tarball only; ambient disk layout depends on install order.',
    commentEditImpact: 'N/A (not a build store).',
    closureGuarantee: 'Weak — breaks on missing transitive hoist or version doppelgängers.',
  },
  pnpm_cas: {
    id: 'pnpm_cas',
    label: 'pnpm Store + Non-Flat Symlinks',
    phantomLeak: 'BLOCKED! Top-level node_modules/ only symlinks declared dependencies.',
    phantomTone: 'ok',
    diskLayout: 'Content-addressable ~/.pnpm-store files hardlinked into node_modules/.pnpm/<pkg>@<ver>/.',
    hashModel: 'Content-addressed per file in global store + strict pnpm-lock.yaml resolution.',
    commentEditImpact: 'Unchanged files keep identical hardlink inodes across 100 repos (0 extra disk).',
    closureGuarantee: 'Strict JS module resolution; OS/system libc still comes from host.',
  },
  nix_input: {
    id: 'nix_input',
    label: 'Nix Input-Addressed Store',
    phantomLeak: 'IMPOSSIBLE! Sandbox PATH/inputs contain strictly declared derivation outputs.',
    phantomTone: 'ok',
    diskLayout: '/nix/store/k9x4m...-hello-2.12/ (32-char nixbase32 hash of .drv inputs & build script).',
    hashModel: 'Output path hash = H(input_drvs, env, builder, src_hash) computed BEFORE building.',
    commentEditImpact: 'CASCADING REBUILD: comment in libc.c changes src_hash → new output path → rebuilds world!',
    closureGuarantee: 'Full OS-level pure closure graph (`nix-store -q --requisites`) down to glibc/kernel headers.',
  },
  nix_ca: {
    id: 'nix_ca',
    label: 'Nix Content-Addressed (CA) Derivations',
    phantomLeak: 'IMPOSSIBLE! Pure build sandbox + content hash verification.',
    phantomTone: 'ok',
    diskLayout: '/nix/store/q8v2r...-hello-2.12/ (hash computed AFTER build from NAR output bytes).',
    hashModel: 'Output path hash = H(output_NAR_bytes); realization map links (drv_hash, out) → CA path.',
    commentEditImpact: 'EARLY CUTOFF! Comment in libc.c yields identical stripped .so → identical CA hash → 0 downstream rebuilds!',
    closureGuarantee: 'Full OS-level pure closure + output deduplication across equivalent inputs.',
  },
};

export function PubgrubNixResolverLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('pubgrub');
  const [scenarioId, setScenarioId] = useState<ScenarioDef['id']>('conflict');
  const [stepIdx, setStepIdx] = useState(0);
  const [storeKind, setStoreKind] = useState<StoreKind>('pnpm_cas');
  const cardRef = useRef<HTMLDivElement>(null);

  const scenario =
    SOLVER_SCENARIOS.find((s) => s.id === scenarioId) ?? SOLVER_SCENARIOS[0];
  const currentStep = scenario.steps[stepIdx] ?? scenario.steps[0];
  const store = STORE_SPECS[storeKind];

  useEffect(() => {
    if (reducedMotion || !cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [mode, scenarioId, stepIdx, storeKind, reducedMotion]);

  const handleScenarioChange = (id: ScenarioDef['id']) => {
    setScenarioId(id);
    setStepIdx(0);
  };

  return (
    <CustomLab
      title="PubGrub Solver & Content-Addressed Store Lab"
      badge="Interactive Simulator"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${mode === 'pubgrub' ? 'active' : ''}`}
            onClick={() => setMode('pubgrub')}
          >
            <GitBranch size={13} /> PubGrub Trace
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'stores' ? 'active' : ''}`}
            onClick={() => setMode('stores')}
          >
            <Layers size={13} /> Stores (npm / pnpm / Nix)
          </button>
        </div>
      }
    >
      {mode === 'pubgrub' ? (
        <div ref={cardRef} className="lab-card">
          <div className="step-pills">
            {SOLVER_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                className={`step-pill ${sc.id === scenarioId ? 'active' : ''}`}
                onClick={() => handleScenarioChange(sc.id)}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <div
            className={`lab-banner ${
              currentStep.status === 'fault'
                ? 'lab-banner--danger'
                : currentStep.status === 'ok'
                ? 'lab-banner--ok'
                : ''
            }`}
          >
            <div style={{ fontSize: '0.83rem' }}>
              <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {scenario.rootConstraint} · Decision Level {currentStep.level}
              </div>
              <strong>
                Step {stepIdx + 1}/{scenario.steps.length}: {currentStep.action}
              </strong>
              <div style={{ marginTop: '0.2rem', color: 'var(--text-secondary)' }}>
                {currentStep.explanation}
              </div>
            </div>
            <div className="prim-controls">
              <button
                type="button"
                className="step-btn"
                onClick={() => setStepIdx(0)}
                disabled={stepIdx === 0}
              >
                <RotateCcw size={13} /> Reset
              </button>
              <button
                type="button"
                className="step-btn primary"
                onClick={() =>
                  setStepIdx((i) => Math.min(scenario.steps.length - 1, i + 1))
                }
                disabled={stepIdx >= scenario.steps.length - 1}
              >
                <StepForward size={13} /> Next Step
              </button>
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Partial Solution State</div>
              <div className="kv-list">
                {Object.entries(currentStep.assignments).map(([pkg, range]) => (
                  <div key={pkg} className="kv-row">
                    <span className="mono" style={{ fontWeight: 650 }}>
                      {pkg}
                    </span>
                    <span
                      className="mono"
                      style={{
                        color:
                          range.includes('∅') || range.includes('⊥')
                            ? 'var(--danger)'
                            : range.includes('decided') || range.includes('backjumped')
                            ? 'var(--accent)'
                            : 'var(--text-secondary)',
                      }}
                    >
                      {range}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Learned Incompatibilities</div>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: '1.1rem',
                  fontSize: '0.79rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {currentStep.incompatibilities.map((inc) => (
                  <li key={inc} className="mono" style={{ marginBottom: '0.28rem' }}>
                    {inc}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {stepIdx === scenario.steps.length - 1 && (
            <div
              className={`lab-banner ${
                scenario.id === 'conflict' ? 'lab-banner--warn' : 'lab-banner--ok'
              }`}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.82rem' }}>
                {scenario.id === 'conflict' ? (
                  <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                )}
                <div>
                  <strong>PubGrub Derivation Output:</strong>{' '}
                  <span className="mono">{scenario.pubgrubMessage}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div ref={cardRef} className="lab-card">
          <div className="step-pills">
            {(Object.keys(STORE_SPECS) as StoreKind[]).map((k) => (
              <button
                key={k}
                type="button"
                className={`step-pill ${storeKind === k ? 'active' : ''}`}
                onClick={() => setStoreKind(k)}
              >
                {STORE_SPECS[k].label}
              </button>
            ))}
          </div>

          <div
            className={`lab-banner ${
              store.phantomTone === 'danger' ? 'lab-banner--danger' : 'lab-banner--ok'
            }`}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.83rem' }}>
              <PackageCheck size={16} />
              <div>
                <strong>Phantom Dependency Check:</strong> {store.phantomLeak}
              </div>
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">On-Disk Store Layout & Addressing</div>
              <div className="kv-list">
                <div>
                  <strong style={{ fontSize: '0.78rem' }}>Disk Layout:</strong>
                  <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    {store.diskLayout}
                  </div>
                </div>
                <div>
                  <strong style={{ fontSize: '0.78rem' }}>Hash / Identity Model:</strong>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {store.hashModel}
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Rebuild & Closure Properties</div>
              <div className="kv-list">
                <div>
                  <strong style={{ fontSize: '0.78rem' }}>Source Comment Edit Impact:</strong>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {store.commentEditImpact}
                  </div>
                </div>
                <div>
                  <strong style={{ fontSize: '0.78rem' }}>Closure Purity:</strong>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {store.closureGuarantee}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="step-btn"
              onClick={() => {
                const order: StoreKind[] = ['npm_flat', 'pnpm_cas', 'nix_input', 'nix_ca'];
                const next = order[(order.indexOf(storeKind) + 1) % order.length];
                setStoreKind(next);
              }}
            >
              <Play size={13} /> Cycle Next Store Architecture
            </button>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
