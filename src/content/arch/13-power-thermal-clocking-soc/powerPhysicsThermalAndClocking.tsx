import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { PowerThermalSocLab } from './labs/PowerThermalSocLab';

function ThermalRcAndClockTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Silicon thermal resistance network from junction to ambient alongside H-tree and mesh clock distribution showing skew and jitter timing impact"
    >
      <defs>
        <marker id="pwrArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Thermal Resistance Network */}
      <rect x="12" y="10" width="388" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="206" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        Thermal RC Network: T_j = T_amb + P × R_θ,JA
      </text>

      {[
        { x: 28, title: 'Silicon Die (T_j)', sub: 'Heat Source P', col: 'var(--danger)' },
        { x: 126, title: 'R_θ,JC (TIM1)', sub: '0.05 °C/W', col: 'var(--warn)' },
        { x: 224, title: 'R_θ,CS (TIM2)', sub: '0.04 °C/W', col: 'var(--purple)' },
        { x: 320, title: 'R_θ,SA (Sink)', sub: '0.13 °C/W', col: 'var(--accent)' },
      ].map((n, idx) => (
        <g key={n.title}>
          <rect x={n.x} y="54" width="76" height="48" rx="6" fill="var(--bg-elevated)" stroke={n.col} />
          <text x={n.x + 38} y="74" textAnchor="middle" fontSize="8" fontWeight="700" fill={n.col}>
            {n.title}
          </text>
          <text x={n.x + 38} y="90" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {n.sub}
          </text>
          {idx < 3 && (
            <line x1={n.x + 76} y1="78" x2={n.x + 98} y2="78" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#pwrArrow)" />
          )}
        </g>
      ))}

      <rect x="28" y="118" width="356" height="84" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="206" y="137" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Worked Server Thermal Budget (P = 300 W, T_amb = 25 °C)
      </text>
      <text x="206" y="155" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Air R_θ,JA = 0.22 °C/W → T_j = 25 + 300×0.22 = 91 °C (near throttle!)
      </text>
      <text x="206" y="172" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        DLC Cold Plate R_θ = 0.08 °C/W → T_j = 25 + 300×0.08 = 49 °C!
      </text>
      <text x="206" y="190" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Thermal capacitance C_θ slows heat rise across seconds (enables PL2 bursts)
      </text>

      {/* Right: Clock Distribution Tree */}
      <rect x="414" y="10" width="394" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="611" y="30" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--accent)">
        Clock Distribution (H-Tree + Spine Mesh) &amp; Timing Skew
      </text>

      {/* Mini H-tree */}
      <rect x="434" y="48" width="168" height="104" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <circle cx="518" cy="100" r="7" fill="var(--accent)" />
      <text x="518" y="64" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--accent)">
        Balanced H-Tree (Equal Wire Length)
      </text>
      <line x1="470" y1="100" x2="566" y2="100" stroke="var(--accent)" strokeWidth="2" />
      <line x1="470" y1="76" x2="470" y2="124" stroke="var(--accent)" strokeWidth="2" />
      <line x1="566" y1="76" x2="566" y2="124" stroke="var(--accent)" strokeWidth="2" />
      <line x1="454" y1="76" x2="486" y2="76" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="454" y1="124" x2="486" y2="124" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="550" y1="76" x2="582" y2="76" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="550" y1="124" x2="582" y2="124" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="518" y="143" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Burns ~25–35% of dynamic chip power!
      </text>

      <rect x="614" y="48" width="180" height="104" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="704" y="67" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">
        Skew &amp; Jitter Eat Timing
      </text>
      <text x="704" y="87" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        T_clk ≥ t_cq + t_comb + t_su + |skew|
      </text>
      <text x="704" y="106" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">
        Hold: t_cq + t_comb,min ≥ t_h + skew
      </text>
      <text x="704" y="128" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        Hold violations CANNOT be fixed
      </text>
      <text x="704" y="141" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        by lowering clock frequency!
      </text>

      <rect x="434" y="162" width="360" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="614" y="180" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--accent)">
        Clock Grid / Mesh (High-GHz CPUs) averages out local PVT skew (~5–10 ps)
      </text>
      <text x="614" y="194" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        while Integrated Clock Gating (ICG) shuts off idle sub-trees to reclaim capacitance
      </text>
    </svg>
  );
}

export const powerPhysicsThermalAndClockingTopic: Topic = {
  id: 'power-physics-thermal-and-clocking',
  number: '11.1',
  title: 'CMOS Power Physics, Thermal Resistance, EDP Optimality & Runaway',
  summary:
    'Dynamic vs. static subthreshold leakage power, Cauer/Foster thermal resistance networks (R_θ), clock distribution skew/jitter, alpha-power DVFS scaling, Energy-Delay Product (EDP) optimality, and thermal runaway physics.',
  status: 'ready',
  sections: [
    {
      id: 'dynamic-leakage-thermal-and-clocks',
      number: '11.1.1',
      title: 'Dynamic vs. Static Leakage Power, Thermal Resistance R_θ & Clock Trees',
      depth: 'concept',
      summary:
        'Decompose total silicon power into dynamic switching and temperature-dependent leakage, compute junction temperature via thermal resistance networks, and trace how clock trees consume power and timing margin.',
      prerequisites: [
        'Arch Chapter 1 (Power Wall P = C·V²·f & Sequential Flip-Flop Setup/Hold Timing)',
      ],
      terms: [
        'Dynamic Switching Power (α·C·V²·f)',
        'Static Leakage Power (I_leak)',
        'Thermal Resistance (R_θ,JA)',
        'H-Tree / Clock Mesh',
        'Clock Skew & Jitter',
      ],
      slides: [
        {
          id: 'dynamic-vs-static-power-budget',
          title: 'Dynamic Switching vs. Static Leakage Power (Post-Dennard Reality)',
          subtitle: 'Why leakage power climbed from <5% in 1995 to 25–40% of modern datacenter CPU power.',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'Total chip power equals dynamic switching (α·C·V²·f) plus short-circuit and exponential temperature-dependent static leakage (V·I_leak(V, T_j)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={0}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title">Dynamic Power (Switching + Short-Circuit)</div>
                    <MathFormula tex="P_{\text{dyn}} = \alpha \cdot C_{\text{eff}} \cdot V_{dd}^2 \cdot f + P_{\text{sc}}" display />
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0' }}>
                      Charging and discharging gate/wire capacitance <code>C_eff</code> at frequency <code>f</code>{' '}
                      with activity factor <code>α ∈ [0, 1]</code> (e.g., clock tree <code>α=1.0</code>, integer ALU{' '}
                      <code>α≈0.15</code>, dense AVX-512 FMA <code>α≈0.65</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title">Static Leakage Power (Subthreshold + Gate)</div>
                    <MathFormula tex="P_{\text{stat}} = V_{dd} \cdot I_{\text{sub},0} \cdot e^{-\frac{q V_{th}}{n k_B T_j}} + V_{dd} \cdot I_{\text{gate}}" display />
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0' }}>
                      Transistors are imperfect switches! Lowering threshold voltage <code>V_th</code> so chips switch
                      at <code>0.7–1.0 V</code> causes subthreshold leakage to surge exponentially with both lower{' '}
                      <code>V_th</code> and higher junction temperature <code>T_j</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <MetricChart
                  title="Power Breakdown of a 300 W Server CPU Socket at 85 °C Junction Temp"
                  defaultScale="linear"
                  allowScaleToggle={true}
                  items={[
                    {
                      label: 'Core Logic & Execution (Dynamic)',
                      sublabel: 'ALUs, FMA, OOO schedulers, L1/L2',
                      value: 125,
                      displayValue: '125 W (42%)',
                      tone: 'accent',
                    },
                    {
                      label: 'Clock Distribution Tree (Dynamic)',
                      sublabel: 'PLL, H-tree, spine grid toggling at f',
                      value: 65,
                      displayValue: '65 W (22%)',
                      tone: 'purple',
                    },
                    {
                      label: 'Static Subthreshold & Gate Leakage',
                      sublabel: 'Burns watts even when α = 0 unless power-gated!',
                      value: 75,
                      displayValue: '75 W (25%)',
                      tone: 'danger',
                    },
                    {
                      label: 'Uncore / Memory & PCIe SerDes PHYs',
                      sublabel: 'IOD, DDR5 controllers, Infinity Fabric/UPI',
                      value: 35,
                      displayValue: '35 W (11%)',
                      tone: 'warn',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 1, we introduced the Dennard scaling wall via <code>P = C·V²·f</code>. At Staff/Principal
                depth, two additional realities govern every modern SoC:
              </p>
              <ul>
                <li>
                  <strong>Clock Power Dominance:</strong> Unlike combinational gates that switch only when data changes,
                  ungated clock spines switch <em>twice every cycle</em> (rising + falling edge, <code>α = 1</code>),
                  burning 20–35% of dynamic power!
                </li>
                <li>
                  <strong>Static Leakage Floor:</strong> Because thermal noise (<code>k_B T / q ≈ 26 mV</code>) prevents
                  transistor subthreshold slope from dropping below ~60 mV/decade, shrinking <code>V_th</code> below{' '}
                  <code>~0.3 V</code> leaks tens of watts even when cores are completely idle — motivating{' '}
                  <strong>MTCMOS power gating</strong>!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'thermal-resistance-and-clock-trees',
          title: 'Thermal Resistance Networks (R_θ) & Clock Distribution Trees',
          subtitle: 'Ohm’s-law heat flow from die junction to datacenter air/liquid, and why clock skew breaks hold timing.',
          tag: 'Physical Design',
          fragments: 2,
          takeaway:
            'Steady-state silicon temperature obeys T_j = T_amb + P·R_θ,JA, while clock H-trees/meshes trade ~30% dynamic power to keep skew and jitter within picosecond timing budgets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <ThermalRcAndClockTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)' }}>
                    <div className="panel-box-title">Transient Thermal Capacitance (C_θ)</div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Heat capacity acts like a giant RC capacitor: a tiny bare-die hot spot heats in{' '}
                      <strong>milliseconds</strong>, the copper IHS/cold plate in <strong>seconds</strong>, and the
                      chassis heatsink over <strong>tens of seconds</strong> — creating the exact physical window for{' '}
                      <code>RAPL PL2</code> turbo bursts!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)' }}>
                    <div className="panel-box-title">Clock Skew vs. Clock Jitter</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Spatial Skew:</strong> Fixed arrival-time offset between Flip-Flop A and Flip-Flop B due
                        to wire mismatch, process variation, or thermal gradients.
                      </li>
                      <li>
                        <strong>Temporal Jitter:</strong> Cycle-to-cycle period wobble from PLL phase noise or V_dd droop
                        on clock buffers — shrinks effective setup period without helping hold!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="invariant" title="Setup Failure Can Be Clocked Down; Hold Failure Kills Silicon">
                Look closely at the two sequential timing equations from Chapter 1:
                <br />• <strong>Setup:</strong> <code>T_clk ≥ t_cq + t_comb + t_su + |skew| + jitter</code>. If a chip has
                a setup path defect, lowering frequency (<code>↑ T_clk</code>) or raising voltage recovers it.
                <br />• <strong>Hold:</strong> <code>t_cq + t_comb,min ≥ t_h + skew</code>. Clock period{' '}
                <code>T_clk</code> cancels out completely! A hold violation caused by excessive positive clock skew fails
                at <em>1 Hz just as fatally as at 5 GHz</em>.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-11-1-1',
          title: 'Checkpoint: Thermal Resistance & Clock Skew Physics',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="A 350 W server processor runs in a 30 °C datacenter aisle. Under an air heatsink (R_θ,JA = 0.22 °C/W), what is its steady-state junction temperature T_j, and if an aging solder joint increases clock skew across a short shift-register path so hold time fails, will lowering the clock from 4.0 GHz to 1.0 GHz fix the crash?"
              options={[
                {
                  id: 'a',
                  label: 'T_j = 107 °C; yes, 4× slower clock gives 4× more hold margin',
                  detail: 'Hold timing depends directly on clock period T_clk',
                },
                {
                  id: 'b',
                  label: 'T_j = 107 °C (exceeds ~95–100 °C Tj_max, throttling!); NO, hold violations are frequency-independent',
                  detail: 'Hold checks compare min path delay against t_h + skew on the SAME clock edge, so lowering f does not fix hold',
                },
                {
                  id: 'c',
                  label: 'T_j = 77 °C; no, hold failures only happen above 100 °C',
                  detail: '350 × 0.22 = 77 °C total without adding ambient',
                },
                {
                  id: 'd',
                  label: 'T_j = 65 °C; yes, dynamic power drops 4× so clock skew vanishes',
                  detail: 'Skew is purely a function of frequency',
                },
              ]}
              correctId="b"
              explanation="T_j = T_amb + P·R_θ,JA = 30 + (350 × 0.22) = 30 + 77 = 107 °C — well past typical ~95–100 °C Tj_max, forcing thermal throttling or requiring Direct Liquid Cooling! Moreover, hold time checks whether the new data arrives AFTER the capturing flip-flop's hold window on the same launching clock edge, which is completely independent of T_clk."
            />
          ),
          notes: (
            <p>
              Keep both equations sharp: <code>T_j = T_amb + P·R_θ</code> governs thermal throttling, and hold timing is
              clock-period-independent.
            </p>
          ),
        },
      ],
    },
    {
      id: 'dvfs-edp-and-thermal-runaway',
      number: '11.1.2',
      title: 'DVFS Scaling Laws, Energy-Delay Product (EDP) & Thermal Runaway',
      depth: 'mechanism',
      summary:
        'Derive the alpha-power DVFS curve, prove why Energy-Delay Product (EDP) has a sharp voltage optimum above subthreshold, and derive the exact stability threshold for CMOS thermal runaway.',
      prerequisites: ['Section 11.1.1 (Dynamic/Static Power & Thermal Resistance)'],
      terms: [
        'DVFS (Dynamic Voltage & Frequency Scaling)',
        'Alpha-Power Law',
        'Energy-Delay Product (EDP / ED²P)',
        'Thermal Runaway Stability Criterion',
        'PROCHOT# / THERMTRIP#',
      ],
      slides: [
        {
          id: 'dvfs-and-edp-derivation',
          title: 'DVFS Scaling Laws & Energy-Delay Product (EDP) Optimality',
          subtitle: 'Why running 2 cores at lower voltage beats 1 core overclocked at 1.25 V on both watts and energy/task.',
          tag: 'Formal Derivation',
          fragments: 1,
          takeaway:
            'Lowering voltage shrinks E_dyn ∝ V² while f scales slower than linearly, creating a U-shaped total energy curve and an EDP optimum near V ≈ 0.70–0.85 V.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="Deriving DVFS Frequency, Total Energy per Op, and EDP Optimality"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Alpha-Power Gate Delay Model (Sakurai & Newton)',
                    tex: 'f(V) \\propto \\frac{(V - V_{th})^\\gamma}{V}, \\quad \\gamma \\approx 1.2\\text{–}1.4 \\text{ (FinFET/GAA)}',
                    note: 'Due to carrier velocity saturation in nanoscale transistors, frequency scales roughly linearly (not quadratically) with (V − V_th).',
                  },
                  {
                    label: '2. Total Energy per Operation (Dynamic + Leakage Integral)',
                    tex: 'E_{\\text{op}}(V) = \\frac{P_{\\text{dyn}} + P_{\\text{stat}}}{f(V)} = \\alpha C V^2 + \\frac{V \\cdot I_{\\text{leak}}(V, T_j)}{f(V)}',
                    note: 'Frequency cancels in dynamic energy (α·C·V²), but leakage energy (P_stat / f) EXPLODES at ultra-low V as f(V) collapses near V_th!',
                  },
                  {
                    label: '3. Energy-Delay Product (EDP) & Server ED²P',
                    tex: '\\text{EDP}(V) = E_{\\text{op}}(V) \\times T_{\\text{op}}(V) = \\frac{P(V)}{f(V)^2}, \\quad \\text{ED}^2\\text{P}(V) = \\frac{P(V)}{f(V)^3}',
                    note: 'Because simply running near subthreshold (V ≈ 0.45 V) minimizes E_op but makes the program 10× slower, architects optimize EDP (mobile/laptop) or ED²P (latency-sensitive datacenter).',
                  },
                  {
                    label: '4. Multicore DVFS Advantage (Cube-Root Trade-Off)',
                    tex: 'P_{\\text{2 cores @ 0.75V}} \\approx 2 \\times 0.4\\,P_0 < P_{\\text{1 core @ 1.15V}}',
                    note: 'Wait: splitting parallel work across 2 medium-voltage cores delivers the same throughput at ~40–55% less power than pushing 1 core into the steep upper voltage knee!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Frequency Scaling Alone (Without Voltage Drop) Saves Almost Zero Energy">
                  Running a 1.0 V core at 2.0 GHz instead of 4.0 GHz (clock throttling <em>without</em> lowering{' '}
                  <code>V_dd</code>) cuts power by ~2×, but doubles execution time <code>T_op</code> — so{' '}
                  <code>E_dyn = C·V²</code> stays <strong>100% identical</strong> (and static leakage energy{' '}
                  <code>P_stat·T_op</code> actually <em>increases</em>!). Race-to-idle at optimal <code>EDP</code>{' '}
                  voltage followed by <code>C6</code> power gating beats slow constant-voltage execution!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              This derivation explains the entire modern mobile and server power curve: always drop voltage alongside
              frequency when scaling down (<strong>DVFS</strong>), never run in the steep over-volted tail past{' '}
              <code>~1.1 V</code> unless single-thread latency strictly demands turbo, and avoid ultra-low near-threshold
              voltages when static leakage dominates.
            </p>
          ),
        },
        {
          id: 'thermal-runaway-physics',
          title: 'Thermal Runaway Physics & Silicon Stability Criterion',
          subtitle: 'When exponential leakage feedback overtakes cooling capacity.',
          tag: 'Failure Physics',
          fragments: 2,
          takeaway:
            'Thermal runaway occurs when dP_stat/dT_j ≥ 1/R_θ,JA, driving junction temperature upward uncontrollably until hardware PROCHOT# / THERMTRIP# halts the CPU.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={0}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title">Positive Electro-Thermal Feedback Loop</div>
                    <MathFormula tex="T_j \uparrow \;\implies\; I_{\text{leak}} \propto e^{-\frac{q V_{th}}{n k_B T_j}} \uparrow \;\implies\; P_{\text{stat}} \uparrow \;\implies\; T_j \uparrow" display />
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0' }}>
                      Subthreshold leakage roughly <strong>doubles every +15 to +20 °C</strong> of silicon temperature.
                      At <code>25 °C</code> leakage may be <code>15 W</code>; at <code>105 °C</code> it can exceed{' '}
                      <code>100+ W</code> even at constant voltage!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title">Exact Thermal Stability Condition</div>
                    <MathFormula tex="\frac{\partial P_{\text{total}}(V, T_j)}{\partial T_j} < \frac{1}{R_{\theta, JA}}" display />
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0' }}>
                      The cooling system can only shed <code>1 / R_θ,JA</code> extra watts per °C rise. If pump failure,
                      dust-clogged fins, or dried TIM paste raises <code>R_θ,JA</code> so leakage slope exceeds{' '}
                      <code>1 / R_θ,JA</code>, no fixed equilibrium exists!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <Callout kind="production" title="Hardware Thermal Trip Guardrails: PROCHOT# vs. THERMTRIP#">
                  Every modern CPU embeds dozens of on-die thermal diodes (<code>DTS</code>) sampled every millisecond:
                  <br />• <strong>TCC Activation / <code>PROCHOT#</code> (~95–100 °C):</strong> Hardware forces immediate
                  voltage/frequency downclocking (adaptive thermal throttling) to clamp <code>P_total</code>.
                  <br />• <strong><code>THERMTRIP#</code> (~115–125 °C):</strong> Last-resort hardwired trip — drops CPU
                  clocks and asserts emergency motherboard power-off within microseconds to prevent permanent gate-oxide
                  or solder meltdown!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice why thermal runaway also interacts with <strong>cooling failures in the field</strong>: a server
              that was thermally stable at <code>T_amb = 22 °C</code> can cross the runaway cliff if a datacenter CRAC
              unit fails (<code>T_amb → 40 °C</code>) or a liquid-cooling pump stalls (<code>R_θ</code> jumps 5×).
            </p>
          ),
        },
        {
          id: 'lab-dvfs-runaway',
          title: 'Interactive Lab: DVFS, EDP Knee & Thermal Runaway Simulator',
          subtitle: 'Sweep voltage, activity factor, ambient temperature, and Air vs. DLC cooling.',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway:
            'Explore how lowering R_θ via Direct Liquid Cooling prevents thermal runaway while DVFS identifies the EDP-optimal voltage.',
          visual: <PowerThermalSocLab initialTab="dvfs" />,
          notes: (
            <p>
              Try raising <code>V_dd</code> to <code>1.20 V</code> and <code>T_amb</code> to <code>40 °C</code> under{' '}
              <em>Standard Air (0.35 °C/W)</em> to trigger live thermal runaway, then switch to{' '}
              <em>Direct Liquid Cooling (0.08 °C/W)</em> to see <code>T_j</code> collapse!
            </p>
          ),
        },
        {
          id: 'check-11-1-2',
          title: 'Checkpoint: DVFS Energy vs. Race-to-Idle & Thermal Runaway',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="A battery-powered edge device runs a fixed 100-million-cycle compute job. Compare (1) halving clock frequency f/2 at the SAME voltage V₀, versus (2) running at optimal DVFS voltage 0.75·V₀ and then immediately entering deep sleep. Which uses less total energy, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Option (1) uses 4× less energy because P ∝ f',
                  detail: 'Halving frequency halves dynamic energy per operation',
                },
                {
                  id: 'b',
                  label: 'Both use identical energy because total cycles are constant',
                  detail: 'Dynamic and static leakage are unaffected by voltage',
                },
                {
                  id: 'c',
                  label: 'Option (2) uses much less energy: E_dyn scales as V² (independent of f!), whereas Option (1) pays full C·V₀² plus 2× longer static leakage',
                  detail: 'Lowering f without lowering V never reduces dynamic switching energy per op and actually worsens leakage energy',
                },
                {
                  id: 'd',
                  label: 'Option (1) eliminates static leakage because lower frequency cools the transistors to 0 K',
                  detail: 'Clock speed directly sets V_th',
                },
              ]}
              correctId="c"
              explanation="Dynamic energy per operation is E_dyn = α·C·V² — independent of clock frequency f! Halving f without dropping V cuts instantaneous Watts by 2×, but doubles runtime T, leaving dynamic energy unchanged and DOUBLING static leakage energy (P_stat × 2T). Dropping V to 0.75·V₀ cuts E_dyn by 44% (0.75² = 0.5625) before sleeping."
            />
          ),
          notes: (
            <p>
              This is the golden rule of energy efficiency: <strong>clock throttling without voltage reduction saves
              power, not energy!</strong> Only lowering <code>V</code> (DVFS) or shutting off power rails (MTCMOS sleep)
              saves energy.
            </p>
          ),
        },
      ],
    },
  ],
};
