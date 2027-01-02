import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart, StateTrace } from '@/primitives';
import { CmosSwitchNoiseMarginLab } from './labs/CmosSwitchNoiseMarginLab';

function MosSwitchCompareSvg() {
  return (
    <svg
      viewBox="0 0 760 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of nMOS and pMOS voltage-controlled switches showing strong 0 vs weak 1 and strong 1 vs weak 0"
    >
      {/* Left Card: nMOS */}
      <rect x="24" y="16" width="346" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="197" y="42" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--accent)">
        nMOS Switch (Pull-Down Hero)
      </text>
      {/* Symbol */}
      <line x1="197" y1="62" x2="197" y2="86" stroke="var(--text)" strokeWidth="2.2" />
      <line x1="197" y1="130" x2="197" y2="154" stroke="var(--text)" strokeWidth="2.2" />
      <line x1="175" y1="86" x2="197" y2="86" stroke="var(--text)" strokeWidth="2.2" />
      <line x1="175" y1="130" x2="197" y2="130" stroke="var(--text)" strokeWidth="2.2" />
      <line x1="175" y1="86" x2="175" y2="130" stroke="var(--accent)" strokeWidth="2.8" />
      <line x1="166" y1="86" x2="166" y2="130" stroke="var(--accent)" strokeWidth="2.2" />
      <line x1="132" y1="108" x2="166" y2="108" stroke="var(--text)" strokeWidth="2.2" />
      <text x="122" y="112" textAnchor="end" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">G</text>
      <text x="206" y="74" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">D (Drain)</text>
      <text x="206" y="148" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">S (Source)</text>
      {/* Characteristics */}
      <rect x="44" y="164" width="306" height="52" rx="6" fill="var(--accent-soft)" />
      <text x="197" y="185" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        ON when Gate = 1  |  Passes STRONG 0 (0 V)
      </text>
      <text x="197" y="203" textAnchor="middle" fontSize="10.5" fill="var(--danger)">
        Passing 1 degrades to V_DD - V_tn (Weak 1!)
      </text>

      {/* Right Card: pMOS */}
      <rect x="390" y="16" width="346" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="563" y="42" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--purple)">
        pMOS Switch (Pull-Up Hero)
      </text>
      {/* Symbol */}
      <line x1="563" y1="62" x2="563" y2="86" stroke="var(--text)" strokeWidth="2.2" />
      <line x1="563" y1="130" x2="563" y2="154" stroke="var(--text)" strokeWidth="2.2" />
      <line x1="541" y1="86" x2="563" y2="86" stroke="var(--text)" strokeWidth="2.2" />
      <line x1="541" y1="130" x2="563" y2="130" stroke="var(--text)" strokeWidth="2.2" />
      <line x1="541" y1="86" x2="541" y2="130" stroke="var(--purple)" strokeWidth="2.8" />
      <line x1="532" y1="86" x2="532" y2="130" stroke="var(--purple)" strokeWidth="2.2" />
      <circle cx="525" cy="108" r="5" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="2" />
      <line x1="496" y1="108" x2="520" y2="108" stroke="var(--text)" strokeWidth="2.2" />
      <text x="486" y="112" textAnchor="end" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">G</text>
      <text x="572" y="74" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">S (Source)</text>
      <text x="572" y="148" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">D (Drain)</text>
      {/* Characteristics */}
      <rect x="410" y="164" width="306" height="52" rx="6" fill="var(--purple-soft)" />
      <text x="563" y="185" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        ON when Gate = 0  |  Passes STRONG 1 (V_DD)
      </text>
      <text x="563" y="203" textAnchor="middle" fontSize="10.5" fill="var(--danger)">
        Passing 0 degrades to |V_tp| (Weak 0!)
      </text>
    </svg>
  );
}

function CmosGatesSvg() {
  return (
    <svg
      viewBox="0 0 780 280"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Transistor-level static CMOS Inverter, 2-input NAND, and 2-input NOR gates showing dual series-parallel networks"
    >
      {/* Panel 1: Inverter */}
      <rect x="16" y="16" width="232" height="248" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="132" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">CMOS Inverter (NOT)</text>
      <text x="132" y="58" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">V_DD (1.0 V)</text>
      <line x1="112" y1="64" x2="152" y2="64" stroke="var(--purple)" strokeWidth="2.5" />
      <line x1="132" y1="64" x2="132" y2="82" stroke="var(--text)" strokeWidth="2" />
      {/* pMOS box */}
      <rect x="92" y="82" width="80" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="132" y="104" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">pMOS (A)</text>
      <line x1="132" y1="118" x2="132" y2="158" stroke="var(--text)" strokeWidth="2" />
      <circle cx="132" cy="138" r="4" fill="var(--ok)" />
      <line x1="132" y1="138" x2="196" y2="138" stroke="var(--ok)" strokeWidth="2" />
      <text x="202" y="142" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Y=A&apos;</text>
      {/* nMOS box */}
      <rect x="92" y="158" width="80" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="132" y="180" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">nMOS (A)</text>
      <line x1="132" y1="194" x2="132" y2="218" stroke="var(--text)" strokeWidth="2" />
      <line x1="114" y1="218" x2="150" y2="218" stroke="var(--text-muted)" strokeWidth="2.5" />
      <text x="132" y="236" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">GND (0 V)</text>
      <text x="132" y="254" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">2 transistors · Wp ≈ 2·Wn</text>

      {/* Panel 2: NAND2 */}
      <rect x="274" y="16" width="232" height="248" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="390" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">2-Input NAND: (A·B)&apos;</text>
      <text x="390" y="58" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">PUN: Parallel pMOS</text>
      <line x1="330" y1="64" x2="450" y2="64" stroke="var(--purple)" strokeWidth="2.5" />
      <line x1="346" y1="64" x2="346" y2="80" stroke="var(--text)" strokeWidth="2" />
      <line x1="434" y1="64" x2="434" y2="80" stroke="var(--text)" strokeWidth="2" />
      <rect x="310" y="80" width="72" height="34" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="346" y="101" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">pMOS (A)</text>
      <rect x="398" y="80" width="72" height="34" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="434" y="101" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">pMOS (B)</text>
      <line x1="346" y1="114" x2="346" y2="128" stroke="var(--text)" strokeWidth="2" />
      <line x1="434" y1="114" x2="434" y2="128" stroke="var(--text)" strokeWidth="2" />
      <line x1="346" y1="128" x2="434" y2="128" stroke="var(--text)" strokeWidth="2" />
      <circle cx="390" cy="128" r="4" fill="var(--ok)" />
      <line x1="390" y1="128" x2="474" y2="128" stroke="var(--ok)" strokeWidth="2" />
      <text x="480" y="132" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Y</text>
      <line x1="390" y1="128" x2="390" y2="142" stroke="var(--text)" strokeWidth="2" />
      {/* PDN: Series nMOS */}
      <rect x="346" y="142" width="88" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="390" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">nMOS (A)</text>
      <line x1="390" y1="170" x2="390" y2="180" stroke="var(--text)" strokeWidth="2" />
      <rect x="346" y="180" width="88" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="390" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">nMOS (B)</text>
      <line x1="390" y1="208" x2="390" y2="220" stroke="var(--text)" strokeWidth="2" />
      <line x1="372" y1="220" x2="408" y2="220" stroke="var(--text-muted)" strokeWidth="2.5" />
      <text x="390" y="236" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">PDN: Series nMOS</text>
      <text x="390" y="254" textAnchor="middle" fontSize="9.5" fill="var(--ok)">Preferred! Only fast nMOS stacked</text>

      {/* Panel 3: NOR2 */}
      <rect x="532" y="16" width="232" height="248" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="648" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">2-Input NOR: (A+B)&apos;</text>
      <text x="648" y="58" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">PUN: Series pMOS (slow!)</text>
      <line x1="630" y1="64" x2="666" y2="64" stroke="var(--purple)" strokeWidth="2.5" />
      <line x1="648" y1="64" x2="648" y2="74" stroke="var(--text)" strokeWidth="2" />
      <rect x="604" y="74" width="88" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="648" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">pMOS (A)</text>
      <line x1="648" y1="102" x2="648" y2="112" stroke="var(--text)" strokeWidth="2" />
      <rect x="604" y="112" width="88" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="648" y="130" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">pMOS (B)</text>
      <line x1="648" y1="140" x2="648" y2="152" stroke="var(--text)" strokeWidth="2" />
      <circle cx="648" cy="152" r="4" fill="var(--ok)" />
      <line x1="648" y1="152" x2="732" y2="152" stroke="var(--ok)" strokeWidth="2" />
      <text x="738" y="156" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Y</text>
      {/* PDN: Parallel nMOS */}
      <line x1="604" y1="152" x2="692" y2="152" stroke="var(--text)" strokeWidth="2" />
      <line x1="604" y1="152" x2="604" y2="168" stroke="var(--text)" strokeWidth="2" />
      <line x1="692" y1="152" x2="692" y2="168" stroke="var(--text)" strokeWidth="2" />
      <rect x="568" y="168" width="72" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="604" y="189" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">nMOS (A)</text>
      <rect x="656" y="168" width="72" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="692" y="189" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">nMOS (B)</text>
      <line x1="604" y1="202" x2="604" y2="218" stroke="var(--text)" strokeWidth="2" />
      <line x1="692" y1="202" x2="692" y2="218" stroke="var(--text)" strokeWidth="2" />
      <line x1="590" y1="218" x2="706" y2="218" stroke="var(--text-muted)" strokeWidth="2.5" />
      <text x="648" y="236" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">PDN: Parallel nMOS</text>
      <text x="648" y="254" textAnchor="middle" fontSize="9.5" fill="var(--danger)">High input cap: 4× pMOS width!</text>
    </svg>
  );
}

function PowerCurrentsSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Three components of CMOS inverter power: dynamic switching current, short-circuit crowbar current, and static leakage current"
    >
      {[
        {
          x: 20,
          title: '1. Dynamic Switching (P_dyn)',
          color: 'var(--accent)',
          bg: 'var(--accent-soft)',
          eq: 'α · C_L · V_DD² · f',
          desc1: 'Charging load cap C_L to V_DD',
          desc2: 'then dumping charge to GND.',
          desc3: 'Dominates active CPUs/GPUs.',
        },
        {
          x: 266,
          title: '2. Short-Circuit (P_sc)',
          color: 'var(--warn)',
          bg: 'var(--warn-soft)',
          eq: '≈ 5–15% of P_dyn',
          desc1: 'Both pMOS & nMOS briefly ON',
          desc2: 'while V_tn < V_in < V_DD − |V_tp|.',
          desc3: 'Grows with slow input edges.',
        },
        {
          x: 512,
          title: '3. Static Leakage (P_stat)',
          color: 'var(--danger)',
          bg: 'var(--danger-soft)',
          eq: 'V_DD · I_leak',
          desc1: 'Subthreshold + gate-oxide',
          desc2: 'tunneling even when idle!',
          desc3: 'Exponentially worse with heat.',
        },
      ].map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="16" width="228" height="186" rx="10" fill="var(--bg-elevated)" stroke={c.color} strokeWidth="1.6" />
          <rect x={c.x + 12} y="28" width="204" height="30" rx="6" fill={c.bg} />
          <text x={c.x + 114} y="47" textAnchor="middle" fontSize="11.2" fontWeight="700" fill={c.color}>
            {c.title}
          </text>
          <text x={c.x + 114} y="88" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {c.eq}
          </text>
          <line x1={c.x + 24} y1="106" x2={c.x + 204} y2="106" stroke="var(--border)" strokeWidth="1" />
          <text x={c.x + 114} y="132" textAnchor="middle" fontSize="10.8" fill="var(--text-secondary)">
            {c.desc1}
          </text>
          <text x={c.x + 114} y="152" textAnchor="middle" fontSize="10.8" fill="var(--text-secondary)">
            {c.desc2}
          </text>
          <text x={c.x + 114} y="176" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={c.color}>
            {c.desc3}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const cmosSwitchesPowerTopic: Topic = {
  id: 'cmos-switches-and-power',
  number: '1.2',
  title: 'CMOS Switches, Noise Margins & Power',
  summary:
    'Building inverting logic gates directly from complementary nMOS/pMOS switches, noise-margin regeneration, logical effort sizing, and modern static/dynamic power scaling.',
  status: 'ready',
  sections: [
    {
      id: 'mosfets-as-switches',
      number: '1.2.1',
      title: 'MOSFETs as Voltage-Controlled Switches',
      depth: 'concept',
      summary:
        'How nMOS and pMOS transistors turn voltage into open/closed switches, and why silicon physics gives each type a complementary strong rail.',
      terms: ['MOSFET', 'nMOS', 'pMOS', 'threshold voltage', 'CMOS', 'strong 0', 'strong 1'],
      slides: [
        {
          id: 'dl01-mos-primer',
          title: 'From Silicon Transistors to Logic Switches',
          subtitle: 'Every modern chip contains billions of microscopic voltage-controlled switches.',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner" style={{ fontSize: '0.88rem' }}>
                <strong>The mental model:</strong> Forget analog amplifier equations for a moment. In digital logic, a{' '}
                <strong>MOSFET</strong> (Metal-Oxide-Semiconductor Field-Effect Transistor) is a 3-terminal switch:{' '}
                <strong>Gate</strong> (control knob), <strong>Source</strong> (supply end), and <strong>Drain</strong>{' '}
                (output end). Almost zero DC current flows into the insulated gate!
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Threshold Voltage (V_tn, |V_tp|)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      The minimum gate-to-source voltage needed to carve a conducting channel under the oxide — typically{' '}
                      <strong>0.25–0.35 V</strong> in modern 1.0 V processes. Below threshold, the switch is (mostly)
                      open.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Why Complementary (C-MOS)?</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      <strong>pMOS</strong> sits at the top (Pull-Up Network to <MathFormula tex="V_{DD}" />) and{' '}
                      <strong>nMOS</strong> sits at the bottom (Pull-Down Network to GND). Because they are opposites,
                      in steady state <strong>one network is always OFF</strong> — near-zero static current!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Static CMOS Golden Rule">
                  Every static CMOS gate is naturally <strong>inverting</strong> (NOT, NAND, NOR). To build a
                  non-inverting AND gate in CMOS, you build NAND followed by an inverter — 6 transistors instead of 4!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A single light switch controlled by your finger is mechanical; a MOSFET is controlled by electric field
                on its insulated Gate terminal. Putting two complementary flavors on the same silicon wafer gives us{' '}
                <strong>CMOS</strong> (Complementary MOS), the bedrock of 99.9% of digital chips since the 1980s.
              </p>
              <p>
                Why did CMOS defeat older nMOS-only logic? Because an always-on pull-up resistor burned DC power every
                single microsecond a gate output was LOW. CMOS cuts steady-state DC current down to tiny leakage.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-mos-visual',
          title: 'nMOS vs. pMOS: Strong Zero, Strong One',
          subtitle: 'Why you never put nMOS on top to pull up to V_DD.',
          tag: 'Visual',
          visual: <MosSwitchCompareSvg />,
          notes: (
            <>
              <p>
                Follow the two cards side-by-side. On the left, an <strong>nMOS</strong> turns ON when its gate is{' '}
                <strong>1</strong> (<MathFormula tex="V_{DD}" />). As it pulls an output node down toward GND (0 V), its{' '}
                <MathFormula tex="V_{GS} = V_{DD} - 0 = V_{DD}" /> stays fully on — so it pulls cleanly all the way to
                0 V (a <strong>strong 0</strong>). But if you try to pull UP to <MathFormula tex="V_{DD}" />, as the
                output rises toward <MathFormula tex="V_{DD} - V_{tn}" />, <MathFormula tex="V_{GS}" /> collapses to{' '}
                <MathFormula tex="V_{tn}" /> and the switch chokes itself off! That leaves a <strong>weak 1</strong>.
              </p>
              <p>
                On the right, the <strong>pMOS</strong> (note the inversion bubble on the gate!) works symmetrically: it
                turns ON when Gate = <strong>0</strong>, pulls all the way up to <MathFormula tex="V_{DD}" /> (strong 1),
                and stops pulling down at <MathFormula tex="|V_{tp}|" /> (weak 0).
              </p>
            </>
          ),
        },
        {
          id: 'dl01-mos-trace',
          title: 'Interactive Trace: What Happens Inside a 2-Input CMOS NAND Gate',
          subtitle: 'Step through all four input combinations of (A, B).',
          tag: 'Trace',
          visual: (
            <StateTrace
              title="CMOS 2-Input NAND Transistor Conduction Table"
              columns={['Node / Network', 'State', 'Change']}
              steps={[
                {
                  label: 'A=0, B=0',
                  summary: 'Both parallel pMOS ON (strong pull-up). Both series nMOS OFF. Output Y is solidly driven to V_DD (1).',
                  status: 'ok',
                  state: {
                    'pMOS_A (PUN)': 'ON (strong 1 path)',
                    'pMOS_B (PUN)': 'ON (strong 1 path)',
                    'nMOS_A (PDN)': 'OFF',
                    'nMOS_B (PDN)': 'OFF',
                    'Output Y': '1 (V_DD)',
                  },
                },
                {
                  label: 'A=0, B=1',
                  summary: 'pMOS_A still connects Y to V_DD; series nMOS_A breaks the ground path. Output stays 1.',
                  status: 'normal',
                  state: {
                    'pMOS_A (PUN)': 'ON (strong 1 path)',
                    'pMOS_B (PUN)': 'OFF',
                    'nMOS_A (PDN)': 'OFF',
                    'nMOS_B (PDN)': 'ON',
                    'Output Y': '1 (V_DD)',
                  },
                },
                {
                  label: 'A=1, B=0',
                  summary: 'pMOS_B now holds Y at V_DD; series nMOS_B blocks the ground path. Output stays 1.',
                  status: 'normal',
                  state: {
                    'pMOS_A (PUN)': 'OFF',
                    'pMOS_B (PUN)': 'ON (strong 1 path)',
                    'nMOS_A (PDN)': 'ON',
                    'nMOS_B (PDN)': 'OFF',
                    'Output Y': '1 (V_DD)',
                  },
                },
                {
                  label: 'A=1, B=1',
                  summary: 'Both pMOS OFF. Both series nMOS ON, discharging Y cleanly to GND (0 V).',
                  status: 'fault',
                  state: {
                    'pMOS_A (PUN)': 'OFF',
                    'pMOS_B (PUN)': 'OFF',
                    'nMOS_A (PDN)': 'ON',
                    'nMOS_B (PDN)': 'ON (strong 0 path)',
                    'Output Y': '0 (GND)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the invariant across every single step: there is <strong>always</strong> a conducting path from
                either <MathFormula tex="V_{DD}" /> or GND to <code>Y</code> — never neither (no floating High-Z node!)
                and never both (no permanent short circuit!). That is the definition of <strong>restoring, complementary
                static CMOS</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-mos-check',
          title: 'Quick Check: Pass-Transistor Voltage Drop',
          subtitle: 'Check your physical intuition about nMOS threshold drops.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An engineer wires a single nMOS transistor as a pass switch with V_DD = 1.0 V, V_tn = 0.30 V, Gate = 1.0 V, and Input = 1.0 V. What maximum voltage reaches the output capacitor?"
              options={[
                { id: 'a', label: '1.00 V (full rail)' },
                { id: 'b', label: '0.50 V (V_DD / 2)' },
                { id: 'c', label: '0.70 V (V_DD − V_tn)', detail: 'As V_out hits 0.70 V, V_gs = 1.0 - 0.7 = 0.30 V = V_tn and the nMOS turns off' },
                { id: 'd', label: '0.30 V (V_tn)' },
              ]}
              correctId="c"
              explanation="An nMOS stops conducting strong current once V_out rises to V_DD − V_tn = 0.70 V. Feeding that weak 0.70 V into a downstream inverter can leave its pMOS partially turned on, burning static crowbar current! That is why pass gates pair nMOS + pMOS in a CMOS transmission gate."
            />
          ),
          notes: (
            <>
              <p>
                This is why real muxes and flip-flops use <strong>CMOS transmission gates</strong> (one nMOS in parallel
                with one pMOS, driven by complementary clocks) whenever passing both 0 and 1 without voltage loss.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cmos-gates-noise-margins',
      number: '1.2.2',
      title: 'CMOS Inverter, NAND, NOR & Noise Margins',
      depth: 'mechanism',
      summary:
        'De Morgan duality between pull-up and pull-down networks, why NAND beats NOR in silicon, and formal noise-margin regeneration.',
      terms: ['PUN', 'PDN', 'V_IL', 'V_IH', 'V_OL', 'V_OH', 'NM_H', 'NM_L', 'mobility'],
      slides: [
        {
          id: 'dl01-gates-visual',
          title: 'CMOS Inverter, NAND2, and NOR2: Series–Parallel Duality',
          subtitle: 'Series in the PDN always mirrors parallel in the PUN (and vice versa).',
          tag: 'Visual',
          visual: <CmosGatesSvg />,
          notes: (
            <>
              <p>
                Walk left to right. The <strong>Inverter</strong> uses 1 pMOS above and 1 nMOS below. Because electrons
                move roughly <strong>2× faster</strong> than holes in silicon (<MathFormula tex="\mu_n \approx 2\mu_p" />),
                the pMOS is drawn roughly twice as wide (<MathFormula tex="W_p \approx 2 W_n" />) to equalize rising and
                falling delays.
              </p>
              <p>
                Now compare <strong>NAND2</strong> vs. <strong>NOR2</strong>. NAND2 puts the two <em>fast</em> nMOS in
                series (so widen them 2× each) and puts the two <em>slow</em> pMOS in parallel (width stays 2×). Total
                input capacitance per pin is <code>2 + 2 = 4</code> units. NOR2 flips it: two slow pMOS in series must
                each be widened to <strong>4×</strong>! Total input capacitance rises to <code>4 + 1 = 5</code> units —
                worse fan-in load and slower switching! That is why cell libraries and synthesis tools prefer NAND gates
                over NOR gates.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-nm-worked',
          title: 'Worked Example: Computing Noise Margins from a Datasheet',
          subtitle: 'Checking whether a 1.0 V driver can reliably talk to a 1.0 V receiver.',
          tag: 'Worked Example',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Formal Voltage Threshold Definitions</div>
                <MathFormula
                  display
                  tex="NM_H = V_{OH} - V_{IH}, \qquad NM_L = V_{IL} - V_{OL}"
                />
                <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.1rem', fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  <li><strong>V_OH / V_OL:</strong> Worst-case HIGH / LOW voltage a driver guarantees at its output.</li>
                  <li><strong>V_IH / V_IL:</strong> Minimum HIGH / maximum LOW voltage a receiver reliably accepts.</li>
                  <li><strong>Transition band (V_IL to V_IH):</strong> Undefined zone where gain <MathFormula tex="|dV_{out}/dV_{in}| > 1" />.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Hand Calculation (Typical 1.0 V Standard Cell)</div>
                <table className="state-trace-table">
                  <tbody>
                    <tr><td className="mono">V_OH (output min 1)</td><td className="mono">0.98 V</td></tr>
                    <tr><td className="mono">V_IH (input min 1)</td><td className="mono">0.60 V</td></tr>
                    <tr className="state-trace-row ok"><td className="mono">NM_H = 0.98 − 0.60</td><td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>0.38 V (38% of V_DD)</td></tr>
                    <tr><td className="mono">V_IL (input max 0)</td><td className="mono">0.40 V</td></tr>
                    <tr><td className="mono">V_OL (output max 0)</td><td className="mono">0.02 V</td></tr>
                    <tr className="state-trace-row ok"><td className="mono">NM_L = 0.40 − 0.02</td><td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>0.38 V (38% of V_DD)</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A logic family is <strong>regenerative</strong> when its transfer curve is steeper than −1 in the middle.
                Suppose a noisy wire knocks a clean <code>0.98 V</code> down by <code>0.25 V</code> to <code>0.73 V</code>.
                Because <code>0.73 V &gt; V_IH (0.60 V)</code>, the receiving inverter snaps the signal right back to a
                pristine <code>0.02 V</code>! Noise does not accumulate stage by stage — it gets erased at every gate.
              </p>
              <p>
                Watch what happens when you mix logic families (like 1.8 V talking to 3.3 V): check both{' '}
                <MathFormula tex="NM_H" /> and <MathFormula tex="NM_L" />! A negative margin means guaranteed link
                failure even with zero external noise.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-nand-nor-chart',
          title: 'Sizing Penalty: NAND vs. NOR Input Capacitance (Logical Effort)',
          subtitle: 'Relative input gate load required to match a unit inverter\'s pull-up and pull-down strength.',
          tag: 'Cost Model',
          visual: (
            <MetricChart
              title="Relative Input Capacitance (Logical Effort g) — Lower Is Faster"
              defaultScale="linear"
              items={[
                { label: 'Inverter (NOT)', sublabel: 'Wp=2, Wn=1 (1 input)', value: 1.0, displayValue: 'g = 1.00', tone: 'ok' },
                { label: '2-Input NAND', sublabel: '2 series nMOS (W=2), par pMOS (W=2)', value: 1.33, displayValue: 'g = 1.33', tone: 'accent' },
                { label: '2-Input NOR', sublabel: '2 series pMOS (W=4), par nMOS (W=1)', value: 1.67, displayValue: 'g = 1.67', tone: 'warn' },
                { label: '3-Input NAND', sublabel: '3 series nMOS (W=3), par pMOS (W=2)', value: 1.67, displayValue: 'g = 1.67', tone: 'accent' },
                { label: '3-Input NOR', sublabel: '3 series pMOS (W=6), par nMOS (W=1)', value: 2.33, displayValue: 'g = 2.33', tone: 'danger' },
                { label: '4-Input NOR', sublabel: '4 series pMOS (W=8) — avoided!', value: 3.0, displayValue: 'g = 3.00', tone: 'danger' },
              ]}
              footnote="Values assume mobility ratio μ_n / μ_p = 2, normalized to a unit inverter of total gate width 3 (g = C_in / 3)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Logical Effort</strong> (<MathFormula tex="g" />) measures how much extra input capacitance a
                gate presents compared to an inverter with the exact same output drive current. Look how steeply NOR
                degrades as fan-in grows: a 4-input NOR costs <strong>3× the capacitance</strong> of an inverter! Real
                ASIC designs split wide NORs into trees of smaller NAND/NOR stages.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-nm-check',
          title: 'Quick Check: Noise Margin Diagnosis',
          subtitle: 'Predicting what happens when supply voltage or sizing drifts.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A 1.0 V CMOS driver has V_OL = 0.05 V and V_OH = 0.95 V. It drives a skewed inverter whose pMOS is way too strong, shifting V_IL = 0.55 V and V_IH = 0.80 V. Which noise margin is dangerously small?"
              options={[
                { id: 'a', label: 'NM_L = 0.50 V is dangerously small' },
                { id: 'b', label: 'NM_H = 0.15 V is dangerously small', detail: 'NM_H = V_OH - V_IH = 0.95 - 0.80 = 0.15 V' },
                { id: 'c', label: 'Both are equal at 0.30 V' },
                { id: 'd', label: 'Noise margins do not depend on pMOS sizing' },
              ]}
              correctId="b"
              explanation="An overly strong pMOS pulls the switching threshold V_M upward, pushing V_IH up to 0.80 V. That increases NM_L to 0.50 V but crushes NM_H down to 0.95 − 0.80 = 0.15 V, making logic-1 signals vulnerable to tiny ground/IR-drop glitches."
            />
          ),
          notes: (
            <>
              <p>
                Skewed ratios are actually used <em>on purpose</em> inside SRAM sense paths or critical domino logic —
                but only with strict noise budgeting. You can watch this exact curve shift live in the interactive lab on
                the next section!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cmos-power-and-sota',
      number: '1.2.3',
      title: 'Static, Dynamic & Short-Circuit Power + SOTA Lab',
      depth: 'internals',
      summary:
        'Why Dennard scaling ended, the exact C_L·V_DD² energy derivation, 2024–2026 GAA nanosheet/BSPDN transistors, and interactive VTC + codes lab.',
      terms: ['dynamic power', 'static leakage', 'short-circuit power', 'switching activity', 'DVFS', 'FinFET', 'GAA'],
      slides: [
        {
          id: 'dl01-power-visual',
          title: 'The Three Ways a CMOS Chip Turns Electricity Into Heat',
          subtitle: 'Why clock speeds stalled near 5 GHz despite transistors shrinking 100×.',
          tag: 'Visual',
          visual: <PowerCurrentsSvg />,
          notes: (
            <>
              <p>
                Every watt of heat leaving a processor heatsink comes from these three currents. For decades, shrinking
                transistors lowered both <MathFormula tex="C_L" /> and <MathFormula tex="V_{DD}" /> so power density stayed
                flat (Dennard scaling). Around 2005, <MathFormula tex="V_{DD}" /> hit a floor near ~0.7–1.0 V because
                lowering threshold voltage <MathFormula tex="V_t" /> made subthreshold leakage skyrocket exponentially.
              </p>
              <p>
                That ended the free frequency ride and launched the multicore, DVFS (Dynamic Voltage &amp; Frequency
                Scaling), and dark-silicon era.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-power-worked',
          title: 'Worked Example & Energy Proof: Why Switching Wastes 1/2 C_L V_DD² Per Edge',
          subtitle: 'Deriving the exact dynamic power equation and plugging in real chip numbers.',
          tag: 'Derivation',
          visual: (
            <div className="lab-grid-2">
              <div style={{ minWidth: 0 }}>
                <Derivation
                  title="Energy Drawn from V_DD During 0 → 1 Charge"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Total energy pulled from supply',
                      tex: 'E_{DD} = \\int_0^{\\infty} I_{DD}(t)\\, V_{DD}\\, dt = V_{DD} \\cdot Q = C_L V_{DD}^2',
                      note: 'Supply sits at constant V_DD while pushing total charge Q = C_L·V_DD onto the capacitor.',
                    },
                    {
                      label: 'Energy actually stored on C_L',
                      tex: 'E_{cap} = \\tfrac{1}{2} C_L V_{DD}^2',
                      note: 'The other half (1/2 C_L V_DD²) is burned as heat inside the pMOS resistance during charging!',
                    },
                    {
                      label: 'Discharge (1 → 0) & average power',
                      tex: 'P_{dyn} = \\alpha\\, C_L\\, V_{DD}^2\\, f',
                      note: 'On 1 → 0, the stored 1/2 C_L V_DD² burns in the nMOS. Activity α = fraction of clock cycles with a 0 → 1 edge.',
                    },
                  ]}
                />
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Plug in Real Modern Node Numbers</div>
                <div className="kv-list">
                  <div className="kv-row"><span>Load cap <span className="mono">C_L</span></span><span className="mono">20 fF (20×10⁻¹⁵ F)</span></div>
                  <div className="kv-row"><span>Supply <span className="mono">V_DD</span></span><span className="mono">0.8 V (V_DD² = 0.64)</span></div>
                  <div className="kv-row"><span>Clock <span className="mono">f</span></span><span className="mono">3.0 GHz (3×10⁹ Hz)</span></div>
                  <div className="kv-row"><span>Activity <span className="mono">α</span></span><span className="mono">0.20 (20% of cycles)</span></div>
                </div>
                <div className="lab-banner lab-banner--ok" style={{ marginTop: '0.75rem', fontSize: '0.84rem' }}>
                  <span className="mono">
                    P_dyn = 0.20 × 20e-15 × 0.64 × 3e9 = <strong>7.68 µW / gate</strong>
                  </span>
                </div>
                <p style={{ margin: '0.65rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Multiply by 20 million actively switching logic gates → <strong>154 W!</strong> Now drop{' '}
                  <MathFormula tex="V_{DD}" /> by just 20% (0.8 → 0.64 V) with frequency proportional to{' '}
                  <MathFormula tex="V_{DD}" />: dynamic power falls by <MathFormula tex="0.8^3 = 0.512" /> — nearly{' '}
                  <strong>half the watts!</strong>
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the counterintuitive result in Step 2: the pMOS channel resistance <MathFormula tex="R" /> cancels
                out completely! Making the transistor wider charges the capacitor faster, but burns the exact same{' '}
                <MathFormula tex="\tfrac{1}{2} C_L V_{DD}^2" /> joules of heat.
              </p>
              <p>
                And notice the quadratic lever: halving <MathFormula tex="V_{DD}" /> cuts energy per operation by{' '}
                <strong>4×</strong> (and cubic power savings if frequency scales down too!). That is why smartphone
                schedulers run 8 cores slowly at low voltage rather than 1 core screaming at turbo voltage.
              </p>
            </>
          ),
        },
        {
          id: 'dl01-power-sota',
          title: '2024–2026 SOTA Transistors & Staff Production Triage',
          subtitle: 'GAA nanosheets, backside power delivery, and real-world silicon power traps.',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="research" title="2024–2026 Leading-Edge Silicon: GAA Nanosheets & BSPDN">
                Planar MOSFETs (gate on 1 side) gave way to <strong>FinFETs</strong> (gate on 3 sides) around 22 nm,
                and now <strong>Gate-All-Around (GAA) nanosheets</strong> (gate wrapping all 4 sides of stacked silicon
                ribbons — TSMC N2, Intel 18A RibbonFET, Samsung SF2) tighten electrostatic control to crush leakage at
                <MathFormula tex="V_{DD} \approx 0.65\text{–}0.75\text{ V}" />. Paired with <strong>Backside Power Delivery
                (BSPDN / PowerVia)</strong>, fat power rails move beneath the wafer to cut IR drop and free frontside
                metal layers for routing.
              </Callout>
              <Callout kind="pitfall" title="Staff Triage: Why Idle Leakage Can Cause Thermal Runaway">
                Subthreshold leakage <MathFormula tex="I_{leak}" /> grows <strong>exponentially</strong> with junction
                temperature (~2× every 10–15 °C!). In a poorly cooled enclosure, higher heat → higher leakage → even
                higher watts → thermal runaway until hardware thermal throttling kicks in.
              </Callout>
              <CheckQuestion
                prompt="A SoC engineer reduces supply voltage V_DD from 1.0 V to 0.8 V and lowers clock frequency f from 4.0 GHz to 3.2 GHz (same capacitance C_L and activity α). Approximately what fraction of the original dynamic power remains?"
                options={[
                  { id: 'a', label: '80% (scales linearly with f)' },
                  { id: 'b', label: '64% (scales as 0.8²)' },
                  { id: 'c', label: '51% (scales as 0.8² × 0.8 = 0.512)', detail: 'Dynamic power drops nearly in half!' },
                  { id: 'd', label: '40% (scales as 0.8⁴)' },
                ]}
                correctId="c"
                explanation="P_dyn = α · C_L · V_DD² · f. Scaling V_DD by 0.8 cuts V_DD² to 0.64, and scaling f by 0.8 gives 0.64 × 0.8 = 0.512 (≈ 51% — a 49% power reduction!)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Modern chips fight both dynamic and static power simultaneously using <strong>multi-Vt cell libraries</strong>{' '}
                (ultra-low-Vt cells only on critical timing paths, high-Vt low-leakage cells everywhere else),{' '}
                <strong>clock gating</strong> (setting <MathFormula tex="\alpha = 0" /> on idle blocks), and{' '}
                <strong>power gating</strong> (physically disconnecting <MathFormula tex="V_{DD}" /> with sleep
                transistors).
              </p>
            </>
          ),
        },
        {
          id: 'dl01-cmos-lab',
          title: 'Interactive Lab: CMOS VTC, Noise Margins, Power & Binary Codes',
          subtitle: 'Experiment with V_DD scaling, skewed pMOS sizing, Q4.4 fixed-point bits, and Gray-code adjacency.',
          tag: 'Lab',
          visual: <CmosSwitchNoiseMarginLab />,
          notes: (
            <>
              <p>
                Try the three preset buttons in the CMOS tab: compare <strong>Nominal 1.0 V</strong> against{' '}
                <strong>Skewed pMOS</strong> (watch <code>V_M</code> slide right and <code>NM_H</code> shrink!) and{' '}
                <strong>Sub-threshold 0.5 V</strong> (where the inverter enters near-threshold territory and slows down
                dramatically).
              </p>
              <p>
                Then switch to the <strong>Codes &amp; Fixed-Point</strong> tab and toggle bits directly to verify your
                hand conversions from Section 1.1, including stepping Gray code from <code>7 → 8</code>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
