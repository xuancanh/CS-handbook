import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Gauge, Image as ImageIcon } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabPane = 'frames' | 'bitmap';
type PixelFormat = 'ARGB_8888' | 'RGB_565' | 'RGBA_F16' | 'ASTC_4x4';

const FORMAT_INFO: Record<PixelFormat, { bpp: number; label: string; note: string }> = {
  ARGB_8888: { bpp: 4, label: 'ARGB_8888 (4 B/px)', note: 'Default 8-bit/channel RGBA (full alpha + true color).' },
  RGB_565: { bpp: 2, label: 'RGB_565 (2 B/px)', note: '5-6-5 bits, NO alpha channel; cuts RAM in half for opaque photos.' },
  RGBA_F16: { bpp: 8, label: 'RGBA_F16 (8 B/px)', note: 'Wide-gamut HDR 16-bit float per channel; 2x default RAM!' },
  ASTC_4x4: { bpp: 1, label: 'ASTC 4x4 (1 B/px)', note: 'GPU-native compressed texture (stays compressed in VRAM).' },
};

export function FrameBudgetBitmapOomLab() {
  const { reducedMotion } = useSlidePlayback();
  const [pane, setPane] = useState<LabPane>('frames');

  // Frame budget state
  const [hz, setHz] = useState<number>(120);
  const [uiMs, setUiMs] = useState<number>(4.2);
  const [renderMs, setRenderMs] = useState<number>(3.4);
  const [gpuMs, setGpuMs] = useState<number>(2.8);
  const [tripleBuffer, setTripleBuffer] = useState(true);

  // Bitmap state
  const [imgW, setImgW] = useState<number>(4000);
  const [imgH, setImgH] = useState<number>(3000);
  const [inSampleSize, setInSampleSize] = useState<number>(1);
  const [format, setFormat] = useState<PixelFormat>('ARGB_8888');
  const [mipmap, setMipmap] = useState<boolean>(false);
  const [galleryCount, setGalleryCount] = useState<number>(10);

  const budgetMs = 1000 / hz;
  const appTotalMs = uiMs + renderMs;
  const criticalStageMs = tripleBuffer ? Math.max(appTotalMs, gpuMs) : appTotalMs + gpuMs;
  const missedVsyncs = Math.max(0, Math.ceil(criticalStageMs / budgetMs) - 1);
  const framePresentedMs = (missedVsyncs + 1) * budgetMs;
  const effectiveFps = Math.round(1000 / framePresentedMs);
  const isJanky = missedVsyncs > 0;

  // Simulate 10 frame bars with a periodic minor GC/shader spike
  const simFrames = Array.from({ length: 10 }, (_, idx) => {
    const spike = idx === 4 ? 3.5 : idx === 7 ? 1.8 : 0;
    const total = tripleBuffer ? Math.max(appTotalMs + spike, gpuMs) : appTotalMs + spike + gpuMs;
    const dropped = total > budgetMs;
    return { idx: idx + 1, total: Number(total.toFixed(1)), dropped };
  });
  const jankCount = simFrames.filter((f) => f.dropped).length;

  // Bitmap math
  const decodedW = Math.max(1, Math.floor(imgW / inSampleSize));
  const decodedH = Math.max(1, Math.floor(imgH / inSampleSize));
  const pixels = decodedW * decodedH;
  const bpp = FORMAT_INFO[format].bpp;
  const singleBytes = pixels * bpp * (mipmap ? 4 / 3 : 1);
  const singleMb = singleBytes / (1024 * 1024);
  const totalMb = singleMb * galleryCount;
  const oomRisk = totalMb > 256 ? 'danger' : totalMb > 96 ? 'warn' : 'ok';

  const transition = reducedMotion ? undefined : { transition: 'all 180ms ease' };

  return (
    <CustomLab
      title="120 Hz Frame Budget & Bitmap Memory OOM Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${pane === 'frames' ? 'active' : ''}`}
            onClick={() => setPane('frames')}
          >
            <Gauge size={13} /> Frame Pipeline ({hz} Hz)
          </button>
          <button
            type="button"
            className={`step-btn ${pane === 'bitmap' ? 'active' : ''}`}
            onClick={() => setPane('bitmap')}
          >
            <ImageIcon size={13} /> Bitmap OOM Math
          </button>
        </>
      }
    >
      {pane === 'frames' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {[120, 90, 60, 10].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  className={`step-btn ${hz === rate ? 'active' : ''}`}
                  onClick={() => setHz(rate)}
                >
                  {rate} Hz ({(1000 / rate).toFixed(2)} ms)
                </button>
              ))}
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={tripleBuffer}
                onChange={(e) => setTripleBuffer(e.target.checked)}
              />
              Pipelined (CPU/GPU Overlap, Triple Buffer)
            </label>
          </div>

          <div className="lab-grid-3">
            <label className="panel-box slider-control">
              <span className="mono" style={{ fontSize: '0.74rem' }}>UI / Main Thread: <strong>{uiMs.toFixed(1)} ms</strong></span>
              <input type="range" min={0.5} max={14} step={0.1} value={uiMs} onChange={(e) => setUiMs(Number(e.target.value))} />
            </label>
            <label className="panel-box slider-control">
              <span className="mono" style={{ fontSize: '0.74rem' }}>RenderThread / Commit: <strong>{renderMs.toFixed(1)} ms</strong></span>
              <input type="range" min={0.5} max={10} step={0.1} value={renderMs} onChange={(e) => setRenderMs(Number(e.target.value))} />
            </label>
            <label className="panel-box slider-control">
              <span className="mono" style={{ fontSize: '0.74rem' }}>GPU Raster / Blend: <strong>{gpuMs.toFixed(1)} ms</strong></span>
              <input type="range" min={0.5} max={14} step={0.1} value={gpuMs} onChange={(e) => setGpuMs(Number(e.target.value))} />
            </label>
          </div>

          {/* 10-frame bar strip */}
          <div className="panel-box">
            <div className="panel-box-title">
              10-Frame VSync Trace (Frames #5 &amp; #8 Include Minor GC / Shader Hitch) — Deadline = {budgetMs.toFixed(2)} ms
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, minmax(0, 1fr))', gap: '0.35rem', alignItems: 'end', height: 92, paddingTop: 10 }}>
              {simFrames.map((f) => {
                const heightPct = Math.min(100, Math.round((f.total / (budgetMs * 1.8)) * 100));
                return (
                  <div key={f.idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: 2 }}>
                    <span className="mono" style={{ fontSize: '0.62rem', color: f.dropped ? 'var(--danger)' : 'var(--ok)' }}>
                      {f.total}
                    </span>
                    <div
                      style={{
                        width: '100%',
                        height: `${Math.max(10, heightPct)}%`,
                        borderRadius: '4px 4px 2px 2px',
                        background: f.dropped ? 'var(--danger)' : 'var(--ok)',
                        opacity: 0.88,
                        ...transition,
                      }}
                    />
                    <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--text-faint)' }}>F{f.idx}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={`lab-banner ${isJanky ? 'lab-banner--danger' : 'lab-banner--ok'}`} style={{ fontSize: '0.82rem' }}>
            {isJanky ? <AlertTriangle size={15} /> : <CheckCircle2 size={15} />}
            <span>
              Steady stage cost: <strong>{criticalStageMs.toFixed(1)} ms</strong> vs <strong>{budgetMs.toFixed(2)} ms</strong> budget
              → Missed VSyncs: <strong>{missedVsyncs}</strong> · Effective FPS: <strong>{effectiveFps} fps</strong> · Trace jank: <strong>{jankCount * 10}%</strong>
            </span>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Image &amp; Decoder Parameters</div>
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.74rem' }}>Source Width: <strong>{imgW} px</strong></span>
                <input type="range" min={800} max={8000} step={400} value={imgW} onChange={(e) => setImgW(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.74rem' }}>Source Height: <strong>{imgH} px</strong></span>
                <input type="range" min={600} max={6000} step={300} value={imgH} onChange={(e) => setImgH(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <span className="mono" style={{ fontSize: '0.74rem' }}>Cached Photos in Gallery: <strong>{galleryCount}</strong></span>
                <input type="range" min={1} max={30} step={1} value={galleryCount} onChange={(e) => setGalleryCount(Number(e.target.value))} />
              </label>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <span className="mono" style={{ fontSize: '0.72rem', alignSelf: 'center', color: 'var(--text-muted)' }}>inSampleSize:</span>
                {[1, 2, 4, 8].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`step-btn ${inSampleSize === s ? 'active' : ''}`}
                    onClick={() => setInSampleSize(s)}
                  >
                    ÷{s} (RAM ÷{s * s})
                  </button>
                ))}
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={mipmap} onChange={(e) => setMipmap(e.target.checked)} />
                Generate GPU Mipmaps (× 4/3 ≈ +33.3% RAM)
              </label>
            </div>

            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Pixel Format &amp; Memory Breakdown</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {(['ARGB_8888', 'RGB_565', 'RGBA_F16', 'ASTC_4x4'] as PixelFormat[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`step-btn ${format === f ? 'active' : ''}`}
                    onClick={() => setFormat(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{FORMAT_INFO[format].note}</div>
              <div
                className="mono"
                style={{
                  padding: '0.6rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  lineHeight: 1.7,
                }}
              >
                <div>Decoded dims: <strong>{decodedW} × {decodedH} px</strong></div>
                <div>Total pixels: <strong>{(pixels / 1e6).toFixed(2)} MP</strong></div>
                <div>1 bitmap RAM: <strong>{singleMb.toFixed(2)} MB</strong></div>
                <div style={{ color: oomRisk === 'danger' ? 'var(--danger)' : oomRisk === 'warn' ? 'var(--warn)' : 'var(--ok)', fontWeight: 700 }}>
                  {galleryCount} bitmaps total: {totalMb.toFixed(1)} MB
                </div>
              </div>
            </div>
          </div>

          <div className={`lab-banner lab-banner--${oomRisk}`} style={{ fontSize: '0.82rem' }}>
            {oomRisk === 'ok' ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />}
            <span>
              {oomRisk === 'danger'
                ? `OOM / JETSAM DANGER (${totalMb.toFixed(1)} MB)! A single 24 MB iOS Notification Extension or 256 MB Android heap budget will crash immediately. Increase inSampleSize!`
                : oomRisk === 'warn'
                  ? `ELEVATED (${totalMb.toFixed(1)} MB): Heavy tie-break target for LMKD/Jetsam. Downsample thumbnails to exact target view pixel size.`
                  : `HEALTHY (${totalMb.toFixed(1)} MB): Well inside mobile image cache budgets! Notice how inSampleSize=4 slashes RAM by 16×.`}
            </span>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
