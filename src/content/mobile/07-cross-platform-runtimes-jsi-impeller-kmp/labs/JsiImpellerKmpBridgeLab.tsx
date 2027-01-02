import { useMemo, useState } from 'react';
import { Cpu, Gauge, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type ArchId = 'rn_legacy' | 'rn_new' | 'flutter' | 'kmp';

interface ArchBreakdown {
  id: ArchId;
  name: string;
  short: string;
  logicMs: number;
  bridgeMs: number;
  layoutMs: number;
  gpuMs: number;
  shaderJankMs: number;
  totalMs: number;
  memoryMb: number;
  note: string;
}

export function JsiImpellerKmpBridgeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [hz, setHz] = useState<60 | 120>(120);
  const [calls, setCalls] = useState<number>(60);
  const [payloadKb, setPayloadKb] = useState<number>(8);
  const [shaderComplex, setShaderComplex] = useState<number>(2);
  const [coldFirstFrame, setColdFirstFrame] = useState<boolean>(true);
  const [useSkiaFlutter, setUseSkiaFlutter] = useState<boolean>(false);

  const budgetMs = hz === 120 ? 8.33 : 16.67;

  const arches = useMemo<ArchBreakdown[]>(() => {
    const rnLegacyBridge = 0.042 * calls + 0.038 * payloadKb * (calls / 20);
    const rnNewBridge = 0.0022 * calls + 0.003 * payloadKb; // Zero-copy JSI HostObject + ArrayBuffer
    const flutterBridge = 0.0018 * calls + 0.0025 * payloadKb; // Dart AOT FFI / direct C call
    const kmpBridge = 0.0006 * calls + 0.0008 * payloadKb; // JVM direct or Kotlin/Native C ABI

    const flutterShaderJank = coldFirstFrame && useSkiaFlutter ? shaderComplex * 14.5 : 0;

    const list: ArchBreakdown[] = [
      {
        id: 'rn_legacy',
        name: 'RN Legacy Bridge (JSON)',
        short: 'RN Legacy',
        logicMs: 1.9 + calls * 0.008,
        bridgeMs: rnLegacyBridge,
        layoutMs: 1.4,
        gpuMs: 1.8 + shaderComplex * 0.65,
        shaderJankMs: 0,
        totalMs: 0,
        memoryMb: 118,
        note: 'Async JSON serialize/deserialize + batched Shadow Queue hop saturates the frame budget quickly under chatty gestures.',
      },
      {
        id: 'rn_new',
        name: 'RN New Arch (JSI + Fabric)',
        short: 'RN New',
        logicMs: 1.45 + calls * 0.004,
        bridgeMs: rnNewBridge,
        layoutMs: 0.95,
        gpuMs: 1.7 + shaderComplex * 0.65,
        shaderJankMs: 0,
        totalMs: 0,
        memoryMb: 94,
        note: 'Synchronous C++ HostObjects eliminate JSON copies; Hermes bytecode + C++ Fabric shadow tree cut bridge time by >10x.',
      },
      {
        id: 'flutter',
        name: useSkiaFlutter ? 'Flutter (Dart AOT + Skia)' : 'Flutter (Dart AOT + Impeller)',
        short: useSkiaFlutter ? 'Flutter Skia' : 'Flutter Imp.',
        logicMs: 0.85 + calls * 0.002,
        bridgeMs: flutterBridge,
        layoutMs: 0.72,
        gpuMs: 1.35 + shaderComplex * 0.5,
        shaderJankMs: flutterShaderJank,
        totalMs: 0,
        memoryMb: 78,
        note: useSkiaFlutter
          ? 'Runtime shader compilation causes a severe first-frame stutter when new blend/blur pipelines appear.'
          : 'Impeller precompiles Metal/Vulkan Pipeline State Objects (PSOs) offline — eliminating shader compilation jank.',
      },
      {
        id: 'kmp',
        name: 'KMP + Native UI (SwiftUI/Compose)',
        short: 'KMP + Native',
        logicMs: 0.65 + calls * 0.0015,
        bridgeMs: kmpBridge,
        layoutMs: 0.82,
        gpuMs: 1.25 + shaderComplex * 0.45,
        shaderJankMs: 0,
        totalMs: 0,
        memoryMb: 54,
        note: 'Shared Kotlin business core with native platform UI widgets; zero extra rendering engine memory footprint.',
      },
    ];

    for (const a of list) {
      a.totalMs = a.logicMs + a.bridgeMs + a.layoutMs + a.gpuMs + a.shaderJankMs;
    }
    return list;
  }, [calls, payloadKb, shaderComplex, coldFirstFrame, useSkiaFlutter]);

  const maxAxis = Math.max(budgetMs * 1.4, ...arches.map((a) => a.totalMs));

  return (
    <CustomLab
      title="Cross-Platform Runtime & Frame-Budget Simulator"
      badge="Interactive Profiler"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${hz === 120 ? 'active' : ''}`}
            onClick={() => setHz(hz === 120 ? 60 : 120)}
          >
            {hz} Hz ({budgetMs.toFixed(2)} ms)
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setHz(120);
              setCalls(60);
              setPayloadKb(8);
              setShaderComplex(2);
              setColdFirstFrame(true);
              setUseSkiaFlutter(false);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div className="panel-box-title">Per-Frame Workload</div>
          <label className="slider-control">
            <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>IPC / FFI Calls per Frame</span>
              <span className="mono">{calls}</span>
            </span>
            <input type="range" min={1} max={200} value={calls} onChange={(e) => setCalls(Number(e.target.value))} />
          </label>
          <label className="slider-control">
            <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Payload Size (KB / batch)</span>
              <span className="mono">{payloadKb} KB</span>
            </span>
            <input type="range" min={0.5} max={64} step={0.5} value={payloadKb} onChange={(e) => setPayloadKb(Number(e.target.value))} />
          </label>
        </div>

        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div className="panel-box-title">Raster & Shader Settings</div>
          <label className="slider-control">
            <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>New Shader / Blur Complexity</span>
              <span className="mono">{shaderComplex} PSO(s)</span>
            </span>
            <input type="range" min={0} max={4} step={1} value={shaderComplex} onChange={(e) => setShaderComplex(Number(e.target.value))} />
          </label>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`step-btn ${coldFirstFrame ? 'active' : ''}`}
              onClick={() => setColdFirstFrame((v) => !v)}
            >
              First Frame: {coldFirstFrame ? 'Cold' : 'Warm'}
            </button>
            <button
              type="button"
              className={`step-btn ${useSkiaFlutter ? 'active' : ''}`}
              onClick={() => setUseSkiaFlutter((v) => !v)}
            >
              Flutter Backend: {useSkiaFlutter ? 'Legacy Skia' : 'Impeller'}
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', background: 'var(--bg-subtle)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem', color: 'var(--text-muted)', flexWrap: 'wrap', gap: '0.4rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Gauge size={13} /> <strong>Stacked Frame Breakdown (ms)</strong> — vs. {budgetMs.toFixed(2)} ms deadline
          </span>
          <span style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--accent)' }}>■ Logic</span>
            <span style={{ color: 'var(--warn)' }}>■ Bridge/FFI</span>
            <span style={{ color: 'var(--purple)' }}>■ Layout</span>
            <span style={{ color: 'var(--teal)' }}>■ GPU</span>
            <span style={{ color: 'var(--danger)' }}>■ Shader Compile</span>
          </span>
        </div>

        {arches.map((a) => {
          const missed = a.totalMs > budgetMs;
          const pct = (v: number) => `${Math.max(0, (v / maxAxis) * 100)}%`;
          const budgetPct = `${Math.min(100, (budgetMs / maxAxis) * 100)}%`;
          return (
            <div key={a.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                <span style={{ fontWeight: 650 }}>{a.name}</span>
                <span className="mono" style={{ color: missed ? 'var(--danger)' : 'var(--ok)', fontWeight: 700 }}>
                  {a.totalMs.toFixed(2)} ms {missed ? '(JANK!)' : '(OK)'} · ~{a.memoryMb} MB
                </span>
              </div>
              <div style={{ position: 'relative', height: 22, background: 'var(--bg-elevated)', borderRadius: 5, border: '1px solid var(--border)', overflow: 'hidden', display: 'flex' }}>
                <div style={{ width: pct(a.logicMs), background: 'var(--accent)', transition: reducedMotion ? 'none' : 'width 0.2s ease' }} title={`Logic: ${a.logicMs.toFixed(2)} ms`} />
                <div style={{ width: pct(a.bridgeMs), background: 'var(--warn)', transition: reducedMotion ? 'none' : 'width 0.2s ease' }} title={`Bridge/FFI: ${a.bridgeMs.toFixed(2)} ms`} />
                <div style={{ width: pct(a.layoutMs), background: 'var(--purple)', transition: reducedMotion ? 'none' : 'width 0.2s ease' }} title={`Layout: ${a.layoutMs.toFixed(2)} ms`} />
                <div style={{ width: pct(a.gpuMs), background: 'var(--teal)', transition: reducedMotion ? 'none' : 'width 0.2s ease' }} title={`GPU: ${a.gpuMs.toFixed(2)} ms`} />
                {a.shaderJankMs > 0 && (
                  <div style={{ width: pct(a.shaderJankMs), background: 'var(--danger)', transition: reducedMotion ? 'none' : 'width 0.2s ease' }} title={`Shader Jank: ${a.shaderJankMs.toFixed(2)} ms`} />
                )}
                <div
                  style={{
                    position: 'absolute',
                    left: budgetPct,
                    top: 0,
                    bottom: 0,
                    width: 2,
                    background: 'var(--danger)',
                    boxShadow: '0 0 0 1px var(--bg-elevated)',
                  }}
                  title={`${hz} Hz deadline (${budgetMs.toFixed(2)} ms)`}
                />
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Bridge: <span className="mono">{a.bridgeMs.toFixed(2)} ms</span> — {a.note}
              </div>
            </div>
          );
        })}
      </div>

      <div className="lab-banner" style={{ fontSize: '0.79rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
        <Cpu size={14} />
        <span>
          Try toggling <strong>Flutter Backend → Legacy Skia</strong> with <strong>First Frame: Cold</strong> to see shader compilation jank blow past even the 60 Hz budget, then raise IPC calls to 160 to compare RN Legacy JSON serialization vs. JSI zero-copy HostObjects.
        </span>
      </div>
    </CustomLab>
  );
}
