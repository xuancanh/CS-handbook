import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function PowerModesLadderSvg() {
  return (
    <svg
      viewBox="0 0 820 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="MCU power mode ladder from Run to Sleep, Deep-Sleep STOP2, and Shutdown showing current and wake latency trade-offs"
    >
      {[
        { x: 20, w: 182, h: 170, y: 24, title: 'RUN (Active)', current: '4 - 15 mA', wake: '0 us', keep: 'CPU + PLL + Peripherals', color: 'var(--danger)', bg: 'var(--danger-soft)' },
        { x: 220, w: 182, h: 140, y: 54, title: 'SLEEP (WFI)', current: '0.5 - 2 mA', wake: '< 1 us', keep: 'CPU gated, clocks & RAM ON', color: 'var(--warn)', bg: 'var(--warn-soft)' },
        { x: 420, w: 182, h: 112, y: 82, title: 'DEEP-SLEEP / STOP2', current: '1 - 4 uA', wake: '5 - 50 us', keep: 'PLL OFF, SRAM + RTC ON', color: 'var(--accent)', bg: 'var(--accent-soft)' },
        { x: 620, w: 180, h: 86, y: 108, title: 'SHUTDOWN / STANDBY', current: '0.1 - 0.5 uA', wake: '1 - 5 ms', keep: 'RAM OFF, Wake via Reset/RTC', color: 'var(--ok)', bg: 'var(--ok-soft)' },
      ].map((m) => (
        <g key={m.title}>
          <rect x={m.x} y={m.y} width={m.w} height={m.h} rx="8" fill={m.bg} stroke={m.color} strokeWidth="1.5" />
          <text x={m.x + m.w / 2} y={m.y + 24} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={m.color}>
            {m.title}
          </text>
          <text x={m.x + m.w / 2} y={m.y + 46} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
            {m.current}
          </text>
          <text x={m.x + m.w / 2} y={m.y + 66} textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
            Wake: {m.wake}
          </text>
          <text x={m.x + m.w / 2} y={m.y + 82} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
            {m.keep}
          </text>
        </g>
      ))}
      <text x="410" y="218" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Trade-off: Each step right cuts leakage 10x-100x but takes longer to restore clocks, regulators, and state.
      </text>
    </svg>
  );
}

export const powerModesAndCoulombBudgetsTopic: Topic = {
  id: 'power-modes-and-coulomb-budgets',
  number: '7.1',
  title: 'Low-Power Modes, RTC Wakeups, BOD & Battery Coulomb Budgets',
  summary:
    'Choosing between Sleep, Deep-Sleep, and Shutdown, wiring leak-free GPIO states, keeping brown-out detectors safe during RF spikes, and calculating multi-year coin-cell lifetimes by hand.',
  status: 'ready',
  sections: [
    {
      id: 'emb-07-sec-01',
      number: '7.1.1',
      title: 'Sleep, Deep-Sleep, Shutdown, RTC & Brown-Out Protection',
      depth: 'concept',
      summary:
        'A plain-English introduction to microcontroller power domains, voltage sag, and leakage currents.',
      terms: ['Sleep', 'STOP2', 'Shutdown', 'RTC', 'BOD', 'PDR', 'Coulomb Budget'],
      slides: [
        {
          id: 'emb-07-s01',
          title: 'How One Coin Cell Powers a Sensor for 5 Years',
          subtitle: 'Every milliamps-per-second you spend awake steals days of field lifetime',
          tag: 'Motivation & Vocab',
          visual: (
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>The Motivating Problem</div>
                <p style={{ margin: 0, fontSize: '0.91rem', lineHeight: 1.5 }}>
                  A standard CR2032 coin cell holds only <strong>220 mAh</strong> of charge. If a wireless door sensor
                  draws just <strong>1 mA</strong> continuously, it dies in <strong>9 days</strong>. To survive{' '}
                  <strong>5 years</strong>, its <em>average</em> current must stay below <strong>4.3 μA</strong> — less
                  than one thousandth of active CPU current!
                </p>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Core Power Terms</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    <li><strong>Duty Cycle:</strong> Fraction of time the chip spends awake vs. asleep.</li>
                    <li><strong>Coulomb (C) / μC:</strong> Charge unit. <code>1 mA × 1 ms = 1 μC</code>; <code>1 mAh = 3.6 C</code>.</li>
                    <li><strong>RTC (Real-Time Clock):</strong> Ultra-low-power 32.768 kHz timer that stays alive during Deep-Sleep.</li>
                  </ul>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Protection Acronyms</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.85rem', lineHeight: 1.55 }}>
                    <li><strong>BOD (Brown-Out Detector):</strong> Analog comparator that holds the MCU in reset if supply voltage sags below V_min.</li>
                    <li><strong>ESR (Equivalent Series Resistance):</strong> Internal battery resistance (CR2032 ≈ 10–30 Ω) causing voltage droop during TX bursts.</li>
                    <li><strong>SRAM Retention:</strong> Keeping flip-flops powered in sleep so the chip resumes without rebooting.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Two equations make battery math effortless: <code>1 mA × 1 ms = 1 μC</code> and{' '}
                <code>1 μA × 1 s = 1 μC</code>. That means you can add sleep current and active bursts directly in
                microcoulombs without ever juggling messy decimal zeros!
              </p>
              <p>
                Always include <strong>Brown-Out Detection (BOD)</strong> in your design checklist. A dying CR2032 can
                sag from 3.0 V to 1.7 V during a radio transmit pulse, corrupting flash writes or locking the CPU in a
                zombie state unless BOD forces a clean reset.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-07-s02',
          title: 'The Four-Rung Microcontroller Power Ladder',
          subtitle: 'Balancing wake-up latency, SRAM retention, and static leakage current',
          tag: 'Visual Intuition',
          visual: <PowerModesLadderSvg />,
          notes: (
            <div>
              <p>
                Think of power modes like putting a workshop to bed:
              </p>
              <ul>
                <li><strong>Sleep (WFI):</strong> Turn off the CPU clock between interrupts; instant wake (&lt;1 μs).</li>
                <li>
                  <strong>Deep-Sleep / STOP2:</strong> Kill high-speed oscillators and power down peripherals, keeping
                  only SRAM and the 32 kHz RTC alive. Most BLE/Thread battery nodes live here 99.8% of the time.
                </li>
                <li>
                  <strong>Shutdown / Standby:</strong> Cut power to SRAM too. You wake via a cold reset (~1–5 ms) and
                  only keep a few backup registers alive. Ideal for devices that wake once an hour or day.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'emb-07-s03',
          title: 'Worked Example: Hand-Calculating a CR2032 Lifetime',
          subtitle: 'Add active burst charge + sleep charge per 10-second cycle, then divide usable cell capacity',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>Sensor Cycle (T = 10 s, CR2032 = 220 mAh, 85% Derated = 187 mAh)</div>
                <p style={{ margin: 0, fontSize: '0.85rem' }}>
                  Every <strong>10 seconds</strong>: CPU wakes for <strong>2 ms @ 4 mA</strong>, BLE radio sends for{' '}
                  <strong>2 ms @ 6 mA</strong>, then sleeps for <strong>9.996 s @ 2.5 μA</strong> (including BOD).
                </p>
              </div>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Step-by-Step Charge Sum</div>
                  <div className="mono" style={{ fontSize: '0.82rem', lineHeight: 1.75 }}>
                    Q_cpu   = 4 mA × 2 ms       =  8.0 μC<br />
                    Q_radio = 6 mA × 2 ms       = 12.0 μC<br />
                    Q_sleep = 2.5 μA × 9.996 s  = 25.0 μC<br />
                    Q_total = 8.0 + 12.0 + 25.0 = <strong>45.0 μC / cycle</strong><br />
                    I_avg   = 45.0 μC / 10 s    = <strong>4.50 μA</strong>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Lifetime Estimate</div>
                  <MathFormula tex="t_{\text{life}} = \frac{187\,000\;\mu\text{Ah}}{4.50\;\mu\text{A}} = 41\,556\;\text{h} \approx \mathbf{4.74\;\text{years}}" display />
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-muted)' }}>
                    Notice <strong>55%</strong> of the total charge is spent <em>sleeping</em>! Cutting sleep leakage
                    from 2.5 μA to 1.0 μA gains 1.6 extra years — far more than optimizing the 2 ms radio burst.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                That worked result surprises almost every beginner: once a device sleeps 99.9% of the time,{' '}
                <strong>microamps in sleep dominate milliamps awake</strong>. Always measure the <em>actual</em> PCB
                with a Nordic PPK2 or Qoitech Otii Arc — one floating GPIO pin or forgotten pull-up resistor can silently
                burn 150 μA and destroy your 5-year budget overnight.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-07-s04',
          title: 'Formal Coulomb Budget & ESR Voltage Sag Bound',
          subtitle: 'Accounting for self-discharge, temperature derating, and capacitor buffering',
          tag: 'Formal Model',
          visual: (
            <Derivation
              title="Real-World Battery Lifetime & Decoupling Capacitor Sizing"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Cycle Average Current',
                  tex: 'I_{\\text{avg}} = \\frac{\\sum_k I_k \\cdot t_k + I_{\\text{sleep}} \\cdot t_{\\text{sleep}}}{T} + I_{\\text{self}}',
                  note: 'Include each active phase (I_k, t_k), sleep current plus BOD (I_sleep), and battery self-discharge (I_self, ~1-2%/yr for lithium).',
                },
                {
                  label: 'Derated Lifetime',
                  tex: 'L_{\\text{hours}} = \\frac{\\eta(T_{\\text{amb}}, I_{\\text{pk}}) \\cdot C_{\\text{nom}}}{I_{\\text{avg}}}',
                  note: 'Derating factor eta (typically 0.70-0.85) accounts for cold temperatures and early BOD cutoff under peak pulse current I_pk.',
                },
                {
                  label: 'Bulk Capacitor for TX Current Spikes',
                  tex: 'C_{\\text{bulk}} \\ge \\frac{I_{\\text{TX}} \\cdot \\Delta t}{\\Delta V_{\\text{max}}}',
                  note: 'Example: a 15 mA, 2 ms BLE pulse with max 0.15 V droop needs C >= 200 uF (or 47-100 uF ceramic/tantalum if cell supplies part of I_TX).',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                A bulk storage capacitor next to the coin cell absorbs the sharp 15 mA TX spike so the CR2032's internal
                ESR doesn't drag <code>VDD</code> below the Brown-Out Detector trip point (typically 1.8 V–2.0 V).
              </p>
            </div>
          ),
        },
        {
          id: 'emb-07-s05',
          title: 'Pre-Sleep Hygiene: Pin Leakage & Power Sequence',
          subtitle: 'Stepping safely into Deep-Sleep without back-powering sensors through GPIO pins',
          tag: 'Internals',
          visual: (
            <StateTrace
              title="Safe Deep-Sleep Entry & Exit Checklist"
              columns={['Subsystem', 'State', 'Status']}
              steps={[
                {
                  label: 'Flush peripherals',
                  summary: 'Wait for UART TC / SPI BSY flags and disable DMA streams.',
                  status: 'normal',
                  state: {
                    UART_DMA: 'flushing TX buffer',
                    Sensor_Rail: 'ON (3.0 V)',
                    Unused_GPIOs: 'mixed input',
                    BOD_State: 'active (2.0 V)',
                  },
                },
                {
                  label: 'Avoid back-powering',
                  summary: 'Switch I2C/SPI pins to analog Hi-Z before cutting external sensor rail.',
                  status: 'ok',
                  state: {
                    UART_DMA: 'disabled',
                    Sensor_Rail: 'OFF (load switch open)',
                    Unused_GPIOs: 'Analog Hi-Z (zero shoot-through)',
                    BOD_State: 'low-power mode (0.8 uA)',
                  },
                },
                {
                  label: 'Enter STOP2 + Wake',
                  summary: 'Execute WFI; on RTC alarm re-enable PLL and confirm VDD > 2.2 V before flash write.',
                  status: 'ok',
                  state: {
                    UART_DMA: 're-initialized post-PLL',
                    Sensor_Rail: 'ON + 2 ms settle',
                    Unused_GPIOs: 'restored alt-func',
                    BOD_State: 'active (2.0 V)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                <strong>Classic PCB trap:</strong> if you cut a sensor's VCC rail with a load switch but leave a GPIO
                output driven HIGH (3.0 V) connected to the sensor's SPI CS pin, current leaks right through the
                sensor's internal ESD protection diode and keeps it zombie-powered at 200+ μA! Always tri-state or drive
                pins LOW before opening a load switch.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-07-s06',
          title: 'Quick Check: Finding Mysterious Sleep Drain',
          subtitle: 'Diagnose why a coin-cell prototype draws 85 μA instead of 3 μA',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="Your STM32U5 board is rated for 2.2 uA in STOP2 sleep, yet on the bench your ammeter reads 85 uA with the radio off and RTC running. Which mistake is MOST likely causing the extra ~83 uA?"
              options={[
                { id: 'a', label: 'A floating digital input pin or energized SWD debug pull-up leaking inside the pad buffer' },
                { id: 'b', label: 'The CR2032 battery is missing a 32-bit CRC checksum' },
                { id: 'c', label: 'The compiler used -O2 instead of -O0' },
                { id: 'd', label: 'SRAM retention only works when SPI clock is 16 MHz' },
              ]}
              correctId="a"
              explanation="Floating CMOS input buffers hover near VDD/2, causing both P- and N-channel transistors to conduct shoot-through current (tens to hundreds of uA per pin). Unused pins must be set to Analog Hi-Z."
            />
          ),
          notes: (
            <div>
              <p>
                On real bring-up benches, floating inputs, left-attached SWD debuggers, and un-tri-stated external
                pull-ups account for over 80% of &quot;mystery sleep current&quot; bugs.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
