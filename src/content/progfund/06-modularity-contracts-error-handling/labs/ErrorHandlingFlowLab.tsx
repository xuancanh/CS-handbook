import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertTriangle, CheckCircle2, ChevronRight, Play, RotateCcw, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type ErrorModel = 'codes' | 'exceptions' | 'result';
type FailStage = 'none' | 'open' | 'lock' | 'parse' | 'alloc';

interface TraceLine {
  label: string;
  detail: string;
  kind: 'acquire' | 'error' | 'cleanup' | 'leak' | 'ok';
  fileOpen: boolean;
  lockHeld: boolean;
  bufLive: boolean;
}

function buildTrace(model: ErrorModel, failAt: FailStage): TraceLine[] {
  const lines: TraceLine[] = [];
  let fileOpen = false;
  let lockHeld = false;
  let bufLive = false;

  if (failAt === 'open') {
    lines.push({
      label: 'open("cfg.toml") fails (ENOENT)',
      detail:
        model === 'codes'
          ? 'Returns -1 immediately; caller must check rc < 0 before reading fd.'
          : model === 'exceptions'
          ? 'Throws FileNotFoundError; frame unwinds directly to caller catch block.'
          : 'Returns Err(IoError::NotFound); ? operator short-circuits before any handle exists.',
      kind: 'error',
      fileOpen,
      lockHeld,
      bufLive,
    });
    lines.push({
      label: 'Exit cleanly',
      detail: 'No resources were acquired yet, so zero cleanup handlers run and zero resources leak.',
      kind: 'ok',
      fileOpen,
      lockHeld,
      bufLive,
    });
    return lines;
  }

  fileOpen = true;
  lines.push({
    label: 'Acquire fd = open("cfg.toml")',
    detail:
      model === 'result'
        ? 'Wrapped in File guard (Drop registered on stack frame).'
        : model === 'exceptions'
        ? 'Enters try/finally block for fd.'
        : 'Manual goto-cleanup label armed for fd.',
    kind: 'acquire',
    fileOpen,
    lockHeld,
    bufLive,
  });

  if (failAt === 'lock') {
    lines.push({
      label: 'lock_mutex() fails (busy / timeout)',
      detail:
        model === 'codes'
          ? 'Branches to cleanup_fd label (safe ONLY if programmer did not write raw return -1!).'
          : model === 'exceptions'
          ? 'Unwinds stack to finally { fd.close(); }.'
          : 'Returns Err(LockTimeout); compiler emits Drop(fd) automatically.',
      kind: 'error',
      fileOpen,
      lockHeld,
      bufLive,
    });
    fileOpen = false;
    lines.push({
      label: 'Cleanup: close(fd)',
      detail: 'File descriptor closed deterministically in reverse order of acquisition.',
      kind: 'cleanup',
      fileOpen,
      lockHeld,
      bufLive,
    });
    return lines;
  }

  lockHeld = true;
  lines.push({
    label: 'Acquire guard = mutex.lock()',
    detail: 'Critical section entered. Any early exit MUST release mutex before returning.',
    kind: 'acquire',
    fileOpen,
    lockHeld,
    bufLive,
  });

  if (failAt === 'parse') {
    lines.push({
      label: 'parse_header() fails (bad magic bytes)',
      detail:
        model === 'codes'
          ? 'Pitfall simulation: suppose a quick early "return -EINVAL" skipped goto cleanup_lock!'
          : model === 'exceptions'
          ? 'Throws ParseError. Stack unwinder searches enclosing finally/catch blocks.'
          : 'Returns Err(ParseError::BadMagic). ? runs LIFO Drop guards automatically.',
      kind: 'error',
      fileOpen,
      lockHeld,
      bufLive,
    });
    if (model === 'codes') {
      lines.push({
        label: 'LEAK! Forgot unlock + close',
        detail: 'Classic C early-return bug: mutex stays locked forever (deadlock!) and fd 7 leaks until EMFILE.',
        kind: 'leak',
        fileOpen,
        lockHeld,
        bufLive,
      });
    } else {
      lockHeld = false;
      lines.push({
        label: 'Cleanup (LIFO #1): mutex.unlock()',
        detail: 'Mutex released first (innermost acquired guard).',
        kind: 'cleanup',
        fileOpen,
        lockHeld,
        bufLive,
      });
      fileOpen = false;
      lines.push({
        label: 'Cleanup (LIFO #2): close(fd)',
        detail: 'File descriptor closed second (outermost guard).',
        kind: 'cleanup',
        fileOpen,
        lockHeld,
        bufLive,
      });
    }
    return lines;
  }

  bufLive = true;
  lines.push({
    label: 'Acquire buf = alloc(4096)',
    detail: 'Heap buffer allocated to hold decoded configuration payload.',
    kind: 'acquire',
    fileOpen,
    lockHeld,
    bufLive,
  });

  if (failAt === 'alloc') {
    lines.push({
      label: 'alloc / populate fails (OOM / truncated)',
      detail:
        model === 'codes'
          ? 'Jumps to goto cleanup_all in LIFO order: free(buf) → unlock(mutex) → close(fd).'
          : model === 'exceptions'
          ? 'OutOfMemoryError unwinds through nested finally blocks (or C++ destructors).'
          : 'Returns Err(AllocFailed); Drop runs in exact reverse declaration order.',
      kind: 'error',
      fileOpen,
      lockHeld,
      bufLive,
    });
  } else {
    lines.push({
      label: 'Commit config (happy path)',
      detail: 'All 4 stages succeeded. Normal exit still runs the exact same cleanup sequence!',
      kind: 'ok',
      fileOpen,
      lockHeld,
      bufLive,
    });
  }

  bufLive = false;
  lines.push({
    label: 'Cleanup (LIFO #1): free(buf)',
    detail: 'Innermost heap buffer reclaimed.',
    kind: 'cleanup',
    fileOpen,
    lockHeld,
    bufLive,
  });
  lockHeld = false;
  lines.push({
    label: 'Cleanup (LIFO #2): mutex.unlock()',
    detail: 'Lock released so peer threads can proceed.',
    kind: 'cleanup',
    fileOpen,
    lockHeld,
    bufLive,
  });
  fileOpen = false;
  lines.push({
    label: 'Cleanup (LIFO #3): close(fd)',
    detail: 'Outermost file descriptor closed. Frame returns cleanly with zero leaks.',
    kind: 'ok',
    fileOpen,
    lockHeld,
    bufLive,
  });

  return lines;
}

const MODEL_META: Record<ErrorModel, { name: string; tag: string }> = {
  codes: { name: 'Return Codes (C)', tag: 'Explicit · error-prone without discipline' },
  exceptions: { name: 'Exceptions (try/finally)', tag: 'Hidden edges · table-based unwind' },
  result: { name: 'Result<T, E> + Drop (Rust)', tag: 'Explicit in types · auto LIFO cleanup' },
};

export function ErrorHandlingFlowLab() {
  const { reducedMotion } = useSlidePlayback();
  const [model, setModel] = useState<ErrorModel>('result');
  const [failAt, setFailAt] = useState<FailStage>('parse');
  const [stepIdx, setStepIdx] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const trace = buildTrace(model, failAt);
  const safeIdx = Math.min(stepIdx, trace.length - 1);
  const current = trace[safeIdx];

  useEffect(() => {
    if (reducedMotion || !cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { y: 6, opacity: 0.72 },
      { y: 0, opacity: 1, duration: 0.2, ease: 'power2.out' }
    );
  }, [safeIdx, model, failAt, reducedMotion]);

  const setScenario = (m: ErrorModel, f: FailStage) => {
    setModel(m);
    setFailAt(f);
    setStepIdx(0);
  };

  return (
    <CustomLab
      title="Error Model & Deterministic Cleanup Tracer"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={safeIdx === 0}
            onClick={() => setStepIdx(0)}
          >
            <RotateCcw size={13} /> Reset
          </button>
          <button
            type="button"
            className="step-btn primary"
            disabled={safeIdx >= trace.length - 1}
            onClick={() => setStepIdx((i) => Math.min(trace.length - 1, i + 1))}
          >
            <ChevronRight size={13} /> Step ({safeIdx + 1}/{trace.length})
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.55rem' }}>
        {(Object.keys(MODEL_META) as ErrorModel[]).map((m) => (
          <button
            key={m}
            type="button"
            className={`step-btn ${model === m ? 'active' : ''}`}
            onClick={() => setScenario(m, failAt)}
          >
            {MODEL_META[m].name}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
        <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          Inject failure at:
        </span>
        {(['none', 'open', 'lock', 'parse', 'alloc'] as FailStage[]).map((f) => (
          <button
            key={f}
            type="button"
            className={`step-pill ${failAt === f ? 'active' : ''}`}
            onClick={() => setScenario(model, f)}
          >
            {f === 'none' ? 'Happy Path' : f}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
          gap: '0.85rem',
        }}
      >
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">
            Execution Trace · {MODEL_META[model].tag}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {trace.map((item, idx) => {
              const active = idx === safeIdx;
              const past = idx < safeIdx;
              const color =
                item.kind === 'leak' || item.kind === 'error'
                  ? 'var(--danger)'
                  : item.kind === 'cleanup'
                  ? 'var(--purple)'
                  : item.kind === 'ok'
                  ? 'var(--ok)'
                  : 'var(--accent)';
              return (
                <button
                  key={`${item.label}-${idx}`}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '0.45rem 0.62rem',
                    borderRadius: 6,
                    border: `1.5px solid ${active ? color : 'var(--border)'}`,
                    background: active ? 'var(--bg-elevated)' : 'var(--bg-subtle)',
                    opacity: past || active ? 1 : 0.48,
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    color: 'var(--text)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: active ? 700 : 550 }}>
                    <span className="mono" style={{ color, fontSize: '0.72rem' }}>
                      {idx + 1}.
                    </span>
                    <span>{item.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
          <div className="panel-box">
            <div className="panel-box-title">Live Resource Ownership State</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.45rem' }}>
              {[
                { name: 'fd (File)', held: current.fileOpen },
                { name: 'mutex', held: current.lockHeld },
                { name: 'buf (4KB)', held: current.bufLive },
              ].map((res) => {
                const leaked = current.kind === 'leak' && res.held;
                return (
                  <div
                    key={res.name}
                    style={{
                      padding: '0.5rem',
                      borderRadius: 6,
                      textAlign: 'center',
                      border: `1px solid ${
                        leaked
                          ? 'var(--danger-border)'
                          : res.held
                          ? 'var(--warn-border)'
                          : 'var(--ok-border)'
                      }`,
                      background: leaked
                        ? 'var(--danger-soft)'
                        : res.held
                        ? 'var(--warn-soft)'
                        : 'var(--ok-soft)',
                    }}
                  >
                    <div className="mono" style={{ fontSize: '0.72rem', fontWeight: 700 }}>
                      {res.name}
                    </div>
                    <div
                      style={{
                        fontSize: '0.7rem',
                        marginTop: '0.2rem',
                        color: leaked ? 'var(--danger)' : res.held ? 'var(--warn)' : 'var(--ok)',
                        fontWeight: 650,
                      }}
                    >
                      {leaked ? 'LEAKED' : res.held ? 'HELD' : 'FREE'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            ref={cardRef}
            className={`lab-banner ${
              current.kind === 'leak' || current.kind === 'error'
                ? 'lab-banner--danger'
                : current.kind === 'ok'
                ? 'lab-banner--ok'
                : current.kind === 'cleanup'
                ? 'lab-banner--warn'
                : ''
            }`}
            style={{ fontSize: '0.82rem' }}
          >
            {current.kind === 'leak' || current.kind === 'error' ? (
              <AlertTriangle size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
            ) : current.kind === 'ok' ? (
              <CheckCircle2 size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
            ) : current.kind === 'cleanup' ? (
              <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
            ) : (
              <Play size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
            )}
            <strong>{current.label}:</strong> {current.detail}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
