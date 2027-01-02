import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, StateTrace } from '@/primitives';
import { CombinationalGlitchLab } from './labs/CombinationalGlitchLab';

function HazardTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 760 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Waveform taxonomy showing Static-1 hazard (1-0-1 dip), Static-0 hazard (0-1-0 spike), and Dynamic hazard (1-0-1-0 bounce)"
    >
      {[
        {
          x: 20,
          title: 'Static-1 Hazard',
          sub: 'Should stay 1 → dips to 0!',
          color: 'var(--danger)',
          bg: 'var(--danger-soft)',
          path: 'M 44 92 L 106 92 L 106 142 L 146 142 L 146 92 L 222 92',
          note: 'SOP (AND–OR) missing bridge',
        },
        {
          x: 266,
          title: 'Static-0 Hazard',
          sub: 'Should stay 0 → spikes to 1!',
          color: 'var(--warn)',
          bg: 'var(--warn-soft)',
          path: 'M 290 142 L 352 142 L 352 92 L 392 92 L 392 142 L 468 142',
          note: 'POS (OR–AND) missing bridge',
        },
        {
          x: 512,
          title: 'Dynamic Hazard',
          sub: 'Should switch once → bounces 3+!',
          color: 'var(--purple)',
          bg: 'var(--purple-soft)',
          path: 'M 536 92 L 580 92 L 580 142 L 606 142 L 606 92 L 634 92 L 634 142 L 714 142',
          note: 'Unbalanced 3+ reconvergent paths',
        },
      ].map((card) => (
        <g key={card.title}>
          <rect x={card.x} y="16" width="228" height="178" rx="10" fill="var(--bg-elevated)" stroke={card.color} strokeWidth="1.6" />
          <rect x={card.x + 12} y="26" width="204" height="30" rx="6" fill={card.bg} />
          <text x={card.x + 114} y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill={card.color}>{card.title}</text>
          <text x={card.x + 114} y="74" textAnchor="middle" fontSize="10.2" fill="var(--text-secondary)">{card.sub}</text>
          <line x1={card.x + 22} y1="92" x2={card.x + 206} y2="92" stroke="var(--border)" strokeDasharray="3 3" />
          <line x1={card.x + 22} y1="142" x2={card.x + 206} y2="142" stroke="var(--border)" strokeDasharray="3 3" />
          <path d={card.path} fill="none" stroke={card.color} strokeWidth="3" strokeLinejoin="miter" />
          <text x={card.x + 114} y="176" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--text-muted)">{card.note}</text>
        </g>
      ))}
    </svg>
  );
}

function ConsensusKMapSvg() {
  // 3-var K-map for F(A,B,C) = AB + A'C + BC (rows A: 0, 1; cols BC: 00, 01, 11, 10)
  const cols = ['00', '01', '11', '10'];
  const grid = [
    [0, 1, 1, 0], // A=0: m1, m3 (A'C)
    [0, 0, 1, 1], // A=1: m7, m6 (AB)
  ];
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="3-variable K-map showing how adding the red consensus term BC bridges adjacent 1s m3 and m7 to eliminate the Static-1 hazard"
    >
      <text x="195" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        K-Map of F = AB + A&apos;C (Hazard Between m3 &amp; m7!)
      </text>
      <text x="68" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">A \ BC</text>
      {cols.map((c, ci) => (
        <text key={c} x={132 + ci * 68} y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">{c}</text>
      ))}
      {[0, 1].map((a) => (
        <g key={a}>
          <text x="68" y={108 + a * 58} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">{a}</text>
          {cols.map((c, ci) => {
            const x = 100 + ci * 68;
            const y = 78 + a * 58;
            const v = grid[a][ci];
            return (
              <g key={`${a}-${c}`}>
                <rect x={x} y={y} width="64" height="54" rx="7" fill={v ? 'var(--bg-subtle)' : 'var(--bg-elevated)'} stroke="var(--border-strong)" strokeWidth="1.2" />
                <text x={x + 32} y={y + 33} textAnchor="middle" fontSize="18" fontWeight="800" fontFamily="var(--font-mono)" fill={v ? 'var(--text)' : 'var(--text-faint)'}>{v}</text>
              </g>
            );
          })}
        </g>
      ))}
      {/* Group A'C */}
      <rect x="164" y="75" width="138" height="60" rx="10" fill="none" stroke="var(--teal)" strokeWidth="2.5" />
      <text x="233" y="71" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--teal)">A&apos;C</text>
      {/* Group AB */}
      <rect x="232" y="133" width="138" height="60" rx="10" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      <text x="301" y="207" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">AB</text>
      {/* Red Consensus Bridge BC */}
      <rect x="237" y="79" width="60" height="108" rx="9" fill="none" stroke="var(--danger)" strokeWidth="2.8" strokeDasharray="6 3" />
      <text x="267" y="207" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="var(--danger)">+ BC!</text>

      {/* Right Explanation */}
      <rect x="410" y="34" width="330" height="162" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="575" y="62" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">The K-Map Hazard-Free Rule</text>
      <text x="430" y="92" fontSize="11" fill="var(--text-secondary)">1. When A flips 1 → 0 with B=1, C=1, you move</text>
      <text x="430" y="110" fontSize="11" fill="var(--text-secondary)">   from cell m7 (inside AB) to m3 (inside A&apos;C).</text>
      <text x="430" y="136" fontSize="11" fill="var(--text-secondary)">2. If AB turns OFF before A&apos;C wakes up,</text>
      <text x="430" y="154" fontSize="11" fill="var(--danger)" fontWeight="700">   output F drops to 0 briefly (Static-1 glitch!).</text>
      <text x="430" y="180" fontSize="11" fill="var(--ok)" fontWeight="700">3. Red bridge BC covers BOTH cells → stays 1!</text>
    </svg>
  );
}

export const timingHazardsTopic: Topic = {
  id: 'timing-hazards-and-glitches',
  number: '3.2',
  title: 'Timing Hazards, Glitches & Consensus Elimination',
  summary:
    'Gate delay models (t_pd vs t_cd), Static-1, Static-0, and Dynamic glitches, K-Map consensus bridging, dynamic power waste, and glitch-free clock gating.',
  status: 'ready',
  sections: [
    {
      id: 'gate-delay-models',
      number: '3.2.1',
      title: 'Gate Delay Models & Why Glitches Happen',
      depth: 'concept',
      summary:
        'Why ideal zero-delay Boolean algebra hides real physical spikes caused by unequal path delays and reconvergent fanout.',
      terms: ['propagation delay', 'contamination delay', 'inertial delay', 'glitch', 'hazard', 'reconvergent fanout'],
      slides: [
        {
          id: 'dl03-delay-primer',
          title: 'Ideal Algebra vs. Real Silicon Picoseconds',
          subtitle: 'Every gate and wire takes nonzero time to charge or discharge capacitance.',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner" style={{ fontSize: '0.88rem' }}>
                <strong>Hazard vs. Glitch:</strong> A <strong>hazard</strong> is a <em>structural flaw</em> in a circuit
                that makes a false transition possible under some gate delay skew. A <strong>glitch</strong> is the
                <em>actual unwanted voltage pulse</em> observed on a wire when that race triggers!
              </div>
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Propagation Delay (t_pd)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      <strong>Maximum (worst-case)</strong> time from input crossing 50% to output settling at 50%.
                      Determines your chip&apos;s maximum clock frequency (setup timing!).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Contamination Delay (t_cd)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      <strong>Minimum (best-case)</strong> time before an output <em>starts</em> changing at all.
                      Determines whether fast paths break flip-flop hold times!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Inertial vs. Transport</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Long wires act like <strong>transport delay</strong> (pulses pass unchanged). Gates have{' '}
                      <strong>inertial delay</strong> (glitches shorter than gate inertia are filtered out!).
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Root Cause of Every Glitch">
                  Glitches occur whenever a signal splits into two or more paths of <strong>unequal delay</strong> and
                  later meets again at a common gate — a topology called <strong>reconvergent fanout</strong>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Boolean algebra says <MathFormula tex="A \cdot \bar{A} = 0" /> always. Plug it into a real 5 nm chip
                with an inverter (<MathFormula tex="t_{inv} = 30\text{ ps}" />) feeding one leg of an AND gate: when{' '}
                <code>A</code> rises from <code>0 → 1</code>, for a brief <strong>30 ps window</strong> both{' '}
                <code>A</code> and the stale <code>A&apos;</code> are <code>1</code> simultaneously! Out pops a crisp
                1-pulse glitch from a circuit that &ldquo;mathematically equals 0.&rdquo;
              </p>
            </>
          ),
        },
        {
          id: 'dl03-delay-worked',
          title: 'Worked Example: Tracing a Real-Time Event Queue for F = A·B + A\'·C',
          subtitle: 'Watch what happens picosecond-by-picosecond when A drops 1 → 0 while B=1, C=1.',
          tag: 'Trace',
          visual: (
            <StateTrace
              title="Event-Driven Glitch Trace (t_inv = 30 ps, t_and = 20 ps, t_or = 15 ps)"
              columns={['Signal Wire', 'Logic Value', 'Change']}
              steps={[
                {
                  label: 't = 0 ps (Steady)',
                  summary: 'Inputs A=1, B=1, C=1. Upper AND (A·B) holds output F = 1.',
                  status: 'ok',
                  state: { A: '1', "A'": '0', 'A·B': '1', "A'·C": '0', 'Output F': '1' },
                },
                {
                  label: 't = 10 ps (A falls)',
                  summary: 'A drops from 1 to 0. Neither gate has finished propagating yet.',
                  status: 'normal',
                  state: { A: '0', "A'": '0', 'A·B': '1', "A'·C": '0', 'Output F': '1' },
                },
                {
                  label: 't = 30 ps (A·B dies!)',
                  summary: 'Fast path (A→AND1) finishes at 10+20=30 ps. Meanwhile A\' is still rising (won\'t finish until 40 ps)!',
                  status: 'normal',
                  state: { A: '0', "A'": '0', 'A·B': '0', "A'·C": '0', 'Output F': '1 (in OR pipe)' },
                },
                {
                  label: 't = 45 ps (GLITCH!)',
                  summary: 'OR sees (0, 0) and outputs F = 0! Meanwhile A\' finally became 1 at t=40 ps (AND2 finishes at 60 ps).',
                  status: 'fault',
                  state: { A: '0', "A'": '1', 'A·B': '0', "A'·C": '0', 'Output F': '0  ← GLITCH!' },
                },
                {
                  label: 't = 75 ps (Recovers)',
                  summary: 'AND2 rose to 1 at 60 ps; OR propagates it at 75 ps. Glitch lasted 30 ps (from 45 to 75 ps)!',
                  status: 'ok',
                  state: { A: '0', "A'": '1', 'A·B': '0', "A'·C": '1', 'Output F': '1' },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Trace that 30 ps gap between Step 3 and Step 5. Notice the glitch width equals the exact delay skew
                between the fast falling path (<code>t_and</code>) and the slow rising path (<code>t_inv + t_and</code>):{' '}
                <strong>30 ps</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'dl03-delay-check',
          title: 'Quick Check: t_pd vs. t_cd in Multi-Stage Paths',
          subtitle: 'Verify the exact timing path bounds.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A gate produces a brief 4 ps noise spike, but the next gate has an inertial delay of 18 ps. What usually happens in real CMOS?"
              options={[
                { id: 'a', label: 'The gate filters/absorbs the tiny spike before it crosses the switching threshold', detail: 'Output capacitance prevents instant full-rail swing!' },
                { id: 'b', label: 'The gate amplifies the 4 ps spike into a 40 ps rail-to-rail glitch' },
                { id: 'c', label: 'The circuit enters permanent latch-up' },
                { id: 'd', label: 'The spike turns into a Static-0 hazard automatically' },
              ]}
              correctId="a"
              explanation="Physical CMOS gates have finite output capacitance and inertial delay. A pulse much narrower than the gate's propagation delay cannot finish charging/discharging the node past V_M, so it naturally attenuates — though it still burns a tiny amount of dynamic glitch power!"
            />
          ),
          notes: (
            <>
              <p>
                Even attenuated partial-rail pulses burn power — in large combinational blocks like wide ripple
                multipliers, glitching can account for <strong>15–30% of total dynamic power!</strong>
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'static-dynamic-hazards',
      number: '3.2.2',
      title: 'Static-1, Static-0 & Dynamic Hazards',
      depth: 'mechanism',
      summary:
        'Visual taxonomy of all three combinational hazards and proving when single-input transitions can trigger spurious pulses.',
      terms: ['Static-1 hazard', 'Static-0 hazard', 'Dynamic hazard', 'single-input transition'],
      slides: [
        {
          id: 'dl03-tax-visual',
          title: 'The Three Combinational Hazard Signatures',
          subtitle: 'Knowing which gate structure causes which spike lets you kill them fast.',
          tag: 'Visual',
          visual: <HazardTaxonomySvg />,
          notes: (
            <>
              <p>
                Every combinational hazard falls into one of three buckets:
              </p>
              <ul>
                <li><strong>Static-1 (1→0→1):</strong> Happens in 2-level SOP (AND–OR) circuits when two adjacent 1-cells in the K-Map sit in <em>different</em> product terms with no bridging term!</li>
                <li><strong>Static-0 (0→1→0):</strong> The exact De Morgan dual — happens in 2-level POS (OR–AND) circuits when two adjacent 0-cells lack a bridging sum term.</li>
                <li><strong>Dynamic (1→0→1→0 or 0→1→0→1):</strong> Only possible in <strong>3+ level</strong> logic with three or more reconvergent paths of differing delays. (A properly designed 2-level SOP/POS circuit cannot have dynamic hazards for single-input changes!)</li>
              </ul>
            </>
          ),
        },
        {
          id: 'dl03-tax-check',
          title: 'Quick Check: Identifying a Static-0 Hazard Circuit',
          subtitle: 'Distinguish SOP Static-1 from POS Static-0 hazards.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which circuit structure can exhibit a Static-1 hazard (briefly dipping to 0 when the output should stay 1) during a single-input transition?"
              options={[
                { id: 'a', label: 'A 2-level POS circuit F = (A + B)(A\' + C)' },
                { id: 'b', label: 'A single 4-input NAND gate' },
                { id: 'c', label: 'A single inverter chain' },
                { id: 'd', label: 'A 2-level SOP circuit F = AB + A\'C when B=1, C=1 and A transitions', detail: 'Adjacent 1-cells covered by separate AND gates!' },
              ]}
              correctId="d"
              explanation="In a 2-level AND-OR (SOP) circuit, a Static-1 hazard occurs when one AND term turns off (1→0) before the neighboring AND term turns on (0→1), briefly sending (0,0) to the OR gate. The POS circuit F=(A+B)(A'+C) exhibits a Static-0 hazard instead."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the rule mirrors Chapter 2: SOP = cover all <strong>1</strong>-adjacencies; POS = cover
                all <strong>0</strong>-adjacencies!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'consensus-elimination-lab',
      number: '3.2.3',
      title: 'Consensus Elimination, Glitch Power & Interactive Lab',
      depth: 'internals',
      summary:
        'Using K-Map prime-implicant redundancy to make circuits provably hazard-free, when synchronous FFs save you, and hands-on waveform simulation.',
      terms: ['consensus term', 'complete sum', 'glitch-free clock gating', 'essential hazard'],
      slides: [
        {
          id: 'dl03-cons-visual',
          title: 'Curing Static-1 Hazards by Adding Back the Consensus Term',
          subtitle: 'Remember BC from Chapter 2? Logic minimization dropped it — timing correctness restores it!',
          tag: 'Visual',
          visual: <ConsensusKMapSvg />,
          notes: (
            <>
              <p>
                Look at the K-Map for <code>F = AB + A&apos;C</code>. Both green (<code>A&apos;C</code>) and blue (
                <code>AB</code>) are Essential Prime Implicants, so a standard minimizer stops right there! Yet look at
                the vertical border between cells <code>m3</code> and <code>m7</code>: they are adjacent <code>1</code>s
                with <strong>no circle crossing the border!</strong>
              </p>
              <p>
                Adding the dashed red prime implicant <strong>BC</strong> covers both <code>m3</code> and{' '}
                <code>m7</code>. Whenever <code>B=1</code> and <code>C=1</code>, the consensus gate stays locked at{' '}
                <code>1</code> the entire time — independent of <code>A</code> and independent of every gate delay!
              </p>
            </>
          ),
        },
        {
          id: 'dl03-cons-triage',
          title: 'When Must You Fix Glitches — and When Can You Safely Ignore Them?',
          subtitle: 'Staff production rules for synchronous datapaths vs. async resets & clocks.',
          tag: 'Production',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Callout kind="invariant" title="Safe to Ignore (Synchronous Datapaths)">
                  In a clocked register-to-register path, combinational glitches settle long before the next rising clock
                  edge (as long as <MathFormula tex="t_{pd} + t_{setup} < T_{clk}" />). Flip-flops simply never look at
                  the mid-cycle spikes!
                </Callout>
                <Callout kind="pitfall" title="MUST Eliminate (Fatal Silicon Bugs!)">
                  <strong>1) Clock lines / clock gates</strong> (a glitch creates a phantom extra clock edge!).{' '}
                  <strong>2) Asynchronous reset/set pins</strong> (a 10 ps spike resets an entire state machine!).{' '}
                  <strong>3) Asynchronous SRAM/MMIO write-enables</strong> (corrupts arbitrary addresses!).
                </Callout>
              </div>
              <CheckQuestion
                prompt="Which SOP expression makes F(A,B,C) = AB + A'C provably free of Static-1 hazards across ALL finite single-input transitions?"
                options={[
                  { id: 'a', label: 'F = AB + A\'C (already minimal)' },
                  { id: 'b', label: 'F = AB + A\'C + BC (add consensus term BC)', detail: 'Includes ALL prime implicants covering adjacent 1-cells!' },
                  { id: 'c', label: 'F = A(B + C) + A\'C' },
                  { id: 'd', label: 'F = AB + A\'C + B\'C\'' },
                ]}
                correctId="b"
                explanation="Adding the consensus term BC ensures every pair of adjacent 1-cells in the K-Map is covered by at least one common product term. Even if A transitions with arbitrary skew, BC holds the OR gate output solidly at 1."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Warning for synthesis engineers:</strong> If you hand-add a consensus term <code>BC</code> in
                Verilog, an optimizing synthesis tool (Yosys/Design Compiler) will happily delete it as &ldquo;redundant
                logic&rdquo; unless you mark the net <code>(* keep = "true" *)</code> or use a dedicated foundry{' '}
                <strong>ICG (Integrated Clock Gating)</strong> cell!
              </p>
            </>
          ),
        },
        {
          id: 'dl03-glitch-lab',
          title: 'Interactive Lab: Combinational Hazard & Consensus-Term Timing Simulator',
          subtitle: 'Dial gate delays, trigger Static-1, Static-0, and Dynamic hazards, then add the consensus bridge live.',
          tag: 'Lab',
          visual: <CombinationalGlitchLab />,
          notes: (
            <>
              <p>
                Watch the red shaded glitch window on <strong>Out F</strong> in <strong>Static-1 Hazard</strong> mode.
                Try increasing <code>t_inv</code> — the glitch grows wider! Now click{' '}
                <strong>Add Consensus Term (B·C)</strong> and watch the glitch disappear instantly regardless of what
                values you drag the delay sliders to.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
