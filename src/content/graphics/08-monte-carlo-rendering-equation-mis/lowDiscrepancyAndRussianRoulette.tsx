import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, MetricChart } from '@/primitives';

function NoisePatternsSvg() {
  const whitePts = [
    [25, 32], [32, 40], [45, 28], [28, 86], [90, 95], [100, 90], [95, 82], [130, 35],
    [140, 44], [65, 118], [160, 108], [170, 50], [182, 62], [112, 55], [40, 125], [150, 78],
  ];
  const sobolPts = [
    [25, 28], [115, 78], [70, 53], [160, 103], [48, 115], [138, 40], [92, 90], [182, 65],
    [36, 70], [126, 120], [80, 34], [170, 84], [58, 96], [148, 22], [104, 108], [190, 46],
  ];
  const bluePts = [
    [28, 36], [68, 30], [112, 38], [156, 32], [186, 52], [44, 68], [88, 72], [136, 68],
    [24, 102], [68, 108], [114, 102], [162, 106], [188, 118], [46, 128], [94, 126], [144, 126],
  ];
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of white noise clumping, Sobol low-discrepancy spacing, and blue noise void-free distribution"
    >
      {[
        { x: 16, title: 'White Noise (Pseudo-Random)', sub: 'Clumps + big empty voids', color: 'var(--danger)', pts: whitePts },
        { x: 280, title: 'Sobol (Low-Discrepancy QMC)', sub: 'Stratified in every dyadic box', color: 'var(--accent)', pts: sobolPts },
        { x: 544, title: 'Blue Noise (High-Freq Error)', sub: 'Ideal for 1-spp denoisers!', color: 'var(--ok)', pts: bluePts },
      ].map((panel) => (
        <g key={panel.title}>
          <rect x={panel.x} y={14} width={240} height={156} rx="10" fill="var(--bg-subtle)" stroke={panel.color} strokeWidth="1.6" />
          <text x={panel.x + 120} y={34} textAnchor="middle" fontSize="11" fontWeight="700" fill={panel.color}>{panel.title}</text>
          <rect x={panel.x + 18} y={44} width={204} height={96} rx="6" fill="var(--bg-code)" stroke="var(--border)" />
          {panel.pts.map(([dx, dy], i) => (
            <circle key={i} cx={panel.x + 18 + dx} cy={44 + (dy - 14) * 0.72} r="3.4" fill={panel.color} />
          ))}
          <text x={panel.x + 120} y={158} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">{panel.sub}</text>
        </g>
      ))}
    </svg>
  );
}

export const lowDiscrepancyAndRussianRouletteTopic: Topic = {
  id: 'low-discrepancy-and-russian-roulette',
  number: '8.3',
  title: 'QMC (Sobol / Blue Noise) & Russian Roulette',
  summary:
    'Quasi-Monte Carlo sequences that beat O(N^{-1/2}) clumping, spatio-temporal blue noise (STBN) for 1-spp real-time denoising, and unbiased path termination via Russian Roulette.',
  status: 'ready',
  sections: [
    {
      id: '8-3-1-sobol-blue-noise',
      number: '8.3.1',
      title: 'Quasi-Monte Carlo: Sobol & Blue-Noise Sequences',
      depth: 'sota',
      summary:
        'Why pseudo-random numbers leave clumps and holes, Van der Corput / Sobol radical inversion, Owen scrambling, and Spatio-Temporal Blue Noise (STBN).',
      terms: ['QMC', 'Low-Discrepancy', 'Sobol', 'Owen Scrambling', 'Blue Noise', 'STBN'],
      slides: [
        {
          id: 'gfx-8-3-1-s1',
          title: 'White Noise vs. Sobol vs. Blue Noise',
          subtitle: 'Same 16 samples—dramatically different visual error.',
          tag: 'Diagram',
          visual: <NoisePatternsSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Pseudo-random draws cluster randomly, leaving huge gaps and double-counted regions.{' '}
                <strong>Low-discrepancy (QMC)</strong> sequences like <strong>Sobol</strong> guarantee that every prefix
                of <code>2^k</code> samples fills every sub-square evenly—driving convergence close to{' '}
                <code>O(log^d N / N)</code> on smooth integrands!
              </p>
              <p>
                <strong>Blue Noise</strong> pushes error energy into <em>high spatial frequencies</em> so neighboring
                pixels pick opposite samples—making 1-spp images trivial for a 3×3 or à-trous spatial denoiser to wipe
                smooth.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-3-1-s2',
          title: 'Worked Example: Base-2 Van der Corput Radical Inverse',
          subtitle: 'Reversing binary digits after the radix point guarantees even subdivision.',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">First 6 Points of Φ₂(n) — Reflect Bits Across Decimal Point</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.2, fontFamily: 'var(--font-mono)' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: 6 }}>n</th>
                    <th style={{ padding: 6 }}>Binary(n)</th>
                    <th style={{ padding: 6 }}>Reversed Binary</th>
                    <th style={{ padding: 6 }}>Value in [0, 1)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['0', '0', '0.0', '0.000'],
                    ['1', '1', '0.1', '0.500'],
                    ['2', '10', '0.01', '0.250'],
                    ['3', '11', '0.11', '0.750'],
                    ['4', '100', '0.001', '0.125'],
                    ['5', '101', '0.101', '0.625'],
                  ].map(([n, b, r, v]) => (
                    <tr key={n} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: 6 }}>{n}</td>
                      <td style={{ padding: 6 }}>{b}</td>
                      <td style={{ padding: 6 }}>{r}</td>
                      <td style={{ padding: 6, color: 'var(--accent)', fontWeight: 700 }}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Every new sample lands strictly in the center of the largest empty interval! Adding{' '}
                <strong>Owen scrambling</strong> (randomly flipping bits conditioned on higher bits) keeps all of
                Sobol’s stratification while restoring true unbiased Monte Carlo variance estimation.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-3-1-s3',
          title: '2024–2026 SOTA: Spatio-Temporal Blue Noise (STBN)',
          subtitle: 'Blue noise in BOTH screen-space XY and temporal frame index T.',
          tag: 'SOTA',
          visual: (
            <MetricChart
              title="1-SPP Filtered RMSE Improvement vs. White Noise (Lower = Better)"
              defaultScale="linear"
              items={[
                { label: 'Independent White Noise', sublabel: 'Baseline per-pixel PRNG', value: 1.0, displayValue: '1.00× (baseline)', tone: 'danger' },
                { label: 'Pure Spatial Blue Noise', sublabel: 'Great spatially, flickers temporally', value: 0.68, displayValue: '0.68×', tone: 'warn' },
                { label: 'Owen-Scrambled Sobol (0,2)', sublabel: 'Offline film/path tracer gold standard', value: 0.54, displayValue: '0.54×', tone: 'accent' },
                { label: 'STBN (NVIDIA 2022–2025)', sublabel: 'Optimized for both 3×3 filter + TAA', value: 0.37, displayValue: '0.37× (best real-time)', tone: 'ok' },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Real-time path tracers combine <strong>Sobol/Cranley-Patterson</strong> for multi-bounce integration
                with precomputed <strong>STBN 128×128×64</strong> textures for pixel-level primary/shadow rays—giving
                both spatial smoothness for à-trous filters and zero temporal boiling across frames.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: '8-3-2-russian-roulette',
      number: '8.3.2',
      title: 'Path Termination: Russian Roulette & Splitting',
      depth: 'internals',
      summary:
        'Ending infinite recursive bounce chains cleanly without darkening the image, proving E[X’] = E[X], choosing survival probability from throughput β, and variance triage.',
      terms: ['Russian Roulette', 'Throughput', 'Survival Probability', 'Splitting', 'Bias-Free Termination'],
      slides: [
        {
          id: 'gfx-8-3-2-s1',
          title: 'Ending Infinite Bounces Without Bias',
          subtitle: 'Naively stopping at maxDepth = 4 permanently darkens glass and white rooms.',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Unbiased Russian Roulette Estimator"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Pick survival probability p ∈ (0, 1]',
                  tex: 'X\' = \\begin{cases} X / p & \\text{with probability } p \\\\ 0 & \\text{with probability } 1 - p \\end{cases}',
                  note: 'Kill dim paths early to save rays; boost surviving paths by 1/p to conserve expected energy.',
                },
                {
                  label: 'Check expected value',
                  tex: '\\mathbb{E}[X\'] = p \\cdot \\frac{\\mathbb{E}[X]}{p} + (1 - p) \\cdot 0 = \\mathbb{E}[X]',
                  note: 'Strictly unbiased for ANY fixed p > 0 chosen before tracing the next bounce!',
                },
                {
                  label: 'Throughput-driven survival rule',
                  tex: 'p = \\min\\bigl(0.95,\\; \\max(\\beta_r, \\beta_g, \\beta_b)\\bigr)',
                  note: 'β is cumulative path throughput (product of f·cos/pdf so far). Bright paths survive; dark paths terminate.',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the cap at <code>0.95</code>! Without an upper cap, a white mirror bouncing between two walls
                with <code>β = 1.0</code> would loop forever and hang the GPU!
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-3-2-s2',
          title: 'Worked Example: Throughput Scaling After 3 Bounces',
          subtitle: 'Dark charcoal ray vs. bright silver mirror ray.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Dim Charcoal Bounce (β = [0.08, 0.08, 0.08])</div>
                <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                  p = 0.08 → <strong>92% chance killed</strong>!
                  <br />
                  If it survives (8% chance):
                  <br />
                  β ← β / 0.08 = <strong>[1.00, 1.00, 1.00]</strong>
                  <br />
                  Expected β = 0.08×1.00 + 0.92×0 = 0.08 ✓
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Bright Silver Mirror (β = [0.92, 0.92, 0.92])</div>
                <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)' }}>
                  p = 0.92 → <strong>92% chance survives</strong>!
                  <br />
                  If it survives:
                  <br />
                  β ← β / 0.92 = <strong>[1.00, 1.00, 1.00]</strong>
                  <br />
                  Barely inflates variance!
                </p>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly Russian Roulette keeps surviving throughput bounded near <code>1.0</code> when{' '}
                <code>p = max(β)</code>. Only when a ray unexpectedly gets lucky (high-throughput firefly escaping past
                bounce 4) does variance spike.
              </p>
            </div>
          ),
        },
        {
          id: 'gfx-8-3-2-s3',
          title: 'Staff Triage & Retrieval Check: Russian Roulette Pitfalls',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Callout kind="pitfall" title="Variance Bomb: Tiny p Into a Bright Light">
                Start Russian Roulette only after bounce <code>depth ≥ 3</code> (first few bounces carry the bulk of
                image energy). Never set <code>p</code> arbitrarily tiny without clamping <code>p ≥ 0.05</code>—if a
                dim ray survives at <code>p = 0.001</code> and immediately hits the sun, it divides by{' '}
                <code>0.001</code> and drops a <code>1,000×</code> firefly!
              </Callout>
              <CheckQuestion
                prompt="A path tracer enables Russian Roulette on bounce 1 using p = max(β). A very dark glossy black tile (albedo 0.02) reflects a blinding sun disk (L = 500). What happens to the rendered image?"
                options={[
                  { id: 'a', label: 'The image becomes permanently 50× darker because 98% of rays are terminated' },
                  { id: 'b', label: 'Energy conservation fails unless the light is converted to area form first' },
                  { id: 'c', label: 'The shader deadlocks inside the bounce loop due to throughput overflow' },
                  { id: 'd', label: 'The average brightness stays unbiased, but occasional surviving rays scale by 1/0.02 = 50× and cause severe fireflies' },
                ]}
                correctId="d"
                explanation="Dividing surviving paths by p = 0.02 keeps the mean strictly unbiased, but multiplying a bright specular hit (500) by 50 creates enormous variance spikes. Delaying RR until depth ≥ 3 and clamping p ≥ 0.05 eliminates the issue."
              />
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the exact dual of Russian Roulette is <strong>Splitting</strong>: when throughput gets unusually{' '}
                <em>high</em> (e.g., <code>β &gt; 2.0</code> or glossy caustic hit), spawn <code>k</code> child rays
                each weighted by <code>1/k</code> to spread variance down smoothly!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
