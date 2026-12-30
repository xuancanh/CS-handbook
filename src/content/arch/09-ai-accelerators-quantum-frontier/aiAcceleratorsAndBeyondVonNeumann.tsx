import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function TpuOcsArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Google TPU chip microarchitecture with systolic MXU and software-managed SRAM VMEM connected into a 3D Torus reconfigured by Optical Circuit Switches"
    >
      {/* Left: Single TPU Chip */}
      <rect x="14" y="14" width="380" height="236" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="204" y="35" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--text)">
        Google TPU Chip (TensorCore Architecture)
      </text>

      {/* MXU Systolic Arrays */}
      <rect x="30" y="48" width="166" height="92" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="113" y="68" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--accent)">
        Systolic MXU(s)
      </text>
      <text x="113" y="84" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        128×128 / 256×256 MACs
      </text>
      {/* Mini systolic grid */}
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={58 + c * 22}
            y={92 + r * 10}
            width="16"
            height="7"
            rx="1.5"
            fill="var(--accent)"
            opacity={0.28 + ((r + c) % 3) * 0.22}
          />
        ))
      )}

      {/* VPU + VMEM SRAM */}
      <rect x="208" y="48" width="170" height="92" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="293" y="68" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        VPU + On-Chip SRAM
      </text>
      <text x="293" y="86" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        VMEM Scratchpad (10s–100s MB)
      </text>
      <text x="293" y="102" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Compiler-managed (XLA)
      </text>
      <text x="293" y="117" textAnchor="middle" fontSize="8.5" fontWeight="650" fill="var(--ok)">
        Zero hardware L1/L2 cache!
      </text>
      <text x="293" y="131" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        No OOO · No branch predictor
      </text>

      {/* HBM Stacks */}
      <rect x="30" y="154" width="166" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="113" y="173" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">
        HBM2e / HBM3 Stacks
      </text>
      <text x="113" y="189" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1.2–4.8 TB/s weight/KV store
      </text>

      {/* ICI Router */}
      <rect x="208" y="154" width="170" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="293" y="173" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        ICI 3D-Torus Router
      </text>
      <text x="293" y="189" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        6 direct neighbor links (±X,±Y,±Z)
      </text>

      {/* Bottom chip note */}
      <text x="204" y="220" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Minimalist silicon: ~60%+ die area dedicated to matrix MACs &amp; SRAM
      </text>
      <text x="204" y="236" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Jouppi et al., ISCA 2017 &amp; ISCA 2023 (TPU v4)
      </text>

      {/* Arrow from Chip ICI to Pod OCS */}
      <line x1="394" y1="176" x2="424" y2="176" stroke="var(--purple)" strokeWidth="2.4" />
      <polygon points="424,171 434,176 424,181" fill="var(--purple)" />

      {/* Right: 4,096-Chip TPU v4 Pod + Optical Circuit Switches */}
      <rect x="434" y="14" width="372" height="236" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="620" y="35" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--purple)">
        TPU v4 Supercomputer: 3D Torus + Optical Circuit Switches (OCS)
      </text>

      {/* 4x4x4 Cubelets */}
      {[
        { x: 452, y: 54, label: 'Cube 0 (64 TPUs)', ok: true },
        { x: 570, y: 54, label: 'Cube 1 (64 TPUs)', ok: true },
        { x: 688, y: 54, label: 'Cube 2 (Failed!)', ok: false },
      ].map((c) => (
        <g key={c.label}>
          <rect
            x={c.x}
            y={c.y}
            width="104"
            height="54"
            rx="6"
            fill={c.ok ? 'var(--bg-elevated)' : 'var(--danger-soft)'}
            stroke={c.ok ? 'var(--ok)' : 'var(--danger)'}
            strokeWidth="1.5"
          />
          <text
            x={c.x + 52}
            y={c.y + 23}
            textAnchor="middle"
            fontSize="9.3"
            fontWeight="700"
            fill={c.ok ? 'var(--text)' : 'var(--danger)'}
          >
            {c.label}
          </text>
          <text
            x={c.x + 52}
            y={c.y + 40}
            textAnchor="middle"
            fontSize="8.1"
            fontFamily="var(--font-mono)"
            fill={c.ok ? 'var(--ok)' : 'var(--danger)'}
          >
            {c.ok ? '4×4×4 copper' : 'Bypassed in ms!'}
          </text>
        </g>
      ))}

      {/* Optical Fibers into MEMS OCS */}
      <line x1="504" y1="108" x2="545" y2="140" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="622" y1="108" x2="622" y2="140" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="740" y1="108" x2="695" y2="140" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />

      {/* Optical Circuit Switch Box */}
      <rect x="458" y="140" width="324" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="620" y="160" textAnchor="middle" fontSize="10.6" fontWeight="750" fill="var(--purple)">
        MEMS Mirror Optical Circuit Switch (48 OCS / 4,096-Chip Pod)
      </text>
      <text x="620" y="176" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Zero packet-switch O-E-O conversion · Reconfigures 3D torus topology in ~10 ms
      </text>
      <text x="620" y="191" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Twisted torus shapes match LLM parallelism &amp; route around dead cubes!
      </text>

      {/* Bottom Pod Stat */}
      <text x="620" y="220" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--text)">
        OCS Cost: &lt;5% of system cost &amp; &lt;3% of power
      </text>
      <text x="620" y="236" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Boosts effective fleet availability &amp; cuts AllReduce hops across 4,096 chips
      </text>
    </svg>
  );
}

function BlackwellNvl72Svg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="NVIDIA Blackwell dual-reticle GPU with 10 TB/s NV-HBI bridge, FP8 and FP4 Transformer Engine, and NVLink 5 NVSwitch scaling to 72 coherent GPUs"
    >
      {/* Left: Dual-Reticle B200 Package */}
      <rect x="14" y="14" width="388" height="222" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="208" y="35" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--text)">
        NVIDIA Blackwell (B200): Dual-Reticle Coherent GPU
      </text>

      {/* Die 0 */}
      <rect x="30" y="48" width="144" height="106" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="102" y="68" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--ok)">
        GPU Die 0 (~858 mm²)
      </text>
      <text x="102" y="86" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        104B Transistors
      </text>
      <text x="102" y="102" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        4 × HBM3e Stacks
      </text>
      <rect x="42" y="114" width="120" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="102" y="132" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        FP8 / FP4 Tensor Cores
      </text>

      {/* 10 TB/s NV-HBI Bridge */}
      <rect x="174" y="72" width="68" height="58" rx="5" fill="var(--accent)" />
      <text x="208" y="95" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="#ffffff">
        NV-HBI
      </text>
      <text x="208" y="109" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="#ffffff">
        10 TB/s
      </text>
      <text x="208" y="121" textAnchor="middle" fontSize="7.4" fill="#e0f2fe">
        Coherent L2
      </text>

      {/* Die 1 */}
      <rect x="242" y="48" width="144" height="106" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="314" y="68" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--ok)">
        GPU Die 1 (~858 mm²)
      </text>
      <text x="314" y="86" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        104B Transistors
      </text>
      <text x="314" y="102" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        4 × HBM3e Stacks
      </text>
      <rect x="254" y="114" width="120" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="314" y="132" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        Microscaling MXFP4
      </text>

      {/* Unified Programmer View */}
      <rect x="30" y="168" width="356" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="208" y="187" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Single Unified CUDA Device: 208B Transistors · 192 GB HBM3e · 8 TB/s
      </text>
      <text x="208" y="205" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        Grace-Blackwell: +900 GB/s coherent NVLink-C2C to ARM Grace CPU RAM
      </text>

      {/* Right: NVL72 Rack-Scale Domain */}
      <rect x="422" y="14" width="384" height="222" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="614" y="35" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--accent)">
        GB200 NVL72: One Giant 72-GPU Scale-Up Domain
      </text>

      {/* GPU Trays */}
      {[0, 1, 2, 3].map((idx) => (
        <g key={idx}>
          <rect
            x={440 + idx * 89}
            y="50"
            width="80"
            height="48"
            rx="5"
            fill="var(--bg-elevated)"
            stroke="var(--ok)"
            strokeWidth="1.4"
          />
          <text x={480 + idx * 89} y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
            {idx < 3 ? `GPU ${idx * 18 + 1}..` : `..GPU 72`}
          </text>
          <text x={480 + idx * 89} y="86" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
            1.8 TB/s NVL5
          </text>
          <line x1={480 + idx * 89} y1="98" x2={480 + idx * 89} y2="126" stroke="var(--accent)" strokeWidth="2.2" />
        </g>
      ))}

      {/* NVSwitch Backplane */}
      <rect x="440" y="126" width="348" height="46" rx="7" fill="var(--accent)" />
      <text x="614" y="146" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="#ffffff">
        NVLink 5 + NVSwitch Copper Backplane (SHARP In-Network Reduction)
      </text>
      <text x="614" y="162" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="#e0f2fe">
        130 TB/s Aggregate All-to-All · Direct Load/Store Across 13.5 TB HBM3e!
      </text>

      {/* Bottom explanation */}
      <rect x="440" y="182" width="348" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="614" y="199" textAnchor="middle" fontSize="8.9" fontWeight="650" fill="var(--text)">
        Why a 72-GPU scale-up rack matters for MoE &amp; 1T+ LLMs:
      </text>
      <text x="614" y="214" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Keeps Tensor Parallel AllReduce &amp; Expert All-to-All off slow Ethernet/IB NICs!
      </text>
    </svg>
  );
}

function WaferScaleAndGroqSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Cerebras Wafer-Scale Engine WSE-3 keeping an entire 300mm wafer intact with 44 GB on-chip SRAM and redundant core routing around manufacturing defects"
    >
      {/* Left: Wafer diagram */}
      <rect x="14" y="14" width="374" height="222" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="201" y="34" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--text)">
        Cerebras WSE-3: Full 300 mm Wafer (~46,225 mm²)
      </text>

      {/* Wafer Circle */}
      <circle cx="132" cy="136" r="82" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.8" />
      {/* Giant inscribed square chip */}
      <rect x="76" y="80" width="112" height="112" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      {/* Reticle grid inside wafer */}
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const isDefect = (r === 1 && c === 2) || (r === 2 && c === 0);
          return (
            <rect
              key={`${r}-${c}`}
              x={81 + c * 26}
              y={85 + r * 26}
              width="22"
              height="22"
              rx="2"
              fill={isDefect ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
              stroke={isDefect ? 'var(--danger)' : 'var(--teal-border)'}
              strokeWidth="1.2"
            />
          );
        })
      )}
      <text x="144" y="126" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--danger)">×</text>
      <text x="92" y="152" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--danger)">×</text>

      {/* Callout bullets on right of wafer */}
      <text x="230" y="74" fontSize="9.8" fontWeight="750" fill="var(--teal)">4 Trillion Transistors</text>
      <text x="230" y="90" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">900,000 AI Cores (5nm)</text>

      <text x="230" y="116" fontSize="9.8" fontWeight="750" fill="var(--accent)">44 GB On-Chip SRAM</text>
      <text x="230" y="132" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">~21 PB/s memory BW!</text>
      <text x="230" y="146" fontSize="8.2" fill="var(--text-muted)">Zero off-chip HBM wall</text>

      <text x="230" y="172" fontSize="9.8" fontWeight="750" fill="var(--danger)">How Yield Survives:</text>
      <text x="230" y="187" fontSize="8.2" fill="var(--text-secondary)">Redundant spare cores +</text>
      <text x="230" y="200" fontSize="8.2" fill="var(--text-secondary)">2D mesh routes around ×</text>
      <text x="230" y="213" fontSize="8.2" fill="var(--text-secondary)">manufacturing defects!</text>

      {/* Right: Groq LPU Deterministic Comparison */}
      <rect x="406" y="14" width="400" height="222" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="606" y="34" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--warn)">
        Groq LPU (TSP): Zero-Cache Compiler-Scheduled Silicon
      </text>

      {/* Traditional GPU dynamic overhead */}
      <rect x="424" y="48" width="364" height="74" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="436" y="66" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Traditional GPU / CPU: Dynamic Hardware Control Plane
      </text>
      <text x="436" y="83" fontSize="8.4" fill="var(--text-secondary)">
        Hardware warp schedulers · L1/L2 caches · Memory arbiters · NoC routers
      </text>
      <text x="436" y="99" fontSize="8.3" fill="var(--danger)">
        Result: Non-deterministic latency jitter + massive control/cache silicon tax
      </text>
      <text x="436" y="113" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Optimized for high-batch throughput via latency hiding across warps
      </text>

      {/* Groq deterministic dataflow */}
      <rect x="424" y="134" width="364" height="88" rx="7" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="436" y="152" fontSize="9.6" fontWeight="750" fill="var(--warn)">
        Groq TSP (Abts et al., ISCA 2020): Software-Scheduled Assembly Line
      </text>
      <text x="436" y="169" fontSize="8.4" fill="var(--text-secondary)">
        0 hardware caches · 0 branch predictors · 0 dynamic arbiters!
      </text>
      <text x="436" y="185" fontSize="8.4" fill="var(--text-secondary)">
        ~230 MB on-chip SRAM (~80 TB/s) flows through fixed-latency SIMD lanes
      </text>
      <text x="436" y="201" fontSize="8.3" fontWeight="650" fill="var(--ok)">
        Compiler knows exact cycle of every op &amp; inter-chip hop → ultra-fast decode!
      </text>
      <text x="436" y="214" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Trade-off: Tiny SRAM per chip → 70B LLM requires sharding across many racks/chips
      </text>
    </svg>
  );
}

function CoPackagedOpticsSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of front-panel pluggable optics with long lossy copper PCB traces versus Co-Packaged Optics placing silicon photonics directly on the package substrate"
    >
      {/* Top: Traditional Pluggable Optics */}
      <rect x="14" y="12" width="792" height="92" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="28" y="32" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        Legacy Front-Panel Pluggables (OSFP / QSFP-DD): The 224G/lane Copper Attenuation Wall
      </text>

      <rect x="30" y="44" width="142" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="101" y="64" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Switch / AI ASIC</text>
      <text x="101" y="79" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Long-reach SerDes</text>

      {/* Long lossy copper trace */}
      <line x1="172" y1="67" x2="452" y2="67" stroke="var(--danger)" strokeWidth="3.5" strokeDasharray="7 3" />
      <rect x="234" y="48" width="154" height="36" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="311" y="63" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">15–30 cm Lossy PCB Copper</text>
      <text x="311" y="77" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">Needs DSP Retimers (~20 pJ/bit)</text>

      <rect x="452" y="44" width="156" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="530" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Front-Panel Transceiver</text>
      <text x="530" y="79" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">~15–30 W per 800G/1.6T port</text>

      <line x1="608" y1="67" x2="788" y2="67" stroke="var(--accent)" strokeWidth="2.5" />
      <text x="698" y="60" textAnchor="middle" fontSize="8.6" fontWeight="650" fill="var(--accent)">Optical Fiber (Rack-to-Rack)</text>

      {/* Bottom: Co-Packaged Optics (CPO) */}
      <rect x="14" y="118" width="792" height="95" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="28" y="138" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        Silicon Photonics &amp; Co-Packaged Optics (CPO): Photons Leave Directly From the Package!
      </text>

      {/* Shared Package Substrate */}
      <rect x="30" y="148" width="388" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="42" y="156" width="136" height="38" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="110" y="173" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">AI GPU / Switch Die</text>
      <text x="110" y="187" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">Ultra-short copper (~1 cm)</text>

      <line x1="178" y1="175" x2="216" y2="175" stroke="var(--ok)" strokeWidth="3" />

      <rect x="216" y="156" width="188" height="38" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="310" y="172" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--teal)">Silicon Photonics Engine (OE)</text>
      <text x="310" y="186" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Microring Modulators · &lt;5 pJ/bit!</text>

      {/* External Laser Source */}
      <rect x="448" y="153" width="138" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="517" y="172" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--warn)">External Laser (ELS)</text>
      <text x="517" y="187" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">Field-replaceable cold module</text>

      <line x1="404" y1="175" x2="448" y2="175" stroke="var(--warn)" strokeWidth="2" strokeDasharray="3 2" />
      <line x1="586" y1="175" x2="788" y2="175" stroke="var(--ok)" strokeWidth="3" />
      <text x="688" y="167" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">DWDM Fiber · Multi-Tbps</text>
      <text x="688" y="189" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">3–4× lower power · 100+ m reach</text>
    </svg>
  );
}

function PimBankDiagramSvg() {
  return (
    <svg
      viewBox="0 0 820 156"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Von Neumann narrow off-chip DRAM pin channel versus Processing-in-Memory ALUs placed beside each internal DRAM bank row buffer"
    >
      {/* Left: Classic Von Neumann */}
      <rect x="12" y="8" width="386" height="140" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="205" y="27" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--danger)">
        Classic Von Neumann: Narrow Off-Chip Pin Bottleneck
      </text>
      <rect x="26" y="40" width="128" height="92" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="90" y="57" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">DRAM Banks (4–16× BW)</text>
      {[66, 86, 106].map((y, idx) => (
        <rect key={idx} x="36" y={y} width="108" height="14" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
      ))}
      <line x1="154" y1="86" x2="254" y2="86" stroke="var(--danger)" strokeWidth="4" />
      <text x="204" y="76" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--danger)">Narrow Channel</text>
      <text x="204" y="102" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">~100× energy/bit</text>
      <rect x="254" y="54" width="128" height="64" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="318" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">CPU / GPU Core</text>
      <text x="318" y="98" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Stalls on GEMV</text>

      {/* Right: PIM */}
      <rect x="422" y="8" width="386" height="140" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="615" y="27" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--ok)">
        Processing-in-Memory (UPMEM / HBM-PIM): Compute at Banks
      </text>
      {[42, 74, 106].map((y, idx) => (
        <g key={idx}>
          <rect x="438" y={y} width="150" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="513" y={y + 15.5} textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
            Bank {idx} + 8 KiB RowBuf
          </text>
          <line x1="588" y1={y + 12} x2="614" y2={y + 12} stroke="var(--ok)" strokeWidth="2.5" />
          <rect x="614" y={y} width="176" height="24" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
          <text x="702" y={y + 15.5} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--teal)">
            In-Bank PCU / RISC DPU
          </text>
        </g>
      ))}
    </svg>
  );
}

export const aiAcceleratorsAndBeyondVonNeumannTopic: Topic = {
  id: 'ai-accelerators-beyond-von-neumann',
  number: '12.1',
  title: 'Modern AI Accelerators & Beyond-Von-Neumann Silicon',
  summary:
    'How frontier AI clusters shatter the Memory Wall and Interconnect Wall: Google TPU systolic arrays & Optical Circuit Switches, NVIDIA Blackwell NVLink-NVSwitch & FP4/FP8, Cerebras Wafer-Scale SRAM, Groq deterministic compiler silicon, Processing-in-Memory, and Co-Packaged Optics.',
  status: 'ready',
  sections: [
    {
      id: 'modern-ai-accelerators-tpu-blackwell',
      number: '12.1.1',
      title: 'The AI Memory/Interconnect Wall, Google TPUs & NVIDIA Blackwell',
      depth: 'mechanism',
      summary:
        'Why trillion-parameter LLMs break standalone CPUs and GPUs, and how hyperscale AI architectures pair dense systolic/tensor silicon with optical reconfigurable fabrics, dual-reticle packaging, and FP8/FP4 microscaling.',
      prerequisites: [
        'Arch Ch. 6 (DRAM/HBM Bandwidth & Cache Hierarchy)',
        'Arch Ch. 8 (NVLink-C2C & UALink AI Scale-Up Fabrics)',
        'Arch Ch. 9 (GPU SIMT, Tensor Cores, Systolic Arrays & Roofline Model)',
        'Arch Ch. 10 (Chiplets, Reticle Limit & Advanced Packaging)',
      ],
      terms: [
        'Memory Wall',
        'Interconnect Wall',
        'LLM Prefill',
        'LLM Decode',
        'Google TPU',
        'MXU',
        'VMEM',
        'Optical Circuit Switch',
        'OCS',
        'NVIDIA Blackwell',
        'NV-HBI',
        'NVLink 5',
        'NVSwitch',
        'Transformer Engine',
        'FP8',
        'FP4',
      ],
      slides: [
        {
          id: 'ai-memory-and-interconnect-wall',
          title: 'Why Trillion-Parameter LLMs Hit Two Walls: Memory & Interconnect',
          subtitle: 'Even with 1,000+ TFLOPS Tensor Cores, modern AI fleets spend most of their time waiting on HBM bytes or cluster AllReduce.',
          tag: 'Motivation',
          fragments: 2,
          takeaway: 'Frontier LLM workloads bifurcate sharply: Prefill is compute-bound (large GEMMs), Autoregressive Decode is violently HBM-bandwidth-bound (batch-1 GEMV), and multi-node training hits the Interconnect Wall.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    1. LLM Prefill (Prompt Ingestion)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Processes thousands of prompt tokens <strong>in parallel</strong> via giant dense matrix-matrix
                    multiplies (<code>GEMM</code>).
                  </p>
                  <div className="kv-list" style={{ fontSize: '0.76rem' }}>
                    <div className="kv-row">
                      <span>Arithmetic Intensity</span>
                      <strong className="mono" style={{ color: 'var(--ok)' }}>High (&gt;300 FLOPs/B)</strong>
                    </div>
                    <div className="kv-row">
                      <span>Roofline Bottleneck</span>
                      <strong className="mono">Compute-Bound</strong>
                    </div>
                    <div className="kv-row">
                      <span>Hardware Lever</span>
                      <strong>Dense FP8/FP4 MACs</strong>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. LLM Decode (Token-by-Token)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Generates <strong>1 token per step</strong>: streams the <em>entire</em> weight matrix + KV cache
                    out of HBM for a single matrix-vector multiply (<code>GEMV</code>)!
                  </p>
                  <div className="kv-list" style={{ fontSize: '0.76rem' }}>
                    <div className="kv-row">
                      <span>Arithmetic Intensity</span>
                      <strong className="mono" style={{ color: 'var(--danger)' }}>~1–2 FLOPs/B!</strong>
                    </div>
                    <div className="kv-row">
                      <span>Roofline Bottleneck</span>
                      <strong className="mono">HBM Memory Wall</strong>
                    </div>
                    <div className="kv-row">
                      <span>Hardware Lever</span>
                      <strong>HBM3e / On-Chip SRAM</strong>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Scale-Out Collective Wall
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    A 1-trillion-parameter model cannot fit on one GPU (needs ~2 TB just for FP16 weights!). Sharding
                    layers across chips triggers synchronous <strong>AllReduce</strong> &amp; MoE{' '}
                    <strong>All-to-All</strong> barriers every layer.
                  </p>
                  <div className="kv-list" style={{ fontSize: '0.76rem' }}>
                    <div className="kv-row">
                      <span>PCIe Gen5 ×16</span>
                      <strong className="mono" style={{ color: 'var(--danger)' }}>~64 GB/s (Too slow!)</strong>
                    </div>
                    <div className="kv-row">
                      <span>Roofline Bottleneck</span>
                      <strong className="mono">Interconnect Wall</strong>
                    </div>
                    <div className="kv-row">
                      <span>Hardware Lever</span>
                      <strong>NVLink / 3D Torus + OCS</strong>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Memory Wall', 'Interconnect Wall', 'GEMM', 'GEMV', 'Prefill', 'Decode', 'KV cache', 'AllReduce'],
          notes: (
            <>
              <p>
                Chapter 9 introduced the <strong>Roofline Model</strong> (Williams et al., 2009): a kernel only reaches
                peak chip FLOPS if its <strong>Arithmetic Intensity</strong> (FLOPs executed per byte fetched from DRAM)
                exceeds the hardware’s <em>ridge point</em>. Over the last decade, AI silicon compute (Tensor Core FLOPS)
                grew by <strong>&gt;1,000×</strong>, while HBM bandwidth grew by only <strong>~10×–20×</strong>!
              </p>
              <p>
                That widening gap explains why every modern AI chip paper focuses less on adding raw FP32 ALUs and far
                more on three architectural battles:
              </p>
              <ol>
                <li>
                  <strong>Shrink bytes per weight:</strong> Moving from FP32 → BF16 → FP8 → FP4 multiplies effective
                  HBM bandwidth by 4×–8× without needing wider silicon interposers.
                </li>
                <li>
                  <strong>Keep working sets in on-chip SRAM:</strong> Software-managed scratchpads (TPU <strong>VMEM</strong> —
                  Vector Memory SRAM — paired with Vector Processing Units [<strong>VPUs</strong>], Cerebras
                  wafer SRAM, Groq SRAM) deliver 10×–1,000× higher bandwidth than off-chip HBM.
                </li>
                <li>
                  <strong>Build scale-up chip-to-chip fabrics:</strong> High-radix coherent fabrics (NVLink/NVSwitch,
                  TPU <strong>ICI</strong> [Inter-Chip Interconnect] 3D torus) turn an entire rack or pod of chips into one logical accelerator.
                </li>
              </ol>
              <Callout kind="invariant" title="Data Movement Dominates Both Time and Energy">
                In modern 4nm/3nm silicon, an 8-bit integer multiply costs ~0.05 pJ, whereas fetching those operands
                from off-chip HBM costs ~5–10 pJ/bit (100×–1,000× more energy!) and sending them across a datacenter
                copper/optical link costs even more. Modern AI architecture is fundamentally{' '}
                <em>data-movement architecture</em>.
              </Callout>
            </>
          ),
        },
        {
          id: 'google-tpu-and-ocs',
          title: 'Google TPU Architecture: Systolic MXUs, Software SRAM & Optical Circuit Switches',
          subtitle: 'Stripping away CPU/GPU hardware scheduling to pack maximal matrix throughput and optically reconfigurable 3D tori.',
          tag: 'Google TPU v4 / v5p',
          takeaway: 'TPUs trade hardware caches and warp schedulers for giant systolic MXUs and compiler-managed SRAM, while Optical Circuit Switches dynamically reshape 4,096-chip 3D tori around faults in milliseconds.',
          visual: <TpuOcsArchitectureSvg />,
          terms: ['Google TPU', 'MXU', 'Systolic Array', 'VMEM', 'XLA', '3D Torus', 'ICI', 'Optical Circuit Switch', 'OCS'],
          notes: (
            <>
              <p>
                Google’s <strong>Tensor Processing Unit (TPU)</strong> (Jouppi et al., ISCA 2017 &amp; ISCA 2023)
                pioneered the purest modern expression of a <strong>Domain-Specific Architecture (DSA)</strong>:
              </p>
              <ul>
                <li>
                  <strong>Giant Weight-Stationary Systolic MXUs:</strong> Instead of general SIMT threads fetching
                  operands from a huge register file every cycle, each <strong>Matrix Multiply Unit (MXU)</strong>{' '}
                  (128×128 MACs in TPU v2–v5p; 256×256 in TPU v6e Trillium) holds matrix weights stationary inside the
                  2D array and streams activations rhythmically across neighbors — cutting register-file energy by an
                  order of magnitude!
                </li>
                <li>
                  <strong>Software-Managed SRAM (VMEM) + XLA Compiler:</strong> TPUs omit hardware L1/L2 caches,
                  hardware prefetchers, and branch predictors. The <strong>XLA compiler</strong> explicitly schedules DMA
                  double-buffering between HBM and on-chip SRAM so matrix compute overlaps memory transfers seamlessly.
                </li>
                <li>
                  <strong>TPU v4 Optical Circuit Switches (Jouppi et al., ISCA 2023):</strong> Connecting 4,096 chips
                  in a fixed copper 3D torus suffers a brutal fleet reliability problem: if <em>one</em> chip fails, a
                  whole slice drops offline! Google placed <strong>48 MEMS-mirror Optical Circuit Switches (OCS)</strong>{' '}
                  between 64-chip 4×4×4 copper cubes. Because mirrors reflect raw light beams without optical-to-electrical
                  packet switching, OCS adds <strong>&lt;5% cost and &lt;3% power</strong> yet reconfigures torus
                  dimensions (including <em>twisted tori</em> that cut bisection hops!) or routes around failed cubes in{' '}
                  <strong>~10 milliseconds</strong>!
                </li>
              </ul>
              <Callout kind="production" title="Fleet Goodput Impact of Optical Reconfiguration">
                In TPU v4 production fleets (ISCA 2023), optical reconfiguration raised large-job slice availability
                from ~70–80% up to &gt;99% by dynamically stitching healthy 64-chip cubes together and matching each ML
                job’s exact 3D parallelism topology (Data × Pipeline × Tensor Parallelism).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'In-Datacenter Performance Analysis of a Tensor Processing Unit',
              authors: 'Norman P. Jouppi, Cliff Young, Nishant Patil, David Patterson, et al.',
              venue: 'ISCA',
              year: 2017,
            },
            {
              label: 'TPU v4: An Optically Reconfigurable Supercomputer for Machine Learning with Hardware Support for Embeddings',
              authors: 'Norman P. Jouppi, George Kurian, Sheng Li, Peter Ma, Rahul Nagarajan, Lifeng Nai, Nishant Patil, Suvinay Subramanian, Andy Swing, Brian Towles, Cliff Young, Xiang Zhou, Zongwei Zhou, David Patterson',
              venue: 'ISCA',
              year: 2023,
            },
          ],
        },
        {
          id: 'nvidia-blackwell-nvlink-fp4',
          title: 'NVIDIA Blackwell & AMD Instinct MI300X–MI355X: Dual-Reticle, 3D Chiplets & FP4',
          subtitle: 'Comparing NVIDIA’s NV-HBI + NVL72 coherent domain with AMD’s XCD/IOD 3D chiplet Instinct architecture and hardware FP4 microscaling.',
          tag: 'GPU AI Frontier',
          takeaway: 'Blackwell bonds dual-reticle dies across 10 TB/s NV-HBI and wires 72 GPUs via NVLink 5/NVSwitch, while AMD MI300X–MI355X stack 8 XCD chiplets on 4 IODs with 192–288 GB HBM3/3e — both using FP8/FP4 microscaling.',
          visual: <BlackwellNvl72Svg />,
          terms: ['Blackwell', 'B200', 'NV-HBI', 'AMD MI300X / MI325X / MI355X', 'XCD / IOD chiplets', 'Grace-Hopper', 'NVLink 5', 'SHARP', 'MXFP4 vs NVFP4'],
          notes: (
            <>
              <p>
                While Google built TPUs around static XLA-scheduled systolic pods, both <strong>NVIDIA</strong> and{' '}
                <strong>AMD</strong> scaled programmable SIMT GPUs into rack-scale AI supercomputers via radically
                different packaging strategies:
              </p>
              <ul>
                <li>
                  <strong>NVIDIA Blackwell — Dual-Reticle 10 TB/s NV-HBI &amp; NVL72:</strong> EUV lithography caps one
                  die at ~858 mm². Blackwell B200 bonds <em>two</em> full-reticle dies via a <strong>10 TB/s NV-HBI</strong>{' '}
                  (NVIDIA High-Bandwidth Interface) bridge on TSMC CoWoS-L, sharing one coherent L2 (208B transistors,
                  192 GB HBM3e). Pairing ARM Grace CPUs over <strong>900 GB/s NVLink-C2C</strong> yields coherent host
                  memory access, while <strong>GB200 NVL72</strong> connects 72 GPUs over <strong>NVLink 5</strong>{' '}
                  (1.8 TB/s per GPU) and <strong>NVSwitch</strong> chips supporting <strong>SHARP</strong> (Scalable
                  Hierarchical Aggregation and Reduction Protocol — in-switch AllReduce!).
                </li>
                <li>
                  <strong>AMD Instinct MI300X / MI325X / MI355X (3D Chiplet GPU Architecture):</strong> Instead of two
                  giant reticle dies, AMD partitions compute into <strong>8 CDNA XCDs</strong> (Accelerator Complex Dies,
                  each housing compute units + L2) 3D-hybrid-bonded atop <strong>4 IODs</strong> (I/O &amp; memory
                  controllers + 256 MiB Infinity Cache) alongside 8 HBM stacks: <strong>MI300X</strong> delivers{' '}
                  <strong>192 GB HBM3 @ 5.3 TB/s</strong>, <strong>MI325X</strong> upgrades to{' '}
                  <strong>256 GB HBM3e @ 6.0 TB/s</strong>, and <strong>MI355X</strong> (CDNA 4) pushes{' '}
                  <strong>288 GB HBM3e + native FP4</strong> — letting a single GPU hold larger LLM weights/KV caches
                  while relying on Infinity Fabric / scale-out Ethernet (UEC).
                </li>
                <li>
                  <strong>Bit-Level Microscaling — <code>MXFP4</code> vs. <code>NVFP4</code>:</strong> Both store each
                  4-bit element in <strong><code>E2M1</code></strong> (1 sign + 2 exponent + 1 mantissa bits), preventing
                  outlier collapse via shared block scales: OCP <strong><code>MXFP4</code></strong> shares a coarse
                  power-of-two <strong><code>E8M0</code></strong> exponent across every <strong>32 elements</strong>,
                  whereas NVIDIA’s <strong><code>NVFP4</code></strong> tightens block size to <strong>16 elements</strong>{' '}
                  with an <strong><code>E4M3</code></strong> FP8 scale (+ FP32 per-tensor scale) for higher accuracy!
                </li>
              </ul>
              <Callout kind="production" title="Scale-Up vs. Scale-Out Fabrics, AllReduce Math & Cluster CLI Diagnostics">
                Separate the <strong>Scale-Up</strong> domain (NVLink/NVSwitch or TPU ICI at ~1–2 TB/s per chip for
                Tensor Parallelism &amp; MoE All-to-All) from the <strong>Scale-Out</strong> fabric (400G/800G
                InfiniBand, <strong>RoCE</strong> [RDMA over Converged Ethernet], or <strong>UEC</strong> [Ultra Ethernet
                Consortium] at 50–100 GB/s per chip for Data/Pipeline Parallelism). Without NVSwitch SHARP in-network
                reduction, Ring AllReduce costs{' '}
                <MathFormula tex="T_{\text{Ring}} = 2\frac{N-1}{N}\frac{M}{\text{BW}} + 2(N-1)\alpha" /> (Tree AllReduce:{' '}
                <MathFormula tex="O(\log N \cdot \alpha + M/\text{BW})" />). Inspect topology via{' '}
                <code>nvidia-smi topo -m</code> (or <code>rocm-smi --showtopo</code>), <code>nvidia-smi nvlink -s</code>,{' '}
                <code>dcgmi dmon</code>, and <code>NCCL_DEBUG=INFO</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'accelerator-bandwidth-metric-chart',
          title: 'AI Silicon Decision Matrix & Bandwidth Scaling (DDR5 → HBM3e → SRAM)',
          subtitle: 'Compare memory bandwidth, scale-up domains, and workload sweet spots across CPU, AMD/NVIDIA GPUs, Google TPU, and SRAM ASICs.',
          tag: 'Reference Matrix',
          fragments: 1,
          takeaway: 'Specialized AI accelerators deliver 10×–20× more memory bandwidth than server CPUs via HBM3e (with MI300X/B200 packing 192–256 GB), while wafer/chip SRAM leaps 2,500× higher at tight capacity limits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Peak Memory Bandwidth per Package / System (GB/s — Toggle Log₁₀ vs. Linear)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Server CPU (12-ch DDR5)',
                      sublabel: 'AMD EPYC / Intel Xeon (general OOO)',
                      value: 460,
                      displayValue: '460 GB/s',
                      tone: 'warn',
                    },
                    {
                      label: 'Google TPU v5p (HBM2e)',
                      sublabel: '95 GB HBM · 459 TFLOPS BF16 · 4.8 Tb/s ICI',
                      value: 2765,
                      displayValue: '2,765 GB/s',
                      tone: 'purple',
                    },
                    {
                      label: 'NVIDIA H100 SXM (HBM3)',
                      sublabel: '80 GB HBM3 · 989 TFLOPS FP16 · 900 GB/s NVL4',
                      value: 3350,
                      displayValue: '3,350 GB/s',
                      tone: 'accent',
                    },
                    {
                      label: 'AMD MI300X (8 XCD · HBM3)',
                      sublabel: '192 GB HBM3 · 1.3 PFLOPS FP16 · 896 GB/s xGMI',
                      value: 5300,
                      displayValue: '5,300 GB/s',
                      tone: 'purple',
                    },
                    {
                      label: 'NVIDIA B200 (HBM3e)',
                      sublabel: '192 GB HBM3e · 4.5 PFLOPS FP8 · 1.8 TB/s NVL5',
                      value: 8000,
                      displayValue: '8,000 GB/s',
                      tone: 'ok',
                    },
                    {
                      label: 'Groq LPU Chip (SRAM)',
                      sublabel: '230 MB on-chip SRAM · deterministic TSP',
                      value: 80000,
                      displayValue: '80,000 GB/s',
                      tone: 'teal',
                    },
                    {
                      label: 'Cerebras WSE-3 (Wafer SRAM)',
                      sublabel: '44 GB on-wafer SRAM · 900,000 AI cores',
                      value: 21000000,
                      displayValue: '21,000,000 GB/s',
                      tone: 'danger',
                    },
                  ]}
                  footnote="Dense (non-sparse) specs shown. AMD MI325X scales to 256 GB HBM3e @ 6.0 TB/s; WSE-3 and Groq report aggregate on-chip SRAM BW."
                />
              </Fragment>

              <Fragment index={1}>
                <div className="panel-box" style={{ overflowX: 'auto', padding: '0.5rem 0.7rem' }}>
                  <table className="state-trace-table" style={{ fontSize: '0.73rem' }}>
                    <thead>
                      <tr>
                        <th>Staff/Principal AI Silicon Matrix</th>
                        <th>Memory / Chip</th>
                        <th>Scale-Up Fabric</th>
                        <th>Compiler / Stack</th>
                        <th>Best Production Fit</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>NVIDIA B200 / NVL72</td>
                        <td>192 GB HBM3e · 8 TB/s</td>
                        <td>NVLink 5 (72-GPU rack, SHARP)</td>
                        <td>CUDA / PTX / CUTLASS</td>
                        <td>Frontier MoE training &amp; multi-node TP</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>AMD MI300X / MI325X</td>
                        <td>192–256 GB · 5.3–6 TB/s</td>
                        <td>Infinity Fabric xGMI (8-GPU node)</td>
                        <td>ROCm / HIP / Triton</td>
                        <td>High-capacity inference (fewer GPUs/model)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>Google TPU v5p / v6e</td>
                        <td>95 GB HBM · 2.8 TB/s</td>
                        <td>3D Torus ICI + OCS (4K+ pod)</td>
                        <td>XLA static DMA schedule</td>
                        <td>Massive regular Transformer pre-training</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--teal)' }}>Groq LPU / Cerebras</td>
                        <td>230 MB–44 GB SRAM</td>
                        <td>Static links / 2D Wafer Mesh</td>
                        <td>Deterministic / WSE graph</td>
                        <td>Ultra-low-latency batch=1 decode SLOs</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['HBM3e', 'DDR5', 'NVLink 5', 'ICI', 'SRAM bandwidth', 'dense TFLOPS'],
          notes: (
            <>
              <p>
                Notice the dramatic trade-off curve revealed when switching between <strong>Log₁₀</strong> and{' '}
                <strong>Linear</strong> scale:
              </p>
              <ul>
                <li>
                  <strong>Capacity vs. Bandwidth Physics:</strong> A server CPU attaches terabytes of cheap DDR5 over
                  long PCB traces (~460 GB/s). HBM3e stacks DRAM vertically right beside the GPU/TPU on a silicon
                  interposer, buying <strong>~17× bandwidth (8 TB/s)</strong> at the cost of capping capacity to
                  ~95–192 GB per package.
                </li>
                <li>
                  <strong>SRAM-Only Accelerators (Groq, Cerebras):</strong> Keep activations and weights entirely in
                  on-chip SRAM, exploding bandwidth to <strong>80 TB/s (single Groq chip)</strong> and{' '}
                  <strong>21 PB/s (entire Cerebras wafer)</strong> — at the cost of needing many chips (or multi-wafer
                  MemoryX streaming) to hold trillion-parameter models!
                </li>
                <li>
                  <strong>Arithmetic Density (TFLOPS/Watt):</strong> Removing OOO control structures lets TPUs and
                  Blackwell Tensor Cores sustain <strong>~2–4+ dense FP8 TFLOPS/W</strong> vs. &lt;0.05 TFLOPS/W on
                  scalar/AVX server CPUs.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'llm-decode-roofline-derivation',
          title: 'Worked Derivation: Why Single-User LLM Decode Uses <0.5% of a B200’s Compute',
          subtitle: 'Applying Chapter 9’s Roofline Model to a 70-Billion-Parameter FP8 LLM on 8 TB/s HBM3e silicon.',
          tag: 'Cost Model',
          takeaway: 'At batch = 1, autoregressive LLM decode executes only 2 FLOPs per weight byte loaded from HBM — leaving >99% of Tensor Cores idle until continuous batching amortizes weight reads.',
          visual: (
            <Derivation
              title="Roofline Calculation: 70B FP8 LLM Autoregressive Decode on NVIDIA B200"
              steps={[
                {
                  label: 'Compute Hardware Ridge Point (Dense FP8 Compute / HBM3e Bandwidth)',
                  tex: 'I_{\\text{ridge}} = \\frac{\\text{Peak Dense FP8}}{\\text{HBM3e BW}} = \\frac{4{,}500\\text{ TFLOPS}}{8\\text{ TB/s}} = 562.5\\text{ FLOPs/byte}',
                  note: 'A kernel must execute at least 562.5 FP8 FLOPs for every byte streamed from HBM3e to saturate B200’s Tensor Cores.',
                },
                {
                  label: 'Compute Batch=1 Decode Arithmetic Intensity (1 byte/param in FP8)',
                  tex: 'I_{\\text{decode}}(B=1) = \\frac{2 \\times 70\\times 10^9\\text{ FLOPs}}{70\\times 10^9\\text{ bytes}} = 2.0\\text{ FLOPs/byte}',
                  note: 'Each weight w is multiplied and accumulated once (2 FLOPs) per generated token, then immediately discarded! 2.0 vs. 562.5 → 0.36% compute utilization!',
                },
                {
                  label: 'Ceiling on Single-User Token Generation Speed (Zero Overhead)',
                  tex: '\\text{Max Tokens/s} = \\frac{8{,}000\\text{ GB/s}}{70\\text{ GB/token}} \\approx 114\\text{ tok/s}',
                  note: 'Even an infinitely fast Tensor Core cannot exceed 114 tok/s at batch=1 without quantization (FP4 → 228 tok/s), speculative decoding, or sharding weights across multiple chips/SRAM!',
                },
                {
                  label: 'Continuous Batching (B = 256 concurrent users) Amortizes Weight Loads',
                  tex: 'I_{\\text{decode}}(B=256) \\approx 2 \\times 256 = 512\\text{ FLOPs/byte} \\approx I_{\\text{ridge}}',
                  note: 'Loading the 70 GB weights once serves 256 user tokens in parallel, turning GEMV back into compute-dense GEMM — until per-user KV-cache memory fills HBM!',
                },
              ]}
            />
          ),
          terms: ['Roofline ridge point', 'arithmetic intensity', 'continuous batching', 'KV cache', 'speculative decoding'],
          notes: (
            <>
              <p>
                This 4-line derivation explains <strong>almost every major systems &amp; hardware trend in AI inference</strong>:
              </p>
              <ul>
                <li>
                  <strong>Worked LLaMA-3 70B GQA Sizing &amp; FP4 Ceiling:</strong> 70.6B weights take <strong>70 GB
                  in FP8</strong> (35 GB in FP4, doubling batch-1 decode ceiling). With GQA (80 layers, 8 KV heads,{' '}
                  <MathFormula tex="d_h = 128" />), each token’s FP8 KV cache consumes{' '}
                  <code>2 × 80 × 8 × 128 × 1 B = 160 KiB/tok</code> (320 KiB in FP16) — at{' '}
                  <code>B = 256, S = 4,096</code>, KV cache alone needs <strong>160 GiB</strong>!
                </li>
                <li>
                  <strong>vLLM Serving Cliffs &amp; Telemetry:</strong> Pre-allocating contiguous KV buffers wastes
                  60–80% of HBM and triggers OOM cliffs; <strong>vLLM PagedAttention</strong> pages KV blocks like OS
                  virtual memory, while <strong>Chunked Prefill</strong> and{' '}
                  <strong>Prefill/Decode Disaggregation</strong> prevent long prompts from blocking decode SLOs.
                  Monitor live fleet saturation via <code>vllm:gpu_cache_usage_perc</code>,{' '}
                  <code>vllm:num_requests_waiting</code>, and <code>vllm:time_per_output_token_seconds</code>.
                </li>
                <li>
                  <strong>Speculative Decoding &amp; SRAM-First Silicon:</strong> Verifying 5–8 draft tokens in one
                  parallel pass turns batch-1 GEMV into higher-AI GEMM, while SRAM-only accelerators (Cerebras WSE-3,
                  Groq LPU) push batch-1 decode to <strong>1,000–2,000+ tok/s</strong>.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'beyond-von-neumann-sota',
      number: '12.1.2',
      title: 'Beyond-Von-Neumann Silicon: Wafer-Scale, Deterministic LPU, PIM & Co-Packaged Optics',
      depth: 'sota',
      summary:
        'Radical architectures attacking the HBM Memory Wall and Copper Wall head-on: Cerebras WSE-3, Groq deterministic TSP, Processing-in-Memory (UPMEM/HBM-PIM), and Silicon Photonics / Co-Packaged Optics.',
      prerequisites: ['Section 12.1.1 (AI Memory/Interconnect Wall & Roofline Math)'],
      terms: [
        'Cerebras WSE-3',
        'wafer-scale integration',
        'Groq LPU',
        'Tensor Streaming Processor',
        'deterministic execution',
        'Processing-in-Memory',
        'PIM',
        'UPMEM',
        'HBM-PIM',
        'Silicon Photonics',
        'Co-Packaged Optics',
        'CPO',
      ],
      slides: [
        {
          id: 'cerebras-wse3-and-groq-lpu',
          title: 'Shattering the HBM Wall with Pure On-Chip SRAM: Cerebras WSE-3 & Groq LPU',
          subtitle: 'Two radical silicon philosophies that eliminate off-chip HBM round-trips — wafer-scale integration vs. deterministic compiler choreography.',
          tag: 'SRAM-First Silicon',
          takeaway: 'By storing active model weights in on-chip SRAM instead of off-chip HBM, Cerebras WSE-3 and Groq LPU unlock 10×–1,000× higher memory bandwidth for ultra-low-latency LLM decode.',
          visual: <WaferScaleAndGroqSvg />,
          terms: ['Cerebras WSE-3', 'wafer-scale', 'defect routing', 'Groq LPU', 'TSP', 'SRAM', 'deterministic scheduling'],
          notes: (
            <>
              <p>
                Both <strong>Cerebras</strong> and <strong>Groq</strong> started from the exact Roofline calculation we
                just proved: if off-chip HBM bandwidth is the ceiling for autoregressive AI inference,{' '}
                <em>don’t go off-chip to HBM at all!</em>
              </p>
              <ul>
                <li>
                  <strong>Cerebras Wafer-Scale Engine (WSE-3):</strong> Instead of dicing a 300 mm silicon wafer into
                  dozens of separate 800 mm² dies and burning power pushing signals across PCB/NVLink pins, Cerebras
                  etches lithography wires <em>across the scribe lines</em> connecting 84 reticle fields into a single{' '}
                  <strong>46,225 mm², 4-trillion-transistor monolithic wafer</strong> with{' '}
                  <strong>900,000 cores and 44 GB of uniform on-chip SRAM (~21 PB/s)</strong>. Wait — doesn’t Chapter
                  8’s Negative Binomial yield formula predict 0% yield for a wafer-sized chip? Yes for naive designs!
                  Cerebras defeats yield collapse by embedding ~1–2% redundant spare cores and configuring the 2D mesh
                  fabric at factory test to route seamlessly around every defective core!
                </li>
                <li>
                  <strong>Groq LPU (Tensor Streaming Processor — Abts et al., ISCA 2020):</strong> Strips out every
                  reactive hardware control structure found in CPUs and GPUs — <strong>zero caches, zero branch
                  predictors, zero out-of-order schedulers, zero dynamic arbiters</strong>. Functional units (Matrix,
                  Vector, Switch, SRAM) are laid out like a physical conveyor belt. Because instruction latency is 100%
                  static and deterministic, the compiler schedules every SRAM read, MAC, and chip-to-chip link transfer
                  down to the exact nanosecond — enabling <strong>plesiochronous chip-to-chip chaining</strong> without
                  switches or packet buffers!
                </li>
              </ul>
              <Callout kind="pitfall" title="The SRAM Capacity & Economics Trade-Off">
                SRAM cells require 6–8 transistors per bit (~20×–40× larger die area per gigabyte than stacked HBM
                DRAM!). While a single NVIDIA B200 holds 192 GB of HBM3e, a single Groq LPU holds ~230 MB of SRAM —
                meaning serving a 70B FP8 model (~70 GB) requires sharding across hundreds of Groq chips (many racks
                and megawatts) vs. 1–2 B200 GPUs. SRAM-first silicon wins decisively on{' '}
                <strong>ultra-low-latency, batch-1 decode</strong>; HBM GPUs/TPUs win on{' '}
                <strong>cost-per-token at high batch size and huge context windows</strong>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Think Fast: A Tensor Streaming Processor (TSP) for Accelerating Deep Learning Workloads',
              authors: 'Dennis Abts, Jonathan Ross, Jonathan Sparling, Mark Wong-VanHaren, et al.',
              venue: 'ISCA',
              year: 2020,
            },
          ],
        },
        {
          id: 'processing-in-memory-pim',
          title: 'Processing-in-Memory (PIM): Putting ALUs Directly Inside DRAM Banks',
          subtitle: 'When moving 64 bits off DRAM burns 100× more energy than computing on them, move the compute next to the memory sense amplifiers.',
          tag: 'Near-Memory Compute',
          fragments: 2,
          takeaway: 'PIM unlocks 4×–8× higher internal bank-level DRAM bandwidth by executing memory-bound GEMV, embedding lookups, and DB scans right beside DRAM banks before hitting narrow memory channels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <PimBankDiagramSvg />
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Internal Bank Wall
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      DRAM banks hold 1–8 KiB row buffers with <strong>4×–16× higher bandwidth</strong> than narrow
                      off-chip channels — wasted on <code>GEMV</code> round-trips.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. UPMEM &amp; HBM-PIM
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem', lineHeight: 1.4 }}>
                      <li><strong>UPMEM DIMM:</strong> 128 tiny RISC PIM <strong>DPUs</strong> (<em>DRAM Processing Units</em> — distinct from Ch. 10’s SmartNIC <em>Data Processing Units</em>!) per DIMM (~64 MiB bank each).</li>
                      <li><strong>Samsung Aquabolt-XL (HBM-PIM):</strong> 16-wide FP16 PCUs beside HBM banks (2–4× GEMV speedup).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Physics Limits
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem', lineHeight: 1.4 }}>
                      <li><strong>DRAM Process:</strong> ~3× slower ALUs; heat doubles refresh rate.</li>
                      <li><strong>Capacity &amp; Partitioning:</strong> ~15–25% density loss; best for local <code>GEMV</code>/scans.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Processing-in-Memory', 'PIM', 'UPMEM', 'Samsung HBM-PIM', 'Aquabolt-XL', 'DRAM bank', 'row buffer'],
          notes: (
            <>
              <p>
                Notice the distinction between two flavors of memory-centric compute (and note that UPMEM’s DRAM
                Processing Unit is distinct from Chapter 10’s SmartNIC Data Processing Unit):
              </p>
              <ul>
                <li>
                  <strong>Near-Memory Processing (NMP / Digital PIM — UPMEM, Samsung HBM-PIM Aquabolt-XL, SK hynix AiM):</strong>{' '}
                  Conventional digital CMOS ALUs fabricated on the DRAM die (right next to the bank sense amplifiers) or
                  on the HBM base logic die. Already shipping in commercial prototypes and targeted directly at
                  memory-bound LLM decode (<code>GEMV</code>) and recommender embedding reductions.
                </li>
                <li>
                  <strong>Analog Compute-in-Memory (Analog CiM / ReRAM / MRAM crossbars):</strong> Research frontier
                  using Ohm’s Law (<MathFormula tex="I = G \cdot V" />) and Kirchhoff’s Current Law to sum analog multiply-accumulates inside
                  non-volatile memory arrays in a single pulse — extraordinarily energy-efficient, but constrained by
                  ADC/DAC area overhead and analog noise drift (requiring low-bit quantization).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Hardware Architecture and Software Stack for PIM Based on Commercial DRAM Technology',
              authors: 'Sukhan Lee, Shin-haeng Kang, Jaehoon Lee, Hyeonsu Kim, Eojin Lee, et al.',
              venue: 'ISCA',
              year: 2021,
            },
          ],
        },
        {
          id: 'silicon-photonics-and-cpo',
          title: 'Silicon Photonics & Co-Packaged Optics (CPO): Beating the 224G Copper Wall',
          subtitle: 'When electrical signals die after 1 meter of copper at 224 Gbps/lane, photonics must move directly onto the accelerator package.',
          tag: 'Optical Interconnects',
          takeaway: 'Co-Packaged Optics eliminates long lossy PCB copper traces and DSP retimers, cutting optical interconnect energy from ~15–20 pJ/bit to <5 pJ/bit and extending multi-Tbps fabrics across rows.',
          visual: <CoPackagedOpticsSvg />,
          terms: ['Silicon Photonics', 'Co-Packaged Optics', 'CPO', '224G SerDes', 'PAM4', 'skin effect', 'DWDM', 'pJ/bit'],
          notes: (
            <>
              <p>
                Why did NVIDIA GB200 NVL72 cram 72 GPUs into a single liquid-cooled rack connected by a dense passive
                copper backplane (~5,000 coaxial copper cables)? Because at <strong>224 Gbps/lane (PAM4</strong> —
                4-level Pulse Amplitude Modulation encoding 2 bits per symbol), high-frequency electromagnetic{' '}
                <strong>skin effect</strong> and PCB dielectric loss attenuate copper signals exponentially with distance
                — passive copper reach collapses to <strong>~1–2 meters</strong>!
              </p>
              <p>
                Beyond a single rack, clusters must switch to optical fibers. Historically, transceivers sat on the
                front faceplate of the chassis (OSFP / QSFP-DD pluggables), forcing the ASIC to drive a lossy 20 cm
                copper trace through expensive power-hungry <strong>DSP</strong> (Digital Signal Processor) retimers in
                the <strong>SerDes</strong> (Serializer/Deserializer, ~15–20 pJ/bit). At 100+ Tbps switch radix,
                pluggable optics alone can burn <strong>&gt;1,000–2,000 W per switch</strong>!
              </p>
              <p>
                <strong>Co-Packaged Optics (CPO)</strong> fabricates silicon photonic optical engines (microring
                modulators and germanium photodetectors etched in standard CMOS silicon) and mounts them right beside
                the switch or GPU die on the same organic/interposer substrate:
              </p>
              <ul>
                <li>
                  <strong>~3–4× Lower I/O Energy:</strong> Shortening the electrical trace to ~1 cm eliminates heavy
                  long-reach SerDes DSPs, dropping link energy from ~15–20 pJ/bit down to <strong>&lt;5 pJ/bit</strong>.
                </li>
                <li>
                  <strong>External Laser Sources (ELS):</strong> Lasers hate hot 90 °C GPU packages and are the #1
                  component to wear out; modern CPO keeps lasers in cool, field-replaceable front-panel modules feeding
                  continuous-wave light into the package via polarization-maintaining fibers.
                </li>
                <li>
                  <strong>Optical Scale-Up Future:</strong> Pairing CPO with wavelength-division multiplexing (DWDM —
                  carrying 8–16 wavelengths/colors down one fiber) is the primary path to scaling coherent NVLink/ICI
                  domains from 72 chips up to <strong>1,000+ accelerators across multiple racks</strong>!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'ai-silicon-architecture-check',
          title: 'Retrieval Check: Matching AI Workload Bottlenecks to Specialized Silicon',
          subtitle: 'Diagnose three distinct production AI workloads and select the silicon architecture engineered for each bottleneck.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Select optimal silicon for: (1) Batch=1 70B decode (>800 tok/s SLO); (2) Batch=256 1T MoE training; (3) 10 TB low-AI embedding lookups."
              prompt="Which silicon pairing matches each workload's Roofline & fabric bottleneck?"
              options={[
                {
                  id: 'a',
                  label: '(1) On-chip SRAM (Groq/Cerebras) · (2) NVL72 / TPU + OCS · (3) PIM or Grace/CXL RAM',
                  detail: 'Matches batch-1 HBM wall → SRAM BW, MoE collectives → NVSwitch/OCS, TB lookups → PIM/coherent RAM',
                },
                {
                  id: 'b',
                  label: '(1) AVX-512 server CPU · (2) Single Groq LPU · (3) PCIe Gen4 GPU',
                  detail: 'DDR5 lacks decode BW (~460 GB/s), 1 Groq chip holds 230 MB SRAM, PCIe Gen4 chokes 10 TB lookups',
                },
                {
                  id: 'c',
                  label: '(1) FP32 GPU batch=1 · (2) 10 GbE cluster · (3) 230 MB on-chip SRAM',
                  detail: 'FP32 doubles HBM bytes vs FP16, 10 GbE stalls AllReduce, 10 TB cannot fit in 230 MB SRAM',
                },
                {
                  id: 'd',
                  label: '(1) Faster Tensor Core clocks · (2) Faster clocks · (3) Same HBM, faster clocks',
                  detail: 'Batch-1 decode (AI ≈ 2) and embedding lookups (AI < 1) gain ~0% from faster compute clocks alone',
                },
              ]}
              correctId="a"
              explanation="Workload (1) is violently memory-bandwidth-bound (batch=1 GEMV has AI ≈ 2 FLOPs/byte), so keeping weights in on-chip SRAM (Groq TSP / Cerebras WSE-3) beats off-chip HBM latency by 5×–10×. Workload (2) needs both massive HBM3e capacity and ultra-high-bandwidth AllReduce/All-to-All fabrics — exactly what NVIDIA NVL72 (NVLink 5 + NVSwitch SHARP) and Google TPU Pods (3D Torus + Optical Circuit Switches) optimize. Workload (3) has gigantic capacity and <1 FLOP/byte arithmetic intensity, making PIM (UPMEM / HBM-PIM) or coherent high-capacity memory (Grace NVLink-C2C / CXL.mem) ideal."
            />
          ),
          terms: ['Roofline Model', 'Groq LPU', 'Cerebras WSE-3', 'NVL72', 'TPU OCS', 'PIM'],
          notes: (
            <p>
              In the post-Moore era, there is no single “best chip”: Staff architects match each workload’s{' '}
              <strong>Arithmetic Intensity</strong>, <strong>Working-Set Capacity</strong>, and{' '}
              <strong>Collective Communication Pattern</strong> to the right heterogeneous silicon!
            </p>
          ),
        },
      ],
    },
  ],
};
