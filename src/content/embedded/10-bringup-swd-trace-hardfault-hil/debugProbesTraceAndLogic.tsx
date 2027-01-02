import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
} from '@/primitives';

function DebugTelemetryPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Embedded debug and trace hierarchy comparing SWD/JTAG, SWO/ITM, Segger RTT, ARM ETM instruction trace, and logic analyzer decoding"
    >
      {/* MCU Box */}
      <rect x="20" y="24" width="215" height="176" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="127" y="50" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">ARM Cortex-M Target</text>
      <rect x="38" y="66" width="179" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="127" y="84" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--accent)">Debug Port (SWD / JTAG)</text>
      <rect x="38" y="102" width="179" height="28" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="127" y="120" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--purple)">ITM / DWT Stimulus (SWO)</text>
      <rect x="38" y="138" width="179" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="127" y="156" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ok)">SRAM Ring Buffer (RTT)</text>
      <rect x="38" y="172" width="179" height="20" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="127" y="186" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--warn)">ETM 4-bit Trace Port</text>

      {/* Wires */}
      <line x1="235" y1="80" x2="355" y2="80" stroke="var(--accent)" strokeWidth="2" />
      <line x1="235" y1="116" x2="355" y2="116" stroke="var(--purple)" strokeWidth="2" />
      <line x1="235" y1="152" x2="355" y2="152" stroke="var(--ok)" strokeWidth="2" />
      <line x1="235" y1="182" x2="355" y2="182" stroke="var(--warn)" strokeWidth="2" />

      {/* Probe Box */}
      <rect x="355" y="42" width="180" height="150" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="445" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Debug Probe</text>
      <text x="445" y="88" textAnchor="middle" fontSize="10" fill="var(--text-muted)">J-Link / probe-rs / DAPLink</text>
      <text x="445" y="114" textAnchor="middle" fontSize="10" fill="var(--text)">2 pins: SWDIO + SWCLK</text>
      <text x="445" y="136" textAnchor="middle" fontSize="10" fill="var(--text)">+1 pin: SWO (Manchester)</text>
      <text x="445" y="158" textAnchor="middle" fontSize="10" fill="var(--text)">Polls RTT via background DMA</text>
      <text x="445" y="180" textAnchor="middle" fontSize="10" fill="var(--text)">5 pins: TRACECLK + D0..D3</text>

      {/* Host tools */}
      <line x1="535" y1="116" x2="585" y2="116" stroke="var(--text-muted)" strokeWidth="2" />
      <rect x="585" y="24" width="215" height="176" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="692" y="50" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">Host Developer Tools</text>
      <text x="692" y="82" textAnchor="middle" fontSize="10.5" fill="var(--text)">GDB / LLDB / probe-rs</text>
      <text x="692" y="106" textAnchor="middle" fontSize="10.5" fill="var(--text)">defmt (deferred formatting)</text>
      <text x="692" y="130" textAnchor="middle" fontSize="10.5" fill="var(--text)">Ozone / SystemView Timeline</text>
      <text x="692" y="154" textAnchor="middle" fontSize="10.5" fill="var(--text)">Saleae Logic Analyzer</text>
      <text x="692" y="178" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Zero Heisenberg UART stalls!</text>
    </svg>
  );
}

export const debugProbesTraceAndLogicTopic: Topic = {
  id: 'debug-probes-trace-and-logic',
  number: '10.1',
  title: 'SWD/JTAG Bring-Up, SWO/ITM, Segger RTT, ETM & Logic Analyzers',
  summary:
    'Moving beyond slow printf-over-UART to non-intrusive hardware debugging: 2-pin SWD vs 4-pin JTAG, cycle-accurate ITM/RTT logging, full instruction-level ETM trace, and wire-level SPI/I2C/CAN logic decoding.',
  status: 'ready',
  sections: [
    {
      id: 'emb-10-sec-01',
      number: '10.1.1',
      title: 'SWD/JTAG Bring-Up & Non-Intrusive Logging (SWO/ITM, RTT, ETM)',
      depth: 'concept',
      summary:
        'A plain-English introduction to every pin and telemetry channel on a modern microcontroller debug header.',
      terms: ['SWD', 'JTAG', 'SWO', 'ITM', 'Segger RTT', 'ETM', 'defmt', 'Logic Analyzer'],
      slides: [
        {
          id: 'emb-10-s01',
          title: 'Why printf() Over UART Breaks Real-Time Bugs',
          subtitle: 'Observing firmware at 115,200 baud hides the very race conditions you are hunting',
          tag: 'Motivation & Vocab',
          visual: (
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>The Motivating Problem</div>
                <p style={{ margin: 0, fontSize: '0.91rem', lineHeight: 1.5 }}>
                  Printing a 60-byte log line over 115,200-baud UART takes <strong>5.2 milliseconds</strong>! Inside a
                  1 ms motor control loop or SPI DMA ISR, adding a single <code>printf()</code> destroys your timing
                  and makes the bug vanish (a &quot;Heisenbug&quot;). Modern embedded engineers use hardware debug
                  channels that run <strong>100x–1,000x faster</strong> with near-zero CPU stall.
                </p>
              </div>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>Board Bring-Up Acronyms</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.84rem', lineHeight: 1.55 }}>
                    <li><strong>SWD (Serial Wire Debug):</strong> ARM's 2-pin debug bus (<code>SWDIO</code> + <code>SWCLK</code>) — standard on Cortex-M.</li>
                    <li><strong>JTAG:</strong> Older 4-5 pin IEEE 1149.1 bus; shines for daisy-chaining multiple chips &amp; boundary-scan PCB tests.</li>
                    <li><strong>SWO / ITM:</strong> Single-wire output pin streaming timestamped hardware trace &amp; 32-channel log packets.</li>
                  </ul>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>High-Speed Trace Acronyms</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.84rem', lineHeight: 1.55 }}>
                    <li><strong>Segger RTT (Real-Time Transfer):</strong> Ring buffer in SRAM polled directly by the probe over SWD — works even on Cortex-M0+ with <em>no</em> SWO pin!</li>
                    <li><strong>ETM (Embedded Trace Macrocell):</strong> Streams compressed branch packets out 4 dedicated pins so you can replay <em>every executed instruction</em> backward.</li>
                    <li><strong>defmt:</strong> Rust tool sending compact numeric format IDs + raw args over RTT, decoding strings on the host PC.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how each layer answers a different question during bring-up:
              </p>
              <ul>
                <li>&quot;Is my new PCB alive and powered?&quot; → Check rails, clock, and attach <strong>SWD</strong>.</li>
                <li>&quot;What happened inside this 10 μs ISR?&quot; → Use <strong>RTT</strong> (or <strong>defmt</strong>).</li>
                <li>&quot;Why did the CPU jump into outer space?&quot; → Replay instruction history with <strong>ETM</strong>.</li>
                <li>&quot;Did the sensor actually ACK on the wire?&quot; → Clip on a <strong>Logic Analyzer</strong>.</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'emb-10-s02',
          title: 'The Embedded Debug & Trace Architecture',
          subtitle: 'Every pin on the 10-pin Cortex Debug Header mapped to its host tool',
          tag: 'Architecture Map',
          visual: <DebugTelemetryPipelineSvg />,
          notes: (
            <div>
              <p>
                Always put the standard <strong>10-pin 1.27 mm ARM Cortex Debug connector</strong> (GND, VCC, SWDIO,
                SWCLK, SWO, nRESET) on every prototype PCB — even if the final product leaves the pads unpopulated.
                Those six copper pads save weeks of misery when bringing up a brand-new board revision.
              </p>
            </div>
          ),
        },
        {
          id: 'emb-10-s03',
          title: 'Overhead Comparison: UART vs. SWO vs. RTT vs. ETM',
          subtitle: 'How many microseconds does logging 64 bytes stall your real-time task?',
          tag: 'Metrics',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <MetricChart
                title="CPU Stall Time to Emit a 64-Byte Log Message (Log Scale)"
                defaultScale="log"
                items={[
                  { label: 'Blocking UART (115,200 baud)', sublabel: 'Classic serial printf()', value: 5550, displayValue: '5,550 us', tone: 'danger' },
                  { label: 'SWO / ITM (2 MHz async)', sublabel: 'Hardware stimulus register write', value: 256, displayValue: '256 us', tone: 'warn' },
                  { label: 'Segger RTT (SRAM ring buffer)', sublabel: 'memcpy() into RAM, probe pulls', value: 1.5, displayValue: '1.5 us', tone: 'ok' },
                  { label: 'RTT + defmt (tokenized binary)', sublabel: 'Sends ~8 bytes instead of 64', value: 0.3, displayValue: '0.3 us', tone: 'teal' },
                ]}
                footnote="ETM instruction trace adds 0 CPU cycles of logging code because hardware taps the instruction pipeline directly."
              />
              <Fragment index={1}>
                <Callout kind="production" title="Logic Analyzer Protocol Decoding Checklist">
                  When a brand-new SPI or I2C sensor returns <code>0xFF</code> or <code>0x00</code>, stop staring at C
                  code — clip a logic analyzer (e.g. Saleae / PulseView) onto CLK, MOSI, MISO, CS and verify:{' '}
                  <strong>(1)</strong> Clock polarity/phase (CPOL/CPHA), <strong>(2)</strong> I2C 7-bit vs. 8-bit shifted
                  address, <strong>(3)</strong> Pull-up rise time, and <strong>(4)</strong> Setup/hold margins!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                RTT is ~3,700× faster than blocking UART — and because it only copies bytes into a RAM ring buffer, it
                works seamlessly inside high-frequency ISRs and even during HardFault panic handlers!
              </p>
            </div>
          ),
        },
        {
          id: 'emb-10-s04',
          title: 'Quick Check: Debugging a Microsecond Race Condition',
          subtitle: 'Pick the observability tool that preserves real-time ISR timing',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="An intermittent SPI DMA underrun occurs once every 10 minutes inside a 20 kHz motor control loop (50 us period). You are using a Cortex-M0+ chip with NO SWO or ETM pins. Which logging method lets you capture events without stalling the loop?"
              options={[
                { id: 'a', label: 'Blocking snprintf() + UART TX at 115,200 baud inside the ISR' },
                { id: 'b', label: 'Segger RTT (or Rust defmt over RTT) writing compact records into an SRAM ring buffer' },
                { id: 'c', label: 'Enabling hardware breakpoints that halt the CPU on every SPI transfer' },
                { id: 'd', label: 'Adding a 10 ms software delay loop after each sensor sample' },
              ]}
              correctId="b"
              explanation="Cortex-M0+ lacks SWO/ITM and ETM, and blocking UART takes milliseconds per line. Segger RTT copies a few bytes into an SRAM ring buffer in ~1 us while the SWD probe reads it asynchronously in the background."
            />
          ),
          notes: (
            <div>
              <p>
                <strong>2024–2026 ecosystem note:</strong> Rust's open-source <code>probe-rs</code> toolchain supports
                flashing, RTT streaming, <code>defmt</code> decoding, and GDB/DAP debugging across hundreds of STM32,
                nRF, RP2040/RP2350, and ESP32 chips in a single fast CLI binary.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
