import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { DatacenterCarbonPueLab } from './labs/DatacenterCarbonPueLab';

const CARBON_SCHEDULER_CODE = `from dataclasses import dataclass

@dataclass
class BatchJob:
    job_id: str
    duration_hr: int
    power_mw: float
    sla_deadline_hr: int  # max hours we can wait from t=0

def pick_green_dispatch_hour(
    job: BatchJob,
    marginal_gco2_kwh: list[float],  # 24h forecast from grid telemetry
    carbon_cap_gco2_kwh: float = 280.0,
) -> dict:
    # Candidate start hours within [0, sla_deadline_hr]
    max_start = max(0, min(job.sla_deadline_hr, len(marginal_gco2_kwh) - job.duration_hr))
    best_hour = 0
    best_avg = float("inf")
    for s in range(max_start + 1):
        window_avg = sum(marginal_gco2_kwh[s : s + job.duration_hr]) / job.duration_hr
        if window_avg < best_avg:
            best_avg = window_avg
            best_hour = s

    immediate_avg = sum(marginal_gco2_kwh[: job.duration_hr]) / job.duration_hr
    saved_kg = (immediate_avg - best_avg) * job.power_mw * job.duration_hr * 1000.0 / 1000.0
    return {
        "dispatch_hour": best_hour,
        "expected_gco2_kwh": round(best_avg, 1),
        "exceeds_soft_cap": best_avg > carbon_cap_gco2_kwh,
        "saved_kg_co2e": round(saved_kg, 1),
    }`;

export const scalingLawsGreenOpsTopic: Topic = {
  id: 'scaling-laws-greenops-and-grid-ppas',
  number: '10.2',
  title: 'Scaling Laws vs. Inference Dominance, Carbon-Aware Scheduling & GreenOps',
  summary:
    'Derive training vs. inference break-even energy horizons, contrast real temporal/spatial load shifting and 24/7 hourly PPAs against paper REC accounting, and build Staff GreenOps telemetry.',
  status: 'ready',
  sections: [
    {
      id: 'training-vs-inference-and-carbon-scheduling',
      number: '10.2.1',
      title: 'Training vs. Inference Lifecycle, Carbon-Aware Batching & Hardware Lifespan',
      depth: 'mechanism',
      summary:
        'Why serving inference overtakes pretraining energy at scale, how carbon-aware batching exploits diurnal solar/wind curves, and why unbundled RECs mask peak fossil usage.',
      terms: [
        'Training-Inference Crossover',
        'MFU (Model FLOPs Utilization)',
        'Carbon-Aware Temporal Shifting',
        '24/7 Hourly CFE vs. Annual RECs',
        'Jevons Paradox',
      ],
      slides: [
        {
          id: 'training-vs-inference-lifecycle',
          title: 'Training Headlines vs. Inference Reality (and Jevons Paradox)',
          subtitle: 'Why cumulative serving energy overtakes pretraining once products reach scale',
          tag: 'Lifecycle Dynamics',
          fragments: 2,
          takeaway:
            'Pretraining is a large one-time capital expenditure of energy, whereas inference is an unbounded operational stream that dominates cumulative fleet demand.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Lifecycle Shift:</strong> Pretraining a 70B–400B model burns
                  megawatt-hours over weeks and dominates media headlines. Yet once deployed to
                  tens of millions of daily users, cumulative <strong>inference + post-training
                  refresh + reasoning chains</strong> quickly surpasses the original training run!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Training Energy vs. Serving Stream</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Training a model once on <MathFormula tex="D" /> tokens costs fixed{' '}
                      <MathFormula tex="\approx 6 N D" /> FLOPs. Serving <MathFormula tex="Q" />{' '}
                      queries costs <MathFormula tex="Q \cdot e_{\text{query}}" />. At{' '}
                      <MathFormula tex="100\text{M}" /> daily queries (<MathFormula tex="36.5\text{B}" />
                      /yr), inference often matches pretraining energy within 3–12 months!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Jevons Paradox (Rebound Effect)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Making inference <MathFormula tex="10\times" /> cheaper per token (via FP8,
                      MoE sparsity, speculative decoding) rarely reduces total datacenter power—it
                      unlocks agentic loops, 20-step reasoning, and always-on video/code indexing,
                      driving <strong>total</strong> fleet energy upward!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Why Efficiency Alone Never Caps Absolute Emissions</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Hardware efficiency (<MathFormula tex="\text{FLOP/Watt}" />) must be paired with{' '}
                    <strong>grid decarbonization</strong> (24/7 clean supply) and{' '}
                    <strong>workload discipline</strong> (routing, caching, batching) to lower real
                    emissions.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This explains why GreenOps teams measure <em>both</em>{' '}
                <strong>carbon intensity per unit of work</strong> (e.g.,{' '}
                <MathFormula tex="\text{gCO}_2\text{e / 1k tokens}" />) and{' '}
                <strong>absolute fleet MWh / emissions budgets</strong>—because Jevons Paradox means
                unit efficiency wins get eaten by volume expansion if left unmonitored.
              </p>
            </>
          ),
        },
        {
          id: 'training-vs-inference-crossover-derivation',
          title: 'Deriving Training Energy & Inference Break-Even Horizon',
          subtitle: 'From 6ND scaling-law FLOPs and MFU to exact crossover query volume Q*',
          tag: 'Formal Derivation',
          takeaway:
            'Pretraining a 70B model on 15T tokens consumes ~4.2 GWh, which 100M daily 1.2 Wh queries equal in just 35 days!',
          visual: (
            <Derivation
              title="Training Energy vs. Cumulative Inference Break-Even Q*"
              steps={[
                {
                  label: '1. Total Training Compute (Chinchilla / Dense Transformer FLOPs)',
                  tex: 'C_{\\text{train}} \\approx 6 \\cdot N \\cdot D',
                  note: 'N = active parameters (e.g. 70 × 10⁹), D = training tokens (e.g. 15 × 10¹² -> C = 6.3 × 10²⁴ FLOPs).',
                },
                {
                  label: '2. Convert FLOPs to Datacenter Electricity via MFU & Hardware Efficiency',
                  tex: 'E_{\\text{train}} = \\frac{C_{\\text{train}}}{\\text{MFU} \\cdot \\text{FLOP/s}_{\\text{peak}} \\cdot 3600} \\cdot P_{\\text{node}} \\cdot \\text{PUE}',
                  note: 'At ~40% MFU on 1,000 H100s (BF16 989 TFLOP/s, ~10.2 kW/8-GPU + PUE 1.15), E_train ≈ 4.2 GWh (4.2 × 10⁹ Wh).',
                },
                {
                  label: '3. Solve for Inference Crossover Query Count Q*',
                  tex: 'Q^* = \\frac{E_{\\text{train}}}{e_{\\text{query}}} = \\frac{4.2 \\times 10^9\\;\\text{Wh}}{1.2\\;\\text{Wh/query}} = 3.5 \\times 10^9\\;\\text{queries}',
                  note: 'At 100 million queries/day, inference consumes 120 MWh/day and crosses the entire pretraining energy in 35 days!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how sensitive <MathFormula tex="E_{\text{train}}" /> is to{' '}
                <strong>Model FLOPs Utilization (MFU)</strong>: if poor communication overlap or
                frequent checkpoint stalls drop MFU from <MathFormula tex="45\%" /> to{' '}
                <MathFormula tex="22.5\%" />, the cluster stays powered on twice as long and burns{' '}
                <strong>double</strong> the electricity for the exact same model weights!
              </p>
            </>
          ),
        },
        {
          id: 'carbon-aware-scheduling-and-ppas',
          title: 'Carbon-Aware Batch Scheduling, Hardware Lifespan & Real Grid PPAs',
          subtitle: 'Separating physical grid decarbonization from paper REC accounting',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'Temporal shifting moves flexible batch jobs into solar/wind surpluses, whereas unbundled annual RECs ignore hourly coal/gas dispatch.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Temporal &amp; Spatial Carbon-Aware Shifting</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Temporal Shifting:</strong> Overnight evals, re-indexing, batch
                    embeddings, and checkpointed training have 6–24h SLA slack. Pausing or
                    throttling during 18:00–22:00 gas-peaker hours and bursting during midday solar
                    surplus cuts marginal emissions by <strong>30–60%</strong>.
                    <br />
                    <strong>Spatial Shifting:</strong> Route stateless batch training to hydro/wind
                    regions (Quebec, Nordic, Pacific NW) when egress &amp; data-residency rules
                    allow.
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Annual RECs vs. 24/7 Hourly Carbon-Free Energy</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Unbundled Annual RECs (Loophole):</strong> Buying cheap wind credits
                    generated in July at noon to claim &ldquo;100% renewable&rdquo; for a cluster
                    burning coal at 21:00 in January. Physical grid CO₂e barely changes!
                    <br />
                    <strong>24/7 Hourly-Matched PPA (CFE):</strong> Contracts clean firm power
                    (nuclear, geothermal, hydro, or solar + storage) matched{' '}
                    <em>hour-by-hour on the same local grid</em>.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Hardware Lifespan Extension &amp; Embodied Reduction</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Cascading 3-year-old training GPUs into 2–3 additional years of batch
                    inference, CPU/SSD tier consolidation, and modular power-supply repairs amortizes
                    fab Scope 3 carbon over 5–6 years instead of 3.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Use Marginal Intensity, Not Average Grid Intensity, for Scheduling">
                  When you spin up a 5 MW training job, you do not get the grid&apos;s average
                  hydro share—you force the <strong>marginal</strong> generator (usually a natural
                  gas peaker or coal plant unless solar/wind is being curtailed!) to ramp up.
                  Carbon-aware schedulers optimize against <em>marginal</em> grid emissions.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look closely at the distinction between <strong>average</strong> and{' '}
                <strong>marginal</strong> carbon intensity (used by Electricity Maps and WattTime):
                if a hydro dam is already running at 100% capacity, adding 10 MW of AI load forces a
                gas turbine to spin up—so your <em>marginal</em> footprint is ~450 gCO₂e/kWh even if
                the regional average says 120 gCO₂e/kWh! Only during renewable{' '}
                <strong>curtailment</strong> (excess midday solar/wind that would otherwise be
                wasted) does marginal carbon drop near zero.
              </p>
            </>
          ),
        },
        {
          id: 'carbon-scheduler-code-and-check',
          title: 'Carbon-Aware Batch Dispatcher in Python & Check',
          subtitle: 'Sliding-window SLA dispatch over 24-hour marginal grid intensity forecasts',
          tag: 'Code & Check',
          takeaway:
            'A 10-line sliding-window check inside a batch orchestrator trims peak fossil emissions without violating job deadlines.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Carbon-Aware Batch Job Dispatcher"
                filename="carbon_scheduler.py"
                language="python"
                code={CARBON_SCHEDULER_CODE}
                steps={[
                  {
                    title: 'Bound Search by SLA Deadline Slack',
                    lines: [15, 16],
                    tag: 'SLA Guard',
                    explanation:
                      'Clamps candidate start hours to [0, sla_deadline_hr] so latency-sensitive jobs never miss customer deadlines.',
                  },
                  {
                    title: 'Find Lowest Marginal-Carbon Window',
                    lines: [19, 20, 21, 22, 23],
                    tag: 'Optimization',
                    explanation:
                      'Evaluates average marginal grid gCO2e/kWh over every contiguous duration_hr block within slack.',
                  },
                  {
                    title: 'Quantify Physical kgCO2e Saved vs. FIFO',
                    lines: [25, 26, 27, 28, 29, 30],
                    tag: 'Telemetry',
                    explanation:
                      'Logs exact physical kgCO2e avoided relative to immediate execution and flags if even the best window exceeds the carbon budget cap.',
                  },
                ]}
              />

              <CheckQuestion
                prompt="A company runs a 50 MW AI training cluster 24/7 in a coal-heavy grid (marginal intensity 750 gCO2e/kWh at night), buys cheap unbundled annual solar RECs from another state equal to its annual MWh, and advertises 'Zero-Carbon AI Training.' Why do Staff GreenOps engineers reject this claim?"
                scenario="Market-based Scope 2 reports 0 tCO2e; location-based physical grid dispatch still burns coal."
                options={[
                  {
                    id: 'a',
                    label: 'Annual unbundled RECs do not match hourly physical load on the local grid—meaning the cluster still drives marginal coal generation every night',
                    detail: '24/7 hourly CFE matching or physical temporal shifting is needed',
                  },
                  {
                    id: 'b',
                    label: 'Solar RECs cannot legally offset GPU workloads above PUE 1.15',
                    detail: 'PUE is unrelated to REC eligibility',
                  },
                  {
                    id: 'c',
                    label: 'Training compute energy is classified under Scope 1 diesel emissions',
                    detail: 'Purchased electricity is Scope 2',
                  },
                  {
                    id: 'd',
                    label: 'Solar RECs eliminate embodied Scope 3 wafer-fab carbon instead of Scope 2',
                    detail: 'RECs apply to Scope 2 market-based reporting',
                  },
                ]}
                correctId="a"
                explanation="Unbundled annual RECs let buyers run heavy fossil loads at peak/night hours while purchasing surplus daytime credits elsewhere—creating a paper-zero claim without reducing real hourly coal/gas dispatch."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the <strong>GHG Protocol Scope 2 update discussions</strong> and
                Google/Microsoft <strong>24/7 CFE</strong> programs address this: reporting both
                location-based and hourly-matched clean energy exposes whether clean supply actually
                coincided in time and grid topology with GPU power draw.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'staff-greenops-telemetry-and-lab',
      number: '10.2.2',
      title: 'Staff GreenOps Telemetry & Interactive Datacenter Carbon/PUE Lab',
      depth: 'internals',
      summary:
        'Instrument GPU NVML power counters, workload attribution, and carbon SLOs in production, and explore lifecycle trade-offs in the interactive lab.',
      terms: ['GreenOps Telemetry', 'Carbon SLO', 'NVML Power Attribution', 'Carbon-per-Token'],
      slides: [
        {
          id: 'greenops-telemetry-pipeline',
          title: 'Staff GreenOps Architecture: From GPU Watt Counters to Carbon SLOs',
          subtitle: 'Making energy, water, and Scope 2/3 visibility first-class observability metrics',
          tag: 'Production Telemetry',
          takeaway:
            'You cannot optimize carbon you do not attribute; GreenOps binds NVML power counters, PUE/WUE site factors, and grid feeds per model and tenant.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Production GreenOps Telemetry & Carbon SLO Pipeline"
                actors={[
                  { id: 'gpu', label: 'GPU Node', sublabel: 'NVML / DCGM' },
                  { id: 'bms', label: 'Facility BMS', sublabel: 'Live PUE / WUE' },
                  { id: 'grid', label: 'Grid API', sublabel: 'WattTime / ElecMaps' },
                  { id: 'obs', label: 'GreenOps Store', sublabel: 'Carbon SLOs' },
                ]}
                steps={[
                  {
                    from: 'gpu',
                    to: 'obs',
                    label: 'Emit GPU Joules per Request / Job',
                    detail: 'Sample DCGM power draw (W), attribute to active vLLM batch / training job_id, and amortize Scope 3 node depreciation.',
                    cost: '10s scrape',
                  },
                  {
                    from: 'bms',
                    to: 'obs',
                    label: 'Multiply by Live Regional PUE & WUE',
                    detail: 'Apply site chiller/UPS overhead (PUE 1.18) and evaporative water factor (WUE 1.2 L/kWh).',
                    cost: '1m rollup',
                  },
                  {
                    from: 'grid',
                    to: 'obs',
                    label: 'Join Hourly Marginal gCO₂e/kWh',
                    detail: 'Combine real-time grid carbon intensity with 24/7 hourly CFE PPA match rate.',
                    cost: '5m sync',
                  },
                  {
                    from: 'obs',
                    to: 'gpu',
                    label: 'Alert / Throttle Non-Critical Batch on SLO Breach',
                    detail: 'Expose gCO2e/1k-tokens and Liters/1k-requests on service dashboards; pause deferrable backfill if marginal grid spikes.',
                    kind: 'return',
                    cost: 'SLO gate',
                  },
                ]}
              />

              <Callout kind="production" title="Avoid Idle-GPU Zombie Tax">
                An idle 8-GPU H100 node still draws ~1.5–2.2 kW at the wall while silently burning
                through its 4-year embodied carbon clock! Autoscaling down underutilized inference
                replicas and bin-packing dev notebooks cuts both cloud spend and carbon immediately.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how naturally GreenOps aligns with FinOps: idle GPU waste, unbatched decode,
                over-provisioned model sizes, and blind full-precision (FP16 instead of FP8/INT4)
                serving hurt <em>both</em> dollar unit economics and lifecycle carbon.
              </p>
            </>
          ),
        },
        {
          id: 'chap10-interactive-lab',
          title: 'Interactive Lab: Datacenter Wh/Query, PUE/WUE & Carbon Scheduler',
          subtitle: 'Explore the Scope 2 vs. Scope 3 crossover, evaporative water trade-offs, and PPA illusions',
          tag: 'Interactive Lab',
          takeaway:
            'Decarbonizing the grid shifts focus to hardware lifespan (Scope 3) and dry cooling (WUE), while temporal shifting cuts real peak emissions.',
          visual: <DatacenterCarbonPueLab />,
          notes: (
            <>
              <p>Try these three experiments in the lab above:</p>
              <ol>
                <li>
                  <strong>Tab 1 (Scope 3 Crossover):</strong> Click the{' '}
                  <em>Clean Hydro + Dry Chiller (35 g/kWh, 5yr)</em> preset, then slide Hardware
                  Lifespan down from <code>5.0 yr</code> to <code>2.0 yr</code>. Watch Embodied Scope
                  3 overtake Operational Scope 2 completely!
                </li>
                <li>
                  <strong>Tab 1 (PUE vs. WUE):</strong> Compare the <em>Hyperscale Evap</em> preset
                  (low PUE 1.12, high water 1.50 L/1k queries) against <em>Clean Hydro + Dry</em>{' '}
                  (higher PUE 1.24, near-zero water 0.08 L/1k queries).
                </li>
                <li>
                  <strong>Tab 2 (REC Greenwashing vs. Temporal Shift):</strong> Switch between{' '}
                  <em>3. Run Peak + Annual Paper RECs</em> (reports 0 kgCO₂e on paper while burning
                  600+ g/kWh peak fossil!) and <em>2. Carbon-Aware Temporal Shift</em> (moves load to
                  11:00–15:00 solar dip for real physical cuts).
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
