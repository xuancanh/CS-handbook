import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertTriangle, ShieldCheck, Search, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface PatientRow {
  id: number;
  zip5: string;
  zip3: string;
  age: number;
  ageBand: string;
  sex: 'F' | 'M';
  visitDay: string;
  chronic: 'Yes' | 'No';
  diagnosis: string;
}

const DATASET: PatientRow[] = [
  { id: 1, zip5: '02138', zip3: '021**', age: 31, ageBand: '30–39', sex: 'F', visitDay: 'Mon', chronic: 'Yes', diagnosis: 'HIV+' },
  { id: 2, zip5: '02139', zip3: '021**', age: 34, ageBand: '30–39', sex: 'F', visitDay: 'Mon', chronic: 'Yes', diagnosis: 'HIV+' },
  { id: 3, zip5: '02142', zip3: '021**', age: 37, ageBand: '30–39', sex: 'F', visitDay: 'Tue', chronic: 'No', diagnosis: 'HIV+' },
  { id: 4, zip5: '02138', zip3: '021**', age: 32, ageBand: '30–39', sex: 'M', visitDay: 'Wed', chronic: 'Yes', diagnosis: 'Asthma' },
  { id: 5, zip5: '02139', zip3: '021**', age: 38, ageBand: '30–39', sex: 'M', visitDay: 'Thu', chronic: 'No', diagnosis: 'Diabetes' },
  { id: 6, zip5: '02140', zip3: '021**', age: 35, ageBand: '30–39', sex: 'M', visitDay: 'Fri', chronic: 'Yes', diagnosis: 'Flu' },
  { id: 7, zip5: '02215', zip3: '022**', age: 52, ageBand: '50–59', sex: 'F', visitDay: 'Mon', chronic: 'Yes', diagnosis: 'Cardiac' },
  { id: 8, zip5: '02216', zip3: '022**', age: 55, ageBand: '50–59', sex: 'F', visitDay: 'Wed', chronic: 'No', diagnosis: 'Flu' },
  { id: 9, zip5: '02218', zip3: '022**', age: 58, ageBand: '50–59', sex: 'M', visitDay: 'Fri', chronic: 'Yes', diagnosis: 'Cardiac' },
];

export function LinkageKAnonCollapseLab() {
  const { reducedMotion } = useSlidePlayback();
  const [zipMode, setZipMode] = useState<'exact' | 'zip3'>('exact');
  const [ageMode, setAgeMode] = useState<'exact' | 'band'>('exact');
  const [includeExtraDims, setIncludeExtraDims] = useState<boolean>(false);
  const [targetK, setTargetK] = useState<number>(3);
  const [dimCount, setDimCount] = useState<number>(3);
  const [attackTriggered, setAttackTriggered] = useState<boolean>(false);

  const collapseBarRef = useRef<HTMLDivElement>(null);

  // Build Equivalence Class Key for each row
  const getKey = (r: PatientRow) => {
    const z = zipMode === 'exact' ? r.zip5 : r.zip3;
    const a = ageMode === 'exact' ? String(r.age) : r.ageBand;
    const base = `${z} | ${a} | ${r.sex}`;
    return includeExtraDims ? `${base} | ${r.visitDay} | ${r.chronic}` : base;
  };

  const groups = new Map<string, PatientRow[]>();
  DATASET.forEach((row) => {
    const key = getKey(row);
    const list = groups.get(key) ?? [];
    list.push(row);
    groups.set(key, list);
  });

  const groupEntries = Array.from(groups.entries());
  const minClassSize = Math.min(...groupEntries.map(([, rows]) => rows.length));
  const uniqueRows = groupEntries
    .filter(([, rows]) => rows.length === 1)
    .flatMap(([, rows]) => rows);

  // Check homogeneity risk (class size >= 2 but all diagnoses identical)
  const homogeneousClasses = groupEntries.filter(([, rows]) => {
    if (rows.length < 2) return false;
    const distinct = new Set(rows.map((r) => r.diagnosis));
    return distinct.size === 1;
  });

  // High-dimensional collapse model: for independent binary-split QIs, expected distinct cells = 2^d;
  // fraction of records failing k-anonymity (needing suppression or total generalization) approaches 1 - exp(...)
  // Smooth pedagogical approximation showing rapid collapse from d=3 to d=20
  const expectedCells = Math.pow(2, dimCount);
  const collapsePct = Math.min(
    99.9,
    Math.round((1 - Math.exp(-(expectedCells * targetK) / 1400)) * 1000) / 10
  );
  const retainedUtilityPct = Math.max(0.1, Math.round((100 - collapsePct) * 10) / 10);

  useEffect(() => {
    if (!collapseBarRef.current) return;
    if (reducedMotion) {
      collapseBarRef.current.style.width = `${retainedUtilityPct}%`;
      return;
    }
    gsap.to(collapseBarRef.current, {
      width: `${retainedUtilityPct}%`,
      duration: 0.3,
      ease: 'power2.out',
    });
  }, [retainedUtilityPct, reducedMotion]);

  const passesK = minClassSize >= targetK;
  const hasHomogeneityLeak = homogeneousClasses.length > 0;

  let bannerTone: 'ok' | 'warn' | 'danger' = 'ok';
  let bannerMsg = `Achieved k=${minClassSize} (meets target k=${targetK}) with diverse diagnoses per class.`;
  if (!passesK) {
    bannerTone = 'danger';
    bannerMsg = `Linkage Failure: achieved k=${minClassSize} (< target k=${targetK}). ${uniqueRows.length} record(s) are uniquely identifiable!`;
  } else if (hasHomogeneityLeak) {
    bannerTone = 'warn';
    bannerMsg = `k=${minClassSize} achieved, BUT Homogeneity Attack succeeds: class "${homogeneousClasses[0][0]}" has l=1 distinct diagnosis (100% HIV+)!`;
  }

  return (
    <CustomLab
      title="Linkage Attack, Equivalence Classes & High-Dimensional Collapse Lab"
      badge="Interactive Privacy Audit"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button
            type="button"
            className="step-btn primary"
            onClick={() => setAttackTriggered((v) => !v)}
          >
            <Search size={13} /> {attackTriggered ? 'Hide Voter Match' : 'Run Sweeney / Homogeneity Attack'}
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setZipMode('exact');
              setAgeMode('exact');
              setIncludeExtraDims(false);
              setTargetK(3);
              setDimCount(3);
              setAttackTriggered(false);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {/* Status Banner */}
      <div className={`lab-banner lab-banner--${bannerTone}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.83rem' }}>
          {bannerTone === 'ok' ? (
            <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
          ) : (
            <AlertTriangle
              size={16}
              style={{ color: bannerTone === 'danger' ? 'var(--danger)' : 'var(--warn)', flexShrink: 0 }}
            />
          )}
          <span>
            <strong>Release Verdict:</strong> {bannerMsg}
          </span>
        </div>
        <span className="mono" style={{ fontSize: '0.79rem', fontWeight: 700 }}>
          Classes: {groupEntries.length} | Min k={minClassSize}
        </span>
      </div>

      {/* Controls */}
      <div className="lab-grid-2">
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            1. Quasi-Identifier Generalization Controls
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            <button
              type="button"
              className={`step-btn ${zipMode === 'exact' ? 'danger-active' : 'active'}`}
              onClick={() => setZipMode((m) => (m === 'exact' ? 'zip3' : 'exact'))}
            >
              ZIP: {zipMode === 'exact' ? '5-digit (02138)' : '3-digit (021**)'}
            </button>
            <button
              type="button"
              className={`step-btn ${ageMode === 'exact' ? 'danger-active' : 'active'}`}
              onClick={() => setAgeMode((m) => (m === 'exact' ? 'band' : 'exact'))}
            >
              Age: {ageMode === 'exact' ? 'Exact (31, 34...)' : '10-yr Band (30–39)'}
            </button>
            <button
              type="button"
              className={`step-btn ${includeExtraDims ? 'danger-active' : ''}`}
              onClick={() => setIncludeExtraDims((v) => !v)}
            >
              +2 Extra QIs (VisitDay, Chronic): {includeExtraDims ? 'ON' : 'OFF'}
            </button>
          </div>
          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Target k-Anonymity Threshold</span>
              <strong className="mono">k = {targetK}</strong>
            </div>
            <input
              type="range"
              min={2}
              max={5}
              value={targetK}
              onChange={(e) => setTargetK(Number(e.target.value))}
            />
          </label>
        </div>

        {/* High-Dimensional Collapse Meter */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            2. Curse of Dimensionality Collapse Simulator
          </div>
          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Number of Quasi-Identifier Attributes (d)</span>
              <strong className="mono">d = {dimCount} attributes</strong>
            </div>
            <input
              type="range"
              min={2}
              max={20}
              value={dimCount}
              onChange={(e) => setDimCount(Number(e.target.value))}
            />
          </label>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Partition cells scale as <span className="mono">2^{dimCount} = {expectedCells.toLocaleString()}</span>.
            Retained un-suppressed utility for <span className="mono">k={targetK}</span>:
          </div>
          <div
            style={{
              height: 14,
              borderRadius: 6,
              background: 'var(--danger-soft)',
              border: '1px solid var(--border-strong)',
              overflow: 'hidden',
            }}
          >
            <div
              ref={collapseBarRef}
              style={{
                width: `${retainedUtilityPct}%`,
                height: '100%',
                background: retainedUtilityPct > 45 ? 'var(--ok)' : retainedUtilityPct > 15 ? 'var(--warn)' : 'var(--danger)',
              }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
            <span className="mono">Usable data: {retainedUtilityPct}%</span>
            <span className="mono" style={{ color: 'var(--danger)' }}>
              Suppressed / wiped: {collapsePct}%
            </span>
          </div>
        </div>
      </div>

      {/* Equivalence Class Table */}
      <div className="panel-box">
        <div className="panel-box-title">
          Equivalence Classes (Grouped by Generalized Quasi-Identifiers)
        </div>
        <table className="state-trace-table">
          <thead>
            <tr>
              <th>Equivalence Class Key</th>
              <th>Size (k)</th>
              <th>Distinct Diagnoses (l)</th>
              <th>Attack Outcome</th>
            </tr>
          </thead>
          <tbody>
            {groupEntries.map(([key, rows]) => {
              const diags = rows.map((r) => r.diagnosis);
              const distinctCount = new Set(diags).size;
              const isUnique = rows.length < targetK;
              const isHomo = rows.length >= targetK && distinctCount === 1;
              return (
                <tr
                  key={key}
                  className={`state-trace-row ${isUnique ? 'fault' : isHomo ? 'changed' : ''}`}
                >
                  <td className="mono" style={{ fontSize: '0.76rem' }}>
                    {key}
                  </td>
                  <td className="mono" style={{ fontWeight: 700 }}>
                    {rows.length}
                  </td>
                  <td className="mono" style={{ fontSize: '0.76rem' }}>
                    l={distinctCount} ({diags.join(', ')})
                  </td>
                  <td style={{ fontSize: '0.77rem' }}>
                    {isUnique ? (
                      <span style={{ color: 'var(--danger)', fontWeight: 650 }}>
                        {attackTriggered
                          ? `Voter join isolates Row #${rows[0].id} → ${rows[0].diagnosis}`
                          : `Fails k=${targetK} (unique or undersized)`}
                      </span>
                    ) : isHomo ? (
                      <span style={{ color: 'var(--warn)', fontWeight: 650 }}>
                        {attackTriggered
                          ? `100% certainty: any member in class has ${rows[0].diagnosis}!`
                          : 'Passes k, FAILS l-diversity (l=1)'}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--ok)', fontWeight: 650 }}>
                        Protected (k={rows.length}, l={distinctCount})
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </CustomLab>
  );
}
