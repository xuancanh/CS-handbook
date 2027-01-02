import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
} from '@/primitives';
import { SpiI2cCanArbitrationLab } from './labs/SpiI2cCanArbitrationLab';

const ARB_BITS = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0];
const ARB_A = [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0]; // 0x120
const ARB_B = [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1]; // 0x105
const ARB_C = [0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0]; // 0x18A

export const canFdArbitrationAndLabTopic: Topic = {
  id: 'can-fd-arbitration-and-lab',
  number: '5.2',
  title: 'CAN-FD Arbitration, Bit Timing & Interactive Lab',
  summary:
    'Non-destructive bitwise arbitration, differential voltage levels, CAN-FD BRS framing, propagation-delay bus length limits, CAN XL / 10BASE-T1S SOTA, and the hands-on serial bus lab.',
  status: 'ready',
  sections: [
    /* ================================================================
       5.2.1 CONCEPT — CAN 2.0 & CAN-FD BITWISE ARBITRATION
       ================================================================ */
    {
      id: 'can-bitwise-arbitration',
      number: '5.2.1',
      title: 'CAN 2.0 & CAN-FD: Non-Destructive Bitwise Arbitration',
      depth: 'concept',
      summary:
        'Why safety-critical vehicle buses cannot tolerate random Ethernet collision backoffs, how differential dominant/recessive levels form a wired-AND bus, and a worked 3-node arbitration trace.',
      terms: [
        'CAN_H / CAN_L',
        'Dominant vs Recessive',
        'Arbitration ID',
        'BRS',
        'Bit Stuffing',
        'CRC-17 / CRC-21',
        'TEC / REC',
        'Bus-Off',
      ],
      slides: [
        {
          id: 'can-motivating-problem',
          title: 'In a Braking Emergency, Collisions Must Never Destroy the Winner',
          subtitle: 'Deterministic priority on a shared two-wire bus with zero wasted frames',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'Lower numeric CAN ID = higher bus priority: dominant 0 beats recessive 1, so the highest-priority message finishes with zero retransmission delay.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner lab-banner--warn">
                <div style={{ fontSize: '0.88rem' }}>
                  <strong>The Safety Problem:</strong> On classic Ethernet (CSMA/CD), when a brake-pedal ECU and a
                  window-switch ECU transmit at the same instant, <em>both</em> frames collide, turn into garbage, and
                  back off randomly. In a car hurtling down a highway, the brake command must win <strong>instantly and
                  intact</strong>.
                </div>
              </div>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core CAN Physical &amp; Frame Terms</div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong className="mono">CAN_H / CAN_L:</strong> Balanced twisted pair carrying a differential
                        signal resistant to ignition and inverter EMI.
                      </div>
                      <div>
                        <strong className="mono">Dominant (0) vs Recessive (1):</strong> Active transceiver drive
                        (<code>0</code>) always overrides passive bias (<code>1</code>) on the wire.
                      </div>
                      <div>
                        <strong className="mono">Arbitration ID:</strong> 11-bit (standard) or 29-bit (extended)
                        message identifier — NOT a node address! Lower ID = higher priority.
                      </div>
                      <div>
                        <strong className="mono">BRS (Bit-Rate Switch):</strong> CAN-FD flag shifting the bus from slow
                        arbitration (e.g., 500 kbps) up to 2–8 Mbps once one winner owns the wire.
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Reliability &amp; Fault-Confinement Terms</div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong className="mono">Bit Stuffing:</strong> Hardware inserts an opposite polarity bit after
                        5 identical consecutive bits (in arbitration) to guarantee clock-recovery edges.
                      </div>
                      <div>
                        <strong className="mono">CRC-17 / CRC-21:</strong> Upgraded CAN-FD checksums covering up to 64 B
                        payloads (vs CRC-15 in classic 8 B CAN 2.0) plus a fixed stuff-bit count.
                      </div>
                      <div>
                        <strong className="mono">TEC / REC:</strong> Transmit &amp; Receive Error Counters that climb on
                        faults and decay on clean frames.
                      </div>
                      <div>
                        <strong className="mono">Error-Passive / Bus-Off:</strong> Node enters Error-Passive at{' '}
                        <code>TEC &gt; 127</code> and disconnects completely (<strong>Bus-Off</strong>) at{' '}
                        <code>TEC &gt; 255</code> so one broken ECU cannot kill the vehicle.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Non-Destructive Arbitration">
                  Every transmitting node listens to the bus while sending its ID MSB-first. The moment a node drives{' '}
                  <strong>recessive (1)</strong> and reads back <strong>dominant (0)</strong>, it stops transmitting
                  immediately and switches to <strong>Listen-Only</strong> — leaving the winning node&rsquo;s frame 100%
                  intact.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              CAN (Controller Area Network, Bosch 1986) is one of the most elegant protocols in systems engineering.
              Notice how the ID names the <em>data</em> (&ldquo;wheel speed&rdquo;, &ldquo;brake torque&rdquo;) instead of
              a destination ECU — any interested controller subscribes via hardware acceptance filters, and the physical
              wire itself executes a distributed priority queue on every single frame.
            </p>
          ),
        },
        {
          id: 'can-differential-levels',
          title: 'Differential CAN Voltages & 3-Node Wired-AND Topology',
          subtitle: '2.5 V / 2.5 V recessive (1) vs 3.5 V / 1.5 V dominant (0) over a terminated pair',
          tag: 'Electrical Layer',
          takeaway:
            'Because transceivers only actively drive the dominant state (V_diff ≈ 2.0 V) and let 120 Ω terminators pull the pair together for recessive (0 V), any node can safely override a 1 with a 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto', padding: '0.65rem' }}>
                <svg viewBox="0 0 760 250" width="100%" style={{ minWidth: '620px', display: 'block' }}>
                  <rect x="0" y="0" width="760" height="250" rx="8" fill="var(--bg-code)" />

                  {/* Left: Differential Voltage Levels */}
                  <rect x="16" y="16" width="332" height="218" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="182" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    ISO 11898-2 Differential Levels
                  </text>

                  {/* Voltage scale labels */}
                  <text x="32" y="72" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">3.5 V</text>
                  <text x="32" y="114" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">2.5 V</text>
                  <text x="32" y="156" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.5 V</text>
                  <line x1="70" y1="68" x2="328" y2="68" stroke="var(--border)" strokeDasharray="3 3" />
                  <line x1="70" y1="110" x2="328" y2="110" stroke="var(--border)" strokeDasharray="3 3" />
                  <line x1="70" y1="152" x2="328" y2="152" stroke="var(--border)" strokeDasharray="3 3" />

                  {/* CAN_H trace: recessive -> dominant -> recessive */}
                  <path
                    d="M 70 110 L 142 110 L 142 68 L 254 68 L 254 110 L 328 110"
                    fill="none"
                    stroke="var(--teal)"
                    strokeWidth="2.8"
                  />
                  {/* CAN_L trace */}
                  <path
                    d="M 70 110 L 142 110 L 142 152 L 254 152 L 254 110 L 328 110"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.8"
                  />
                  {/* Labels */}
                  <text x="106" y="182" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">Recessive (1)</text>
                  <text x="106" y="196" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">V_diff = 0 V</text>

                  <text x="198" y="182" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Dominant (0)</text>
                  <text x="198" y="196" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">V_diff = 2.0 V</text>

                  <text x="292" y="182" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">Recessive (1)</text>
                  <text x="292" y="196" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">V_diff = 0 V</text>

                  <text x="182" y="218" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    Threshold: V_diff &gt; 0.9 V → 0 | V_diff &lt; 0.5 V → 1
                  </text>

                  {/* Right: 3-Node Terminated Topology */}
                  <rect x="364" y="16" width="380" height="218" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
                  <text x="554" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    3-Node Linear Bus (60 Ω DC Effective Load)
                  </text>

                  {/* Bus wires */}
                  <line x1="406" y1="100" x2="702" y2="100" stroke="var(--teal)" strokeWidth="2.8" />
                  <line x1="406" y1="126" x2="702" y2="126" stroke="var(--accent)" strokeWidth="2.8" />
                  <text x="554" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">CAN_H</text>
                  <text x="554" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">CAN_L</text>

                  {/* Left 120 ohm */}
                  <rect x="386" y="94" width="30" height="38" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
                  <text x="401" y="117" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">120Ω</text>

                  {/* Right 120 ohm */}
                  <rect x="692" y="94" width="30" height="38" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
                  <text x="707" y="117" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">120Ω</text>

                  {/* 3 Nodes */}
                  {[
                    { cx: 468, label: 'Node A', id: '0x120', color: 'var(--accent)' },
                    { cx: 554, label: 'Node B', id: '0x105', color: 'var(--ok)' },
                    { cx: 640, label: 'Node C', id: '0x18A', color: 'var(--purple)' },
                  ].map((nd) => (
                    <g key={nd.label}>
                      <line x1={nd.cx - 8} y1="100" x2={nd.cx - 8} y2="156" stroke="var(--teal)" strokeWidth="1.6" />
                      <line x1={nd.cx + 8} y1="126" x2={nd.cx + 8} y2="156" stroke="var(--accent)" strokeWidth="1.6" />
                      <rect x={nd.cx - 34} y="156" width="68" height="44" rx="6" fill="var(--bg-subtle)" stroke={nd.color} strokeWidth="1.6" />
                      <text x={nd.cx} y="175" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={nd.color}>
                        {nd.label}
                      </text>
                      <text x={nd.cx} y="191" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        {nd.id}
                      </text>
                    </g>
                  ))}

                  <text x="554" y="218" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Multimeter check (power off): 120 Ω ‖ 120 Ω = 60 Ω
                  </text>
                </svg>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Here is a favorite bench trick that saves hours of CAN debugging: power off the harness and put an
                ohmmeter across <code>CAN_H</code> and <code>CAN_L</code>. A healthy properly terminated bus reads{' '}
                <strong>60 Ω</strong> (two <code>120 Ω</code> end resistors in parallel). If you read{' '}
                <code>120 Ω</code>, one terminator is missing. If you read <code>40 Ω</code>, someone accidentally soldered
                a third terminator onto a middle ECU!
              </p>
              <p>
                Look at why dominant is <code>0</code>: in the recessive state (<code>1</code>), both wires float together
                at <code>2.5 V</code> so <code>V_diff = 0 V</code>. When any node asserts dominant (<code>0</code>), its
                transceiver actively pulls <code>CAN_H</code> up to <code>3.5 V</code> and <code>CAN_L</code> down to{' '}
                <code>1.5 V</code> (<code>V_diff = 2.0 V</code>). If another node simultaneously sends recessive, it
                doesn&rsquo;t fight — it yields passively!
              </p>
            </div>
          ),
        },
        {
          id: 'can-worked-arbitration',
          title: 'Worked Trace: 3-Node Arbitration (0x120 vs 0x105 vs 0x18A)',
          subtitle: 'Resolved MSB-first (bit 10 down to bit 0) with zero frame loss',
          tag: 'Worked Example',
          takeaway:
            'Node C (0x18A) backs off at bit 7, Node A (0x120) backs off at bit 5, and Node B (0x105) wins the bus intact.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto', padding: '0.7rem' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', minWidth: '580px' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)' }}>
                      <th style={{ textAlign: 'left', padding: '0.4rem 0.5rem' }} className="mono">Node (ID)</th>
                      {ARB_BITS.map((b) => (
                        <th key={b} style={{ textAlign: 'center', padding: '0.4rem 0.28rem', color: 'var(--text-muted)' }} className="mono">
                          B{b}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'A (0x120)', bits: ARB_A, lostAt: 5, color: 'var(--accent)' },
                      { name: 'B (0x105)', bits: ARB_B, lostAt: -1, color: 'var(--ok)' },
                      { name: 'C (0x18A)', bits: ARB_C, lostAt: 7, color: 'var(--purple)' },
                    ].map((row) => (
                      <tr key={row.name} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td className="mono" style={{ fontWeight: 700, padding: '0.45rem 0.5rem', color: row.color, whiteSpace: 'nowrap' }}>
                          {row.name}
                        </td>
                        {ARB_BITS.map((b, i) => {
                          const isLostHere = row.lostAt === b;
                          const isAfterLoss = row.lostAt !== -1 && b < row.lostAt;
                          return (
                            <td
                              key={b}
                              className="mono"
                              style={{
                                textAlign: 'center',
                                padding: '0.42rem 0.28rem',
                                fontWeight: isLostHere ? 800 : 600,
                                background: isLostHere
                                  ? 'var(--danger-soft)'
                                  : isAfterLoss
                                  ? 'var(--bg-subtle)'
                                  : 'transparent',
                                color: isLostHere
                                  ? 'var(--danger)'
                                  : isAfterLoss
                                  ? 'var(--text-faint)'
                                  : 'var(--text)',
                              }}
                            >
                              {isAfterLoss ? 'RX' : row.bits[i]}
                              {isLostHere ? '×' : ''}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                    <tr style={{ background: 'var(--ok-soft)' }}>
                      <td className="mono" style={{ fontWeight: 700, padding: '0.48rem 0.5rem', color: 'var(--ok)' }}>
                        BUS (AND)
                      </td>
                      {ARB_BITS.map((b, i) => {
                        const a = b >= 5 ? ARB_A[i] : 1;
                        const c = b >= 7 ? ARB_C[i] : 1;
                        const bus = Math.min(a, ARB_B[i], c);
                        return (
                          <td key={b} className="mono" style={{ textAlign: 'center', padding: '0.42rem 0.28rem', fontWeight: 800, color: 'var(--ok)' }}>
                            {bus}
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-banner lab-banner--ok">
                <div style={{ fontSize: '0.84rem' }}>
                  <strong>Bit-by-bit verdict:</strong> Bits 10–8 (<code>001</code>) tie across all three nodes. At{' '}
                  <strong>B7</strong>, Node C sends <code>1</code> while A &amp; B hold the bus at <code>0</code> — C
                  backs off immediately. At <strong>B5</strong>, Node A sends <code>1</code> while B holds{' '}
                  <code>0</code> — A backs off. <strong>Node B (0x105)</strong> transmits B4–B0 and the entire data
                  payload uncontested!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think about the bandwidth efficiency: zero collision jam signal, zero corrupted bytes, zero random backoff
              jitter. The losing nodes simply wait for the End-of-Frame (EOF) and 3-bit Interframe Space (IFS), then
              automatically re-enter arbitration for the next slot.
            </p>
          ),
        },
        {
          id: 'can-check',
          title: 'Quick Check: Bitwise Arbitration Winner',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="Three ECUs transmit simultaneously after a bus idle gap: Brake = 0x105, Steering = 0x120, HVAC = 0x18A."
              prompt="At which exact arbitration bit does the LAST losing node yield, and which message wins cleanly?"
              options={[
                { id: 'a', label: 'Steering (0x120) yields at B5; Brake (0x105) wins', detail: 'Lowest ID holds dominant 0 at B5' },
                { id: 'b', label: 'HVAC (0x18A) yields at B7; Steering (0x120) wins', detail: '0x120 outranks 0x105' },
                { id: 'c', label: 'All three collide and retry after random backoff' },
                { id: 'd', label: 'Brake (0x105) yields at B0; HVAC (0x18A) wins' },
              ]}
              correctId="a"
              explanation="Arbitration starts at MSB (B10). 0x105 = 001_0000_0101, 0x120 = 001_0010_0000, 0x18A = 001_1000_1010. HVAC (0x18A) loses first at B7 (sends 1 vs bus 0). Steering (0x120) loses last at B5 (sends 1 vs bus 0), leaving Brake (0x105) to finish uncorrupted."
            />
          ),
          notes: (
            <p>
              Rule of thumb: in CAN, <strong>0x000 is king</strong>. Safety-critical commands (braking, airbag, emergency
              stop) are always assigned low numeric IDs during vehicle DBC matrix design.
            </p>
          ),
        },
      ],
    },

    /* ================================================================
       5.2.2 INTERNALS — CAN-FD FRAMING, TIMING, SOTA & TRIAGE
       ================================================================ */
    {
      id: 'canfd-framing-timing-sota',
      number: '5.2.2',
      title: 'CAN-FD Framing, Bit Timing, Propagation Delay & 2024–2026 SOTA',
      depth: 'internals',
      summary:
        'Inside a 64-byte CAN-FD frame, the exact physics derivation forcing BRS dual bit rates, next-gen CAN XL & 10BASE-T1S, and field triage for reflections and Bus-Off traps.',
      terms: ['CAN-FD', 'FDF / BRS / ESI', 'Propagation Delay', 'CAN XL', '10BASE-T1S', 'PLCA', 'Zonal Architecture'],
      slides: [
        {
          id: 'canfd-frame-bitfield',
          title: 'Anatomy of a CAN-FD Standard Frame (Up to 64 Bytes)',
          subtitle: 'One frame carries 8× more payload than classic CAN 2.0 while sharing the same wire',
          tag: 'Frame Format',
          visual: (
            <BitField
              title="CAN-FD Base Frame Format (11-bit ID, BRS Enabled)"
              wordWidthLabel="Nominal → Data Phase"
              segments={[
                {
                  id: 'sof',
                  bits: '1b',
                  name: 'SOF',
                  value: '0',
                  widthWeight: 0.65,
                  tone: 'accent',
                  description: 'Start of Frame (dominant 0) hard-synchronizes every receiver on the bus.',
                },
                {
                  id: 'id',
                  bits: '11b',
                  name: 'ID [10:0]',
                  value: 'Prio',
                  widthWeight: 1.5,
                  tone: 'accent',
                  description: 'Arbitration ID transmitted at nominal rate (e.g., 500 kbps). Lower ID wins.',
                  hardwareEffect: 'Bitwise wired-AND arbitration active.',
                },
                {
                  id: 'ctrl',
                  bits: '3b',
                  name: 'RRS/IDE/FDF',
                  value: '0/0/1',
                  widthWeight: 1.1,
                  tone: 'warn',
                  description: 'FDF = 1 marks a CAN-FD frame (replaces reserved r0 bit in CAN 2.0).',
                },
                {
                  id: 'brs',
                  bits: '3b',
                  name: 'res/BRS/ESI',
                  value: 'BRS=1',
                  widthWeight: 1.1,
                  tone: 'teal',
                  description: 'BRS = 1 switches bit rate upward (e.g., 500 kbps → 5 Mbps) right at the sample point. ESI reports whether transmitter is error-active or error-passive.',
                },
                {
                  id: 'dlc',
                  bits: '4b',
                  name: 'DLC',
                  value: '0..15',
                  widthWeight: 0.85,
                  tone: 'teal',
                  description: 'Values 9..15 map non-linearly to 12, 16, 20, 24, 32, 48, and 64 payload bytes.',
                },
                {
                  id: 'data',
                  bits: '0..64 B',
                  name: 'DATA',
                  value: '≤512b',
                  widthWeight: 2.5,
                  tone: 'ok',
                  description: 'Payload transmitted at the fast BRS data bit rate by the single winning node.',
                },
                {
                  id: 'crc',
                  bits: '21/25b',
                  name: 'SC + CRC-17/21',
                  value: 'FSB',
                  widthWeight: 1.6,
                  tone: 'purple',
                  description: 'Gray-coded Stuff Count (4 b) + CRC-17 (≤16 B) or CRC-21 (20–64 B) with fixed stuff bits (FSB) for stronger Hamming distance.',
                },
                {
                  id: 'ack',
                  bits: '2b',
                  name: 'ACK',
                  value: '0/1',
                  widthWeight: 0.75,
                  tone: 'default',
                  description: 'Returns to nominal arbitration rate! Any error-free receiver asserts dominant 0.',
                },
                {
                  id: 'eof',
                  bits: '7b',
                  name: 'EOF',
                  value: '1111111',
                  widthWeight: 1.0,
                  tone: 'default',
                  description: 'Seven consecutive recessive bits mark End of Frame, followed by 3-bit Interframe Space.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look closely at how smart the rate switch is: arbitration, <code>SOF</code>, <code>ID</code>, and{' '}
              <code>ACK</code> run at the slow nominal rate because multiple nodes must listen and respond inside one bit
              time. Only the middle (<code>BRS → CRC delimiter</code>), where a <em>single</em> winning ECU owns the
              cable, blasts ahead at 2–8 Mbps!
            </p>
          ),
        },
        {
          id: 'canfd-propagation-derivation',
          title: 'Why BRS Exists: Deriving Max Bus Length From Propagation Delay',
          subtitle: 'Speed-of-light copper delay + transceiver loops cap arbitration speed',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Maximum CAN Bus Length vs Arbitration Bit Rate"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Round-Trip Requirement During Arbitration',
                  tex: '2 \\cdot t_{\\text{cable}} + 2 \\cdot t_{\\text{transceiver}} \\le t_{\\text{prop\\_seg}}',
                  note: 'Every node must see the farthest node’s dominant 0 BEFORE the sample point ends. t_cable = one-way wire flight time; t_transceiver = TX+RX internal loop delay (~200–250 ns per node); t_prop_seg = propagation segment allocated inside one nominal bit time.',
                },
                {
                  label: 'Express Wire Delay in Terms of Bus Length d and Signal Velocity v',
                  tex: 't_{\\text{cable}} = \\frac{d}{v_{\\text{cable}}}, \\quad v_{\\text{cable}} \\approx 2.0 \\times 10^8\\text{ m/s}\\; (5\\text{ ns/m})',
                  note: 'Copper twisted pair carries electromagnetic waves at roughly 2/3 the speed of light (~5 ns per meter one-way, 10 ns per meter round-trip).',
                },
                {
                  label: 'Solve for Maximum Bus Length d_max',
                  tex: 'd_{\\max} = \\frac{\\left(t_{\\text{prop\\_seg}} - 2\\,t_{\\text{transceiver}}\\right) \\cdot v_{\\text{cable}}}{2}',
                  note: 'Higher bit rates shrink t_bit (and thus t_prop_seg), linearly shrinking the maximum legal cable length.',
                },
                {
                  label: 'Plug In 500 kbps Arbitration vs 5 Mbps Data Phase',
                  tex: 'd_{\\max}(500\\text{k}) \\approx \\frac{(1200 - 500)\\text{ ns} \\cdot 0.2\\text{ m/ns}}{2} = 70\\text{–}100\\text{ m}',
                  note: 'At 500 kbps (t_bit = 2000 ns), t_prop_seg ≈ 1200–1400 ns easily spans an entire truck or car harness. At 5 Mbps (t_bit = 200 ns), the bit ends BEFORE even one 500 ns transceiver round-trip finishes — so CAN-FD MUST switch rates via BRS!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This derivation is a textbook Staff-level embedded answer. If someone asks &ldquo;why doesn&rsquo;t CAN-FD
              just run the entire frame at 5 Mbps?&rdquo;, you don&rsquo;t wave your hands — you point directly at{' '}
              <code>t_bit = 200 ns &lt; 2·t_transceiver</code>. Physics makes simultaneous arbitration impossible at 5 Mbps
              on a long harness, so Bosch kept arbitration slow and accelerated only the single-sender payload.
            </p>
          ),
        },
        {
          id: 'can-sota-2026',
          title: '2024–2026 SOTA: CAN XL, 10BASE-T1S & Automotive Zonal Architectures',
          subtitle: 'Bridging classical microcontrollers into software-defined vehicles',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>CAN XL (ISO 11898-1:2024)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li><strong>Speed:</strong> Up to <strong>20 Mbps</strong> in the data phase (with SIC transceivers eliminating ringing).</li>
                    <li><strong>Payload:</strong> Up to <strong>2,048 bytes</strong> — large enough to tunnel full IEEE 802.3 Ethernet frames and IPv6/TLS packets directly!</li>
                    <li><strong>Separation:</strong> Splits 11-bit Priority ID from a 32-bit Acceptance Field (AF) and adds an 8-bit SDU type (SDT).</li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>IEEE 802.3cg 10BASE-T1S</div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li><strong>Multidrop Ethernet:</strong> <strong>10 Mbps</strong> over a single unshielded twisted pair (up to 8+ nodes, 25 m).</li>
                    <li><strong>PLCA (Collision Avoidance):</strong> Coordinator sends a Beacon; each node gets a deterministic transmit opportunity (TO) — zero collisions, bounded latency!</li>
                    <li><strong>Why it matters:</strong> Eliminates protocol gateways between zonal controllers and edge sensors.</li>
                  </ul>
                </div>
              </div>

              <Callout kind="research" title="Zonal E/E Architectures (2024–2026)">
                Modern EVs replace 100+ point-to-point copper bundles with <strong>3–4 zonal gateways</strong> connected by a
                1 Gbps / 10 Gbps Automotive Ethernet backbone. Inside each zone, legacy actuators stay on low-cost{' '}
                <strong>CAN-FD / LIN</strong> while newer sensors and smart LEDs migrate to <strong>CAN XL</strong> or{' '}
                <strong>10BASE-T1S</strong> — cutting harness weight by kilograms and simplifying OTA updates.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              In interviews for automotive, robotics, or industrial IoT roles, knowing where CAN-FD fits next to{' '}
              <strong>CAN XL</strong> and <strong>10BASE-T1S</strong> shows you are reading current silicon roadmaps
              (NXP, Infineon, TI, ST all ship production transceivers and controllers for these today), not just 1990s
              textbooks.
            </p>
          ),
        },
        {
          id: 'can-triage-check',
          title: 'Staff Production Triage & Final Check',
          subtitle: 'Five real-world serial bus failure signatures to recognize on sight',
          tag: 'Triage & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Production Field-Failure Signatures</div>
                <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                  <div><strong>1. Missing / doubled 120 Ω termination:</strong> Ringing echoes corrupt fast BRS data edges while slow 500 kbps IDs still decode fine — measure DC resistance power-off (must be 60 Ω!).</div>
                  <div><strong>2. Ground-potential offset:</strong> High motor currents lift GND between ECUs past common-mode rating (±12 V / ±25 V) — fix with isolated transceivers + star ground.</div>
                  <div><strong>3. Long stubs (&gt; 0.3 m at 2–5 Mbps):</strong> Stub reflections notch out the eye diagram right at the BRS sample point.</div>
                  <div><strong>4. Silent Bus-Off trap (TEC &gt; 255):</strong> A shorted or wrong-baud node silently enters Bus-Off and stops transmitting forever unless firmware monitors BOFF status and triggers recovery after 128 × 11 recessive bits (with exponential backoff!).</div>
                  <div><strong>5. Thermal I2C pull-up failure:</strong> Marginal <code>R_p</code> passes at 25 °C but fails at +85 °C as MOSFET R_DS(on) rises and leakage increases.</div>
                </div>
              </div>

              <CheckQuestion
                scenario="CAN-FD bus (500 kbps arbitration / 5 Mbps data) works reliably when BRS = 0, but drops CRC errors constantly whenever BRS = 1. Power-off ohmmeter across CAN_H and CAN_L reads 120 Ω."
                prompt="What is the root cause, and why did the 500 kbps phase still succeed?"
                options={[
                  { id: 'a', label: 'The controller forgot to enable 9-pulse clock recovery' },
                  { id: 'b', label: 'CAN-FD forbids payloads larger than 8 bytes when BRS = 1' },
                  { id: 'c', label: 'The dominant voltage should be 0.2 V instead of 2.0 V' },
                  { id: 'd', label: 'One end of the bus is missing its 120 Ω terminator; slow 2 μs arbitration bits settle before sampling, whereas short 200 ns BRS bits are corrupted by signal reflections' },
                ]}
                correctId="d"
                explanation="Two parallel 120 Ω end terminators must measure ~60 Ω power-off. Reading 120 Ω proves one terminator is missing! At 500 kbps (2000 ns bit time), reflections ring down before the sample point, masking the hardware defect. At 5 Mbps (200 ns bit time), the unabsorbed echo slams straight through the sample window and trips CRC errors."
              />
            </div>
          ),
          notes: (
            <p>
              If you ever hear &ldquo;CAN works fine at 500k but explodes when we turn on BRS&rdquo;, reach for the
              ohmmeter and check for <code>60 Ω</code> before touching a single line of firmware.
            </p>
          ),
        },
      ],
    },

    /* ================================================================
       5.2.3 MECHANISM — INTERACTIVE LAB
       ================================================================ */
    {
      id: 'serial-bus-interactive-lab',
      number: '5.2.3',
      title: 'Interactive Lab: SPI Modes, I2C Recovery & CAN-FD Arbitration',
      depth: 'mechanism',
      summary:
        'Hands-on workbench to break and fix SPI CPOL/CPHA timing, unstick an I2C target with 9 SCL pulses + STOP, and step through 3-node CAN-FD wired-AND arbitration with BRS.',
      terms: ['SPI Modes', 'I2C Recovery', 'CAN-FD Arbitration', 'BRS'],
      slides: [
        {
          id: 'serial-bus-lab-slide',
          title: 'Serial Bus Workbench',
          subtitle: 'Switch between SPI waveforms, stuck-SDA recovery, and 3-node CAN-FD arbitration',
          tag: 'Interactive Lab',
          visual: <SpiI2cCanArbitrationLab />,
          notes: (
            <div>
              <p>Try these three quick experiments to lock the chapter into muscle memory:</p>
              <ul>
                <li>
                  <strong>Tab 1 (SPI):</strong> Set Master to Mode 0 and Slave to Mode 1. Watch the red{' '}
                  <code>!</code> setup/hold hazards land directly on the shifting MOSI edges. Now try Mode 0 vs Mode 3 —
                  notice both sample on the rising edge!
                </li>
                <li>
                  <strong>Tab 2 (I2C):</strong> Click <strong>Try Normal START</strong> and watch it fail. Try{' '}
                  <strong>Send STOP</strong> before pulsing — also fails! Now pulse SCL until SDA releases, then send
                  STOP.
                </li>
                <li>
                  <strong>Tab 3 (CAN-FD):</strong> Step bit-by-bit through the defaults (<code>0x120</code>,{' '}
                  <code>0x105</code>, <code>0x18A</code>) and verify Node C drops at B7 and Node A drops at B5. Then edit
                  two nodes to share the same ID to see why CAN forbids duplicate simultaneous IDs!
                </li>
              </ul>
            </div>
          ),
        },
      ],
    },
  ],
};
