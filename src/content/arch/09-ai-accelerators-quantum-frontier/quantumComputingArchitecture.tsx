import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { QuantumQubitCircuitLab } from './labs/QuantumQubitCircuitLab';

function BlochSphereSvg() {
  return (
    <svg
      viewBox="0 0 820 255"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Bloch sphere geometric representation of a single qubit showing poles |0> and |1>, polar probability angle theta, and azimuthal relative phase angle phi separating |+> and |->"
    >
      {/* Left: Bloch Sphere */}
      <rect x="14" y="12" width="388" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="208" y="33" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--text)">
        The Bloch Sphere (1-Qubit Pure State Geometry)
      </text>

      {/* Outer sphere & equator ellipse */}
      <circle cx="195" cy="136" r="82" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <ellipse cx="195" cy="136" rx="82" ry="25" fill="none" stroke="var(--accent-border)" strokeWidth="1.4" strokeDasharray="4 3" />

      {/* Axes */}
      <line x1="195" y1="44" x2="195" y2="228" stroke="var(--text-faint)" strokeWidth="1.2" />
      <line x1="106" y1="136" x2="284" y2="136" stroke="var(--text-faint)" strokeWidth="1.2" />
      <line x1="158" y1="168" x2="232" y2="104" stroke="var(--text-faint)" strokeWidth="1.1" strokeDasharray="3 3" />

      {/* Poles & Equator States */}
      <circle cx="195" cy="54" r="4.5" fill="var(--accent)" />
      <text x="206" y="54" fontSize="11" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--accent)">|0⟩ (North: P(0)=100%)</text>

      <circle cx="195" cy="218" r="4.5" fill="var(--teal)" />
      <text x="206" y="226" fontSize="11" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--teal)">|1⟩ (South: P(1)=100%)</text>

      <circle cx="159" cy="157" r="4.5" fill="var(--ok)" />
      <text x="90" y="168" fontSize="10.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">|+⟩ (+phase)</text>

      <circle cx="231" cy="115" r="4.5" fill="var(--warn)" />
      <text x="238" y="114" fontSize="10.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--warn)">|−⟩ (−phase)</text>

      <circle cx="277" cy="136" r="4" fill="var(--purple)" />
      <text x="285" y="140" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">|+i⟩</text>

      {/* State vector arrow |psi> */}
      <line x1="195" y1="136" x2="151" y2="90" stroke="var(--danger)" strokeWidth="2.8" />
      <circle cx="151" cy="90" r="5" fill="var(--danger)" />
      <text x="118" y="84" fontSize="11" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--danger)">|ψ⟩</text>

      {/* Polar angle arc theta */}
      <path d="M 195 104 A 32 32 0 0 0 173 113" fill="none" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="179" y="99" fontSize="10" fontWeight="700" fill="var(--danger)">θ</text>

      {/* Azimuthal phase arc phi */}
      <path d="M 181 148 A 28 11 0 0 0 218 143" fill="none" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="206" y="156" fontSize="10" fontWeight="700" fill="var(--warn)">φ</text>

      {/* Right: Probability vs Signed Amplitude Comparison */}
      <rect x="418" y="12" width="388" height="232" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="612" y="33" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--text)">
        Why Relative Phase (φ) Matters: |+⟩ vs. |−⟩
      </text>

      {/* |+> Box */}
      <rect x="434" y="48" width="356" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="448" y="68" fontSize="10.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
        |+⟩ = (+1/√2)|0⟩ + (+1/√2)|1⟩
      </text>
      <text x="448" y="86" fontSize="8.8" fill="var(--text-secondary)">
        Measurement odds: P(0) = (+1/√2)² = 50% · P(1) = (+1/√2)² = 50%
      </text>
      <text x="448" y="106" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Apply Hadamard H(|+⟩) → |0⟩ with 100% certainty!
      </text>

      {/* |-> Box */}
      <rect x="434" y="132" width="356" height="72" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="448" y="152" fontSize="10.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--warn)">
        |−⟩ = (+1/√2)|0⟩ − (1/√2)|1⟩
      </text>
      <text x="448" y="170" fontSize="8.8" fill="var(--text-secondary)">
        Measurement odds: P(0) = (+1/√2)² = 50% · P(1) = (−1/√2)² = 50%
      </text>
      <text x="448" y="190" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Apply Hadamard H(|−⟩) → |1⟩ with 100% certainty!
      </text>

      <text x="612" y="226" textAnchor="middle" fontSize="7.7" fontWeight="650" fill="var(--text-muted)">
        θ sets P(0)/P(1); φ sets phase — invisible alone, decisive under interference!
      </text>
    </svg>
  );
}

function InterferenceContrastSvg() {
  return (
    <svg
      viewBox="0 0 820 235"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Contrast between two classical random coin flips giving 50-50 probability versus two quantum Hadamard gates where opposite-signed amplitudes cancel |1> to 0% and reinforce |0> to 100%"
    >
      {/* Left: Classical Probabilistic Coin */}
      <rect x="14" y="12" width="380" height="210" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="204" y="34" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--danger)">
        Classical Random Coin: Probabilities Always ≥ 0
      </text>

      <rect x="30" y="96" width="52" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="56" y="116" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">0</text>

      {/* Step 1 Coin */}
      <line x1="82" y1="112" x2="132" y2="74" stroke="var(--text-muted)" strokeWidth="1.8" />
      <line x1="82" y1="112" x2="132" y2="150" stroke="var(--text-muted)" strokeWidth="1.8" />
      <text x="98" y="84" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.5</text>
      <text x="98" y="147" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.5</text>

      <rect x="132" y="58" width="54" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="159" y="77" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">0 (50%)</text>
      <rect x="132" y="136" width="54" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="159" y="155" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">1 (50%)</text>

      {/* Step 2 Coin */}
      <line x1="186" y1="73" x2="246" y2="73" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="186" y1="73" x2="246" y2="150" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="186" y1="151" x2="246" y2="73" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="186" y1="151" x2="246" y2="151" stroke="var(--text-muted)" strokeWidth="1.6" />

      <rect x="246" y="54" width="132" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="312" y="71" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0: 0.25 + 0.25
      </text>
      <text x="312" y="86" textAnchor="middle" fontSize="9.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--danger)">
        = 50% (Still random!)
      </text>

      <rect x="246" y="130" width="132" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="312" y="147" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1: 0.25 + 0.25
      </text>
      <text x="312" y="162" textAnchor="middle" fontSize="9.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--danger)">
        = 50% (Cannot cancel!)
      </text>

      <text x="204" y="202" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Two positive probabilities can NEVER cancel out to zero.
      </text>

      {/* Right: Quantum Hadamard Interference */}
      <rect x="414" y="12" width="392" height="210" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="610" y="34" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--ok)">
        Quantum H → H: Signed Amplitudes Interfere!
      </text>

      <rect x="430" y="96" width="52" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="456" y="116" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">|0⟩</text>

      {/* Step 1 H */}
      <line x1="482" y1="112" x2="534" y2="74" stroke="var(--accent)" strokeWidth="2" />
      <line x1="482" y1="112" x2="534" y2="150" stroke="var(--accent)" strokeWidth="2" />
      <text x="488" y="83" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">+1/√2</text>
      <text x="488" y="149" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">+1/√2</text>

      <rect x="534" y="58" width="58" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="563" y="77" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">|0⟩ (+)</text>
      <rect x="534" y="136" width="58" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="563" y="155" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">|1⟩ (+)</text>

      {/* Step 2 H (note negative branch |1> -> |1> carries -1/√2!) */}
      <line x1="592" y1="73" x2="652" y2="73" stroke="var(--ok)" strokeWidth="2" />
      <line x1="592" y1="151" x2="652" y2="73" stroke="var(--ok)" strokeWidth="2" />
      <line x1="592" y1="73" x2="652" y2="151" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="592" y1="151" x2="652" y2="151" stroke="var(--warn)" strokeWidth="2.4" strokeDasharray="4 2" />
      <text x="618" y="167" textAnchor="middle" fontSize="8.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--warn)">−1/2!</text>

      <rect x="652" y="52" width="140" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="722" y="69" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        |0⟩: +½ + ½ = +1
      </text>
      <text x="722" y="86" textAnchor="middle" fontSize="9.4" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--ok)">
        P(|0⟩) = 100% (Constructive)
      </text>

      <rect x="652" y="128" width="140" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="722" y="145" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        |1⟩: +½ − ½ = 0
      </text>
      <text x="722" y="162" textAnchor="middle" fontSize="9.4" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--warn)">
        P(|1⟩) = 0% (Destructive!)
      </text>

      <text x="610" y="202" textAnchor="middle" fontSize="7.8" fontWeight="650" fill="var(--text-secondary)">
        Quantum algorithms align phases so wrong answers cancel &amp; right answers add!
      </text>
    </svg>
  );
}

function CryogenicQuantumStackSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Full-stack superconducting quantum computer architecture from 300K classical host and real-time QEC decoder down through 50K and 4K microwave control stages to the 15 millikelvin mixing chamber QPU"
    >
      {/* Temperature axis on left */}
      <defs>
        <linearGradient id="cryoGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--danger)" />
          <stop offset="50%" stopColor="var(--accent)" />
          <stop offset="100%" stopColor="var(--teal)" />
        </linearGradient>
      </defs>
      <rect x="20" y="18" width="14" height="228" rx="7" fill="url(#cryoGrad)" />
      <text x="42" y="34" fontSize="9.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--danger)">300 K</text>
      <text x="42" y="114" fontSize="9.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--accent)">50K–4K</text>
      <text x="42" y="220" fontSize="9.5" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--teal)">15 mK</text>

      {/* Layer 1: 300 K Room-Temp Host & Real-Time QEC Decoder */}
      <rect x="104" y="14" width="698" height="62" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="120" y="34" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        1. Classical Control Host &amp; Real-Time QEC Decoder (300 K · Room Temp)
      </text>
      <text x="120" y="51" fontSize="8.8" fill="var(--text-secondary)">
        Compiles circuits (OpenQASM / QIR = Quantum Intermediate Representation) → microwave pulses · FPGA decoder (&lt;1 µs)
      </text>
      <text x="120" y="66" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        If classical decoder lags behind the ~1 µs QEC cycle, errors pile up exponentially ("decoder backlog problem")!
      </text>

      {/* Down/Up signal arrows */}
      <line x1="280" y1="76" x2="280" y2="96" stroke="var(--accent)" strokeWidth="2.2" />
      <polygon points="275,92 280,100 285,92" fill="var(--accent)" />
      <text x="290" y="91" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">4–8 GHz Control Pulses</text>

      <line x1="600" y1="100" x2="600" y2="80" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="595,84 600,76 605,84" fill="var(--ok)" />
      <text x="610" y="91" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">Digitized QEC Syndromes</text>

      {/* Layer 2: 50K -> 4K Cryo-CMOS / FPGA Control & RF Attenuation */}
      <rect x="104" y="100" width="698" height="64" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="120" y="120" fontSize="10.8" fontWeight="750" fill="var(--accent)">
        2. Microwave Pulse Generators, Cryo-CMOS &amp; Thermal Attenuators (50 K → 4 K)
      </text>
      <text x="120" y="137" fontSize="8.8" fill="var(--text-secondary)">
        High-speed DACs/FPGAs synthesize Gaussian RF pulses · HEMT (High-Electron-Mobility Transistor) cryo-amps boost readout
      </text>
      <text x="120" y="152" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        60+ dB coax attenuation blocks 300 K blackbody photons · Moving Cryo-CMOS to 4 K solves the 1,000-coax-cable wiring bottleneck!
      </text>

      <line x1="280" y1="164" x2="280" y2="184" stroke="var(--teal)" strokeWidth="2.2" />
      <polygon points="275,180 280,188 285,180" fill="var(--teal)" />
      <line x1="600" y1="188" x2="600" y2="168" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="595,172 600,164 605,172" fill="var(--ok)" />

      {/* Layer 3: 15 mK Mixing Chamber QPU */}
      <rect x="104" y="188" width="698" height="64" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="120" y="208" fontSize="10.8" fontWeight="750" fill="var(--teal)">
        3. Dilution Refrigerator Mixing Chamber: Superconducting Transmon QPU (15 mK = −273.135 °C!)
      </text>
      <text x="120" y="225" fontSize="8.8" fill="var(--text-secondary)">
        ~180× colder than deep space (2.7 K) so thermal noise kBT ≪ ℏω · Josephson junctions + tunable couplers + dispersive readout resonators
      </text>
      <text x="120" y="240" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        Cooling budget at 15 mK is only ~10–20 microwatts — zero classical logic can live at the mixing plate!
      </text>
    </svg>
  );
}

function SurfaceCodeLatticeSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Distance-3 Surface Code checkerboard with 9 data qubits interleaved with X-stabilizer and Z-stabilizer ancilla qubits feeding a classical real-time decoder"
    >
      {/* Left: d=3 Rotated Surface Code Patch */}
      <rect x="14" y="12" width="380" height="226" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="204" y="33" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--text)">
        Rotated Surface Code Patch (Distance d = 3 → 1 Logical Qubit)
      </text>

      {/* Checkerboard Plaquettes (2x2 interior) */}
      <rect x="116" y="64" width="68" height="68" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="150" y="102" textAnchor="middle" fontSize="10.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--accent)">Z-Stab</text>

      <rect x="184" y="64" width="68" height="68" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="218" y="102" textAnchor="middle" fontSize="10.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--purple)">X-Stab</text>

      <rect x="116" y="132" width="68" height="68" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="150" y="170" textAnchor="middle" fontSize="10.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--purple)">X-Stab</text>

      <rect x="184" y="132" width="68" height="68" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="218" y="170" textAnchor="middle" fontSize="10.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--accent)">Z-Stab</text>

      {/* 3x3 Data Qubits on vertices */}
      {[64, 132, 200].map((y, r) =>
        [116, 184, 252].map((x, c) => {
          const isFault = r === 1 && c === 1;
          return (
            <g key={`${r}-${c}`}>
              <circle
                cx={x}
                cy={y}
                r="11"
                fill={isFault ? 'var(--danger)' : 'var(--bg-elevated)'}
                stroke={isFault ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth="2.2"
              />
              <text
                x={x}
                y={y + 3.5}
                textAnchor="middle"
                fontSize="8.8"
                fontWeight="750"
                fontFamily="var(--font-mono)"
                fill={isFault ? '#ffffff' : 'var(--ok)'}
              >
                {isFault ? 'X!' : `D${r * 3 + c}`}
              </text>
            </g>
          );
        })
      )}

      {/* Legend */}
      <text x="204" y="226" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        d=3: 17 physical qubits (9 data + 8 ancillas); X! flips adjacent Z-Stabs!
      </text>

      {/* Right: Willow Below-Threshold Milestone & qLDPC */}
      <rect x="414" y="12" width="392" height="226" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="610" y="33" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--ok)">
        Below-Threshold QEC Scaling: Willow (2024) &amp; qLDPC
      </text>

      {/* Distance scaling ladder (Google Willow Nature 2024: Λ = 2.14 ± 0.02) */}
      {[
        { d: 'd = 3 (17 phys: 9D+8A)', err: '~0.65% / cycle', w: 224, tone: 'var(--warn)' },
        { d: 'd = 5 (49 phys: 25D+24A)', err: '~0.30% / cyc (÷2.14!)', w: 105, tone: 'var(--accent)' },
        { d: 'd = 7 (101 phys: 49D+52A)', err: '0.143% ± 0.003% (÷2.14!)', w: 50, tone: 'var(--ok)' },
      ].map((row, idx) => (
        <g key={row.d}>
          <text x="430" y={58 + idx * 36} fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {row.d}
          </text>
          <rect x="430" y={63 + idx * 36} width="356" height="14" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
          <rect x="430" y={63 + idx * 36} width={row.w} height="14" rx="3" fill={row.tone} />
          <text x="780" y={73.5 + idx * 36} textAnchor="end" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {row.err}
          </text>
        </g>
      ))}

      {/* Surface Code vs qLDPC overhead box */}
      <rect x="430" y="164" width="358" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="442" y="182" fontSize="8.7" fontWeight="750" fill="var(--purple)">
        Overhead War: Surface Codes vs. qLDPC (Nature 2024)
      </text>
      <text x="442" y="198" fontSize="7.8" fill="var(--text-secondary)">
        • 2D Surface Code: ~1,000+ physical qubits / logical qubit
      </text>
      <text x="442" y="214" fontSize="7.8" fontWeight="650" fill="var(--ok)">
        • IBM Gross qLDPC [[144,12,12]]: 12 logical in 288 phys (~10× less!)
      </text>
    </svg>
  );
}

function QuantumSpeedupBoundarySvg() {
  return (
    <svg
      viewBox="0 0 820 144"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Complexity scaling comparison showing exponential quantum advantage for Shor factoring and chemistry simulation versus quadratic-only Grover speedup and classical I/O dominance"
    >
      {[
        { x: 12, w: 192, title: 'Shor (1994): Exponential', sub: 'O(n³) vs exp(n¹/³)', badge: 'Breaks RSA / ECC', tone: 'var(--danger)', bg: 'var(--danger-soft)' },
        { x: 214, w: 192, title: 'Simulation: Native O(N)', sub: 'N logical qubits vs 2ᴺ RAM', badge: 'Catalysts / Materials', tone: 'var(--ok)', bg: 'var(--ok-soft)' },
        { x: 416, w: 192, title: 'Grover (1996): O(√N)', sub: 'Quadratic black-box only', badge: 'AES-256 Stays Safe', tone: 'var(--warn)', bg: 'var(--warn-soft)' },
        { x: 618, w: 190, title: 'Classical Silicon Wins', sub: 'GHz clock · TB/s I/O · No QRAM', badge: 'OLTP · LLMs · Sorting', tone: 'var(--purple)', bg: 'var(--purple-soft)' },
      ].map((card) => (
        <g key={card.title}>
          <rect x={card.x} y="10" width={card.w} height="124" rx="9" fill={card.bg} stroke={card.tone} strokeWidth="1.5" />
          <text x={card.x + card.w / 2} y="34" textAnchor="middle" fontSize="10.2" fontWeight="750" fill={card.tone}>
            {card.title}
          </text>
          <text x={card.x + card.w / 2} y="62" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
            {card.sub}
          </text>
          <rect x={card.x + 14} y="82" width={card.w - 28} height="34" rx="6" fill="var(--bg-elevated)" stroke={card.tone} />
          <text x={card.x + card.w / 2} y="103" textAnchor="middle" fontSize="9" fontWeight="700" fill={card.tone}>
            {card.badge}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ModalityTradeoffSvg() {
  return (
    <svg
      viewBox="0 0 820 128"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Physical qubit modality bar comparison across gate speed, 2-qubit fidelity, and connectivity"
    >
      <rect x="12" y="8" width="796" height="112" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="26" y="27" fontSize="9.8" fontWeight="750" fill="var(--text)">
        Hardware Tradeoff Spectrum: Speed vs. 2-Qubit Fidelity &amp; Connectivity
      </text>
      {[
        { y: 40, name: 'Superconducting (Willow)', speed: '~30 ns (1,000× faster)', w: 290, fid: '99.7% · 2D Grid · 15 mK', tone: 'var(--accent)' },
        { y: 66, name: 'Neutral Atom (QuEra/Harvard)', speed: '~1 µs (Rydberg)', w: 185, fid: '99.5%+ · Dynamic Shuttling', tone: 'var(--purple)' },
        { y: 92, name: 'Trapped Ion (Quantinuum)', speed: '~30 µs', w: 90, fid: '99.9%+ · All-to-All · Vacuum', tone: 'var(--ok)' },
      ].map((r) => (
        <g key={r.name}>
          <text x="26" y={r.y + 13} fontSize="8.8" fontWeight="700" fill={r.tone}>{r.name}</text>
          <rect x="214" y={r.y + 2} width="300" height="14" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
          <rect x="214" y={r.y + 2} width={r.w} height="14" rx="3" fill={r.tone} />
          <text x="526" y={r.y + 13} fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {r.speed} | {r.fid}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const quantumComputingArchitectureTopic: Topic = {
  id: 'quantum-computing-architecture',
  number: '12.2',
  title: 'Quantum Computing Architecture from First Principles',
  summary:
    'A rigorous, zero-quantum-physics-assumed Staff Engineer blueprint: qubits as complex probability amplitudes, superposition, relative phase, measurement collapse, no-cloning, interference, entanglement, unitary gates, Shor/Grover complexity bounds, cryogenic hardware stacks, and below-threshold QEC.',
  status: 'ready',
  sections: [
    {
      id: 'quantum-first-principles-concept',
      number: '12.2.1',
      title: 'Qubits, Superposition, Measurement Collapse, Interference & Entanglement',
      depth: 'concept',
      summary:
        'Build an exact linear-algebra mental model of quantum information from scratch — replacing pop-science myths with probability amplitudes, relative phase, destructive interference, and multi-qubit tensor states.',
      prerequisites: ['Basic linear algebra (2D vectors, complex signs) & classical binary logic (Arch Ch. 1)'],
      terms: [
        'qubit',
        'probability amplitude',
        'Born rule',
        'superposition',
        'relative phase',
        'Bloch sphere',
        'measurement collapse',
        'No-Cloning Theorem',
        'quantum interference',
        'destructive interference',
        'entanglement',
        'Bell state',
      ],
      slides: [
        {
          id: 'classical-bit-vs-qubit',
          title: 'Classical Bit vs. Probabilistic Coin vs. Qubit (Kill the Pop-Science Myth!)',
          subtitle: 'A qubit is NOT "trying 0 and 1 in parallel like a 2-core CPU" — it is a 2D complex unit vector of probability amplitudes.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'A qubit stores two complex probability amplitudes α and β satisfying |α|² + |β|² = 1; unlike probabilities, amplitudes can be negative or complex — enabling cancellation.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--text-muted)', height: '100%' }}>
                  <div className="panel-box-title">1. Classical Deterministic Bit</div>
                  <MathFormula tex="b \in \{0, 1\}" display />
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Represented physically by a transistor voltage (e.g., <code>0 V</code> = <code>0</code>,{' '}
                    <code>0.8 V</code> = <code>1</code>). Always sits strictly in one state, can be read infinitely
                    without changing, and can be copied with a wire fanout.
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Classical Probabilistic Coin
                  </div>
                  <MathFormula tex="p_0 + p_1 = 1,\quad p_0, p_1 \in [0, 1]" display />
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    A randomized algorithm tracks real, <strong>non-negative</strong> probabilities (e.g., 50% heads,
                    50% tails). Crucial limit: non-negative numbers can only <em>add</em> — two paths to a wrong answer
                    can never cancel out!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    3. Quantum Bit (Qubit)
                  </div>
                  <MathFormula tex="|\psi\rangle = \alpha|0\rangle + \beta|1\rangle,\quad |\alpha|^2 + |\beta|^2 = 1" display />
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Here <MathFormula tex="\alpha, \beta \in \mathbb{C}" /> are <strong>probability amplitudes</strong>{' '}
                    (they can be positive, <strong>negative</strong>, or complex!). Measuring yields <code>0</code>{' '}
                    with probability <MathFormula tex="|\alpha|^2" /> and <code>1</code> with{' '}
                    <MathFormula tex="|\beta|^2" />.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['qubit', 'ket notation', 'probability amplitude', 'Born rule', 'L2 norm'],
          notes: (
            <>
              <p>
                Don’t be intimidated by Dirac’s “ket” notation <MathFormula tex="|\psi\rangle" /> — it is literally
                just computer-science shorthand for a column vector!
              </p>
              <MathFormula
                tex="|0\rangle = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad |1\rangle = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad |\psi\rangle = \begin{bmatrix} \alpha \\ \beta \end{bmatrix}"
                display
              />
              <p>
                Notice the single mathematical difference that separates all of quantum computing from classical
                probability theory: classical probabilities preserve the <strong>L₁ norm</strong> (
                <MathFormula tex="p_0 + p_1 = 1" /> with <MathFormula tex="p_i \ge 0" />), whereas quantum amplitudes
                preserve the <strong>L₂ norm</strong> (<MathFormula tex="|\alpha|^2 + |\beta|^2 = 1" /> with{' '}
                <MathFormula tex="\alpha, \beta \in \mathbb{C}" />).
              </p>
              <Callout kind="pitfall" title="Kill the Worst Pop-Science Myth Right Now">
                You have probably heard: <em>“A quantum computer tries every possible answer at the same time!”</em>{' '}
                That is dangerously misleading! If you put 100 qubits into an equal superposition of all{' '}
                <MathFormula tex="2^{100}" /> answers and simply measure them, you get <strong>one completely random
                wrong answer</strong> with probability <MathFormula tex="1 - 2^{-100}" />! You only get a speedup when
                an algorithm choreographs amplitude signs so wrong answers cancel out before you measure.
              </Callout>
            </>
          ),
        },
        {
          id: 'superposition-relative-phase-bloch',
          title: 'Superposition & Relative Phase: The Bloch Sphere Mental Model',
          subtitle: 'Two quantum states can have identical 50%/50% measurement odds yet behave completely oppositely under the next gate.',
          tag: 'Superposition & Phase',
          takeaway: 'Superposition is a linear combination of |0⟩ and |1⟩; its relative phase (sign/angle φ) is invisible to a single measurement but governs how amplitudes interfere later.',
          visual: <BlochSphereSvg />,
          terms: ['superposition', 'relative phase', 'Bloch sphere', '|+⟩ state', '|−⟩ state'],
          notes: (
            <>
              <p>
                Any single-qubit pure state can be parameterized up to an unobservable global phase as a point on the
                surface of a unit sphere called the <strong>Bloch Sphere</strong>:
              </p>
              <MathFormula
                tex="|\psi\rangle = \cos\!\left(\frac{\theta}{2}\right)|0\rangle + e^{i\phi}\sin\!\left(\frac{\theta}{2}\right)|1\rangle"
                display
              />
              <ul>
                <li>
                  <strong>Polar angle (latitude) <MathFormula tex="\theta \in [0, \pi]" />:</strong> Controls the
                  measurement probability bias. North pole (<MathFormula tex="\theta = 0" />) is strictly{' '}
                  <MathFormula tex="|0\rangle" />; South pole (<MathFormula tex="\theta = \pi" />) is strictly{' '}
                  <MathFormula tex="|1\rangle" />; the entire equator (<MathFormula tex="\theta = \pi/2" />) gives
                  50% <code>0</code> and 50% <code>1</code>.
                </li>
                <li>
                  <strong>Azimuthal angle (longitude) <MathFormula tex="\phi \in [0, 2\pi)" />:</strong> Controls the{' '}
                  <strong>relative phase</strong> between <MathFormula tex="|0\rangle" /> and{' '}
                  <MathFormula tex="|1\rangle" />. On opposite sides of the equator sit{' '}
                  <MathFormula tex="|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle + |1\rangle)" /> (<MathFormula tex="\phi=0" />)
                  and <MathFormula tex="|-\rangle = \frac{1}{\sqrt{2}}(|0\rangle - |1\rangle)" /> (<MathFormula tex="\phi=\pi" />).
                  They have <em>identical</em> measurement probabilities (50%/50%), yet applying a Hadamard gate sends{' '}
                  <MathFormula tex="|+\rangle \to |0\rangle" /> (100%) and{' '}
                  <MathFormula tex="|-\rangle \to |1\rangle" /> (100%)!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'measurement-collapse-and-no-cloning',
          title: 'Measurement Collapse & The No-Cloning Theorem: Two Brutal Hardware Laws',
          subtitle: 'Reading destroys quantum state, and physics forbids copying an unknown qubit — breaking nearly every classical CPU & ECC assumption.',
          tag: 'System Invariants',
          fragments: 1,
          takeaway: 'Measurement yields only 1 classical bit per qubit and destroys the superposition; No-Cloning forbids wire fanout, state checkpoints, and classical 0→000 repetition codes.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Law 1: Measurement Collapse (Born Rule)
                  </div>
                  <MathFormula
                    tex="\alpha|0\rangle + \beta|1\rangle \;\xrightarrow{\text{Measure}}\; \begin{cases} 0 & \text{prob } |\alpha|^2 \text{ (state becomes } |0\rangle) \\ 1 & \text{prob } |\beta|^2 \text{ (state becomes } |1\rangle) \end{cases}"
                    display
                  />
                  <ul style={{ margin: '0.45rem 0 0', paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.32rem', lineHeight: 1.48 }}>
                    <li>
                      <strong>Hidden State:</strong> You NEVER directly read the floating-point numbers{' '}
                      <MathFormula tex="\alpha, \beta" /> from hardware! One circuit execution returns <strong>one
                      classical bit per qubit</strong>.
                    </li>
                    <li>
                      <strong>Irreversible Collapse:</strong> Reading immediately snaps the qubit to{' '}
                      <MathFormula tex="|0\rangle" /> or <MathFormula tex="|1\rangle" />, permanently erasing its
                      superposition and phase.
                    </li>
                    <li>
                      <strong>Shot-Based Execution:</strong> To estimate probabilities, QPUs re-run the entire circuit
                      hundreds or thousands of times (“shots”).
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Law 2: The No-Cloning Theorem (Wootters &amp; Zurek, 1982)
                  </div>
                  <MathFormula
                    tex="\nexists \text{ unitary } U : \; U(|\psi\rangle|0\rangle) = |\psi\rangle|\psi\rangle \quad \forall |\psi\rangle"
                    display
                  />
                  <ul style={{ margin: '0.45rem 0 0', paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.32rem', lineHeight: 1.48 }}>
                    <li>
                      <strong>3-Line Proof by Linearity:</strong> Suppose <MathFormula tex="U" /> copies{' '}
                      <MathFormula tex="|0\rangle \to |00\rangle" /> and <MathFormula tex="|1\rangle \to |11\rangle" />.
                      By linearity, <MathFormula tex="U((\alpha|0\rangle+\beta|1\rangle)|0\rangle) = \alpha|00\rangle + \beta|11\rangle" />{' '}
                      (an <em>entangled</em> state!) — NOT the cloned product{' '}
                      <MathFormula tex="\alpha^2|00\rangle + \alpha\beta|01\rangle + \alpha\beta|10\rangle + \beta^2|11\rangle" />!
                    </li>
                    <li>
                      <strong>Architectural Shockwave:</strong> Zero signal fanout (`1 wire → 2 gates`), zero
                      checkpoint/rollback <code>memcpy</code>, and classical Triple Modular Redundancy (
                      <code>0 → 000</code>) is physically impossible!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['measurement collapse', 'Born rule', 'shots', 'No-Cloning Theorem', 'linearity'],
          notes: (
            <>
              <p>
                As a systems engineer, appreciate how deeply <strong>No-Cloning</strong> reshapes hardware architecture:
              </p>
              <ul>
                <li>
                  In a classical CPU, you freely fan out a register wire to 6 ALU ports, snapshot registers into a
                  Reorder Buffer (Chapter 5), and protect DRAM with SECDED ECC bits by reading/copying bits.
                </li>
                <li>
                  In a quantum processor, you <em>can</em> copy known classical basis states (<code>CNOT</code> maps{' '}
                  <MathFormula tex="|00\rangle \to |00\rangle" /> and <MathFormula tex="|10\rangle \to |11\rangle" />),
                  but you <strong>cannot clone an unknown superposition</strong>. As we will see in Section 12.2.3,
                  Quantum Error Correction must instead entangle logical data across many physical qubits and measure
                  only multi-qubit <em>parities</em> so it learns what error occurred without ever learning the logical
                  state!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Single Quantum Cannot Be Cloned',
              authors: 'William K. Wootters, Wojciech H. Zurek',
              venue: 'Nature',
              year: 1982,
            },
          ],
        },
        {
          id: 'quantum-interference-real-engine',
          title: 'Quantum Interference: The REAL Source of Quantum Speedup',
          subtitle: 'Flip a classical coin twice and you stay 50/50. Apply Hadamard twice and destructive interference cancels |1⟩ to 0%.',
          tag: 'Core Engine',
          takeaway: 'Quantum speedup does NOT come from brute-force parallelism — it comes from choreographing constructive interference on correct answers and destructive interference on wrong answers.',
          visual: <InterferenceContrastSvg />,
          terms: ['quantum interference', 'constructive interference', 'destructive interference', 'Hadamard gate'],
          notes: (
            <>
              <p>
                This single diagram is the “Aha!” moment of all quantum computing. Follow the two paths from{' '}
                <MathFormula tex="|0\rangle" /> through two Hadamard gates (<MathFormula tex="H \cdot H" />):
              </p>
              <ol>
                <li>
                  First <MathFormula tex="H" /> splits <MathFormula tex="|0\rangle" /> into{' '}
                  <MathFormula tex="+\frac{1}{\sqrt{2}}|0\rangle + \frac{1}{\sqrt{2}}|1\rangle" />.
                </li>
                <li>
                  Second <MathFormula tex="H" /> transforms <MathFormula tex="|0\rangle \to \frac{|0\rangle + |1\rangle}{\sqrt{2}}" />{' '}
                  and <MathFormula tex="|1\rangle \to \frac{|0\rangle - |1\rangle}{\sqrt{2}}" /> (notice the minus sign!).
                </li>
                <li>
                  Collect terms:
                  <MathFormula
                    tex="\frac{1}{2}(|0\rangle + |1\rangle) + \frac{1}{2}(|0\rangle - |1\rangle) = \left(\tfrac{1}{2} + \tfrac{1}{2}\right)|0\rangle + \left(\tfrac{1}{2} - \tfrac{1}{2}\right)|1\rangle = 1\cdot|0\rangle + 0\cdot|1\rangle"
                    display
                  />
                </li>
              </ol>
              <Callout kind="invariant" title="Why Quantum Algorithms Are Hard to Invent">
                Designing a quantum algorithm (Shor, Grover, QPE) means finding a polynomial-depth circuit whose phases
                align so that all exponentially many <em>wrong</em> solution paths interfere destructively to{' '}
                <MathFormula tex="\approx 0" />, funneling probability mass onto the <em>right</em> answer before final
                measurement. Only problems with exploitable mathematical structure (periodicity, symmetry, Hamiltonian
                dynamics) admit huge speedups!
              </Callout>
            </>
          ),
        },
        {
          id: 'multi-qubit-state-space-and-entanglement',
          title: 'Multi-Qubit State Space (2ᴺ Amplitudes) & Bell-State Entanglement',
          subtitle: 'Adding one classical bit adds 1 bit of memory; adding one qubit doubles the complex vector dimension — enabling non-separable correlations.',
          tag: 'Entanglement',
          fragments: 1,
          takeaway: 'N qubits live in a 2ᴺ-dimensional joint Hilbert space; entangled states like (|00⟩ + |11⟩)/√2 cannot be factored into independent per-qubit states.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Exponential Joint State Vector (2ᴺ Dimension)
                  </div>
                  <MathFormula
                    tex="|\psi\rangle = \alpha_{00}|00\rangle + \alpha_{01}|01\rangle + \alpha_{10}|10\rangle + \alpha_{11}|11\rangle"
                    display
                  />
                  <div className="kv-list" style={{ fontSize: '0.78rem', marginTop: '0.45rem' }}>
                    <div className="kv-row">
                      <span>2 Qubits</span>
                      <strong className="mono">4 complex amplitudes (64 B RAM)</strong>
                    </div>
                    <div className="kv-row">
                      <span>30 Qubits</span>
                      <strong className="mono">2³⁰ ≈ 1B amplitudes (~16 GB RAM)</strong>
                    </div>
                    <div className="kv-row">
                      <span>50 Qubits</span>
                      <strong className="mono">2⁵⁰ ≈ 10¹⁵ amps (~18 PB supercomputer!)</strong>
                    </div>
                    <div className="kv-row">
                      <span>300 Qubits</span>
                      <strong className="mono" style={{ color: 'var(--danger)' }}>2³⁰⁰ &gt; atoms in the universe!</strong>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Entanglement: The Bell State |Φ⁺⟩
                  </div>
                  <MathFormula
                    tex="|\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt{2}} \;\neq\; |\psi_{q0}\rangle \otimes |\psi_{q1}\rangle"
                    display
                  />
                  <ul style={{ margin: '0.45rem 0 0', paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.32rem', lineHeight: 1.48 }}>
                    <li>
                      <strong>Non-Separable Joint State:</strong> Neither <code>q0</code> nor <code>q1</code> has an
                      independent pure state of its own — only the 2-qubit pair has a complete state!
                    </li>
                    <li>
                      <strong>Perfect Correlation:</strong> Measure <code>q0</code> → 50% <code>0</code>, 50%{' '}
                      <code>1</code>. The instant <code>q0</code> collapses to <code>1</code>, <code>q1</code> is{' '}
                      <strong>100% guaranteed</strong> to measure <code>1</code> (strictly <code>00</code> or{' '}
                      <code>11</code>, NEVER <code>01</code> or <code>10</code>!).
                    </li>
                    <li>
                      <strong>No Faster-Than-Light Messaging:</strong> Locally, <code>q1</code> still sees random
                      50/50 bits until Alice sends her measurement result classically.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Hilbert space', 'tensor product', 'entanglement', 'Bell state', 'separable state', 'No-Communication Theorem'],
          notes: (
            <>
              <p>
                Notice why classical simulators (like Google Cirq or IBM Qiskit statevector simulators) hit an
                impenetrable RAM wall around ~40–50 qubits: storing each complex128 amplitude takes 16 bytes, so{' '}
                <MathFormula tex="16 \times 2^{50} \approx 18\text{ PB}" />!
              </p>
              <p>
                Yet a 50-qubit QPU does <em>not</em> let you download all <MathFormula tex="2^{50}" /> amplitudes —
                measuring it still returns just <strong>50 classical bits</strong>! Entanglement is what lets quantum
                gates create correlations across that massive <MathFormula tex="2^N" />-dimensional space so global
                interference patterns can emerge (without entanglement, <MathFormula tex="N" /> unentangled qubits only
                carry <MathFormula tex="2N" /> numbers and are trivially simulable on a laptop!).
              </p>
            </>
          ),
        },
        {
          id: 'quantum-first-principles-check',
          title: 'Retrieval Check: Qubits, Phase & Interference First Principles',
          subtitle: 'Spot the exact physical reason why quantum computing differs from classical randomized computing.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A colleague claims: 'A 64-qubit quantum computer beats a 64-bit CPU because it evaluates f(x) on all 2⁶⁴ inputs simultaneously and reads out the winning x in one step, and we can back up qubits by copying them into 3 redundant registers.'"
              prompt="Which two fundamental laws of quantum mechanics directly refute both halves of your colleague's claim?"
              options={[
                {
                  id: 'a',
                  label: 'Measurement Collapse returns only ONE random 64-bit sample unless interference cancels wrong answers first, AND the No-Cloning Theorem forbids copying an unknown quantum state',
                  detail: 'Superposition alone yields random garbage on measurement; linearity makes arbitrary state cloning physically impossible',
                },
                {
                  id: 'b',
                  label: '64 qubits can only store 64 complex amplitudes, and qubits cannot be entangled beyond 2 qubits',
                  detail: '64 qubits span 2⁶⁴ complex amplitudes and can be entangled across all 64 qubits',
                },
                {
                  id: 'c',
                  label: 'Quantum probabilities must always be positive real numbers, so Hadamard twice stays 50/50',
                  detail: 'Quantum amplitudes are complex/signed — H·H|0⟩ = |0⟩ with 100% certainty via destructive interference',
                },
                {
                  id: 'd',
                  label: 'Reading a qubit does not alter its state, so you can simply loop and inspect all 2⁶⁴ amplitudes in O(1)',
                  detail: 'Reading collapses the superposition irreversibly to a single classical basis string',
                },
              ]}
              correctId="a"
              explanation="Evaluating f(x) in superposition creates an equal superposition over 2⁶⁴ (x, f(x)) pairs — if you simply measure it, Measurement Collapse returns a single completely random pair! Speedup requires constructive/destructive interference (via signed/complex amplitudes) to amplify the answer before measuring. Meanwhile, the No-Cloning Theorem proves no unitary gate can copy an arbitrary unknown qubit |ψ⟩ → |ψ⟩|ψ⟩."
            />
          ),
          terms: ['measurement collapse', 'No-Cloning Theorem', 'interference', 'superposition'],
          notes: (
            <p>
              Mastering those two constraints — <strong>Measurement Collapse</strong> and{' '}
              <strong>No-Cloning</strong> — instantly immunizes you against 95% of quantum computing hype and gives you
              the exact mental model needed to understand quantum gates, algorithms, and error correction!
            </p>
          ),
        },
      ],
    },
    {
      id: 'quantum-gates-circuits-algorithms',
      number: '12.2.2',
      title: 'Quantum Gates, Interactive 2-Qubit Simulator & Algorithmic Speedups (Shor vs. Grover)',
      depth: 'mechanism',
      summary:
        'Unitary reversible gate matrices (X, Z, H, CNOT), step-by-step Bell-state circuit math, hands-on 2-qubit statevector & decoherence simulation, and exact complexity boundaries for Shor, Grover, and Quantum Simulation.',
      prerequisites: ['Section 12.2.1 (Qubits, Amplitudes, Relative Phase, Interference & Entanglement)'],
      terms: [
        'unitary matrix',
        'reversible computing',
        'Pauli-X',
        'Pauli-Z',
        'Hadamard gate',
        'CNOT',
        'Shor’s algorithm',
        'Quantum Fourier Transform',
        'Post-Quantum Cryptography',
        'ML-KEM',
        'ML-DSA',
        'Grover’s algorithm',
        'quantum simulation',
      ],
      slides: [
        {
          id: 'quantum-gates-unitary-matrices',
          title: 'Quantum Gates as Reversible Unitary Matrices (X, Z, H & CNOT)',
          subtitle: 'Every quantum gate preserves total probability (U†U = I) and is mathematically invertible — zero bit-erasure gates like classical AND.',
          tag: 'Gate Algebra',
          fragments: 3,
          takeaway: 'Single-qubit gates rotate the statevector on the Bloch sphere (X flips bits, Z flips phase, H creates superposition), while 2-qubit CNOT generates entanglement.',
          visual: (
            <div className="lab-grid-4">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>Pauli-X (Bit Flip)</div>
                  <MathFormula tex="X = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}" display />
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.4rem', lineHeight: 1.45 }}>
                    Quantum <code>NOT</code>: swaps <MathFormula tex="|0\rangle \leftrightarrow |1\rangle" /> (180°
                    rotation around Bloch X-axis).
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Pauli-Z (Phase Flip)</div>
                  <MathFormula tex="Z = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}" display />
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.4rem', lineHeight: 1.45 }}>
                    Leaves <MathFormula tex="|0\rangle" /> unchanged; negates{' '}
                    <MathFormula tex="|1\rangle \to -|1\rangle" />! Maps <MathFormula tex="|+\rangle \leftrightarrow |-\rangle" />.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Hadamard (H)</div>
                  <MathFormula tex="H = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}" display />
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.4rem', lineHeight: 1.45 }}>
                    Creates equal superposition: <MathFormula tex="|0\rangle \to |+\rangle" />,{' '}
                    <MathFormula tex="|1\rangle \to |-\rangle" />. Self-inverse (<MathFormula tex="H^2 = I" />)!
                  </div>
                </div>
              </Fragment>

              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>CNOT (Entangler)</div>
                  <MathFormula tex="\begin{bmatrix} 1&0&0&0 \\ 0&1&0&0 \\ 0&0&0&1 \\ 0&0&1&0 \end{bmatrix}" display />
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.4rem', lineHeight: 1.45 }}>
                    2-qubit gate: flips target <code>q1</code> iff control <code>q0 = 1</code> (swaps{' '}
                    <MathFormula tex="|10\rangle \leftrightarrow |11\rangle" />).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['unitary matrix', 'Pauli-X', 'Pauli-Z', 'Hadamard', 'CNOT', 'universal gate set', 'Eastin–Knill', 'Solovay–Kitaev', 'magic-state distillation'],
          notes: (
            <>
              <p>
                Why must every quantum logic gate be a <strong>unitary matrix</strong> (<MathFormula tex="U^\dagger U = I" />)?
                Because quantum evolution must keep the total measurement probability equal to 100% (
                <MathFormula tex="\|U|\psi\rangle\|_2 = \||\psi\rangle\|_2 = 1" />) for <em>every</em> possible input
                state! An immediate corollary: every quantum gate is strictly <strong>reversible</strong> — unlike
                classical <code>AND(a, b)</code>, you can never lose information inside a unitary circuit!
              </p>
              <Callout kind="invariant" title="Universal Gates (Clifford + T), Eastin–Knill (PRL 2009) &amp; Solovay–Kitaev">
                <ul>
                  <li>
                    <strong>Clifford + T Universality &amp; Solovay–Kitaev Theorem:</strong> By the{' '}
                    <strong>Solovay–Kitaev theorem</strong>, the discrete set <code>{'{H, S, T, CNOT}'}</code> can
                    approximate <em>any</em> single-qubit rotation to accuracy <MathFormula tex="\epsilon" /> using only{' '}
                    <MathFormula tex="O(\log^c(1/\epsilon))" /> gates! While <code>{'{H, S, CNOT}'}</code> (Clifford
                    gates) are efficiently simulable on a classical CPU (Gottesman–Knill theorem), the non-Clifford{' '}
                    <code>T</code> gate (<MathFormula tex="\pi/8" /> phase rotation) unlocks universal quantum advantage.
                  </li>
                  <li>
                    <strong>Why QEC Needs Magic-State Factories (Eastin–Knill, PRL 2009):</strong> The{' '}
                    <strong>Eastin–Knill no-go theorem</strong> proves no QEC code can implement a universal gate set{' '}
                    <em>transversally</em> (bitwise across physical qubits without propagating correlated errors). In
                    Surface Codes, Clifford gates are cheap/transversal or lattice-surgical, so non-Clifford <code>T</code>{' '}
                    gates must be injected from dedicated <strong>Bravyi–Kitaev (2005) magic-state distillation factories</strong>{' '}
                    (e.g., 15 noisy <code>|A⟩ = T|+⟩</code> states distilled into 1 high-fidelity magic state — dominating
                    ~50–90% of utility-scale QPU qubit budgets!).
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Restrictions on Transversal Encoded Quantum Gate Sets',
              authors: 'Bryan Eastin and Emanuel Knill',
              venue: 'Physical Review Letters (PRL)',
              year: 2009,
            },
            {
              label: 'Universal quantum computation with ideal Clifford gates and noisy ancillas',
              authors: 'Sergey Bravyi and Alexei Kitaev',
              venue: 'Physical Review A',
              year: 2005,
            },
          ],
        },
        {
          id: 'bell-state-worked-derivation',
          title: 'Worked Derivation: Creating a Maximally Entangled Bell State (H → CNOT)',
          subtitle: 'Watch the 4-element statevector evolve step-by-step from |00⟩ to (|00⟩ + |11⟩)/√2 — and prove it cannot be factored.',
          tag: 'Worked Math',
          takeaway: 'Two simple gates — Hadamard on q0 followed by CNOT(q0 → q1) — transform an unentangled ground state |00⟩ into a non-separable Bell pair.',
          visual: (
            <Derivation
              title="Exact 2-Qubit Statevector Walkthrough (Basis Order: |00⟩, |01⟩, |10⟩, |11⟩)"
              steps={[
                {
                  label: 'Initialize Both Qubits to Ground State |00⟩',
                  tex: '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 & 0 & 0 & 0 \\end{bmatrix}^T',
                  note: 'Both q0 and q1 are reset to |0⟩ (e.g., thermalized at 15 mK or actively reset via measurement + conditional X).',
                },
                {
                  label: 'Apply Hadamard (H) to Control Qubit q0 (Identity I on q1)',
                  tex: '|\\psi_1\\rangle = (H \\otimes I)|00\\rangle = \\frac{|0\\rangle + |1\\rangle}{\\sqrt{2}} \\otimes |0\\rangle = \\frac{1}{\\sqrt{2}}|00\\rangle + \\frac{1}{\\sqrt{2}}|10\\rangle = \\begin{bmatrix} \\frac{1}{\\sqrt{2}} & 0 & \\frac{1}{\\sqrt{2}} & 0 \\end{bmatrix}^T',
                  note: 'Still separable (q1 is strictly 0)! Notice only indices |00⟩ and |10⟩ carry amplitude +1/√2.',
                },
                {
                  label: 'Apply CNOT(q0 → q1): Flip q1 Whenever q0 = 1 (Swaps |10⟩ ↔ |11⟩)',
                  tex: '|\\psi_2\\rangle = \\text{CNOT}_{0\\to 1}|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}|00\\rangle + \\frac{1}{\\sqrt{2}}|11\\rangle = \\begin{bmatrix} \\frac{1}{\\sqrt{2}} & 0 & 0 & \\frac{1}{\\sqrt{2}} \\end{bmatrix}^T',
                  note: 'Because q0 was in superposition, CNOT flips q1 ONLY inside the |10⟩ branch, leaving |00⟩ untouched! Probabilities: 50% |00⟩, 50% |11⟩, 0% |01⟩, 0% |10⟩.',
                },
                {
                  label: 'Algebraic Proof of Entanglement (Cannot Factor into q0 ⊗ q1)',
                  tex: '(a|0\\rangle + b|1\\rangle)(c|0\\rangle + d|1\\rangle) = ac|00\\rangle + ad|01\\rangle + bc|10\\rangle + bd|11\\rangle \\implies ad = 0 \\text{ contradicts } ac = bd = \\tfrac{1}{\\sqrt{2}}!',
                  note: 'If ad = 0, then either a = 0 (making ac = 0) or d = 0 (making bd = 0) — impossible! Thus |Φ⁺⟩ is genuinely entangled.',
                },
              ]}
            />
          ),
          terms: ['Bell state', 'CNOT', 'Hadamard', 'statevector', 'non-separability'],
          notes: (
            <>
              <p>
                Walk through the 4-step derivation above line by line to see how entanglement emerges purely from matrix
                multiplication:
              </p>
              <ol>
                <li>
                  <strong>Start unentangled (Step 1):</strong> Both qubits start in <MathFormula tex="|0\rangle" />,
                  so all probability sits on basis string <code>|00⟩</code> (vector{' '}
                  <MathFormula tex="[1, 0, 0, 0]^T" />).
                </li>
                <li>
                  <strong>Superposition on <code>q0</code> only (Step 2):</strong> Applying Hadamard <MathFormula tex="H" />{' '}
                  to <code>q0</code> while leaving <code>q1</code> unchanged (<MathFormula tex="I" />) splits{' '}
                  <code>|00⟩</code> into an equal 50/50 superposition of <code>|00⟩</code> and <code>|10⟩</code>. Notice
                  that <code>q1</code> is still deterministically <code>0</code> — so the state is still separable!
                </li>
                <li>
                  <strong>Conditional flip via <code>CNOT</code> (Steps 3–4):</strong> <code>CNOT</code> inspects{' '}
                  <code>q0</code> and flips <code>q1</code> only when <code>q0 = 1</code>, turning <code>|10⟩</code> into{' '}
                  <code>|11⟩</code> while leaving <code>|00⟩</code> alone. The resulting Bell pair{' '}
                  <MathFormula tex="|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)" /> cannot be factored
                  into any product <MathFormula tex="(a|0\rangle + b|1\rangle) \otimes (c|0\rangle + d|1\rangle)" />{' '}
                  because zero weight on <code>|01⟩</code> forces <MathFormula tex="ad = 0" />, contradicting{' '}
                  <MathFormula tex="ac = bd = 1/\sqrt{2}" />!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'quantum-qubit-circuit-lab',
          title: 'Interactive Lab: 2-Qubit Quantum Circuit, Interference & Decoherence Simulator',
          subtitle: 'Run the 4 preset circuits, append gates interactively, inject T₁/T₂ noise, and sample 1,000 Born-rule shots.',
          tag: 'Interactive Lab',
          takeaway: 'Watch H·H cancel |10⟩ via negative amplitudes, H→CNOT lock 00/11 entanglement, and T₁/T₂ noise smear forbidden states toward 25% uniform junk.',
          visual: <QuantumQubitCircuitLab />,
          terms: ['statevector simulator', 'destructive interference', 'Bell state', 'phase interference', 'depolarizing noise', 'measurement shots'],
          notes: (
            <>
              <p>Try these 4 quick experiments inside the lab to cement your intuition:</p>
              <ol>
                <li>
                  <strong>Preset 1 → Preset 2 (Interference Proof):</strong> Click <em>Superposition (H q0)</em> to see
                  50%/50% on <code>|00⟩</code> and <code>|10⟩</code>. Now click <code>+ H q0</code> again (or Preset 2)
                  and observe <code>|00⟩</code> snap back to <strong>100%</strong>!
                </li>
                <li>
                  <strong>Preset 3 (Bell Entanglement) + Noise Injection:</strong> Measure 1,000 shots at{' '}
                  <code>0% Ideal</code> — you get strictly <code>|00⟩</code> and <code>|11⟩</code> (zero forbidden{' '}
                  <code>|01⟩</code>/<code>|10⟩</code>). Now slide noise to <code>5% NISQ</code> and{' '}
                  <code>15% Noisy</code> and measure again: red leakage bars immediately appear in forbidden states!
                </li>
                <li>
                  <strong>Preset 4 (Phase Flip to Bit Flip):</strong> Observe how <code>Z q0</code> flips negative
                  amplitudes (amber bars) without changing intermediate probabilities, yet the trailing{' '}
                  <code>H q0</code> turns that hidden phase flip into a deterministic <code>q0 = 1</code> output!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'where-quantum-actually-wins-shor-grover',
          title: 'Where Quantum Actually Wins — and Where Classical Silicon Crushes It',
          subtitle: 'Exact complexity boundaries: exponential factoring & chemistry vs. quadratic search vs. classical I/O dominance.',
          tag: 'Algorithms & Crypto',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <QuantumSpeedupBoundarySvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Shor (1994) &amp; 2. Quantum Simulation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Shor:</strong> QFT factors <MathFormula tex="n" />-bit RSA/ECC in <MathFormula tex="O(n^3)" />{' '}
                      → drives NIST PQC (<strong>ML-KEM / ML-DSA</strong>) today.{' '}
                      <strong>Simulation:</strong> <MathFormula tex="O(N)" /> logical qubits model <MathFormula tex="2^N" />{' '}
                      electron states (FeMoco catalysts, batteries).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Grover (1996) &amp; 4. Classical Dominance
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>Grover:</strong> <MathFormula tex="O(\sqrt{N})" /> only halves symmetric keys (<strong>AES-256
                      stays safe</strong>) and loses to <MathFormula tex="O(\log N)" /> DB indexes.{' '}
                      <strong>Classical CPUs/GPUs:</strong> dominate OLTP, LLMs, and high-I/O workloads (no fast QRAM).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          fragments: 1,
          terms: ['Shor’s algorithm', 'QFT', 'RSA', 'ECC', 'ML-KEM', 'ML-DSA', 'Grover’s algorithm', 'AES-256', 'quantum simulation'],
          notes: (
            <>
              <p>
                Notice the crisp rule of thumb for Principal engineers evaluating any “quantum speedup” pitch:{' '}
                <strong>Small Input / Small Output / Exponentially Hard Structure</strong>!
              </p>
              <ul>
                <li>
                  <strong>Why NIST standardized ML-KEM (FIPS 203) &amp; ML-DSA (FIPS 204) in 2024:</strong> Even though
                  breaking RSA-2048 requires millions of physical qubits (not yet built), adversaries can record TLS
                  traffic today and decrypt it 10–15 years later (“harvest now, decrypt later”). Lattice-based PQC
                  replaces RSA/ECDH key exchange today in Chrome, Cloudflare, Apple iMessage PQ3, and Signal PQXDH!
                </li>
                <li>
                  <strong>Why Grover barely dents real-world databases or even quadratic-speedup claims:</strong> Once
                  you pay fault-tolerant QEC gate overhead (~10⁶× constant factor vs. a classical ASIC), a mere{' '}
                  <MathFormula tex="\sqrt{N}" /> speedup only breaks even for astronomically huge, completely
                  unstructured problems — never for indexed SQL queries or small-data ML!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Algorithms for Quantum Computation: Discrete Logarithms and Factoring',
              authors: 'Peter W. Shor',
              venue: 'IEEE FOCS',
              year: 1994,
            },
            {
              label: 'A Fast Quantum Mechanical Algorithm for Database Search',
              authors: 'Lov K. Grover',
              venue: 'ACM STOC',
              year: 1996,
            },
            {
              label: 'Simulating Physics with Computers',
              authors: 'Richard P. Feynman',
              venue: 'International Journal of Theoretical Physics',
              year: 1982,
            },
            {
              label: 'FIPS 203 (ML-KEM) & FIPS 204 (ML-DSA) Post-Quantum Cryptography Standards',
              authors: 'National Institute of Standards and Technology (NIST)',
              year: 2024,
            },
          ],
        },
        {
          id: 'quantum-algorithms-crypto-check',
          title: 'Retrieval Check: Post-Quantum Cryptography & Algorithmic Speedup Boundaries',
          subtitle: 'Advise a CISO and Database Architect on what a future fault-tolerant quantum computer actually breaks — and what stays safe.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Your company stores sensitive financial backups encrypted with AES-256-GCM, authenticates TLS handshakes using RSA-2048/ECDSA, and queries a 10-billion-row PostgreSQL B-tree index."
              prompt="Which threat assessment accurately reflects Shor's (1994) and Grover's (1996) proven quantum complexity bounds?"
              options={[
                {
                  id: 'a',
                  label: 'RSA-2048/ECC breaks exponentially via Shor (migrate to ML-KEM/ML-DSA); AES-256 stays ~128-bit safe; B-trees beat Grover O(√N)',
                  detail: 'Shor breaks public-key factoring/discrete-log; Grover only halves symmetric strength and loses to O(log N) indexes',
                },
                {
                  id: 'b',
                  label: 'AES-256 breaks in polynomial time via Shor’s algorithm, whereas RSA-2048 remains quantum-safe',
                  detail: 'Reversed: Shor breaks RSA/ECC public-key math; symmetric AES is only affected quadratically by Grover',
                },
                {
                  id: 'c',
                  label: 'Grover replaces PostgreSQL B-trees with O(1) unstructured lookups across 10 billion rows',
                  detail: 'Grover takes O(√N) ≈ 100,000 oracle steps plus QRAM cost vs. ~33 classical B-tree comparisons',
                },
                {
                  id: 'd',
                  label: 'Quantum computers break every cryptographic primitive equally, leaving AES-256 and ML-KEM broken',
                  detail: 'Lattice-based PQC (ML-KEM/ML-DSA) and 256-bit symmetric ciphers (AES-256, SHA-384) remain quantum-resistant',
                },
              ]}
              correctId="a"
              explanation="Shor's algorithm uses the Quantum Fourier Transform to solve integer factorization and discrete logarithms in polynomial time, completely breaking RSA-2048 and ECC — motivating immediate migration of TLS/signatures to NIST ML-KEM (Module-Lattice Key Encapsulation Mechanism, FIPS 203) and ML-DSA (Module-Lattice Digital Signature Algorithm, FIPS 204), especially against harvest-now-decrypt-later attacks. Grover's algorithm only achieves a quadratic O(√N) speedup, reducing AES-256 to 2¹²⁸ effective security (still astronomically secure) and losing badly to classical O(log N) B-tree indexes."
            />
          ),
          terms: ['Shor’s algorithm', 'Grover’s algorithm', 'RSA-2048', 'AES-256', 'ML-KEM', 'ML-DSA'],
          notes: (
            <p>
              Notice how crisp quantitative complexity bounds turn vague quantum security panic into concrete,
              actionable engineering priorities: <strong>upgrade asymmetric key exchange/signatures first</strong>, keep{' '}
              <strong>AES-256 &amp; SHA-256/384</strong>, and keep your databases on classical silicon!
            </p>
          ),
        },
      ],
    },
    {
      id: 'physical-qubits-cryo-stack-and-qec',
      number: '12.2.3',
      title: 'Physical Qubit Hardware, Cryogenic Control Stacks & Fault-Tolerant QEC',
      depth: 'sota',
      summary:
        'Comparing superconducting transmons, trapped ions, and neutral atoms; walking the 300 K → 15 mK full-stack quantum computer; T₁/T₂ decoherence; Surface Codes, Google Willow below-threshold QEC (Nature 2024), and qLDPC codes.',
      prerequisites: ['Section 12.2.1 (No-Cloning & Measurement Collapse)', 'Section 12.2.2 (Quantum Gates & Decoherence Lab)'],
      terms: [
        'Superconducting Transmon',
        'Trapped Ion',
        'Neutral Atom',
        'dilution refrigerator',
        'Cryo-CMOS',
        'T1 relaxation',
        'T2 dephasing',
        'NISQ',
        'Fault-Tolerant Quantum Computing',
        'Surface Code',
        'Stabilizer',
        'Syndrome',
        'Google Willow',
        'qLDPC',
        'Gross code',
      ],
      slides: [
        {
          id: 'physical-qubit-modalities',
          title: 'Physical Qubit Modalities: Superconducting vs. Trapped Ion vs. Neutral Atom',
          subtitle: 'Just as early classical computing raced between vacuum tubes, relays, and transistors, quantum hardware has three leading physical platforms.',
          tag: 'Hardware Modalities',
          fragments: 2,
          takeaway: 'Every qubit platform trades gate speed against coherence and connectivity: Superconducting is nanosecond-fast on a 2D grid, Trapped Ions give 99.9%+ all-to-all fidelity, and Neutral Atoms dynamically shuttle 1,000+ qubits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <ModalityTradeoffSvg />
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Superconducting
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      <strong>Google Willow / IBM Heron:</strong> Etched Josephson junctions at 15 mK. Fastest QEC
                      cycles (~1 µs), constrained by 2D planar wiring &amp; fridge cooling power.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Trapped Ions
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      <strong>Quantinuum / IonQ:</strong> Natural Yb⁺/Ba⁺ ions in vacuum. Highest 2Q fidelity (99.9%+)
                      and all-to-all connectivity, ~1,000× slower gates.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Neutral Atoms
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      <strong>QuEra / Harvard (Bluvstein et al., Nature 2024):</strong> Optical tweezers dynamically shuttle
                      280 physical atoms into <strong>48 logical qubits</strong> with transversal entangling gates!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Superconducting Transmon', 'Josephson junction', 'Trapped Ion', 'Neutral Atom', 'optical tweezers', 'Rydberg gate'],
          notes: (
            <>
              <p>
                Two additional modalities are actively researched alongside the big three:
              </p>
              <ul>
                <li>
                  <strong>Silicon Spin Qubits (Intel Tunnel Falls / Diraq):</strong> Trap single electron spins inside
                  CMOS quantum dots fabricated on 300 mm transistor lines — tiny ~50 nm pitch (millions of qubits per
                  chip!) and operable at ~1 K instead of 15 mK, though 2-qubit gate uniformity across large arrays
                  remains an active challenge.
                </li>
                <li>
                  <strong>Photonic Qubits (PsiQuantum, Xanadu):</strong> Encode qubits in single photons routed
                  through silicon photonic waveguides at room temperature (with 4 K superconducting nanowire detectors)
                  using measurement-based / fusion-based quantum computation — leveraging native fiber networking
                  between racks!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'full-stack-cryogenic-quantum-hardware',
          title: 'Full-Stack Quantum Computer Architecture: From 300 K Classical Control to 15 mK QPU',
          subtitle: 'A quantum computer is 99% classical real-time systems engineering wrapped around a tiny 15-millikelvin chip.',
          tag: 'Hardware Stack',
          takeaway: 'Every quantum gate is a precision-timed classical microwave/laser pulse; scaling to 1M qubits requires solving cryo-wiring heat loads and sub-microsecond real-time classical QEC decoding.',
          visual: <CryogenicQuantumStackSvg />,
          terms: ['dilution refrigerator', '15 mK', 'microwave pulse', 'Cryo-CMOS', 'QEC decoder backlog', 'OpenQASM', 'QIR'],
          notes: (
            <>
              <p>
                When Staff engineers see photos of a gleaming gold “quantum chandelier,” what they are actually looking
                at is a <strong>helium-3 / helium-4 dilution refrigerator</strong> that steps temperature down across
                isolated thermal plates: <code>300 K → 50 K → 4 K → 800 mK → 100 mK → 15 mK</code>.
              </p>
              <ul>
                <li>
                  <strong>Why 15 millikelvin?</strong> A superconducting transmon’s{' '}
                  <MathFormula tex="|0\rangle \leftrightarrow |1\rangle" /> energy gap sits at ~5 GHz (
                  <MathFormula tex="hf/k_B \approx 240\text{ mK}" />). At room temperature (300 K), thermal blackbody
                  radiation instantly scrambles the qubit. Cooling to 15 mK suppresses thermal excitations exponentially!
                </li>
                <li>
                  <strong>The Coax Wiring Wall &amp; Cryo-CMOS:</strong> Today each superconducting qubit needs ~1–3
                  coaxial RF cables running down from room temperature. You cannot run 3,000,000 coax cables into one
                  dilution fridge without melting the 15 mK plate! Moving ultra-low-power{' '}
                  <strong>Cryo-CMOS pulse controllers</strong> to the 4 K stage (where cooling power is ~1–2 W instead
                  of ~15 µW) and multiplexing readout lines is a critical computer-architecture frontier.
                </li>
                <li>
                  <strong>The Real-Time Classical Decoder Bottleneck:</strong> During fault-tolerant operation, a
                  1-million-qubit QPU streams <strong>terabits/sec of parity syndrome bits</strong> every ~1 µs into a
                  classical FPGA/ASIC/GPU decoder cluster. If average decoding latency exceeds the ~1 µs cycle time,
                  uncorrected errors accumulate exponentially — making classical microarchitecture essential to quantum
                  computing!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'decoherence-nisq-and-why-classical-ecc-fails',
          title: 'Decoherence (T₁, T₂), The NISQ Wall & Why Classical TMR Fails',
          subtitle: 'Qubits decay in microseconds, errors compound exponentially with circuit depth, and classical 0→000 redundancy is physically illegal.',
          tag: 'Noise & Faults',
          fragments: 2,
          takeaway: 'Without Quantum Error Correction, physical gate errors (~0.1%–0.5%) crush deep circuits exponentially; QEC must fix both X bit-flips and Z phase-flips without cloning or collapsing data.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Two Decoherence Clocks: T₁ &amp; T₂
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem', lineHeight: 1.48 }}>
                    <li>
                      <strong>T₁ (Energy Relaxation):</strong> Average time before <MathFormula tex="|1\rangle" />{' '}
                      spontaneously loses energy and collapses to ground state <MathFormula tex="|0\rangle" /> (transmon
                      T₁ ≈ 100–500 µs).
                    </li>
                    <li>
                      <strong>T₂ (Dephasing Time, T₂ ≤ 2T₁):</strong> Average time before magnetic/flux jitter scrambles
                      the relative phase <MathFormula tex="\phi" /> — killing interference even if energy doesn’t decay!
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. The NISQ Exponential Cliff
                  </div>
                  <MathFormula tex="F_{\text{circuit}} \approx (1 - \epsilon)^{N_{\text{gates}}}" display />
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Even with <strong>99.7%</strong> 2-qubit gate fidelity (<MathFormula tex="\epsilon = 0.003" />), a
                    circuit with 1,000 two-qubit gates survives with probability{' '}
                    <MathFormula tex="0.997^{1000} \approx 5\%" />! Shor’s algorithm on RSA-2048 needs{' '}
                    <strong>billions</strong> of gates — completely impossible on raw <strong>NISQ</strong> qubits!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Why Classical ECC (`0 → 000`) Fails
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.32rem', lineHeight: 1.48 }}>
                    <li>
                      <strong>No Cloning:</strong> Cannot copy <MathFormula tex="|\psi\rangle \to |\psi\psi\psi\rangle" />.
                    </li>
                    <li>
                      <strong>No Direct Inspection:</strong> Measuring data qubits destroys their superposition!
                    </li>
                    <li>
                      <strong>Continuous + Phase Errors:</strong> Qubits suffer arbitrary angle drift across both{' '}
                      <strong>bit-flips (X)</strong> and <strong>phase-flips (Z)</strong>!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['T1 relaxation', 'T2 dephasing', 'NISQ', 'gate fidelity', 'phase-flip error', 'continuous error discretization'],
          notes: (
            <>
              <p>
                How on earth can you fix a <em>continuous</em> analog phase drift (like a 0.3° unwanted rotation) when
                you can’t even read the qubit? Here is the profound miracle of <strong>Quantum Error Correction
                (Shor 1995; Steane 1996)</strong>:
              </p>
              <p>
                Measuring a discrete multi-qubit parity <strong>Stabilizer</strong> forces any continuous small error{' '}
                <MathFormula tex="\cos\delta \cdot I + i\sin\delta \cdot X" /> to <em>collapse probabilistically</em>{' '}
                into either <strong>no error (<MathFormula tex="I" />)</strong> or a clean discrete{' '}
                <strong>Pauli flip (<MathFormula tex="X" /> or <MathFormula tex="Z" />)</strong>! Measurement collapse —
                the very constraint that broke classical ECC — actually <em>digitizes</em> analog quantum noise so a
                digital classical decoder can undo it!
              </p>
            </>
          ),
        },
        {
          id: 'surface-codes-willow-and-qldpc',
          title: 'Fault-Tolerant QEC: Google Willow, Bluvstein Neutral Atoms (Nature 2024) & qLDPC',
          subtitle: 'Crossing the QEC threshold on superconducting grids AND executing 48 reconfigurable logical qubits with neutral-atom shuttling.',
          tag: 'SOTA Frontier',
          takeaway: 'Google Willow (2024) proved exponential superconducting memory suppression (d=3→5→7), Bluvstein et al. (2024) ran transversal logical circuits on 48 neutral-atom qubits, and qLDPC cuts overhead 10×.',
          visual: <SurfaceCodeLatticeSvg />,
          terms: ['Surface Code', 'Stabilizer', 'ancilla qubit', 'error syndrome', 'QEC threshold', 'Google Willow', 'Bluvstein 2024', 'qLDPC', '[[144, 12, 12]] Gross code'],
          notes: (
            <>
              <p>
                In a <strong>Surface Code</strong> (Fowler et al., <em>Phys. Rev. A</em> 2012), physical qubits sit on
                a 2D checkerboard of alternating <strong>Data Qubits</strong> and <strong>Measure-X / Measure-Z
                Stabilizer Ancillas</strong>:
              </p>
              <ul>
                <li>
                  <strong>Parity Without Collapse:</strong> Every ~1 µs QEC cycle, each Z-ancilla runs 4 CNOTs with its
                  4 neighboring data qubits and gets measured. It reveals the <em>XOR parity</em> of those 4 neighbors
                  (flagging an <MathFormula tex="X" /> bit-flip error!) without revealing any individual data qubit’s
                  value or collapsing the logical superposition! X-ancillas simultaneously catch{' '}
                  <MathFormula tex="Z" /> phase-flip errors.
                </li>
                <li>
                  <strong>The Threshold Theorem &amp; Google Willow (Nature, Dec 2024):</strong> Surface codes have a
                  physical error threshold near <MathFormula tex="p_{\text{th}} \approx 1\%" />. Below threshold, increasing code
                  distance <MathFormula tex="d" /> suppresses logical error exponentially:{' '}
                  <MathFormula tex="\epsilon_L \propto (p/p_{\text{th}})^{(d+1)/2}" />. In December 2024,{' '}
                  <strong>Google Quantum AI’s 105-qubit Willow processor</strong> crossed decisively below threshold,
                  scaling <MathFormula tex="d = 3 \to 5 \to 7" /> (~0.65% → ~0.30% → 0.143% ± 0.003% per cycle, cutting
                  logical error by <strong><MathFormula tex="\Lambda = 2.14 \pm 0.02" /> at each step</strong>) —
                  achieving a logical qubit that outlives its own best physical qubit by &gt;2×!
                </li>
                <li>
                  <strong>Reconfigurable Neutral-Atom Logical Processors (Bluvstein et al., Nature 2024):</strong>{' '}
                  Rather than locking qubits to a fixed 2D nearest-neighbor mesh, Harvard/MIT/QuEra used laser optical
                  tweezers to physically shuttle rubidium atoms in real time — operating <strong>48 logical qubits</strong>{' '}
                  across distance-7 color/surface codes and executing <strong>transversal logical CNOTs</strong>{' '}
                  between encoded blocks, demonstrating lower logical than physical gate errors!
                </li>
                <li>
                  <strong>Slashing the 1,000:1 Overhead via qLDPC (Bravyi et al., Nature 2024):</strong> Reaching{' '}
                  <MathFormula tex="10^{-12}" /> logical error rate with 2D Surface Codes requires ~1,000+ physical
                  qubits per logical qubit (~1M+ physical qubits for useful chemistry/Shor). IBM’s{' '}
                  <strong>Gross code (<code>[[144, 12, 12]]</code></strong> — <code>[[n=144 data, k=12 logical,
                  d=12 distance]]</code> + 144 stabilizer ancillas = 288 physical qubits total) adds modest non-local
                  degree-6 couplers to encode <strong>12 logical qubits</strong> at ~<strong>10× lower overhead</strong>!
                </li>
              </ul>
              <Callout kind="research" title="The Road From ~100 Physical Qubits to Utility-Scale Fault Tolerance">
                Crossing below threshold on both superconducting (Willow 2024) and reconfigurable neutral-atom (Bluvstein
                et al. 2024) hardware turns fault tolerance into a massive computer-architecture race: modular interconnects,
                low-overhead qLDPC codes, Bravyi–Kitaev magic-state distillation factories for non-Clifford{' '}
                <code>T</code> gates, and sub-microsecond real-time classical QEC decoders!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Surface codes: Towards practical large-scale quantum computation',
              authors: 'Austin G. Fowler, Matteo Mariantoni, John M. Martinis, Andrew N. Cleland',
              venue: 'Physical Review A',
              year: 2012,
            },
            {
              label: 'Quantum error correction below the surface code threshold',
              authors: 'Google Quantum AI and Collaborators',
              venue: 'Nature',
              year: 2024,
              note: 'Willow 105-qubit processor demonstrating Λ = 2.14× exponential error suppression across d = 3, 5, 7.',
            },
            {
              label: 'Logical quantum processor based on reconfigurable atom arrays',
              authors: 'Dolev Bluvstein, Simon J. Evered, Alexandra A. Geim, Sophie H. Li, Hengyun Zhou, Tom Manovitz, et al.',
              venue: 'Nature',
              year: 2024,
              note: 'Harvard/QuEra neutral-atom QEC executing 48 logical qubits with optical-tweezer shuttling and transversal gates.',
            },
            {
              label: 'High-threshold and low-overhead fault-tolerant quantum memory',
              authors: 'Sergey Bravyi, Andrew W. Cross, Jay M. Gambetta, Dmitri Maslov, Patrick Rall, Theodore J. Yoder',
              venue: 'Nature',
              year: 2024,
              note: 'IBM [[144, 12, 12]] Gross qLDPC code achieving ~10× lower physical-qubit overhead than Surface Codes.',
            },
          ],
        },
        {
          id: 'quantum-hardware-qec-check',
          title: 'Retrieval Check: Fault-Tolerant QEC, Stabilizers & Below-Threshold Scaling',
          subtitle: 'Test your understanding of why Surface Codes work without violating No-Cloning and what Willow’s milestone proved.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A headline boasts: 'Startup unveils 1,000-qubit NISQ quantum chip — RSA-2048 will fall next year!' Meanwhile, Google Willow achieved a major Nature 2024 breakthrough using only 105 physical qubits."
              prompt="Why is a 105-qubit processor operating below the Surface Code threshold (Λ ≈ 2.14× from d=3→5→7) far more decisive than 1,000 noisy physical qubits?"
              options={[
                {
                  id: 'a',
                  label: 'NISQ fidelity decays as (1−ε)^L; below-threshold QEC proves scaling distance d cuts logical error exponentially (Λ ≈ 2.14×)',
                  detail: 'Unlocks fault-tolerant circuits with ~1,000:1 Surface Code overhead (or ~10× lower with qLDPC)',
                },
                {
                  id: 'b',
                  label: '1,000 noisy physical qubits already factor RSA-2048 because Shor requires zero error correction',
                  detail: 'Shor on RSA-2048 needs billions of gates (~10⁻¹² logical error rate), impossible without QEC',
                },
                {
                  id: 'c',
                  label: 'Surface Codes measure every data qubit directly each cycle to reset errors back to |0⟩ or |1⟩',
                  detail: 'Direct data measurement collapses |ψL⟩; Surface Codes measure only multi-qubit X/Z parity ancillas',
                },
                {
                  id: 'd',
                  label: 'Below-threshold scaling eliminates 15 mK dilution refrigerators and real-time classical QEC decoders',
                  detail: 'Superconducting transmons still require 15 mK cooling and sub-microsecond classical syndrome decoders',
                },
              ]}
              correctId="a"
              explanation="Raw physical qubit count alone is meaningless if physical error rates exceed the QEC threshold: a 1,000-qubit NISQ chip cannot run deep algorithms like Shor's because errors accumulate as (1−ε)^L. Crossing below the Surface Code threshold (Google Willow, Nature 2024) proves that scaling code distance (d=3→5→7) using non-destructive X/Z stabilizer parity measurements exponentially suppresses logical error rates — turning quantum scale-up from a physics barrier into an engineering scaling problem."
            />
          ),
          terms: ['Surface Code', 'QEC threshold', 'Google Willow', 'Stabilizer', 'qLDPC', 'physical-to-logical ratio'],
          notes: (
            <p>
              Whenever you read a quantum hardware announcement, ask three Principal-level questions:{' '}
              <strong>(1) What is the 2-qubit gate fidelity &amp; are they below the QEC threshold?</strong>{' '}
              <strong>(2) How many <em>logical</em> (error-corrected) qubits can they sustain, not just physical qubits?</strong>{' '}
              <strong>(3) What is the logical gate clock speed and classical decoder latency?</strong>
            </p>
          ),
        },
      ],
    },
  ],
};
