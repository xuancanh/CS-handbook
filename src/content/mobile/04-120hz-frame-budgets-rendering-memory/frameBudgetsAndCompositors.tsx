import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, MetricChart, SequenceDiagram } from '@/primitives';

function VsyncPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of Android SurfaceFlinger and iOS CoreAnimation 120 Hz rendering pipelines"
    >
      <defs>
        <marker id="vsArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <text x="410" y="24" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        Android SurfaceFlinger vs. iOS CoreAnimation (8.33 ms @ 120 Hz)
      </text>

      {/* Android Lane */}
      <rect x="18" y="42" width="784" height="96" rx="9" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.3" />
      <text x="34" y="64" fontSize="12" fontWeight="700" fill="var(--teal)">Android Frame Pipeline (Choreographer VSync)</text>

      <rect x="34" y="76" width="132" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.2" />
      <text x="100" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">UI Thread</text>
      <text x="100" y="112" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Input/Layout/Record</text>

      <rect x="190" y="76" width="132" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.2" />
      <text x="256" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">RenderThread</text>
      <text x="256" y="112" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Skia / Vulkan cmd</text>

      <rect x="346" y="76" width="128" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.2" />
      <text x="410" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">BufferQueue</text>
      <text x="410" y="112" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Triple-buffered</text>

      <rect x="498" y="76" width="144" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.2" />
      <text x="570" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">SurfaceFlinger</text>
      <text x="570" y="112" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Layer composition</text>

      <rect x="666" y="76" width="120" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="726" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">HWC / LTPO</text>
      <text x="726" y="112" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">OLED scanout</text>

      <line x1="166" y1="99" x2="187" y2="99" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#vsArr)" />
      <line x1="322" y1="99" x2="343" y2="99" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#vsArr)" />
      <line x1="474" y1="99" x2="495" y2="99" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#vsArr)" />
      <line x1="642" y1="99" x2="663" y2="99" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#vsArr)" />

      {/* iOS Lane */}
      <rect x="18" y="152" width="784" height="96" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.3" />
      <text x="34" y="174" fontSize="12" fontWeight="700" fill="var(--accent)">iOS Frame Pipeline (CADisplayLink / ProMotion)</text>

      <rect x="34" y="186" width="132" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="100" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Main Thread</text>
      <text x="100" y="222" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Layout / Display</text>

      <rect x="190" y="186" width="132" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="256" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">CA Commit</text>
      <text x="256" y="222" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Pack layer tree</text>

      <rect x="346" y="186" width="128" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="410" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Mach XPC</text>
      <text x="410" y="222" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">to backboardd</text>

      <rect x="498" y="186" width="144" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.2" />
      <text x="570" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Render Server</text>
      <text x="570" y="222" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Metal command buf</text>

      <rect x="666" y="186" width="120" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="726" y="206" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Display / LTPO</text>
      <text x="726" y="222" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">10–120 Hz scanout</text>

      <line x1="166" y1="209" x2="187" y2="209" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#vsArr)" />
      <line x1="322" y1="209" x2="343" y2="209" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#vsArr)" />
      <line x1="474" y1="209" x2="495" y2="209" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#vsArr)" />
      <line x1="642" y1="209" x2="663" y2="209" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#vsArr)" />
    </svg>
  );
}

export const frameBudgetsAndCompositorsTopic: Topic = {
  id: 'frame-budgets-and-compositors',
  number: '4.1',
  title: '120 Hz Frame Budgets, ProMotion/LTPO, SurfaceFlinger & CoreAnimation',
  summary:
    'The exact 8.33 ms deadline math at 120 Hz, variable LTPO refresh rates, side-by-side Android SurfaceFlinger vs. iOS CoreAnimation rendering pipelines, triple buffering, and eliminating UI jank.',
  status: 'ready',
  sections: [
    {
      id: 'sec-4-1-1-vsync-budget',
      number: '4.1.1',
      title: 'Refresh Rates, VSync & The 8.33 ms Frame Budget',
      depth: 'concept',
      summary:
        'Start from zero: what VSync is, why a 12 ms frame looks buttery at 60 Hz but drops to 60 fps stutter on a 120 Hz ProMotion/LTPO screen, and exact deadline math.',
      terms: ['VSync', '120 Hz', 'ProMotion', 'LTPO', 'Jank / Hitch', 'Triple Buffering'],
      slides: [
        {
          id: 'm4-s1-vocab',
          title: 'Refresh Rates & VSync: The 8.33 ms Clock (Primer)',
          subtitle: 'Moving from 60 Hz to 120 Hz cuts every frame budget directly in half!',
          tag: 'Primer',
          takeaway: 'Miss a single 8.33 ms VSync edge and that frame is held for 16.67 ms—visible as a sudden scroll hitch.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Per-Frame Time Budget by Display Refresh Rate (ms, smaller = tighter deadline)"
                defaultScale="linear"
                items={[
                  {
                    label: '120 Hz (ProMotion / Active Scroll)',
                    sublabel: 'T = 1000 / 120 — flagship interactive target',
                    value: 8.33,
                    displayValue: '8.33 ms',
                    tone: 'danger',
                  },
                  {
                    label: '90 Hz (Mid-tier Smooth)',
                    sublabel: 'T = 1000 / 90',
                    value: 11.11,
                    displayValue: '11.11 ms',
                    tone: 'warn',
                  },
                  {
                    label: '60 Hz (Legacy / Video)',
                    sublabel: 'T = 1000 / 60',
                    value: 16.67,
                    displayValue: '16.67 ms',
                    tone: 'accent',
                  },
                  {
                    label: '24 Hz (Cinema Playback)',
                    sublabel: 'T = 1000 / 24',
                    value: 41.67,
                    displayValue: '41.67 ms',
                    tone: 'teal',
                  },
                  {
                    label: '10 Hz (LTPO Reading / Static)',
                    sublabel: 'T = 1000 / 10 — OLED battery saver',
                    value: 100,
                    displayValue: '100.0 ms',
                    tone: 'ok',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">VSync Pulse</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Hardware heartbeat signaling when the display swaps to the next finished frame buffer (prevents
                    screen tearing).
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">LTPO OLED</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Low-Temperature Polycrystalline Oxide backplane allowing the screen to drop smoothly to 1–10 Hz when
                    idle, saving massive battery.
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Hitch / Jank</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Whenever your frame finishes after the VSync deadline, forcing the display to repeat the previous
                    frame.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of VSync like a train leaving the station every <strong>8.33 ms</strong> on a 120 Hz screen. If
                your frame takes <code>8.5 ms</code> (just 0.17 ms late!), it misses the train and has to wait an entire
                extra cycle—arriving at <code>16.67 ms</code>!
              </p>
              <p>
                That quantized jump is why users perceive <strong>variable stutter</strong> (fluctuating 120→60→120 fps)
                as far worse than a steady 60 fps lock.
              </p>
            </>
          ),
        },
        {
          id: 'm4-s2-budget-check',
          title: 'Retrieval Check: Quantized VSync Misses',
          subtitle: 'Calculate exact presentation time when work barely exceeds 8.33 ms.',
          tag: 'Check',
          takeaway: 'Any frame strictly above T ms snaps up to ceil(cost / T) × T ms.',
          visual: (
            <CheckQuestion
              prompt="On a fixed 120 Hz display (VSync interval = 8.33 ms), a scrolling frame consistently takes 9.2 ms on the UI thread (with 2 ms GPU time, triple-buffered). What effective frame rate does the user actually see?"
              options={[
                { id: 'a', label: '108 fps (1000 / 9.2)' },
                { id: 'b', label: '120 fps, because triple buffering eliminates CPU deadline misses' },
                { id: 'c', label: '60 fps (every frame misses 1 VSync and presents every 2 × 8.33 = 16.67 ms)' },
                { id: 'd', label: '30 fps (every frame drops 3 VSyncs)' },
              ]}
              correctId="c"
              explanation="Because the UI stage takes 9.2 ms > 8.33 ms, every single frame misses one VSync pulse and is displayed on the next pulse (2 × 8.33 = 16.67 ms = 60 fps). Triple buffering prevents CPU/GPU stalling against each other, but cannot speed up a single stage that exceeds the frame period."
            />
          ),
          notes: (
            <>
              <p>
                Notice how crucial <strong>ceiling math</strong> is: at 120 Hz, shaving 1 ms off a 9.2 ms main thread
                doubles perceived smoothness from 60 fps to 120 fps!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sec-4-1-2-compositors',
      number: '4.1.2',
      title: 'SurfaceFlinger (Android) vs. CoreAnimation (iOS)',
      depth: 'internals',
      summary:
        'Trace how both operating systems split app work from an out-of-process system compositor, how hardware overlays save GPU power, and why offscreen blur/shadow passes destroy frame budgets.',
      terms: ['SurfaceFlinger', 'CoreAnimation', 'Choreographer', 'RenderThread', 'HWC', 'Metal', 'Offscreen Pass'],
      slides: [
        {
          id: 'm4-s3-pipelines',
          title: 'Side-by-Side: SurfaceFlinger vs. CoreAnimation',
          subtitle: 'Both OSes separate your app process from a dedicated system compositor for smooth animations.',
          tag: 'Internals',
          takeaway: 'Hardware transforms (translate, scale, opacity) run cheaply in the compositor—no app redraw required!',
          visual: <VsyncPipelineSvg />,
          notes: (
            <>
              <p>
                Read both pipelines left-to-right: your app&apos;s main thread never pushes raw pixels directly to the
                OLED panel. Instead, it records compact GPU drawing instructions (Skia/Vulkan on Android; Metal via{' '}
                <code>CoreAnimation</code> Commit on iOS) and hands them off to a separate high-priority system server
                (<code>SurfaceFlinger</code> / <code>backboardd</code> Render Server).
              </p>
              <p>
                This is why scrolling a feed or fading a modal stays silky even when a background app hiccups: simple
                layer translations and opacity are composited directly by the <strong>Hardware Composer (HWC)</strong>{' '}
                without waking your main thread!
              </p>
            </>
          ),
        },
        {
          id: 'm4-s4-sequence',
          title: 'Single-Frame Double vs. Triple Buffering Sequence',
          subtitle: 'How pipelining lets Frame N+1 run on the CPU while the GPU finishes rasterizing Frame N.',
          tag: 'Sequence',
          takeaway: 'Triple buffering increases throughput (fewer dropped frames on spikes) at the cost of +1 frame of input latency.',
          visual: (
            <SequenceDiagram
              title="Pipelined 120 Hz Frame Lifecycle (CPU + GPU Overlap)"
              actors={[
                { id: 'vsync', label: 'VSync Timer', sublabel: 'Every 8.33 ms' },
                { id: 'cpu', label: 'App UI + RenderThread', sublabel: 'Records draw list' },
                { id: 'gpu', label: 'GPU / Metal', sublabel: 'Rasterizes pixels' },
                { id: 'disp', label: 'OLED Display', sublabel: 'Scanout buffer' },
              ]}
              steps={[
                {
                  from: 'vsync',
                  to: 'cpu',
                  label: '1. VSync N (0.0 ms)',
                  detail: 'Choreographer / CADisplayLink wakes main thread with frame timestamp.',
                },
                {
                  from: 'cpu',
                  to: 'gpu',
                  label: '2. Submit DisplayList (5.5 ms)',
                  detail: 'UI + RenderThread finishes recording draw commands and submits Buffer B to queue.',
                },
                {
                  from: 'vsync',
                  to: 'cpu',
                  label: '3. VSync N+1 (8.33 ms)',
                  detail: 'While GPU rasterizes Frame N into Buffer B, CPU starts Frame N+1 into Buffer C (triple buffer)!',
                },
                {
                  from: 'gpu',
                  to: 'disp',
                  label: '4. Present Buffer B (16.67 ms)',
                  detail: 'Completed frame swaps cleanly onto OLED at VSync N+2—zero screen tearing.',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                With <strong>double buffering</strong> (2 buffers), if the GPU runs slightly late, the CPU blocks waiting
                for the display to finish reading Buffer A—stalling both processors! Adding a 3rd buffer (<strong>triple
                buffering</strong>) lets the CPU keep producing work at the cost of ~8.3 ms extra touch-to-photon
                latency during bursts.
              </p>
              <Callout kind="pitfall">
                <strong>Classic GPU killer — offscreen rendering:</strong> On iOS, combining{' '}
                <code>cornerRadius + masksToBounds + shadow</code> without setting <code>shadowPath</code> forces
                CoreAnimation to allocate an extra offscreen texture pass <em>per cell per frame</em>!
              </Callout>
            </>
          ),
        },
        {
          id: 'm4-s5-jank-math',
          title: 'Quantifying UI Jank & Hitch Time Ratio (HTR)',
          subtitle: 'Exact formulas used by Apple MetricKit, Xcode Instruments & Android JankStats.',
          tag: 'Derivation',
          takeaway: 'Track P95/P99 frame duration and Hitch Time Ratio (ms/s), never just average FPS!',
          visual: (
            <Derivation
              title="Frame Budget, Effective FPS & Hitch Time Ratio (HTR)"
              steps={[
                {
                  label: '1. VSync Frame Period (T)',
                  tex: 'T = \\frac{1000\\text{ ms}}{f_{\\text{refresh}}} \\quad \\Longrightarrow \\quad T_{120} = \\frac{1000}{120} \\approx 8.33\\text{ ms}',
                  note: 'Where f_refresh is the active display refresh rate in Hz (10 to 120 Hz on LTPO panels).',
                },
                {
                  label: '2. Quantized Presentation Delay',
                  tex: 'D_{\\text{hitch}} = \\max\\!\\bigl(0,\\; (\\lceil t_{\\text{stage}} / T \\rceil - 1) \\cdot T\\bigr)',
                  note: 'Where t_stage is the longest unpipelined stage duration (ms). Exceeding T adds integer multiples of T.',
                },
                {
                  label: '3. Hitch Time Ratio (Apple metric, ms/s)',
                  tex: '\\text{HTR} = \\frac{\\sum D_{\\text{hitch}}}{\\Delta t_{\\text{scroll (s)}}} \\quad (\\text{target} < 5\\text{ ms/s})',
                  note: 'Measures milliseconds of frozen display per second of active scrolling—far more sensitive than average FPS!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why is <strong>average FPS</strong> misleading? If a 2-second scroll has 230 smooth frames and one awful
                150 ms shader-compile freeze, average FPS still looks like ~111 fps—even though the user visibly felt a
                jarring pause! <strong>Hitch Time Ratio (HTR)</strong> catches that immediately: <code>150 / 2 = 75 ms/s</code>{' '}
                (15× over Apple&apos;s <code>&lt; 5 ms/s</code> smooth threshold).
              </p>
              <Callout kind="research">
                <strong>2024–2026 SOTA Jank Fixes:</strong> On Android, ship <strong>Baseline Profiles</strong> so ART
                AOT-compiles hot Compose/startup paths before first launch (eliminating JIT stalls). On iOS, pre-warm
                Metal shader pipelines via <strong>Metal Binary Archives</strong> and annotate scroll targets with{' '}
                <code>preferredFrameRateRange</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'm4-s6-check',
          title: 'Retrieval Check: Compositor Offscreen Passes & Jank Metrics',
          subtitle: 'Verify the exact diagnostic & fix for scroll hitches.',
          tag: 'Check',
          takeaway: 'Never trust average FPS alone; always inspect HTR / P99 frame time and GPU offscreen passes.',
          visual: (
            <CheckQuestion
              prompt="A SwiftUI / UIKit feed scrolls smoothly on iOS Simulator (Mac M-series GPU) but drops to 40 fps on a real phone. Profiling shows high GPU time from rounded avatar cards with drop shadows. What is the single biggest cause?"
              options={[
                { id: 'a', label: 'The iPhone screen runs at 10 Hz during scrolling by default' },
                { id: 'b', label: 'CoreAnimation is forced into an expensive per-cell offscreen render pass (e.g., cornerRadius + shadow without an explicit shadowPath or pre-clipped image)' },
                { id: 'c', label: 'iOS disables hardware VSync on physical devices' },
                { id: 'd', label: 'ARC reference counting runs synchronously inside the GPU shader core' },
              ]}
              correctId="b"
              explanation="Combining masksToBounds/clipping with dynamic alpha shadows forces the GPU to allocate an offscreen texture, render the subtree, apply blur/mask, and composite back—often exhausting mobile TBDR tile bandwidth! Providing an explicit shadowPath or pre-rounded bitmap eliminates the offscreen pass."
            />
          ),
          notes: (
            <>
              <p>
                Always profile on your <strong>lowest-tier real target phone</strong>—never rely on a desktop Simulator
                whose CPU/GPU dwarfs a mobile thermal envelope!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
