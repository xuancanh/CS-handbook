import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { NisqHardwareModalitiesLab } from './labs/NisqHardwareModalitiesLab';

function FourModalitiesOverviewSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Architectural comparison of the four leading physical qubit hardware modalities: Superconducting Transmons, Trapped Ions, Neutral Atom Rydberg Arrays, and Photonic / Silicon Spin"
    >
      {/* 1. Transmon */}
      <rect x="14" y="12" width="188" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="108" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Superconducting
      </text>
      <text x="108" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        IBM Heron · Google Willow
      </text>
      {/* 2D grid */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => {
          const cx = 74 + c * 34;
          const cy = 78 + r * 30;
          return (
            <g key={`sc-${r}-${c}`}>
              {c < 2 && <line x1={cx} y1={cy} x2={cx + 34} y2={cy} stroke="var(--accent)" strokeWidth="1.5" />}
              {r < 2 && <line x1={cx} y1={cy} x2={cx} y2={cy + 30} stroke="var(--accent)" strokeWidth="1.5" />}
              <circle cx={cx} cy={cy} r="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
            </g>
          );
        })
      )}
      <text x="108" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        20–50 ns · 15 mK Fridge
      </text>
      <text x="108" y="186" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        2D Nearest-Neighbor Grid
      </text>
      <text x="108" y="201" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        ~99.5%–99.9% 2Q Fidelity
      </text>

      {/* 2. Trapped Ions */}
      <rect x="214" y="12" width="188" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="308" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Trapped Ions
      </text>
      <text x="308" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Quantinuum QCCD · IonQ
      </text>
      {/* QCCD racetrack */}
      <rect x="242" y="72" width="132" height="62" rx="22" fill="none" stroke="var(--ok)" strokeWidth="2.2" strokeDasharray="4 2" />
      {[262, 292, 322, 352].map((x) => (
        <circle key={`ion-t-${x}`} cx={x} cy="72" r="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      ))}
      {[277, 337].map((x) => (
        <circle key={`ion-b-${x}`} cx={x} cy="134" r="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      ))}
      <text x="308" y="106" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        QCCD Ion Shuttling
      </text>
      <text x="308" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ~50 μs · 99.9%+ 2Q Fid
      </text>
      <text x="308" y="186" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        All-to-All Connectivity
      </text>
      <text x="308" y="201" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Radio-Frequency Vacuum Trap
      </text>

      {/* 3. Neutral Atoms */}
      <rect x="414" y="12" width="188" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="508" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. Neutral Atoms
      </text>
      <text x="508" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        QuEra · Harvard Rydberg
      </text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle
            key={`na-${r}-${c}`}
            cx={458 + c * 33}
            cy={76 + r * 28}
            r="5.5"
            fill="var(--purple-soft)"
            stroke="var(--purple)"
            strokeWidth="1.4"
          />
        ))
      )}
      {/* Tweezer move arrow */}
      <path d="M 458 104 Q 508 62, 557 104" fill="none" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="3 2" />
      <text x="508" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ~400 ns · 100s–1,000s q
      </text>
      <text x="508" y="186" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        AOD Tweezer Reconfigurable
      </text>
      <text x="508" y="201" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Transversal qLDPC Ready
      </text>

      {/* 4. Photonic / Spin */}
      <rect x="614" y="12" width="192" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="710" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        4. Photonic / Si Spin
      </text>
      <text x="710" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        PsiQuantum · CMOS Spin
      </text>
      {/* Waveguide + Fusion */}
      <path d="M 640 82 L 694 82 L 722 104 L 780 104" fill="none" stroke="var(--teal)" strokeWidth="2.2" />
      <path d="M 640 126 L 694 126 L 722 104" fill="none" stroke="var(--teal)" strokeWidth="2.2" />
      <rect x="692" y="92" width="36" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="710" y="107" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Fuse
      </text>
      <text x="710" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Room-Temp Optics / 1–4 K
      </text>
      <text x="710" y="186" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        FBQC &amp; Silicon CMOS Foundry
      </text>
      <text x="710" y="201" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        SNSPD / Wafer Lithography
      </text>
    </svg>
  );
}

function CryoControlPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Cryogenic microwave control plane from 300 Kelvin FPGA and Arbitrary Waveform Generator racks down to 15 milliKelvin transmon chip and real-time syndrome decoding loop"
    >
      <defs>
        <marker id="cryo-arr-dn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cryo-arr-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Thermal Stages */}
      <rect x="14" y="12" width="388" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="208" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Dilution Refrigerator Coax &amp; Heat Budget Stack
      </text>

      {/* 300 K */}
      <rect x="34" y="46" width="348" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="48" y="66" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        300 K Rack: FPGA + AWG + ADC Digitizer
      </text>

      {/* 4 K */}
      <rect x="34" y="90" width="348" height="34" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="48" y="111" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        4 K Stage (~1 W cooling): Cryo-CMOS / Low-Noise Amp
      </text>

      {/* 15 mK */}
      <rect x="34" y="136" width="348" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="48" y="155" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        15 mK Mixing Chamber (~20 μW!): Transmon QPU
      </text>
      <text x="48" y="171" fontSize="8.8" fill="var(--text-secondary)">
        20–60 dB thermalized attenuators block 300 K Johnson noise
      </text>

      <line x1="130" y1="78" x2="130" y2="134" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#cryo-arr-dn)" />
      <line x1="290" y1="134" x2="290" y2="78" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#cryo-arr-up)" />

      <text x="208" y="196" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Bottleneck: 2–3 coax lines/qubit hits ~1,000-qubit I/O thermal ceiling
      </text>

      {/* Right: < 1 us Real-Time Decoding Budget */}
      <rect x="418" y="12" width="388" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="612" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Surface Code Real-Time Cycle Budget (&lt; 1.0 μs!)
      </text>
      <text x="612" y="50" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Must beat syndrome arrival rate or Terhal backlog explodes
      </text>

      {/* Budget bars */}
      <rect x="438" y="66" width="96" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="486" y="85" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Readout
      </text>
      <text x="486" y="100" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        ~250 ns
      </text>

      <rect x="540" y="66" width="66" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="573" y="85" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ADC
      </text>
      <text x="573" y="100" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        ~100 ns
      </text>

      <rect x="612" y="66" width="112" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="668" y="85" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        FPGA Decode
      </text>
      <text x="668" y="100" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        ~350 ns
      </text>

      <rect x="730" y="66" width="60" height="44" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="760" y="85" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Pulse
      </text>
      <text x="760" y="100" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        ~100 ns
      </text>

      <rect x="438" y="126" width="352" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="614" y="146" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Total Loop = 800 ns &lt; 1,000 ns Surface Code Cycle
      </text>
      <text x="614" y="163" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Pipelined FPGA Union-Find / Parallel-Window MWPM prevents backlog
      </text>
      <text x="614" y="177" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Needed for conditional Pauli fixups after T-gate injection
      </text>
    </svg>
  );
}

export const hardwareModalitiesAndCryocontrolTopic: Topic = {
  id: 'hardware-modalities-cryocontrol',
  number: '9.2',
  title: 'Physical Qubit Hardware Modalities & Classical Control Planes',
  summary:
    'Evaluate architectural trade-offs across Superconducting Transmons, Trapped-Ion QCCD systems, Neutral-Atom Rydberg arrays, and Photonic/Silicon Spin qubits; engineer cryogenic microwave I/O and sub-microsecond FPGA syndrome decoders; and validate concepts in NisqHardwareModalitiesLab.',
  status: 'ready',
  sections: [
    {
      id: 'four-hardware-modalities-tradeoffs',
      number: '9.2.1',
      title: 'Architectural Trade-Offs Across the 4 Leading Physical Qubit Modalities',
      depth: 'internals',
      summary:
        'Compare gate speed, two-qubit fidelity, qubit connectivity, and cryogenic/vacuum scaling across Superconducting Transmons, Trapped Ions (QCCD), Neutral Atoms (AOD tweezers), and Photonic FBQC / Silicon CMOS Spin qubits.',
      prerequisites: ['quantum-04-qec'],
      terms: [
        'Superconducting Transmon',
        'Quantum Charge-Coupled Device (QCCD)',
        'Acousto-Optic Deflector (AOD)',
        'Fusion-Based Quantum Computing (FBQC)',
        'Superconducting Nanowire Single-Photon Detector (SNSPD)',
        'Complementary Metal-Oxide-Semiconductor (CMOS)',
      ],
      slides: [
        {
          id: 'hardware-design-space-trilemma',
          title: 'The Quantum Hardware Design Space: Speed, Fidelity, Connectivity & Scaling',
          subtitle:
            'Comparing Superconducting Transmons, Trapped-Ion Quantum Charge-Coupled Devices (QCCD), Neutral-Atom Acousto-Optic Deflector (AOD) Arrays, and Photonic Fusion-Based Quantum Computing (FBQC) / Silicon CMOS',
          tag: 'Internals · Hardware Overview',
          fragments: 2,
          takeaway:
            'No single physical qubit wins on every axis: solid-state microwave chips win raw gate clock speed, while atomic platforms win native two-qubit fidelity and long-range connectivity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FourModalitiesOverviewSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Solid-State vs. Atomic Divide</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Solid-state lithographic qubits (<strong>Superconducting Transmons</strong> and{' '}
                      <strong>Silicon Spin</strong>) couple strongly to electromagnetic fields—giving ultra-fast
                      nanosecond gates, at the price of fabrication variability, two-level-system defects, and 2D
                      nearest-neighbor wiring. Atomic qubits (<strong>Trapped Ions</strong> in{' '}
                      <strong>Ultra-High Vacuum (UHV) Radio-Frequency (RF)</strong> traps and{' '}
                      <strong>Neutral Atoms</strong>) are nature-identical clones with second-scale coherence, trading
                      slower microsecond gates for dynamic long-range routing.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why T₂ / t_2Q and Connectivity Govern Circuit Power
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A fast <MathFormula tex="30\text{ ns}" /> gate means little if coherence decays in{' '}
                      <MathFormula tex="30\,\mu\text{s}" /> (<MathFormula tex="10^3" /> ops) or if dense algorithms pay
                      a <MathFormula tex="5\times\text{–}20\times" /> qubit-SWAP routing tax across a 2D grid.
                      Architectural capacity depends on the dimensionless{' '}
                      <strong>gate-budget ratio</strong> <MathFormula tex="T_2 / t_{\text{2Q}}" />, two-qubit
                      fidelity <MathFormula tex="\mathcal{F}_{\text{2Q}}" />, and native topological connectivity.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how every physical modality anchors its scaling strategy around a different physics bottleneck:
                superconductors fight cryogenic microwave wiring and crosstalk; trapped ions fight motional-mode heating
                during shuttling; neutral atoms fight atom loss and laser power; photonics fight optical fiber loss and
                probabilistic fusion success rates.
              </p>
            </>
          ),
          terms: [
            'Superconducting Transmon',
            'Quantum Charge-Coupled Device (QCCD)',
            'Acousto-Optic Deflector (AOD)',
            'Fusion-Based Quantum Computing (FBQC)',
          ],
        },
        {
          id: 'transmons-vs-trapped-ions',
          title: 'Superconducting Transmons vs. Trapped-Ion Quantum Charge-Coupled Devices (QCCD)',
          subtitle:
            '15 mK Josephson-junction microwave arrays (IBM Heron / Google Willow) vs. 99.9%+ all-to-all ion shuttling (Quantinuum / IonQ)',
          tag: 'Internals · Transmons vs. Ions',
          fragments: 2,
          takeaway:
            'Superconducting Transmons deliver ~20–50 ns gates and ~1 MHz QEC cycles on a 2D planar lattice, whereas QCCD Trapped Ions deliver 99.9%+ fidelity and all-to-all coupling at ~50 μs–ms cycle speeds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Superconducting Transmons (IBM Heron / Google Willow)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div>
                      <span className="kv-key">Physics</span>
                      <span className="kv-val">Al/Nb Josephson junction LC anharmonic oscillator (~4–6 GHz)</span>
                    </div>
                    <div>
                      <span className="kv-key">Gate Speed</span>
                      <span className="kv-val mono">~20–50 ns 2Q (Controlled-Z / Echoed Cross-Resonance)</span>
                    </div>
                    <div>
                      <span className="kv-key">Fidelity &amp; Temp</span>
                      <span className="kv-val mono">~99.5%–99.9% 2Q · 15 mK dilution fridge</span>
                    </div>
                    <div>
                      <span className="kv-key">Topology</span>
                      <span className="kv-val">2D nearest-neighbor (square grid or heavy-hex)</span>
                    </div>
                    <div>
                      <span className="kv-key">2024–2025 SOTA</span>
                      <span className="kv-val">Willow 105q below-threshold Surface Code (Λ ≈ 2.14)</span>
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Trapped-Ion QCCD (Quantinuum H2 / IonQ)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div>
                      <span className="kv-key">Physics</span>
                      <span className="kv-val">Hyperfine ¹⁷¹Yb⁺ or ¹³⁷Ba⁺ levels via Coulomb phonon bus</span>
                    </div>
                    <div>
                      <span className="kv-key">Gate Speed</span>
                      <span className="kv-val mono">~50 μs Mølmer–Sørensen 2Q (+ ms shuttling)</span>
                    </div>
                    <div>
                      <span className="kv-key">Fidelity &amp; Temp</span>
                      <span className="kv-val mono">99.9%+ 2Q fidelity · T₂ ~ seconds · 4–10 K Vacuum</span>
                    </div>
                    <div>
                      <span className="kv-key">Topology</span>
                      <span className="kv-val">All-to-All via QCCD ion transport &amp; zone pairing</span>
                    </div>
                    <div>
                      <span className="kv-key">2024–2025 SOTA</span>
                      <span className="kv-val">Quantinuum + Microsoft: 12 logical qubits at 800× lower error</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Heavy-Hex &amp; Tunable Couplers?</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Early fixed-frequency transmons suffered static <MathFormula tex="ZZ" /> crosstalk and frequency
                      collisions. Modern <em>IBM Heron</em> and <em>Google Willow</em> chips place tunable flux couplers
                      between qubits so couplings turn cleanly off during idle cycles—critical for holding{' '}
                      <MathFormula tex="p &lt; p_{\text{th}}" /> across 100+ qubits.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why QCCD Replaced Single Long Ion Chains</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Packing &gt;40 ions into one static crystal causes crowded collective vibrational modes that
                      degrade two-qubit gate fidelity. The <strong>QCCD</strong> architecture (Pino et al.,{' '}
                      <em>Nature</em> 2021) splits ions into 2–4 ion interaction zones connected by segmented RF
                      shuttling junctions, preserving 99.9%+ fidelity as total qubit count scales.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the dramatic architectural contrast: transmons execute ~1,000× more shots per second than trapped
                ions, making them ideal for high-shot-count NISQ expectation sampling or fast surface-code syndrome
                cycles. Conversely, QCCD trapped ions execute non-local gates directly without SWAP ladders, letting
                56-qubit QCCD devices outperform 100+ qubit 2D transmons on deep random-circuit benchmarks and dense
                quantum error-correcting codes.
              </p>
            </>
          ),
          terms: ['Superconducting Transmon', 'Quantum Charge-Coupled Device (QCCD)'],
          references: [
            {
              label: 'Demonstration of the trapped-ion quantum CCD computer architecture',
              authors: 'Pino, J. M. et al.',
              venue: 'Nature, 592, pp. 209–213',
              year: 2021,
            },
            {
              label: 'Quantum error correction below the surface code threshold',
              authors: 'Google Quantum AI and Collaborators',
              venue: 'Nature, 638, pp. 920–926',
              year: 2025,
            },
          ],
        },
        {
          id: 'neutral-atoms-photonic-spin',
          title: 'Neutral-Atom Rydberg Arrays, Photonic Fusion-Based & Silicon Spin Scaling',
          subtitle:
            '2024–2026 breakthroughs: Acousto-Optic Deflector (AOD) optical tweezers for transversal Quantum Low-Density Parity-Check (qLDPC) codes, room-temp Fusion-Based Quantum Computing (FBQC), and Silicon Complementary Metal-Oxide-Semiconductor (CMOS) spins',
          tag: '2024–2026 SOTA · Emerging Modalities',
          fragments: 2,
          takeaway:
            'Reconfigurable Neutral-Atom optical tweezers unlock parallel transversal gates and constant-rate qLDPC codes, while Photonic FBQC and Silicon CMOS Spin target modular million-qubit manufacturing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Physical Two-Qubit Gate Duration Across Hardware Modalities (Log₁₀ Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'Photonic FBQC (PsiQuantum)',
                    sublabel: 'Optical waveguide interferometer + SNSPD (~1–10 ns clock)',
                    value: 5,
                    displayValue: '~1–10 ns clock',
                    tone: 'teal',
                  },
                  {
                    label: 'Superconducting Transmon (Heron / Willow)',
                    sublabel: 'Microwave CZ / ECR pulse on 15 mK chip',
                    value: 35,
                    displayValue: '~20–50 ns',
                    tone: 'accent',
                  },
                  {
                    label: 'Silicon CMOS Spin Qubit',
                    sublabel: 'Exchange-coupled quantum dots at 1–4 K',
                    value: 120,
                    displayValue: '~50–200 ns',
                    tone: 'warn',
                  },
                  {
                    label: 'Neutral Atom Rydberg (QuEra / Harvard)',
                    sublabel: 'Rydberg blockade CZ pulse (~400 ns) + ~150 μs AOD move',
                    value: 400,
                    displayValue: '~400 ns (+ move)',
                    tone: 'purple',
                  },
                  {
                    label: 'Trapped-Ion QCCD (Quantinuum / IonQ)',
                    sublabel: 'Mølmer–Sørensen laser/microwave gate (+ ms shuttle)',
                    value: 50000,
                    displayValue: '~50 μs (+ shuttle)',
                    tone: 'ok',
                  },
                ]}
                footnote="Gate duration alone excludes mid-circuit ion shuttling / atom rearrangement overhead (~100–1,000 μs), which dominates cycle time when non-local routing is frequent."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Neutral Atoms: Dynamic AOD Tweezers &amp; qLDPC
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Arrays of hundreds–thousands of <MathFormula tex="^{87}\text{Rb}" /> atoms sit in static optical
                      lattices while <strong>Acousto-Optic Deflector (AOD)</strong> tweezers physically shuttle whole
                      qubit rows in parallel during execution (Bluvstein et al., <em>Nature</em> 2024). Because entire
                      logical code blocks slide past each other cleanly, neutral atoms enable{' '}
                      <strong>transversal</strong> multi-qubit CNOTs and non-local <strong>qLDPC</strong> parity
                      checks—slashing logical qubit overhead by &gt;10×!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Photonic FBQC &amp; Silicon CMOS Spin Foundry Scale
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Photonic FBQC</strong> (Bartolucci et al., <em>Nature Comm.</em> 2023; PsiQuantum)
                      prepares small entangled resource states at room temperature and performs destructive Bell-pair
                      fusions detected by 1 K <strong>Superconducting Nanowire Single-Photon Detectors (SNSPD)</strong>—routing
                      via fiber delay lines without matter crosstalk. Meanwhile, <strong>Silicon Spin Qubits</strong>{' '}
                      pattern ~50 nm quantum dots in standard <strong>CMOS</strong> fabs operating at 1–4 K, where
                      cooling power is 10,000× higher than at 15 mK!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how 2024–2026 hardware roadmaps diverge on <em>how</em> they reach 1,000+ logical qubits:
                Neutral-atom arrays already demonstrate 48+ logical qubits with transversal Clifford gates via AOD atom
                transport, whereas Photonic FBQC and Silicon CMOS Spin invest heavily in wafer-scale semiconductor
                manufacturing to amortize cost per physical qubit.
              </p>
            </>
          ),
          terms: [
            'Acousto-Optic Deflector (AOD)',
            'Quantum Low-Density Parity-Check (qLDPC)',
            'Fusion-Based Quantum Computing (FBQC)',
            'Superconducting Nanowire Single-Photon Detector (SNSPD)',
            'Complementary Metal-Oxide-Semiconductor (CMOS)',
          ],
          references: [
            {
              label: 'Logical quantum processor based on reconfigurable atom arrays',
              authors: 'Bluvstein, D. et al.',
              venue: 'Nature, 626, pp. 58–65',
              year: 2024,
            },
            {
              label: 'Fusion-based quantum computation',
              authors: 'Bartolucci, S. et al.',
              venue: 'Nature Communications, 14, 912',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-hardware-modality-tradeoffs',
          title: 'Diagnostic Check: Modality Selection & Connectivity Overhead',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 9.2.1',
          fragments: 0,
          takeaway:
            'Hardware platforms must be matched to code geometry: 2D planar Surface Codes map naturally to fast transmons, while non-local qLDPC and dense routing favor reconfigurable neutral atoms or QCCD ions.',
          visual: (
            <CheckQuestion
              scenario="An architecture team wants to implement a non-local constant-rate qLDPC code (such as IBM's [[144, 12, 12]] Bivariate Bicycle code requiring long-range degree-6 parity checks) and execute parallel transversal logical CNOT gates between distinct logical blocks."
              prompt="Which physical hardware property makes Neutral-Atom Rydberg arrays uniquely suited for this workload compared to a fixed 2D nearest-neighbor transmon lattice?"
              options={[
                {
                  id: 'a',
                  label: 'Dynamic Acousto-Optic Deflector (AOD) optical tweezers physically reconfigure qubit positions mid-circuit in parallel, implementing non-local qLDPC checks and transversal logical gates without 2D SWAP chains',
                  detail: 'Correct: AOD shuttling brings arbitrary pairs into Rydberg blockade range simultaneously without planar SWAP routing noise.',
                },
                {
                  id: 'b',
                  label: 'Neutral atoms operate inside a 15 mK dilution refrigerator with 20 ns microwave gates, making them 2× faster than transmons',
                  detail: 'Swapped facts: transmons use 15 mK fridges and ~20–50 ns gates; neutral atoms use UHV laser-cooled chambers and ~400 ns Rydberg gates plus ~100 μs tweezer moves.',
                },
                {
                  id: 'c',
                  label: 'Neutral atoms perform destructive Bell-pair fusions with room-temperature SNSPD photon detectors instead of coherent two-qubit gates',
                  detail: 'Describes Photonic Fusion-Based Quantum Computing (FBQC), and SNSPDs still require ~1 K cryogenics.',
                },
                {
                  id: 'd',
                  label: 'Neutral atoms eliminate the need for any classical control electronics or real-time feedback',
                  detail: 'Every QEC architecture—including neutral atoms—requires classical syndrome decoding and feedforward.',
                },
              ]}
              correctId="a"
              explanation="Fixed 2D nearest-neighbor superconducting lattices incur steep qubit-SWAP routing depth when implementing non-local qLDPC parity checks or transversal logical CNOTs across separate patches. Neutral-atom arrays use dynamic AOD optical tweezers to transport entire qubit sub-arrays in parallel into Rydberg interaction zones, natively supporting non-local qLDPC connectivity and transversal block operations."
            />
          ),
          notes: (
            <>
              <p>
                Match the physical qubit connectivity directly to the error-correcting code geometry. Fixed 2D
                nearest-neighbor superconducting transmons excel at planar Surface Codes because every stabilizer check
                only touches 4 immediate neighbors at ~20–50 ns gate speed—yet adding long-range qLDPC checks forces
                heavy SWAP depth unless multi-layer flip-chip couplers or short coaxial bus bridges are engineered.
              </p>
              <p>
                Conversely, neutral-atom Rydberg arrays use movable Acousto-Optic Deflector (AOD) optical tweezers to
                shuttle whole rows of atoms in parallel, implementing sparse long-range qLDPC parity checks and
                transversal logical CNOTs natively without planar SWAP chains—trading faster gate clocks for flexible
                non-local connectivity.
              </p>
            </>
          ),
          terms: ['Acousto-Optic Deflector (AOD)', 'Quantum Low-Density Parity-Check (qLDPC)'],
        },
      ],
    },
    {
      id: 'cryocontrol-decoding-staff-lab',
      number: '9.2.2',
      title: 'Classical FPGA Cryocontrol, Real-Time Decoding & Staff Systems Lab',
      depth: 'sota',
      summary:
        'Engineer the 300 K → 15 mK cryogenic I/O stack and sub-microsecond FPGA syndrome decoder to prevent Terhal’s decoding backlog, synthesize Staff-level workload-to-modality selection, and experiment in NisqHardwareModalitiesLab.',
      prerequisites: ['four-hardware-modalities-tradeoffs'],
      terms: [
        'Field-Programmable Gate Array (FPGA)',
        'Arbitrary Waveform Generator (AWG)',
        'Analog-to-Digital Converter (ADC)',
        'Minimum-Weight Perfect Matching (MWPM)',
        'Decoding Backlog Problem',
      ],
      slides: [
        {
          id: 'cryocontrol-sub-microsecond-decoding',
          title: 'Classical Control Planes & The < 1 μs Syndrome Decoding Bottleneck',
          subtitle:
            'Field-Programmable Gate Array (FPGA) + Arbitrary Waveform Generator (AWG) cryocontrol stacks and beating Terhal’s decoding backlog with Analog-to-Digital Converter (ADC) + Minimum-Weight Perfect Matching (MWPM) pipelines',
          tag: 'Internals · Real-Time Control Plane',
          fragments: 2,
          takeaway:
            'Fault-tolerant superconducting qubits generate ~1 MHz syndrome streams: classical FPGA decoders must finish readout, ADC discrimination, and MWPM/Union-Find within < 1 μs per cycle to prevent exponential backlog.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CryoControlPipelineSvg />
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Inside One 1.0 μs Surface Code Syndrome Cycle (FPGA Control Plane)"
                  columns={['Pipeline Stage', 'Active Hardware / State', 'Latency & Constraint']}
                  steps={[
                    {
                      label: '1. Microwave Pulse & Readout',
                      status: 'normal',
                      summary: 'Ancilla resonators probed via AWG microwave pulses and amplified at 4 K Cryogenic Low-Noise Amp.',
                      state: {
                        'Stage / Location': '15 mK QPU → 4 K Low-Noise Amp',
                        'Syndrome Bitstream': 'Extracting d²−1 ancilla readout voltages',
                        'Elapsed Cycle Time': '0 ns → 250 ns (250 ns spent)',
                        'Backlog Queue': '0 pending rounds',
                      },
                    },
                    {
                      label: '2. ADC Discrimination',
                      status: 'normal',
                      summary: '300 K FPGA Analog-to-Digital Converter (ADC) classifies readout traces into binary syndromes.',
                      state: {
                        'Stage / Location': '300 K FPGA High-Speed ADC',
                        'Syndrome Bitstream': 'Binary defect graph Δs(t) ∈ {0,1}^(d²−1)',
                        'Elapsed Cycle Time': '250 ns → 350 ns (100 ns spent)',
                        'Backlog Queue': '0 pending rounds',
                      },
                    },
                    {
                      label: '3. Parallel FPGA Decode',
                      status: 'ok',
                      summary: 'Pipelined Union-Find / Sparse Blossom FPGA decoder resolves defect pairs across time window.',
                      state: {
                        'Stage / Location': 'FPGA Custom Hardware Decoder Logic',
                        'Syndrome Bitstream': 'Matched Pauli frame X̄/Z̄ update computed',
                        'Elapsed Cycle Time': '350 ns → 700 ns (350 ns spent)',
                        'Backlog Queue': '0 pending rounds (within budget)',
                      },
                    },
                    {
                      label: '4. Non-Clifford Feedforward',
                      status: 'ok',
                      summary: 'For T-gate magic-state injection, conditional Clifford S-fixup pulse fires before next round.',
                      state: {
                        'Stage / Location': 'AWG Fast Conditional Pulse → 15 mK QPU',
                        'Syndrome Bitstream': 'Pauli frame updated; Clifford fixup applied',
                        'Elapsed Cycle Time': '700 ns → 800 ns (< 1,000 ns limit!)',
                        'Backlog Queue': 'Stable: 200 ns safety margin',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <Callout kind="pitfall" title="Terhal’s Exponential Decoding Backlog Problem">
                  Clifford gates can track Pauli frames in software, but every non-Clifford <MathFormula tex="T" /> gate
                  (via magic-state teleportation) requires knowing the true decoded logical parity{' '}
                  <em>before</em> deciding whether to apply a conditional <MathFormula tex="S" /> gate. If{' '}
                  <MathFormula tex="t_{\text{decode}} &gt; t_{\text{cycle}}" />, pending syndrome rounds pile up at rate{' '}
                  <MathFormula tex="O(k)" /> while the logical qubit idles—multiplying failure probability exponentially
                  in <MathFormula tex="k" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the dual classical engineering challenge at 1,000+ superconducting qubits:
              </p>
              <ol>
                <li>
                  <strong>Cryogenic Heat &amp; Wiring Wall:</strong> A dilution refrigerator’s 15 mK mixing chamber
                  dissipates only <MathFormula tex="\sim 20\,\mu\text{W}" /> of cooling power, while each coaxial cable
                  conducts heat from 300 K. Scaling beyond ~1,000 qubits demands frequency-multiplexed readout and{' '}
                  <strong>Cryo-CMOS</strong> control chips (Application-Specific Integrated Circuits) parked at the 4 K
                  stage (~1 W cooling budget).
                </li>
                <li>
                  <strong>Throughput vs. Latency:</strong> Parallel-window decoding (Skoric et al., 2023) lets multiple
                  FPGA workers process overlapping space-time blocks in parallel so throughput stays &gt;1 MHz even at
                  distance <MathFormula tex="d = 21+" />.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Field-Programmable Gate Array (FPGA)',
            'Arbitrary Waveform Generator (AWG)',
            'Analog-to-Digital Converter (ADC)',
            'Decoding Backlog Problem',
          ],
          references: [
            {
              label: 'Quantum error correction for quantum memories',
              authors: 'Terhal, B. M.',
              venue: 'Reviews of Modern Physics, 87, 307',
              year: 2015,
            },
            {
              label: 'Parallel window decoding enables scalable fault tolerant quantum computation',
              authors: 'Skoric, L., Browne, D. E., Barnes, K. M., Gillespie, N. I., & Campbell, E. T.',
              venue: 'Nature Communications, 14, 7040',
              year: 2023,
            },
          ],
        },
        {
          id: 'staff-architect-decision-matrix',
          title: 'Staff Architect’s Decision Matrix: Matching Workloads to Modalities (2024–2026)',
          subtitle:
            'End-to-end wall-clock runtime, qubit-SWAP compilation overhead, and co-design heuristics for real quantum engineering teams',
          tag: 'Staff App · System Co-Design',
          fragments: 1,
          takeaway:
            'Staff quantum engineers budget total wall-clock time S × (D_phys · t_2Q + t_route) + t_classical and choose hardware by matching circuit connectivity and shot-count demands to physical strengths.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
                <div className="panel-box-title">Total Wall-Clock &amp; Fidelity Cost Equation</div>
                <MathFormula
                  display
                  tex="T_{\text{wall}} \approx S_{\text{shots}}(\epsilon, \gamma_{\text{QEM}}) \cdot \Big[ D_{\text{phys}}(G_{\text{conn}}) \cdot t_{\text{2Q}} + t_{\text{shuttle}} + t_{\text{reset}} \Big] + T_{\text{classical\_decode}}"
                />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  Hardware speed (<MathFormula tex="t_{\text{2Q}}" />) competes directly with compiler routing blow-up{' '}
                  <MathFormula tex="D_{\text{phys}}" /> and QEM shot amplification{' '}
                  <MathFormula tex="S_{\text{shots}}" />.
                </p>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      When Transmons / Fast Solid-State Win
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <li>
                        <strong>High-Shot Variational VQE / QEM:</strong> When <MathFormula tex="10^6\text{–}10^8" />{' '}
                        shots are required for <MathFormula tex="O(1/\epsilon^2)" /> precision or ZNE/PEC variance, 50–100 kHz
                        rep rates beat 10 Hz atomic traps by 1,000×.
                      </li>
                      <li>
                        <strong>2D Local Lattice Physics &amp; Surface Codes:</strong> Ising spin lattices and planar
                        Surface Codes map with <MathFormula tex="1\times" /> routing overhead onto 2D grids.
                      </li>
                    </ul>
                  </div>

                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      When Ions (QCCD) / Neutral Atoms Win
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <li>
                        <strong>Dense Non-Local QAOA &amp; Chemistry:</strong> Eliminating <MathFormula tex="O(\sqrt{n})" />{' '}
                        SWAP chains keeps cumulative circuit error <MathFormula tex="1 - \mathcal{F}^{N_{\text{2Q}}}" />{' '}
                        dramatically lower on small-shot high-depth circuits.
                      </li>
                      <li>
                        <strong>qLDPC &amp; Transversal Logical Algorithms:</strong> AOD atom shuttling and QCCD zones
                        unlock &gt;10× qubit compression over 2D surface codes.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <Callout kind="production" title="Principal Systems Rule of Thumb">
                Never benchmark a quantum processor on isolated single-gate error or clock frequency alone. Always profile{' '}
                <em>compiled logical circuit fidelity</em> (after SWAP mapping) alongside <em>shots-per-second wall-clock
                throughput</em> (including state reset, shuttling, and FPGA decoder latency).
              </Callout>
            </>
          ),
          terms: ['Quantum Error Mitigation (QEM)', 'Quantum Charge-Coupled Device (QCCD)', 'Quantum Low-Density Parity-Check (qLDPC)'],
        },
        {
          id: 'nisq-hardware-modalities-lab',
          title: 'Interactive Lab: QAOA Barren Plateaus, ZNE & Hardware Control',
          subtitle:
            'Predict–Observe–Explain (POE) Lab exploring variational landscape collapse, Zero-Noise Extrapolation bias–variance, modality SWAP routing, and < 1 μs syndrome decoding',
          tag: 'Interactive Lab · Chapter 9',
          fragments: 0,
          takeaway:
            'Variational trainability collapses exponentially into shot noise on deep unstructured circuits, ZNE trades shot variance for reduced bias, and hardware selection balances gate speed against SWAP routing and FPGA decode latency.',
          visual: <NisqHardwareModalitiesLab />,
          notes: (
            <>
              <p>
                Work through all four Predict–Observe–Explain (POE) scenarios in the lab:
              </p>
              <ol>
                <li>
                  <strong>QAOA &amp; Barren Plateau:</strong> Toggle qubit count <MathFormula tex="n = 4 \to 12 \to 20" />{' '}
                  and observe how <MathFormula tex="\mathrm{Var}[\partial_\gamma E] \propto 2^{-n}" /> sinks beneath the{' '}
                  <MathFormula tex="1/\sqrt{S}" /> shot-noise band.
                </li>
                <li>
                  <strong>Zero-Noise Extrapolation (ZNE):</strong> Switch between linear and Richardson/exponential fits
                  to see why recovering <MathFormula tex="\hat{E}(0) \approx 0.90" /> amplifies statistical variance by{' '}
                  <MathFormula tex="\approx 4.8\times" />.
                </li>
                <li>
                  <strong>Modality Routing Trade-Offs:</strong> Compare 40-qubit dense QAOA across Transmons, QCCD
                  Trapped Ions, Neutral Atoms, and Photonic FBQC.
                </li>
                <li>
                  <strong>&lt; 1 μs Syndrome Backlog:</strong> Flip between Software CPU (2.4 μs) and FPGA Union-Find
                  (0.35 μs) to watch Terhal’s queue accumulate vs. clear in real time.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Barren Plateau',
            'Zero-Noise Extrapolation (ZNE)',
            'Quantum Charge-Coupled Device (QCCD)',
            'Field-Programmable Gate Array (FPGA)',
          ],
        },
        {
          id: 'check-cryocontrol-and-staff-synthesis',
          title: 'Diagnostic Check: Real-Time Decoding Latency & Control Planes',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 9.2.2',
          fragments: 0,
          takeaway:
            'To execute non-Clifford T gates fault-tolerantly on fast superconducting QEC chips, FPGA decoders must satisfy t_readout + t_decode + t_pulse < t_cycle (< 1 μs) to prevent exponential decoding backlog.',
          visual: (
            <CheckQuestion
              scenario="A hardware engineering team operates a distance-13 superconducting Surface Code with a 1.0 μs syndrome extraction cycle. For pure Clifford memory idle benchmarks, they log syndromes to disk and decode offline on a GPU cluster in 50 ms. Now they want to execute a fault-tolerant algorithm containing 10⁵ non-Clifford T gates via magic-state teleportation."
              prompt="Why can they no longer rely on 50 ms offline GPU decoding, and what hardware/algorithmic invariant must their control plane satisfy instead?"
              options={[
                {
                  id: 'a',
                  label: 'Offline GPU decoding violates the No-Cloning Theorem by copying syndrome bits to classical RAM',
                  detail: 'Syndrome bits are classical measurement outcomes, which can be freely copied and stored.',
                },
                {
                  id: 'b',
                  label: 'Clifford gates require sub-nanosecond ZNE folding before each T gate, which GPUs cannot schedule',
                  detail: 'Fault-tolerant Surface Codes use QEC stabilizer decoding, not NISQ ZNE folding.',
                },
                {
                  id: 'c',
                  label: 'Moving the QPU from 15 mK to 4 K eliminates all bit-flip errors so no decoding is needed',
                  detail: 'Transmon qubits lose superconductivity / suffer thermal excitation above ~50 mK; 4 K is for Cryo-CMOS electronics, not transmon cores.',
                },
                {
                  id: 'd',
                  label: 'Each magic-state T gate requires conditional Clifford S-fixup feedforward based on decoded logical parity; if classical decode latency exceeds the 1.0 μs cycle time, an exponential decoding backlog accumulates while qubits decohere',
                  detail: 'Correct: non-Clifford feedforward halts forward progress until the decoder catches up, requiring an < 1 μs real-time FPGA decoder (t_readout + t_decode + t_pulse < t_cycle).',
                },
              ]}
              correctId="d"
              explanation="Pure Clifford gates can be tracked virtually in a Pauli frame and decoded offline, because Pauli errors commute past Cliffords up to a known sign flip. However, non-Clifford T gates injected via magic-state teleportation require conditional S = T² fixup pulses whose sign depends on the real-time decoded syndrome. If decoding lags behind the 1.0 μs syndrome extraction rate (Terhal's decoding backlog), waiting rounds pile up and logical failure explodes—mandating a < 1 μs pipelined FPGA decoder."
            />
          ),
          notes: (
            <>
              <p>
                Notice why classical hardware engineering directly gates fault-tolerant quantum scaling here. During
                pure Clifford idle memory tests, syndrome bits can be logged to disk and decoded offline in milliseconds
                because Pauli errors commute straight past Clifford gates into a virtual software Pauli frame.
              </p>
              <p>
                The moment a real algorithm executes non-Clifford <MathFormula tex="T" /> gates via magic-state
                teleportation, each gate needs a conditional <MathFormula tex="S = T^2" /> fixup pulse whose sign
                depends on the live decoded parity. If classical decoding latency exceeds the{' '}
                <MathFormula tex="1.0\,\mu\text{s}" /> superconducting cycle time, un-decoded rounds pile up
                exponentially (Terhal’s decoding backlog)—making pipelined sub-microsecond FPGA Union-Find /
                Parallel-Window MWPM decoders mandatory!
              </p>
            </>
          ),
          terms: ['Field-Programmable Gate Array (FPGA)', 'Decoding Backlog Problem', 'Minimum-Weight Perfect Matching (MWPM)'],
        },
      ],
    },
  ],
};
