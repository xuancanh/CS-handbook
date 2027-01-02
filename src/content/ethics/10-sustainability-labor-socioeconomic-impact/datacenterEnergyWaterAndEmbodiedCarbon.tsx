import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function DatacenterFlowsSvg() {
  return (
    <svg
      viewBox="0 0 820 270"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Datacenter energy, water, and embodied silicon lifecycle showing Scope 1, Scope 2, Scope 3, PUE, and WUE flows"
    >
      {/* Left: Upstream Inputs */}
      <rect x="20" y="22" width="185" height="98" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="112" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Grid Electricity (Scope 2)
      </text>
      <text x="112" y="64" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        E_total = PUE × E_IT
      </text>
      <text x="112" y="82" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Carbon intensity: 30–750 gCO₂e/kWh
      </text>
      <text x="112" y="100" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        + Diesel backup (Scope 1)
      </text>

      <rect x="20" y="142" width="185" height="106" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="112" y="165" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Embodied Silicon (Scope 3)
      </text>
      <text x="112" y="184" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        EUV fab, HBM3e, CoWoS, rack,
      </text>
      <text x="112" y="201" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        datacenter concrete &amp; steel
      </text>
      <text x="112" y="224" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--purple)">
        ~10–15 tCO₂e per 8-GPU node
      </text>

      {/* Arrows */}
      <line x1="205" y1="71" x2="255" y2="71" stroke="var(--warn)" strokeWidth="2" />
      <line x1="205" y1="195" x2="255" y2="195" stroke="var(--purple)" strokeWidth="2" />

      {/* Center: Facility Overhead vs IT Compute */}
      <rect x="255" y="22" width="275" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="392" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Datacenter Boundary
      </text>

      <rect x="273" y="60" width="239" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="392" y="80" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Facility Overhead (PUE − 1) × E_IT
      </text>
      <text x="392" y="98" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        UPS losses, chillers, pumps, CRAC fans
      </text>
      <text x="392" y="116" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--teal)">
        PUE = E_total / E_IT (1.10–1.50 typical)
      </text>

      <rect x="273" y="146" width="239" height="84" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="392" y="168" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        IT Compute Load (E_IT)
      </text>
      <text x="392" y="186" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        GPUs, CPUs, NVLink, HBM, Top-of-Rack
      </text>
      <text x="392" y="205" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        e_query = (P_IT · PUE) / Throughput
      </text>

      {/* Arrow Right */}
      <line x1="530" y1="135" x2="575" y2="135" stroke="var(--teal)" strokeWidth="2" />

      {/* Right: Cooling Water & Watershed Impact */}
      <rect x="575" y="22" width="225" height="226" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="687" y="45" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        Cooling &amp; Watershed (WUE)
      </text>
      <text x="687" y="68" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        WUE = Water_site / E_IT (L/kWh)
      </text>

      <rect x="590" y="84" width="195" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="687" y="103" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Evaporative Towers
      </text>
      <text x="687" y="120" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Low PUE (~1.12), High WUE (~1.8 L/kWh)
      </text>
      <text x="687" y="136" textAnchor="middle" fontSize="8.5" fill="var(--danger)">
        Consumes local potable water!
      </text>

      <rect x="590" y="164" width="195" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="687" y="183" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Closed-Loop / Dry Chillers
      </text>
      <text x="687" y="200" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Near-zero WUE (~0.1 L/kWh),
      </text>
      <text x="687" y="216" textAnchor="middle" fontSize="8.5" fill="var(--warn)">
        Higher chiller power (PUE ~1.25)
      </text>
    </svg>
  );
}

export const datacenterEnergyWaterCarbonTopic: Topic = {
  id: 'datacenter-energy-water-and-embodied-carbon',
  number: '10.1',
  title: 'Datacenter PUE, WUE, Scope 2/3 Carbon & Lifecycle Energy Math',
  summary:
    'Quantify operational datacenter overhead (PUE), site water consumption (WUE), and upstream Scope 3 embodied silicon emissions, and compute per-query lifecycle footprints by hand.',
  status: 'ready',
  sections: [
    {
      id: 'pue-wue-and-scopes-1-2-3',
      number: '10.1.1',
      title: 'Datacenter PUE, WUE & Scopes 1, 2, 3 Carbon Accounting',
      depth: 'concept',
      summary:
        'Why per-query headlines mislead without PUE, WUE, and embodied Scope 3 amortization, and how evaporative cooling trades water for electricity.',
      terms: [
        'PUE (Power Usage Effectiveness)',
        'WUE (Water Usage Effectiveness)',
        'Scope 1 / 2 / 3 Emissions',
        'Embodied Carbon',
        'Location-Based vs. Market-Based',
      ],
      slides: [
        {
          id: 'datacenter-sustainability-primer',
          title: 'Is an AI Query "Just 1 Wh" or a Grid Crisis? Full-Lifecycle Vocabulary',
          subtitle: 'Every physical energy, water, and carbon accounting metric defined clearly',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Tiny per-query Wh numbers multiply across billions of requests, while clean grids shift the bottleneck from operational electricity to water and embodied GPU carbon.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Motivating Paradox:</strong> A single medium LLM query uses around{' '}
                  <strong>0.3–3 Wh</strong>—roughly running an LED bulb for 3 minutes. Yet utilities
                  delay coal-plant retirements and municipalities dispute water permits for 500 MW
                  AI campuses. Why? Volume (<MathFormula tex="10^9+" /> daily queries), reasoning-chain
                  multipliers (<MathFormula tex="20\times" /> tokens), cooling evaporation, and GPU
                  fabrication footprints!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">PUE &amp; WUE (Site Efficiency Metrics)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>PUE (Power Usage Effectiveness):</strong> Ratio of total datacenter
                      facility energy to IT equipment energy:{' '}
                      <MathFormula tex="\text{PUE} = E_{\text{total}} / E_{\text{IT}} \ge 1.0" />.
                      Hyperscalers hit <MathFormula tex="1.10\text{–}1.20" />; legacy enterprise
                      rooms average <MathFormula tex="1.5+" />.
                      <br />
                      <strong>WUE (Water Usage Effectiveness):</strong> Site liters of cooling water
                      consumed per kWh of IT compute:{' '}
                      <MathFormula tex="\text{WUE} = W_{\text{site}} / E_{\text{IT}}\;(\text{L/kWh})" />.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">GHG Protocol Scopes 1, 2 &amp; 3</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Scope 1:</strong> On-site fuel burned directly (diesel backup
                      generators, refrigerant leaks).
                      <br />
                      <strong>Scope 2:</strong> Purchased grid electricity (reported both{' '}
                      <em>location-based</em> via physical regional grid mix and{' '}
                      <em>market-based</em> via PPAs/RECs).
                      <br />
                      <strong>Scope 3:</strong> Upstream &amp; downstream value chain—crucially the{' '}
                      <strong>embodied carbon</strong> of fabricating GPUs, HBM, servers, and
                      building shells!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">The Often-Missed PUE–WUE Trade-off</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Engineers chasing ultra-low PUE (<MathFormula tex="1.08" />) often rely on{' '}
                    <strong>evaporative cooling towers</strong>, which evaporate clean municipal water
                    into the sky—creating severe local conflict in drought-prone basins (Arizona,
                    Spain, Chile).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Scope 2 location-based</strong> vs.{' '}
                <strong>market-based</strong> accounting causes confusion in sustainability reports:
                location-based measures the actual physical coal/gas/hydro electrons flowing off the
                local substation where the cluster runs, whereas market-based allows a company to
                subtract annual Renewable Energy Certificates (RECs) purchased thousands of miles
                away.
              </p>
            </>
          ),
        },
        {
          id: 'datacenter-flows-diagram',
          title: 'Physical Energy, Water & Embodied Silicon Flows',
          subtitle: 'Tracing electricity, evaporative cooling, and hardware manufacturing across a node',
          tag: 'Visual Model',
          takeaway:
            'Lowering PUE via evaporative cooling raises WUE; closed-loop liquid cooling with dry chillers protects watersheds at a modest electrical penalty.',
          visual: <DatacenterFlowsSvg />,
          notes: (
            <>
              <p>Read the diagram across its three physical domains:</p>
              <ol>
                <li>
                  <strong>Upstream Grid &amp; Fab (Left):</strong> Before a GPU serves token #1,
                  extreme-ultraviolet (EUV) lithography, high-purity wafer fabs, and CoWoS packaging
                  bake roughly <MathFormula tex="10\text{–}15\;\text{tCO}_2\text{e}" /> of Scope 3
                  embodied carbon into an 8-GPU server node.
                </li>
                <li>
                  <strong>Datacenter Boundary (Center):</strong> Every kWh going into GPU/CPU
                  silicon (<MathFormula tex="E_{\text{IT}}" />) requires an extra{' '}
                  <MathFormula tex="(\text{PUE} - 1) \cdot E_{\text{IT}}" /> kWh for power delivery
                  losses and cooling loops.
                </li>
                <li>
                  <strong>Watershed (Right):</strong> Remember to distinguish{' '}
                  <em>withdrawal</em> (water circulated and returned) from{' '}
                  <em>consumption</em> (water evaporated in cooling towers, permanently lost to the
                  local watershed). Direct-to-chip closed-loop liquid cooling with dry heat
                  exchangers cuts site WUE near zero!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'lifecycle-wh-query-worked-math',
          title: 'Worked Math: Full-Lifecycle Wh/Query & Scope 2 vs. Scope 3 Crossover',
          subtitle: 'Computing exact operational and embodied emissions per inference request by hand',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'On a 400 g/kWh grid, Scope 2 dominates (0.48g vs 0.05g); on a 40 g/kWh hydro grid, Embodied Scope 3 becomes >50% of per-query carbon!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Given: 8-GPU Inference Node (P_IT = 10.0 kW, PUE = 1.20, Throughput = 10,000 queries/hr, Embodied = 12,000 kgCO₂e)
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>1. Total Facility Power P_total:</span>
                    <span className="mono">10.0 kW × 1.20 = 12.0 kW (12,000 Wh/hr)</span>
                  </div>
                  <div className="kv-row">
                    <span>2. Operational Energy per Query:</span>
                    <span className="mono">12,000 Wh/hr ÷ 10,000 q/hr = <strong>1.20 Wh/query</strong> (1.00 IT + 0.20 cooling)</span>
                  </div>
                  <div className="kv-row">
                    <span>3. Operational Scope 2 (400 gCO₂e/kWh avg grid):</span>
                    <span className="mono">1.20 Wh × 0.40 g/Wh = <strong>0.480 gCO₂e/query</strong></span>
                  </div>
                  <div className="kv-row">
                    <span>4. Embodied Scope 3 (24,000 active hrs ≈ 4 yr @ 68.5% util = 2.4 × 10⁸ queries):</span>
                    <span className="mono">12,000,000 g ÷ 240,000,000 q = <strong>0.050 gCO₂e/query</strong></span>
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">
                    Grid Decarbonization Shift: 400 g/kWh Mixed Grid vs. 40 g/kWh Hydro/Nuclear Grid
                  </div>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Scenario</th>
                        <th>Operational Scope 2</th>
                        <th>Embodied Scope 3</th>
                        <th>Total / Query</th>
                        <th>Dominant Driver</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Mixed Grid (400 g/kWh, 4-yr life)</td>
                        <td className="mono">0.480 g (90.6%)</td>
                        <td className="mono">0.050 g (9.4%)</td>
                        <td className="mono" style={{ fontWeight: 700 }}>0.530 gCO₂e</td>
                        <td className="mono" style={{ color: 'var(--accent)' }}>Grid + PUE</td>
                      </tr>
                      <tr className="state-trace-row changed">
                        <td style={{ fontWeight: 600 }}>Clean Grid (40 g/kWh, 4-yr life)</td>
                        <td className="mono">0.048 g (49.0%)</td>
                        <td className="mono" style={{ color: 'var(--purple)', fontWeight: 700 }}>0.050 g (51.0%)</td>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>0.098 gCO₂e</td>
                        <td className="mono" style={{ color: 'var(--purple)' }}>Embodied Scope 3!</td>
                      </tr>
                      <tr className="state-trace-row fault">
                        <td style={{ fontWeight: 600 }}>Clean Grid + Early 2-yr Refresh</td>
                        <td className="mono">0.048 g (32.4%)</td>
                        <td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>0.100 g (67.6%)</td>
                        <td className="mono" style={{ fontWeight: 700 }}>0.148 gCO₂e</td>
                        <td className="mono" style={{ color: 'var(--danger)' }}>Short Lifespan Waste!</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.83rem' }}>
                    <strong>Key Insight:</strong> Retiring GPUs after 2 years instead of 4 years
                    doubles embodied carbon per query (<span className="mono">0.05g → 0.10g</span>),
                    wiping out gains from marginal PUE tweaks on clean grids!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this connects hardware depreciation policy to climate ethics:
                because hyperscalers often replace flagship training GPUs every 2–3 years to stay at
                the frontier, <strong>repurposing</strong> older Hopper/Ampere nodes for batch
                embeddings, distilled inference, or academic compute extends amortization to 5–6
                years and cuts per-query Scope 3 emissions nearly in half!
              </p>
            </>
          ),
        },
        {
          id: 'workload-energy-comparison-check',
          title: 'Energy Across AI Workloads & Check',
          subtitle: 'Why reasoning chains and video generation dwarf standard text search',
          tag: 'Workload Scale & Check',
          takeaway:
            'Query energy varies by 3+ orders of magnitude from lightweight routing/search to long-context reasoning and video synthesis.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Typical Total Datacenter Energy per Request (Wh/request, PUE ≈ 1.15)"
                defaultScale="log"
                items={[
                  {
                    label: 'Keyword Web Search + Lightweight Ranker',
                    sublabel: 'CPU/SSD index lookup',
                    value: 0.3,
                    displayValue: '~0.3 Wh',
                    tone: 'ok',
                  },
                  {
                    label: 'Standard LLM Chat Query (8B–70B, ~500 tokens)',
                    sublabel: 'Continuous batching + FP8 quantization',
                    value: 1.2,
                    displayValue: '~0.5–2.0 Wh',
                    tone: 'accent',
                  },
                  {
                    label: 'Test-Time Reasoning Model (15,000 thinking tokens)',
                    sublabel: 'KV-cache memory-bandwidth bound decode',
                    value: 25,
                    displayValue: '~15–40 Wh',
                    tone: 'warn',
                  },
                  {
                    label: 'Short HD AI Video Clip (1080p, 5–10 sec diffusion)',
                    sublabel: 'Spatiotemporal 3D attention denoising',
                    value: 450,
                    displayValue: '~300–900 Wh',
                    tone: 'danger',
                  },
                ]}
                footnote="Approximate order-of-magnitude lifecycle benchmarks; exact values depend on batch size, quantization (FP8/INT4), and KV-cache hit rate."
              />

              <CheckQuestion
                prompt="A cloud AI provider moves an inference cluster from a 500 gCO2e/kWh coal-heavy grid (PUE 1.12, WUE 1.9 L/kWh) to a hydro-powered desert region with dry chillers (40 gCO2e/kWh, PUE 1.26, WUE 0.05 L/kWh) and extends server lifespan from 3 to 5 years. Which statement accurately describes the outcome?"
                scenario="Throughput and IT compute power remain fixed."
                options={[
                  {
                    id: 'a',
                    label: 'Higher PUE (1.26 vs 1.12) guarantees higher total carbon emissions',
                    detail: 'Ignores 12.5x drop in grid carbon intensity',
                  },
                  {
                    id: 'b',
                    label: 'Site water drops >95%, operational carbon drops ~91%, and amortized Scope 3 drops 40% despite the slightly higher PUE',
                    detail: '1.26×40 = 50.4 g/query-kWh vs 1.12×500 = 560 g/query-kWh',
                  },
                  {
                    id: 'c',
                    label: 'Embodied Scope 3 becomes zero because hydro electricity powers the inference servers',
                    detail: 'Upstream chip fab carbon occurred prior to delivery',
                  },
                  {
                    id: 'd',
                    label: 'Evaporative towers would still be better because PUE is the sole metric in GHG Scope 2',
                    detail: 'Ignores WUE watershed impact and grid intensity',
                  },
                ]}
                correctId="b"
                explanation="Operational carbon per IT kWh drops from 1.12 × 500 = 560 g to 1.26 × 40 = 50.4 g (−91%), site water drops from 1.9 to 0.05 L/kWh (−97%), and extending lifespan from 3 to 5 years cuts amortized Scope 3 by 40%."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>model routing</strong> (sending simple queries to a distilled 8B
                model or BM25 search and reserving giant reasoning models only for genuinely hard
                problems) is simultaneously a <em>latency win</em>, a <em>GPU CapEx win</em>, and
                a <em>10–20× sustainability win</em>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
