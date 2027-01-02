import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

const VOCAB_ITEMS: Array<{ term: string; def: string }> = [
  { term: 'HSE', def: 'High-Speed External crystal oscillator (4–25 MHz quartz/MEMS). Accurate enough for USB, CAN, and UART.' },
  { term: 'HSI', def: 'High-Speed Internal RC oscillator (~16 MHz on-chip). Boots in microseconds, zero BOM cost, drifts ~±1%.' },
  { term: 'LSE / LSI', def: 'Low-Speed External (32.768 kHz watch crystal for RTC) vs. internal ~32 kHz RC (watchdog & wake-up timer).' },
  { term: 'PLL', def: 'Phase-Locked Loop: multiplies a slow reference clock into a fast, phase-aligned system clock.' },
  { term: 'VCO', def: 'Voltage-Controlled Oscillator inside the PLL; oscillates in a strict window (e.g. 100–432 MHz) before division.' },
  { term: 'M / N / P / Q', def: 'PLL dividers: ÷M scales input to 1–2 MHz, ×N sets VCO freq, ÷P feeds SYSCLK, ÷Q feeds 48 MHz USB/SDIO.' },
  { term: 'Prescaler', def: 'Integer hardware divider (÷1, ÷2, ÷4…) stepping a fast bus clock down for slower peripherals or timers.' },
  { term: 'Clock Gating', def: 'Disconnecting a peripheral’s clock signal at reset so idle flip-flops consume near-zero dynamic power.' },
  { term: 'ppm Drift', def: 'Parts-per-million frequency error over temperature/aging (100 ppm = 0.01% ≈ 8.6 s/day).' },
  { term: 'Jitter', def: 'Cycle-to-cycle edge timing uncertainty (ps–ns). Destroys SNR in high-speed ADCs and serial PHYs.' },
];

export const clocksPllsAndTimersTopic: Topic = {
  id: 'clocks-plls-and-timers',
  number: '3.1',
  title: 'Clocks, PLLs, Timers & Dead-Time PWM',
  summary:
    'From booting on a sleepy internal RC oscillator to synthesizing 168 MHz via a PLL, generating shoot-through-free complementary motor PWM, and capturing microsecond pulses with zero CPU polling.',
  status: 'ready',
  sections: [
    /* ================================================================
       SECTION 3.1.1 — Oscillators, Clock Trees & PLLs
       ================================================================ */
    {
      id: 'oscillators-clock-trees-plls',
      number: '3.1.1',
      title: 'Oscillators, Clock Trees & PLLs',
      depth: 'concept',
      summary:
        'Why MCUs boot slowly on an internal RC clock, how clock trees distribute and gate frequencies across buses, and how to calculate every PLL divider by hand.',
      terms: [
        'HSE',
        'HSI',
        'LSE',
        'LSI',
        'PLL',
        'VCO',
        'Prescaler',
        'Clock Gating',
        'Flash Wait States',
        'ppm Drift',
        'Jitter',
      ],
      slides: [
        {
          id: 'clk-s1-why-16mhz',
          title: 'Why Does a 168 MHz MCU Boot at 16 MHz?',
          subtitle: 'Safe reset defaults, power gating, and your clock-tree vocabulary primer',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Every MCU boots from a slow, self-contained internal RC clock with peripheral clocks gated OFF so silicon starts safely regardless of external crystal health or supply ramp.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Boot Reality Check</div>
                    <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.55, color: 'var(--text)' }}>
                      You bought a <strong>168 MHz Cortex-M4</strong>, flashed <code>main()</code>, and toggled a GPIO — why is it running <strong>10.5× slower</strong> at 16 MHz, and why do writes to <code>USART2</code> vanish into thin air?
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Two Hardware Survival Rules</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                      <li><strong>External crystals take milliseconds to start</strong> and can fail to solder or crack in the field — so reset picks the internal 16 MHz RC (<code>HSI</code>).</li>
                      <li><strong>Dynamic power scales with frequency</strong> — so every peripheral clock starts <strong>gated OFF</strong> until your firmware enables its RCC bit.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">On-Canvas Vocabulary Primer (Read Once, Reuse Everywhere)</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem 1rem' }}>
                    {VOCAB_ITEMS.map((item) => (
                      <div key={item.term} style={{ minWidth: 0, fontSize: '0.8rem', lineHeight: 1.4 }}>
                        <strong className="mono" style={{ color: 'var(--accent)' }}>{item.term}:</strong>{' '}
                        <span style={{ color: 'var(--text-secondary)' }}>{item.def}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of an MCU clock tree like a city’s power grid. When a neighborhood wakes up from a blackout, you do not instantaneously slam every factory, subway line, and stadium online at peak voltage — you turn on the backup generator first, confirm stability, spin up the main turbine, and only flip individual district breakers as needed.
              </p>
              <p>
                In silicon, <strong>HSI</strong> is that reliable backup generator: it is built entirely from on-chip resistors and capacitors, so it oscillates within a few microseconds even with no external crystal populated. Once your startup code confirms the supply voltage and configures Flash wait states, it starts the quartz <strong>HSE</strong>, locks the <strong>PLL</strong>, and flips clock gates on only for the timers, UARTs, and ADCs your application uses.
              </p>
            </div>
          ),
        },
        {
          id: 'clk-s2-tree-svg',
          title: 'Anatomy of an MCU Clock Tree & PLL',
          subtitle: 'From raw oscillator to SYSCLK, bus prescalers, clock gates, and the timer ×2 rule',
          tag: 'Architecture',
          takeaway:
            'When an APB prescaler is greater than ÷1, STM32-family hardware automatically multiplies the attached timer clock by ×2 so PWM resolution stays high even on a slower register bus.',
          visual: (
            <div className="panel-box" style={{ padding: '0.85rem' }}>
              <svg viewBox="0 0 860 280" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Complete MCU clock tree with PLL, prescalers, clock gates, and timer x2 multiplier">
                <defs>
                  <marker id="ct-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
                  </marker>
                </defs>

                {/* Sources */}
                <rect x="8" y="42" width="124" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="70" y="65" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">HSE Crystal</text>
                <text x="70" y="83" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">4–25 MHz (±20 ppm)</text>

                <rect x="8" y="132" width="124" height="58" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
                <text x="70" y="155" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">HSI RC</text>
                <text x="70" y="173" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">16 MHz (±1% boot)</text>

                {/* MUX */}
                <rect x="150" y="86" width="54" height="62" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="177" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">PLL</text>
                <text x="177" y="130" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">MUX</text>

                <path d="M 132 71 L 140 71 L 140 104 L 148 104" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#ct-arrow)" />
                <path d="M 132 161 L 140 161 L 140 130 L 148 130" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#ct-arrow)" />

                {/* PLL Dashed Enclosure */}
                <rect x="220" y="32" width="290" height="170" rx="12" fill="none" stroke="var(--purple)" strokeWidth="1.5" strokeDasharray="6 4" />
                <text x="365" y="50" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">MAIN PLL SYNTHESIZER</text>

                {/* /M */}
                <line x1="204" y1="117" x2="230" y2="117" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#ct-arrow)" />
                <rect x="232" y="88" width="66" height="58" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
                <text x="265" y="113" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">÷ M</text>
                <text x="265" y="131" textAnchor="middle" fontSize="9" fill="var(--text-muted)">1–2 MHz</text>

                {/* PFD / VCO xN */}
                <line x1="298" y1="117" x2="318" y2="117" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#ct-arrow)" />
                <rect x="320" y="78" width="96" height="78" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
                <text x="368" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">PFD + VCO</text>
                <text x="368" y="121" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--purple)">× N</text>
                <text x="368" y="139" textAnchor="middle" fontSize="9" fill="var(--text-muted)">100–432 MHz</text>

                {/* /P and /Q */}
                <path d="M 416 117 L 428 117 L 428 92 L 438 92" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#ct-arrow)" />
                <path d="M 416 117 L 428 117 L 428 158 L 438 158" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#ct-arrow)" />

                <rect x="440" y="66" width="58" height="50" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
                <text x="469" y="89" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">÷ P</text>
                <text x="469" y="105" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">2,4,6,8</text>

                <rect x="440" y="133" width="58" height="50" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
                <text x="469" y="156" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">÷ Q</text>
                <text x="469" y="172" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">48 MHz</text>

                {/* USB/SDIO */}
                <line x1="498" y1="158" x2="534" y2="158" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#ct-arrow)" />
                <rect x="536" y="136" width="96" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.3" />
                <text x="584" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">USB / SDIO</text>
                <text x="584" y="171" textAnchor="middle" fontSize="9" fill="var(--text-muted)">RNG (≤48 MHz)</text>

                {/* SYSCLK -> AHB */}
                <line x1="498" y1="92" x2="534" y2="92" stroke="var(--text-muted)" strokeWidth="2" markerEnd="url(#ct-arrow)" />
                <rect x="536" y="62" width="102" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
                <text x="587" y="84" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--ok)">SYSCLK</text>
                <text x="587" y="100" textAnchor="middle" fontSize="9.5" fill="var(--text)">AHB ÷1..512</text>
                <text x="587" y="113" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">CPU, DMA, RAM</text>

                {/* Bus Branches */}
                <path d="M 638 92 L 660 92 L 660 54 L 680 54" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#ct-arrow)" />
                <path d="M 638 92 L 660 92 L 660 156 L 680 156" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#ct-arrow)" />

                {/* APB2 + Gate + TIM x2 */}
                <rect x="682" y="18" width="164" height="74" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="764" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">APB2 Prescaler (≤84 MHz)</text>
                <text x="764" y="56" textAnchor="middle" fontSize="9.5" fill="var(--text)">SPI1 · USART1 · ADC · Gate</text>
                <text x="764" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">If APB2≠÷1: TIM×2 rule</text>

                {/* APB1 + Gate + TIM x2 */}
                <rect x="682" y="118" width="164" height="74" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
                <text x="764" y="139" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">APB1 Prescaler (≤42 MHz)</text>
                <text x="764" y="156" textAnchor="middle" fontSize="9.5" fill="var(--text)">I2C · CAN · USART2 · Gate</text>
                <text x="764" y="176" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">If APB1≠÷1: TIM×2 rule</text>

                {/* LSE/LSI footer strip */}
                <rect x="14" y="218" width="832" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
                <text x="34" y="240" fontSize="10.5" fontWeight="700" fill="var(--text)">Always-On Low-Speed Domain:</text>
                <text x="232" y="240" fontSize="10" fill="var(--text-secondary)">LSE 32.768 kHz → RTC calendar (battery backup)</text>
                <text x="530" y="240" fontSize="10" fill="var(--text-secondary)">LSI ~32 kHz → Independent Watchdog (IWDG)</text>
                <text x="34" y="256" fontSize="9.3" fill="var(--text-muted)">Clock Gate = AND gate inside RCC: clearing ENR bit freezes peripheral flip-flops cleanly, slashing dynamic power.</text>
              </svg>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk the clock tree left-to-right. First, choose a reference source: <code>HSE</code> gives tight ±20 ppm accuracy for USB and serial protocols, while <code>HSI</code> is always ready at boot. Notice the multiplexer can also bypass the PLL entirely if you want low-power slow operation.
              </p>
              <p>
                Inside the dashed purple box, the <strong>phase-frequency detector (PFD)</strong> compares the divided reference (<code>÷M</code>, kept between 1–2 MHz for low jitter and fast lock) against the divided feedback from the <strong>VCO</strong> (<code>÷N</code>). Negative feedback forces <code>f_VCO = (f_in / M) × N</code>. Then <code>÷P</code> produces the high-speed CPU clock, and <code>÷Q</code> separately feeds 48 MHz USB/SDIO.
              </p>
              <p>
                Finally, watch out for the classic embedded interview trap: <strong>the timer ×2 multiplier rule</strong>. If <code>APB1</code> is divided by 4 (say 168 / 4 = 42 MHz), timers attached to APB1 receive <code>2 × 42 = 84 MHz</code>, not 42 MHz! Always verify your datasheet’s clock-tree diagram before computing timer <code>ARR</code> values.
              </p>
            </div>
          ),
        },
        {
          id: 'clk-s3-worked-f4',
          title: 'Worked Hand Calculation: STM32F4 at 168 MHz',
          subtitle: 'Every PLL divider, bus clock, timer clock, and the mandatory Flash wait-state order',
          tag: 'Worked Example',
          fragments: 3,
          takeaway:
            'Always increase Flash wait states BEFORE raising SYSCLK above the Flash access limit — reversing the order crashes the CPU on the very next instruction fetch.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Step 1 — Synthesize SYSCLK &amp; USB Clock (HSE = 8 MHz)</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.82rem' }}>
                    <div style={{ background: 'var(--bg-subtle)', padding: '0.55rem 0.65rem', borderRadius: 6, border: '1px solid var(--border)' }}>
                      <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>M = 8 (1–2 MHz)</div>
                      <MathFormula tex="f_{\text{VCO\_in}} = \frac{8}{8} = 1\text{ MHz}" display />
                    </div>
                    <div style={{ background: 'var(--purple-soft)', padding: '0.55rem 0.65rem', borderRadius: 6, border: '1px solid var(--purple-border)' }}>
                      <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--purple)' }}>N = 336 (100–432)</div>
                      <MathFormula tex="f_{\text{VCO}} = 1 \times 336 = 336\text{ MHz}" display />
                    </div>
                    <div style={{ background: 'var(--ok-soft)', padding: '0.55rem 0.65rem', borderRadius: 6, border: '1px solid var(--ok-border)' }}>
                      <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ok)' }}>P = 2 (≤168 MHz)</div>
                      <MathFormula tex="f_{\text{SYS}} = \frac{336}{2} = 168\text{ MHz}" display />
                    </div>
                    <div style={{ background: 'var(--teal-soft)', padding: '0.55rem 0.65rem', borderRadius: 6, border: '1px solid var(--teal-border)' }}>
                      <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--teal)' }}>Q = 7 (USB spec)</div>
                      <MathFormula tex="f_{\text{USB}} = \frac{336}{7} = 48\text{ MHz}" display />
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Step 2 — Derive Bus &amp; Timer Clocks</div>
                  <div className="kv-list" style={{ fontSize: '0.84rem' }}>
                    <div className="kv-row">
                      <span><strong>AHB (HCLK)</strong> = SYSCLK ÷ 1</span>
                      <span className="mono" style={{ color: 'var(--ok)' }}>168 MHz (max 168 MHz)</span>
                    </div>
                    <div className="kv-row">
                      <span><strong>APB1 (PCLK1)</strong> = AHB ÷ 4</span>
                      <span className="mono" style={{ color: 'var(--accent)' }}>42 MHz (max 42 MHz) → TIMx = <strong>84 MHz (×2!)</strong></span>
                    </div>
                    <div className="kv-row">
                      <span><strong>APB2 (PCLK2)</strong> = AHB ÷ 2</span>
                      <span className="mono" style={{ color: 'var(--accent)' }}>84 MHz (max 84 MHz) → TIM1/8 = <strong>168 MHz (×2!)</strong></span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3}>
                <Callout kind="invariant" title="Mandatory Flash Wait-State Ordering Rule">
                  Embedded NOR Flash only responds at ~30 MHz per access. At <strong>168 MHz (2.7–3.6 V)</strong>, you must set <code>FLASH-&gt;ACR |= FLASH_ACR_LATENCY_5WS</code> (5 wait states, plus prefetch &amp; ART cache) <strong>BEFORE</strong> writing the <code>RCC_CFGR_SW_PLL</code> switch bit. Flipping <code>SYSCLK</code> first causes the CPU to fetch corrupted opcodes and immediately HardFault.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly <code>336 MHz</code> satisfies every constraint at once: divided by <code>P = 2</code> it hits the exact 168 MHz ceiling, and divided by <code>Q = 7</code> it hits the exact 48.000 MHz required by full-speed USB. That is why 336 is the magic number you see inside nearly every STM32F407 startup file!
              </p>
              <p>
                When switching <em>down</em> in frequency (e.g. entering a low-power mode), reverse the sequence: lower <code>SYSCLK</code> first, wait until the hardware status bits confirm the switch, and only then decrease Flash wait states.
              </p>
            </div>
          ),
        },
        {
          id: 'clk-s4-check',
          title: 'Quick Check: PLL & Flash Sequencing',
          subtitle: 'Predict what happens when switching SYSCLK on bring-up',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="STM32F4 @ V_DD = 3.3 V. HSE = 8 MHz, M = 8, N = 336, P = 2, APB1 = ÷4. Flash ACR is still at reset default (0 wait states)."
              prompt="Which statement is TRUE right after you switch RCC->CFGR.SW to select the PLL?"
              options={[
                {
                  id: 'a',
                  label: 'TIM2 on APB1 runs at 42 MHz because APB1 is divided by 4.',
                  detail: 'Ignores the automatic timer multiplier.',
                },
                {
                  id: 'b',
                  label: 'The CPU risks fetching garbage instructions and HardFaulting because 0 WS cannot serve 168 MHz Flash reads.',
                  detail: 'Wait states must be raised to 5 WS before switching SYSCLK.',
                },
                {
                  id: 'c',
                  label: 'PLL automatically clamps SYSCLK to 30 MHz until Flash LATENCY is updated.',
                  detail: 'Hardware does not auto-throttle SYSCLK for Flash latency.',
                },
                {
                  id: 'd',
                  label: 'APB1 overflows because 168 / 4 = 42 MHz exceeds the 42 MHz spec.',
                  detail: '42 MHz is strictly within the ≤42 MHz limit.',
                },
              ]}
              correctId="b"
              explanation="At 3.3 V, 168 MHz requires 5 Flash wait states (LATENCY_5WS) configured BEFORE switching SYSCLK to the PLL. With 0 WS, instruction fetches complete before the Flash sense amplifiers settle, returning corrupted opcodes. Also note TIM2 on APB1 runs at 84 MHz (2 × 42 MHz) because APB1 ≠ ÷1."
            />
          ),
          notes: (
            <div>
              <p>
                This is one of the most common bare-metal bring-up bugs: the code compiles cleanly, the debugger connects, the PLL locks, and the very line switching <code>SYSCLK</code> to PLL drops the core into a HardFault (or a silent lockup). Always audit the ordering: voltage scale → Flash latency → PLL lock → bus prescalers → clock switch.
              </p>
            </div>
          ),
        },
      ],
    },

    /* ================================================================
       SECTION 3.1.2 — Hardware Timers, PWM & Dead-Time
       ================================================================ */
    {
      id: 'timers-input-capture-pwm-deadtime',
      number: '3.1.2',
      title: 'Hardware Timers: Input Capture, Output Compare & Dead-Time PWM',
      depth: 'mechanism',
      summary:
        'Inside a general/advanced-control timer, hand-calculating 20 kHz motor PWM resolution, protecting H-bridges with TIMx_BDTR dead-time, and measuring pulse periods without CPU polling.',
      terms: [
        'PSC',
        'ARR',
        'CNT',
        'CCR',
        'BDTR',
        'Dead-Time',
        'Shoot-Through',
        'Center-Aligned PWM',
        'Input Capture',
        'Wrap-Around',
      ],
      slides: [
        {
          id: 'tim-s1-block-diagram',
          title: 'Inside an Advanced-Control Timer',
          subtitle: 'From f_clk through PSC, CNT, ARR, CCR comparator, and BDTR to complementary pins',
          tag: 'Block Diagram',
          takeaway:
            'A hardware timer generates jitter-free PWM and timestamps input edges entirely in silicon — the CPU only writes integer setpoints into ARR and CCR.',
          visual: (
            <div className="panel-box" style={{ padding: '0.85rem' }}>
              <svg viewBox="0 0 860 225" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Hardware timer block diagram showing PSC, CNT, ARR, CCR, BDTR dead-time generator, and CH1/CH1N outputs">
                <defs>
                  <marker id="tm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
                  </marker>
                </defs>

                {/* f_clk */}
                <rect x="14" y="80" width="88" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="58" y="105" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">f_tim</text>
                <text x="58" y="123" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">e.g. 84 MHz</text>

                {/* PSC */}
                <line x1="102" y1="109" x2="128" y2="109" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#tm-arr)" />
                <rect x="130" y="76" width="104" height="66" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="182" y="101" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">÷ (PSC + 1)</text>
                <text x="182" y="119" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">16-bit Prescaler</text>
                <text x="182" y="133" textAnchor="middle" fontSize="8.8" fill="var(--text-faint)">f_cnt tick</text>

                {/* CNT */}
                <line x1="234" y1="109" x2="262" y2="109" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#tm-arr)" />
                <rect x="264" y="68" width="112" height="82" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
                <text x="320" y="96" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--purple)">CNT</text>
                <text x="320" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text)">Up / Down Counter</text>
                <text x="320" y="131" textAnchor="middle" fontSize="9" fill="var(--text-muted)">0 ↔ ARR</text>

                {/* ARR above CNT */}
                <rect x="264" y="10" width="112" height="42" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
                <text x="320" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">ARR (Shadow)</text>
                <text x="320" y="43" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Auto-Reload Period</text>
                <line x1="320" y1="52" x2="320" y2="66" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#tm-arr)" />

                {/* Comparator */}
                <line x1="376" y1="109" x2="412" y2="109" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#tm-arr)" />
                <rect x="414" y="72" width="114" height="74" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                <text x="471" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Comparator</text>
                <text x="471" y="116" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">CNT &lt; CCR1 ?</text>
                <text x="471" y="133" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">OC1REF signal</text>

                {/* CCR below Comparator */}
                <rect x="414" y="166" width="114" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
                <text x="471" y="185" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">CCR1 (Preload)</text>
                <text x="471" y="200" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Duty / Capture Latch</text>
                <line x1="471" y1="166" x2="471" y2="148" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#tm-arr)" />

                {/* BDTR Dead-time generator */}
                <line x1="528" y1="109" x2="558" y2="109" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#tm-arr)" />
                <rect x="560" y="64" width="144" height="90" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
                <text x="632" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">BDTR Dead-Time</text>
                <text x="632" y="108" textAnchor="middle" fontSize="9.5" fill="var(--text)">DTG[7:0] + MOE Gate</text>
                <text x="632" y="125" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Break pin kills outputs</text>
                <text x="632" y="140" textAnchor="middle" fontSize="9" fill="var(--text-muted)">in &lt;20 ns (hardware)</text>

                {/* Break input */}
                <line x1="632" y1="186" x2="632" y2="156" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#tm-arr)" />
                <text x="632" y="201" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">BKIN Fault Pin</text>

                {/* Outputs CH1 & CH1N */}
                <path d="M 704 94 L 736 94 L 736 74 L 752 74" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tm-arr)" />
                <path d="M 704 124 L 736 124 L 736 144 L 752 144" fill="none" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#tm-arr)" />

                <rect x="754" y="48" width="92" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="800" y="70" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--accent)">CH1</text>
                <text x="800" y="86" textAnchor="middle" fontSize="9" fill="var(--text-muted)">High-Side Q1</text>

                <rect x="754" y="120" width="92" height="48" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
                <text x="800" y="142" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--purple)">CH1N</text>
                <text x="800" y="158" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Low-Side Q2</text>

                {/* Input capture hint */}
                <text x="320" y="185" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">Input Capture mode reverses CCR1:</text>
                <text x="320" y="199" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">external edge latches live CNT → CCR1</text>
              </svg>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every general-purpose timer shares the same core spine: <code>PSC</code> divides the incoming clock, <code>CNT</code> counts ticks up to <code>ARR</code>, and the comparator checks <code>CNT</code> against <code>CCR</code>. Notice the <strong>shadow / preload</strong> registers on <code>ARR</code> and <code>CCR1</code>: updating them only takes effect on the next update event so you never emit a half-period glitch mid-cycle.
              </p>
              <p>
                Advanced-control timers (like STM32 <code>TIM1</code> and <code>TIM8</code>) append the <strong>BDTR</strong> block, which splits a single PWM reference into complementary outputs (<code>CH1</code> and <code>CH1N</code>), inserts programmable dead-time, and wires a hardware fault pin (<code>BKIN</code>) that forces both MOSFET gates safe in nanoseconds even if the CPU is halted in a breakpoint or HardFault.
              </p>
            </div>
          ),
        },
        {
          id: 'tim-s2-pwm-worked',
          title: 'Worked Example: 20 kHz Center-Aligned Motor PWM',
          subtitle: 'Hand-computing ARR, bit resolution, 65% duty CCR1, and why shoot-through destroys H-bridges',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Center-aligned PWM doubles the counter travel per period (2 × ARR ticks), halving peak current ripple and placing ADC current-sampling triggers at quiet switching midpoints.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Center-Aligned Math (f_tim = 84 MHz, PSC = 0)</div>
                    <MathFormula tex="f_{\text{PWM}} = \frac{f_{\text{tim}}}{2 \cdot (\text{PSC}+1) \cdot \text{ARR}}" display />
                    <MathFormula tex="\text{ARR} = \frac{84\times 10^6}{2 \cdot 1 \cdot 20\times 10^3} = 2100" display />
                    <div className="kv-list" style={{ marginTop: '0.4rem', fontSize: '0.82rem' }}>
                      <div className="kv-row">
                        <span>Resolution</span>
                        <span className="mono"><strong>log₂(2100) ≈ 11.0 bits</strong></span>
                      </div>
                      <div className="kv-row">
                        <span>65% duty cycle CCR1</span>
                        <span className="mono">0.65 × 2100 = <strong>1365</strong></span>
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>H-Bridge Shoot-Through Hazard</div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem', lineHeight: 1.5, color: 'var(--text)' }}>
                      In a half-bridge leg, high-side <strong>Q1</strong> and low-side <strong>Q2</strong> sit straight across <code>V_BUS</code> → <code>GND</code>. A real power MOSFET takes <strong>100–300 ns</strong> to discharge its gate capacitance and turn off.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5, color: 'var(--text)' }}>
                      Without <strong>dead-time</strong> (<code>t_dead &gt; t_off</code>), turning Q2 ON while Q1 is still conducting creates a dead short across the battery — tens of amps spike in nanoseconds, instantly blowing the FETs.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Why Motor Drives Pick 20 kHz &amp; Center-Aligned Mode">
                  20 kHz sits just above human hearing so motors do not whine. Unlike edge-aligned PWM, center-aligned (up-down) counting aligns all three motor phases symmetrically around the peak (<code>CNT = ARR</code>) and valley (<code>CNT = 0</code>), producing clean, low-noise moments to trigger the ADC shunt-current measurement.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the factor of <strong>2</strong> in the denominator: in center-aligned mode, <code>CNT</code> counts from <code>0 → 2100 → 0</code> during one PWM cycle, taking <code>4200</code> ticks at 84 MHz (<code>50 μs</code> = 20 kHz). That is why switching from edge-aligned to center-aligned without halving <code>ARR</code> unexpectedly drops your PWM frequency in half!
              </p>
              <p>
                Also watch the trade-off between frequency and resolution: if you pushed PWM to 200 kHz at the same 84 MHz clock, <code>ARR</code> would shrink to 210 ticks — only <code>7.7 bits</code> of duty-cycle granularity, making smooth low-speed motor torque control jerky.
              </p>
            </div>
          ),
        },
        {
          id: 'tim-s3-bdtr-bitfield',
          title: 'Register Anatomy: TIMx_BDTR (Break & Dead-Time)',
          subtitle: 'Click any bit range to inspect hardware safety interlocks and dead-time encoding',
          tag: 'Register Map',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BitField
                title="TIM1_BDTR — Break and Dead-Time Register"
                wordWidthLabel="16-bit active fields"
                defaultSelectedId="dtg"
                segments={[
                  {
                    id: 'moe',
                    bits: '15',
                    name: 'MOE',
                    value: '1',
                    widthWeight: 1,
                    tone: 'ok',
                    description: 'Main Output Enable. Master safety switch: when 0, ALL PWM outputs (CHx and CHxN) are asynchronously forced idle or high-Z.',
                    hardwareEffect: 'Automatically cleared to 0 by hardware when the BKIN fault pin asserts.',
                  },
                  {
                    id: 'aoe',
                    bits: '14',
                    name: 'AOE',
                    value: '0',
                    widthWeight: 1,
                    tone: 'warn',
                    description: 'Automatic Output Enable. If 1, MOE re-enables automatically on the next update event after a fault clears. Usually kept 0 in motor drives so software must clear the fault explicitly.',
                    hardwareEffect: 'Allows latched fault shutdown vs. auto-recovery.',
                  },
                  {
                    id: 'bkp-bke',
                    bits: '13:12',
                    name: 'BKP/BKE',
                    value: '11',
                    widthWeight: 1.5,
                    tone: 'danger',
                    description: 'Break Polarity (bit 13) and Break Enable (bit 12). Connects external over-current comparator pin directly to MOE.',
                    hardwareEffect: 'Sub-20 ns hardware shutdown with zero CPU intervention.',
                  },
                  {
                    id: 'ossi',
                    bits: '11:10',
                    name: 'OSSR/OSSI',
                    value: '11',
                    widthWeight: 1.6,
                    tone: 'purple',
                    description: 'Off-State Selection for Run (OSSR) and Idle (OSSI) modes. Defines whether disabled outputs actively drive their safe inactive level (0 V) or float Hi-Z.',
                    hardwareEffect: 'Prevents floating MOSFET gates from drifting into linear conduction during shutdown.',
                  },
                  {
                    id: 'lock',
                    bits: '9:8',
                    name: 'LOCK',
                    value: '10',
                    widthWeight: 1.5,
                    tone: 'teal',
                    description: 'Write-protection lock level (00 = unlocked, 01–11 = progressively lock DTG, polarity, OSSI/OSSR). Cannot be undone until hardware reset!',
                    hardwareEffect: 'Prevents runaway firmware from overwriting dead-time to 0 ns.',
                  },
                  {
                    id: 'dtg',
                    bits: '7:0',
                    name: 'DTG[7:0]',
                    value: '0x2A',
                    widthWeight: 3.4,
                    tone: 'accent',
                    description: 'Non-linear 4-range dead-time generator setting. Encodes fine 1-tick steps at short dead-times and coarser 2/8/16-tick steps up to several microseconds.',
                    hardwareEffect: 'Delays rising edges of both CH1 and CH1N while letting falling edges occur immediately.',
                  },
                ]}
              />
              <div className="panel-box" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                <strong>Classic silent bring-up bug:</strong> You configure <code>TIM1</code> registers, enable the counter (<code>CR1.CEN = 1</code>), call PWM start — and the oscilloscope shows a flat 0 V line. Nine times out of ten, you forgot <strong><code>TIM1-&gt;BDTR.MOE = 1</code></strong>! General-purpose timers (<code>TIM2–TIM5</code>) lack <code>BDTR</code>, but advanced timers (<code>TIM1</code>, <code>TIM8</code>) hold outputs dark until <code>MOE</code> is explicitly armed.
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how thoughtfully <code>DTG[7:0]</code> is designed: if you only need 250 ns dead-time for fast SiC MOSFETs, you get single clock-tick precision (~6 ns at 168 MHz). If you drive big IGBT modules needing 4 μs, the upper bits switch to a coarser multiplier so a single 8-bit field covers two orders of magnitude.
              </p>
              <p>
                And notice <code>LOCK[9:8]</code>: in production safety firmware, right after configuring dead-time and break polarity during boot, you write <code>LOCK</code> so even a corrupted pointer later cannot zero out <code>DTG</code> and detonate the inverter.
              </p>
            </div>
          ),
        },
        {
          id: 'tim-s4-input-capture',
          title: 'Input Capture: Measuring Echoes & RPM With Zero Polling',
          subtitle: 'Hardware timestamp latching and safe unsigned wrap-around arithmetic',
          tag: 'Mechanism',
          takeaway:
            'In two’s-complement unsigned arithmetic, (uint16_t)(t2 - t1) automatically handles a single timer overflow — no special wrap-around branch needed.',
          visual: (
            <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">How Input Capture Works</div>
                <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                  <li>Configure timer tick to e.g. <strong>1 MHz</strong> (<code>1 μs</code> per tick) via <code>PSC = 84 - 1</code>.</li>
                  <li>Set channel mode to <strong>Input Capture</strong> on rising edge (or both edges for ultrasonic echo width).</li>
                  <li>When the external pin toggles, hardware <strong>atomically copies <code>CNT → CCR1</code></strong> and raises an IRQ/DMA request.</li>
                  <li>Even if an RTOS interrupt is delayed by 50 μs, the timestamp in <code>CCR1</code> is exact to <strong>±1 μs</strong>!</li>
                </ol>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Wrap-Around Math (16-bit CNT, ARR = 0xFFFF)</div>
                <MathFormula tex="\Delta t = (\text{uint16\_t})(t_2 - t_1)" display />
                <div className="kv-list" style={{ fontSize: '0.82rem', marginTop: '0.45rem' }}>
                  <div className="kv-row">
                    <span>Rising edge <code>t1</code> (echo starts)</span>
                    <span className="mono">65,000 (0xFDE8)</span>
                  </div>
                  <div className="kv-row">
                    <span>Falling edge <code>t2</code> (after wrap!)</span>
                    <span className="mono">1,200 (0x04B0)</span>
                  </div>
                  <div className="kv-row">
                    <span>Naive signed <code>t2 - t1</code></span>
                    <span className="mono" style={{ color: 'var(--danger)' }}>−63,800 (BUG!)</span>
                  </div>
                  <div className="kv-row">
                    <span><code>(uint16_t)(1200 - 65000)</code></span>
                    <span className="mono" style={{ color: 'var(--ok)' }}><strong>1,736 μs</strong> (~29.8 cm)</span>
                  </div>
                </div>
                <p style={{ margin: '0.5rem 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Caveat: this works only when the pulse is shorter than one full period (65.536 ms at 1 MHz). For slower tachometer RPMs, count overflow IRQs or use a 32-bit timer (<code>TIM2/TIM5</code>).
                </p>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Why avoid polling a GPIO with <code>micros()</code> inside a busy loop? First, it burns 100% of the CPU; second, any higher-priority interrupt adds unpredictable jitter to your edge measurement. Hardware input capture decouples <em>when the edge happened</em> from <em>when the CPU reads it</em>.
              </p>
              <p>
                For ultrasonic ranging (speed of sound ≈ 343 m/s, round-trip ≈ 58.3 μs/cm), <code>1,736 μs / 58.3 ≈ 29.8 cm</code>. Always check whether <code>ARR</code> is <code>0xFFFF</code> — if you set a custom smaller <code>ARR</code> (say 9999), unsigned 16-bit subtraction no longer matches modulo 10000 and you must write <code>(t2 &gt;= t1) ? (t2 - t1) : (ARR + 1 - t1 + t2)</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'tim-s5-check',
          title: 'Quick Check: Timer PWM & Dead-Time',
          subtitle: 'Verify your center-aligned calculation and BDTR intuition',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An STM32 TIM1 runs at f_tim = 84 MHz in center-aligned mode with PSC = 0 and ARR = 2100. You double-check the oscilloscope and see no output on CH1/CH1N despite CR1.CEN = 1."
              prompt="Which combination correctly explains the 20 kHz switching frequency AND the missing output?"
              options={[
                {
                  id: 'a',
                  label: 'Center-aligned counts 0→ARR once (40 kHz) and PSC must be set to 1; missing output means ARR is too large.',
                  detail: 'Misstates center-aligned period formula.',
                },
                {
                  id: 'b',
                  label: 'f_PWM = 84 MHz / ARR = 40 kHz, and missing output means CCR1 must equal ARR.',
                  detail: 'CCR1 = ARR gives 100% static DC, not PWM.',
                },
                {
                  id: 'c',
                  label: 'Center-aligned counts 0→ARR→0 (2 × ARR = 4200 ticks → 20 kHz), and TIM1->BDTR.MOE must be set to 1 to ungate the outputs.',
                  detail: 'Advanced-control timers boot with MOE = 0 for power-stage safety.',
                },
                {
                  id: 'd',
                  label: 'Dead-time DTG[7:0] must be 0x00 before CH1 can toggle.',
                  detail: 'Setting DTG = 0x00 causes shoot-through, not enablement.',
                },
              ]}
              correctId="c"
              explanation="In center-aligned mode the counter walks up to ARR and back down to 0, doubling the period to 2 × ARR = 4200 ticks (84 MHz / 4200 = 20 kHz). Advanced-control timers like TIM1 keep outputs forced off until the Main Output Enable bit (TIM1->BDTR.MOE) is set to 1."
            />
          ),
          notes: (
            <div>
              <p>
                Notice how interview questions love combining one math check (the factor of 2 in center-aligned mode) with one silicon-specific trap (<code>BDTR.MOE</code>). Nailing both shows real lab time rather than just textbook memorization.
              </p>
            </div>
          ),
        },
      ],
    },

    /* ================================================================
       SECTION 3.1.3 — Clock Gating, Power & Oscillator Trade-Offs
       ================================================================ */
    {
      id: 'clock-gating-power-oscillators',
      number: '3.1.3',
      title: 'Clock Gating, Dynamic Power & Oscillator Trade-Offs',
      depth: 'internals',
      summary:
        'Why lowering core voltage crushes dynamic power quadratically, comparing RC vs. quartz vs. TCXO vs. MEMS oscillators, and catching the Cortex-M RCC clock-enable posted-write trap.',
      terms: ['DVFS', 'Dynamic Power', 'TCXO', 'MEMS Oscillator', 'RCC Erratum', '__DSB()', 'Posted Write'],
      slides: [
        {
          id: 'pwr-s1-dvfs-derivation',
          title: 'Dynamic CMOS Power: Why DVFS Beats Frequency Scaling Alone',
          subtitle: 'Step-by-step derivation from capacitor switching energy to quadratic voltage savings',
          tag: 'Derivation',
          takeaway:
            'Lowering f alone reduces power linearly (and stretches runtime proportionally, keeping total energy flat). Dropping V_core cuts energy per operation quadratically (E ∝ V²).',
          visual: (
            <Derivation
              title="CMOS Dynamic Power & Voltage Scaling (DVFS)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Energy to charge a gate capacitance C once',
                  tex: 'E_{\\text{charge}} = \\frac{1}{2} C V^{2} \\quad \\text{(plus } \\tfrac{1}{2} C V^{2} \\text{ drawn from rail during discharge)}',
                  note: 'Here C is total switched load capacitance (gates + wires) and V is the core supply voltage V_core.',
                },
                {
                  label: 'Average dynamic power across switching activity α and clock frequency f',
                  tex: 'P_{\\text{dyn}} = \\alpha \\, C \\, V^{2} \\, f',
                  note: 'α (0–1) is the average fraction of nodes toggling per clock edge; clock gating drives α → 0 for idle peripherals.',
                },
                {
                  label: 'Energy per fixed task of K cycles',
                  tex: 'E_{\\text{task}} = P_{\\text{dyn}} \\cdot \\frac{K}{f} = \\alpha \\, C \\, K \\, V^{2}',
                  note: 'Frequency f cancels out completely! Running slower at the SAME voltage V only spreads the same energy over more time.',
                },
                {
                  label: 'Concrete DVFS payoff: 1.35 V → 1.20 V core supply',
                  tex: '\\frac{P_{1.20}}{P_{1.35}} = \\left(\\frac{1.20}{1.35}\\right)^{2} \\approx 0.79 \\quad (-21\\% \\text{ energy/cycle!})',
                  note: 'Even before counting static leakage savings, dropping V_core by 11% cuts energy per instruction by 21% — which is why modern MCUs pair lower f with lower V_core.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Read Step 3 twice — it is one of the most illuminating results in low-power embedded engineering. Because <code>f</code> cancels in <code>E_task</code>, throttling your clock from 168 MHz to 84 MHz <em>without</em> lowering <code>V_core</code> saves essentially zero energy per computation! In fact, it can even <em>hurt</em> total battery life if static leakage current runs twice as long.
              </p>
              <p>
                This is why real firmware uses <strong>race-to-sleep</strong> when <code>V_core</code> is fixed (finish fast, sleep deep), and <strong>DVFS</strong> when you can drop the internal LDO/SMPS voltage scale alongside clock speed.
              </p>
            </div>
          ),
        },
        {
          id: 'pwr-s2-oscillator-chart',
          title: 'Oscillator Trade-Offs: Accuracy vs. Startup Time',
          subtitle: 'Toggle Log₁₀ / Linear scale to compare drift across five embedded clock sources',
          tag: 'Comparison',
          takeaway:
            'Internal RC oscillators wake up fastest for duty-cycled sleep nodes, while quartz HSE, MEMS, and TCXO trade startup latency and BOM cost for tighter ppm accuracy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Typical Frequency Error / Drift Across Temperature (ppm, lower is better)"
                defaultScale="log"
                allowScaleToggle
                items={[
                  {
                    label: 'LSI (Internal RC ~32 kHz)',
                    sublabel: 'Wake: ~10 μs · Watchdog only',
                    value: 50000,
                    displayValue: '±50,000 ppm (±5%)',
                    tone: 'danger',
                  },
                  {
                    label: 'HSI (Internal RC 16 MHz)',
                    sublabel: 'Wake: ~2 μs · Boot / low-cost',
                    value: 10000,
                    displayValue: '±10,000 ppm (±1%)',
                    tone: 'warn',
                  },
                  {
                    label: 'Quartz HSE (8–25 MHz)',
                    sublabel: 'Wake: ~2 ms · USB / CAN / UART',
                    value: 20,
                    displayValue: '±20 ppm',
                    tone: 'accent',
                  },
                  {
                    label: 'MEMS Oscillator',
                    sublabel: 'Wake: ~0.5 ms · Shock/vibration proof',
                    value: 10,
                    displayValue: '±10 ppm',
                    tone: 'teal',
                  },
                  {
                    label: 'TCXO (Temp-Compensated)',
                    sublabel: 'Wake: ~2–5 ms · GNSS / cellular RF',
                    value: 0.5,
                    displayValue: '±0.5 ppm',
                    tone: 'ok',
                  },
                ]}
                footnote="Rule of thumb: 1% (10,000 ppm) is right on the edge of UART framing failure across industrial temperature swings; USB Full-Speed requires ≤2,500 ppm; GNSS/LoRa/BLE radios require 10–40 ppm crystals or sub-ppm TCXOs."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Toggle between <strong>Log₁₀</strong> and <strong>Linear</strong> scale to feel how massive five orders of magnitude really is! A 10,000 ppm internal RC clock drifts up to <strong>14 minutes per day</strong> — completely unusable for keeping wall-clock time or meeting BLE advertising windows.
              </p>
              <p>
                In automotive and robotics designs facing constant vibration, <strong>MEMS oscillators</strong> are steadily replacing fragile quartz crystals because silicon resonators tolerate thousands of G’s of shock without cracking or shifting frequency.
              </p>
            </div>
          ),
        },
        {
          id: 'pwr-s3-rcc-erratum',
          title: 'The Famous Cortex-M / STM32 Clock-Enable Pipeline Erratum',
          subtitle: 'Why a peripheral register write immediately after RCC->AHB1ENR can vanish silently',
          tag: 'Silicon Erratum',
          takeaway:
            'Always follow an RCC peripheral clock-enable write with a readback (or __DSB() barrier) so the bus fabric latches the clock gate BEFORE your next register write arrives.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="pitfall" title="Silent Dropped Write After Enabling RCC Clock (STM32 ES0182 / AN4013)">
                On Cortex-M4/M7 MCUs with buffered AHB/APB bridges, enabling a clock via <code>RCC-&gt;AHB1ENR |= RCC_AHB1ENR_GPIODEN;</code> and immediately writing <code>GPIOD-&gt;MODER</code> on the next instruction can <strong>silently drop the write</strong> because the clock-gate flip-flop needs 1–2 bus cycles to propagate! Add a dummy readback: <code>(void)RCC-&gt;AHB1ENR;</code> (which stalls the CPU until the write commits).
              </Callout>

              <StateTrace
                title="Bus Transaction Trace: Buggy vs. Readback-Synchronized Enable"
                steps={[
                  {
                    label: '1. CPU executes RCC->AHB1ENR |= GPIODEN',
                    summary: 'Store enters the Cortex-M write buffer. CPU retires the instruction immediately and moves on without waiting for AHB bridge propagation.',
                    state: {
                      'CPU Write Buffer': 'RCC_EN pending',
                      'GPIOD Clock Gate': 'OFF (propagating)',
                      'GPIOD->MODER': '0x00000000 (reset)',
                    },
                  },
                  {
                    label: '2. Next cycle: GPIOD->MODER = OUTPUT (Bug!)',
                    status: 'fault',
                    summary: 'Without a readback, the write to GPIOD->MODER races ahead through the APB/AHB pipeline while the clock gate is still OFF — the peripheral ignores it silently!',
                    state: {
                      'CPU Write Buffer': 'MODER sent early',
                      'GPIOD Clock Gate': 'OFF (too late!)',
                      'GPIOD->MODER': '0x00000000 (DROPPED)',
                    },
                  },
                  {
                    label: '3. Fix: volatile uint32_t tmp = RCC->AHB1ENR;',
                    status: 'ok',
                    summary: 'Reading back the same register forces the bus to drain the write buffer and wait until RCC latches GPIODEN = 1 (ST HAL does this inside __HAL_RCC_GPIOD_CLK_ENABLE).',
                    state: {
                      'CPU Write Buffer': 'Flushed / synced',
                      'GPIOD Clock Gate': 'ON (stable)',
                      'GPIOD->MODER': '0x00000001 (COMMITTED)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                This bug is notorious because it is <em>Heisenbug-shaped</em>: it disappears when you compile at <code>-O0</code> (extra instructions insert accidental delay) or single-step in a debugger, and then magically breaks in release builds at <code>-O2</code>!
              </p>
              <p>
                That is why ST’s official <code>__HAL_RCC_*_CLK_ENABLE()</code> macro performs a <code>volatile</code> dummy read of the exact same <code>ENR</code> register right after setting the bit. Note that <code>__DSB()</code> alone only guarantees ordering to the bus interface — pairing it with the readback ensures the peripheral clock gate itself has actually opened.
              </p>
            </div>
          ),
        },
        {
          id: 'pwr-s4-check',
          title: 'Quick Check: Dynamic Power & RCC Synchronization',
          subtitle: 'Spot the hidden bug in a release-mode -O2 peripheral driver',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A motor driver works in -O0 Debug builds but leaves GPIOD pins stuck as floating inputs in -O2 Release builds."
              prompt="Which fix directly eliminates the root cause?"
              options={[
                {
                  id: 'a',
                  label: 'Read back RCC->AHB1ENR into a volatile dummy variable (with optional __DSB()) right after setting GPIODEN, before writing GPIOD->MODER.',
                  detail: 'Forces the write buffer to drain and lets the clock gate stabilize.',
                },
                {
                  id: 'b',
                  label: 'Switch from HSE to HSI because HSI has lower ppm drift.',
                  detail: 'HSI is actually ~500× worse in ppm drift and unrelated to clock gating.',
                },
                {
                  id: 'c',
                  label: 'Cut f_SYSCLK in half while keeping V_core fixed to save 75% energy per task.',
                  detail: 'At fixed V_core, energy per task is roughly unchanged.',
                },
                {
                  id: 'd',
                  label: 'Disable Flash wait states so GPIO writes complete faster.',
                  detail: '0 WS at high speed causes instruction fetch corruption.',
                },
              ]}
              correctId="a"
              explanation="At -O2, the compiler places the write to GPIOD->MODER immediately after RCC->AHB1ENR |= GPIODEN. Because the clock gate takes 1–2 cycles to open, the write can be silently dropped. A volatile readback of RCC->AHB1ENR stalls the core just long enough for the peripheral clock to stabilize."
            />
          ),
          notes: (
            <div>
              <p>
                Whenever a bare-metal bug works at <code>-O0</code> and vanishes at <code>-O2</code>, always check three suspects first: missing <code>volatile</code> on MMIO/ISR flags, compiler reordering across DMA descriptors, and missing readback delays after <code>RCC</code> clock-enable writes.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
