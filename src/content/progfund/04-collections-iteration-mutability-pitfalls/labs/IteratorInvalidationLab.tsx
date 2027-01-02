import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertTriangle, CheckCircle2, Hash, Layers, ListX, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'slice' | 'iter' | 'hash';

function toyHash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) & 0xffff;
  }
  return h;
}

export function IteratorInvalidationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('slice');
  const stageRef = useRef<HTMLDivElement>(null);

  // Slice aliasing tab
  const [backing, setBacking] = useState<number[]>([10, 20, 30, 40]);
  const [sliceBuf, setSliceBuf] = useState<number[] | null>(null); // null => shares backing[1..]
  const [sliceLen, setSliceLen] = useState(2);
  const [sliceMsg, setSliceMsg] = useState('Slice s = arr[1:3] shares the backing buffer with arr! Cap of s is 3.');

  const sliceDetached = sliceBuf !== null;
  const displayedSlice = sliceDetached ? sliceBuf : backing.slice(1, 1 + sliceLen);

  // Iterator invalidation tab
  const [iterMode, setIterMode] = useState<'forward_bug' | 'safe_filter'>('forward_bug');
  const [iterStep, setIterStep] = useState(0);

  const forwardSteps = [
    { arr: ['A', 'B', 'B', 'C', 'D'], idx: 0, note: 'Start: i = 0 ("A"). Not "B", advance i → 1.', bad: false },
    { arr: ['A', 'B', 'B', 'C', 'D'], idx: 1, note: 'i = 1 ("B")! Remove arr[1]; remaining elements shift LEFT!', bad: false },
    { arr: ['A', 'B', 'C', 'D'], idx: 2, note: 'BUG! i++ jumps to index 2 ("C"), SKIPPING the second "B" now sitting at index 1!', bad: true },
    { arr: ['A', 'B', 'C', 'D'], idx: 3, note: 'Done: leftover "B" survived because removal shifted indices mid-iteration!', bad: true },
  ];
  const safeSteps = [
    { arr: ['A', 'B', 'B', 'C', 'D'], idx: 4, note: 'Safe reverse scan starts at end: i = 4 ("D").', bad: false },
    { arr: ['A', 'B', 'B', 'C', 'D'], idx: 2, note: 'i = 2 ("B"): remove index 2. Elements to the RIGHT shift, visited untouched.', bad: false },
    { arr: ['A', 'B', 'C', 'D'], idx: 1, note: 'i = 1 ("B"): remove index 1 cleanly! No element skipped.', bad: false },
    { arr: ['A', 'C', 'D'], idx: -1, note: 'Done: every "B" removed reliably → ["A", "C", "D"].', bad: false },
  ];
  const iterTrace = iterMode === 'forward_bug' ? forwardSteps : safeSteps;
  const curIter = iterTrace[Math.min(iterStep, iterTrace.length - 1)] ?? iterTrace[0];

  // Mutable hash key tab
  const [keyName, setKeyName] = useState('alice');
  const [insertedBucket] = useState(() => toyHash('alice') % 4);
  const [lookupResult, setLookupResult] = useState<string>('Not queried yet — try mutating the key first!');

  const currentBucket = toyHash(keyName) % 4;
  const corrupted = currentBucket !== insertedBucket;

  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.72, y: 5 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out', overwrite: 'auto' }
    );
  }, [tab, reducedMotion]);

  const resetAll = () => {
    setBacking([10, 20, 30, 40]);
    setSliceBuf(null);
    setSliceLen(2);
    setSliceMsg('Slice s = arr[1:3] shares the backing buffer with arr! Cap of s is 3.');
    setIterMode('forward_bug');
    setIterStep(0);
    setKeyName('alice');
    setLookupResult('Not queried yet — try mutating the key first!');
  };

  return (
    <CustomLab
      title="Slice Aliasing, Iterator Invalidation & Hash-Key Corruption Lab"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetAll}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="step-pills">
        <button type="button" className={`step-pill ${tab === 'slice' ? 'active' : ''}`} onClick={() => setTab('slice')}>
          <Layers size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
          1. Slice Aliasing &amp; Realloc
        </button>
        <button type="button" className={`step-pill ${tab === 'iter' ? 'active' : ''}`} onClick={() => setTab('iter')}>
          <ListX size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
          2. Delete-During-Loop Bug
        </button>
        <button type="button" className={`step-pill ${tab === 'hash' ? 'active' : ''}`} onClick={() => setTab('hash')}>
          <Hash size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
          3. Mutable Hash Key
        </button>
      </div>

      <div ref={stageRef}>
        {tab === 'slice' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={`lab-banner ${sliceDetached ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
              <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>{sliceMsg}</span>
              <div className="prim-controls">
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => {
                    if (!sliceDetached) {
                      const next = [...backing];
                      next[1] = 99;
                      setBacking(next);
                      setSliceMsg('s[0] = 99 ALSO overwrote arr[1] because s shares arr’s backing array!');
                    } else if (sliceBuf) {
                      const next = [...sliceBuf];
                      next[0] = 99;
                      setSliceBuf(next);
                      setSliceMsg('s[0] = 99 changed ONLY s because s detached into its own buffer!');
                    }
                  }}
                >
                  s[0] = 99
                </button>
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => {
                    if (!sliceDetached && sliceLen < 3) {
                      const next = [...backing];
                      next[1 + sliceLen] = 50;
                      setBacking(next);
                      setSliceLen(sliceLen + 1);
                      setSliceMsg('append(s, 50) fit inside cap=3 — it SILENTLY OVERWROTE arr[3]!');
                    } else {
                      const copy = sliceDetached && sliceBuf ? [...sliceBuf, 60] : [...backing.slice(1, 1 + sliceLen), 60];
                      setSliceBuf(copy);
                      setSliceLen(copy.length);
                      setSliceMsg('append(s, 60) exceeded cap=3 → ALLOCATED new buffer! s is now DETACHED from arr.');
                    }
                  }}
                >
                  append(s, next)
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <p className="panel-box-title">Backing Array: arr (cap 4)</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.35rem' }}>
                  {backing.map((v, i) => (
                    <div
                      key={i}
                      style={{
                        padding: '0.45rem 0.2rem',
                        textAlign: 'center',
                        borderRadius: 6,
                        border: `1.5px solid ${!sliceDetached && i >= 1 && i < 1 + sliceLen ? 'var(--accent)' : 'var(--border)'}`,
                        background: !sliceDetached && i >= 1 && i < 1 + sliceLen ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      }}
                    >
                      <div style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>arr[{i}]</div>
                      <div className="mono" style={{ fontSize: '0.95rem', fontWeight: 700 }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel-box">
                <p className="panel-box-title">
                  Slice s ({sliceDetached ? 'DETACHED heap copy' : 'SHARED view of arr[1..]'})
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {displayedSlice.map((v, i) => (
                    <div
                      key={i}
                      style={{
                        minWidth: 56,
                        padding: '0.45rem 0.4rem',
                        textAlign: 'center',
                        borderRadius: 6,
                        border: `1.5px solid ${sliceDetached ? 'var(--warn)' : 'var(--accent)'}`,
                        background: sliceDetached ? 'var(--warn-soft)' : 'var(--accent-soft)',
                      }}
                    >
                      <div style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>s[{i}]</div>
                      <div className="mono" style={{ fontSize: '0.95rem', fontWeight: 700 }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'iter' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={`lab-banner ${curIter.bad ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', fontWeight: 650 }}>
                {curIter.bad ? <AlertTriangle size={15} style={{ color: 'var(--danger)' }} /> : <CheckCircle2 size={15} style={{ color: 'var(--ok)' }} />}
                <span>{curIter.note}</span>
              </div>
              <div className="prim-controls">
                <button type="button" className={`step-btn ${iterMode === 'forward_bug' ? 'danger-active' : ''}`} onClick={() => { setIterMode('forward_bug'); setIterStep(0); }}>
                  Forward i++ (Bug)
                </button>
                <button type="button" className={`step-btn ${iterMode === 'safe_filter' ? 'active' : ''}`} onClick={() => { setIterMode('safe_filter'); setIterStep(0); }}>
                  Reverse / Safe
                </button>
                <button type="button" className="step-btn" disabled={iterStep === 0} onClick={() => setIterStep((s) => Math.max(0, s - 1))}>
                  Prev
                </button>
                <button type="button" className="step-btn primary" disabled={iterStep >= iterTrace.length - 1} onClick={() => setIterStep((s) => Math.min(iterTrace.length - 1, s + 1))}>
                  Step
                </button>
              </div>
            </div>

            <div className="panel-box">
              <p className="panel-box-title">Array Elements (Goal: Remove every &quot;B&quot;)</p>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                {curIter.arr.map((item, i) => {
                  const active = i === curIter.idx;
                  const isB = item === 'B';
                  return (
                    <div
                      key={`${item}-${i}`}
                      style={{
                        width: 68,
                        padding: '0.55rem 0.25rem',
                        textAlign: 'center',
                        borderRadius: 7,
                        border: `2px solid ${active ? 'var(--accent)' : isB ? 'var(--danger-border)' : 'var(--border)'}`,
                        background: active ? 'var(--accent-soft)' : isB ? 'var(--danger-soft)' : 'var(--bg-subtle)',
                      }}
                    >
                      <div style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>[{i}] {active ? '← i' : ''}</div>
                      <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700 }}>{item}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab === 'hash' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={`lab-banner ${corrupted ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
              <span style={{ fontSize: '0.84rem', fontWeight: 650 }}>
                {corrupted
                  ? `GHOST ENTRY! Stored in bucket #${insertedBucket}, but current key "${keyName}" hashes to bucket #${currentBucket}!`
                  : `Healthy: key "${keyName}" hashes to bucket #${insertedBucket}, where it lives.`}
              </span>
              <div className="prim-controls">
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => {
                    setKeyName(keyName === 'alice' ? 'admin' : 'alice');
                    setLookupResult('Key mutated in place! Now click map.get(key).');
                  }}
                >
                  {keyName === 'alice' ? 'Mutate key.name = "admin"' : 'Restore key.name = "alice"'}
                </button>
                <button
                  type="button"
                  className="step-btn primary"
                  onClick={() => {
                    setLookupResult(
                      corrupted
                        ? `map.get(key) probed bucket #${currentBucket} → NOT FOUND! (Even though key is still in bucket #${insertedBucket}!)`
                        : `map.get(key) probed bucket #${currentBucket} → FOUND { name: "${keyName}" }`
                    );
                  }}
                >
                  map.get(key)
                </button>
              </div>
            </div>

            <div className="lab-grid-4">
              {[0, 1, 2, 3].map((b) => {
                const holdsEntry = b === insertedBucket;
                const probedNow = b === currentBucket;
                return (
                  <div
                    key={b}
                    className="panel-box"
                    style={{
                      borderColor: probedNow && corrupted ? 'var(--danger)' : holdsEntry ? 'var(--ok)' : undefined,
                      background: probedNow && corrupted ? 'var(--danger-soft)' : holdsEntry ? 'var(--ok-soft)' : undefined,
                    }}
                  >
                    <p className="panel-box-title">Bucket #{b}</p>
                    <div className="mono" style={{ fontSize: '0.8rem', minHeight: 34 }}>
                      {holdsEntry ? `{ name: "${keyName}" }` : 'empty'}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      {probedNow ? '← lookup probes here' : ''}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <strong>Last lookup:</strong> {lookupResult}
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
