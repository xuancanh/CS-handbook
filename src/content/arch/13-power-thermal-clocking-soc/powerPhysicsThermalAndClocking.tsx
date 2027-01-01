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
      <text x="206" y="30" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--danger)">
        Thermal RC Network: T_j = T_amb + P × R_θ,JA
      </text>

      {[
        { x: 22, title: 'Die (T_j)', sub: 'Heat Source P', col: 'var(--danger)' },
        { x: 118, title: 'R_θ,JC (TIM1)', sub: '0.05 °C/W', col: 'var(--warn)' },
        { x: 214, title: 'R_θ,CS (TIM2)', sub: '0.04 °C/W', col: 'var(--purple)' },
        { x: 310, title: 'R_θ,SA (Sink)', sub: '0.13 °C/W', col: 'var(--accent)' },
      ].map((n, idx) => (
        <g key={n.title}>
          <rect x={n.x} y="54" width="80" height="48" rx="6" fill="var(--bg-elevated)" stroke={n.col} />
          <text x={n.x + 40} y="74" textAnchor="middle" fontSize="7.4" fontWeight="700" fill={n.col}>
            {n.title}
          </text>
          <text x={n.x + 40} y="90" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {n.sub}
          </text>
          {idx < 3 && (
            <line x1={n.x + 80} y1="78" x2={n.x + 95} y2="78" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#pwrArrow)" />
          )}
        </g>
      ))}

      <rect x="22" y="118" width="368" height="84" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="206" y="137" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Worked Server Thermal Budget (P = 300 W, T_amb = 25 °C)
      </text>
      <text x="206" y="155" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Air R_θ,JA = 0.22 °C/W → T_j = 25 + 300×0.22 = 91 °C (near limit)
      </text>
      <text x="206" y="172" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        DLC Cold Plate R_θ = 0.08 °C/W → T_j = 25 + 300×0.08 = 49 °C
      </text>
      <text x="206" y="190" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
        Thermal capacitance C_θ slows heat rise across seconds (enables PL2 bursts)
      </text>

      {/* Right: Clock Distribution Tree */}
      <rect x="414" y="10" width="394" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="611" y="30" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--accent)">
        Clock Distribution (H-Tree + Spine Mesh) &amp; Timing Skew
      </text>

      {/* Mini H-tree */}
      <rect x="426" y="48" width="176" height="104" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <circle cx="514" cy="100" r="7" fill="var(--accent)" />
      <text x="514" y="64" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--accent)">
        Balanced H-Tree (Equal Wire)
      </text>
      <line x1="466" y1="100" x2="562" y2="100" stroke="var(--accent)" strokeWidth="2" />
      <line x1="466" y1="76" x2="466" y2="124" stroke="var(--accent)" strokeWidth="2" />
      <line x1="562" y1="76" x2="562" y2="124" stroke="var(--accent)" strokeWidth="2" />
      <line x1="450" y1="76" x2="482" y2="76" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="450" y1="124" x2="482" y2="124" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="546" y1="76" x2="578" y2="76" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="546" y1="124" x2="578" y2="124" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="514" y="143" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ~25–35% of dynamic chip power
      </text>

      <rect x="612" y="48" width="184" height="104" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="704" y="67" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--warn)">
        Skew &amp; Jitter Eat Timing
      </text>
      <text x="704" y="87" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        T_clk ≥ t_cq + t_comb + t_su + |skew|
      </text>
      <text x="704" y="106" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Hold: t_cq + t_comb,min ≥ t_h + skew
      </text>
      <text x="704" y="128" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Hold violations CANNOT be fixed
      </text>
      <text x="704" y="141" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        by lowering clock frequency!
      </text>

      <rect x="426" y="162" width="370" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="611" y="179" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--accent)">
        Clock Mesh (High-GHz CPUs) averages local PVT skew (~5–10 ps)
      </text>
      <text x="611" y="194" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
        Integrated Clock Gating (ICG) shuts off idle sub-trees to save power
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
          id: 'power-wall-intuition-and-vocab',
          title: 'Power Wall Intuition & Zero-Jargon Vocabulary',
          subtitle:
            'Why can’t we crank a 300 W CPU from 4 GHz to 8 GHz, and why does a modern server burn ~75 W even when doing almost nothing?',
          tag: 'First Principles On-Ramp',
          fragments: 2,
          takeaway:
            'Higher clock speeds demand higher supply voltage (multiplying heat as V²·f), while low threshold voltages make billions of idle transistors drip leakage current continuously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title">Puzzle 1: Why Not Crank 4 GHz → 8 GHz?</div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                    To flip transistors twice as fast, you must raise electrical pressure (<code>V_dd</code>). Because
                    switching heat grows with the <strong>square</strong> of voltage times frequency (<code>V_dd² · f</code>),
                    doubling clock speed more than <strong>triples</strong> heat — turning a 300 W server socket into a
                    ~800+ W hotplate that trips emergency shutdown in seconds.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title">Puzzle 2: Why Burn ~75 W While Idle?</div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Modern transistors are leaky faucets, not airtight mechanical switches. To run at ~1 V, chipmakers set a
                    low turn-on threshold (<code>V_th</code>), which lets tiny trickles of current leak through billions of
                    &ldquo;off&rdquo; transistors 24/7 — wasting tens of watts even when zero instructions execute.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-4">
                  {[
                    {
                      sym: 'V_dd',
                      name: 'Supply Voltage',
                      desc: 'Electrical pressure (0.7–1.2 V) pushing charge onto gates and wires each cycle.',
                      col: 'var(--accent)',
                    },
                    {
                      sym: 'V_th',
                      name: 'Threshold Voltage',
                      desc: 'Minimum gate voltage (~0.3–0.4 V) to switch on. Lower V_th switches faster but leaks more.',
                      col: 'var(--danger)',
                    },
                    {
                      sym: 'α',
                      name: 'Activity Factor',
                      desc: 'Fraction (0–1) of circuits flipping per cycle (1.0 for clocks, ~0.15 scalar, ~0.65 AVX-512).',
                      col: 'var(--purple)',
                    },
                    {
                      sym: 'C_eff',
                      name: 'Switched Capacitance',
                      desc: 'Total gate + wire charge capacity (nF) charged and dumped each clock tick.',
                      col: 'var(--accent)',
                    },
                    {
                      sym: 'T_j / T_amb',
                      name: 'Junction / Ambient Temp',
                      desc: 'T_j is the hottest silicon transistor spot; T_amb is surrounding air or coolant temp.',
                      col: 'var(--warn)',
                    },
                    {
                      sym: 'R_θ',
                      name: 'Thermal Resistance',
                      desc: 'Heat-escape bottleneck (°C/W): how many °C silicon rises per watt burned.',
                      col: 'var(--warn)',
                    },
                    {
                      sym: 'DVFS',
                      name: 'Dynamic V & f Scaling',
                      desc: 'Lowering voltage V_dd and clock f together during light load to slash V²·f power.',
                      col: 'var(--ok)',
                    },
                    {
                      sym: 'TDP',
                      name: 'Thermal Design Power',
                      desc: 'Sustained watts (e.g., 300 W) the cooler is sized to remove continuously.',
                      col: 'var(--ok)',
                    },
                  ].map((v) => (
                    <div
                      key={v.sym}
                      className="panel-box"
                      style={{ minWidth: 0, padding: '0.6rem 0.7rem', borderLeft: `3px solid ${v.col}` }}
                    >
                      <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
                        <span style={{ textTransform: 'none', color: v.col }}>{v.sym}</span> · {v.name}
                      </div>
                      <p style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', margin: 0 }}>{v.desc}</p>
                    </div>
                  ))}
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Worked 1-Watt-to-Watts Arithmetic: Why a 2× Clock Push Melts a Server">
                  Start with one small core cluster whose effective switched capacitance is{' '}
                  <code>α·C_eff = 0.5 nF</code> running at <code>V_dd = 1.0 V</code> and <code>f = 2.0 GHz</code>:{' '}
                  <code>P_dyn = 0.5 nF × (1.0 V)² × 2.0 GHz = 1.00 W</code>. Now double its clock to <code>4.0 GHz</code>,
                  which forces voltage up to <code>1.3 V</code>: <code>0.5 nF × (1.3 V)² × 4.0 GHz = 3.38 W</code> (
                  <strong>3.38× power for 2× speed!</strong>). Across 90 clusters on a server socket,{' '}
                  <code>90 × 1.00 W = 90 W</code> (quiet air cooling) explodes to{' '}
                  <code>90 × 3.38 W + 75 W leakage = 379 W</code> — pushing silicon temperature to{' '}
                  <code>T_j = 25 °C + 379 W × 0.22 °C/W = 108.4 °C</code> (instant thermal shutdown!).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before touching differential equations or hardware telemetry, build a concrete physical intuition for
                every symbol on this slide:
              </p>
              <ul>
                <li>
                  <strong>Two Motivating Puzzles:</strong> The top two cards frame the entire chapter. First, frequency is
                  coupled to voltage: pushing gates faster requires higher electrical pressure (<code>V_dd</code>), and
                  power scales as <code>V_dd² · f</code>. Second, modern chips burn tens of watts even at 0% CPU load
                  because lowering threshold voltage (<code>V_th</code>) turns billions of off-state transistors into
                  microscopic leaky faucets.
                </li>
                <li>
                  <strong>Eight Core Terms (Fragment 1):</strong> Read the 8 vocabulary cards left to right: the top
                  four (<code>V_dd</code>, <code>V_th</code>, <code>α</code>, <code>C_eff</code>) determine how many
                  watts of heat the silicon generates; the bottom four (<code>T_j / T_amb</code>, <code>R_θ</code>,{' '}
                  <code>DVFS</code>, <code>TDP</code>) determine how hot the die gets and how hardware caps it. Notice
                  the units of thermal resistance <code>R_θ</code>: <code>°C/W</code> literally means &ldquo;degrees of
                  temperature rise per watt of heat.&rdquo;
                </li>
                <li>
                  <strong>The 1-Watt Arithmetic Check (Fragment 2):</strong> Follow the exact unit cancellation:{' '}
                  <code>1 nF × V² × GHz = 10⁻⁹ F × V² × 10⁹ s⁻¹ = Watts</code>. One cluster starts at an innocent{' '}
                  <code>1.00 W</code> (<code>0.5 × 1.0² × 2.0</code>). Raising clock 2× to <code>4.0 GHz</code> forces{' '}
                  <code>V_dd</code> from <code>1.0 V</code> to <code>1.3 V</code>, jumping power <code>3.38×</code> to{' '}
                  <code>3.38 W</code>. Multiply by 90 clusters plus <code>75 W</code> of idle leakage and multiply by{' '}
                  <code>R_θ = 0.22 °C/W</code> above a <code>25 °C</code> room: <code>108.4 °C</code> exceeds typical{' '}
                  <code>95–100 °C</code> silicon limits.
                </li>
              </ul>
            </>
          ),
        },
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
                      <code>α≈0.15</code>, dense AVX-512 FMA <code>α≈0.65</code>). <code>P_sc</code> is brief
                      short-circuit current while both pull-up and pull-down transistors overlap mid-transition.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title">Static Leakage Power (Subthreshold + Gate)</div>
                    <MathFormula tex="P_{\text{stat}} = V_{dd} \cdot I_{\text{sub},0} \cdot e^{-\frac{q V_{th}}{n k_B T_j}} + V_{dd} \cdot I_{\text{gate}}" display />
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0' }}>
                      Transistors are imperfect switches! Here <code>I_sub,0</code> is subthreshold scale current,{' '}
                      <code>q/(k_B T_j)</code> is the thermal energy factor, <code>n</code> is the subthreshold slope
                      factor (~1.2–1.5), and <code>I_gate</code> is quantum tunneling through thin gate oxide. Lowering{' '}
                      <code>V_th</code> for <code>0.7–1.0 V</code> switching makes leakage surge exponentially with
                      higher junction temp <code>T_j</code>!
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
                      sublabel: 'Arithmetic Logic Units (ALUs), Fused Multiply-Add (FMA), Out-of-Order (OOO) schedulers, L1/L2',
                      value: 125,
                      displayValue: '125 W (42%)',
                      tone: 'accent',
                    },
                    {
                      label: 'Clock Distribution Tree (Dynamic)',
                      sublabel: 'Phase-Locked Loop (PLL), H-tree, spine grid toggling at f',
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
                      sublabel: 'I/O Die (IOD), DDR5 controllers, Serializer/Deserializer (SerDes) PHYs, UPI links',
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
                This slide turns the Chapter 1 Power Wall (<code>P = C·V²·f</code>) into the full post-Dennard silicon
                power equation used by chip architects:
              </p>
              <ul>
                <li>
                  <strong>Left Card — Dynamic Switching + Short-Circuit:</strong> Every rising/falling logic transition
                  moves charge <code>Q = C_eff · V_dd</code> across voltage <code>V_dd</code>, dissipating{' '}
                  <code>C_eff · V_dd²</code> joules per full cycle (half stored then dumped, half lost in transistor
                  resistance). Multiply by clock frequency <code>f</code> and activity factor <code>α</code> to get
                  switching watts, plus a small ~5–10% short-circuit term <code>P_sc</code> during finite edge slews.
                </li>
                <li>
                  <strong>Right Card — Exponential Static Leakage:</strong> Because room-temperature thermal energy{' '}
                  <code>k_B T / q ≈ 26 mV</code> sets a fundamental ~60 mV/decade physics floor on how sharply a
                  silicon switch can turn off, shrinking <code>V_th</code> below <code>~0.35 V</code> causes{' '}
                  <code>exp(-q V_th / n k_B T_j)</code> to surge. Worse, <code>T_j</code> sits in the denominator of
                  the negative exponent — so hotter silicon leaks exponentially more!
                </li>
                <li>
                  <strong>300 W Socket Breakdown (Fragment 2):</strong> Notice the surprise in the bar chart: actual
                  instruction-executing core logic is only ~42% (<code>125 W</code>). An ungated clock spine switches
                  every single cycle (<code>α = 1.0</code>) and burns <code>65 W</code> (22%), static leakage burns{' '}
                  <code>75 W</code> (25%) even with zero work unless power-gated, and uncore/SerDes I/O takes{' '}
                  <code>35 W</code> (11%).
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
                  <div className="panel-box" style={{ minWidth: 0, borderLeft: '3px solid var(--danger)' }}>
                    <div className="panel-box-title">
                      Transient Thermal Capacitance (<span style={{ textTransform: 'none' }}>C_θ</span>) &amp; Interface Layers
                    </div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Heat flows in series from the die through <code>TIM1</code> (Thermal Interface Material 1: solder or
                      paste to the copper Integrated Heat Spreader, <code>IHS</code>), through <code>TIM2</code> (paste
                      to the heatsink/cold plate), and out to ambient air/coolant. Thermal capacitance{' '}
                      <code>C_θ</code> acts like an RC capacitor: bare-die hot spots heat in <strong>milliseconds</strong>,
                      the copper <code>IHS</code> in <strong>seconds</strong>, and the heatsink over{' '}
                      <strong>tens of seconds</strong> — creating the physical window for Running Average Power Limit (
                      <code>RAPL PL2</code>) turbo bursts!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, borderLeft: '3px solid var(--accent)' }}>
                    <div className="panel-box-title">Clock Skew, Jitter &amp; Timing Margins</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Spatial Skew:</strong> Fixed arrival-time offset between Flip-Flop A and Flip-Flop B due
                        to wire mismatch or <code>PVT</code> (Process, Voltage, Temperature) gradients across the die.
                      </li>
                      <li>
                        <strong>Temporal Jitter:</strong> Cycle-to-cycle period wobble from <code>PLL</code> phase noise or{' '}
                        <code>V_dd</code> droop — shrinks setup period <code>T_clk</code> (where <code>t_cq</code> is
                        clock-to-Q delay, <code>t_comb</code> is logic delay, and <code>t_su / t_h</code> are setup/hold
                        windows) without helping hold! <code>ICG</code> = Integrated Clock Gating.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two side-by-side diagrams from left to right to connect thermal physics with digital
                clocking:
              </p>
              <ul>
                <li>
                  <strong>Left SVG — Thermal Ohm’s Law:</strong> Heat (<code>P</code>, in Watts) plays the role of
                  electrical current, temperature difference (<code>T_j − T_amb</code>) plays the role of voltage, and
                  series thermal resistances (<code>R_θ,JC + R_θ,CS + R_θ,SA = R_θ,JA</code>) sum just like resistors in
                  series. At <code>P = 300 W</code> and <code>T_amb = 25 °C</code>, an air heatsink (
                  <code>0.22 °C/W</code>) pushes silicon to <code>91 °C</code>, whereas a Direct Liquid Cooling (
                  <code>DLC</code>) cold plate (<code>0.08 °C/W</code>) keeps it at a breezy <code>49 °C</code>.
                </li>
                <li>
                  <strong>Thermal Capacitance C_θ (Fragment 1):</strong> Steady-state <code>R_θ</code> ignores time.
                  Adding thermal mass <code>C_θ</code> creates an <code>R·C</code> time constant (tens of seconds in a
                  heatsink), letting a chip briefly burn <code>400 W</code> (<code>PL2</code>) before temperature catches
                  up.
                </li>
                <li>
                  <strong>Right SVG &amp; Timing Margins (Fragment 2):</strong> An H-tree routes equal wire lengths from
                  center to every leaf; high-GHz CPUs add a spine grid/mesh to short together local <code>PVT</code>{' '}
                  variations down to <code>5–10 ps</code> of skew.
                </li>
              </ul>
              <Callout kind="invariant" title="Setup Failure Can Be Clocked Down; Hold Failure Kills Silicon">
                Compare the two sequential timing equations:
                <br />• <strong>Setup:</strong> <code>T_clk ≥ t_cq + t_comb + t_su + |skew| + jitter</code>. Lowering
                frequency (<code>↑ T_clk</code>) or raising voltage buys extra setup margin.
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
            <>
              <p>
                Work this checkpoint in two independent steps before checking the answer:
              </p>
              <ul>
                <li>
                  <strong>Step 1 — Thermal Rise + Ambient:</strong> Multiply <code>350 W × 0.22 °C/W = 77 °C</code> of
                  temperature rise <em>above</em> ambient, then do not forget to add <code>T_amb = 30 °C</code> to get{' '}
                  <code>107 °C</code> (eliminating option <code>c</code>). Since silicon limits sit near{' '}
                  <code>95–100 °C</code>, air cooling cannot sustain <code>350 W</code> in a hot <code>30 °C</code> aisle.
                </li>
                <li>
                  <strong>Step 2 — Hold Timing Invariant:</strong> Both launch and capture flip-flops fire on the{' '}
                  <em>same</em> rising clock edge in a hold check (<code>t_cq + t_comb,min ≥ t_h + skew</code>). Clock
                  period <code>T_clk</code> never appears in the inequality, so slowing <code>4.0 GHz → 1.0 GHz</code>{' '}
                  provides zero relief!
                </li>
              </ul>
            </>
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
                    note: 'Due to carrier velocity saturation in nanoscale FinFET (Fin Field-Effect Transistor) / GAA (Gate-All-Around) devices, frequency scales roughly linearly (γ ≈ 1.2–1.4) rather than quadratically with (V − V_th).',
                  },
                  {
                    label: '2. Total Energy per Operation (Dynamic + Leakage Integral)',
                    tex: 'E_{\\text{op}}(V) = \\frac{P_{\\text{dyn}} + P_{\\text{stat}}}{f(V)} = \\alpha C V^2 + \\frac{V \\cdot I_{\\text{leak}}(V, T_j)}{f(V)}',
                    note: 'Frequency cancels in dynamic energy (α·C·V²), but leakage energy (P_stat / f) EXPLODES at ultra-low V as f(V) collapses near V_th!',
                  },
                  {
                    label: '3. Energy-Delay Product (EDP) & Server ED²P',
                    tex: '\\text{EDP}(V) = E_{\\text{op}}(V) \\times T_{\\text{op}}(V) = \\frac{P(V)}{f(V)^2}, \\quad \\text{ED}^2\\text{P}(V) = \\frac{P(V)}{f(V)^3}',
                    note: 'Here E_op is energy per operation and T_op ∝ 1/f is execution delay. Running near subthreshold (V ≈ 0.45 V) minimizes E_op but makes programs 10× slower, so mobile chips minimize EDP (E·T) and latency-sensitive datacenters minimize ED²P (E·T²).',
                  },
                  {
                    label: '4. Multicore DVFS Advantage (Cube-Root Trade-Off)',
                    tex: 'P_{\\text{2 cores @ 0.75V}} \\approx 2 \\times 0.4\\,P_0 < P_{\\text{1 core @ 1.15V}}',
                    note: 'Splitting parallel work across 2 medium-voltage cores delivers the same throughput at ~40–55% less power than pushing 1 core into the steep upper voltage knee!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Frequency Scaling Alone (Without Voltage Drop) Saves Almost Zero Energy">
                  Running a 1.0 V core at 2.0 GHz instead of 4.0 GHz (clock throttling <em>without</em> lowering{' '}
                  <code>V_dd</code>) cuts power by ~2×, but doubles execution time <code>T_op</code> — so{' '}
                  <code>E_dyn = α·C·V²</code> stays <strong>100% identical</strong> (and static leakage energy{' '}
                  <code>P_stat·T_op</code> actually <em>increases</em>!). Race-to-idle at optimal <code>EDP</code>{' '}
                  voltage followed by <code>C6</code> (deep power-off sleep) beats slow constant-voltage execution!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all four stages of the derivation carefully to see why every smartphone and cloud server
                uses a mid-range &ldquo;sweet spot&rdquo; voltage rather than running at maximum or minimum voltage:
              </p>
              <ul>
                <li>
                  <strong>Step 1 — Alpha-Power Frequency Curve:</strong> In modern velocity-saturated FinFET and GAA
                  transistors, clock frequency grows roughly as <code>(V − V_th)^1.3 / V</code>. Pushing voltage past{' '}
                  <code>~1.1 V</code> buys smaller and smaller GHz gains, while near <code>V_th ≈ 0.35 V</code> clock
                  speed plunges toward zero.
                </li>
                <li>
                  <strong>Step 2 — U-Shaped Energy per Op:</strong> Dividing total Watts by frequency gives{' '}
                  <code>E_op = α·C·V² + P_stat / f(V)</code>. Notice two competing forces: lowering <code>V</code>{' '}
                  shrinks dynamic energy quadratically, but once <code>V</code> approaches <code>V_th</code>,{' '}
                  <code>f(V)</code> collapses and runtime stretches out, causing leakage energy <code>P_stat / f</code>{' '}
                  to explode!
                </li>
                <li>
                  <strong>Steps 3 &amp; 4 — EDP / ED²P &amp; Multicore Win:</strong> Weighting energy by delay (
                  <code>EDP = E·T = P/f²</code> for mobile; <code>ED²P = E·T² = P/f³</code> for servers) shifts the
                  sweet spot up to <code>~0.70–0.85 V</code>. And because power grows steeply at high voltage, running two
                  parallel cores at <code>0.75 V</code> easily beats one overclocked core at <code>1.15 V</code>.
                </li>
                <li>
                  <strong>Race-to-Idle Invariant (Fragment 1):</strong> Always pair frequency drops with voltage drops (
                  <strong>DVFS</strong>). Cutting <code>f</code> alone leaves <code>α·C·V²</code> untouched and doubles
                  leakage time!
                </li>
              </ul>
            </>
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
                      dust-clogged fins, or dried <code>TIM</code> (Thermal Interface Material) paste raises{' '}
                      <code>R_θ,JA</code> so leakage slope exceeds <code>1 / R_θ,JA</code>, no fixed equilibrium exists!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Fragment index={2}>
                <Callout kind="production" title="Hardware Thermal Trip Guardrails: PROCHOT# vs. THERMTRIP#">
                  Every modern CPU embeds dozens of on-die Digital Thermal Sensors (<code>DTS</code>) sampled every
                  millisecond:
                  <br />• <strong>Thermal Control Circuit (<code>TCC</code>) / <code>PROCHOT#</code> (Processor Hot,
                  ~95–100 °C):</strong> Active-low hardware signal that forces immediate voltage/frequency downclocking
                  (adaptive thermal throttling) to clamp <code>P_total</code>.
                  <br />• <strong><code>THERMTRIP#</code> (Thermal Trip, ~115–125 °C):</strong> Last-resort hardwired
                  active-low trip — drops CPU clocks and commands emergency motherboard power-off within microseconds to
                  prevent permanent gate-oxide or solder meltdown!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Connect the two side-by-side panels and the bottom hardware callout to see how silicon protects itself
                when heat feedback runs away:
              </p>
              <ul>
                <li>
                  <strong>Positive Feedback (Left Panel):</strong> Dynamic power depends on frequency and voltage, not
                  directly on temperature. Static leakage <code>P_stat</code>, however, roughly doubles every{' '}
                  <code>+15 to +20 °C</code>. Rising <code>T_j</code> raises <code>P_stat</code>, which raises{' '}
                  <code>T_j</code> further!
                </li>
                <li>
                  <strong>Stability Calculus (Right Panel):</strong> Normally a warmer chip sheds more heat into the room
                  at rate <code>1 / R_θ,JA</code> watts per °C, converging to a stable temperature. When{' '}
                  <code>∂P_total / ∂T_j ≥ 1 / R_θ,JA</code> (for example, if a liquid pump stalls or a datacenter CRAC
                  air conditioner fails so <code>T_amb → 40 °C</code>), the curves stop intersecting and{' '}
                  <code>T_j</code> sprints vertically.
                </li>
                <li>
                  <strong>Hardware Escalation (Fragment 2):</strong> On-die <code>DTS</code> diodes trigger{' '}
                  <code>PROCHOT#</code> first (~95–100 °C) to slash clocks and save the job; if cooling is completely
                  dead and <code>T_j</code> hits ~115–125 °C, <code>THERMTRIP#</code> cuts main board power in
                  microseconds.
                </li>
              </ul>
            </>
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
            <>
              <p>
                Use this interactive simulator to verify the three core predictions from Sections 11.1.1 and 11.1.2 with
                real numbers:
              </p>
              <ul>
                <li>
                  <strong>1. Find the EDP Knee:</strong> Leave cooling on <em>2U High-Airflow</em> and sweep{' '}
                  <code>V_dd</code> from <code>0.55 V</code> to <code>1.25 V</code>. Watch <code>EDP</code> hit its
                  minimum around <code>0.75–0.85 V</code> — notice how above <code>1.05 V</code> frequency creeps up
                  slowly while total watts and leakage soar.
                </li>
                <li>
                  <strong>2. Trigger Live Thermal Runaway:</strong> Switch cooling to <em>Standard Air (0.35 °C/W)</em>,
                  drag <code>V_dd</code> to <code>1.20 V</code>, and raise <code>T_amb</code> to <code>40 °C</code>.
                  The iterative solver detects <code>∂P/∂T_j ≥ 1/R_θ</code> and flashes <code>RUNAWAY!</code>
                </li>
                <li>
                  <strong>3. Rescue with Liquid Cooling:</strong> Keep the exact same <code>1.20 V / 40 °C</code> stress
                  and click <em>Direct Liquid Cooling (0.08 °C/W)</em> — watch <code>T_j</code> drop instantly out of
                  the danger zone!
                </li>
              </ul>
            </>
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
            <>
              <p>
                This checkpoint tests the single most common misconception in system power tuning — confusing{' '}
                <em>watts</em> (power) with <em>joules</em> (energy):
              </p>
              <ul>
                <li>
                  <strong>Why Option (1) Fails:</strong> Cutting frequency <code>f → f/2</code> at fixed{' '}
                  <code>V₀</code> halves instantaneous power (<code>P ∝ f</code>), but a fixed 100M-cycle job takes{' '}
                  <code>2×</code> as long! Dynamic energy per op <code>α·C·V₀²</code> has no <code>f</code> term at
                  all, and static leakage energy <code>P_stat × 2T</code> doubles.
                </li>
                <li>
                  <strong>Why Option (2) Wins:</strong> Lowering voltage to <code>0.75·V₀</code> slashes dynamic energy
                  per cycle by <code>0.75² = 0.5625</code> (−44%), and deep sleep cuts leakage afterward. Always remember:
                  clock throttling without voltage reduction saves power, not energy!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
