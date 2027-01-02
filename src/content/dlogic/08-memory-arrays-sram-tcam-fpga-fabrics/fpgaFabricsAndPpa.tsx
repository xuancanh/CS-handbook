import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
} from '@/primitives';
import { SramTcamLut6FpgaLab } from './labs/SramTcamLut6FpgaLab';

function FpgaFabricSvg() {
  return (
    <svg
      viewBox="0 0 760 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="FPGA island-style tile architecture showing CLBs containing LUT-6, carry chain, and flip-flops surrounded by BRAM, DSP slices, and programmable switch matrices"
    >
      {/* Switch Matrix grid background */}
      <rect x="14" y="12" width="732" height="204" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* CLB Detail Box (left) */}
      <rect x="30" y="28" width="290" height="172" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="175" y="50" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">CLB / Slice Zoom-In</text>

      {/* Fracturable LUT-6 */}
      <rect x="48" y="64" width="118" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="107" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">LUT-6 (64-bit)</text>
      <text x="107" y="102" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">or 2× LUT-5</text>
      <text x="107" y="116" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">O6 / O5</text>

      {/* Carry Chain */}
      <rect x="48" y="138" width="118" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="107" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">CARRY8 Chain</text>
      <text x="107" y="172" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">fast ripple-free add</text>

      {/* Paired Flip-Flops */}
      <rect x="196" y="70" width="104" height="50" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="248" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Flip-Flops</text>
      <text x="248" y="108" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">FF1, FF2 (bypassable)</text>

      <rect x="196" y="138" width="104" height="44" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="248" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">MUXF7 / F8</text>
      <text x="248" y="172" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">wide 8:1/16:1 mux</text>

      <line x1="166" y1="95" x2="196" y2="95" stroke="var(--text-secondary)" strokeWidth="1.8" />
      <line x1="166" y1="160" x2="196" y2="160" stroke="var(--text-secondary)" strokeWidth="1.5" />

      {/* Right side: Tile Sea */}
      <text x="536" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Heterogeneous Tile Array</text>
      {/* Routing tracks */}
      <line x1="358" y1="98" x2="718" y2="98" stroke="var(--border-strong)" strokeWidth="3" strokeDasharray="6 4" />
      <line x1="358" y1="158" x2="718" y2="158" stroke="var(--border-strong)" strokeWidth="3" strokeDasharray="6 4" />
      <line x1="452" y1="60" x2="452" y2="198" stroke="var(--border-strong)" strokeWidth="3" strokeDasharray="6 4" />
      <line x1="564" y1="60" x2="564" y2="198" stroke="var(--border-strong)" strokeWidth="3" strokeDasharray="6 4" />
      <line x1="664" y1="60" x2="664" y2="198" stroke="var(--border-strong)" strokeWidth="3" strokeDasharray="6 4" />

      {/* Tiles */}
      <rect x="358" y="64" width="76" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="396" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">CLB</text>

      <rect x="468" y="64" width="78" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="507" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">BRAM</text>
      <text x="507" y="98" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">36 Kb SRAM</text>

      <rect x="578" y="64" width="72" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="614" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">DSP</text>
      <text x="614" y="98" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">27×18 MAC</text>

      <rect x="676" y="64" width="52" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="702" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">CLB</text>

      {/* Switch Box circles */}
      <rect x="438" y="122" width="28" height="28" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="452" y="140" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">SB</text>
      <rect x="550" y="122" width="28" height="28" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="564" y="140" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">SB</text>

      <rect x="358" y="152" width="76" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="396" y="176" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">CLB</text>
      <rect x="468" y="152" width="78" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="507" y="176" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">URAM 288Kb</text>
      <rect x="578" y="152" width="72" height="40" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="614" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">DSP</text>
      <rect x="676" y="152" width="52" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="702" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">CLB</text>

      <text x="542" y="209" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">SB = Programmable Switch Box (pass transistors + buffers; ~70% of critical-path delay!)</text>
    </svg>
  );
}

export const fpgaFabricsAndPpaTopic: Topic = {
  id: 'fpga-fabrics-and-ppa',
  number: '8.2',
  title: 'FPGA Fabrics, ASIC vs. FPGA PPA & Interactive Lab',
  summary:
    'Explore modern fracturable LUT-6 CLBs, carry chains, BRAM/DSP hard blocks, switch-matrix routing delay, ASIC vs. FPGA PPA trade-offs, and test TCAM/LUT-6 live.',
  status: 'ready',
  sections: [
    {
      id: 'fpga-architecture',
      number: '8.2.1',
      title: 'Inside a Modern FPGA: LUT-6, Carry Chains, BRAM & DSP',
      depth: 'internals',
      summary:
        'Why modern FPGAs pair soft programmable LUT-6/routing fabrics with hardened SRAM, MAC, and transceiver tiles.',
      terms: ['LUT-6', 'CLB', 'Carry Chain', 'BRAM', 'DSP Slice', 'Switch Matrix'],
      slides: [
        {
          id: 'fpga-fabric-diagram',
          title: 'Reconfigurable Sea of LUTs, Hardened Math & Switch Boxes',
          subtitle: 'Every chip bitstream simply downloads millions of SRAM bits into LUTs and routing muxes.',
          tag: 'Fabric Anatomy',
          visual: <FpgaFabricSvg />,
          notes: (
            <p>
              Think of an FPGA like a city grid of programmable apartment blocks. Each <strong>CLB (Configurable Logic Block)</strong> contains <strong>LUT-6</strong> cells (64-bit SRAM truth tables that can also split into two 5-input LUTs sharing inputs), paired flip-flops, and a dedicated vertical <strong>CARRY8</strong> chain so 64-bit adders run blazingly fast without touching slow general routing. Alongside soft CLBs sit hardened silicon columns: <strong>BRAM (36 Kb)</strong> / <strong>UltraRAM (288 Kb)</strong> for FIFOs and buffers, and <strong>DSP slices</strong> computing <span className="mono">P = C + (A + D) × B</span> multiply-accumulates in a single cycle.
            </p>
          ),
        },
        {
          id: 'fpga-routing-dominates',
          title: 'The Hidden Bottleneck: Routing Takes ~70% of Your Delay',
          subtitle: 'Connecting two distant LUTs costs far more time than computing the logic inside them.',
          tag: 'Physical Reality',
          fragments: 1,
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <MetricChart
                title="Typical FPGA Critical-Path Delay Breakdown (16 nm – 7 nm FinFET)"
                defaultScale="linear"
                items={[
                  { label: 'LUT-6 logic evaluation', sublabel: 'Inside CLB', value: 22, displayValue: '~20–25% of delay', tone: 'accent' },
                  { label: 'Flip-flop t_clk-to-Q + setup', sublabel: 'Sequential overhead', value: 10, displayValue: '~8–12% of delay', tone: 'teal' },
                  { label: 'Programmable Switch Boxes & Wire', sublabel: 'RC + mux pass-gates', value: 68, displayValue: '~65–75% of delay!', tone: 'danger' },
                ]}
                footnote="When routing congestion hits >80% LUT utilization, place-and-route detours push wire delay even higher and F_max collapses."
              />
              <Fragment index={1}>
                <Callout kind="production" title="Why Pipelining Is Almost Free on FPGAs">
                  Every LUT-6 sits next to an unused flip-flop! Inserting extra pipeline registers cuts long inter-CLB wire hops in half, often jumping FPGA <span className="mono">F_max</span> from 200 MHz to 500+ MHz with zero extra LUT area.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Beginners obsess over shaving 1 logic level off a Boolean expression while ignoring a high-fanout signal crossing the whole die! Because FPGA wires go through programmable muxes and buffered switch boxes (Wilton/subset topologies), minimizing <strong>routing hop count</strong> and adding pipeline stages beats clever gate reduction every single time.
            </p>
          ),
        },
      ],
    },
    {
      id: 'asic-vs-fpga-ppa',
      number: '8.2.2',
      title: 'ASIC vs. FPGA PPA Trade-Offs (2024–2026 Landscape)',
      depth: 'sota',
      summary:
        'Quantify the classic ~3× speed, ~10× power, and ~20–40× area gap against ASIC NRE costs—and see where chiplets and Versal/Agilex blur the line.',
      terms: ['PPA', 'NRE', 'eFPGA', 'Hard IP', 'Time to Market'],
      slides: [
        {
          id: 'asic-fpga-chart',
          title: 'Quantifying the Cost of Reconfigurability (Classic Kuon & Rose Ratios)',
          subtitle: 'You pay in area, power, and clock speed for the superpower to reprogram hardware in milliseconds.',
          tag: 'PPA Ratios',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <MetricChart
                title="FPGA Overhead Factor Relative to Standard-Cell ASIC (= 1×, Soft Logic Only)"
                defaultScale="log"
                items={[
                  { label: 'Critical-path delay (slower)', sublabel: 'Hard DSP/BRAM shrinks gap', value: 3.4, displayValue: '~3–4× slower', tone: 'warn' },
                  { label: 'Dynamic power per op', sublabel: 'Switching long routing tracks', value: 12, displayValue: '~7–14× higher W', tone: 'danger' },
                  { label: 'Silicon area (logic only)', sublabel: 'SRAM config bits + muxes', value: 35, displayValue: '~20–40× larger mm²', tone: 'purple' },
                  { label: 'Upfront Mask / NRE (inverse!)', sublabel: 'ASIC 5nm tapeout = $50–100M+', value: 100, displayValue: 'ASIC ≫ FPGA NRE', tone: 'ok' },
                ]}
                footnote="When DSP slices and BRAM blocks do the heavy lifting, FPGA-to-ASIC area gap shrinks dramatically from ~35× down to ~10–18×."
              />
              <Callout kind="research" title="2024–2026 Trend: Heterogeneous SoC-FPGAs & Chiplets">
                AMD Versal ACAP (AI Engines + NoC + hard DDR5/PCIe Gen5) and Intel Agilex 7 pair hardened ASIC subsystems with modest FPGA fabrics—getting near-ASIC PPA on standard protocols while keeping custom packet/vision pipelines reprogrammable.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              If you ship 10 million smartphones per year, an ASIC easily amortizes a $100M 3 nm mask set down to $10/chip while saving massive battery power. If you ship 500 5G base-station cards, radar units, or cloud SmartNICs whose protocol evolves every quarter, an FPGA wins hands-down on <strong>time-to-market</strong> and <strong>unit economics</strong>.
            </p>
          ),
        },
        {
          id: 'ch08-lab-slide',
          title: 'Interactive Lab: TCAM Classifier & FPGA LUT-6 INIT Table',
          subtitle: 'Edit ternary wildcard rules (0/1/X) in TCAM Match mode, or inspect 64-bit bitstream INIT words in LUT-6 INIT mode.',
          tag: 'Interactive Lab',
          visual: <SramTcamLut6FpgaLab />,
          notes: (
            <p>
              Try both tabs! In <strong>TCAM Match</strong>, flip the search key bits to <span className="mono">1101</span> and watch both Rule #0 and Rule #2/<span className="mono">#3</span> assert <span className="mono">ML=1</span>, while the priority encoder picks Rule #0. In <strong>LUT-6 INIT</strong>, choose <em>4:1 MUX</em>, toggle selector inputs <span className="mono">I5, I4</span> and data bits <span className="mono">I3..I0</span>, and watch the exact cell inside the 64-bit SRAM truth table light up and update the Verilog <span className="mono">INIT = 64&apos;h...</span> bitstream constant!
            </p>
          ),
        },
        {
          id: 'ch08-capstone-check',
          title: 'Capstone Check: FPGA Critical Path Optimization',
          tag: 'Check Yourself',
          visual: (
            <CheckQuestion
              prompt="An FPGA design misses timing at 300 MHz. The timing report shows 2.1 ns routing delay across 8 switch boxes and only 0.7 ns logic delay inside LUT-6 cells. What is the single most effective fix?"
              options={[
                { id: 'a', label: 'Convert the design from Moore to unregistered Mealy to save 1 flip-flop' },
                { id: 'b', label: 'Rewrite 6-input expressions into NAND/NOR gates' },
                { id: 'c', label: 'Switch all 6T SRAM BRAMs to TCAMs' },
                { id: 'd', label: 'Insert a pipeline flip-flop midway along the path to break the long routing hop' },
              ]}
              correctId="d"
              explanation="When ~75% of delay is programmable routing across switch boxes, adding a pipeline register (abundant and nearly free beside every LUT) halves the wire delay per cycle and quickly clears 300 MHz closure."
            />
          ),
          notes: (
            <p>
              Awesome job finishing Chapter 8! In the final chapter (Chapter 9), we put everything together in real RTL code: SystemVerilog blocking vs. non-blocking semantics, latch traps, elastic skid buffers, systolic array RTL, Verilator simulation, formal verification with SymbiYosys/SVA, and Chisel/CIRCT.
            </p>
          ),
        },
      ],
    },
  ],
};
