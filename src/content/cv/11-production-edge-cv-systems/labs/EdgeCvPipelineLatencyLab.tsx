import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Activity, AlertTriangle, Cpu, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type DecodePath = 'cpu-cv2' | 'nvdec-gst' | 'dali-gpu';
type PrecisionMode = 'fp32' | 'fp16' | 'int8-minmax' | 'int8-kl-mixed';
type BatchPolicy = 'pad-max' | 'bucketed';

export function EdgeCvPipelineLatencyLab() {
  const { reducedMotion } = useSlidePlayback();
  const stageRef = useRef<HTMLDivElement>(null);

  const [decodePath, setDecodePath] = useState<DecodePath>('cpu-cv2');
  const [precision, setPrecision] = useState<PrecisionMode>('fp16');
  const [batchPolicy, setBatchPolicy] = useState<BatchPolicy>('pad-max');
  const [preNmsBoxes, setPreNmsBoxes] = useState(1200);
  const [capTopK, setCapTopK] = useState(false);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.78, y: 4 },
        { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }
      );
    },
    { dependencies: [decodePath, precision, batchPolicy, capTopK] }
  );

  const stats = useMemo(() => {
    // 1. Decode + Resize + H2D (batch=8 1080p frames in ms)
    const decodeMs =
      decodePath === 'cpu-cv2' ? 38.5 : decodePath === 'nvdec-gst' ? 7.2 : 3.4;

    // 2. TensorRT Inference (batch=8)
    const baseTrt =
      precision === 'fp32'
        ? 24.0
        : precision === 'fp16'
        ? 9.2
        : precision === 'int8-minmax'
        ? 5.1
        : 5.8; // KL + FP16 head adds ~0.7ms
    const resMultiplier = batchPolicy === 'pad-max' ? 2.15 : 1.0;
    const trtMs = baseTrt * resMultiplier;

    // 3. NMS Tail Latency (quadratic in effective N!)
    const effN = capTopK ? Math.min(preNmsBoxes, 1000) : preNmsBoxes;
    const nmsMs = 0.35 + (effN / 1000) * (effN / 1000) * 0.42;

    const totalMs = decodeMs + trtMs + nmsMs;
    const batchFps = (8 / totalMs) * 1000;
    const gpuUtilPct = Math.min(98, Math.round(((trtMs + nmsMs) / totalMs) * 100));

    // Tiny-Box (<16px) mAP50 sensitivity
    const tinyBoxMap =
      precision === 'fp32'
        ? 44.2
        : precision === 'fp16'
        ? 44.1
        : precision === 'int8-minmax'
        ? 31.6
        : 43.7;

    const bottleneck =
      decodeMs > trtMs && decodeMs > nmsMs
        ? 'CPU Decode + PCIe H2D Stalling GPU!'
        : nmsMs > trtMs
        ? 'O(N²) NMS Tail Explosion!'
        : batchPolicy === 'pad-max'
        ? 'Dynamic Padding Wasting Compute (2.15×)'
        : 'Balanced GPU-Resident Pipeline';

    const isHealthy = decodePath !== 'cpu-cv2' && tinyBoxMap >= 42 && nmsMs < 5 && batchPolicy === 'bucketed';

    return {
      decodeMs,
      trtMs,
      nmsMs,
      totalMs,
      batchFps,
      gpuUtilPct,
      tinyBoxMap,
      effN,
      bottleneck,
      isHealthy,
    };
  }, [decodePath, precision, batchPolicy, preNmsBoxes, capTopK]);

  const applyPreset = (kind: 'broken' | 'crowd' | 'prod') => {
    if (kind === 'broken') {
      setDecodePath('cpu-cv2');
      setPrecision('int8-minmax');
      setBatchPolicy('pad-max');
      setPreNmsBoxes(1200);
      setCapTopK(false);
    } else if (kind === 'crowd') {
      setDecodePath('dali-gpu');
      setPrecision('fp16');
      setBatchPolicy('bucketed');
      setPreNmsBoxes(15000);
      setCapTopK(false);
    } else {
      setDecodePath('dali-gpu');
      setPrecision('int8-kl-mixed');
      setBatchPolicy('bucketed');
      setPreNmsBoxes(15000);
      setCapTopK(true);
    }
  };

  return (
    <CustomLab
      title="Interactive Lab: Edge CV Pipeline Bottleneck, INT8 Tiny-Box & NMS Tail Simulator"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn" onClick={() => applyPreset('broken')}>
            Preset: Naive PyTorch
          </button>
          <button type="button" className="step-btn" onClick={() => applyPreset('crowd')}>
            Preset: Rain/Crowd Tail
          </button>
          <button type="button" className="step-btn active" onClick={() => applyPreset('prod')}>
            Preset: Optimal Edge TRT
          </button>
          <button type="button" className="step-btn" onClick={() => applyPreset('broken')}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div className="lab-grid-3">
          <div className="panel-box">
            <div className="panel-box-title">1. Video/Image Decode &amp; Prep</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
              <button
                type="button"
                className={`step-btn ${decodePath === 'cpu-cv2' ? 'danger-active' : ''}`}
                onClick={() => setDecodePath('cpu-cv2')}
              >
                CPU cv2.imread / numpy → .cuda()
              </button>
              <button
                type="button"
                className={`step-btn ${decodePath === 'nvdec-gst' ? 'active' : ''}`}
                onClick={() => setDecodePath('nvdec-gst')}
              >
                NVDEC + GStreamer NVMM Zero-Copy
              </button>
              <button
                type="button"
                className={`step-btn ${decodePath === 'dali-gpu' ? 'primary' : ''}`}
                onClick={() => setDecodePath('dali-gpu')}
              >
                NVDEC + NVIDIA DALI GPU Fused
              </button>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">2. TensorRT Precision &amp; Calibration</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
              <button
                type="button"
                className={`step-btn ${precision === 'fp32' ? 'active' : ''}`}
                onClick={() => setPrecision('fp32')}
              >
                FP32 Baseline (No Tensor Cores)
              </button>
              <button
                type="button"
                className={`step-btn ${precision === 'fp16' ? 'active' : ''}`}
                onClick={() => setPrecision('fp16')}
              >
                FP16 Tensor Core
              </button>
              <button
                type="button"
                className={`step-btn ${precision === 'int8-minmax' ? 'danger-active' : ''}`}
                onClick={() => setPrecision('int8-minmax')}
              >
                INT8 MinMax PTQ (Outlier-Sensitive)
              </button>
              <button
                type="button"
                className={`step-btn ${precision === 'int8-kl-mixed' ? 'primary' : ''}`}
                onClick={() => setPrecision('int8-kl-mixed')}
              >
                INT8 KL-Entropy + FP16 Box/Kpt Head
              </button>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">3. Batching &amp; NMS Worst-Case Load</div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
              <button
                type="button"
                className={`step-btn ${batchPolicy === 'pad-max' ? 'danger-active' : ''}`}
                onClick={() => setBatchPolicy('pad-max')}
              >
                Pad-to-1080p
              </button>
              <button
                type="button"
                className={`step-btn ${batchPolicy === 'bucketed' ? 'primary' : ''}`}
                onClick={() => setBatchPolicy('bucketed')}
              >
                Bucketed Res
              </button>
            </div>
            <label className="slider-control">
              <span>
                Pre-NMS Candidates: <span className="mono">{preNmsBoxes.toLocaleString()}</span>
              </span>
              <input
                type="range"
                min={300}
                max={18000}
                step={300}
                value={preNmsBoxes}
                onChange={(e) => setPreNmsBoxes(Number(e.target.value))}
              />
            </label>
            <div style={{ marginTop: '0.35rem' }}>
              <button
                type="button"
                className={`step-btn ${capTopK ? 'primary' : ''}`}
                onClick={() => setCapTopK((v) => !v)}
              >
                {capTopK ? 'top_k Pre-Filter ON (N ≤ 1,000)' : 'top_k Pre-Filter OFF (O(N²) Risk!)'}
              </button>
            </div>
          </div>
        </div>

        {/* Stacked Latency Bar */}
        <div className="panel-box">
          <div className="panel-box-title">
            8-Stream Batch End-to-End Latency Breakdown ({stats.totalMs.toFixed(1)} ms total)
          </div>
          <div style={{ display: 'flex', height: 28, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border-strong)' }}>
            <div
              style={{
                width: `${(stats.decodeMs / stats.totalMs) * 100}%`,
                background: decodePath === 'cpu-cv2' ? 'var(--danger)' : 'var(--accent)',
                color: '#fff',
                fontSize: '0.72rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
              title={`Decode/Prep: ${stats.decodeMs.toFixed(1)} ms`}
            >
              Decode {stats.decodeMs.toFixed(1)}ms
            </div>
            <div
              style={{
                width: `${(stats.trtMs / stats.totalMs) * 100}%`,
                background: 'var(--teal)',
                color: '#fff',
                fontSize: '0.72rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
              title={`TensorRT: ${stats.trtMs.toFixed(1)} ms`}
            >
              TRT {stats.trtMs.toFixed(1)}ms
            </div>
            <div
              style={{
                width: `${Math.max(4, (stats.nmsMs / stats.totalMs) * 100)}%`,
                background: stats.nmsMs > 8 ? 'var(--warn)' : 'var(--purple)',
                color: '#fff',
                fontSize: '0.72rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
              title={`NMS: ${stats.nmsMs.toFixed(1)} ms`}
            >
              {stats.nmsMs >= 2.5 ? `NMS ${stats.nmsMs.toFixed(1)}ms` : ''}
            </div>
          </div>
        </div>

        <div className="lab-grid-4">
          <div className="panel-box">
            <div className="panel-box-title">Fleet Throughput</div>
            <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--ok)' }}>
              {Math.round(stats.batchFps)} FPS
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Across 8× 1080p streams</div>
          </div>
          <div className="panel-box">
            <div className="panel-box-title">GPU Utilization</div>
            <div
              className="mono"
              style={{
                fontSize: '1.15rem',
                fontWeight: 700,
                color: stats.gpuUtilPct < 55 ? 'var(--danger)' : 'var(--accent)',
              }}
            >
              <Cpu size={14} style={{ verticalAlign: 'middle' }} /> {stats.gpuUtilPct}%
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {stats.gpuUtilPct < 55 ? 'GPU starved by CPU decode!' : 'Compute-saturated'}
            </div>
          </div>
          <div className="panel-box">
            <div className="panel-box-title">Tiny-Box (&lt;16px) mAP50</div>
            <div
              className="mono"
              style={{
                fontSize: '1.15rem',
                fontWeight: 700,
                color: stats.tinyBoxMap < 38 ? 'var(--danger)' : 'var(--ok)',
              }}
            >
              {stats.tinyBoxMap.toFixed(1)}%
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>FP32 baseline: 44.2%</div>
          </div>
          <div className="panel-box">
            <div className="panel-box-title">NMS Tail Latency</div>
            <div
              className="mono"
              style={{
                fontSize: '1.15rem',
                fontWeight: 700,
                color: stats.nmsMs > 8 ? 'var(--danger)' : 'var(--purple)',
              }}
            >
              {stats.nmsMs.toFixed(2)} ms
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              Active N = {stats.effN.toLocaleString()} boxes
            </div>
          </div>
        </div>

        <div className={`lab-banner ${stats.isHealthy ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
          <span style={{ fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            {stats.isHealthy ? <Activity size={15} /> : <AlertTriangle size={15} />}
            <span>
              <strong>Active Bottleneck / Status:</strong> {stats.bottleneck}
              {precision === 'int8-minmax'
                ? ' — INT8 MinMax clipped tiny-box precision by −12.6 mAP!'
                : ''}
            </span>
          </span>
        </div>
      </div>
    </CustomLab>
  );
}
