import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { PowerThermalSocLab } from './labs/PowerThermalSocLab';

function PllFivrAndRaplSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Phase-Locked Loop clock synthesizer and on-die FIVR per-core voltage islands alongside RAPL PL1 PL2 and Tau EWMA turbo power envelope"
    >
      <defs>
        <marker id="fivrArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: PLL + FIVR Per-Core DVFS */}
      <rect x="12" y="10" width="394" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="209" y="30" textAnchor="middle" fontSize="10.6" fontWeight="750" fill="var(--accent)">
        PLL Clock Synthesis &amp; FIVR Per-Core Voltage Islands
      </text>

      {/* PLL Loop */}
      <rect x="26" y="44" width="366" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="209" y="61" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--purple)">
        PLL: 100 MHz Ref → PFD + Charge Pump + VCO → ÷N Feedback → 4.5 GHz
      </text>
      <text x="209" y="78" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Multiplier N locks phase! Digital divider / FLL switches f in ~1–5 µs
      </text>
      <text x="209" y="94" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        (Legacy PLL relock took ~20 µs; modern FLLs &amp; per-core PLLs scale seamlessly)
      </text>

      {/* FIVR Rails */}
      <rect x="26" y="116" width="114" height="86" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="83" y="135" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">Motherboard VRM</text>
      <text x="83" y="152" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">1.8 V Input Rail</text>
      <text x="83" y="168" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Slow (~100–500 µs)</text>
      <text x="83" y="183" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">shared off-die</text>

      <line x1="140" y1="159" x2="162" y2="159" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#fivrArrow)" />

      <rect x="166" y="116" width="226" height="86" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="279" y="134" textAnchor="middle" fontSize="8.5" fontWeight="750" fill="var(--accent)">
        On-Die FIVR (Package Inductors)
      </text>
      <text x="279" y="151" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        Core 0 (Active): 1.15 V · 4.5 GHz
      </text>
      <text x="279" y="167" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--purple)">
        Core 1 (BG): 0.72 V · 2.1 GHz
      </text>
      <text x="279" y="183" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Core 2 (C6): 0.00 V (MTCMOS Cut!)
      </text>

      {/* Right: RAPL PL1 / PL2 / Tau */}
      <rect x="420" y="10" width="388" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
      <text x="614" y="30" textAnchor="middle" fontSize="10.6" fontWeight="750" fill="var(--warn)">
        RAPL Power Envelope: PL1 (TDP), PL2 (Turbo) &amp; Tau (τ)
      </text>

      {/* Chart axes */}
      <line x1="454" y1="178" x2="788" y2="178" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="454" y1="48" x2="454" y2="178" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="621" y="196" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Time (Seconds — Governed by Thermal Capacitance τ ≈ 28–56 s) →
      </text>

      {/* PL2 and PL1 dashed lines */}
      <line x1="454" y1="68" x2="784" y2="68" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="784" y="63" textAnchor="end" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        PL2 (Short Burst = 400 W)
      </text>

      <line x1="454" y1="118" x2="784" y2="118" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="784" y="113" textAnchor="end" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        PL1 (Sustained TDP = 300 W)
      </text>

      {/* Power curve */}
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.6"
        points="454,160 474,68 574,68 606,118 780,118"
      />
      <text x="524" y="88" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--accent)">
        Turbo Burst (≤ τ)
      </text>
      <text x="694" y="138" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--ok)">
        EWMA ≤ PL1 Clamped!
      </text>
      <text x="614" y="210" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        PCU/SMU samples energy every ~1 ms; decays turbo once EWMA exceeds PL1 budget
      </text>
    </svg>
  );
}

function IccMax3dIcAndCdcSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="IccMax inductive L di/dt voltage droop causing AVX-512 frequency license drop, 3D-IC HBM stacked thermal wall, and 2-flip-flop Clock-Domain Crossing synchronizer"
    >
      {/* Left: IccMax & 3D-IC */}
      <rect x="12" y="10" width="414" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="219" y="30" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--danger)">
        IccMax AVX-512 Droop &amp; 3D-IC / HBM Stacked Thermal Wall
      </text>

      <rect x="26" y="44" width="186" height="92" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="119" y="62" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--warn)">
        1. L·di/dt Droop (AVX-512)
      </text>
      <text x="119" y="80" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        ΔV = L_pkg(di/dt) + I·R_pdn
      </text>
      <text x="119" y="96" textAnchor="middle" fontSize="7.5" fill="var(--text-secondary)">
        512b FMA surge drops V_dd!
      </text>
      <text x="119" y="112" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--danger)">
        L0 (4.2) → L2 (3.1 GHz)
      </text>
      <text x="119" y="126" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
        Even 1 AVX-512 memcpy drops clk
      </text>

      <rect x="224" y="44" width="188" height="92" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="318" y="62" textAnchor="middle" fontSize="8.6" fontWeight="750" fill="var(--purple)">
        2. 3D-IC / HBM Thermal Stack
      </text>
      <rect x="252" y="72" width="132" height="14" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="318" y="82" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--accent)">Top Heatsink / DLC</text>
      <rect x="252" y="89" width="132" height="14" rx="2" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="318" y="99" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--purple)">3D V-Cache / HBM Die</text>
      <rect x="252" y="106" width="132" height="16" rx="2" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="318" y="117" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--danger)">Hot Compute Die (Trapped!)</text>
      <text x="318" y="132" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        &gt;85°C halves HBM tREFI refresh!
      </text>

      <rect x="26" y="148" width="386" height="54" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="219" y="166" textAnchor="middle" fontSize="8.4" fontWeight="750" fill="var(--danger)">
        3. Multi-Tenant Noisy-Neighbor Power Throttling
      </text>
      <text x="219" y="182" textAnchor="middle" fontSize="7.6" fill="var(--text)">
        Tenant A runs AVX-512 stress → drains shared socket RAPL PL1/PL2 &amp; heats VRM/die
      </text>
      <text x="219" y="196" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        → Tenant B on sibling cores loses 20–35% turbo clock despite zero cache/CPU contention!
      </text>

      {/* Right: Clock-Domain Crossing (CDC) */}
      <rect x="440" y="10" width="368" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="624" y="30" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--ok)">
        Clock-Domain Crossing (CDC) &amp; Metastability
      </text>
      <text x="624" y="45" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Core Clk A (4.2 GHz) ↔ Uncore / PCIe Clk B (2.0 GHz, async phase!)
      </text>

      <rect x="456" y="60" width="84" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="498" y="79" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--accent)">Launch FF</text>
      <text x="498" y="94" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">Clk Domain A</text>

      <line x1="540" y1="82" x2="574" y2="82" stroke="var(--danger)" strokeWidth="1.8" />

      <rect x="574" y="60" width="96" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="622" y="78" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--warn)">Sync FF 1 (Clk B)</text>
      <text x="622" y="94" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--danger)">May go Metastable!</text>

      <line x1="670" y1="82" x2="700" y2="82" stroke="var(--ok)" strokeWidth="1.8" />

      <rect x="700" y="60" width="92" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="746" y="78" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--ok)">Sync FF 2 (Clk B)</text>
      <text x="746" y="94" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--ok)">Clean Digital 0/1</text>

      <rect x="456" y="118" width="336" height="84" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="624" y="137" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">
        CDC Synchronization Rules (Zero Data Corruption)
      </text>
      <text x="624" y="154" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        MTBF = exp(t_resolve / τ_m) / (T₀ · f_clk · f_data)  (2-FF → &gt;10⁹ yrs!)
      </text>
      <text x="624" y="171" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        1-bit control: 2-FF (or 3-FF at &gt;3 GHz) synchronizer
      </text>
      <text x="624" y="187" textAnchor="middle" fontSize="7.6" fill="var(--purple)">
        Multi-bit bus: NEVER sync raw binary bits — use Gray-coded Async FIFO!
      </text>
    </svg>
  );
}

export const powerManagementDvfsAndWallsTopic: Topic = {
  id: 'power-management-dvfs-and-walls',
  number: '11.2',
  title: 'Clock/Power Gating, PLL/FIVR, RAPL Envelopes & Silicon Throttling Walls',
  summary:
    'Clock gating vs. MTCMOS power gating (breakeven time & ACPI C-states), PLL & FIVR per-core DVFS, RAPL PL1/PL2/Tau power envelopes, IccMax AVX-512 current-spike downclocking, 3D-IC/HBM thermal walls, Clock-Domain Crossing (CDC) metastability, and noisy-neighbor throttling.',
  status: 'ready',
  sections: [
    {
      id: 'gating-fivr-and-rapl',
      number: '11.2.1',
      title: 'Clock Gating, MTCMOS Power Gating, PLL/FIVR DVFS & RAPL Envelopes',
      depth: 'mechanism',
      summary:
        'Contrast cycle-level clock gating with MTCMOS header/footer power gating, trace PLL clock synthesis and FIVR per-core voltage islands, and formalize RAPL PL1/PL2/Tau turbo control.',
      prerequisites: ['Section 11.1.2 (DVFS & Thermal Stability)'],
      terms: [
        'Clock Gating (ICG)',
        'MTCMOS Power Gating',
        'Retention Flip-Flop',
        'PLL (Phase-Locked Loop)',
        'FIVR (Fully Integrated Voltage Regulator)',
        'RAPL (PL1 / PL2 / Tau)',
      ],
      slides: [
        {
          id: 'clock-gating-vs-mtcmos',
          title: 'Clock Gating (ICG) vs. MTCMOS Power Gating & C-State Breakeven Math',
          subtitle: 'Stopping dynamic switching in 1 cycle vs. cutting off leakage rails with sleep transistors.',
          tag: 'Idle Power Control',
          fragments: 1,
          takeaway:
            'Clock gating cuts dynamic clock-tree power in 1 cycle with zero state loss, whereas MTCMOS power gating cuts static leakage by 95%+ only if idle time exceeds T_break = (E_sleep + E_wake)/ΔP_leak.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StateTrace
                title="ACPI Idle C-States: From 1-Cycle Clock Gating (C1) to Full MTCMOS Rail Cut (C6)"
                columns={['ACPI State', 'Silicon State & Latency', 'Power / Transition']}
                steps={[
                  {
                    label: 'C0 (Active)',
                    summary: 'Core clocks running, V_dd at active P-state (0.75–1.25 V); executes instructions.',
                    status: 'ok',
                    state: {
                      Clock: 'Active (4.2 GHz)',
                      'Power Rail (V_dd)': '1.10 V (FIVR On)',
                      'L1/L2 & Arch State': 'Live in SRAM/Regs',
                      'Wake Latency': '0 ns',
                    },
                  },
                  {
                    label: 'C1 (Auto-Halt)',
                    summary: 'Integrated Clock Gating (ICG) gates core clock tree; static leakage still flows.',
                    status: 'normal',
                    state: {
                      Clock: 'Gated (ICG=0, 0 MHz)',
                      'Power Rail (V_dd)': '1.10 V (Still leaking!)',
                      'L1/L2 & Arch State': 'Retained',
                      'Wake Latency': '~1–2 µs',
                    },
                  },
                  {
                    label: 'C1E (Low-V Idle)',
                    summary: 'Clock gated AND FIVR drops voltage/frequency to min P-state (LFM ~0.65 V).',
                    status: 'normal',
                    state: {
                      Clock: 'Gated',
                      'Power Rail (V_dd)': '0.65 V (Lower leakage)',
                      'L1/L2 & Arch State': 'Retained',
                      'Wake Latency': '~10–20 µs',
                    },
                  },
                  {
                    label: 'C6 (MTCMOS Cut)',
                    summary: 'Flushes dirty L1/L2 to shared LLC/RAM, saves context to retention SRAM, opens high-V_th MTCMOS sleep header!',
                    status: 'fault',
                    state: {
                      Clock: 'Off',
                      'Power Rail (V_dd)': '0.00 V (Cut by MTCMOS!)',
                      'L1/L2 & Arch State': 'Flushed to LLC + Retention',
                      'Wake Latency': '~50–150 µs (Cache warm-up extra!)',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)' }}>
                  <div className="panel-box-title">Power-Gating Energy Breakeven Time Invariant</div>
                  <MathFormula tex="T_{\text{break}} = \frac{E_{\text{flush/sleep}} + E_{\text{inrush/wake}}}{P_{\text{leak, active}} - P_{\text{leak, sleep}}}" display />
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0.3rem 0 0' }}>
                    Flushing L1/L2 caches and recharging virtual <code>V_dd</code> capacitance burns real energy{' '}
                    <code>E_sleep + E_wake</code>. If an idle gap is shorter than <code>T_break</code> (typically{' '}
                    <code>~200–500 µs</code> for C6), entering C6 <em>wastes</em> energy and injects microsecond tail
                    latency!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Hardware deploys two orthogonal gating layers:
              </p>
              <ul>
                <li>
                  <strong>Clock Gating (<code>ICG</code>):</strong> Inserts an enable-latched AND gate before a functional
                  unit’s clock leaf (e.g., gating the AVX-512 FMA pipe when running integer code). Zero state is lost,
                  wake-up takes 1 cycle, and dynamic clock power drops instantly — but static leakage continues.
                </li>
                <li>
                  <strong>Power Gating (<code>MTCMOS</code>):</strong> Places a thick, high-threshold (<code>high-V_th</code>)
                  PMOS header (or NMOS footer) transistor between the core’s virtual rail and the package grid. Turning it
                  off cuts static leakage by 95%+, while tiny always-on <strong>retention flip-flops</strong> (or LLC
                  flush) preserve state across sleep.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'pll-fivr-and-rapl',
          title: 'PLL Clock Generation, FIVR Per-Core DVFS & RAPL (PL1 / PL2 / Tau)',
          subtitle: 'How on-die power converters and EWMA power control loops manage millisecond turbo bursts.',
          tag: 'Power Delivery',
          fragments: 2,
          takeaway:
            'PLLs synthesize GHz clocks from crystal references, FIVRs decouple per-core voltage rails in microseconds, and RAPL enforces sustained PL1 (TDP) and burst PL2 budgets over window Tau.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <PllFivrAndRaplSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title">Why FIVR Changed Per-Core DVFS</div>
                    <ul className="compact-list">
                      <li>
                        <strong>Old Shared VRM Rail:</strong> If Core 0 needed <code>1.20 V</code> for 5 GHz while Cores
                        1–15 idled or ran background work, all 16 cores suffered <code>1.20²</code> power!
                      </li>
                      <li>
                        <strong>On-Die FIVR (Haswell+ / Server):</strong> Motherboard supplies a single <code>1.8 V</code>{' '}
                        rail; high-frequency on-die switching buck regulators (with package magnetic inductors) give
                        every core its own voltage island in <strong>microseconds</strong>.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title">RAPL PL1 / PL2 / Tau Control Loop</div>
                    <ul className="compact-list">
                      <li>
                        <strong><code>PL1</code> (= TDP):</strong> Long-term thermal power rating the heatsink/DLC is
                        sized to reject continuously.
                      </li>
                      <li>
                        <strong><code>PL2</code> &amp; <code>Tau (τ)</code>:</strong> Exploits heatsink thermal mass{' '}
                        <code>C_θ</code> to burst at <code>1.25–1.5× PL1</code> for transient jobs, then throttles
                        smoothly back to <code>PL1</code> once the EWMA energy integral fills!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Note that AMD EPYC/Ryzen uses per-core digital LDO / clock-stretching + package VRM rails (avoiding FIVR
              conversion loss ~5–8%), whereas Intel client/server and modern mobile SoCs weigh FIVR efficiency loss
              against fine-grained voltage-island savings depending on core count and burst workload.
            </p>
          ),
        },
        {
          id: 'check-11-2-1',
          title: 'Checkpoint: MTCMOS Breakeven Time & RAPL Envelopes',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="An HFT packet-processing thread polls a Solarflare/Mellanox NIC queue and sleeps via `epoll` for 40 µs between bursts. If the OS power governor allows cores to enter ACPI C6 (`T_break = 350 µs`, wake latency `~90 µs`), what happens to both energy efficiency and p99 packet latency?"
              options={[
                {
                  id: 'a',
                  label: 'Both energy and p99 latency improve because C6 saves 100% of dynamic power',
                  detail: 'C6 wakes instantaneously in 1 CPU cycle',
                },
                {
                  id: 'b',
                  label: 'The PLL loses crystal lock permanently and requires a server reboot',
                  detail: 'MTCMOS power gating destroys the motherboard oscillator',
                },
                {
                  id: 'c',
                  label: 'RAPL PL2 automatically disables C6 once network traffic exceeds 10 Mbps',
                  detail: 'RAPL directly overrides Linux cpuidle governors',
                },
                {
                  id: 'd',
                  label: 'Energy worsens (40 µs < 350 µs breakeven!) AND p99 latency spikes +90 µs+ due to MTCMOS wake-up & cold L1/L2 cache refill',
                  detail: 'Paying flush/inrush energy for a 40 µs gap costs more watts than staying in C1/C1E while ruining tail latency',
                },
              ]}
              correctId="d"
              explanation="Entering C6 flushes L1/L2 dirty lines and disconnects V_dd via MTCMOS sleep transistors. Because the 40 µs idle gap is far shorter than T_break (~350 µs), the flush + wake energy exceeds leakage saved, AND every burst pays a 90+ µs wake-up + cold cache stall!"
            />
          ),
          notes: (
            <p>
              This exact trade-off is why latency-sensitive systems clamp <code>max_cstate</code> or pin{' '}
              <code>/dev/cpu_dma_latency</code> (covered in Section 11.3.2).
            </p>
          ),
        },
      ],
    },
    {
      id: 'iccmax-3dic-cdc-and-noisy-neighbor',
      number: '11.2.2',
      title: 'IccMax AVX-512 Throttling, 3D-IC Walls, CDC & Noisy Neighbors',
      depth: 'internals',
      summary:
        'Analyze IccMax inductive L·di/dt voltage droop and AVX-512 frequency licenses, 3D-IC/HBM stacked thermal resistance traps, Clock-Domain Crossing (CDC) metastability MTBF, and multi-tenant noisy-neighbor throttling.',
      prerequisites: ['Section 11.2.1 (Clock/Power Gating, FIVR & RAPL)'],
      terms: [
        'IccMax & L·di/dt Voltage Droop',
        'AVX-512 License Downclocking',
        '3D-IC / HBM Stacked Thermal Wall',
        'Clock-Domain Crossing (CDC)',
        'Metastability MTBF',
        'Noisy-Neighbor Power Throttling',
      ],
      slides: [
        {
          id: 'iccmax-3dic-and-cdc',
          title: 'IccMax AVX-512 Current Spikes, 3D-IC Thermal Walls & CDC Metastability',
          subtitle: 'Three physical walls that break naive single-clock, single-die abstractions.',
          tag: 'Deep Internals',
          fragments: 2,
          takeaway:
            'Inductive L·di/dt current spikes force AVX-512 license downclocking, 3D-IC stacking traps heat beneath upper dies (forcing higher HBM refresh), and async CDC boundaries require 2-FF or Gray-FIFO synchronizers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <IccMax3dIcAndCdcSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, borderLeft: '3px solid var(--warn)' }}>
                    <div className="panel-box-title">Why Even One AVX-512 Instruction Hurts</div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                      When a scalar thread executes just one heavy 512-bit FMA (or legacy glibc <code>memcpy</code>{' '}
                      using <code>zmm</code> registers), the core requests an <code>L2</code> voltage/frequency license
                      for ~1–2 ms to absorb <code>L·di/dt</code> droop — cutting frequency by 15–25% for thousands of
                      subsequent scalar instructions! (Modern Intel Sapphire/Emerald Rapids &amp; AMD Zen 4/5 shrunk
                      this penalty sharply via double-pumped 256b pipes or faster FIVR guardbands, yet multi-core{' '}
                      <code>IccMax</code> still caps all-core AVX-512 clocks.)
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, borderLeft: '3px solid var(--ok)' }}>
                    <div className="panel-box-title">CDC Metastability Exponential MTBF</div>
                    <MathFormula tex="\text{MTBF} = \frac{e^{t_r / \tau_m}}{T_0 \cdot f_{\text{clk}} \cdot f_{\text{data}}}" display />
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0' }}>
                      Adding a second flip-flop grants one full destination period <code>t_r = T_clk</code> for
                      metastable analog voltage to settle cleanly to 0 or 1, boosting <code>MTBF</code> from seconds to
                      billions of years!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="Why Gray Codes Are Mandatory for Multi-Bit Async FIFOs">
                If you pass a 4-bit binary FIFO pointer across an asynchronous <code>CDC</code> boundary (e.g.,{' '}
                <code>0111₂ → 1000₂</code>, where 4 bits flip simultaneously), skew between wires lets one synchronizer
                capture <code>1111</code> while another captures <code>0000</code> — corrupting the pointer completely!{' '}
                <strong>Gray code</strong> changes only <em>1 bit</em> per increment (<code>0100 → 1100</code>), so any
                skewed capture yields strictly the old value or the new value — never a bogus intermediate state!
              </Callout>
            </>
          ),
        },
        {
          id: 'lab-rapl-iccmax-noisy',
          title: 'Interactive Lab: RAPL PL1/PL2, IccMax AVX-512 & Noisy-Neighbor Throttling',
          subtitle: 'Observe how workload vector width and co-tenant power hogs steal frequency from sibling cores.',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway:
            'Shared RAPL envelopes and IccMax current ceilings couple sibling workloads thermally and electrically even when L1/L2 caches and cores are completely isolated.',
          visual: <PowerThermalSocLab initialTab="rapl" />,
          notes: (
            <p>
              Switch between <em>Scalar Integer (L0)</em>, <em>AVX-512 Heavy FMA (L2)</em>, and{' '}
              <em>Co-Tenant Noisy Neighbor</em>, then lower <code>PL1</code> to see shared socket power caps override
              single-thread turbo!
            </p>
          ),
        },
        {
          id: 'check-11-2-2',
          title: 'Checkpoint: IccMax Droop, 3D-IC Thermal Walls & CDC Rules',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="In a multi-tenant cloud VM host, Tenant A is pinned to Cores 0–15 and Tenant B to Cores 16–31 with strict Intel CAT LLC isolation. Yet whenever Tenant A launches a heavy AVX-512 GEMM workload, Tenant B's scalar p99 latency degrades by 25%. Why?"
              options={[
                {
                  id: 'a',
                  label: 'Tenant A’s AVX-512 instructions leak across CAT cache ways via Prime+Probe',
                  detail: 'CAT does not isolate AVX-512 registers',
                },
                {
                  id: 'b',
                  label: 'Tenant A triggers Clock-Domain Crossing metastability in Tenant B’s Gray-coded FIFOs',
                  detail: 'AVX-512 breaks CDC synchronizers across cores',
                },
                {
                  id: 'c',
                  label: 'Shared socket RAPL PL1/PL2 power budget and VRM/thermal PROCHOT# headroom are consumed by Tenant A, throttling the socket’s turbo & uncore frequency',
                  detail: 'Even with isolated cores and LLC ways, power, current (IccMax), and silicon temperature are shared socket-wide',
                },
                {
                  id: 'd',
                  label: 'Tenant A turns off Tenant B’s MTCMOS sleep transistors',
                  detail: 'MTCMOS disables active cores remotely',
                },
              ]}
              correctId="c"
              explanation="Cache Allocation Technology (CAT) and core pinning isolate microarchitectural buffers, NOT electrical and thermal physics! When Tenant A pulls 250+ W on Cores 0–15, the shared socket RAPL budget, package IccMax/VRM current, and thermal headroom starve Cores 16–31 of turbo frequency and slow the shared uncore/mesh clock."
            />
          ),
          notes: (
            <p>
              This <strong>electrical/thermal noisy-neighbor</strong> effect is why hyperscalers monitor per-socket{' '}
              <code>PkgWatt</code> and <code>Bzy_MHz</code> alongside CPU utilization and LLC misses!
            </p>
          ),
        },
      ],
    },
  ],
};
