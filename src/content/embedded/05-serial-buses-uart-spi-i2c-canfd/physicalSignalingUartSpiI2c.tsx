import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

const I2C_RECOVERY_CODE = `/* Bit-bang 9 SCL pulses + STOP to free a stuck target holding SDA low */
bool i2c_recover_bus(gpio_t scl, gpio_t sda) {
  gpio_config_open_drain(scl);
  gpio_config_open_drain(sda);
  gpio_write(sda, 1); /* Release SDA (pulled high by R_p) */

  if (gpio_read(sda) == 1) {
    return true; /* Bus already idle — nothing to recover */
  }

  /* Clock up to 9 pulses until the target finishes its stalled byte */
  for (int i = 0; i < 9; i++) {
    gpio_write(scl, 0);
    delay_us(5); /* 100 kHz half-period */
    gpio_write(scl, 1);
    /* Respect target clock stretching if SCL stays low */
    uint32_t timeout = 1000;
    while (gpio_read(scl) == 0 && --timeout > 0) {
      delay_us(1);
    }
    delay_us(5);
    if (gpio_read(sda) == 1) {
      break; /* Target released SDA on ACK/NACK boundary */
    }
  }

  /* Issue STOP: drive SDA 0 -> 1 while SCL is HIGH */
  gpio_write(scl, 0);
  delay_us(5);
  gpio_write(sda, 0);
  delay_us(5);
  gpio_write(scl, 1);
  delay_us(5);
  gpio_write(sda, 1); /* STOP resets every target state machine */
  delay_us(5);

  return gpio_read(sda) == 1 && gpio_read(scl) == 1;
}`;

export const physicalSignalingUartSpiI2cTopic: Topic = {
  id: 'physical-signaling-uart-spi-i2c',
  number: '5.1',
  title: 'Physical Signaling, UART, SPI & I2C',
  summary:
    'From push-pull, open-drain, and differential wire physics to UART framing and RS-485 turnaround, SPI CPOL/CPHA modes, and I2C 9-pulse stuck-bus recovery.',
  status: 'ready',
  sections: [
    /* ================================================================
       5.1.1 CONCEPT — ELECTRICAL PHYSICAL LAYERS
       ================================================================ */
    {
      id: 'electrical-physical-layers',
      number: '5.1.1',
      title: 'Electrical Physical Layers: Push-Pull, Open-Drain & Differential',
      depth: 'concept',
      summary:
        'Why no single wire topology can serve both 50 MHz on-PCB traces and 100 m noisy factory cables — and how to size an I2C pull-up resistor by hand.',
      terms: [
        'Push-Pull',
        'Open-Drain',
        'Wired-AND',
        'Pull-Up Resistor',
        'Rise Time',
        'Differential Signaling',
        'CMRR',
        '120 Ω Termination',
      ],
      slides: [
        {
          id: 'phy-motivating-problem',
          title: 'One Wire Style Cannot Win Both Speed and Noise Immunity',
          subtitle: 'Every serial bus choice starts with physics before protocol bytes',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'Driver topology sets the ceiling on speed, multi-drop safety, and EMI survival long before firmware runs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner lab-banner--warn">
                <div style={{ fontSize: '0.88rem' }}>
                  <strong>The Engineering Tension:</strong> A 50 MHz SPI flash trace 3 cm long on a PCB needs crisp,
                  fast rising edges. A 100 m sensor bus running past a motor inverter needs to survive 10 V of common-mode
                  noise — and multiple nodes must share two wires without shorting VCC to GND.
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
                    <div className="panel-box-title">Driver &amp; Shared-Bus Vocabulary</div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong className="mono">Push-Pull:</strong> Active high-side (PMOS) and low-side (NMOS)
                        transistors drive both <code>1</code> and <code>0</code> fast — never tie two push-pull outputs together!
                      </div>
                      <div>
                        <strong className="mono">Open-Drain:</strong> Only pulls <code>LOW</code> (NMOS to GND); goes
                        high-Z for <code>1</code> and relies on an external resistor to pull the wire up.
                      </div>
                      <div>
                        <strong className="mono">Wired-AND:</strong> Multiple open-drain nodes share one line safely;
                        if <em>any</em> node pulls low, the whole bus reads <code>0</code>.
                      </div>
                      <div>
                        <strong className="mono">Pull-Up R_p &amp; Capacitance C_b:</strong> Parasitic trace/pin
                        capacitance forms an RC filter with <code>R_p</code>, slowing the rising edge.
                      </div>
                      <div>
                        <strong className="mono">Rise Time t_r:</strong> Time for a signal to climb from{' '}
                        <code>0.3·V_DD</code> to <code>0.7·V_DD</code> (I2C spec threshold).
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Noise &amp; Transmission-Line Vocabulary</div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong className="mono">Single-Ended vs Differential:</strong> Single-ended measures one wire
                        against GND; differential measures <code>V(A) − V(B)</code> across a twisted pair.
                      </div>
                      <div>
                        <strong className="mono">CMRR:</strong> Common-Mode Rejection Ratio — how well a receiver
                        cancels identical noise coupled onto both wires simultaneously.
                      </div>
                      <div>
                        <strong className="mono">Dominant vs Recessive:</strong> Dominant (<code>0</code>) actively
                        overrides recessive (<code>1</code>) on a shared bus, enabling collision-free arbitration.
                      </div>
                      <div>
                        <strong className="mono">120 Ω Termination:</strong> Resistors matching twisted-pair
                        characteristic impedance <code>Z_0 ≈ 120 Ω</code> at both cable ends to absorb reflections.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Pick the Physics First">
                  <strong>Short PCB + 1 driver:</strong> push-pull (SPI, UART).{' '}
                  <strong>Short PCB + many drivers:</strong> open-drain wired-AND (I2C, SMBus).{' '}
                  <strong>Long cable + EMI + multi-drop:</strong> terminated differential twisted pair (RS-485, CAN-FD).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Most junior embedded bugs blamed on firmware drivers are actually electrical. Before reading a single
              register map, ask two questions: <em>how far does the signal travel</em>, and{' '}
              <em>can more than one chip drive the wire at the same time?</em> Your answer immediately locks in whether
              you need push-pull, open-drain, or differential signaling.
            </p>
          ),
        },
        {
          id: 'phy-three-panel-schematic',
          title: 'Three-Panel Circuit Comparison: Push-Pull, Open-Drain & Differential',
          subtitle: 'How transistors and resistors translate logical 0 and 1 onto copper',
          tag: 'Schematic',
          takeaway:
            'Open-drain trades rising-edge speed for safe multi-driver sharing; differential signaling trades one extra wire for massive noise rejection.',
          visual: (
            <div className="panel-box" style={{ overflowX: 'auto', padding: '0.65rem' }}>
              <svg viewBox="0 0 780 286" width="100%" style={{ minWidth: '640px', display: 'block' }}>
                <rect x="0" y="0" width="780" height="286" rx="8" fill="var(--bg-code)" />

                {/* Panel 1: Push-Pull */}
                <rect x="14" y="14" width="240" height="258" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
                <rect x="26" y="24" width="216" height="24" rx="4" fill="var(--accent-soft)" />
                <text x="134" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">1. PUSH-PULL (SPI / UART)</text>

                <text x="104" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">VDD</text>
                <line x1="104" y1="78" x2="104" y2="96" stroke="var(--text)" strokeWidth="1.8" />
                {/* PMOS box */}
                <rect x="78" y="96" width="52" height="30" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="104" y="115" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">PMOS</text>
                <line x1="104" y1="126" x2="104" y2="162" stroke="var(--text)" strokeWidth="1.8" />
                {/* Output wire */}
                <circle cx="104" cy="144" r="3.5" fill="var(--accent)" />
                <line x1="104" y1="144" x2="220" y2="144" stroke="var(--accent)" strokeWidth="2.4" />
                <text x="184" y="136" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">TX / MOSI</text>
                {/* NMOS box */}
                <rect x="78" y="162" width="52" height="30" rx="4" fill="var(--bg-subtle)" stroke="var(--text-muted)" strokeWidth="1.5" />
                <text x="104" y="181" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">NMOS</text>
                <line x1="104" y1="192" x2="104" y2="210" stroke="var(--text)" strokeWidth="1.8" />
                <line x1="90" y1="210" x2="118" y2="210" stroke="var(--text)" strokeWidth="2" />
                <text x="104" y="224" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">GND</text>
                {/* Edge note */}
                <text x="134" y="246" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Symmetric fast ↑/↓ (&lt; 5 ns)</text>
                <text x="134" y="261" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--danger)">Bus contention = short circuit!</text>

                {/* Panel 2: Open-Drain */}
                <rect x="270" y="14" width="240" height="258" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
                <rect x="282" y="24" width="216" height="24" rx="4" fill="var(--warn-soft)" />
                <text x="390" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">2. OPEN-DRAIN (I2C / SMBus)</text>

                <text x="412" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">VDD</text>
                <line x1="412" y1="78" x2="412" y2="92" stroke="var(--text)" strokeWidth="1.8" />
                {/* Pull-up resistor */}
                <rect x="396" y="92" width="32" height="36" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
                <text x="412" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">R_p</text>
                <line x1="412" y1="128" x2="412" y2="144" stroke="var(--text)" strokeWidth="1.8" />
                {/* Shared bus line */}
                <line x1="296" y1="144" x2="492" y2="144" stroke="var(--warn)" strokeWidth="2.4" />
                <circle cx="332" cy="144" r="3.5" fill="var(--warn)" />
                <circle cx="412" cy="144" r="3.5" fill="var(--warn)" />
                <circle cx="468" cy="144" r="3.5" fill="var(--warn)" />
                <text x="466" y="136" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">SDA/SCL</text>
                {/* Node A NMOS */}
                <line x1="332" y1="144" x2="332" y2="162" stroke="var(--text)" strokeWidth="1.6" />
                <rect x="304" y="162" width="56" height="30" rx="4" fill="var(--bg-subtle)" stroke="var(--text-muted)" strokeWidth="1.4" />
                <text x="332" y="181" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">NMOS A</text>
                <line x1="332" y1="192" x2="332" y2="210" stroke="var(--text)" strokeWidth="1.6" />
                <line x1="320" y1="210" x2="344" y2="210" stroke="var(--text)" strokeWidth="2" />
                {/* Stray capacitance C_b */}
                <line x1="468" y1="144" x2="468" y2="170" stroke="var(--text-muted)" strokeWidth="1.5" />
                <line x1="454" y1="170" x2="482" y2="170" stroke="var(--text-muted)" strokeWidth="2.2" />
                <line x1="454" y1="178" x2="482" y2="178" stroke="var(--text-muted)" strokeWidth="2.2" />
                <line x1="468" y1="178" x2="468" y2="210" stroke="var(--text-muted)" strokeWidth="1.5" />
                <line x1="456" y1="210" x2="480" y2="210" stroke="var(--text-muted)" strokeWidth="2" />
                <text x="468" y="224" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">C_b</text>
                {/* Summary */}
                <text x="390" y="246" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Wired-AND: safe multi-driver</text>
                <text x="390" y="261" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--warn)">Slow RC rise time (R_p × C_b)</text>

                {/* Panel 3: Differential */}
                <rect x="526" y="14" width="240" height="258" rx="8" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.5" />
                <rect x="538" y="24" width="216" height="24" rx="4" fill="var(--teal-soft)" />
                <text x="646" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">3. DIFFERENTIAL (CAN / 485)</text>

                {/* Left terminator */}
                <rect x="546" y="106" width="28" height="60" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
                <text x="560" y="140" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">120Ω</text>
                {/* Right terminator */}
                <rect x="718" y="106" width="28" height="60" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
                <text x="732" y="140" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">120Ω</text>

                {/* Twisted pair lines */}
                <line x1="560" y1="106" x2="732" y2="106" stroke="var(--teal)" strokeWidth="2.4" />
                <line x1="560" y1="166" x2="732" y2="166" stroke="var(--accent)" strokeWidth="2.4" />
                <text x="646" y="98" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">CAN_H / A (+noise)</text>
                <text x="646" y="182" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">CAN_L / B (+noise)</text>

                {/* Receiver subtraction badge */}
                <rect x="598" y="121" width="96" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
                <text x="646" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">V_diff = H − L</text>

                {/* Noise cancellation */}
                <text x="646" y="210" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">noise cancels out!</text>
                <text x="646" y="246" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">High CMRR, 100 m+ cable</text>
                <text x="646" y="261" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--teal)">120 Ω at both ends stops echoes</text>
              </svg>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the three panels map onto a real product PCB. Inside a tight zone (MCU to IMU or flash),
                you want <strong>push-pull</strong> because the PMOS actively slams the trace up to <code>VDD</code> in
                nanoseconds. Just never connect two push-pull TX pins together — if one drives high while the other drives
                low, you create a direct VCC-to-GND short circuit.
              </p>
              <p>
                On a shared sensor rail, <strong>open-drain</strong> eliminates the short-circuit hazard by removing the
                PMOS completely. Only NMOS transistors exist, pulling low to GND; a single <code>R_p</code> resistor gently
                pulls the line back up when everybody lets go. The catch is that stray capacitance <code>C_b</code> turns
                every rising edge into an exponential RC charge curve.
              </p>
              <p>
                Finally, the moment a wire leaves the enclosure into an industrial or automotive harness, single-ended
                ground bounce destroys logic thresholds. <strong>Differential pairs</strong> twist both wires together so
                motor EMI hits both conductors equally; the receiver subtracts <code>H − L</code>, throwing away the
                common-mode noise while keeping the clean differential bit.
              </p>
            </div>
          ),
        },
        {
          id: 'phy-i2c-pullup-worked',
          title: 'Worked Example: Sizing an I2C Fast-Mode (400 kHz) Pull-Up Resistor',
          subtitle: 'Finding the legal [R_p(min), R_p(max)] window by hand',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'R_p is squeezed from above by rise time (C_b) and from below by MOSFET sink current (I_OL); pick a standard E24 value inside the window.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner">
                <div style={{ fontSize: '0.86rem' }}>
                  <strong>Design Target (I2C Fast-Mode, 400 kHz):</strong>{' '}
                  <code>V_DD = 3.3 V</code>, total bus capacitance <code>C_b = 150 pF</code> (traces + 8 sensor pins),
                  spec max rise time <code>t_r(max) = 300 ns</code>, driver low voltage <code>V_OL = 0.4 V</code> at{' '}
                  <code>I_OL = 3 mA</code>.
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Upper Bound: Rise-Time Limit</div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '0 0 0.4rem' }}>
                      From RC charging between <code>0.3·V_DD</code> and <code>0.7·V_DD</code>, the constant is{' '}
                      <code>ln(0.7 / 0.3) ≈ 0.8473</code>:
                    </p>
                    <MathFormula
                      tex="R_{p,\max} = \frac{t_{r,\max}}{0.8473 \cdot C_b} = \frac{300\text{ ns}}{0.8473 \times 150\text{ pF}} \approx 2.36\text{ k}\Omega"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--warn)' }}>
                      Too big (e.g., 10 kΩ): rising edge takes ~1.27 μs → violates 400 kHz timing and rounds off pulses!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Lower Bound: Sink-Current Limit</div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '0 0 0.4rem' }}>
                      When a target pulls <code>SDA</code> low, its NMOS must sink all current flowing through{' '}
                      <code>R_p</code> without letting <code>V_OL</code> float above <code>0.4 V</code>:
                    </p>
                    <MathFormula
                      tex="R_{p,\min} = \frac{V_{DD} - V_{OL}}{I_{OL}} = \frac{3.3 - 0.4}{3\text{ mA}} \approx 967\;\Omega"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--ok)' }}>
                      <strong>Pick 1.8 kΩ (standard):</strong> <code>t_r = 229 ns &lt; 300 ns</code>,{' '}
                      <code>I_sink = 1.61 mA &lt; 3 mA</code>, idle-low power ≈ 5.3 mW.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              This single calculation solves one of the most common bring-up mysteries in embedded hardware: engineers
              blindly copy <code>10 kΩ</code> pull-ups from a 100 kHz Arduino schematic onto a 400 kHz multi-sensor PCB,
              and then wonder why I2C randomly fails when the board warms up or a cable gets plugged in. Check your scope:
              if <code>SDA</code> looks like a shark fin instead of a square wave, <code>R_p</code> is too high.
            </p>
          ),
        },
        {
          id: 'phy-check',
          title: 'Quick Check: Open-Drain Pull-Up Failure Mode',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="400 kHz I2C bus | V_DD = 3.3 V | C_b = 150 pF | Current R_p = 10 kΩ | Oscilloscope shows shark-fin rising edges (~1.2 μs)"
              prompt="Which change fixes the slow rising edge WITHOUT violating the 3 mA NMOS sink-current limit?"
              options={[
                {
                  id: 'a',
                  label: 'Swap R_p to 470 Ω for ultra-fast edges',
                  detail: 'Gives t_r ≈ 60 ns',
                },
                {
                  id: 'b',
                  label: 'Swap R_p to 1.8 kΩ (inside [967 Ω, 2.36 kΩ])',
                  detail: 'Gives t_r ≈ 229 ns and I_sink ≈ 1.61 mA',
                },
                {
                  id: 'c',
                  label: 'Configure MCU SDA/SCL pins as push-pull outputs',
                  detail: 'Eliminates the pull-up resistor entirely',
                },
                {
                  id: 'd',
                  label: 'Add a 100 pF decoupling capacitor from SDA to GND',
                  detail: 'Smooths out switching noise on the bus',
                },
              ]}
              correctId="b"
              explanation="1.8 kΩ sits comfortably inside the valid window [967 Ω, 2.36 kΩ]: t_r drops to 229 ns (< 300 ns spec) and I_sink = 2.9 V / 1.8 kΩ = 1.61 mA (< 3 mA limit). 470 Ω pulls 6.2 mA and prevents targets from driving a valid logic low; push-pull risks short circuits during ACK/clock-stretching; adding capacitance makes t_r even slower."
            />
          ),
          notes: (
            <p>
              In hardware interviews, mentioning both bounds (<code>R_p(max)</code> from RC rise time and{' '}
              <code>R_p(min)</code> from <code>I_OL</code> sink current) immediately signals real bench experience.
            </p>
          ),
        },
      ],
    },

    /* ================================================================
       5.1.2 MECHANISM — UART FRAMING, BAUD ERROR & RS-485
       ================================================================ */
    {
      id: 'uart-framing-rs485',
      number: '5.1.2',
      title: 'UART Framing, Baud-Rate Error & RS-485 Turnaround',
      depth: 'mechanism',
      summary:
        'How asynchronous receivers recover timing without a clock wire using 16x oversampling, why clock drift must stay inside ~±2% per node, and the RS-485 TXE-vs-TC trap.',
      terms: ['UART 8N1', '16x Oversampling', 'Baud-Rate Drift', 'Framing Error', 'RS-485 DE/RE', 'TXE vs TC'],
      slides: [
        {
          id: 'uart-bitfield-oversample',
          title: 'Anatomy of an 8N1 UART Frame & 16× Oversampling',
          subtitle: 'Zero clock wire — the Start bit falling edge re-synchronizes every single byte',
          tag: 'Frame Format',
          takeaway:
            'Every 8N1 byte costs 10 bit times (20% framing overhead) and is sampled at ticks 7, 8, and 9 inside a 16× oversampled bit cell.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BitField
                title="Standard 8N1 UART Frame (10 bit times, LSB first)"
                wordWidthLabel="10 bits / byte"
                segments={[
                  {
                    id: 'idle',
                    bits: 'idle',
                    name: 'MARK',
                    value: '1',
                    widthWeight: 0.8,
                    tone: 'default',
                    description: 'Line rests HIGH (marking state) when no data is transmitted.',
                    hardwareEffect: 'A sustained LOW beyond 1 frame signals a Break condition.',
                  },
                  {
                    id: 'start',
                    bits: 'bit 0',
                    name: 'START',
                    value: '0',
                    widthWeight: 1,
                    tone: 'accent',
                    description: 'Mandatory HIGH → LOW falling edge wakes the RX baud counter and aligns the bit grid.',
                    hardwareEffect: '16× oversampler resets tick counter to 0 at falling edge.',
                  },
                  {
                    id: 'd0',
                    bits: 'D0',
                    name: 'D0',
                    value: 'LSB',
                    widthWeight: 1,
                    tone: 'teal',
                    description: 'Least-significant data bit transmitted FIRST (opposite of SPI default MSB-first).',
                  },
                  {
                    id: 'd16',
                    bits: 'D1–D6',
                    name: 'D1..D6',
                    value: '6 bits',
                    widthWeight: 3.4,
                    tone: 'teal',
                    description: 'Middle payload bits sampled at the center of each bit window (ticks 7, 8, 9).',
                  },
                  {
                    id: 'd7',
                    bits: 'D7',
                    name: 'D7',
                    value: 'MSB',
                    widthWeight: 1,
                    tone: 'teal',
                    description: 'Most-significant bit (optional Parity bit would sit right after D7 in 8E1/8O1).',
                  },
                  {
                    id: 'stop',
                    bits: 'STOP',
                    name: 'STOP',
                    value: '1',
                    widthWeight: 1.1,
                    tone: 'ok',
                    description: 'Guaranteed return to HIGH for ≥ 1 bit time (1.5 or 2 stop bits optional).',
                    hardwareEffect: 'If sampled LOW instead of HIGH, UART asserts Framing Error (FE).',
                  },
                ]}
              />

              <div className="panel-box" style={{ overflowX: 'auto', padding: '0.6rem' }}>
                <svg viewBox="0 0 740 124" width="100%" style={{ minWidth: '560px', display: 'block' }}>
                  <rect x="0" y="0" width="740" height="124" rx="8" fill="var(--bg-code)" />
                  <text x="16" y="20" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    16× Oversampling Inside One Bit Cell (majority vote at ticks 7, 8, 9)
                  </text>
                  {Array.from({ length: 16 }, (_, t) => {
                    const x = 24 + t * 43;
                    const isVote = t === 7 || t === 8 || t === 9;
                    return (
                      <g key={t}>
                        <rect
                          x={x}
                          y={38}
                          width={39}
                          height={44}
                          rx="4"
                          fill={isVote ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                          stroke={isVote ? 'var(--ok)' : 'var(--border)'}
                          strokeWidth={isVote ? 2 : 1}
                        />
                        <text
                          x={x + 19.5}
                          y={64}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight={isVote ? '700' : '500'}
                          fontFamily="var(--font-mono)"
                          fill={isVote ? 'var(--ok)' : 'var(--text-muted)'}
                        >
                          {t}
                        </text>
                      </g>
                    );
                  })}
                  <text x="368" y="106" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
                    3-sample majority vote rejects short glitches; 2/3 match sets bit value
                  </text>
                </svg>
              </div>
            </div>
          ),
          notes: (
            <p>
              UART looks deceptively simple, which is why engineers underestimate how hard the receiver works. With no
              clock wire, the receiver runs a <strong>16× faster local clock</strong>, spots the Start bit falling edge,
              counts 8 ticks to hit the dead center, and votes across ticks 7, 8, and 9 so a single ESD spike cannot flip
              a bit.
            </p>
          ),
        },
        {
          id: 'uart-baud-drift-calc',
          title: 'Worked Baud-Rate Drift: Why Uncalibrated RC Clocks Fail Across Temperature',
          subtitle: 'Keeping cumulative drift inside the Stop bit window at bit 10',
          tag: 'Timing Budget',
          fragments: 2,
          takeaway:
            'Because UART re-syncs only once per byte, total TX + RX clock error must stay under ~±4% (≤ ±2% per node) or the 10th bit slips off the Stop edge.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Deriving the Maximum Clock Error Over a 10-Bit Frame</div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '0 0 0.45rem' }}>
                    The receiver aligns at the Start falling edge (<code>t = 0</code>) and samples the Stop bit center at{' '}
                    <code>9.5</code> bit times. Allowing a ±1/16 bit sync quantization error and a ±1/16 majority-vote
                    margin leaves <code>±0.375</code> bit times of drift budget:
                  </p>
                  <MathFormula
                    tex="\Delta f_{\text{total, max}} = \frac{0.375}{9.5} \approx \pm 3.95\% \;\implies\; \text{per node} \le \pm 2.0\%"
                    display
                  />
                </div>
              </Fragment>

              <Fragment index={2}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Quartz Crystal (±0.005% – ±1% w/ divider)</div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div className="kv-row"><span>TX + RX worst-case error</span><strong className="mono">±2.0%</strong></div>
                      <div className="kv-row"><span>Drift at Stop bit (9.5 T_b)</span><strong className="mono">±0.19 T_b</strong></div>
                      <div className="kv-row"><span>Margin inside Stop window</span><strong className="mono" style={{ color: 'var(--ok)' }}>PASS (0.31 T_b left)</strong></div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Uncalibrated HSI RC (±3% over −40..+85 °C)</div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div className="kv-row"><span>Cold TX (−3%) vs hot RX (+3%)</span><strong className="mono">6.0%</strong></div>
                      <div className="kv-row"><span>Drift at Stop bit (9.5 T_b)</span><strong className="mono">0.57 T_b</strong></div>
                      <div className="kv-row"><span>Result</span><strong className="mono" style={{ color: 'var(--danger)' }}>FRAMING ERROR (FE)</strong></div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              This bug loves hiding until production: on a warm 25 °C lab bench, both boards run off their internal HSI RC
              oscillators within ±0.5% and pass every test. Ship one board outdoors in winter and the other inside a hot
              enclosure, and suddenly the 6% relative drift slides right past the Stop bit boundary, producing garbage
              bytes and framing errors.
            </p>
          ),
        },
        {
          id: 'uart-rs485-turnaround',
          title: 'The RS-485 Half-Duplex Turnaround Trap: TXE vs TC',
          subtitle: 'De-asserting Driver Enable one interrupt too early amputates the final byte',
          tag: 'Production Bug',
          takeaway:
            'Always wait for TC (Transmission Complete — shift register empty), never TXE (holding register empty), before pulling RS-485 DE low.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto', padding: '0.65rem' }}>
                <svg viewBox="0 0 760 198" width="100%" style={{ minWidth: '600px', display: 'block' }}>
                  <rect x="0" y="0" width="760" height="198" rx="8" fill="var(--bg-code)" />
                  <text x="16" y="20" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    Final Byte on Half-Duplex RS-485 (115.2 kbps ≈ 86.8 μs per byte)
                  </text>

                  {/* Channels */}
                  <text x="16" y="64" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">Shift Reg</text>
                  <text x="16" y="114" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">DE (TXE bug)</text>
                  <text x="16" y="164" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">DE (TC fix)</text>

                  {/* Shift register activity */}
                  <rect x="128" y="42" width="140" height="32" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                  <text x="198" y="62" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Byte N−1</text>

                  <rect x="268" y="42" width="320" height="32" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
                  <text x="428" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">Byte N (START + D0..D7 + STOP)</text>

                  {/* TXE marker */}
                  <line x1="268" y1="32" x2="268" y2="180" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
                  <text x="268" y="191" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">TXE=1 (too early!)</text>

                  {/* TC marker */}
                  <line x1="588" y1="32" x2="588" y2="180" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 3" />
                  <text x="588" y="191" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">TC=1 (safe!)</text>

                  {/* DE wrong */}
                  <path d="M 128 98 L 268 98 L 268 124 L 720 124" fill="none" stroke="var(--danger)" strokeWidth="2.6" />
                  <rect x="278" y="96" width="298" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1" />
                  <text x="427" y="111" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Transceiver Hi-Z — Byte N LOST!</text>

                  {/* DE right */}
                  <path d="M 128 148 L 588 148 L 588 174 L 720 174" fill="none" stroke="var(--ok)" strokeWidth="2.6" />
                  <text x="654" y="164" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Clean turn-around</text>
                </svg>
              </div>

              <Callout kind="pitfall" title="Classic Modbus / RS-485 DMA Bug">
                The UART <strong>DMA TX Complete</strong> interrupt fires as soon as the <em>last byte is copied into
                the UART holding register (TDR)</em> — not when its Stop bit finishes leaving the pin! Inside your DMA
                TX ISR, enable the UART <code>TC</code> interrupt (or use hardware DE auto-direction) and only release{' '}
                <code>DE = 0</code> after <code>TC == 1</code>.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              If you ever debug a Modbus RTU bus where the final CRC byte is missing or corrupted on the scope, check the
              <code>DE</code> pin on channel 2. Watching <code>DE</code> drop straight through the middle of the last byte
              is a rite of passage for embedded engineers — and takes five seconds to diagnose once you know the difference
              between <code>TXE</code> and <code>TC</code>.
            </p>
          ),
        },
        {
          id: 'uart-check',
          title: 'Quick Check: RS-485 Last-Byte Truncation',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="STM32 Modbus RTU node | DMA feeds UART1 | DE GPIO driven low inside DMA1_TX_TC_IRQHandler | Peer reports CRC mismatch on every reply"
              prompt="Why is the final byte of every reply missing on the RS-485 twisted pair?"
              options={[
                {
                  id: 'a',
                  label: '16× oversampling cannot decode CRC bytes at 115.2 kbps',
                },
                {
                  id: 'b',
                  label: 'RS-485 requires push-pull termination instead of 120 Ω',
                },
                {
                  id: 'c',
                  label: 'DMA finished writing to the UART holding register while the shift register was still sending the final byte, so clearing DE cut off the transmitter early',
                },
                {
                  id: 'd',
                  label: 'UART sends MSB-first whereas Modbus expects LSB-first',
                },
              ]}
              correctId="c"
              explanation="DMA completion only guarantees the last byte reached the UART TDR/holding register (TXE). Clearing DE immediately puts the RS-485 transceiver in high-Z while the shift register is still clocking out the final byte and Stop bit. Waiting for the UART TC (Transmission Complete) flag guarantees the Stop bit has finished exiting the pin."
            />
          ),
          notes: (
            <p>
              Modern MCUs (like STM32G0/H7 and i.MX RT) even offer a hardware <code>DEM</code> (Driver Enable Mode) pin
              that automatically asserts and de-asserts <code>DE</code> with programmable assertion/de-assertion times in
              oversampling ticks — eliminating the ISR race completely.
            </p>
          ),
        },
      ],
    },

    /* ================================================================
       5.1.3 MECHANISM — SPI FULL-DUPLEX & CPOL/CPHA
       ================================================================ */
    {
      id: 'spi-fullduplex-modes',
      number: '5.1.3',
      title: 'SPI Full-Duplex & CPOL/CPHA Modes 0–3',
      depth: 'mechanism',
      summary:
        'Simultaneous byte exchange via coupled shift registers, decoding the 2×2 CPOL/CPHA matrix, CS setup/hold tips, and real-world throughput across serial buses.',
      terms: ['MOSI/MISO', 'Full-Duplex', 'CPOL', 'CPHA', 'CS Setup/Hold', 'Daisy-Chain', 'QSPI XIP'],
      slides: [
        {
          id: 'spi-shift-ring',
          title: 'SPI Is a Circular 16-Bit Shift Register Split Across Two Chips',
          subtitle: 'Every clock cycle sends 1 bit out and receives 1 bit in simultaneously',
          tag: 'Architecture',
          takeaway:
            'To read a byte over SPI, the controller must transmit a dummy byte because only the controller generates SCK.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto', padding: '0.65rem' }}>
                <svg viewBox="0 0 760 206" width="100%" style={{ minWidth: '600px', display: 'block' }}>
                  <rect x="0" y="0" width="760" height="206" rx="8" fill="var(--bg-code)" />

                  {/* Controller */}
                  <rect x="28" y="34" width="228" height="140" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
                  <text x="142" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">CONTROLLER (MCU)</text>
                  <rect x="52" y="74" width="180" height="40" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
                  <text x="142" y="99" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Shift Reg [7..0]</text>
                  <text x="142" y="138" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Drives SCK + CS (n)</text>
                  <text x="142" y="156" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">MSB-first default</text>

                  {/* Target */}
                  <rect x="504" y="34" width="228" height="140" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="2" />
                  <text x="618" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">TARGET (Flash / IMU)</text>
                  <rect x="528" y="74" width="180" height="40" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.4" />
                  <text x="618" y="99" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Shift Reg [7..0]</text>
                  <text x="618" y="138" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">No ACK bit, no framing</text>
                  <text x="618" y="156" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Hi-Z MISO when CS=1</text>

                  {/* MOSI */}
                  <line x1="256" y1="78" x2="494" y2="78" stroke="var(--accent)" strokeWidth="2.4" />
                  <polygon points="494,72 504,78 494,84" fill="var(--accent)" />
                  <text x="380" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">MOSI / COPI (1 bit/clk)</text>

                  {/* MISO */}
                  <line x1="504" y1="108" x2="266" y2="108" stroke="var(--teal)" strokeWidth="2.4" />
                  <polygon points="266,102 256,108 266,114" fill="var(--teal)" />
                  <text x="380" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">MISO / CIPO (1 bit/clk)</text>

                  {/* SCK */}
                  <line x1="256" y1="138" x2="494" y2="138" stroke="var(--warn)" strokeWidth="2" />
                  <polygon points="494,133 504,138 494,143" fill="var(--warn)" />
                  <text x="380" y="131" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">SCK (up to 50+ MHz)</text>

                  {/* CS */}
                  <line x1="256" y1="164" x2="494" y2="164" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="5 3" />
                  <text x="380" y="182" textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--purple)">CS (active-low frame delimiter)</text>
                </svg>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Separate CS vs Daisy-Chain</div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
                    <strong>Separate CS:</strong> 1 GPIO per target — simplest, independent clock speeds per chip,
                    standard PCB layout. <strong>Daisy-Chain:</strong> 1 shared CS with <code>MISO → next MOSI</code>{' '}
                    — saves pins for banks of shift registers/LED drivers, but forces shifting the entire chain length.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Datasheet Tip: CS Setup &amp; Hold</div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Never de-assert <code>CS</code> inside the TXE interrupt — wait until the SPI <code>BSY</code> flag
                    clears so the final clock edge satisfies <code>t_CSH</code> (hold time). Most sensors also demand
                    <code>t_CSS</code> setup time after <code>CS↓</code> before the first <code>SCK</code> edge.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              SPI has zero protocol overhead — no start bits, no addresses on the wire, no ACK bits. That raw simplicity
              is why it runs easily at 25–50 MHz (and 100+ MHz with Dual/Quad/Octal-SPI for execute-in-place NOR flash).
              The price is extra pins: three shared wires plus one dedicated <code>CS</code> line per target.
            </p>
          ),
        },
        {
          id: 'spi-cpol-cpha-matrix',
          title: 'The 2×2 CPOL/CPHA Matrix (Modes 0–3)',
          subtitle: 'One simple shortcut: sample on the RISING edge iff CPOL == CPHA',
          tag: 'Clock Modes',
          takeaway:
            'Modes 0 and 3 sample on the rising edge (CPOL == CPHA); Modes 1 and 2 sample on the falling edge (CPOL != CPHA).',
          visual: (
            <div className="panel-box" style={{ overflowX: 'auto', padding: '0.65rem' }}>
              <svg viewBox="0 0 760 256" width="100%" style={{ minWidth: '620px', display: 'block' }}>
                <rect x="0" y="0" width="760" height="256" rx="8" fill="var(--bg-code)" />
                {[
                  { x: 18, y: 16, mode: 'MODE 0 (CPOL=0, CPHA=0)', idle: 'Idle LOW', edge: 'Sample ↑ (1st)', path: 'M 38 96 L 86 96 L 86 64 L 136 64 L 136 96 L 186 96 L 186 64 L 236 64 L 236 96 L 330 96', sx: [86, 186], color: 'var(--accent)', bg: 'var(--accent-soft)' },
                  { x: 392, y: 16, mode: 'MODE 1 (CPOL=0, CPHA=1)', idle: 'Idle LOW', edge: 'Sample ↓ (2nd)', path: 'M 412 96 L 460 96 L 460 64 L 510 64 L 510 96 L 560 96 L 560 64 L 610 64 L 610 96 L 704 96', sx: [510, 610], color: 'var(--teal)', bg: 'var(--teal-soft)' },
                  { x: 18, y: 134, mode: 'MODE 2 (CPOL=1, CPHA=0)', idle: 'Idle HIGH', edge: 'Sample ↓ (1st)', path: 'M 38 182 L 86 182 L 86 214 L 136 214 L 136 182 L 186 182 L 186 214 L 236 214 L 236 182 L 330 182', sx: [86, 186], color: 'var(--warn)', bg: 'var(--warn-soft)' },
                  { x: 392, y: 134, mode: 'MODE 3 (CPOL=1, CPHA=1)', idle: 'Idle HIGH', edge: 'Sample ↑ (2nd)', path: 'M 412 182 L 460 182 L 460 214 L 510 214 L 510 182 L 560 182 L 560 214 L 610 214 L 610 182 L 704 182', sx: [510, 610], color: 'var(--purple)', bg: 'var(--purple-soft)' },
                ].map((m) => (
                  <g key={m.mode}>
                    <rect x={m.x} y={m.y} width="350" height="106" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
                    <rect x={m.x + 10} y={m.y + 8} width="330" height="24" rx="4" fill={m.bg} />
                    <text x={m.x + 20} y={m.y + 24} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={m.color}>
                      {m.mode}
                    </text>
                    <text x={m.x + 330} y={m.y + 24} textAnchor="end" fontSize="9.5" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      {m.edge}
                    </text>
                    <path d={m.path} fill="none" stroke={m.color} strokeWidth="2.4" />
                    {m.sx.map((px) => (
                      <g key={px}>
                        <line x1={px} y1={m.y + 38} x2={px} y2={m.y + 92} stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 3" />
                        <circle cx={px} cy={m.y + 64} r="3.5" fill="var(--ok)" />
                      </g>
                    ))}
                    <text x={m.x + 332} y={m.y + 94} textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {m.idle}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          ),
          notes: (
            <p>
              Datasheet tip: some vendors never write &ldquo;Mode 0&rdquo; or &ldquo;Mode 3&rdquo; — they only draw a
              timing diagram! Read two things off the picture: (1) where <code>SCK</code> sits while <code>CS</code> is
              high gives you <code>CPOL</code>, and (2) whether data is stable on the <em>first</em> edge after{' '}
              <code>CS</code> drops (<code>CPHA = 0</code>) or the <em>second</em> edge (<code>CPHA = 1</code>). You will
              also get to break and fix all 4 modes live in the interactive lab in Section 5.2.3.
            </p>
          ),
        },
        {
          id: 'spi-throughput-chart',
          title: 'Real-World Serial Bus Throughput (Log₁₀ vs Linear)',
          subtitle: 'Three orders of magnitude separate UART debug consoles from Quad-SPI XIP flash',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Typical Production Data Rate Across Embedded Serial Buses"
              defaultScale="log"
              items={[
                { label: 'UART (115.2 kbps)', sublabel: 'Debug console, GPS', value: 0.1152, displayValue: '0.115 Mbps', tone: 'warn' },
                { label: 'I2C Fast-Mode', sublabel: 'Sensors, PMIC, EEPROM', value: 0.4, displayValue: '0.4 Mbps', tone: 'accent' },
                { label: 'I2C Fast-Mode Plus', sublabel: 'High-cap LED/sensor rails', value: 1, displayValue: '1.0 Mbps', tone: 'accent' },
                { label: 'CAN-FD Data (BRS)', sublabel: 'Automotive ECU payload', value: 5, displayValue: '5.0 Mbps', tone: 'teal' },
                { label: 'SPI (Standard)', sublabel: 'IMU, ADC, display, SD', value: 25, displayValue: '25 Mbps', tone: 'ok' },
                { label: 'Quad-SPI XIP', sublabel: '4-bit SDR @ 50+ MHz (200–400 Mbps)', value: 200, displayValue: '200+ Mbps', tone: 'purple' },
              ]}
              footnote="Log₁₀ scale reveals why switching from I2C to SPI buys a ~60× jump in raw bandwidth — and Quad-SPI executes code directly from external flash."
            />
          ),
          notes: (
            <p>
              Toggle between <strong>Log₁₀</strong> and <strong>Linear</strong> scale. On a linear chart, UART, I2C, and
              even CAN-FD almost disappear next to Quad-SPI — yet I2C and CAN-FD remain ubiquitous because embedded
              engineering optimizes for <em>pin count, wire length, and reliability</em>, not just peak Mbps.
            </p>
          ),
        },
        {
          id: 'spi-check',
          title: 'Quick Check: SPI Clock Mode Rule',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="New MEMS gyroscope datasheet shows: SCK rests HIGH when CS is idle; data changes on falling edges and is sampled on rising edges."
              prompt="Which SPI mode must you configure on the MCU peripheral?"
              options={[
                { id: 'a', label: 'Mode 3 (CPOL = 1, CPHA = 1)', detail: 'Idle HIGH, sample on 2nd (rising) edge' },
                { id: 'b', label: 'Mode 2 (CPOL = 1, CPHA = 0)', detail: 'Idle HIGH, sample on 1st (falling) edge' },
                { id: 'c', label: 'Mode 1 (CPOL = 0, CPHA = 1)', detail: 'Idle LOW, sample on 2nd (falling) edge' },
                { id: 'd', label: 'Mode 0 (CPOL = 0, CPHA = 0)', detail: 'Idle LOW, sample on 1st (rising) edge' },
              ]}
              correctId="a"
              explanation="SCK resting HIGH means CPOL = 1. The first edge after CS falls is therefore a falling edge; since data changes on falling edges and is sampled on rising (the 2nd) edges, CPHA = 1. Together that is Mode 3 — and matches our rule: rising-edge sampling iff CPOL == CPHA."
            />
          ),
          notes: (
            <p>
              Bonus trivia: many SPI peripherals support <em>both</em> Mode 0 and Mode 3 because both sample on the rising
              edge — the only difference is whether the clock idles low or high between transfers.
            </p>
          ),
        },
      ],
    },

    /* ================================================================
       5.1.4 INTERNALS — I2C, CLOCK STRETCHING & 9-PULSE RECOVERY
       ================================================================ */
    {
      id: 'i2c-protocol-recovery',
      number: '5.1.4',
      title: 'I2C Protocol, Clock Stretching & 9-Pulse Bus Recovery',
      depth: 'internals',
      summary:
        'START/STOP/ACK/NACK framing, why busy targets hold SCL low, multi-controller wired-AND arbitration, and the production C routine that unsticks a wedged bus after brownout.',
      terms: ['START/STOP', 'ACK/NACK', 'Clock Stretching', '9-Pulse Recovery', 'Multi-Controller'],
      slides: [
        {
          id: 'i2c-conditions-stretching',
          title: 'I2C Conditions, Clock Stretching & Multi-Controller Arbitration',
          subtitle: 'Every rule follows directly from two open-drain wired-AND wires',
          tag: 'Protocol Mechanics',
          takeaway:
            'SDA may only change while SCL is LOW — except for START (SDA↓ while SCL=1) and STOP (SDA↑ while SCL=1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto', padding: '0.65rem' }}>
                <svg viewBox="0 0 760 206" width="100%" style={{ minWidth: '600px', display: 'block' }}>
                  <rect x="0" y="0" width="760" height="206" rx="8" fill="var(--bg-code)" />
                  <text x="16" y="60" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">SCL</text>
                  <text x="16" y="132" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">SDA</text>

                  {/* SCL waveform: START, data bits, clock stretch, STOP */}
                  <path
                    d="M 64 42 L 138 42 L 138 74 L 182 74 L 182 42 L 222 42 L 222 74 L 266 74 L 266 42 L 306 42 L 306 74 L 468 74 L 468 42 L 516 42 L 516 74 L 560 74 L 560 42 L 732 42"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.4"
                  />
                  {/* SDA waveform */}
                  <path
                    d="M 64 114 L 106 114 L 106 146 L 160 146 L 160 114 L 244 114 L 244 146 L 538 146 L 538 146 L 598 146 L 598 114 L 732 114"
                    fill="none"
                    stroke="var(--teal)"
                    strokeWidth="2.4"
                  />

                  {/* Highlight START */}
                  <rect x="82" y="28" width="48" height="148" rx="4" fill="var(--ok-soft)" fillOpacity="0.45" stroke="var(--ok)" strokeDasharray="3 2" />
                  <text x="106" y="188" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">START</text>

                  {/* Highlight Data/ACK */}
                  <text x="202" y="188" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Data bit</text>

                  {/* Highlight Clock Stretching */}
                  <rect x="306" y="28" width="162" height="148" rx="4" fill="var(--warn-soft)" fillOpacity="0.5" stroke="var(--warn)" strokeDasharray="3 2" />
                  <text x="387" y="188" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">Target stretches SCL=0</text>
                  <text x="387" y="96" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">(busy preparing ACK)</text>

                  {/* Highlight ACK */}
                  <text x="538" y="188" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">ACK=0</text>

                  {/* Highlight STOP */}
                  <rect x="576" y="28" width="48" height="148" rx="4" fill="var(--purple-soft)" fillOpacity="0.45" stroke="var(--purple)" strokeDasharray="3 2" />
                  <text x="600" y="188" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">STOP</text>
                </svg>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">ACK / NACK &amp; Clock Stretching</div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
                    On the <strong>9th clock pulse</strong>, the transmitter releases <code>SDA</code>; the receiver pulls{' '}
                    <code>SDA = 0</code> to <strong>ACK</strong> or leaves it high to <strong>NACK</strong> (end of read
                    or missing address). If a slow target CPU needs time before responding, it holds <code>SCL = 0</code>{' '}
                    to pause the controller — called <strong>clock stretching</strong>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Multi-Controller Arbitration</div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Because both wires are wired-AND, two controllers can start talking at once. Each monitors{' '}
                    <code>SDA</code> while driving it: the first controller that releases <code>SDA</code> (<code>1</code>)
                    but reads <code>0</code> instantly knows another controller won and backs off silently without
                    corrupting a single bit.
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              I2C is a brilliant bit of 1980s engineering from Philips: just two open-drain wires, 7-bit addressing (up to
              112 usable addresses), built-in ACK, flow control via clock stretching, and zero-damage arbitration. Its
              Achilles&rsquo; heel is statefulness: targets have no hardware reset pin, so if the MCU crashes mid-read, a
              target can freeze holding <code>SDA = 0</code> forever!
            </p>
          ),
        },
        {
          id: 'i2c-recovery-code',
          title: 'Production C Code: Bit-Banged 9-Pulse I2C Bus Recovery',
          subtitle: 'Run this at boot BEFORE enabling the hardware I2C peripheral',
          tag: 'Firmware',
          visual: (
            <CodeWalkthrough
              title="Bit-Banged I2C Stuck-SDA Recovery (9 SCL Pulses + STOP)"
              filename="i2c_recovery.c"
              language="c"
              code={I2C_RECOVERY_CODE}
              steps={[
                {
                  title: 'Configure Open-Drain & Probe SDA',
                  lines: [2, 3, 4, 5, 7, 8, 9],
                  tag: 'Init',
                  explanation:
                    'Temporarily switch SCL/SDA from the I2C alternate function to GPIO open-drain outputs. Release SDA (write 1 = high-Z). If SDA reads HIGH immediately, the bus is already healthy — return without toggling anything.',
                },
                {
                  title: 'Generate Up to 9 SCL Clock Pulses',
                  lines: [12, 13, 14, 15, 21],
                  tag: 'Clock Out',
                  explanation:
                    'A target frozen mid-read can have at most 8 data bits (or 1 ACK bit) left to shift. Pulsing SCL at ≤100 kHz advances its internal shift register until it hits the NACK position and releases SDA back to high-Z.',
                },
                {
                  title: 'Respect Clock Stretching With a Timeout',
                  lines: [16, 17, 18, 19, 20],
                  tag: 'Safety',
                  explanation:
                    'Never busy-wait forever on SCL == 0! If a dead chip or solder bridge shorts SCL to GND, the bounded timeout prevents your recovery routine from hanging the bootloader.',
                },
                {
                  title: 'Exit Early Once SDA Releases',
                  lines: [22, 23, 24],
                  tag: 'Early Exit',
                  explanation:
                    'Stop pulsing the moment SDA reads HIGH — avoid clocking the target into a fresh unwanted byte. Even if it took only 3 pulses, you are ready to send STOP.',
                },
                {
                  title: 'Issue Explicit STOP Condition',
                  lines: [28, 29, 30, 31, 32, 33, 34, 35, 37],
                  tag: 'Reset',
                  explanation:
                    'Pull SCL low, pull SDA low, raise SCL high, then raise SDA 0 → 1 while SCL stays HIGH. That legal STOP edge resets every I2C target state machine on the rail, after which firmware re-attaches the hardware I2C peripheral.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Every seasoned embedded lead puts this exact function in their board support package (BSP) right before
              calling <code>HAL_I2C_Init()</code>. A brownout or watchdog reset during an EEPROM or fuel-gauge read is not
              a rare edge case — in the field, it <em>will</em> happen, and without 9-pulse recovery the product appears
              bricked until the user unplugs the battery.
            </p>
          ),
        },
        {
          id: 'i2c-recovery-statetrace',
          title: 'State Trace: Watching a Wedged I2C Target Recover',
          subtitle: 'Step through MCU reset → stuck SDA → 9-pulse clock-out → STOP → idle',
          tag: 'State Machine',
          visual: (
            <StateTrace
              title="I2C Bus Recovery Register & Pin Trace"
              columns={['Signal / State', 'Value', 'Transition']}
              steps={[
                {
                  label: 'Mid-Read Crash',
                  status: 'fault',
                  summary: 'MCU watchdog resets while reading byte 0xA0 (bit 5 = 0). Target keeps driving SDA = 0 waiting for clocks.',
                  state: {
                    'SCL / SDA': '1 (idle) / 0 (STUCK)',
                    'Target Shift Reg': '5 bits remaining',
                    'HW I2C BUSY': '1 (locked out)',
                    'Action': 'Boot runs i2c_recover_bus()',
                  },
                },
                {
                  label: 'Pulse SCL ×4',
                  status: 'normal',
                  summary: 'Firmware bit-bangs 4 open-drain clock pulses; target shifts remaining 0 bits while SDA stays LOW.',
                  state: {
                    'SCL / SDA': 'toggling / 0 (held)',
                    'Target Shift Reg': '1 bit remaining',
                    'HW I2C BUSY': 'detached (GPIO mode)',
                    'Action': 'Continuing loop (i = 3)',
                  },
                },
                {
                  label: 'Pulse SCL ×5',
                  status: 'normal',
                  summary: 'On pulse 5, target finishes shifting byte and enters master-ACK slot, releasing SDA to high-Z (R_p pulls HIGH).',
                  state: {
                    'SCL / SDA': '1 / 1 (RELEASED)',
                    'Target Shift Reg': 'awaiting ACK/NACK',
                    'HW I2C BUSY': 'detached (GPIO mode)',
                    'Action': 'Break out of loop!',
                  },
                },
                {
                  label: 'Issue STOP',
                  status: 'normal',
                  summary: 'Controller pulls SCL=0, SDA=0, raises SCL=1, then releases SDA 0 → 1 while SCL stays HIGH.',
                  state: {
                    'SCL / SDA': '1 / 0 → 1 (STOP)',
                    'Target Shift Reg': 'RESET to IDLE',
                    'HW I2C BUSY': 'detached (GPIO mode)',
                    'Action': 'Every target reset',
                  },
                },
                {
                  label: 'Bus Recovered',
                  status: 'ok',
                  summary: 'Pins return to I2C alternate function; hardware peripheral sees idle bus (BUSY = 0) and resumes normal reads.',
                  state: {
                    'SCL / SDA': '1 / 1 (IDLE)',
                    'Target Shift Reg': 'IDLE (addr match)',
                    'HW I2C BUSY': '0 (ready)',
                    'Action': 'Re-enable HW I2C',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice step 3: you don&rsquo;t even need to finish all 9 pulses if the target releases <code>SDA</code> on
              pulse 5, though you <strong>must</strong> still finish with a legal <code>STOP</code> transition so the
              target doesn&rsquo;t stay parked waiting for a master ACK/NACK.
            </p>
          ),
        },
        {
          id: 'i2c-check',
          title: 'Quick Check: Why a Hardware Reset Cannot Fix a Stuck I2C Bus',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="Watchdog fires while MCU is reading a battery fuel gauge over I2C. On reboot, every HAL_I2C_Mem_Read() returns HAL_BUSY immediately."
              prompt="Why does issuing a normal START command fail, and what fixes it without power-cycling the board?"
              options={[
                { id: 'a', label: 'The MCU internal pull-up resistor burned out during reset' },
                { id: 'b', label: 'Switch the bus temporarily to SPI Mode 0 to flush the line' },
                { id: 'c', label: 'Lower the I2C clock from 400 kHz to 100 kHz' },
                { id: 'd', label: 'The target is holding SDA low waiting for clock edges; bit-bang up to 9 SCL pulses until SDA releases, then send STOP before re-enabling hardware I2C' },
              ]}
              correctId="d"
              explanation="I2C targets have no reset line and retain state across an MCU watchdog reset. If a target was driving a 0 bit when the clock stopped, it holds SDA low forever, so the hardware I2C peripheral detects BUS_BUSY and refuses to issue START. Bit-banging up to 9 SCL pulses clocks out the stalled byte so the target releases SDA, and a STOP condition resets all targets to idle."
            />
          ),
          notes: (
            <p>
              Note: if <em>SCL</em> itself is stuck low permanently (for example, a target brownout latched its FET on or a
              solder bridge formed), software cannot clock out of it — that&rsquo;s when safety-critical boards add a
              load switch or power-cycle rail for the sensor group.
            </p>
          ),
        },
      ],
    },
  ],
};
