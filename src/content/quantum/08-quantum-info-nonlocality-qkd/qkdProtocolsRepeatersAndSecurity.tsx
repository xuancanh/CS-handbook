import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { BellNonlocalityQkdLab } from './labs/BellNonlocalityQkdLab';

function FiberAttenuationRepeaterSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Direct optical fiber exponential loss e^(-alpha L) compared with segmented Quantum Repeater entanglement swapping and distillation"
    >
      {/* Left: Direct Fiber Loss */}
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Direct Fiber Wall: T(L) = e^(−αL) (0.2 dB/km)
      </text>
      <text x="32" y="51" fontSize="9.2" fill="var(--text-muted)">
        No-Cloning forbids classical optical amplifiers (EDFAs)!
      </text>

      <rect x="32" y="66" width="350" height="50" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="207" y="86" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        100 km → 1% | 300 km → 10⁻⁶ | 500 km → 10⁻¹⁰
      </text>
      <text x="207" y="104" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        At 10 GHz clock, 1,000 km sends &lt; 1 photon per century!
      </text>

      <rect x="32" y="128" width="350" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="148" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        PLOB Repeaterless Bound: R ≤ −log₂(1 − T(L))
      </text>
      <text x="207" y="164" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Point-to-point secret key rate drops linearly with transmittance T
      </text>

      {/* Right: Quantum Repeater */}
      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="438" y="34" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Quantum Repeaters: Swap + Distill + Memory
      </text>
      <text x="438" y="51" fontSize="9.2" fill="var(--text-muted)">
        Divide L into k short links L₀ = L/k; herald &amp; store in memories
      </text>

      {/* Repeater Chain diagram */}
      <circle cx="456" cy="94" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="456" y="98" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">A</text>
      <line x1="470" y1="94" x2="538" y2="94" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4 2" />
      <rect x="538" y="76" width="52" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="564" y="92" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">BSM</text>
      <text x="564" y="104" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">Swap</text>
      <line x1="590" y1="94" x2="658" y2="94" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4 2" />
      <rect x="658" y="76" width="52" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="684" y="92" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Distill</text>
      <text x="684" y="104" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">F ↑</text>
      <line x1="710" y1="94" x2="754" y2="94" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4 2" />
      <circle cx="768" cy="94" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="768" y="98" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">B</text>

      <rect x="438" y="128" width="350" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="148" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Polynomially Scaling Entanglement Rate!
      </text>
      <text x="613" y="164" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Bell-state swapping connects segments; distillation cleans noise
      </text>
    </svg>
  );
}

const QKD_FINITE_KEY_PYTHON = `import math

def h2(p: float) -> float:
    if p <= 0.0 or p >= 1.0:
        return 0.0
    return -p * math.log2(p) - (1.0 - p) * math.log2(1.0 - p)

def finite_bb84_secret_bits(n_sifted: int, qber: float, eps_sec: float = 1e-10,
                            f_ec: float = 1.16) -> int:
    """Estimate finite-key BB84 secret bits after EC + privacy amplification."""
    if qber >= 0.11 or n_sifted <= 0:
        return 0
    # Statistical fluctuation bound on phase error rate (~Hoeffding/Tomamichel)
    delta_stat = math.sqrt(math.log(2.0 / eps_sec) / (2.0 * n_sifted))
    e_phase = min(0.5, qber + 2.0 * delta_stat)
    leak_ec = n_sifted * f_ec * h2(qber)
    pa_penalty = 2.0 * math.log2(2.0 / eps_sec)
    secret_len = n_sifted * (1.0 - h2(e_phase)) - leak_ec - pa_penalty
    return max(0, int(math.floor(secret_len)))

for n in [10_000, 1_000_000, 10_000_000]:
    print(f"N={n:>10,d}, QBER=6% -> {finite_bb84_secret_bits(n, 0.06):>9,d} secret bits")`;

export const qkdProtocolsRepeatersAndSecurityTopic: Topic = {
  id: 'qkd-protocols-repeaters-security',
  number: '8.2',
  title: 'QKD Protocols (BB84, E91), Quantum Repeaters, Side-Channels & DI-QKD',
  summary:
    'Trace BB84 prepare-and-measure and E91 entanglement QKD through sifting, QBER estimation, and privacy amplification; overcome exponential fiber loss with quantum repeaters; defeat PNS and detector-blinding side channels; examine 2024–2026 DI-QKD; and size finite-key parameters.',
  status: 'ready',
  sections: [
    {
      id: 'bb84-e91-sifting-and-repeaters',
      number: '8.2.1',
      title: 'BB84, E91, Sifting, Privacy Amplification & Quantum Repeaters',
      depth: 'mechanism',
      summary:
        'Execute BB84 and E91 QKD end-to-end (sifting, error reconciliation, privacy amplification) and learn how entanglement swapping + distillation defeat exponential fiber attenuation e^(−αL).',
      prerequisites: ['chsh-tsirelson-and-holevo'],
      terms: [
        'BB84 Protocol',
        'E91 Protocol',
        'Quantum Bit Error Rate (QBER)',
        'Privacy Amplification',
        'Quantum Repeater',
        'Entanglement Swapping',
      ],
      slides: [
        {
          id: 'bb84-and-e91-qkd-protocols',
          title: 'BB84 Prepare-and-Measure & E91 Entanglement-Based QKD',
          subtitle: 'Turning No-Cloning and measurement disturbance into physics-enforced eavesdropper detection',
          tag: 'Mechanism · QKD Protocols',
          fragments: 1,
          takeaway:
            'BB84 encodes random bits across non-orthogonal Z/X bases so intercept-resend eavesdropping injects 25% QBER; E91 distributes Bell pairs and uses CHSH violation S > 2 directly to certify secrecy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="BB84 Quantum Key Distribution (Bennett & Brassard, 1984) With Eve Audit"
                actors={[
                  { id: 'alice', label: 'Alice', sublabel: 'Random bits & bases {Z,X}' },
                  { id: 'qchan', label: 'Quantum Link', sublabel: 'Fiber / Free-Space (Eve?)' },
                  { id: 'bob', label: 'Bob', sublabel: 'Random Z/X detector' },
                  { id: 'cchan', label: 'Auth Classical', sublabel: 'Public, integrity-signed' },
                ]}
                steps={[
                  {
                    from: 'alice',
                    to: 'qchan',
                    label: '1. Send random qubit |0⟩, |1⟩, |+⟩, or |−⟩ per pulse',
                    detail: 'Non-orthogonal Z and X states cannot be cloned or distinguished simultaneously without disturbance.',
                    cost: 'N raw qubits',
                  },
                  {
                    from: 'qchan',
                    to: 'bob',
                    label: '2. Bob measures each photon in independent random Z or X basis',
                    detail: 'If Eve ran intercept-resend in a random Z/X basis, she guesses wrong 50% of the time and flips Bob’s sifted bit 50% of those times (25% QBER!).',
                    cost: '50% match',
                  },
                  {
                    from: 'alice',
                    to: 'cchan',
                    label: '3. Basis Sifting: announce bases (NEVER bits!) over authenticated link',
                    detail: 'Keep ~N/2 positions where Alice_basis == Bob_basis; discard mismatched positions.',
                    cost: 'N/2 sifted',
                  },
                  {
                    from: 'bob',
                    to: 'cchan',
                    label: '4. Parameter Estimation: sacrifice random subset to measure QBER',
                    detail: 'If QBER ≥ 11% (Shor–Preskill threshold), abort! Otherwise run classical error correction (LDPC/Cascade).',
                    cost: 'LeakEC bits',
                    kind: 'return',
                  },
                  {
                    from: 'alice',
                    to: 'bob',
                    label: '5. Privacy Amplification: 2-universal Toeplitz hash shrinks key',
                    detail: 'Compresses raw reconciled key by Eve’s max Holevo knowledge H₂(QBER), leaving ε_sec-secure key!',
                    cost: '1 − 2H₂(e)',
                    kind: 'return',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Ekert’s E91 Protocol (1991): Entanglement + CHSH Audit
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Instead of Alice preparing states, an untrusted central source sends <MathFormula tex="|\Phi^+\rangle" />{' '}
                    halves to Alice and Bob. They randomly choose 3 measurement angles each: matching angles generate the
                    sifted key, while mismatched angles evaluate the <strong>CHSH parameter</strong> <MathFormula tex="S" />.
                    By <strong>monogamy of entanglement</strong>, observing <MathFormula tex="S \approx 2\sqrt{2}" />{' '}
                    proves Bob and Alice are maximally entangled with each other—and completely unentangled with Eve!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Critical operational note: QKD requires an <strong>authenticated classical channel</strong> (using either
                pre-shared symmetric MAC keys or NIST Post-Quantum signatures like ML-DSA) to defeat Man-in-the-Middle
                impersonation during sifting—so QKD is a <em>key-expansion</em> primitive, not a bootstrap from zero
                secrets!
              </p>
            </>
          ),
          terms: ['BB84 Protocol', 'E91 Protocol', 'Quantum Bit Error Rate (QBER)', 'Privacy Amplification'],
          references: [
            {
              label: 'Quantum cryptography: Public key distribution and coin tossing',
              authors: 'Bennett, C. H. & Brassard, G.',
              venue: 'Proceedings of IEEE International Conference on Computers, Systems and Signal Processing, pp. 175–179',
              year: 1984,
            },
            {
              label: 'Quantum cryptography based on Bell’s theorem',
              authors: 'Ekert, A. K.',
              venue: 'Physical Review Letters, 67(6), pp. 661–663',
              year: 1991,
            },
          ],
        },
        {
          id: 'fiber-loss-and-quantum-repeaters',
          title: 'The Fiber Attenuation Wall e^(−αL) & Quantum Repeaters',
          subtitle: 'Why telecom optical amplifiers violate No-Cloning—and how Entanglement Swapping & Distillation span continents',
          tag: 'Scaling Wall · Long-Haul Links',
          fragments: 2,
          takeaway:
            'Telecom fiber loses ~0.2 dB/km (T = e^(−αL)), capping direct point-to-point QKD near ~200–500 km; quantum repeaters bypass the PLOB bound using quantum memories, entanglement swapping, and entanglement distillation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FiberAttenuationRepeaterSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Entanglement Swapping (BSM)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Generate short-range Bell pairs on links <MathFormula tex="A\text{–}R" /> and{' '}
                      <MathFormula tex="R\text{–}B" /> stored in <strong>quantum memories</strong> (trapped ions,
                      cold atomic ensembles, or SiV diamond defects). When repeater <MathFormula tex="R" /> runs a joint{' '}
                      <strong>Bell-State Measurement (BSM)</strong> on its two halves and sends 2 classical bits, qubits{' '}
                      <MathFormula tex="A" /> and <MathFormula tex="B" /> snap into a single long-distance Bell pair
                      despite never interacting directly!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Entanglement Distillation (BBPSSW / DEJMPS)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Swapping noisy Bell pairs degrades fidelity geometrically. <strong>Entanglement Distillation</strong>{' '}
                      (Bennett et al., 1996) takes two noisy pairs of fidelity <MathFormula tex="F &gt; 0.5" />, applies
                      bilateral CNOTs at <MathFormula tex="A" /> and <MathFormula tex="B" />, measures one pair, and
                      keeps the survivor iff outcomes agree—purifying <MathFormula tex="F \to 0.99+" /> before the next
                      swap stage!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Without quantum memories, repeater segments cannot wait for neighboring links to succeed simultaneously—so
                rate collapses back to <MathFormula tex="e^{-\alpha L}" />. With memories + heralding, a{' '}
                <MathFormula tex="2^k" />-segment Briegel–Dür–Cirac–Zoller (1998) repeater converts exponential fiber loss
                into polynomial scaling in distance <MathFormula tex="L" />!
              </p>
            </>
          ),
          terms: ['Quantum Repeater', 'Entanglement Swapping'],
          references: [
            {
              label: 'Quantum Repeaters: The Role of Imperfect Local Operations in Quantum Communication',
              authors: 'Briegel, H.-J., Dür, W., Cirac, J. I., & Zoller, P.',
              venue: 'Physical Review Letters, 81(26), pp. 5932–5935',
              year: 1998,
            },
          ],
        },
        {
          id: 'check-bb84-e91-and-repeaters',
          title: 'Diagnostic Check: BB84 QBER & Optical Amplifier Impossibility',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Intercept-resend in BB84 induces 25% QBER, while classical optical amplifiers fail on QKD links because No-Cloning adds spontaneous-emission noise.',
          visual: (
            <CheckQuestion
              scenario="A telecom engineer deploys a 400 km BB84 QKD fiber link (80 dB loss) and suggests placing standard Erbium-Doped Fiber Amplifiers (EDFAs) every 80 km to boost single-photon signals just like classical 100 Gbps DWDM traffic."
              prompt="Why do standard optical amplifiers break BB84 QKD, and what physical mechanism is required instead for true repeatered quantum links?"
              options={[
                {
                  id: 'a',
                  label: 'No-Cloning forbids noiseless amplification of unknown |0⟩/|1⟩/|±⟩ photons (EDFAs inject amplified spontaneous emission noise exceeding 11% QBER); true links need quantum memories + Bell entanglement swapping',
                  detail: 'Correct: amplification clones/adds isotropic vacuum noise that destroys non-orthogonal state fidelity; repeaters use heralded entanglement swapping & distillation.',
                },
                {
                  id: 'b',
                  label: 'EDFAs only amplify Z-basis photons and block X-basis photons, cutting sifting efficiency to 0%',
                  detail: 'Gain-medium emission is isotropic across polarizations/bases, adding random noise photons rather than blocking X.',
                },
                {
                  id: 'c',
                  label: 'Standard fiber has 0 dB loss for entangled photons, so amplifiers are unnecessary',
                  detail: 'Entangled photons suffer the exact same ~0.2 dB/km Rayleigh scattering attenuation in silica fiber.',
                },
                {
                  id: 'd',
                  label: 'Increasing laser power to 10 photons per pulse defeats No-Cloning without decoy states',
                  detail: 'Multi-photon pulses create Photon-Number-Splitting (PNS) side channels for Eve.',
                },
              ]}
              correctId="a"
              explanation="An optical amplifier acts like a faulty cloning machine: by the No-Cloning Theorem, amplifying an unknown quantum state inevitably adds spontaneous emission noise that pushes QBER far past the 11% Shor–Preskill cutoff. Extending QKD beyond fiber loss without trusted intermediate relays requires quantum repeaters (quantum memories + entanglement swapping + distillation) or satellite links."
            />
          ),
          notes: (
            <p>
              Note that commercial metropolitan QKD deployments today sidestep the lack of mature fault-tolerant quantum
              memories using either <em>trusted intermediate nodes</em> (which must be physically secured!) or
              satellite-to-ground free-space links (e.g., Micius), while quantum repeaters advance in metro testbeds.
            </p>
          ),
          terms: ['BB84 Protocol', 'Quantum Repeater', 'Entanglement Swapping'],
        },
      ],
    },
    {
      id: 'side-channels-di-qkd-and-staff-lab',
      number: '8.2.2',
      title: 'Side-Channel Attacks, 2024–2026 DI-QKD & Finite-Key Engineering Lab',
      depth: 'sota',
      summary:
        'Defend weak coherent sources and avalanche detectors against Photon-Number-Splitting and Detector-Blinding attacks using Decoy States and MDI-QKD, review 2024–2026 loophole-free DI-QKD & metro testbeds, size finite-key parameters, and run BellNonlocalityQkdLab.',
      prerequisites: ['bb84-e91-sifting-and-repeaters'],
      terms: [
        'Photon-Number-Splitting (PNS) Attack',
        'Decoy-State QKD',
        'Detector-Blinding Attack',
        'Device-Independent QKD (DI-QKD)',
        'Shor–Preskill 11% Threshold',
      ],
      slides: [
        {
          id: 'pns-detector-blinding-decoy-mdi',
          title: 'Real-Hardware Side Channels: PNS & Detector Blinding vs. Decoy / MDI-QKD',
          subtitle: 'Why mathematically proven BB84 can still be hacked in optical hardware—and how protocols seal each gap',
          tag: 'Deep Trade-Off · Hardware Security',
          fragments: 2,
          takeaway:
            'Weak coherent lasers emit multi-photon pulses vulnerable to Photon-Number-Splitting (cured by Decoy States), while avalanche detectors can be blinded with bright light (cured by Measurement-Device-Independent QKD).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Photon-Number-Splitting (PNS) &amp; Decoy States
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                    Practical QKD uses attenuated lasers emitting Poisson states{' '}
                    <MathFormula tex="P(n) = e^{-\mu}\mu^n/n!" />. When <MathFormula tex="n \ge 2" /> identical photons
                    leave Alice, Eve peels 1 photon off into a quantum memory, lets the other reach Bob, and waits for
                    basis sifting—getting <strong>100% key knowledge at 0% QBER</strong>!
                  </p>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--ok)' }}>
                    <strong>Fix — Decoy-State QKD (Hwang 2003; Lo–Ma–Chen 2005):</strong> Alice randomly varies pulse
                    intensity between signal (<MathFormula tex="\mu \approx 0.5" />) and weak decoys (
                    <MathFormula tex="\nu \approx 0.1" />). Since Eve cannot tell <MathFormula tex="\mu" /> from{' '}
                    <MathFormula tex="\nu" /> inside an <MathFormula tex="n" />-photon Fock state, selective blocking of{' '}
                    <MathFormula tex="n=1" /> triggers an anomalous yield discrepancy!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Detector Blinding &amp; MDI / Twin-Field QKD
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                    Lydersen et al. (<em>Nature Photonics</em>, 2010) proved Eve can shine bright continuous-wave light
                    into Bob’s InGaAs Avalanche Photodiodes (APDs), forcing them out of Geiger single-photon mode into
                    classical linear mode—so Bob clicks <em>only</em> when Eve fires a bright trigger matching her own
                    measurement!
                  </p>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--ok)' }}>
                    <strong>Fix — MDI-QKD &amp; TF-QKD:</strong> Lo–Curty–Qi (2012) moved detectors to an{' '}
                    <em>untrusted</em> central BSM relay (immune to ALL detector side channels!), and{' '}
                    <strong>Twin-Field QKD</strong> (Lucamarini et al. 2018) uses single-photon interference at the relay
                    to beat the PLOB bound (<MathFormula tex="\propto \sqrt{T(L)}" />) past 800+ km of fiber!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Side-channel history is the clearest lesson in applied quantum security: security proofs only protect
                the physical model assumed in the theorem! If your laser emits multi-photon states or your APD responds to
                bright classical triggers outside the qubit subspace, Eve hacks the implementation without breaking
                quantum mechanics.
              </p>
            </>
          ),
          terms: ['Photon-Number-Splitting (PNS) Attack', 'Decoy-State QKD', 'Detector-Blinding Attack'],
          references: [
            {
              label: 'Decoy state quantum key distribution',
              authors: 'Lo, H.-K., Ma, X., & Chen, K.',
              venue: 'Physical Review Letters, 94(23), 230504',
              year: 2005,
            },
            {
              label: 'Hacking commercial quantum cryptography systems by tailored bright illumination',
              authors: 'Lydersen, L. et al.',
              venue: 'Nature Photonics, 4, pp. 686–689',
              year: 2010,
            },
          ],
        },
        {
          id: 'sota-di-qkd-and-metro-networks',
          title: '2024–2026 SOTA: Device-Independent QKD (DI-QKD) & Metro Testbeds',
          subtitle: 'Certifying secret keys from loophole-free Bell tests on untrusted black-box hardware',
          tag: '2024–2026 SOTA · DI-QKD',
          fragments: 1,
          takeaway:
            'Device-Independent QKD (DI-QKD) closes both locality and detection loopholes (η > 82.8% / Eberhard ~66.7%) so observed CHSH S > 2 guarantees secrecy even if the vendor built untrusted hardware.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="QKD Security Assumptions vs. Implementation Complexity Across Generations"
                defaultScale="linear"
                items={[
                  {
                    label: 'Decoy-State BB84 (Commercial)',
                    sublabel: 'Requires trusted calibrated sources + detectors (100+ Mbps metro)',
                    value: 35,
                    displayValue: 'Trust Source + Detector',
                    tone: 'accent',
                  },
                  {
                    label: 'MDI-QKD / Twin-Field QKD',
                    sublabel: 'Untrusted central detectors; >800 km fiber reach',
                    value: 65,
                    displayValue: 'Trust Source Only',
                    tone: 'ok',
                  },
                  {
                    label: 'Device-Independent QKD (DI-QKD)',
                    sublabel: 'Loophole-free CHSH S > 2; trusts only isolation & RNGs',
                    value: 98,
                    displayValue: 'Black-Box Hardware (2022–2026)',
                    tone: 'purple',
                  },
                ]}
                footnote="Higher security autonomy trades off raw key rate: recent trapped-ion (Nadlinger et al. Nature 2022), neutral-atom (Zhang et al. Nature 2022), and photonic DI-QKD experiments achieve positive finite-key rates across meters–kilometers."
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="2024–2026 Metro Quantum Networks & PQC Context">
                  Multi-node metropolitan quantum networks (e.g., Boston/Harvard, QuTech Delft, Hefei, UKQNT) now
                  demonstrate heralded entanglement distribution over deployed telecom dark fiber. Simultaneously, NIST
                  and NCSC guidance emphasizes migrating classical authentication and bulk encryption to{' '}
                  <strong>Post-Quantum Cryptography (PQC: ML-KEM / ML-DSA)</strong> today—reserving QKD for specialized
                  dark-fiber backbone links where physics-based non-retroactive secrecy justifies dedicated optical
                  infrastructure.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why was <strong>DI-QKD</strong> experimentally out of reach until the 2022–2025 milestones? Because if
                more than ~17% of entangled events go undetected, a local hidden-variable simulator can selectively "drop"
                inconvenient rounds (the <em>detection loophole</em>) and fake <MathFormula tex="S &gt; 2" />! Reaching{' '}
                <MathFormula tex="\eta &gt; 82.8\%" /> symmetric efficiency in heralded trapped-ion/neutral-atom cavities
                and high-efficiency SNSPD photonic links finally unlocked true DI-QKD!
              </p>
            </>
          ),
          terms: ['Device-Independent QKD (DI-QKD)', 'CHSH Bell Inequality'],
          references: [
            {
              label: 'Experimental quantum key distribution certified by Bell’s theorem',
              authors: 'Nadlinger, D. P. et al.',
              venue: 'Nature, 607, pp. 682–686',
              year: 2022,
            },
            {
              label: 'A device-independent quantum key distribution system for distant users',
              authors: 'Zhang, W. et al.',
              venue: 'Nature, 607, pp. 687–691',
              year: 2022,
            },
          ],
        },
        {
          id: 'staff-qber-threshold-finite-key-sizing',
          title: 'Staff QKD Engineering: 11% Shor–Preskill Threshold & Finite-Key Sizing',
          subtitle: 'Sizing privacy-amplification block length N and error-correction leakage under ε_sec = 10⁻¹⁰ composable security',
          tag: 'Staff App · Finite-Key Budgeting',
          fragments: 1,
          takeaway:
            'Asymptotic Shor–Preskill breaks at QBER = 11% (1 − 2H₂(0.11) = 0); finite-key deployments must collect N ≥ 10⁶–10⁸ sifted bits so statistical fluctuation penalties do not wipe out extractable secret keys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Composable Finite-Key BB84 Secret Key Rate Calculator"
                filename="finite_key_qkd_budget.py"
                language="python"
                code={QKD_FINITE_KEY_PYTHON}
                steps={[
                  {
                    title: '1. Enforce Shor–Preskill 11% QBER Cutoff',
                    lines: [10, 11],
                    tag: 'Asymptotic Wall',
                    explanation:
                      'Since 1 − 2·H₂(0.11002) = 0, any channel QBER ≥ 11% leaves Eve with more information than error correction and privacy amplification can separate.',
                  },
                  {
                    title: '2. Penalize Finite Sample Variance (Δ_stat)',
                    lines: [12, 13, 14],
                    tag: 'Finite-Key Margin',
                    explanation:
                      'Estimating QBER from a finite sample introduces uncertainty δ ∝ √(log(2/ε_sec)/N). At N = 10⁴ and ε_sec = 10⁻¹⁰, δ ≈ 3.4% pushes effective phase error from 6% past 12%—yielding 0 bits!',
                  },
                  {
                    title: '3. Subtract EC Leakage & Privacy Amplification Hash',
                    lines: [15, 16, 17, 18],
                    tag: 'Composable Bound',
                    explanation:
                      'Real LDPC/Cascade reconciliation leaks f_ec ≈ 1.10–1.16 × H₂(QBER) bits; collecting N = 10⁷ sifted bits recovers ~4.5M secret bits cleanly.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Production QKD Ops Checklist">
                  Monitor <strong>QBER</strong>, <strong>sifted bit rate</strong>, and <strong>decoy yield ratios</strong>{' '}
                  (<MathFormula tex="Y_\mu / Y_\nu" />) continuously. A sudden QBER spike flags fiber tampering or clock
                  desync, while an anomalous single-photon vs. multi-photon yield drift flags PNS or detector blinding!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how real-world engineering tolerances stack together on top of the clean textbook theorem:
                practical classical error-correction codes (such as LDPC or Cascade reconciliation) leak roughly{' '}
                <MathFormula tex="f_{\text{EC}} \approx 1.10\text{–}1.16" /> times the Shannon limit{' '}
                <MathFormula tex="H_2(\text{QBER})" />, and finite-key statistical fluctuation penalties{' '}
                <MathFormula tex="\Delta_{\text{stat}} \propto \sqrt{\log(2/\epsilon_{\text{sec}})/N}" /> push the
                effective phase error even higher.
              </p>
              <p>
                As a result, live metro QKD links drop from the asymptotic <MathFormula tex="11\%" /> Shor–Preskill
                cutoff down to a practical operating ceiling near <MathFormula tex="6\%\text{–}8\%" /> QBER—making
                long block lengths (<MathFormula tex="N \ge 10^6\text{–}10^8" /> sifted bits) mandatory for composable
                security!
              </p>
            </>
          ),
          terms: ['Shor–Preskill 11% Threshold', 'Quantum Bit Error Rate (QBER)', 'Decoy-State QKD'],
        },
        {
          id: 'bell-nonlocality-qkd-interactive-lab',
          title: 'Interactive Lab: CHSH Tsirelson, BB84 Sifting, Decoy PNS & Finite-Key QBER',
          subtitle: 'Predict–Observe–Explain (POE) Lab exploring Bell nonlocality, eavesdropping QBER, fiber attenuation, and finite-key security cliffs',
          tag: 'Interactive Lab · Chapter 8',
          fragments: 0,
          takeaway:
            'Explore how θ = 22.5° hits Tsirelson’s 2√2 ceiling, how Eve’s intercept-resend injects 25% QBER, how Decoy States expose PNS, and why small N blocks kill finite-key extractable bits.',
          visual: <BellNonlocalityQkdLab />,
          notes: (
            <>
              <p>
                Walk through all four presets in order so every security claim in Chapter 8 becomes quantitative:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (CHSH Nonlocality):</strong> Rotate Bob’s analyzer angle toward{' '}
                  <MathFormula tex="\theta = 22.5^\circ" /> to watch <MathFormula tex="|S|" /> cross the classical
                  ceiling <MathFormula tex="2.0" /> and peak at Tsirelson’s <MathFormula tex="2\sqrt{2} \approx 2.828" />.
                </li>
                <li>
                  <strong>Preset 2 (BB84 Intercept–Resend):</strong> Toggle Eve ON to observe her basis-guess errors
                  inject <MathFormula tex="25\%" /> QBER into sifted bits.
                </li>
                <li>
                  <strong>Preset 3 (Decoy-State PNS):</strong> At <MathFormula tex="L = 120\text{ km}" /> and{' '}
                  <MathFormula tex="\mu = 1.5" />, toggle Decoy-State ON/OFF to see how weak intensity probes expose
                  multi-photon photon-number splitting.
                </li>
                <li>
                  <strong>Preset 4 (Finite-Key Cliff):</strong> Compare <MathFormula tex="N = 10^4" /> (zero extractable
                  secret bits!) against <MathFormula tex="N = 10^7" /> sifted bits.
                </li>
              </ul>
            </>
          ),
          terms: ['CHSH Bell Inequality', 'Tsirelson Bound (2√2)', 'BB84 Protocol', 'Decoy-State QKD'],
        },
        {
          id: 'check-side-channels-and-finite-key',
          title: 'Diagnostic Check: Side-Channel Defenses & Finite-Key Sizing',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Decoy states defeat PNS on weak coherent lasers, MDI-QKD eliminates detector-blinding side channels, and DI-QKD certifies security via loophole-free Bell tests without trusting hardware.',
          visual: (
            <CheckQuestion
              scenario="A bank deploys QKD over 60 km of telecom fiber using weak coherent laser pulses (μ = 0.5) and commercial InGaAs avalanche detectors, but wants immunity against BOTH Photon-Number-Splitting (PNS) and bright-light detector-blinding attacks."
              prompt="Which protocol upgrade directly eliminates detector-blinding side channels while preserving protection against PNS?"
              options={[
                {
                  id: 'a',
                  label: 'Increase mean photon number from μ = 0.5 to μ = 5.0 so detector signals overwhelm Eve',
                  detail: 'Higher μ makes PNS vastly easier by raising multi-photon pulse probability above 95%.',
                },
                {
                  id: 'b',
                  label: 'Replace classical authentication with a classical EDFA optical amplifier at 30 km',
                  detail: 'EDFAs break single-photon QKD via spontaneous emission noise and never defend detectors.',
                },
                {
                  id: 'c',
                  label: 'Operate at QBER = 15% with N = 1,000 sifted bits to hide detector clicks',
                  detail: '15% exceeds the 11% Shor–Preskill threshold and yields 0 secret bits.',
                },
                {
                  id: 'd',
                  label: 'Upgrade to Decoy-State Measurement-Device-Independent QKD (MDI-QKD) — or loophole-free DI-QKD — moving detectors to an untrusted relay',
                  detail: 'Correct: Decoy states thwart PNS on Alice/Bob’s sources while MDI-QKD removes all detector trust by having both parties send pulses to an untrusted central Bell-state analyzer.',
                },
              ]}
              correctId="d"
              explanation="Decoy-state intensity modulation defeats PNS attacks on weak coherent lasers, while Measurement-Device-Independent QKD (MDI-QKD) makes the entire measurement unit untrusted—so even if Eve blinds or controls the central APDs, she learns zero key bits without corrupting correlations. Loophole-free DI-QKD goes one step further by certifying untrusted sources AND detectors via Bell S > 2."
            />
          ),
          notes: (
            <>
              <p>
                Look at the clean defense-in-depth ladder for real-world QKD deployments: <strong>Decoy States</strong>{' '}
                seal the <em>source</em> weakness (multi-photon laser pulses susceptible to PNS splitting), while{' '}
                <strong>Measurement-Device-Independent QKD (MDI-QKD)</strong> seals the <em>detector</em> weakness
                (moving Avalanche Photodiodes to an untrusted central Bell-state analyzer so blinding attacks yield zero
                key leakage). Loophole-free <strong>Device-Independent QKD (DI-QKD)</strong> removes trust from both
                sides by certifying <MathFormula tex="S &gt; 2" /> live.
              </p>
              <p>
                With Quantum Information Theory and QKD complete, Chapter 9 shifts to today’s Noisy Intermediate-Scale
                Quantum (NISQ) variational algorithms and physical hardware modalities—before Chapter 10 closes the
                10-chapter course with rigorous Quantum Complexity Theory!
              </p>
            </>
          ),
          terms: ['Decoy-State QKD', 'Detector-Blinding Attack', 'Device-Independent QKD (DI-QKD)'],
        },
      ],
    },
  ],
};
