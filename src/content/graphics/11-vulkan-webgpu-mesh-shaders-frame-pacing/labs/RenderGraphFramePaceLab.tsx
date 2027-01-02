import { useMemo, useState } from 'react';
import { RotateCcw, Gauge, Workflow } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'rendergraph' | 'framepace';

interface PassDef {
  id: string;
  label: string;
  start: number;
  end: number;
  vramMB: number;
  resource: string;
  color: string;
  barrier: string;
}

const PASSES: PassDef[] = [
  { id: 'shadow', label: 'Shadow Map', start: 0, end: 1, vramMB: 32, resource: 'CSM_D32F', color: 'var(--warn)', barrier: 'DEPTH_ATTACH → SHADER_READ' },
  { id: 'gbuf', label: 'G-Buffer', start: 1, end: 2, vramMB: 96, resource: 'GBuf_MRT', color: 'var(--accent)', barrier: 'COLOR_ATTACH → SHADER_READ' },
  { id: 'ssao', label: 'GTAO', start: 2, end: 3, vramMB: 24, resource: 'AO_R8', color: 'var(--teal)', barrier: 'STORAGE_WRITE → SHADER_READ' },
  { id: 'light', label: 'Lighting', start: 3, end: 4, vramMB: 48, resource: 'HDR_RGBA16F', color: 'var(--purple)', barrier: 'STORAGE_WRITE → SHADER_READ' },
  { id: 'bloom', label: 'Bloom Mips', start: 4, end: 5, vramMB: 36, resource: 'Bloom_Chain', color: 'var(--ok)', barrier: 'GENERAL → FRAG_READ' },
];

type Upscaler = 'native' | 'quality' | 'perf' | 'fg';

export function RenderGraphFramePaceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('rendergraph');

  // Render Graph aliasing toggles
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    shadow: true,
    gbuf: true,
    ssao: true,
    light: true,
    bloom: true,
  });

  // Frame pacing controls
  const [targetHz, setTargetHz] = useState<60 | 120 | 144>(60);
  const [upscaler, setUpscaler] = useState<Upscaler>('quality');
  const [spikeMs, setSpikeMs] = useState(0);
  const [vsync, setVsync] = useState(true);

  const activePasses = useMemo(() => PASSES.filter((p) => enabled[p.id]), [enabled]);
  const naiveVram = useMemo(() => activePasses.reduce((s, p) => s + p.vramMB, 0), [activePasses]);

  // Transient aliasing: peak VRAM equals max simultaneously live resource size!
  // Model: Shadow lives until Lighting (0..4); G-Buf lives 1..4; SSAO lives 2..4; HDR lives 3..5; Bloom lives 4..5
  const liveAt = (t: number) => {
    let mb = 0;
    if (enabled.shadow && t >= 0 && t <= 3) mb += 32;
    if (enabled.gbuf && t >= 1 && t <= 3) mb += 96;
    if (enabled.ssao && t >= 2 && t <= 3) mb += 24;
    if (enabled.light && t >= 3 && t <= 4) mb += 48;
    if (enabled.bloom && t >= 4 && t <= 4) mb += 36;
    return mb;
  };
  const aliasedVram = Math.max(0, ...[0, 1, 2, 3, 4].map(liveAt));
  const savedPct = naiveVram > 0 ? ((naiveVram - aliasedVram) / naiveVram) * 100 : 0;

  // Frame pacing calculations (4K output baseline = 19.5 ms native GPU)
  const budgetMs = 1000 / targetHz;
  const upscalerMeta =
    upscaler === 'native'
      ? { label: 'Native 4K', renderPct: 100, gpuMs: 19.5, latencyMs: 28 }
      : upscaler === 'quality'
        ? { label: 'DLSS/FSR Quality (1440p→4K)', renderPct: 44, gpuMs: 11.4, latencyMs: 21 }
        : upscaler === 'perf'
          ? { label: 'DLSS/FSR Perf (1080p→4K)', renderPct: 25, gpuMs: 8.6, latencyMs: 18 }
          : { label: 'Perf + 2× Frame Gen', renderPct: 25, gpuMs: 9.8, latencyMs: 31 };

  const totalGpuMs = upscalerMeta.gpuMs + spikeMs;
  const effectiveFrameMs = vsync
    ? Math.ceil(totalGpuMs / budgetMs) * budgetMs
    : totalGpuMs;
  const displayedFps = upscaler === 'fg' ? (1000 / effectiveFrameMs) * 2 : 1000 / effectiveFrameMs;
  const missedVsync = vsync && totalGpuMs > budgetMs;

  const transitionStyle = reducedMotion ? 'none' : 'all 180ms ease';

  return (
    <CustomLab
      title="Render Graph Aliasing & Frame-Pacing Budget Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${mode === 'rendergraph' ? 'primary' : ''}`}
            onClick={() => setMode('rendergraph')}
          >
            <Workflow size={13} /> Render Graph
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'framepace' ? 'primary' : ''}`}
            onClick={() => setMode('framepace')}
          >
            <Gauge size={13} /> Frame Pacing
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setEnabled({ shadow: true, gbuf: true, ssao: true, light: true, bloom: true });
              setTargetHz(60);
              setUpscaler('quality');
              setSpikeMs(0);
              setVsync(true);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {mode === 'rendergraph' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="lab-banner lab-banner--ok">
            <span>
              Naive static VRAM: <strong>{naiveVram} MB</strong> → Transient aliased heap peak:{' '}
              <strong>{aliasedVram} MB</strong> ({savedPct.toFixed(0)}% saved! Auto-generated barriers:{' '}
              <strong>{Math.max(0, activePasses.length - 1)}</strong>)
            </span>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {PASSES.map((p) => (
              <label
                key={p.id}
                style={{
                  fontSize: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '4px 10px',
                  borderRadius: 6,
                  border: '1px solid var(--border)',
                  background: enabled[p.id] ? 'var(--bg-elevated)' : 'var(--bg-subtle)',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={enabled[p.id]}
                  onChange={(e) => setEnabled((prev) => ({ ...prev, [p.id]: e.target.checked }))}
                />
                <span style={{ fontWeight: 600, color: p.color }}>{p.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)' }}>{p.vramMB}MB</span>
              </label>
            ))}
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Transient Resource Lifetimes &amp; Inserted Vulkan Barriers</div>
            {activePasses.map((p, idx) => (
              <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '125px 1fr 195px', gap: 8, alignItems: 'center', marginBottom: 8, fontSize: 11.2 }}>
                <span style={{ fontWeight: 700, color: p.color }}>{p.resource}</span>
                <div style={{ height: 18, background: 'var(--bg-code)', borderRadius: 4, position: 'relative', border: '1px solid var(--border)' }}>
                  <div
                    style={{
                      position: 'absolute',
                      left: `${(p.start / 5) * 100}%`,
                      width: `${(((p.id === 'shadow' ? 4 : p.id === 'gbuf' || p.id === 'ssao' ? 4 : 5) - p.start) / 5) * 100}%`,
                      height: '100%',
                      background: p.color,
                      borderRadius: 3,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontSize: 9.5,
                      fontWeight: 700,
                      transition: transitionStyle,
                    }}
                  >
                    {p.vramMB} MB
                  </div>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.6, color: 'var(--text-muted)' }}>
                  {idx > 0 ? p.barrier : 'CLEAR / INITIAL'}
                </span>
              </div>
            ))}
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
              After <strong>Lighting</strong> finishes reading G-Buffer + CSM + GTAO, the Render Graph immediately
              reuses those exact VRAM pages for <strong>Bloom</strong>—zero redundant allocations!
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className={`lab-banner ${missedVsync ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <span>
              VSync Budget ({targetHz} Hz): <strong>{budgetMs.toFixed(2)} ms</strong> | GPU time:{' '}
              <strong>{totalGpuMs.toFixed(1)} ms</strong> | Effective pace:{' '}
              <strong>{effectiveFrameMs.toFixed(1)} ms ({displayedFps.toFixed(0)} FPS)</strong>
              {missedVsync ? ' — MISSED VSYNC! Halved refresh cliff!' : ' — Locked smooth cadence'}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Display &amp; Upscaler Controls (4K Output)</div>
              <div style={{ display: 'grid', gap: 8, fontSize: 12 }}>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span>Refresh:</span>
                  {([60, 120, 144] as const).map((hz) => (
                    <button key={hz} type="button" className={`step-btn ${targetHz === hz ? 'active' : ''}`} onClick={() => setTargetHz(hz)}>
                      {hz} Hz
                    </button>
                  ))}
                  <label style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 6 }}>
                    <input type="checkbox" checked={vsync} onChange={(e) => setVsync(e.target.checked)} /> VSync
                  </label>
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {([
                    ['native', 'Native 4K'],
                    ['quality', 'Quality (1440p)'],
                    ['perf', 'Perf (1080p)'],
                    ['fg', 'Perf + 2× FG'],
                  ] as [Upscaler, string][]).map(([id, lbl]) => (
                    <button key={id} type="button" className={`step-btn ${upscaler === id ? 'active' : ''}`} onClick={() => setUpscaler(id)}>
                      {lbl}
                    </button>
                  ))}
                </div>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span>Inject Shader Compile / Particle Spike: <strong>+{spikeMs.toFixed(1)} ms</strong></span>
                  <input type="range" min={0} max={120} value={Math.round(spikeMs * 10)} onChange={(e) => setSpikeMs(Number(e.target.value) / 10)} />
                </label>
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Frame Budget Bar &amp; Latency</div>
              <div style={{ fontSize: 11.5, marginBottom: 6 }}>
                <strong>{upscalerMeta.label}</strong> — Internal pixels: <code>{upscalerMeta.renderPct}%</code> |
                Est. input latency: <code>{upscalerMeta.latencyMs + (missedVsync ? 16 : 0)} ms</code>
              </div>
              <div style={{ position: 'relative', height: 28, background: 'var(--bg-muted)', borderRadius: 6, overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${Math.min(100, (totalGpuMs / (budgetMs * 2)) * 100)}%`,
                    height: '100%',
                    background: missedVsync ? 'var(--danger)' : 'var(--ok)',
                    transition: transitionStyle,
                  }}
                />
                {/* VSync 1x marker at 50% */}
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: 0,
                    bottom: 0,
                    width: 2,
                    background: 'var(--text)',
                  }}
                  title={`1× VSync deadline (${budgetMs.toFixed(2)} ms)`}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginTop: 4 }}>
                <span>0 ms</span>
                <span>Deadline: {budgetMs.toFixed(2)} ms</span>
                <span>{(budgetMs * 2).toFixed(1)} ms (½ Hz cliff)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
