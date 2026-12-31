import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { GitBranch, Package, Search, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'merkle' | 'pack-ort' | 'bisect-reflog';

async function sha1Hex(bytes: Uint8Array): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-1', bytes as BufferSource);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  let h = 0x811c9dc5;
  for (let i = 0; i < bytes.length; i++) {
    h ^= bytes[i];
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(40, '0');
}

function encodeUtf8(s: string): Uint8Array {
  return new TextEncoder().encode(s);
}

const DELTA_STEPS = [
  {
    op: 'BASE Blob (v1, 74 bytes)',
    detail: 'Stored full zlib-compressed base: "export function port() { return 8080; }\\nexport const host = \\"127.0.0.1\\";\\n"',
    out: 'export function port() { return 8080; }\nexport const host = "127.0.0.1";\n',
    bytes: 'Base: 74 B',
  },
  {
    op: 'CMD 1: COPY(offset=0, len=32)',
    detail: 'MSB=1 (0x91): copy 32 bytes directly from base offset 0 ("export function port() { return ").',
    out: 'export function port() { return ',
    bytes: 'Delta instruction: 3 B',
  },
  {
    op: 'CMD 2: INSERT(len=4, "9090")',
    detail: 'MSB=0 (0x04): insert 4 literal new bytes ("9090") replacing "8080".',
    out: 'export function port() { return 9090',
    bytes: 'Delta instruction: 5 B',
  },
  {
    op: 'CMD 3: COPY(offset=36, len=38)',
    detail: 'MSB=1 (0x91): copy remaining 38 bytes from base offset 36 ("; }\\nexport const host = \\"127.0.0.1\\";\\n").',
    out: 'export function port() { return 9090; }\nexport const host = "127.0.0.1";\n',
    bytes: 'Delta instruction: 3 B (Total delta = 11 B vs 74 B loose!)',
  },
];

const BISECT_COMMITS = [
  { idx: 0, sha: 'c00a1f', msg: 'init repo', state: 'good' as const },
  { idx: 1, sha: 'c01b2e', msg: 'add router', state: 'good' as const },
  { idx: 2, sha: 'c02d44', msg: 'parse headers', state: 'good' as const },
  { idx: 3, sha: 'c03e91', msg: 'pool alloc', state: 'good' as const },
  { idx: 4, sha: 'c04f12', msg: 'wip broken build (exit 125)', state: 'skip' as const },
  { idx: 5, sha: 'c05a77', msg: 'fix build + off-by-one BUG', state: 'bad' as const },
  { idx: 6, sha: 'c06c08', msg: 'docs update', state: 'bad' as const },
  { idx: 7, sha: 'c07d19', msg: 'add metrics', state: 'bad' as const },
  { idx: 8, sha: 'c08e33', msg: 'tune timeouts', state: 'bad' as const },
  { idx: 9, sha: 'c09f50', msg: 'ci workflow', state: 'bad' as const },
];

export function GitDagPackfileLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('merkle');

  // Tab 1: Merkle SHA-1
  const [fileA, setFileA] = useState('hello\n');
  const [fileB, setFileB] = useState('console.log(1);\n');
  const [hashes, setHashes] = useState({
    blobA: 'ce013625030ba8dba906f756967f9e9ca394464a',
    blobB: '...',
    tree: '...',
    commit: '...',
  });

  // Tab 2: Delta vs ORT
  const [packSub, setPackSub] = useState<'delta' | 'ort'>('delta');
  const [deltaStep, setDeltaStep] = useState(3);
  const [ortStep, setOrtStep] = useState(0);

  // Tab 3: Bisect & Reflog
  const [bisectLo, setBisectLo] = useState(0);
  const [bisectHi, setBisectHi] = useState(9);
  const [bisectSteps, setBisectSteps] = useState<string[]>([]);
  const [skippedIdx, setSkippedIdx] = useState<number[]>([]);
  const [resetDone, setResetDone] = useState(false);

  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const bA = encodeUtf8(`blob ${encodeUtf8(fileA).length}\0${fileA}`);
      const bB = encodeUtf8(`blob ${encodeUtf8(fileB).length}\0${fileB}`);
      const hA = await sha1Hex(bA);
      const hB = await sha1Hex(bB);
      const treePayload = `100644 README.md ${hA}\n100644 app.ts ${hB}\n`;
      const hTree = await sha1Hex(encodeUtf8(`tree ${encodeUtf8(treePayload).length}\0${treePayload}`));
      const commitPayload = `tree ${hTree}\nparent 9a1e3c40...\nauthor Staff <s@ex.dev> 1735689600 +0000\n\nsnapshot\n`;
      const hCommit = await sha1Hex(encodeUtf8(`commit ${encodeUtf8(commitPayload).length}\0${commitPayload}`));
      if (!cancelled) {
        setHashes({ blobA: hA, blobB: hB, tree: hTree, commit: hCommit });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [fileA, fileB]);

  useEffect(() => {
    if (reducedMotion || !bodyRef.current) return;
    gsap.fromTo(bodyRef.current, { opacity: 0.75, y: 5 }, { opacity: 1, y: 0, duration: 0.2 });
  }, [tab, packSub, deltaStep, ortStep, resetDone, reducedMotion]);

  const candidates = BISECT_COMMITS.filter(
    (c) => c.idx > bisectLo && c.idx < bisectHi && !skippedIdx.includes(c.idx)
  );
  const currentMid = candidates.length > 0 ? candidates[Math.floor(candidates.length / 2)] : null;
  const bisectFound = bisectHi - bisectLo <= 1 || candidates.length === 0;

  const stepBisect = () => {
    if (!currentMid) return;
    if (currentMid.state === 'skip') {
      setSkippedIdx((prev) => [...prev, currentMid.idx]);
      setBisectSteps((prev) => [...prev, `${currentMid.sha} -> exit 125 (untestable, git bisect skip)`]);
    } else if (currentMid.state === 'good') {
      setBisectLo(currentMid.idx);
      setBisectSteps((prev) => [...prev, `${currentMid.sha} -> exit 0 (good) -> search right`]);
    } else {
      setBisectHi(currentMid.idx);
      setBisectSteps((prev) => [...prev, `${currentMid.sha} -> exit 1 (bad) -> search left`]);
    }
  };

  const resetLab = () => {
    setFileA('hello\n');
    setFileB('console.log(1);\n');
    setDeltaStep(3);
    setOrtStep(0);
    setBisectLo(0);
    setBisectHi(9);
    setBisectSteps([]);
    setSkippedIdx([]);
    setResetDone(false);
  };

  return (
    <CustomLab
      title="Git Object Store, OFS_DELTA/ORT & Bisect/Reflog Lab"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetLab}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '0.85rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          <button
            type="button"
            className={`step-pill ${tab === 'merkle' ? 'active' : ''}`}
            onClick={() => setTab('merkle')}
          >
            <GitBranch size={13} /> 1. Merkle Object Store (SHA-1)
          </button>
          <button
            type="button"
            className={`step-pill ${tab === 'pack-ort' ? 'active' : ''}`}
            onClick={() => setTab('pack-ort')}
          >
            <Package size={13} /> 2. OFS_DELTA &amp; ORT Merge
          </button>
          <button
            type="button"
            className={`step-pill ${tab === 'bisect-reflog' ? 'active' : ''}`}
            onClick={() => setTab('bisect-reflog')}
          >
            <Search size={13} /> 3. git bisect run &amp; Reflog
          </button>
        </div>

        <div ref={bodyRef}>
          {tab === 'merkle' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Edit Working Tree Blobs (Live SHA-1)</div>
                <label style={{ display: 'block', fontSize: '0.74rem', marginBottom: '0.25rem', fontWeight: 600 }}>
                  README.md (try default &quot;hello\n&quot; → ce013625...)
                </label>
                <textarea
                  value={fileA}
                  onChange={(e) => setFileA(e.target.value)}
                  rows={2}
                  className="mono"
                  style={{
                    width: '100%',
                    fontSize: '0.74rem',
                    padding: '0.35rem',
                    borderRadius: 5,
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-elevated)',
                    color: 'var(--text)',
                    marginBottom: '0.5rem',
                  }}
                />
                <label style={{ display: 'block', fontSize: '0.74rem', marginBottom: '0.25rem', fontWeight: 600 }}>
                  app.ts
                </label>
                <textarea
                  value={fileB}
                  onChange={(e) => setFileB(e.target.value)}
                  rows={2}
                  className="mono"
                  style={{
                    width: '100%',
                    fontSize: '0.74rem',
                    padding: '0.35rem',
                    borderRadius: 5,
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-elevated)',
                    color: 'var(--text)',
                  }}
                />
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Cascading Merkle DAG (header + payload)</div>
                <div className="mono" style={{ fontSize: '0.72rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div style={{ padding: '0.35rem', borderRadius: 5, background: 'var(--bg-elevated)', border: '1px solid var(--accent-border)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--accent)' }}>commit OID</div>
                    <div>{hashes.commit.slice(0, 20)}…</div>
                  </div>
                  <div style={{ padding: '0.35rem', borderRadius: 5, background: 'var(--bg-elevated)', border: '1px solid var(--purple-border)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--purple)' }}>root tree OID</div>
                    <div>{hashes.tree.slice(0, 20)}…</div>
                  </div>
                  <div style={{ padding: '0.35rem', borderRadius: 5, background: 'var(--bg-elevated)', border: '1px solid var(--ok-border)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--ok)' }}>
                      blob {encodeUtf8(fileA).length}\0 + README.md
                    </div>
                    <div>{hashes.blobA.slice(0, 24)}…</div>
                  </div>
                  <div style={{ padding: '0.35rem', borderRadius: 5, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                    <div style={{ fontWeight: 700 }}>
                      blob {encodeUtf8(fileB).length}\0 + app.ts
                    </div>
                    <div>{hashes.blobB.slice(0, 24)}…</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'pack-ort' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button
                  type="button"
                  className={`step-pill ${packSub === 'delta' ? 'active' : ''}`}
                  onClick={() => setPackSub('delta')}
                >
                  Packfile OFS_DELTA Bytecode
                </button>
                <button
                  type="button"
                  className={`step-pill ${packSub === 'ort' ? 'active' : ''}`}
                  onClick={() => setPackSub('ort')}
                >
                  Criss-Cross Merge: Recursive vs ORT
                </button>
              </div>

              {packSub === 'delta' ? (
                <div className="panel-box">
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
                    {DELTA_STEPS.map((st, idx) => (
                      <button
                        key={st.op}
                        type="button"
                        className={`step-btn ${deltaStep === idx ? 'primary' : ''}`}
                        style={{ fontSize: '0.7rem', padding: '0.2rem 0.45rem' }}
                        onClick={() => setDeltaStep(idx)}
                      >
                        Step {idx + 1}
                      </button>
                    ))}
                  </div>
                  <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)' }}>
                    {DELTA_STEPS[deltaStep].op} — {DELTA_STEPS[deltaStep].bytes}
                  </div>
                  <p style={{ margin: '0.3rem 0 0.5rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    {DELTA_STEPS[deltaStep].detail}
                  </p>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.74rem', padding: '0.45rem', borderRadius: 6, background: 'var(--bg-elevated)' }}>
                    {DELTA_STEPS[deltaStep].out}
                  </pre>
                </div>
              ) : (
                <div className="panel-box">
                  <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '0.55rem' }}>
                    {[
                      '1. Criss-Cross DAG',
                      '2. merge-recursive (Disk)',
                      '3. ORT Engine (In-Memory)',
                    ].map((lbl, idx) => (
                      <button
                        key={lbl}
                        type="button"
                        className={`step-btn ${ortStep === idx ? 'primary' : ''}`}
                        style={{ fontSize: '0.7rem', padding: '0.22rem 0.5rem' }}
                        onClick={() => setOrtStep(idx)}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {ortStep === 0 &&
                      'Branch A and Branch B each cross-merge earlier commits (A1←B0 and B1←A0). Now merging A2 and B2 yields TWO incomparable Lowest Common Ancestors (LCAs): A0 and B0!'}
                    {ortStep === 1 &&
                      'Legacy merge-recursive merges A0 and B0 recursively to build a virtual base—writing temporary tree/blob objects to .git/objects and touching index state repeatedly (slow O(files) per level).'}
                    {ortStep === 2 &&
                      'Modern ORT (Git 2.34+ default) resolves the virtual merge base purely in RAM using an in-memory tree representation, caches directory-rename maps in O(1), and writes the final index/worktree ONCE—delivering 10x–500x speedups.'}
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'bisect-reflog' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Interactive `git bisect run` (10 Commits)</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.28rem', marginBottom: '0.5rem' }}>
                  {BISECT_COMMITS.map((c) => {
                    const isMid = currentMid?.idx === c.idx;
                    const eliminated = c.idx < bisectLo || c.idx > bisectHi || skippedIdx.includes(c.idx);
                    return (
                      <span
                        key={c.sha}
                        className="mono"
                        style={{
                          fontSize: '0.68rem',
                          padding: '0.18rem 0.35rem',
                          borderRadius: 4,
                          opacity: eliminated ? 0.35 : 1,
                          border: `1px solid ${isMid ? 'var(--accent)' : 'var(--border)'}`,
                          background: isMid ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                          fontWeight: isMid ? 700 : 400,
                        }}
                      >
                        {c.sha}
                      </span>
                    );
                  })}
                </div>
                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', marginBottom: '0.45rem' }}>
                  <button
                    type="button"
                    className="step-btn primary"
                    disabled={bisectFound}
                    onClick={stepBisect}
                  >
                    Run Predicate on Midpoint ({currentMid?.sha ?? 'Done'})
                  </button>
                </div>
                <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  {bisectSteps.map((s, i) => (
                    <div key={i}>{s}</div>
                  ))}
                  {bisectFound && (
                    <div style={{ color: 'var(--ok)', fontWeight: 700, marginTop: '0.25rem' }}>
                      <CheckCircle2 size={12} style={{ verticalAlign: 'middle' }} /> First bad commit: c05a77 (fix build + off-by-one BUG)
                    </div>
                  )}
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Reflog Safety Net (`reset --hard` Recovery)</div>
                <div className="mono" style={{ fontSize: '0.72rem', marginBottom: '0.5rem' }}>
                  <div>HEAD@{0}: {!resetDone ? 'c09f50 (main) ci workflow' : 'c06c08 (main) reset: moving to HEAD~3'}</div>
                  {resetDone && (
                    <>
                      <div style={{ color: 'var(--warn)' }}>HEAD@{1}: c09f50 commit: ci workflow (UNREACHABLE from refs, kept 30–90d)</div>
                      <div style={{ color: 'var(--ok)', marginTop: '0.25rem' }}>
                        Recovery: git reset --hard HEAD@&#123;1&#125; (or git switch -c rescue c09f50)
                      </div>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  className={`step-btn ${resetDone ? '' : 'primary'}`}
                  onClick={() => setResetDone((v) => !v)}
                >
                  <AlertTriangle size={13} /> {resetDone ? 'Recover from Reflog (HEAD@{1})' : 'Simulate: git reset --hard HEAD~3'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
