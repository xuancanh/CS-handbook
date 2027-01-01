import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';
import { PowerThermalSocLab } from './labs/PowerThermalSocLab';

function HeterogeneousSocs2025Svg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="2024 to 2026 heterogeneous SoCs comparing Apple UMA plus System-Level Cache, AMD EPYC Zen 5 CCD plus 6nm I/O Die, and NVIDIA Grace-Blackwell NVLink-C2C"
    >
      {/* Card 1: Apple UMA + SLC */}
      <rect x="12" y="10" width="256" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="140" y="30" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--ok)">
        1. Apple Silicon (UMA + SLC)
      </text>
      <text x="140" y="45" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Zero-copy CPU/GPU/ANE + P/E islands
      </text>

      <rect x="26" y="56" width="108" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="80" y="75" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--accent)">P + E Cores</text>
      <text x="80" y="90" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">Async DVFS islands</text>

      <rect x="146" y="56" width="108" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="200" y="75" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">GPU + ANE</text>
      <text x="200" y="90" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">Coherent fabric</text>

      <rect x="26" y="110" width="228" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="140" y="126" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--ok)">
        Shared System-Level Cache (SLC)
      </text>
      <text x="140" y="139" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">
        48–96 MB · Absorbs CPU↔GPU handoffs!
      </text>

      <rect x="26" y="156" width="228" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="140" y="174" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
        On-Package LPDDR5X (512b–1024b)
      </text>
      <text x="140" y="190" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        ~4 pJ/bit · Zero PCIe DMA copy watts!
      </text>
      <text x="140" y="203" textAnchor="middle" fontSize="7.2" fill="var(--text-muted)">
        Up to 800 GB/s at ~60–140 W SoC envelope
      </text>

      {/* Card 2: AMD EPYC Chiplet IOD */}
      <rect x="282" y="10" width="256" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="410" y="30" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--accent)">
        2. AMD EPYC (Zen 4/5 CCD + 6nm IOD)
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Node split: Leading logic vs. analog SerDes
      </text>

      {[0, 1, 2, 3].map((idx) => (
        <g key={idx}>
          <rect x={296 + idx * 58} y="56" width="52" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x={322 + idx * 58} y="75" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--accent)">CCD {idx}</text>
          <text x={322 + idx * 58} y="89" textAnchor="middle" fontSize="6.9" fontFamily="var(--font-mono)" fill="var(--text)">3/4nm</text>
        </g>
      ))}

      <rect x="296" y="110" width="228" height="46" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="410" y="128" textAnchor="middle" fontSize="8.3" fontWeight="750" fill="var(--warn)">
        Central 6nm I/O Die (IOD)
      </text>
      <text x="410" y="143" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text)">
        12× DDR5 IMCs + PCIe 5.0 + GMI3 links
      </text>

      <rect x="296" y="166" width="228" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="183" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Analog PHYs &amp; SRAM don&apos;t scale on 3nm;
      </text>
      <text x="410" y="198" textAnchor="middle" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        ~25–35 W always-on IOD idle floor
      </text>

      {/* Card 3: NVIDIA Grace-Blackwell NVLink-C2C */}
      <rect x="552" y="10" width="256" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="680" y="30" textAnchor="middle" fontSize="10" fontWeight="750" fill="var(--purple)">
        3. Grace–Blackwell (NVLink-C2C)
      </text>
      <text x="680" y="45" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        900 GB/s coherent C2C + Power Steering
      </text>

      <rect x="566" y="56" width="102" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="617" y="75" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">Grace CPU</text>
      <text x="617" y="90" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">72c Neoverse V2</text>
      <text x="617" y="103" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">LPDDR5X ECC</text>

      <rect x="692" y="56" width="102" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="743" y="75" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">Blackwell GPU</text>
      <text x="743" y="90" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Dual-Reticle</text>
      <text x="743" y="103" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">HBM3e (8 TB/s)</text>

      <rect x="566" y="122" width="228" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="680" y="137" textAnchor="middle" fontSize="8.2" fontWeight="750" fill="var(--purple)">
        NVLink-C2C (900 GB/s · ~1.3 pJ/bit!)
      </text>
      <text x="680" y="150" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text)">
        ~5× lower energy/bit than PCIe Gen5 SerDes
      </text>

      <rect x="566" y="166" width="228" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="680" y="183" textAnchor="middle" fontSize="7.7" fontWeight="700" fill="var(--text)">
        Dynamic Power Steering (1,200 W DLC)
      </text>
      <text x="680" y="198" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Shifts watts live: CPU prep ↔ GPU GEMM
      </text>
    </svg>
  );
}

export const heterogeneousSocDlcAndTriageTopic: Topic = {
  id: 'heterogeneous-soc-dlc-and-triage',
  number: '11.3',
  title: '2024–2026 Heterogeneous SoCs, Liquid Cooling & Staff Power Forensics',
  summary:
    '2024–2026 heterogeneous SoC power architectures (Apple UMA + SLC, AMD EPYC Chiplet IOD, NVIDIA Grace–Blackwell NVLink-C2C), Direct Liquid Cooling (DLC) thermodynamic limits, and Staff production runbooks using turbostat, RAPL powercap, BMC/Redfish, and HFT P-state/TDP pinning.',
  status: 'ready',
  sections: [
    {
      id: 'sota-heterogeneous-socs-and-dlc',
      number: '11.3.1',
      title: '2024–2026 Heterogeneous SoCs & Direct Liquid Cooling (DLC) Limits',
      depth: 'sota',
      summary:
        'Compare Apple UMA+SLC, AMD EPYC Chiplet IOD, and NVIDIA Grace–Blackwell NVLink-C2C power/energy budgets, and derive why Direct Liquid Cooling replaces air cooling above ~400 W/socket.',
      prerequisites: ['Section 11.1.1 (Thermal Resistance)', 'Section 11.2.2 (3D-IC Thermal Walls)'],
      terms: [
        'Apple UMA + System-Level Cache (SLC)',
        'AMD EPYC Chiplet I/O Die (IOD)',
        'NVIDIA Grace-Blackwell NVLink-C2C',
        'Dynamic Power Steering',
        'Direct Liquid Cooling (DLC)',
      ],
      slides: [
        {
          id: 'sota-heterogeneous-soc-architectures',
          title: '2024–2026 SOTA: Heterogeneous SoC Power & Interconnect Platforms',
          subtitle: 'Moving bytes costs more energy than FLOPs — so modern SoCs redesign memory and chiplet boundaries.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'Apple UMA+SLC eliminates PCIe copies, AMD EPYC separates leading-node CCDs from a 6nm analog IOD, and Grace–Blackwell couples CPU+GPU via 1.3 pJ/bit NVLink-C2C with Dynamic Power Steering.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <HeterogeneousSocs2025Svg />
              <Fragment index={1}>
                <MetricChart
                  title="Data-Movement Energy per Bit Across Interconnect Tiers (Lower = More Watts for Compute)"
                  defaultScale="log"
                  allowScaleToggle={true}
                  items={[
                    {
                      label: 'On-Die SRAM / L1–SLC Access',
                      sublabel: 'Millimeter wires',
                      value: 0.2,
                      displayValue: '~0.1–0.3 pJ/bit',
                      tone: 'ok',
                    },
                    {
                      label: 'NVIDIA NVLink-C2C / UCIe Die-to-Die',
                      sublabel: 'Short-reach dense parallel PHY (900 GB/s)',
                      value: 1.3,
                      displayValue: '~0.5–1.3 pJ/bit',
                      tone: 'accent',
                    },
                    {
                      label: 'On-Package LPDDR5X / HBM3e',
                      sublabel: 'Apple UMA / GPU HBM interposer',
                      value: 3.5,
                      displayValue: '~3–5 pJ/bit',
                      tone: 'teal',
                    },
                    {
                      label: 'PCIe Gen5/Gen6 Long-Reach SerDes',
                      sublabel: 'Discrete NIC / GPU card over PCB traces',
                      value: 8.0,
                      displayValue: '~6–10 pJ/bit',
                      tone: 'warn',
                    },
                    {
                      label: 'Off-Package DDR5 DIMM Channel',
                      sublabel: 'Long motherboard trace + DRAM array',
                      value: 15.0,
                      displayValue: '~12–18 pJ/bit',
                      tone: 'danger',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <Callout kind="research" title="Why Data Movement Dominates Modern SoC Power Budgets">
                  An 8-bit floating-point Multiply-Accumulate (<code>FP8 MAC</code>) on 4nm/3nm silicon burns only{' '}
                  <code>~0.05–0.1 pJ</code>, whereas fetching 64 bits from an off-package DDR5 DIMM costs{' '}
                  <code>~1,000 pJ</code>! That 10,000× energy gap explains why Apple pairs Unified Memory Architecture (
                  <code>UMA</code>) + on-package LPDDR5X + System-Level Cache (<code>SLC</code>) across CPU, GPU, and
                  Apple Neural Engine (<code>ANE</code>), why AMD isolates 12× DDR5 Integrated Memory Controllers (
                  <code>IMCs</code>) and Global Memory Interconnect (<code>GMI3</code>) on a 6nm I/O Die (
                  <code>IOD</code>) separate from 3nm/4nm Core Complex Dies (<code>CCDs</code>), and why
                  Grace–Blackwell uses short-reach <code>NVLink-C2C</code> (Chip-to-Chip) / Universal Chiplet
                  Interconnect Express (<code>UCIe</code>) instead of PCIe Gen5 SerDes.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left to right across the three 2024–2026 platform cards in the SVG, then down to the logarithmic{' '}
                <code>pJ/bit</code> interconnect chart — every design decision traces back to the cost of moving a bit:
              </p>
              <ul>
                <li>
                  <strong>1. Apple Silicon (<code>UMA + SLC</code>):</strong> Places wide <code>512b–1024b</code>{' '}
                  LPDDR5X memory directly on-package (~3–5 pJ/bit) and puts a large <code>48–96 MB SLC</code> in front
                  of it. Performance (<code>P</code>) and Efficiency (<code>E</code>) cores, GPU, and <code>ANE</code>{' '}
                  pass pointers through the <code>SLC</code> with zero PCIe DMA copy energy.
                </li>
                <li>
                  <strong>2. AMD EPYC (<code>CCD + 6nm IOD</code>):</strong> Analog DDR5/PCIe PHYs and SRAM scale
                  poorly onto ultra-expensive 3nm/4nm wafers, so AMD keeps compute <code>CCDs</code> on the leading node
                  while parking memory controllers and SerDes on a mature 6nm <code>IOD</code> — trading an always-on
                  ~25–35 W IOD idle floor for massive server yield and I/O density.
                </li>
                <li>
                  <strong>3. NVIDIA Grace–Blackwell (<code>NVLink-C2C</code>):</strong> Couples a 72-core Grace CPU
                  to dual Blackwell GPUs over 900 GB/s coherent chip-to-chip links at just <code>~1.3 pJ/bit</code> (~5×
                  cheaper than PCIe Gen5) while <strong>Dynamic Power Steering</strong> shifts the shared 1,200 W
                  cooling budget live between CPU data prep and GPU matrix math.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'direct-liquid-cooling-limits',
          title: 'Thermodynamic Limits of Air vs. Direct Liquid Cooling (DLC)',
          subtitle: 'Why 700–1,200 W GPUs and 500 W CPUs hit a physical air-cooling wall.',
          tag: 'Datacenter Cooling',
          fragments: 1,
          takeaway:
            'Water’s ~3,500× higher volumetric heat capacity (ρ·c_p) over air drops cold-plate R_θ below 0.08 °C/W, unlocking 700–1,200 W+ sockets without fan-power runaway.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="Air Cooling Wall vs. Direct Liquid Cooling (DLC) Heat Rejection"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Convective Heat Transfer Equation',
                    tex: '\\dot{Q} = \\dot{m} \\cdot c_p \\cdot \\Delta T = (\\rho \\cdot \\dot{V}) \\cdot c_p \\cdot \\Delta T',
                    note: 'Heat removed (Watts) equals mass flow rate times specific heat capacity times coolant temperature rise ΔT.',
                  },
                  {
                    label: '2. Air vs. Water Volumetric Heat Capacity',
                    tex: '(\\rho c_p)_{\\text{air}} \\approx 1.2\\text{ kJ/(m}^3\\cdot\\text{K)} \\quad \\text{vs.} \\quad (\\rho c_p)_{\\text{water}} \\approx 4{,}180\\text{ kJ/(m}^3\\cdot\\text{K)}',
                    note: 'Water carries ~3,480× more heat per cubic meter per °C than air!',
                  },
                  {
                    label: '3. Fan Power Cubic Wall in 1U/2U Servers',
                    tex: 'P_{\\text{fan}} \\propto \\dot{V}^3 \\quad (\\text{doubling airflow} \\implies 8\\times\\text{ fan watts!})',
                    note: 'At ~350–450 W per CPU socket in dense 1U/2U chassis, server fans consume 15–25% of total rack electricity just pushing air past finned heatsinks.',
                  },
                  {
                    label: '4. DLC Cold-Plate Sizing Example (1,200 W Superchip)',
                    tex: '\\dot{Q} = 1{,}200\\text{ W},\\; \\Delta T = 8\\text{ K} \\implies \\dot{V} = \\frac{1{,}200}{4{,}180{,}000 \\times 8} \\approx 0.036\\text{ L/s} \\;(\\approx 2.15\\text{ L/min})',
                    note: 'Just ~2.15 L/min of warm facility water (e.g. 35 °C supply → 43 °C return) keeps T_j well under 75 °C — and even enables chiller-less free cooling!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="DLC Failure & Limits: Two-Phase Boiling, Microchannels & Leaks">
                  Direct-to-chip Direct Liquid Cooling (<code>DLC</code>) still faces practical ceilings: micro-channel
                  cold plates clog if glycol chemistry degrades, pump / Coolant Distribution Unit (<code>CDU</code>){' '}
                  N+1 redundancy is mandatory (since thermal mass <code>C_θ</code> of a thin copper cold plate holds only
                  ~3–5 seconds of 1,000 W heat if flow stops!), and next-generation &gt;1.5 kW dies push toward{' '}
                  <strong>two-phase (evaporative) cold plates</strong> and direct-on-silicon microfluidic channels.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four-stage convective heat-transfer derivation to see why air cooling hits an immovable
                thermodynamic wall around ~400 W per socket:
              </p>
              <ul>
                <li>
                  <strong>Steps 1 &amp; 2 — Volumetric Heat Capacity (<code>ρ·c_p</code>):</strong> Heat removal rate{' '}
                  <code>Q̇</code> equals volumetric flow <code>V̇</code> times density-specific-heat product{' '}
                  <code>ρ·c_p</code> times coolant temperature rise <code>ΔT</code>. Water stores{' '}
                  <code>~4,180 kJ/(m³·K)</code> versus air’s <code>~1.2 kJ/(m³·K)</code> — nearly{' '}
                  <strong>3,500×</strong> more heat per liter!
                </li>
                <li>
                  <strong>Step 3 — Cubic Fan Power Wall:</strong> Pushing twice as much air through tight 1U/2U heatsink
                  fins requires <code>2³ = 8×</code> the fan electricity (<code>P_fan ∝ V̇³</code>), quickly burning
                  15–25% of rack power just spinning fans.
                </li>
                <li>
                  <strong>Step 4 &amp; Cold-Plate Fragility (Fragment 1):</strong> Just <code>2.15 L/min</code> of warm
                  facility water removes <code>1,200 W</code> with an 8 K rise, enabling chiller-less free cooling.
                  Because copper cold plates have tiny thermal capacitance <code>C_θ</code>, Coolant Distribution Units
                  (<code>CDUs</code>) need N+1 redundant pumps to avoid a 3-second thermal trip!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-11-3-1',
          title: 'Checkpoint: Heterogeneous SoCs & Liquid Cooling Physics',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="Why does AMD's EPYC architecture place its DDR5 memory controllers and PCIe 5.0 PHYs on a separate 6nm I/O Die (IOD) while moving Zen 4/5 CPU cores onto 4nm/3nm CCDs, whereas NVIDIA's Grace–Blackwell uses NVLink-C2C between Grace and Blackwell?"
              options={[
                {
                  id: 'a',
                  label: 'Analog DDR5/PCIe PHYs and SRAM do not shrink efficiently on 3nm (wasting expensive EUV area), while NVLink-C2C cuts CPU↔GPU data-movement energy to ~1.3 pJ/bit',
                  detail: 'Chiplets optimize fab cost/yield on heterogeneous nodes; short-reach C2C avoids ~8 pJ/bit PCIe SerDes overhead',
                },
                {
                  id: 'b',
                  label: '6nm silicon has zero static leakage and runs at 10 GHz without cooling',
                  detail: 'I/O dies draw 0 W when CCDs are active',
                },
                {
                  id: 'c',
                  label: '3nm transistors cannot drive digital signals above 100 MHz',
                  detail: 'Cores are placed on 3nm only for lower leakage',
                },
                {
                  id: 'd',
                  label: 'NVLink-C2C connects over Ethernet cables between separate server racks',
                  detail: 'It replaces Top-of-Rack InfiniBand switches',
                },
              ]}
              correctId="a"
              explanation="Analog SerDes drivers and I/O pads require higher I/O voltages and barely shrink on 3nm, so keeping them on mature 6nm IODs saves massive cost and boosts CCD yield. Conversely, Grace–Blackwell needs 900 GB/s coherent CPU↔GPU bandwidth at minimal watts, which short-reach NVLink-C2C delivers at ~1.3 pJ/bit (vs ~6–10 pJ/bit for long-reach PCIe)."
            />
          ),
          notes: (
            <>
              <p>
                Connect the two architectural halves of this question back to silicon economics and transport physics:
              </p>
              <ul>
                <li>
                  <strong>Why Split AMD EPYC Across 3nm + 6nm:</strong> High-voltage DDR5 memory drivers and PCIe 5.0
                  analog SerDes PHYs barely shrink on leading-edge 3nm EUV lithography, so putting them on 3nm wastes
                  wafer area and ruins yield. Isolating them on a 6nm <code>IOD</code> keeps expensive 3nm silicon
                  focused purely on dense Zen 5 compute cores.
                </li>
                <li>
                  <strong>Why NVLink-C2C Between Grace &amp; Blackwell:</strong> At 900 GB/s of coherent traffic, a
                  long-reach PCIe Gen5 SerDes link (~8 pJ/bit) would waste tens of watts solely on wire signaling;
                  short-reach dense <code>C2C</code> cuts that to ~1.3 pJ/bit.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'turbostat-rapl-redfish-and-hft',
      number: '11.3.2',
      title: 'turbostat, RAPL Telemetry, BMC/Redfish & HFT P-State/TDP Pinning',
      depth: 'sota',
      summary:
        'Master Staff-level power and thermal forensics using turbostat, Linux RAPL powercap sysfs, BMC/Redfish out-of-band chassis APIs, and production HFT P-state/C-state/TDP pinning.',
      prerequisites: ['Section 11.2.1 (C-States & RAPL)', 'Section 11.2.2 (AVX-512 Downclocking)'],
      terms: [
        'turbostat',
        'Linux powercap / RAPL',
        'BMC & DMTF Redfish',
        'Energy Performance Preference (EPP)',
        '/dev/cpu_dma_latency',
        'HFT P-State Pinning',
      ],
      slides: [
        {
          id: 'turbostat-rapl-redfish-cli',
          title: 'Production Power & Thermal Telemetry: turbostat, RAPL & BMC / Redfish',
          subtitle: 'Reading live per-core MHz, C-state residency, Package Watts, and rack PSU draw in Linux.',
          tag: 'Production Forensics',
          fragments: 1,
          takeaway:
            'Pair turbostat (Bzy_MHz, PkgWatt, PkgTmp, C6%) with /sys/class/powercap RAPL counters and out-of-band BMC/Redfish APIs to diagnose silent thermal or TDP throttling.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Inspecting Frequency, RAPL Power, C-States & BMC Redfish Telemetry"
                filename="power_triage.sh"
                language="bash"
                code={`# 1. Live per-second core frequency, C-state %, temp, and RAPL PkgWatt:
sudo turbostat --Summary --quiet --show Busy%,Bzy_MHz,PkgTmp,PkgWatt,RAMWatt,CPU%c1,CPU%c6 --interval 2
# Output: Busy%=99.8  Bzy_MHz=2810  PkgTmp=94  PkgWatt=350.2  RAMWatt=48.1  CPU%c1=0.1  CPU%c6=0.0
# Diagnosis: Bzy_MHz collapsed from 3800 -> 2810 MHz because PkgWatt hit 350W PL1 & PkgTmp=94C!

# 2. Inspect Linux powercap RAPL limits & live microjoule energy counters:
cat /sys/class/powercap/intel-rapl:0/name
cat /sys/class/powercap/intel-rapl:0/constraint_0_power_limit_uw   # PL1 in microwatts
cat /sys/class/powercap/intel-rapl:0/energy_uj                      # Monotonic uJ counter

# 3. Query out-of-band BMC sensors & DMTF Redfish Rack Power/Thermal API:
ipmitool sdr type Temperature; ipmitool sdr type "Power Supply"
curl -sk -u "$BMC_USER:$BMC_PASS" https://$BMC_IP/redfish/v1/Chassis/1/Power | jq '.PowerControl[0] | {PowerConsumedWatts, PowerLimit}'

# 4. HFT / Ultra-Low-Latency Pinning (eliminate C6 wake jitter & DVFS ramps):
cpupower frequency-set -g performance
echo performance | sudo tee /sys/devices/system/cpu/cpu*/cpufreq/energy_performance_preference
# Boot kernel params: intel_idle.max_cstate=0 processor.max_cstate=0 idle=poll (or hold /dev/cpu_dma_latency=0)`}
                steps={[
                  {
                    title: 'Read turbostat Bzy_MHz vs PkgWatt / PkgTmp',
                    lines: [1, 2, 3, 4],
                    tag: 'turbostat',
                    explanation:
                      'Bzy_MHz measures actual unhalted clock cycles via APERF/MPERF (Actual/Maximum Performance Model-Specific Registers) — catching silent RAPL (Running Average Power Limit) PL1/PL2 clamping, IccMax AVX-512 drops, and thermal throttling that top/htop miss!',
                  },
                  {
                    title: 'Verify RAPL powercap PL1 & Energy Counters',
                    lines: [6, 7, 8, 9],
                    tag: 'RAPL sysfs',
                    explanation:
                      'Diffing energy_uj over Δt gives exact package/DRAM wattage; constraint_0_power_limit_uw exposes whether firmware or an orchestrator capped PL1 below datasheet TDP.',
                  },
                  {
                    title: 'Out-of-Band BMC & Redfish Diagnostics',
                    lines: [11, 12, 13],
                    tag: 'BMC / Redfish',
                    explanation:
                      'When OS telemetry looks fine but servers reboot or throttle, Baseboard Management Controller (BMC) tools (ipmitool) and the DMTF (Distributed Management Task Force) Redfish REST API (/redfish/v1/Chassis/1/Power) expose VRM overheating, fan/DLC pump alerts, or rack PSU capping.',
                  },
                  {
                    title: 'HFT P-State, EPP & C-State Pinning',
                    lines: [15, 16, 17, 18],
                    tag: 'HFT Tuning',
                    explanation:
                      'For High-Frequency Trading (HFT) and ultra-low-latency workloads, pinning governor=performance, Energy Performance Preference (EPP)=performance, and disabling deep C-states (max_cstate=0 or /dev/cpu_dma_latency=0) trades idle power for deterministic sub-microsecond wake latency.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="HFT Subtlety: Turning Off All Cores' C-States Hurts Single-Core Turbo!">
                  Here is a classic Staff-level trap: setting <code>idle=poll</code> on <strong>all 64 cores</strong>{' '}
                  keeps the entire socket hot and burns full <code>PL1</code> watts on idle cores, capping single-core
                  turbo! Instead, HFT firms isolate 4–8 trading cores via <code>isolcpus=</code> with{' '}
                  <code>/dev/cpu_dma_latency = 0</code> (or <code>C1</code> only) while allowing unused housekeeping
                  cores to sleep in <code>C6</code> — giving the active trading cores maximum thermal and RAPL turbo
                  headroom!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four production triage steps in <code>power_triage.sh</code> in the exact order a Staff
                engineer runs them during an incident:
              </p>
              <ul>
                <li>
                  <strong>Step 1 — <code>turbostat</code> (In-Band Truth):</strong> Unlike <code>/proc/cpuinfo</code>{' '}
                  or <code>top</code>, <code>turbostat</code> reads hardware <code>APERF/MPERF</code> counters to compute
                  true active frequency (<code>Bzy_MHz</code>), package temperature (<code>PkgTmp</code>), package
                  watts (<code>PkgWatt</code>), and C-state percentages (<code>CPU%c6</code>). Seeing{' '}
                  <code>PkgWatt = 350.2</code> and <code>PkgTmp = 94</code> immediately proves the drop from 3.8 to
                  2.81 GHz is power/thermal clamping, not OS scheduling.
                </li>
                <li>
                  <strong>Step 2 — <code>powercap</code> Sysfs:</strong> Checking{' '}
                  <code>constraint_0_power_limit_uw</code> confirms whether BIOS, Kubernetes, or a cloud host capped{' '}
                  <code>PL1</code> below nominal TDP.
                </li>
                <li>
                  <strong>Step 3 — <code>BMC</code> &amp; <code>Redfish</code> (Out-of-Band):</strong> When the OS
                  cannot see motherboard VRMs, failed DLC pumps, or rack PDU limits, querying the independent{' '}
                  <code>BMC</code> over <code>ipmitool</code> or <code>Redfish</code> catches chassis-level throttling.
                </li>
                <li>
                  <strong>Step 4 &amp; Callout (Fragment 1):</strong> Pin <code>EPP=performance</code> and C0/C1 only
                  on isolated <code>isolcpus=</code> trading cores so idle cores still enter <code>C6</code> and donate
                  their thermal/RAPL budget to your critical thread!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'lab-soc-and-hft-pinning',
          title: 'Interactive Lab: Heterogeneous SoCs, DLC & HFT P-State/TDP Pinning',
          subtitle: 'Compare 2024–2026 SoC telemetry and toggle HFT C-state/P-state pinning trade-offs.',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway:
            'Inspecting Apple UMA, AMD EPYC IOD, and Grace–Blackwell alongside HFT pinning unifies silicon power physics with live Linux systems engineering.',
          visual: <PowerThermalSocLab initialTab="soc" />,
          notes: (
            <>
              <p>
                Use Tab 3 of the interactive lab to unify platform hardware architecture with Linux latency tuning:
              </p>
              <ul>
                <li>
                  <strong>1. Compare the Three SOTA Profiles:</strong> Click between <em>Apple Silicon</em> (on-package{' '}
                  <code>UMA + SLC</code> at ~3–5 pJ/bit), <em>AMD EPYC</em> (chiplet <code>CCDs</code> + 6nm{' '}
                  <code>IOD</code> with ~25–35 W baseline), and <em>NVIDIA Grace–Blackwell</em> (900 GB/s{' '}
                  <code>NVLink-C2C</code> at ~1.3 pJ/bit and 1,200 W mandatory <code>DLC</code>).
                </li>
                <li>
                  <strong>2. Toggle HFT P-State Pinning:</strong> Flip the button in the right panel from{' '}
                  <em>Default OS schedutil</em> to <em>HFT Pinned (C0 / Perf)</em> to connect Section 11.2.1’s{' '}
                  <code>C6 MTCMOS</code> rail-cut physics directly to the 50–150 µs tail-latency spikes seen in
                  production trading servers.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-11-3-2',
          title: 'Checkpoint: turbostat Diagnosis & HFT Power Pinning',
          tag: 'Retrieval Check',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="A latency-critical market-data server shows healthy CPU usage (15% in top), zero cache misses, and no GC pauses, yet p99.9 tick-to-trade latency randomly spikes from 2.1 µs to 95 µs during quiet market intervals. turbostat reports CPU%c6 = 82% and Bzy_MHz = 2200 on burst start. What is the root cause and best fix?"
              options={[
                {
                  id: 'a',
                  label: 'Cores are power-gating into ACPI C6 between quiet ticks (~90 µs MTCMOS wake + cold L1/L2); pin trading cores to C0/C1 via /dev/cpu_dma_latency=0 & EPP=performance while leaving unused cores in C6',
                  detail: 'Eliminates wake-up spikes on active cores without wasting socket TDP on unused cores',
                },
                {
                  id: 'b',
                  label: 'Direct Liquid Cooling fluid reached 40 °C, causing immediate THERMTRIP# reboots',
                  detail: 'THERMTRIP powers off the server completely',
                },
                {
                  id: 'c',
                  label: 'Enable idle=poll across all 128 hardware threads simultaneously so every core runs at 100% power',
                  detail: 'Burns full PL1 TDP across idle cores and caps single-core turbo headroom',
                },
                {
                  id: 'd',
                  label: 'Decrease RAPL PL1 to 100 W via sysfs so the chip runs cooler',
                  detail: 'Lowering PL1 throttles clock speed permanently',
                },
              ]}
              correctId="a"
              explanation="At 15% utilization during quiet intervals, Linux cpuidle drops idle cores into C6 (MTCMOS rail off + L1/L2 flushed). When a packet arrives, waking from C6 + relocking FIVR/PLL + refilling L1 takes ~50–150 µs! Pinning isolated trading cores via /dev/cpu_dma_latency=0 (or max_cstate=1) + EPP=performance removes the spike while letting unused cores stay in C6 so active cores keep full RAPL turbo headroom."
            />
          ),
          notes: (
            <>
              <p>
                Notice how every clue in the <code>turbostat</code> snapshot points straight to the silicon mechanism:
              </p>
              <ul>
                <li>
                  <strong>Root Cause:</strong> <code>CPU%c6 = 82%</code> confirms that quiet market gaps are putting
                  cores into <code>MTCMOS</code> power-gating (<code>0 V</code> rail cut + flushed L1/L2 caches), while{' '}
                  <code>Bzy_MHz = 2200</code> shows the P-state hasn’t even ramped to turbo yet when the packet lands.
                </li>
                <li>
                  <strong>Why Selective Pinning Beats Global <code>idle=poll</code>:</strong> Pinning only isolated
                  trading cores to C0/C1 + <code>EPP=performance</code> eliminates the 95 µs wake spikes while letting
                  unused housekeeping cores sleep in <code>C6</code> so active cores keep maximum thermal and{' '}
                  <code>RAPL</code> turbo headroom.
                </li>
              </ul>
              <p>
                With Chapter 11 complete, you now bridge silicon physics, DVFS, thermal limits, and heterogeneous SoCs
                directly into <strong>Chapter 12 (AI Accelerators &amp; Quantum Computing)</strong> and{' '}
                <strong>Chapter 13 (Memory Corruption &amp; Hardware Security)</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
