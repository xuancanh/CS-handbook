import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Plus, Minus, RotateCcw, Edit3 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'bankers-queue' | 'zipper';

interface QueueState {
  front: number[];
  rear: number[];
  nextVal: number;
  credits: number;
  totalRotations: number;
  lastOp: string;
}

interface ZipperState {
  left: number[]; // reversed prefix (top of left = head of array)
  focus: number;
  right: number[];
  lastOp: string;
  editCount: number;
}

const INITIAL_QUEUE: QueueState = {
  front: [10, 20],
  rear: [30],
  nextVal: 40,
  credits: 1,
  totalRotations: 0,
  lastOp: 'Initial invariant: lenF (2) >= lenR (1). Ready for O(1) amortized ops.',
};

const INITIAL_ZIPPER: ZipperState = {
  left: [2, 1], // represents [1, 2] to the left of focus
  focus: 3,
  right: [4, 5],
  lastOp: 'Focus sits on 3. Moving left/right shifts one cons cell in O(1).',
  editCount: 0,
};

function checkRotate(q: QueueState): QueueState {
  if (q.rear.length <= q.front.length) {
    return q;
  }
  const rotated = [...q.front, ...[...q.rear].reverse()];
  return {
    ...q,
    front: rotated,
    rear: [],
    credits: Math.max(0, q.credits - q.front.length),
    totalRotations: q.totalRotations + 1,
    lastOp: `${q.lastOp}  --> ROTATED! lenR > lenF triggered lazy front ++ reverse(rear) (length ${rotated.length}).`,
  };
}

export function BankersQueueZipperLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('bankers-queue');
  const [q, setQ] = useState<QueueState>(INITIAL_QUEUE);
  const [z, setZ] = useState<ZipperState>(INITIAL_ZIPPER);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    gsap.fromTo(
      stageRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out', clearProps: 'transform' }
    );
  }, [mode, q, z, reducedMotion]);

  const enqueue = () => {
    setQ((prev) =>
      checkRotate({
        ...prev,
        rear: [prev.nextVal, ...prev.rear],
        nextVal: prev.nextVal + 10,
        credits: prev.credits + 1,
        lastOp: `snoc(${prev.nextVal}): prepended to rear in O(1), banked +1 credit.`,
      })
    );
  };

  const dequeue = () => {
    setQ((prev) => {
      if (prev.front.length === 0) {
        return { ...prev, lastOp: 'Queue is empty — nothing to dequeue.' };
      }
      const [head, ...rest] = prev.front;
      return checkRotate({
        ...prev,
        front: rest,
        credits: Math.max(0, prev.credits - 1),
        lastOp: `tail(): popped ${head} from front stream in O(1).`,
      });
    });
  };

  const moveLeft = () => {
    setZ((prev) => {
      if (prev.left.length === 0) return { ...prev, lastOp: 'Already at leftmost element.' };
      const [newFocus, ...restLeft] = prev.left;
      return {
        ...prev,
        left: restLeft,
        focus: newFocus,
        right: [prev.focus, ...prev.right],
        lastOp: `moveLeft: pushed ${prev.focus} onto right, focused ${newFocus} in O(1).`,
      };
    });
  };

  const moveRight = () => {
    setZ((prev) => {
      if (prev.right.length === 0) return { ...prev, lastOp: 'Already at rightmost element.' };
      const [newFocus, ...restRight] = prev.right;
      return {
        ...prev,
        left: [prev.focus, ...prev.left],
        focus: newFocus,
        right: restRight,
        lastOp: `moveRight: pushed ${prev.focus} onto left (reversed), focused ${newFocus} in O(1).`,
      };
    });
  };

  const bumpFocus = () => {
    setZ((prev) => ({
      ...prev,
      focus: prev.focus + 10,
      editCount: prev.editCount + 1,
      lastOp: `update(+10): allocated 1 new focus cell (${prev.focus} -> ${prev.focus + 10}); left & right tails stay 100% shared.`,
    }));
  };

  const invariantOk = q.front.length >= q.rear.length;

  return (
    <CustomLab
      title="Okasaki Banker's Queue & Huet Zipper Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className={`step-btn ${mode === 'bankers-queue' ? 'active' : ''}`}
            onClick={() => setMode('bankers-queue')}
          >
            Banker&apos;s Queue
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'zipper' ? 'active' : ''}`}
            onClick={() => setMode('zipper')}
          >
            Huet List Zipper
          </button>
        </div>
      }
    >
      <div style={{ padding: 14, display: 'grid', gap: 12 }}>
        {mode === 'bankers-queue' && (
          <>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="step-btn" onClick={enqueue}>
                <Plus size={13} /> Enqueue {q.nextVal}
              </button>
              <button type="button" className="step-btn" onClick={dequeue} disabled={q.front.length === 0}>
                <Minus size={13} /> Dequeue
              </button>
              <button type="button" className="step-btn" onClick={() => setQ(INITIAL_QUEUE)}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div ref={stageRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <div style={{ border: '1px solid var(--accent-border)', background: 'var(--accent-soft)', borderRadius: 8, padding: 10, minWidth: 0 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent)' }}>
                  front stream (lenF = {q.front.length}) — head is next out
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                  {q.front.length === 0 ? (
                    <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>[ empty ]</span>
                  ) : (
                    q.front.map((v, i) => (
                      <span
                        key={`${v}-${i}`}
                        style={{
                          padding: '4px 9px',
                          borderRadius: 6,
                          background: 'var(--bg-elevated)',
                          border: `1px solid ${i === 0 ? 'var(--accent)' : 'var(--border-strong)'}`,
                          fontFamily: 'var(--font-mono)',
                          fontSize: 12.5,
                          fontWeight: i === 0 ? 700 : 500,
                        }}
                      >
                        {v}
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div style={{ border: '1px solid var(--purple-border)', background: 'var(--purple-soft)', borderRadius: 8, padding: 10, minWidth: 0 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--purple)' }}>
                  rear list REVERSED (lenR = {q.rear.length}) — head is newest
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                  {q.rear.length === 0 ? (
                    <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>[ empty ]</span>
                  ) : (
                    q.rear.map((v, i) => (
                      <span
                        key={`${v}-${i}`}
                        style={{
                          padding: '4px 9px',
                          borderRadius: 6,
                          background: 'var(--bg-elevated)',
                          border: `1px solid ${i === 0 ? 'var(--purple)' : 'var(--border-strong)'}`,
                          fontFamily: 'var(--font-mono)',
                          fontSize: 12.5,
                          fontWeight: i === 0 ? 700 : 500,
                        }}
                      >
                        {v}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 12, fontFamily: 'var(--font-mono)' }}>
              <span style={{ color: invariantOk ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                Invariant lenF ≥ lenR: {q.front.length} ≥ {q.rear.length} ({invariantOk ? 'OK' : 'ROTATING'})
              </span>
              <span style={{ color: 'var(--text-secondary)' }}>Banked credits: {q.credits}</span>
              <span style={{ color: 'var(--text-secondary)' }}>Rotations fired: {q.totalRotations}</span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', background: 'var(--bg-subtle)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 10px' }}>
              {q.lastOp}
            </div>
          </>
        )}

        {mode === 'zipper' && (
          <>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="step-btn" onClick={moveLeft} disabled={z.left.length === 0}>
                <ArrowLeft size={13} /> Move Left
              </button>
              <button type="button" className="step-btn" onClick={moveRight} disabled={z.right.length === 0}>
                Move Right <ArrowRight size={13} />
              </button>
              <button type="button" className="step-btn" onClick={bumpFocus}>
                <Edit3 size={13} /> Focus +10
              </button>
              <button type="button" className="step-btn" onClick={() => setZ(INITIAL_ZIPPER)}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div ref={stageRef} style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 10, alignItems: 'center' }}>
              <div style={{ border: '1px solid var(--border)', background: 'var(--bg-subtle)', borderRadius: 8, padding: 10, minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-faint)' }}>
                  left (reversed breadcrumbs, shared)
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
                  {z.left.length === 0 ? (
                    <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>[]</span>
                  ) : (
                    z.left.map((v, i) => (
                      <span
                        key={`${v}-${i}`}
                        style={{
                          padding: '4px 8px',
                          borderRadius: 6,
                          background: 'var(--bg-elevated)',
                          border: '1px solid var(--border-strong)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: 12,
                        }}
                      >
                        {v}
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div
                style={{
                  border: '2px solid var(--ok)',
                  background: 'var(--ok-soft)',
                  borderRadius: 10,
                  padding: '10px 16px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--ok)' }}>FOCUS</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 800, color: 'var(--text)' }}>
                  {z.focus}
                </div>
              </div>

              <div style={{ border: '1px solid var(--border)', background: 'var(--bg-subtle)', borderRadius: 8, padding: 10, minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-faint)' }}>
                  right (normal suffix, shared)
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
                  {z.right.length === 0 ? (
                    <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>[]</span>
                  ) : (
                    z.right.map((v, i) => (
                      <span
                        key={`${v}-${i}`}
                        style={{
                          padding: '4px 8px',
                          borderRadius: 6,
                          background: 'var(--bg-elevated)',
                          border: '1px solid var(--border-strong)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: 12,
                        }}
                      >
                        {v}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
              Logical list: [{[...[...z.left].reverse(), z.focus, ...z.right].join(', ')}] &nbsp;|&nbsp; Cells mutated in place: 0 &nbsp;|&nbsp; Edits: {z.editCount}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', background: 'var(--bg-subtle)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 10px' }}>
              {z.lastOp}
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
