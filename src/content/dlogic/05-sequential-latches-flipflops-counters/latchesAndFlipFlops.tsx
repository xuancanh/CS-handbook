import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, StateTrace } from '@/primitives';

function CrossCoupledNorSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Cross-coupled NOR SR latch schematic showing positive feedback loop creating 1 bit of bistable memory"
    >
      <rect x="20" y="18" width="430" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="235" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">Cross-Coupled NOR SR Latch</text>
      {/* Top NOR (R -> Q) */}
      <line x1="70" y1="74" x2="178" y2="74" stroke="var(--danger)" strokeWidth="2.2" />
      <text x="62" y="78" textAnchor="end" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">R (Reset)</text>
      <path d="M 174 60 Q 190 82 174 104 Q 218 104 238 82 Q 218 60 174 60 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="244" cy="82" r="5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <line x1="249" y1="82" x2="365" y2="82" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="373" y="86" fontSize="12.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ok)">Q</text>

      {/* Bottom NOR (S -> Q') */}
      <line x1="70" y1="158" x2="178" y2="158" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="62" y="162" textAnchor="end" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">S (Set)</text>
      <path d="M 174 128 Q 190 150 174 172 Q 218 172 238 150 Q 218 128 174 128 Z" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <circle cx="244" cy="150" r="5" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="2" />
      <line x1="249" y1="150" x2="365" y2="150" stroke="var(--purple)" strokeWidth="2.4" />
      <text x="373" y="154" fontSize="12.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--purple)">Q&apos;</text>

      {/* Cross-feedback wires */}
      <circle cx="290" cy="82" r="3.5" fill="var(--ok)" />
      <path d="M 290 82 L 290 108 L 146 124 L 146 140 L 178 140" fill="none" stroke="var(--ok)" strokeWidth="1.9" />
      <circle cx="310" cy="150" r="3.5" fill="var(--purple)" />
      <path d="M 310 150 L 310 124 L 160 108 L 160 92 L 178 92" fill="none" stroke="var(--purple)" strokeWidth="1.9" />

      {/* Right Summary Box */}
      <rect x="476" y="18" width="264" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="608" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">NOR SR Latch Truth Table</text>
      {[
        ['S=0, R=0', 'HOLD (Q stays Q)', 'var(--accent)'],
        ['S=1, R=0', 'SET (Q → 1, Q\' → 0)', 'var(--ok)'],
        ['S=0, R=1', 'RESET (Q → 0, Q\' → 1)', 'var(--warn)'],
        ['S=1, R=1', 'FORBIDDEN! (Q=Q\'=0)', 'var(--danger)'],
      ].map(([inp, out, col], i) => (
        <g key={inp}>
          <text x="494" y={80 + i * 32} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{inp}</text>
          <text x="580" y={80 + i * 32} fontSize="10.8" fontWeight="700" fill={col}>{out}</text>
        </g>
      ))}
    </svg>
  );
}

function MasterSlaveDffSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Master-Slave positive-edge-triggered D flip-flop built from two gated D latches driven by opposite clock phases"
    >
      <text x="380" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Master–Slave Positive-Edge D Flip-Flop (Never Transparent End-to-End!)
      </text>
      {/* D input */}
      <text x="62" y="98" textAnchor="end" fontSize="13" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--text)">D</text>
      <line x1="72" y1="94" x2="170" y2="94" stroke="var(--text)" strokeWidth="2.2" />

      {/* Master Latch */}
      <rect x="170" y="54" width="160" height="92" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="250" y="88" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--purple)">MASTER Latch</text>
      <text x="250" y="108" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Open when CLK = 0</text>
      <text x="250" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">LOCKS at CLK ↑</text>

      {/* Internal Qm */}
      <line x1="330" y1="94" x2="430" y2="94" stroke="var(--warn)" strokeWidth="2.4" />
      <text x="380" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Q_m (frozen)</text>

      {/* Slave Latch */}
      <rect x="430" y="54" width="160" height="92" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="510" y="88" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--ok)">SLAVE Latch</text>
      <text x="510" y="108" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Open when CLK = 1</text>
      <text x="510" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">DRIVES Q at CLK ↑</text>

      {/* Output Q */}
      <line x1="590" y1="94" x2="684" y2="94" stroke="var(--ok)" strokeWidth="2.6" />
      <text x="694" y="98" fontSize="13" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ok)">Q</text>

      {/* Clock distribution */}
      <line x1="110" y1="186" x2="510" y2="186" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="100" y="190" textAnchor="end" fontSize="12" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--accent)">CLK</text>
      {/* Inverter feeding master */}
      <line x1="250" y1="186" x2="250" y2="170" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="238,170 262,170 250,152" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="250" cy="149" r="3.5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="274" y="166" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">CLK&apos;</text>
      {/* Direct clock to slave */}
      <line x1="510" y1="186" x2="510" y2="146" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="520" y="169" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">CLK</text>
    </svg>
  );
}

function ResetSyncSvg() {
  return (
    <svg
      viewBox="0 0 760 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Two-flip-flop reset synchronizer providing asynchronous assert and synchronous deassert"
    >
      <text x="380" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Industry-Standard Reset Synchronizer (Async Assert, Sync Deassert)
      </text>
      {/* D0 = 1 tied high */}
      <text x="112" y="88" textAnchor="end" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">1 (V_DD)</text>
      <line x1="120" y1="84" x2="210" y2="84" stroke="var(--ok)" strokeWidth="2.2" />
      {/* FF1 */}
      <rect x="210" y="54" width="110" height="84" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="265" y="92" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--accent)">FF1</text>
      <text x="265" y="110" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">D = 1</text>
      <line x1="320" y1="84" x2="430" y2="84" stroke="var(--accent)" strokeWidth="2.2" />
      {/* FF2 */}
      <rect x="430" y="54" width="110" height="84" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="485" y="92" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="var(--ok)">FF2</text>
      <text x="485" y="110" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">clean out</text>
      <line x1="540" y1="84" x2="640" y2="84" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="648" y="88" fontSize="11.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ok)">rst_sync_n</text>
      {/* Async reset_n bottom bus */}
      <line x1="120" y1="162" x2="485" y2="162" stroke="var(--danger)" strokeWidth="2.2" />
      <line x1="265" y1="162" x2="265" y2="138" stroke="var(--danger)" strokeWidth="2" />
      <line x1="485" y1="162" x2="485" y2="138" stroke="var(--danger)" strokeWidth="2" />
      <circle cx="265" cy="142" r="3.5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <circle cx="485" cy="142" r="3.5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="112" y="166" textAnchor="end" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">rst_async_n</text>
      <text x="560" y="166" fontSize="10" fill="var(--text-secondary)">Release takes 2 clean CLK↑ edges → zero recovery violation!</text>
    </svg>
  );
}

export const latchesFlipFlopsTopic: Topic = {
  id: 'latches-and-flip-flops',
  number: '5.1',
  title: 'Latches, Edge-Triggered Flip-Flops & Resets',
  summary:
    'Bistable feedback loops, SR/D latches and transparency races, master–slave edge-triggered D-FFs, setup/hold apertures, sync vs. async reset, and reset synchronizers.',
  status: 'ready',
  sections: [
    {
      id: 'bistability-sr-latches',
      number: '5.1.1',
      title: 'Feedback, Bistability & SR Latches',
      depth: 'concept',
      summary:
        'How connecting two NOR gates in a closed ring traps a single bit indefinitely — and why S=1, R=1 is forbidden.',
      terms: ['sequential logic', 'bistability', 'SR latch', 'feedback loop', 'metastability'],
      slides: [
        {
          id: 'dl05-sr-primer',
          title: 'How Does a Circuit Remember Yesterday?',
          subtitle: 'Combinational logic forgets immediately when inputs change; feedback creates memory.',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner" style={{ fontSize: '0.88rem' }}>
                <strong>Combinational vs. Sequential:</strong> In Chapters 1–4, outputs depended <em>only</em> on
                current inputs. To build registers, counters, and CPUs, outputs must depend on{' '}
                <strong>both current inputs AND stored past state</strong> — achieved by looping an output back into an
                input!
              </div>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Two Stable States (Bistability)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Wire two inverters head-to-tail in a ring: either <code>(0, 1)</code> or <code>(1, 0)</code> is
                      locked in forever by mutual reinforcement! That is the exact 4-transistor core of an SRAM cell.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Metastable Knife-Edge</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      There is a third mathematical equilibrium right at <code>V_M ≈ V_DD/2</code> — like balancing a
                      pencil on its tip. Any thermal noise eventually tips it to 0 or 1, taking an{' '}
                      <strong>unbounded</strong> amount of time!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Latch vs. Flip-Flop Vocabulary">
                  A <strong>Latch</strong> is <em>level-sensitive</em> (transparent while clock is HIGH or LOW). A{' '}
                  <strong>Flip-Flop</strong> is <em>edge-triggered</em> (samples only at a rising <code>↑</code> or
                  falling <code>↓</code> clock edge).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Replacing the two inverters with two <strong>NOR gates</strong> gives us Set (<code>S</code>) and Reset (
                <code>R</code>) control knobs so we can actually write a <code>1</code> or <code>0</code> into the
                feedback ring!
              </p>
            </>
          ),
        },
        {
          id: 'dl05-sr-visual',
          title: 'Cross-Coupled NOR SR Latch Schematic',
          subtitle: 'Notice why Q and Q\' stay complementary — until you assert S=1 and R=1 together!',
          tag: 'Visual',
          visual: <CrossCoupledNorSvg />,
          notes: (
            <>
              <p>
                Trace <code>S=1, R=0</code>: a <code>1</code> entering the bottom NOR immediately forces{' '}
                <code>Q&apos; = 0</code>. That <code>0</code> loops up into the top NOR alongside <code>R=0</code>,
                forcing <code>Q = 1</code>. Now drop <code>S</code> back to <code>0</code> (Hold state{' '}
                <code>0,0</code>): <code>Q=1</code> feeds back into the bottom NOR keeping <code>Q&apos;=0</code>,
                which keeps <code>Q=1</code>! The bit is latched.
              </p>
              <p>
                Now see the danger of <code>S=1, R=1</code>: <em>both</em> NOR gates force their outputs to{' '}
                <code>0</code> simultaneously (<code>Q = Q&apos; = 0</code>). If you then release both to{' '}
                <code>0,0</code> at the same instant, the two gates race — landing randomly in 0 or 1 or oscillating!
              </p>
            </>
          ),
        },
        {
          id: 'dl05-sr-trace',
          title: 'State Trace: Walking Through Every SR Transition',
          subtitle: 'Including the forbidden S=1,R=1 → S=0,R=0 release race.',
          tag: 'Trace',
          visual: (
            <StateTrace
              title="NOR SR Latch Sequence"
              columns={['Signal', 'State', 'Transition']}
              steps={[
                { label: 'SET (S=1, R=0)', summary: 'Q driven to 1, Q\' driven to 0.', status: 'ok', state: { S: '1', R: '0', Q: '1', "Q'": '0' } },
                { label: 'HOLD (S=0, R=0)', summary: 'Both inputs dropped; feedback ring locks Q=1 forever.', status: 'normal', state: { S: '0', R: '0', Q: '1 (held)', "Q'": '0 (held)' } },
                { label: 'RESET (S=0, R=1)', summary: 'R forces Q=0, looping down to push Q\'=1.', status: 'normal', state: { S: '0', R: '1', Q: '0', "Q'": '1' } },
                { label: 'FORBIDDEN (S=1, R=1)', summary: 'Both outputs collapse to 0 — releasing to 0,0 races unpredictably!', status: 'fault', state: { S: '1', R: '1', Q: '0 (INVALID)', "Q'": '0 (INVALID)' } },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Because engineers hate forbidden input states, the very next invention — the <strong>Gated D Latch</strong> —
                wires <code>S = D</code> and <code>R = ~D</code> so <code>S=R=1</code> is physically impossible!
              </p>
            </>
          ),
        },
        {
          id: 'dl05-sr-check',
          title: 'Quick Check: Active-Low NAND SR Latch',
          subtitle: 'Watch the polarity flip when NOR becomes NAND.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In a NOR-based SR latch, S=0, R=0 is the HOLD state and S=1, R=1 is forbidden. What happens when you drop S=1, R=1 back to S=0, R=0 simultaneously in real silicon?"
              options={[
                { id: 'a', label: 'It deterministically resets to Q=0' },
                { id: 'b', label: 'It enters a race condition where the faster gate wins — final state is unpredictable (or briefly metastable)', detail: 'Both outputs try to rise from 0 to 1 at the exact same time!' },
                { id: 'c', label: 'It keeps Q=0 and Q\'=0 forever' },
                { id: 'd', label: 'It acts as a divide-by-2 frequency divider' },
              ]}
              correctId="b"
              explanation="When both S and R drop from 1 to 0, both NOR gates see (0,0) and race to drive their outputs HIGH. Whichever gate finishes first locks the other gate LOW, making the final stored bit dependent on picosecond manufacturing/temperature skew."
            />
          ),
          notes: (
            <>
              <p>
                In a <strong>NAND</strong> SR latch (with active-low <code>S_n, R_n</code>), the roles invert:{' '}
                <code>1,1</code> holds, and <code>0,0</code> is forbidden!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'd-latch-vs-master-slave-dff',
      number: '5.1.2',
      title: 'Gated D Latch, Transparency Races & Master–Slave D-FF',
      depth: 'mechanism',
      summary:
        'Why level-sensitive latches oscillate when Q feeds back to D, how pairing two opposite-phase latches creates an edge-triggered D-FF, and setup/hold timing.',
      terms: ['D latch', 'transparency', 'master-slave D-FF', 'setup time', 'hold time', 't_clk-q'],
      slides: [
        {
          id: 'dl05-ms-visual',
          title: 'Breaking Transparency: Master–Slave Edge-Triggered D-FF',
          subtitle: 'Airlock architecture: the two doors are NEVER open at the same time!',
          tag: 'Visual',
          visual: <MasterSlaveDffSvg />,
          notes: (
            <>
              <p>
                Think of a spacecraft airlock! While <code>CLK = 0</code>, the outer door (<strong>Master</strong>) is
                open so <code>D</code> flows quietly into <code>Q_m</code>, while the inner door (<strong>Slave</strong>)
                is slammed shut so output <code>Q</code> stays untouched.
              </p>
              <p>
                At the exact instant <strong>CLK rises (0 → 1)</strong>, the Master slams shut (freezing{' '}
                <code>Q_m</code>) and the Slave swings open (copying that frozen <code>Q_m</code> to <code>Q</code>).
                Any glitch or feedback arriving at <code>D</code> while <code>CLK = 1</code> hits the locked Master
                door and is completely ignored!
              </p>
            </>
          ),
        },
        {
          id: 'dl05-timing-aperture',
          title: 'Setup Time, Hold Time & The Synchronous Timing Equation',
          subtitle: 'Every GHz processor in the world lives inside these two inequalities.',
          tag: 'Formal',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Max-Delay Constraint (Setup Time)</div>
                <MathFormula display tex="T_{clk} \;\ge\; t_{clk\text{-}q} + t_{pd,\text{comb}} + t_{setup} + t_{skew}" />
                <p style={{ margin: '0.45rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Data launched at edge <em>k</em> must race through combinational logic and arrive at least{' '}
                  <strong>t_setup</strong> before edge <em>k+1</em>. Violating this forces you to lower clock frequency!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Min-Delay Constraint (Hold Time)</div>
                <MathFormula display tex="t_{clk\text{-}q,\text{cd}} + t_{cd,\text{comb}} \;\ge\; t_{hold} + t_{skew}" />
                <p style={{ margin: '0.45rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Data must NOT change too fast after edge <em>k</em> (must stay steady for <strong>t_hold</strong>).
                  <strong>Deadly fact:</strong> Slowing the clock does <em>NOT</em> fix a hold violation — the chip is
                  dead silicon unless you insert delay buffers!
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause on that critical distinction — one of the most-asked ASIC/FPGA interview questions: if your chip
                has a <strong>setup violation</strong>, you can ship it at a slower clock frequency. If your chip has a{' '}
                <strong>hold violation</strong>, it fails at <em>every</em> clock frequency — even 1 Hz! — because both
                the launching and capturing flip-flops trigger on the same edge!
              </p>
            </>
          ),
        },
        {
          id: 'dl05-ms-check',
          title: 'Quick Check: Setup vs. Hold Violation Triage',
          subtitle: 'Choose the right fix for a post-silicon timing failure.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A newly taped-out chip fails functional tests at 3.0 GHz, and STILL fails identically when slowed down to 10 MHz (same voltage & temperature). Which timing violation is the prime suspect?"
              options={[
                { id: 'a', label: 'Setup violation on the critical adder path' },
                { id: 'b', label: 'Excessive clock period jitter' },
                { id: 'c', label: 'Insufficient static leakage current' },
                { id: 'd', label: 'Hold violation (new data arrived too fast on a short path with positive clock skew)', detail: 'Hold timing is completely independent of T_clk!' },
              ]}
              correctId="d"
              explanation="Look at the hold inequality: t_clk-q(min) + t_cd(comb) >= t_hold + t_skew. Notice T_clk does NOT appear in the formula at all! A hold violation breaks even at 1 Hz and requires inserting delay buffers (or reducing skew) during physical design."
            />
          ),
          notes: (
            <>
              <p>
                That is why chip sign-off runs Static Timing Analysis (STA) across dozens of PVT corners (fast silicon
                at cold temperature is worst for hold; slow silicon at hot temperature is worst for setup!).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sync-async-reset-sota',
      number: '5.1.3',
      title: 'Sync vs. Async Reset & Modern Flip-Flop Internals',
      depth: 'internals',
      summary:
        'Bringing chips cleanly out of random power-on states, why async deassertion causes metastability, reset synchronizers, and SOTA pulsed latches.',
      terms: ['synchronous reset', 'asynchronous reset', 'recovery time', 'removal time', 'reset synchronizer'],
      slides: [
        {
          id: 'dl05-reset-visual',
          title: 'Why Industry Uses "Async Assert, Sync Deassert" Reset',
          subtitle: 'Best of both worlds: instant emergency reset + zero edge-release metastability!',
          tag: 'Visual',
          visual: <ResetSyncSvg />,
          notes: (
            <>
              <p>
                Compare the two naive options:
              </p>
              <ul>
                <li><strong>Pure Synchronous Reset:</strong> Cleanly timed, immune to short glitches, but <em>requires a running clock</em> — useless if power fails while the PLL clock is dead!</li>
                <li><strong>Pure Asynchronous Reset:</strong> Works with zero clock, instant power-on clear — <em>but</em> releasing reset asynchronously near a clock edge violates <strong>t_recovery / t_removal</strong>, leaving half the FSM in reset and half already running!</li>
              </ul>
              <p>
                The 2-FF <strong>Reset Synchronizer</strong> above solves both: pulling <code>rst_async_n = 0</code> clears
                both FFs instantly (async assert!). When <code>rst_async_n</code> releases back to <code>1</code>,{' '}
                <code>FF2</code> stays <code>0</code> until two clean rising clock edges clock the <code>1</code> through
                (sync deassert!).
              </p>
            </>
          ),
        },
        {
          id: 'dl05-reset-check',
          title: 'Quick Check: Reset Recovery Hazard',
          subtitle: 'Spot the subtle bug in asynchronous reset deassertion.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which reset strategy works even when the clock is temporarily stopped AND prevents half a state machine from waking up one cycle earlier than the other half when reset is released?"
              options={[
                { id: 'a', label: 'Pure asynchronous reset routed directly from an external pushbutton' },
                { id: 'b', label: 'Pure synchronous reset without a clock' },
                { id: 'c', label: 'Asynchronous assertion with a 2-FF reset synchronizer for synchronous deassertion', detail: 'Instant reset entry + clean clocked exit!' },
                { id: 'd', label: 'Removing resets from all flip-flops' },
              ]}
              correctId="c"
              explanation="The 2-FF reset bridge asserts reset immediately (no clock needed) and guarantees deassertion occurs cleanly aligned to CLK↑ across the entire clock domain, preventing recovery/removal violations and split-brain FSM startup."
            />
          ),
          notes: (
            <>
              <p>
                On modern 3 nm SoCs, designers also use <strong>multi-bit flip-flops (MBFFs)</strong> (sharing one
                clock inverter across 2, 4, or 8 bits to cut clock power by ~25%!) and <strong>time-borrowing pulsed
                latches</strong> on ultra-aggressive CPU pipelines.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
