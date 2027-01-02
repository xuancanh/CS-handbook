import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { StaSlackGrayCdcFifoLab } from './labs/StaSlackGrayCdcFifoLab';

function TwoFfAndPulseSvg() {
  return (
    <svg
      viewBox="0 0 760 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="2-FF synchronizer and toggle-based pulse synchronizer crossing from clkA domain to clkB domain"
    >
      <defs>
        <marker id="cdcArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>

      {/* Domain split */}
      <rect x="10" y="10" width="230" height="178" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="125" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Source Domain (clkA)</text>

      <rect x="260" y="10" width="490" height="178" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="505" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">Destination Domain (clkB)</text>

      <line x1="250" y1="10" x2="250" y2="188" stroke="var(--danger)" strokeWidth="2" strokeDasharray="6 4" />
      <text x="250" y="196" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">CDC BOUNDARY</text>

      {/* Toggle FF in clkA */}
      <rect x="52" y="64" width="136" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="120" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Toggle FF (T-FF)</text>
      <text x="120" y="110" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">qA &lt;= qA ^ pulse_in</text>
      <text x="120" y="156" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Converts 1-cyc pulse to level</text>

      {/* Crossing wire */}
      <line x1="188" y1="100" x2="300" y2="100" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#cdcArr)" />

      {/* Sync FF1 */}
      <rect x="304" y="64" width="110" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="359" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">Sync FF1</text>
      <text x="359" y="110" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">ASYNC_REG</text>
      <text x="359" y="156" textAnchor="middle" fontSize="9" fill="var(--warn)">May go metastable</text>

      <line x1="414" y1="100" x2="452" y2="100" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#cdcArr)" />

      {/* Sync FF2 */}
      <rect x="456" y="64" width="110" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="511" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Sync FF2</text>
      <text x="511" y="110" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">ASYNC_REG</text>
      <text x="511" y="156" textAnchor="middle" fontSize="9" fill="var(--ok)">Settled signal</text>

      <line x1="566" y1="100" x2="600" y2="100" stroke="var(--text-secondary)" strokeWidth="2" markerEnd="url(#cdcArr)" />

      {/* Edge detector */}
      <rect x="604" y="64" width="126" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="667" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">Edge Detect</text>
      <text x="667" y="110" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">sync2 ^ sync3</text>
      <text x="667" y="156" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">1-cycle pulse_out!</text>
    </svg>
  );
}

export const cdcAndAsyncFifoTopic: Topic = {
  id: 'cdc-and-async-fifo',
  number: '7.2',
  title: 'Clock Domain Crossing (CDC) & Gray-Coded Async FIFOs',
  summary:
    'Safely transfer single bits, pulses, and multi-bit data streams across unrelated clocks using 2-FF synchronizers, toggle pulse sync, and Clifford Cummings Gray-coded async FIFOs.',
  status: 'ready',
  sections: [
    {
      id: 'cdc-hazards-and-sync',
      number: '7.2.1',
      title: '2-FF Synchronizers, Pulse Sync & CDC Traps',
      depth: 'mechanism',
      summary:
        'Why plain 2-FF synchronizers fail for fast pulses and multi-bit buses—and how to cross each signal type properly.',
      terms: ['CDC', '2-FF Synchronizer', 'ASYNC_REG', 'Pulse Synchronizer', 'Reconvergence'],
      slides: [
        {
          id: 'cdc-toggle-pulse-svg',
          title: 'Single-Bit Level vs. Fast-to-Slow Pulse Synchronization',
          subtitle: 'Always launch CDC signals straight from a flip-flop—never from combinational logic.',
          tag: 'CDC Circuits',
          visual: <TwoFfAndPulseSvg />,
          notes: (
            <p>
              A plain <strong>2-FF synchronizer</strong> works only for a slow 1-bit level signal that stays stable for at least 1.5 destination clock cycles. What if a fast 500 MHz domain emits a 1-cycle pulse toward a slow 100 MHz domain? The slow clock would completely miss it between edges! The <strong>toggle pulse synchronizer</strong> above solves that: the source toggles <span className="mono">qA</span> on each pulse (turning narrow spikes into long-held level changes), pushes <span className="mono">qA</span> through the 2-FF pair placed tightly together with <span className="mono">ASYNC_REG</span> (minimizing wire delay to maximize resolution time <span className="mono">t_r</span>), and XORs <span className="mono">sync2 ^ sync3</span> to recreate a clean 1-cycle pulse in <span className="mono">clkB</span>.
            </p>
          ),
        },
        {
          id: 'cdc-sequence-handshake',
          title: 'Multi-Bit Data Without FIFOs: Req/Ack Handshake Protocol',
          subtitle: 'When throughput is modest, hold the multi-bit bus steady until the destination acknowledges.',
          tag: 'Closed-Loop CDC',
          visual: (
            <SequenceDiagram
              title="4-Phase Req/Ack Handshake (Safe Multi-Bit Crossing)"
              actors={[
                { id: 'src', label: 'Source (clkA)', sublabel: 'data_bus[31:0]' },
                { id: 'sync_fwd', label: '2-FF Sync', sublabel: 'req → clkB' },
                { id: 'dst', label: 'Dest (clkB)', sublabel: 'captures bus' },
                { id: 'sync_bak', label: '2-FF Sync', sublabel: 'ack → clkA' },
              ]}
              steps={[
                { from: 'src', to: 'sync_fwd', label: '1. Drive data + req=1', detail: 'Source places stable 32-bit word on bus and raises req.', cost: '1 clkA' },
                { from: 'sync_fwd', to: 'dst', label: '2. req_sync=1 arrives', detail: 'Data has already been stable for ≥2 clkB cycles—zero tearing!', cost: '2 clkB' },
                { from: 'dst', to: 'sync_bak', label: '3. Latch data + ack=1', detail: 'Destination samples bus cleanly on clkB↑ and asserts ack=1.', cost: '1 clkB' },
                { from: 'sync_bak', to: 'src', label: '4. ack_sync=1 → req=0', detail: 'Source knows capture succeeded and can lower req for the next transfer.', cost: '2 clkA', kind: 'return' },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Golden Rule of CDC:</strong> Never put independent 2-FF synchronizers on each bit of a multi-bit binary bus! Skew causes some bits to resolve on cycle <span className="mono">k</span> and others on cycle <span className="mono">k+1</span>, producing phantom corrupted values (<em>data tearing</em> / <em>reconvergence</em>). Either hold the data static under a Req/Ack handshake (simple, low throughput) or stream through a <strong>Gray-coded Async FIFO</strong> (full 1-word/cycle throughput!).
            </p>
          ),
        },
      ],
    },
    {
      id: 'gray-async-fifo',
      number: '7.2.2',
      title: 'Gray-Coded Async FIFOs (Cummings Architecture)',
      depth: 'internals',
      summary:
        'Stream multi-bit payloads at full bandwidth between asynchronous clocks by synchronizing only 1-bit-changing Gray pointers with an extra wrap bit.',
      terms: ['Gray Code', 'Async FIFO', 'Wrap Bit', 'Cummings FIFO', 'Pessimistic Flag'],
      slides: [
        {
          id: 'gray-fifo-math',
          title: 'Why Gray Code Works & Exact Full / Empty Equations',
          subtitle: 'An extra MSB wrap bit distinguishes full from empty—and Gray coding guarantees ≤1 bit changes per step.',
          tag: 'Formal Equations',
          fragments: 2,
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid var(--accent-border)', background: 'var(--accent-soft)', textAlign: 'center' }}>
                <MathFormula display tex="g = b \oplus (b \gg 1) \qquad \text{(binary } b \text{ to Gray } g\text{)}" />
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  For a depth <span className="mono">2^N</span> FIFO, use <strong>(N+1)-bit</strong> pointers so the MSB tracks wrap-around laps.
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div style={{ minWidth: 0, padding: 12, borderRadius: 8, border: '1px solid var(--ok-border)', background: 'var(--ok-soft)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--ok)', marginBottom: 4 }}>EMPTY (Read Domain)</div>
                    <div className="mono" style={{ fontSize: '0.76rem' }}>empty = (rgray == wgray_sync2)</div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                      All N+1 bits match exactly—no unread words exist.
                    </div>
                  </div>
                  <div style={{ minWidth: 0, padding: 12, borderRadius: 8, border: '1px solid var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--danger)', marginBottom: 4 }}>FULL (Write Domain)</div>
                    <div className="mono" style={{ fontSize: '0.73rem' }}>full = (wgray == &#123;~rgray_sync2[N:N-1], rgray_sync2[N-2:0]&#125;)</div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                      Top <strong>2</strong> Gray bits inverted (NOT just MSB!), lower bits equal.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Why Stale Pointers Are ALWAYS Safe (Pessimistic)">
                  Because <span className="mono">wgray</span> passes through a 2-FF sync into <span className="mono">rclk</span>, the read side sees a <em>slightly old</em> write pointer: it may briefly report <strong>empty</strong> when 1 word actually arrived (harmless delay), never when zero exist (no underflow!). Symmetrically, the write side may briefly report <strong>full</strong> (no overflow!).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              That subtle full condition—inverting the <strong>top two bits</strong> instead of just the MSB—catches engineers in interviews every week! Verify it on a 3-bit Gray sequence (depth 4): pointer <span className="mono">0</span> is <span className="mono">000</span> and pointer <span className="mono">4</span> (one full lap ahead, same slot 0!) is binary <span className="mono">100</span> → Gray <span className="mono">110</span>. Flipping the top two bits of <span className="mono">000</span> gives <span className="mono">110</span>—exact match! And because Gray changes only 1 bit per increment, even if the 2-FF sync hits metastability, it resolves cleanly to either the old pointer or the new pointer, never a phantom jump.
            </p>
          ),
        },
        {
          id: 'gray-fifo-trace',
          title: 'Worked Example: 3-Bit Gray Sequence Wrapping a Depth-4 FIFO',
          subtitle: 'Notice every single step—including wrap from 7 back to 0—flips exactly 1 bit.',
          tag: 'Pointer Trace',
          visual: (
            <StateTrace
              title="Depth-4 Async FIFO Pointer Wrap (3-bit Binary vs. Gray)"
              columns={['Field', 'Value', 'Transition']}
              steps={[
                { label: '0 → 1', status: 'ok', summary: 'Normal write to slot 0.', state: { binary: '000 → 001 (1 bit)', gray: '000 → 001 (1 bit)', slot: '0' } },
                { label: '3 → 4', status: 'fault', summary: 'Midpoint wrap! Binary flips ALL 3 bits; Gray flips only 1 bit.', state: { binary: '011 → 100 (3 BITS!)', gray: '010 → 110 (1 bit)', slot: '3 → 0 (FULL vs r=000!)' } },
                { label: '5 → 6', status: 'ok', summary: 'Continuing second lap.', state: { binary: '101 → 110 (2 bits)', gray: '111 → 101 (1 bit)', slot: '1 → 2' } },
                { label: '7 → 0', status: 'ok', summary: 'Full ring wrap back to 000! Reflected symmetry keeps Hamming distance = 1.', state: { binary: '111 → 000 (3 BITS!)', gray: '100 → 000 (1 bit)', slot: '3 → 0' } },
              ]}
            />
          ),
          notes: (
            <p>
              Remember: this 1-bit wrap symmetry only works when FIFO depth is a <strong>power of 2</strong> (<span className="mono">2^N</span>)! For non-power-of-2 depths, you must pick symmetric sub-ranges of a larger Gray code centered around the midpoint so the wrap transition still flips exactly 1 bit.
            </p>
          ),
        },
        {
          id: 'gray-fifo-check',
          title: 'Retrieval Check: Async FIFO Full Condition',
          tag: 'Check Yourself',
          visual: (
            <CheckQuestion
              prompt="In a depth-4 async FIFO with 3-bit pointers, the read pointer is rptr = 001 (rgray = 001). Which synchronized write Gray pointer wgray means the FIFO is FULL?"
              options={[
                { id: 'a', label: '101 (only MSB flipped)' },
                { id: 'b', label: '011 (only middle bit flipped)' },
                { id: 'c', label: '111 (top two bits flipped, lower bit unchanged)' },
                { id: 'd', label: '110 (bitwise complement of all bits)' },
              ]}
              correctId="c"
              explanation="Full occurs when wptr is exactly 4 ahead of rptr: binary 001 + 100 = 101. Converting binary 101 to Gray gives 101 ^ 010 = 111—which is exactly rgray (001) with the top two bits inverted and the remaining lower bit(s) unchanged."
            />
          ),
          notes: (
            <p>
              Also note the golden rule for Reset Domain Crossing (RDC) in modern 2024–2026 SoCs: always use <em>asynchronous assert, synchronous de-assert</em> reset synchronizers inside each clock domain, and lint every crossing automatically with tools like VC SpyGlass, Meridian CDC, or Questa CDC.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ch07-interactive-lab',
      number: '7.2.3',
      title: 'Interactive Lab: STA Slack Calculator & Gray Async FIFO',
      depth: 'sota',
      summary:
        'Tune picosecond timing parameters to break and fix setup/hold slack, then step a live Gray-coded async FIFO across independent clocks.',
      terms: ['STA Slack', 'Hold Fix', 'Gray Async FIFO', 'Binary Skew Hazard'],
      slides: [
        {
          id: 'ch07-lab-slide',
          title: 'Experiment: Setup/Hold Slack & Gray-Coded CDC FIFO',
          subtitle: 'Switch between STA Slack and Gray Async FIFO modes using the buttons in the top-right header.',
          tag: 'Interactive Lab',
          visual: <StaSlackGrayCdcFifoLab />,
          notes: (
            <p>
              Try two experiments: <strong>(1)</strong> In <em>STA Slack</em> mode, increase <strong>Clock Skew</strong> to <span className="mono">+180 ps</span>—notice Setup Slack improves while Hold Slack turns bright red! Then lower <span className="mono">T_clk</span> and verify Hold Slack stays frozen. <strong>(2)</strong> Switch to <em>Gray Async FIFO</em>, write 4 items without syncing <span className="mono">wptr → rclk</span> to confirm <span className="mono">empty</span> stays pessimistic until you tick the 2-FF sync twice, then hit <strong>Jump 011→100 Hazard</strong> to compare 3-bit binary switching vs. 1-bit Gray!
            </p>
          ),
        },
      ],
    },
  ],
};
