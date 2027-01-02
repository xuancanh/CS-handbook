import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Activity, Layers, Play, RotateCcw, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'framing' | 'eventloop';

const TCP_CHUNKS = [
  '{"id":1,"ok":tr',
  'ue}\n{"id":2,"ms',
  'g":"hi\\n"}\n{"id":3}\n',
];

interface LoopTask {
  id: string;
  label: string;
  totalMs: number;
  doneMs: number;
  blocked: boolean;
  tone: 'accent' | 'teal' | 'purple' | 'danger';
}

const TONE_HEX: Record<LoopTask['tone'], string> = {
  accent: 'var(--accent)',
  teal: 'var(--teal)',
  purple: 'var(--purple)',
  danger: 'var(--danger)',
};

export function BufferedIoEventLoopLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('framing');

  // Mode A: Buffering & framing
  const [bufSize, setBufSize] = useState<number>(16);
  const [chunkIdx, setChunkIdx] = useState<number>(0);
  const [remainder, setRemainder] = useState<string>('');
  const [frames, setFrames] = useState<string[]>([]);
  const [naiveBreakCount, setNaiveBreakCount] = useState<number>(0);

  // Mode B: Event loop
  const [blockingCpu, setBlockingCpu] = useState<boolean>(false);
  const [tick, setTick] = useState<number>(0);
  const [tasks, setTasks] = useState<LoopTask[]>([
    { id: 'reqA', label: 'GET /users (IO 100ms)', totalMs: 100, doneMs: 0, blocked: false, tone: 'accent' },
    { id: 'reqB', label: 'GET /orders (IO 80ms)', totalMs: 80, doneMs: 0, blocked: false, tone: 'teal' },
    { id: 'timer', label: 'Healthcheck timer (40ms)', totalMs: 40, doneMs: 0, blocked: false, tone: 'purple' },
  ]);
  const barWrapRef = useRef<HTMLDivElement>(null);

  const payloadBytes = 64 * 1024;
  const syscallCount = Math.ceil(payloadBytes / bufSize);

  useEffect(() => {
    if (reducedMotion || !barWrapRef.current) return;
    gsap.fromTo(
      barWrapRef.current.querySelectorAll('.io-bar-anim'),
      { opacity: 0.78 },
      { opacity: 1, duration: 0.2, ease: 'power2.out' }
    );
  }, [tick, chunkIdx, mode, reducedMotion]);

  const feedChunk = () => {
    if (chunkIdx >= TCP_CHUNKS.length) return;
    const chunk = TCP_CHUNKS[chunkIdx];
    const combined = remainder + chunk;
    const parts = combined.split('\n');
    const nextRemainder = parts.pop() ?? '';
    const naiveOk = chunk.startsWith('{') && chunk.endsWith('}\n');
    if (!naiveOk) setNaiveBreakCount((c) => c + 1);
    setFrames((prev) => [...prev, ...parts]);
    setRemainder(nextRemainder);
    setChunkIdx((i) => i + 1);
  };

  const resetFraming = () => {
    setChunkIdx(0);
    setRemainder('');
    setFrames([]);
    setNaiveBreakCount(0);
  };

  const resetLoop = (withBlock: boolean) => {
    setBlockingCpu(withBlock);
    setTick(0);
    setTasks([
      {
        id: 'reqA',
        label: withBlock ? 'GET /report (SYNC 120ms CPU block!)' : 'GET /users (IO 100ms)',
        totalMs: withBlock ? 120 : 100,
        doneMs: 0,
        blocked: withBlock,
        tone: withBlock ? 'danger' : 'accent',
      },
      { id: 'reqB', label: 'GET /orders (IO 80ms)', totalMs: 80, doneMs: 0, blocked: false, tone: 'teal' },
      { id: 'timer', label: 'Healthcheck timer (40ms)', totalMs: 40, doneMs: 0, blocked: false, tone: 'purple' },
    ]);
  };

  const stepLoop = () => {
    const dt = 40;
    setTick((t) => t + dt);
    setTasks((prev) => {
      const cpuStalled = blockingCpu && prev[0].doneMs < prev[0].totalMs;
      return prev.map((task, idx) => {
        if (task.doneMs >= task.totalMs) return task;
        if (cpuStalled && idx > 0) {
          // Single-threaded loop cannot run callbacks while reqA hogs the thread
          return task;
        }
        return { ...task, doneMs: Math.min(task.totalMs, task.doneMs + dt) };
      });
    });
  };

  return (
    <CustomLab
      title="Buffered I/O, Framing & Event Loop Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'framing' ? 'active' : ''}`}
            onClick={() => setMode('framing')}
          >
            <Layers size={13} /> Buffer &amp; Framing
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'eventloop' ? 'active' : ''}`}
            onClick={() => setMode('eventloop')}
          >
            <Activity size={13} /> Event Loop
          </button>
        </div>
      }
    >
      <div ref={barWrapRef}>
        {mode === 'framing' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">1. Syscall Cost for 64 KiB File</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.55rem' }}>
                {[1, 16, 256, 4096].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`step-pill ${bufSize === sz ? 'active' : ''}`}
                    onClick={() => setBufSize(sz)}
                  >
                    {sz >= 1024 ? `${sz / 1024} KiB` : `${sz} B`}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: '0.82rem', marginBottom: '0.4rem' }}>
                User buffer = <strong className="mono">{bufSize} B</strong> →{' '}
                <strong className="mono" style={{ color: syscallCount > 1000 ? 'var(--danger)' : 'var(--ok)' }}>
                  {syscallCount.toLocaleString()} read() syscalls
                </strong>
              </div>
              <div style={{ height: 12, borderRadius: 6, background: 'var(--bg-subtle)', overflow: 'hidden' }}>
                <div
                  className="io-bar-anim"
                  style={{
                    height: '100%',
                    width: `${Math.max(4, Math.min(100, (Math.log10(syscallCount) / Math.log10(65536)) * 100))}%`,
                    background: syscallCount > 1000 ? 'var(--danger)' : syscallCount > 100 ? 'var(--warn)' : 'var(--ok)',
                    transition: reducedMotion ? 'none' : 'width 0.25s ease',
                  }}
                />
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                Log scale. At ~0.3–1 us per syscall crossing, 65,536 unbuffered 1-byte reads waste tens of milliseconds on ring-0 overhead alone.
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">2. Partial TCP Read &amp; Newline Framing</div>
              <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.5rem' }}>
                <button
                  type="button"
                  className="step-btn primary"
                  disabled={chunkIdx >= TCP_CHUNKS.length}
                  onClick={feedChunk}
                >
                  <Play size={13} /> Feed Chunk ({chunkIdx}/{TCP_CHUNKS.length})
                </button>
                <button type="button" className="step-btn" onClick={resetFraming}>
                  <RotateCcw size={13} /> Reset
                </button>
              </div>
              <div className="mono" style={{ fontSize: '0.73rem', marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>
                Carry buffer: {JSON.stringify(remainder || '(empty)')}
              </div>
              <div style={{ fontSize: '0.75rem', marginBottom: '0.35rem', color: naiveBreakCount > 0 ? 'var(--danger)' : 'var(--text-muted)' }}>
                Naive JSON.parse(chunk) failures: <strong>{naiveBreakCount}</strong>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {frames.length === 0 ? (
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-faint)' }}>
                    No complete frames emitted yet. Click Feed Chunk!
                  </div>
                ) : (
                  frames.map((f, i) => (
                    <div
                      key={`${f}-${i}`}
                      className="mono io-bar-anim"
                      style={{
                        fontSize: '0.72rem',
                        padding: '0.22rem 0.45rem',
                        borderRadius: 4,
                        background: 'var(--ok-soft)',
                        border: '1px solid var(--ok-border)',
                        color: 'var(--ok)',
                      }}
                    >
                      Frame #{i + 1}: {f}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem', marginBottom: '0.7rem' }}>
              <button
                type="button"
                className={`step-btn ${!blockingCpu ? 'active' : ''}`}
                onClick={() => resetLoop(false)}
              >
                <Zap size={13} /> Non-Blocking async/await
              </button>
              <button
                type="button"
                className={`step-btn ${blockingCpu ? 'danger-active' : ''}`}
                onClick={() => resetLoop(true)}
              >
                Blocking Call (Stalls Loop)
              </button>
              <button type="button" className="step-btn primary" onClick={stepLoop}>
                Advance +40 ms (t = {tick} ms)
              </button>
              <button type="button" className="step-btn" onClick={() => resetLoop(blockingCpu)}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">
                Single-Threaded Event Loop Timeline (t = {tick} ms)
              </div>
              {tasks.map((task) => {
                const pct = Math.round((task.doneMs / task.totalMs) * 100);
                const done = pct >= 100;
                return (
                  <div key={task.id} className="io-bar-anim">
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.79rem', marginBottom: '0.18rem' }}>
                      <span style={{ fontWeight: 600 }}>{task.label}</span>
                      <span className="mono" style={{ color: done ? 'var(--ok)' : 'var(--text-muted)' }}>
                        {done ? 'DONE' : `${task.doneMs}/${task.totalMs} ms`}
                      </span>
                    </div>
                    <div style={{ height: 11, borderRadius: 6, background: 'var(--bg-subtle)', overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${Math.max(0, pct)}%`,
                          background: done ? 'var(--ok)' : TONE_HEX[task.tone],
                          transition: reducedMotion ? 'none' : 'width 0.25s ease',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
              <div
                className={`lab-banner ${blockingCpu && tasks[0].doneMs < tasks[0].totalMs && tick > 0 ? 'lab-banner--danger' : 'lab-banner--ok'}`}
                style={{ fontSize: '0.8rem', marginTop: '0.2rem' }}
              >
                {blockingCpu
                  ? tasks[0].doneMs < tasks[0].totalMs
                    ? `Head-of-line stall! While GET /report blocks the thread for 120 ms, the 40 ms healthcheck timer and GET /orders cannot execute a single line of code.`
                    : `Block cleared at t=120 ms; queued callbacks finally begin draining — healthcheck p99 blew past 160 ms!`
                  : `All three tasks overlap on OS readiness (epoll/kqueue). At t=120 ms, both HTTP requests AND the 40 ms healthcheck have completed on ONE thread.`}
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
