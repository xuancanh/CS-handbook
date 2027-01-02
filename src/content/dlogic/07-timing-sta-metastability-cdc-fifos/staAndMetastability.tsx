import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function LaunchCapturePathSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Register-to-register timing path from Launch Flip-Flop through combinational logic to Capture Flip-Flop showing clock skew"
    >
      <defs>
        <marker id="staArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
        <marker id="staClk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Launch FF */}
      <rect x="70" y="34" width="112" height="104" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="126" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Launch FF1</text>
      <text x="86" y="84" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">D</text>
      <text x="160" y="84" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">Q</text>
      <polygon points="116,138 126,124 136,138" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="126" y="108" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">t_clk-to-Q</text>

      {/* Data Path */}
      <line x1="182" y1="80" x2="262" y2="80" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#staArr)" />
      <rect x="266" y="42" width="222" height="76" rx="12" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <text x="377" y="72" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">Combinational Logic</text>
      <text x="377" y="94" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        t_pd (max) / t_cd (min)
      </text>
      <line x1="488" y1="80" x2="572" y2="80" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#staArr)" />

      {/* Capture FF */}
      <rect x="576" y="34" width="118" height="104" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="635" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Capture FF2</text>
      <text x="590" y="84" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">D</text>
      <text x="672" y="84" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">Q</text>
      <polygon points="625,138 635,124 645,138" fill="none" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="635" y="106" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">t_setup / t_hold</text>

      {/* Clock Tree */}
      <text x="16" y="186" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">CLK</text>
      <line x1="50" y1="182" x2="635" y2="182" stroke="var(--purple)" strokeWidth="2" />
      <line x1="126" y1="182" x2="126" y2="142" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#staClk)" />
      <text x="140" y="166" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">t_clk1</text>

      {/* Skew buffer icon */}
      <rect x="330" y="169" width="128" height="26" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="394" y="186" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">t_skew = t_clk2 − t_clk1</text>

      <line x1="635" y1="182" x2="635" y2="142" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#staClk)" />
      <text x="646" y="166" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">t_clk2</text>

      {/* Timing legend */}
      <text x="377" y="212" textAnchor="middle" fontSize="10.2" fill="var(--text-muted)">
        Setup checks the NEXT clock edge (T_clk later). Hold checks the SAME clock edge (0 cycles later)!
      </text>
    </svg>
  );
}

export const staAndMetastabilityTopic: Topic = {
  id: 'sta-and-metastability',
  number: '7.1',
  title: 'Static Timing Analysis, Timing Exceptions & Metastability',
  summary:
    'Master setup and hold inequalities, clock skew and jitter, multi-cycle/false paths, and the physics of flip-flop metastability and MTBF.',
  status: 'ready',
  sections: [
    {
      id: 'sta-primer-and-equations',
      number: '7.1.1',
      title: 'Why Wires Have Speed Limits: Setup, Hold & Skew',
      depth: 'concept',
      summary:
        'Build physical intuition for the sampling aperture around every rising clock edge and solve a concrete timing path by hand.',
      terms: ['Setup Time', 'Hold Time', 'Clock-to-Q', 'Clock Skew', 'Slack', 'Clock Jitter'],
      slides: [
        {
          id: 'sta-vocab-primer',
          title: 'Every Flip-Flop Has a Quiet Window Around the Clock Edge',
          subtitle: 'If data moves during the aperture window, the flip-flop may capture garbage or go metastable.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Setup bounds how SLOW logic can be (limits f_max); Hold bounds how FAST logic can be (breaks even at 1 Hz!).',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ padding: '11px 14px', borderRadius: 10, background: 'var(--bg-subtle)', border: '1px solid var(--border)', fontSize: '0.82rem' }}>
                <strong style={{ color: 'var(--accent)' }}>Analogy:</strong> Taking a sharp photograph of a sprinter crossing a finish line. The shutter closes at <span className="mono">CLK ↑</span>: the runner must arrive and hold still <em>before</em> the shutter (<span className="mono">t_setup</span>) and stay still briefly <em>after</em> (<span className="mono">t_hold</span>) so the photo is not blurred.
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div style={{ minWidth: 0, padding: 11, borderRadius: 8, border: '1px solid var(--accent-border)', background: 'var(--accent-soft)', fontSize: '0.78rem' }}>
                    <strong style={{ color: 'var(--accent)' }}>t_clk-to-Q:</strong> delay after <span className="mono">CLK ↑</span> until FF1&apos;s output <span className="mono">Q</span> changes.<br />
                    <strong style={{ color: 'var(--accent)' }}>t_comb (max / t_pd):</strong> slowest path through gates &amp; wires.<br />
                    <strong style={{ color: 'var(--accent)' }}>t_comb (min / t_cd):</strong> fastest contamination delay path.
                  </div>
                  <div style={{ minWidth: 0, padding: 11, borderRadius: 8, border: '1px solid var(--warn-border)', background: 'var(--warn-soft)', fontSize: '0.78rem' }}>
                    <strong style={{ color: 'var(--warn)' }}>t_setup:</strong> quiet time data must stay stable <em>before</em> <span className="mono">CLK ↑</span>.<br />
                    <strong style={{ color: 'var(--warn)' }}>t_hold:</strong> quiet time data must stay stable <em>after</em> <span className="mono">CLK ↑</span>.<br />
                    <strong style={{ color: 'var(--warn)' }}>t_skew = t_clk2 − t_clk1:</strong> clock arrival difference (+ means capture arrives later).
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ fontSize: '0.78rem', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--ok-border)', background: 'var(--ok-soft)', textAlign: 'center' }}>
                  <strong>Slack</strong> = Margin before failure. <strong>Positive slack (+ps)</strong> = PASS. <strong>Negative slack (−ps)</strong> = TIMING VIOLATION.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Static Timing Analysis (STA) checks <em>every</em> path in your chip mathematically without running a single simulation vector. Unlike functional bugs, a <strong>hold violation</strong> is fatal on silicon: slowing down the clock frequency <span className="mono">f_clk</span> does <em>nothing</em> to fix it because hold is a same-edge race!
            </p>
          ),
        },
        {
          id: 'sta-path-diagram',
          title: 'The Canonical Launch-to-Capture Timing Path',
          subtitle: 'One clock edge launches data at FF1; two different edges constrain Setup (next) and Hold (same).',
          tag: 'Timing Model',
          visual: <LaunchCapturePathSvg />,
          notes: (
            <p>
              Trace the two races cleanly. For <strong>Setup</strong>, data leaves FF1 at edge <span className="mono">n</span>, traverses <span className="mono">t_clk-to-Q + t_comb(max)</span>, and must beat edge <span className="mono">n+1</span> arriving at FF2 (<span className="mono">T_clk + t_skew − t_setup</span>). For <strong>Hold</strong>, the <em>new</em> data launched at edge <span className="mono">n</span> must <em>not</em> race ahead too quickly and overwrite FF2&apos;s <span className="mono">D</span> input before FF2 finishes latching the <em>old</em> value from edge <span className="mono">n</span>! Notice how positive skew helps setup (pushes capture edge later) but <strong>hurts hold</strong> (gives the fast path more time to catch up).
            </p>
          ),
        },
        {
          id: 'sta-derivation-worked',
          title: 'Exact STA Inequalities & Worked 1 GHz Path',
          subtitle: 'Step through both constraints and compute setup slack, hold slack, and f_max.',
          tag: 'Formal Derivation',
          visual: (
            <Derivation
              title="Setup & Hold Constraints with Skew & Jitter (Example: T=1000 ps)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Setup (Max-Path)',
                  tex: 't_{\\text{clk-Q,max}} + t_{\\text{comb,max}} \\le T_{\\text{clk}} + t_{\\text{skew}} - t_{\\text{setup}} - t_{\\text{jitter}}',
                  note: 'Worst-case late data must arrive before the next capture edge minus setup time and clock uncertainty.',
                },
                {
                  label: 'Setup Worked Numbers',
                  tex: '120 + 640 = 760\\text{ ps} \\le 1000 + 60 - 110 - 40 = 910\\text{ ps} \\implies \\text{Slack} = +150\\text{ ps}',
                  note: 'Here t_clk-Q=120 ps, t_comb,max=640 ps, T_clk=1000 ps (1 GHz), t_skew=+60 ps, t_setup=110 ps, t_jitter=40 ps. PASS!',
                },
                {
                  label: 'Maximum Frequency',
                  tex: 'T_{\\min} = 120 + 640 + 110 + 40 - 60 = 850\\text{ ps} \\implies f_{\\max} = \\frac{1}{850\\text{ ps}} \\approx 1.18\\text{ GHz}',
                  note: 'Note: T_clk drops completely out of the hold equation below—only max-path governs f_max.',
                },
                {
                  label: 'Hold (Min-Path)',
                  tex: 't_{\\text{clk-Q,min}} + t_{\\text{comb,min}} \\ge t_{\\text{skew}} + t_{\\text{hold}} + t_{\\text{jitter}}',
                  note: 'Best-case fast data must NOT arrive early enough to corrupt the current edge capture window.',
                },
                {
                  label: 'Hold Worked Numbers',
                  tex: '120 + 90 = 210\\text{ ps} < 60 + 140 + 40 = 240\\text{ ps} \\implies \\text{Slack} = -30\\text{ ps (FAIL!)}',
                  note: 'Hold fails by 30 ps! Fix by inserting delay buffers on the short path (never by lowering clock frequency).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through all five lines. Look at that final line—a classic tape-out nightmare: the chip passed setup with <span className="mono">+150 ps</span> to spare, yet <strong>failed hold by −30 ps</strong>! In production ASIC flows, place-and-route tools fix hold violations automatically by inserting tiny non-inverting delay buffers right before FF2&apos;s <span className="mono">D</span> pin on fast min-delay paths.
            </p>
          ),
        },
        {
          id: 'sta-check-skew',
          title: 'Retrieval Check: Fixing a Hold Violation',
          tag: 'Check Yourself',
          visual: (
            <CheckQuestion
              prompt="A silicon prototype fails timing on a shift-register path due to a −40 ps hold violation caused by positive clock skew (+100 ps) between FF1 and FF2. The team halves the clock frequency from 2 GHz to 1 GHz. What happens?"
              options={[
                { id: 'a', label: 'The hold violation becomes +460 ps slack and disappears' },
                { id: 'b', label: 'The hold violation is completely unchanged (−40 ps) because T_clk is not in the hold inequality' },
                { id: 'c', label: 'Setup slack also degrades by −40 ps' },
                { id: 'd', label: 'Metastability MTBF drops to zero' },
              ]}
              correctId="b"
              explanation="Hold is a same-edge race: FF1 launches and FF2 captures on the exact same clock edge. Doubling T_clk only pushes the NEXT clock edge farther away (helping setup), leaving the −40 ps hold violation completely intact."
            />
          ),
          notes: (
            <p>
              This is why hold violations are treated as zero-tolerance signoff blockers before tape-out. If a fabricated chip ships with a setup violation, you can salvage it by lowering clock speed or raising <span className="mono">V_DD</span>. If it ships with a hard hold violation, it fails even at 1 kHz!
            </p>
          ),
        },
      ],
    },
    {
      id: 'exceptions-and-metastability',
      number: '7.1.2',
      title: 'Timing Exceptions & Metastability Physics (MTBF)',
      depth: 'internals',
      summary:
        'Constrain multi-cycle and false paths safely in SDC, then derive exponential metastability resolution time and MTBF across synchronizer stages.',
      terms: ['Multi-Cycle Path', 'False Path', 'SDC', 'Metastability', 'MTBF'],
      slides: [
        {
          id: 'sta-exceptions',
          title: 'Multi-Cycle Paths & False Paths in SDC Constraints',
          subtitle: 'STA analyzes the circuit structure pessimistically; designers tell it which paths truly exist.',
          tag: 'SDC Constraints',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div style={{ minWidth: 0, padding: 14, borderRadius: 10, border: '1.5px solid var(--accent-border)', background: 'var(--bg-elevated)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--accent)', marginBottom: 6 }}>Multi-Cycle Path (MCP)</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 8 }}>
                  Logic intentionally takes <span className="mono">N</span> clock cycles before an enable gates capture (e.g., slow 64-bit divider sampled every 2 cycles).
                </div>
                <div className="mono" style={{ fontSize: '0.7rem', padding: '8px 10px', borderRadius: 6, background: 'var(--bg-code)', border: '1px solid var(--border)' }}>
                  set_multicycle_path 2 -setup -from A -to B<br />
                  set_multicycle_path 1 -hold  -from A -to B
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--warn)', marginTop: 6 }}>
                  Forgetting the matching <span className="mono">-hold (N−1)</span> moves the hold check forward by a full cycle and creates fake/real hold disasters!
                </div>
              </div>
              <div style={{ minWidth: 0, padding: 14, borderRadius: 10, border: '1.5px solid var(--purple-border)', background: 'var(--bg-elevated)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--purple)', marginBottom: 6 }}>False Path &amp; Datapath-Only</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 8 }}>
                  A structural path that can never functionally sensitize (e.g., quasi-static CSR config bits or mutually exclusive mux selects) or asynchronous CDC wires.
                </div>
                <div className="mono" style={{ fontSize: '0.7rem', padding: '8px 10px', borderRadius: 6, background: 'var(--bg-code)', border: '1px solid var(--border)' }}>
                  set_false_path -from [get_clocks clkA] -to [get_clocks clkB]<br />
                  # Prefer for Gray buses:<br />
                  set_max_delay -datapath_only 2.0 -from wptr -to sync1
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 6 }}>
                  Never slap blanket <span className="mono">set_false_path</span> to hide a failing synchronous path—that is how silicon respins happen!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of <span className="mono">set_false_path</span> as an <span className="mono">unsafe</span> block in Rust: it silences the checker, so it demands strict code review. On Gray-coded CDC buses, engineers prefer <span className="mono">set_max_delay -datapath_only</span> (bounded skew &lt; 1 write period) rather than a blind false path, because unbounded wire skew can break the 1-bit transition invariant across the asynchronous boundary.
            </p>
          ),
        },
        {
          id: 'metastability-mtbf',
          title: 'Metastability Physics: The Ball on Top of the Hill',
          subtitle: 'You can never eliminate metastability with certainty—only push MTBF past the age of the universe.',
          tag: 'MTBF Formula',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid var(--teal-border)', background: 'var(--teal-soft)', textAlign: 'center' }}>
                <MathFormula display tex="\mathrm{MTBF} = \frac{e^{\,t_r / \tau}}{T_0 \cdot f_c \cdot f_d}" />
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                  <strong>t_r</strong> = resolution wait time · <strong>τ</strong> = FF regeneration time constant (ps) · <strong>T₀</strong> = aperture width · <strong>f_c</strong> = capture clock Hz · <strong>f_d</strong> = async data toggle Hz
                </div>
              </div>
              <Fragment index={1}>
                <MetricChart
                  title="Illustrative MTBF Scaling vs. Resolution Time (f_c = 1 GHz, f_d = 100 MHz, τ = 20 ps, T₀ = 50 ps)"
                  defaultScale="log"
                  items={[
                    { label: '0-FF (Direct sample)', sublabel: 't_r = 200 ps', value: 0.004, displayValue: '~4 ms (FAILS constantly)', tone: 'danger' },
                    { label: '1-FF tight budget', sublabel: 't_r = 500 ps', value: 14, displayValue: '~14 seconds (BAD)', tone: 'warn' },
                    { label: '2-FF sync (T=1 ns)', sublabel: 't_r = 900 ps', value: 7e6, displayValue: '~220 years (Wait: too short for 1M fleet!)', tone: 'accent' },
                    { label: '3-FF sync (2×T slack)', sublabel: 't_r = 1800 ps', value: 1e14, displayValue: '≫ 10¹⁶ years (Fleet safe!)', tone: 'ok' },
                  ]}
                  footnote="Notice the exponent e^(t_r/τ): doubling t_r squares the numerator! At multi-GHz frequencies, hyperscalers often use 3-FF synchronizers for 10⁶-chip fleets."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              When an asynchronous input switches right inside the setup/hold aperture, the flip-flop&apos;s cross-coupled inverters balance near the metastable voltage (~V_DD/2) like a marble balanced on a sharp ridge. Thermal noise pushes it off toward 0 or 1 exponentially fast with time constant <strong>τ</strong>. Waiting one full extra clock cycle with a second flip-flop multiplies MTBF by roughly <span className="mono">e^(T_clk / τ)</span>—turning a chip that crashes every minute into one that survives for billions of years!
            </p>
          ),
        },
      ],
    },
  ],
};
