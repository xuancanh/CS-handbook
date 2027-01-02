import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, MathFormula, MetricChart } from '@/primitives';
import { LatchVsEdgeFlipFlopLab } from './labs/LatchVsEdgeFlipFlopLab';

function RippleVsSyncCounterSvg() {
  return (
    <svg
      viewBox="0 0 760 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of 4-bit ripple asynchronous counter with chained clocks vs synchronous counter sharing a single common clock"
    >
      {/* Top: Ripple Counter */}
      <rect x="20" y="14" width="720" height="92" rx="9" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="38" y="34" fontSize="11.5" fontWeight="700" fill="var(--danger)">Ripple (Async) Counter — Output Q Drives Next Clock! (Cumulative Skew!)</text>
      {[0, 1, 2, 3].map((i) => {
        const x = 130 + i * 145;
        return (
          <g key={`rip-${i}`}>
            <rect x={x} y="46" width="84" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
            <text x={x + 42} y="68" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--danger)">T-FF {i}</text>
            <text x={x + 42} y="84" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Q{i}</text>
            {i === 0 ? (
              <line x1="76" y1="70" x2={x} y2="70" stroke="var(--accent)" strokeWidth="2" />
            ) : (
              <line x1={x - 61} y1="70" x2={x} y2="70" stroke="var(--danger)" strokeWidth="2" />
            )}
          </g>
        );
      })}
      <text x="68" y="74" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">CLK</text>
      <text x="678" y="74" fontSize="9.8" fontWeight="700" fill="var(--danger)">t_pd = N · t_cq</text>

      {/* Bottom: Sync Counter */}
      <rect x="20" y="118" width="720" height="94" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="38" y="138" fontSize="11.5" fontWeight="700" fill="var(--ok)">Synchronous Counter — One Common Clock + Enable AND Chain (Zero Skew!)</text>
      {[0, 1, 2, 3].map((i) => {
        const x = 130 + i * 145;
        return (
          <g key={`sync-${i}`}>
            <rect x={x} y="148" width="84" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
            <text x={x + 42} y="168" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--ok)">T-FF {i}</text>
            <text x={x + 42} y="182" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Q{i}</text>
            {/* Common clock tap */}
            <line x1={x + 42} y1="202" x2={x + 42} y2="192" stroke="var(--accent)" strokeWidth="2" />
          </g>
        );
      })}
      <line x1="76" y1="202" x2="607" y2="202" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="68" y="205" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">CLK</text>
      <text x="678" y="174" fontSize="9.8" fontWeight="700" fill="var(--ok)">All Q update</text>
      <text x="678" y="187" fontSize="9.8" fontWeight="700" fill="var(--ok)">simultaneously!</text>
    </svg>
  );
}

function LfsrSvg() {
  return (
    <svg
      viewBox="0 0 760 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="4-bit maximal-length Fibonacci LFSR implementing primitive polynomial x^4 + x^3 + 1"
    >
      <text x="380" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        4-Bit Maximal-Length Fibonacci LFSR: x⁴ + x³ + 1 (15 Non-Zero States!)
      </text>
      {/* 4 FF boxes */}
      {[
        { lbl: 'Q0', x: 140 },
        { lbl: 'Q1', x: 270 },
        { lbl: 'Q2 ★', x: 400 },
        { lbl: 'Q3 ★', x: 530 },
      ].map((ff, i) => (
        <g key={ff.lbl}>
          <rect
            x={ff.x}
            y="84"
            width="86"
            height="62"
            rx="8"
            fill={i >= 2 ? 'var(--purple-soft)' : 'var(--accent-soft)'}
            stroke={i >= 2 ? 'var(--purple)' : 'var(--accent)'}
            strokeWidth="2"
          />
          <text x={ff.x + 43} y="114" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={i >= 2 ? 'var(--purple)' : 'var(--accent)'}>
            {ff.lbl}
          </text>
          <text x={ff.x + 43} y="132" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">D-FF</text>
          {i < 3 && (
            <g>
              <line x1={ff.x + 86} y1="115" x2={ff.x + 130} y2="115" stroke="var(--text)" strokeWidth="2.2" />
              <polygon points={`${ff.x + 130},115 ${ff.x + 122},110 ${ff.x + 122},120`} fill="var(--text)" />
            </g>
          )}
        </g>
      ))}
      {/* Feedback path to XOR */}
      <path d="M 443 84 L 443 52 L 385 52" fill="none" stroke="var(--purple)" strokeWidth="2" />
      <path d="M 573 84 L 573 42 L 385 42" fill="none" stroke="var(--purple)" strokeWidth="2" />
      <circle cx="370" cy="48" r="14" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="370" y="53" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--warn)">⊕</text>
      <path d="M 356 48 L 96 48 L 96 115 L 140 115" fill="none" stroke="var(--warn)" strokeWidth="2.2" />
      <polygon points="140,115 132,110 132,120" fill="var(--warn)" />
      <text x="380" y="176" textAnchor="middle" fontSize="10.2" fill="var(--danger)" fontWeight="700">
        Never seed with 0000! (0 ⊕ 0 = 0 locks the LFSR forever) — Use non-zero seed like 0001.
      </text>
    </svg>
  );
}

export const countersLfsrsTopic: Topic = {
  id: 'counters-and-lfsrs',
  number: '5.2',
  title: 'Counters & Linear-Feedback Shift Registers (LFSRs)',
  summary:
    'Ripple vs. synchronous binary counters, transient decode glitches, frequency/delay scaling, Fibonacci/Galois LFSRs, primitive polynomials, and interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'ripple-vs-sync-counters',
      number: '5.2.1',
      title: 'Ripple (Asynchronous) vs. Synchronous Binary Counters',
      depth: 'mechanism',
      summary:
        'Why chaining flip-flop outputs into clock pins causes false intermediate count states — and why synchronous counters dominate real ASICs.',
      terms: ['ripple counter', 'synchronous counter', 'T flip-flop', 'terminal count', 'clock skew'],
      slides: [
        {
          id: 'dl05-cnt-visual',
          title: 'Ripple vs. Synchronous Counters: One Clock Rules Them All',
          subtitle: 'Every bit changing together eliminates bogus transient states.',
          tag: 'Visual',
          visual: <RippleVsSyncCounterSvg />,
          notes: (
            <>
              <p>
                Look at the top <strong>Ripple Counter</strong> during the step from <code>7 (0111) → 8 (1000)</code>:
                first <code>Q0</code> falls (<code>0110 = 6</code>), which triggers <code>Q1</code> to fall (
                <code>0100 = 4</code>), which triggers <code>Q2</code> to fall (<code>0000 = 0</code>), which finally
                triggers <code>Q3</code> to rise (<code>1000 = 8</code>)! For tens of picoseconds, any decoder watching
                the counter sees phantom values <strong>6, 4, and 0!</strong>
              </p>
              <p>
                The bottom <strong>Synchronous Counter</strong> feeds the <strong>same clock</strong> to every flip-flop
                simultaneously; bit <em>i</em> toggles iff all lower bits are <code>1</code> (<code>T_i = Q_{'{i-1}'} · … · Q_0</code>).
                All four outputs transition together in a single clean <code>t_{'{clk-q}'}</code> step!
              </p>
            </>
          ),
        },
        {
          id: 'dl05-cnt-chart',
          title: 'Delay Scaling & Quick Check: Why STA Loves Synchronous Counters',
          subtitle: 'Even a 16-bit counter pays only O(log N) prefix enable delay instead of N chained clocks.',
          tag: 'Cost + Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="16-Bit Counter Settle Time (Worst-Case 0xFFFF → 0x0000)"
                defaultScale="linear"
                items={[
                  { label: 'Ripple Counter (Async)', sublabel: '16 × t_clk-q sequential hops', value: 480, displayValue: '480 ps', tone: 'danger' },
                  { label: 'Sync Counter (Linear AND)', sublabel: 't_cq + 15 × t_and + t_setup', value: 245, displayValue: '245 ps', tone: 'warn' },
                  { label: 'Sync Counter (Tree / Lookahead)', sublabel: 't_cq + 4 × t_and + t_setup', value: 110, displayValue: '110 ps', tone: 'ok' },
                ]}
                footnote="Illustrative 30 ps t_cq, 15 ps t_and, 20 ps t_setup; synchronous counters also eliminate multi-clock STA nightmares!"
              />
              <CheckQuestion
                prompt="A 4-bit ripple counter transitions from 0111 (7) to 1000 (8). Which spurious transient counts briefly appear along the way?"
                options={[
                  { id: 'a', label: '0110 (6) → 0100 (4) → 0000 (0) before settling at 1000 (8)', detail: 'Each falling bit triggers the next bit one t_clk-q later!' },
                  { id: 'b', label: '1111 (15) → 1000 (8)' },
                  { id: 'c', label: 'None — all 4 bits change simultaneously' },
                  { id: 'd', label: '0111 (7) → 1111 (15) → 1000 (8)' },
                ]}
                correctId="a"
                explanation="Because each flip-flop clocks the next on its falling transition, the bits clear one at a time from LSB to MSB: 0111 → 0110 → 0100 → 0000 → 1000."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Ripple counters still survive inside ultra-low-power asynchronous prescalers (like dividing a 32 kHz
                watch crystal down to 1 Hz), where speed is irrelevant and minimizing switching clock capacitance wins.
                Everywhere else in digital systems, use synchronous counters!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lfsrs-and-lab',
      number: '5.2.2',
      title: 'Linear-Feedback Shift Registers (LFSRs) & Interactive Lab',
      depth: 'internals',
      summary:
        'Generating maximal-length pseudo-random sequences (2^N − 1), CRC/BIST/scramblers, primitive polynomials over GF(2), and hands-on sequential lab.',
      terms: ['LFSR', 'Fibonacci LFSR', 'Galois LFSR', 'primitive polynomial', 'PRBS', 'BIST'],
      slides: [
        {
          id: 'dl05-lfsr-visual',
          title: 'LFSR: A High-Speed Counter & PRNG Using Just Flip-Flops + 1 XOR',
          subtitle: 'Zero carry chain — runs at full multi-GHz clock speed even at 64 bits wide!',
          tag: 'Visual',
          visual: <LfsrSvg />,
          notes: (
            <>
              <p>
                A binary counter needs an AND/carry chain to compute <code>x + 1</code>. An <strong>LFSR</strong> skips
                addition completely: it just shifts every bit right by 1 and feeds the XOR of a few tapped bits back
                into <code>Q0</code>!
              </p>
              <p>
                When the feedback taps correspond to a <strong>primitive polynomial over GF(2)</strong> (like{' '}
                <MathFormula tex="x^4 + x^3 + 1" />), the LFSR cycles through all{' '}
                <MathFormula tex="2^N - 1" /> non-zero states before repeating!
              </p>
            </>
          ),
        },
        {
          id: 'dl05-lfsr-production',
          title: 'Where LFSRs Power Real Silicon + Quick Check',
          subtitle: 'From PCIe/Ethernet scramblers to chip self-test (BIST) and CRC checksums.',
          tag: 'Production',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <Callout kind="production" title="Fibonacci vs. Galois LFSRs">
                  A <strong>Fibonacci LFSR</strong> XORs multiple taps into one tree feeding the input — simple, but a
                  wide tap tree adds delay. A <strong>Galois LFSR</strong> places one 2-input XOR <em>between</em> FFs,
                  so the critical path is always just <strong>one single XOR gate</strong> regardless of width!
                </Callout>
                <Callout kind="research" title="Ubiquitous Modern Uses">
                  <strong>1) Built-In Self-Test (BIST)</strong> pattern generators inside CPUs/GPUs.{' '}
                  <strong>2) PCIe / USB 3 / Ethernet</strong> data scramblers (eliminating long runs of 0s/1s).{' '}
                  <strong>3) CRC-32</strong> error detection (literally polynomial division in a Galois LFSR!).
                </Callout>
              </div>
              <CheckQuestion
                prompt="How many distinct states does a maximal-length 8-bit LFSR visit before repeating (assuming a non-zero initial seed)?"
                options={[
                  { id: 'a', label: '8 states (one per bit)' },
                  { id: 'b', label: '128 states (2^7)' },
                  { id: 'c', label: '256 states (including 0x00)' },
                  { id: 'd', label: '255 states (2^8 − 1, excluding the all-zeros lockup state!)', detail: 'All-zeros is always a dead fixed point under XOR feedback!' },
                ]}
                correctId="d"
                explanation="Because XOR(0, 0, ..., 0) = 0, an LFSR can never leave 0x00 once entered — nor reach 0x00 from any non-zero state. A primitive polynomial guarantees it visits every other state: 2^8 - 1 = 255 states."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Security caveat:</strong> Plain LFSRs are strictly linear over GF(2) — observing just{' '}
                <code>2N</code> consecutive output bits lets an attacker recover the exact polynomial and state using the
                Berlekamp–Massey algorithm! Never use a bare LFSR for cryptography.
              </p>
            </>
          ),
        },
        {
          id: 'dl05-seq-lab',
          title: 'Interactive Lab: Transparent Latch vs. Edge D-FF & LFSR Explorer',
          subtitle: 'Trigger a live feedback race, inject a setup/hold violation, and compare maximal vs. short-cycle LFSRs.',
          tag: 'Lab',
          visual: <LatchVsEdgeFlipFlopLab />,
          notes: (
            <>
              <p>
                In the <strong>Latch vs. Edge D-FF</strong> tab, click <strong>Enable Feedback Race (D=~Q)</strong> and
                compare the chaotic red <code>Q_latch</code> waveform against the crisp green divide-by-2 toggle on{' '}
                <code>Q_edge_FF</code>! Then drag the <strong>D edge vs. CLK↑</strong> slider into{' '}
                <code>[−20, +15] ps</code> to trigger setup and hold violations.
              </p>
              <p>
                Switch to the <strong>LFSR Feedback Lab</strong> to compare maximal vs. short-cycle polynomials and test
                the <strong>All-0s Lockup</strong> button live!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
