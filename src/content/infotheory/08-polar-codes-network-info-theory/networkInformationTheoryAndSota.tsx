import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { PolarNetworkItLab } from './labs/PolarNetworkItLab';

function NetworkRegionsSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Slepian-Wolf distributed lossless compression rate region and Multiple-Access Channel MAC capacity pentagon with Successive Interference Cancellation corner points"
    >
      {/* Left: Slepian-Wolf */}
      <rect x="14" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        A. Slepian–Wolf Region (Distributed Source Coding)
      </text>
      <text x="30" y="47" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Encoders never talk, yet R₁ + R₂ hits joint entropy H(X,Y)!
      </text>

      <line x1="66" y1="168" x2="366" y2="168" stroke="var(--text-muted)" strokeWidth="1.4" />
      <line x1="66" y1="168" x2="66" y2="58" stroke="var(--text-muted)" strokeWidth="1.4" />
      <text x="366" y="182" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">R₁</text>
      <text x="58" y="66" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">R₂</text>

      {/* Achievable region */}
      <polygon points="154,60 356,60 356,136 244,136 154,84" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="244" cy="136" r="4.5" fill="var(--ok)" />
      <text x="252" y="148" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        (H(X), H(Y|X))
      </text>
      <circle cx="154" cy="84" r="4.5" fill="var(--ok)" />
      <text x="162" y="80" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        (H(X|Y), H(Y))
      </text>
      <text x="262" y="102" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        R₁ + R₂ ≥ H(X, Y)
      </text>

      {/* Right: MAC Pentagon */}
      <rect x="418" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        B. Multiple-Access Channel (MAC) Capacity Pentagon
      </text>
      <text x="434" y="47" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Two transmitters → 1 receiver; corners via SIC decoding!
      </text>

      <line x1="470" y1="168" x2="770" y2="168" stroke="var(--text-muted)" strokeWidth="1.4" />
      <line x1="470" y1="168" x2="470" y2="58" stroke="var(--text-muted)" strokeWidth="1.4" />
      <text x="770" y="182" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">R₁</text>
      <text x="462" y="66" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">R₂</text>

      <polygon points="470,168 470,74 568,74 686,128 686,168" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <line x1="470" y1="74" x2="686" y2="168" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 2" />
      <circle cx="568" cy="74" r="4.5" fill="var(--accent)" />
      <text x="576" y="72" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        (I(X₁;Y), I(X₂;Y|X₁))
      </text>
      <circle cx="686" cy="128" r="4.5" fill="var(--accent)" />
      <text x="614" y="144" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        (I(X₁;Y|X₂), I(X₂;Y))
      </text>
      <text x="620" y="102" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sum ≤ I(X₁,X₂;Y)
      </text>
    </svg>
  );
}

export const networkInformationTheoryAndSotaTopic: Topic = {
  id: 'network-information-theory-and-sota',
  number: '7.2',
  title: 'Network Information Theory, Distributed Coding & 6G / ML SOTA',
  summary:
    'Master Slepian–Wolf distributed lossless compression, Wyner–Ziv lossy side-information coding, Multiple-Access Channel (MAC) pentagons with SIC, Broadcast/Relay Cut-Set bounds, Costa’s Dirty-Paper Coding, 2024–2026 5G-Advanced/6G PACE Polar & Wyner–Ziv distributed ML compression, and PolarNetworkItLab.',
  status: 'ready',
  sections: [
    {
      id: 'slepian-wolf-wyner-ziv-mac-relay-dpc',
      number: '7.2.1',
      title: 'Slepian–Wolf, Wyner–Ziv, Multiple-Access Channels, Cut-Set Bounds & Dirty-Paper Coding',
      depth: 'mechanism',
      summary:
        'Unify multi-user source and channel bounds: Slepian–Wolf syndrome binning, Wyner–Ziv side-information rate-distortion, MAC capacity pentagon with Successive Interference Cancellation (SIC), Broadcast/Relay Cut-Set bounds, and Costa’s Dirty-Paper Coding.',
      prerequisites: [
        'Chapter 2 (infotheory-01-entropy: Joint & Conditional Entropy + Chain Rules)',
        'Chapter 6 (infotheory-03-channel-fec: Shannon Channel Capacity)',
      ],
      terms: [
        'Slepian–Wolf Theorem',
        'Wyner–Ziv Coding',
        'Multiple-Access Channel (MAC)',
        'Successive Interference Cancellation (SIC)',
        'Cut-Set Bound',
        'Dirty-Paper Coding (DPC)',
      ],
      slides: [
        {
          id: 'slepian-wolf-and-wyner-ziv',
          title: 'Distributed Source Coding: Slepian–Wolf Lossless & Wyner–Ziv Lossy Side-Info',
          subtitle: 'Why separate encoders need ZERO inter-node communication to hit joint entropy H(X, Y)',
          tag: 'Mechanism · Distributed Sources',
          fragments: 2,
          takeaway:
            'Slepian–Wolf proves separate encoders observing correlated (X, Y) achieve total rate R₁+R₂ = H(X,Y) via random/syndrome binning; Wyner–Ziv extends this to lossy compression with decoder-only side info Y—hitting zero rate penalty for Gaussian MSE!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <NetworkRegionsSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.85rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Slepian–Wolf (1973) Lossless Bounds
                    </div>
                    <MathFormula tex="R_1 \ge H(X\mid Y),\quad R_2 \ge H(Y\mid X),\quad R_1+R_2 \ge H(X,Y)" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Encoder 1 sees only <MathFormula tex="X" />; Encoder 2 sees only <MathFormula tex="Y" />. Yet by
                      binning typical sequences into <MathFormula tex="2^{nR_i}" /> hash/syndrome buckets (implemented
                      practically via <strong>LDPC or Polar syndromes</strong>!), the joint decoder resolves ambiguities
                      whenever <MathFormula tex="R_1 + R_2 \ge H(X, Y)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Wyner–Ziv (1976) Lossy Side-Info
                    </div>
                    <MathFormula tex="R_{\mathrm{WZ}}(D) = \min_{p(u\mid x):\,\mathbb{E}[d(X,\hat{x}(U,Y))]\le D} \bigl[I(X; U) - I(Y; U)\bigr]" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Encoder compresses <MathFormula tex="X" /> to distortion <MathFormula tex="D" /> without seeing{' '}
                      <MathFormula tex="Y" /> available at the decoder. Quantizing <MathFormula tex="X \to U" /> and
                      binning <MathFormula tex="U" /> against <MathFormula tex="Y" /> saves{' '}
                      <MathFormula tex="I(Y; U)" /> bits—and for jointly Gaussian <MathFormula tex="(X,Y)" /> with MSE,{' '}
                      <MathFormula tex="R_{\mathrm{WZ}}(D) = R_{X\mid Y}(D)" /> (zero loss vs. encoder knowing{' '}
                      <MathFormula tex="Y" />)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Wyner–Ziv</strong> splits into two clean steps: (1) lossy quantization{' '}
                <MathFormula tex="X \to U" /> (rate <MathFormula tex="I(X;U)" />), followed by (2) Slepian–Wolf binning
                of <MathFormula tex="U" /> using decoder side information <MathFormula tex="Y" /> (subtracting{' '}
                <MathFormula tex="I(Y;U)" />)! That is why practical Wyner–Ziv codecs combine nested lattice quantization
                with Polar or LDPC syndrome binning.
              </p>
            </>
          ),
          terms: ['Slepian–Wolf Theorem', 'Wyner–Ziv Coding'],
          references: [
            {
              label: 'Noiseless Coding of Correlated Information Sources',
              authors: 'Slepian, D. & Wolf, J. K.',
              venue: 'IEEE Transactions on Information Theory, 19(4), pp. 471–480',
              year: 1973,
            },
            {
              label: 'The Rate-Distortion Function for Source Coding with Side Information at the Decoder',
              authors: 'Wyner, A. D. & Ziv, J.',
              venue: 'IEEE Transactions on Information Theory, 22(1), pp. 1–10',
              year: 1976,
            },
          ],
        },
        {
          id: 'mac-broadcast-relay-dpc',
          title: 'MAC Capacity Pentagon, Broadcast/Relay Cut-Set Bounds & Dirty-Paper Coding',
          subtitle: 'Beating orthogonal TDMA with Successive Interference Cancellation (SIC) and canceling known transmitter interference',
          tag: 'Mechanism · Multi-User Channels',
          fragments: 3,
          takeaway:
            'MAC corners achieve sum-rate I(X₁,X₂;Y) via Successive Interference Cancellation (SIC); Cut-Set bounds limit arbitrary relay networks; and Costa’s Dirty-Paper Coding achieves full interference-free capacity ½ log₂(1 + P/N) when interference S is known at the transmitter.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Multiple-Access Channel (MAC)
                  </div>
                  <MathFormula tex="R_1 \le I(X_1;Y\mid X_2),\; R_2 \le I(X_2;Y\mid X_1),\; R_1+R_2 \le I(X_1,X_2;Y)" display />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Two transmitters share one receiver. Rather than splitting bandwidth into orthogonal TDMA/FDMA
                    slices, <strong>Successive Interference Cancellation (SIC)</strong> decodes User 1 treating User 2
                    as noise (<MathFormula tex="I(X_1;Y)" />), subtracts <MathFormula tex="X_1" />, and decodes User 2
                    cleanly (<MathFormula tex="I(X_2;Y\mid X_1)" />)—hitting the pentagon corners!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Broadcast &amp; Relay Cut-Set Bound
                  </div>
                  <MathFormula tex="\sum_{i \in S,\, j \in S^c} R_{ij} \;\le\; I(X_S;\, Y_{S^c} \mid X_{S^c})" display />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    For any multi-hop network cut separating sources <MathFormula tex="S" /> from sinks{' '}
                    <MathFormula tex="S^c" />, max information flow cannot exceed the conditional mutual information
                    across the cut (assuming nodes in <MathFormula tex="S" /> cooperate). Meanwhile, degraded{' '}
                    <strong>Broadcast Channels</strong> use <em>superposition coding + SIC</em> at the stronger receiver!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. Dirty-Paper Coding (Costa, 1983)
                  </div>
                  <MathFormula tex="Y = X + S + Z \implies C_{\mathrm{DPC}} = \frac{1}{2}\log_2\!\left(1 + \frac{P}{N}\right)" display />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    If Gaussian interference <MathFormula tex="S" /> is known <em>non-causally</em> to the transmitter
                    (not the receiver!), writing against <MathFormula tex="S" /> with auxiliary{' '}
                    <MathFormula tex="U = X + \alpha S" /> (<MathFormula tex="\alpha = \frac{P}{P+N}" />) achieves the{' '}
                    <strong>exact same capacity</strong> as if <MathFormula tex="S = 0" />—powering Multi-User MIMO
                    downlink precoding!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did Max Costa name it <strong>Writing on Dirty Paper</strong>? Imagine writing a message on a sheet
                of dirty paper (where dirt <MathFormula tex="S" /> is visible to the writer before printing, though the
                reader cannot distinguish original dirt from ink). Instead of wasting ink power trying to erase the dirt{' '}
                <MathFormula tex="S" />, you align your codebook lattice relative to <MathFormula tex="S" /> via{' '}
                <MathFormula tex="\alpha = P/(P+N)" /> and recover 100% of the clean-paper capacity!
              </p>
              <Callout kind="invariant" title="Network Coding vs. Routing Cut-Set">
                While single-unicast flow hits the max-flow min-cut theorem via routing, multi-user multicast and wireless
                interference require <em>coding across packets/users</em> (Slepian–Wolf binning, SIC, superposition, and
                Dirty-Paper precoding) to saturate the information-theoretic Cut-Set bound!
              </Callout>
            </>
          ),
          terms: [
            'Multiple-Access Channel (MAC)',
            'Successive Interference Cancellation (SIC)',
            'Cut-Set Bound',
            'Dirty-Paper Coding (DPC)',
          ],
          references: [
            {
              label: 'Writing on Dirty Paper',
              authors: 'Costa, M. H. M.',
              venue: 'IEEE Transactions on Information Theory, 29(3), pp. 439–441',
              year: 1983,
            },
            {
              label: 'Network Information Theory',
              authors: 'El Gamal, A. & Kim, Y.-H.',
              venue: 'Cambridge University Press',
              year: 2011,
            },
          ],
        },
        {
          id: 'check-network-it',
          title: 'Diagnostic Check: Slepian–Wolf, Wyner–Ziv, MAC SIC & Dirty-Paper Coding',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Slepian–Wolf achieves joint entropy H(X,Y) without encoder coordination; MAC SIC achieves sum-rate I(X₁,X₂;Y) at pentagon corners; and Costa’s Dirty-Paper Coding completely cancels transmitter-known interference.',
          visual: (
            <CheckQuestion
              scenario="A multi-user wireless telemetry cluster has two sensors sharing a Gaussian MAC (SNRs S₁ = 7, S₂ = 3) AND two isolated edge loggers observing correlated sources (H(X) = 1.0 b, H(Y) = 1.0 b, H(X|Y) = H(Y|X) = 0.4 b). Meanwhile, a base station transmits Y = X + S + Z knowing interference S non-causally."
              prompt="Which statement accurately describes the information-theoretic limits of all three links?"
              options={[
                {
                  id: 'a',
                  label: 'MAC sum-rate is ½ log₂(1+7) + ½ log₂(1+3) = 2.5 b/use; Slepian–Wolf requires 2.0 b total; Dirty-Paper Coding suffers SNR penalty P/(N+Var(S))',
                  detail: 'Interference in MAC caps sum-rate at ½ log₂(1 + 7 + 3); Slepian–Wolf hits 1.4 b; DPC suffers ZERO capacity loss from Var(S).',
                },
                {
                  id: 'b',
                  label: 'Slepian–Wolf requires X and Y encoders to exchange side-information before binning, while MAC SIC can only reach 50/50 TDMA rates',
                  detail: 'Slepian–Wolf encoders NEVER communicate with each other, and SIC strictly beats unpooled TDMA at the pentagon corners.',
                },
                {
                  id: 'c',
                  label: 'In Wyner–Ziv, encoder-blind lossy compression always costs 2× more bitrate than encoder-aware coding even for jointly Gaussian sources',
                  detail: 'Remarkably, for jointly Gaussian (X,Y) under MSE distortion, Wyner–Ziv achieves R_WZ(D) = R_{X|Y}(D) with ZERO rate loss!',
                },
                {
                  id: 'd',
                  label: 'MAC sum-rate reaches ½ log₂(1 + 7 + 3) ≈ 1.73 b/use via SIC; Slepian–Wolf hits H(X,Y) = 1.4 b total without inter-logger sync; and DPC achieves full ½ log₂(1 + P/N) independent of S',
                  detail: 'H(X,Y) = H(X) + H(Y|X) = 1.0 + 0.4 = 1.4 b; Gaussian MAC sum-rate is ½ log₂(1+S₁+S₂); Costa DPC cancels known S completely.',
                },
              ]}
              correctId="d"
              explanation="Check each bound: (1) Slepian–Wolf needs R₁ + R₂ ≥ H(X,Y) = H(X) + H(Y|X) = 1.0 + 0.4 = 1.4 bits without inter-encoder communication; (2) Gaussian MAC sum-capacity is ½ log₂(1 + S₁ + S₂) = ½ log₂(11) ≈ 1.73 bits/use via SIC corner points; (3) Costa’s Dirty-Paper Coding achieves ½ log₂(1 + P/N) regardless of the variance of transmitter-known interference S!"
            />
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Polar codes</strong> also solve Slepian–Wolf, Wyner–Ziv, and Wiretap secrecy! Because
                Polar matrices align correlated sources onto polarized channels, the exact same Arıkan kernel{' '}
                <MathFormula tex="G_N" /> constructs explicit capacity-achieving Slepian–Wolf and Wyner–Ziv codes in{' '}
                <MathFormula tex="O(N\log N)" /> time!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: '6g-pace-polar-wyner-ziv-telemetry-lab',
      number: '7.2.2',
      title: '2024–2026 SOTA: 6G PACE Polar Codes, Wyner–Ziv ML Compression & Interactive Lab',
      depth: 'sota',
      summary:
        'Explore 2024–2026 5G-Advanced/6G PAC & PACE short-block Polar codes approaching finite-blocklength bounds, distributed gradient/telemetry compression via Wyner–Ziv quantization, step-by-step 4-bit SC tree tracing, and PolarNetworkItLab.',
      prerequisites: [
        'Section 7.1.2 (CA-SCL Polar Decoding & Short-Block Rate Loss)',
        'Section 7.2.1 (Slepian–Wolf & Wyner–Ziv Distributed Coding)',
      ],
      terms: [
        'Polarization-Adjusted Convolutional (PAC) Codes',
        'PACE Short-Block Polar Codes',
        'Finite-Blocklength Dispersion Bound',
        'Distributed Wyner–Ziv Quantization',
        'Predict–Observe–Explain (POE)',
      ],
      slides: [
        {
          id: 'sota-6g-pace-and-wyner-ziv-ml',
          title: '2024–2026 SOTA: 6G PACE / PAC Polar & Distributed Wyner–Ziv ML Compression',
          subtitle: 'Closing Polyanskiy–Poor–Verdú short-block gaps at N = 64–256 and compressing distributed gradients/telemetry with side info',
          tag: 'SOTA · 2024–2026 6G & Distributed AI',
          fragments: 2,
          takeaway:
            'Pre-transforming Polar codes with convolutional/parity checks (Arıkan PAC & 2024–2026 6G PACE designs) approaches the finite-blocklength random-coding bound at N=64–256, while Wyner–Ziv lattice quantization + syndrome binning compresses correlated ML gradients and edge telemetry without worker synchronization.',
          visual: (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.85rem',
              }}
            >
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. 5G-Advanced / 6G PAC &amp; PACE Short-Block Polar
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    At ultra-short <strong>URLLC</strong> blocks (<MathFormula tex="N = 64\text{–}256" />), plain 5G
                    CA-SCL pays CRC overhead and suboptimal minimum distance. Arıkan’s{' '}
                    <strong>Polarization-Adjusted Convolutional (PAC)</strong> codes—and 2024–2026 6G{' '}
                    <strong>Parity-Check / Convolutional Pre-transformed (PACE)</strong> Polar designs—apply a rate-1
                    convolutional + parity pre-transform <em>before</em> <MathFormula tex="G_N" /> paired with list/Fano
                    decoding, sculpting the codeword weight spectrum to track the{' '}
                    <strong>Polyanskiy–Poor–Verdú (PPV)</strong> finite-blocklength bound within ~0.2 dB!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Distributed Gradients &amp; Telemetry via Wyner–Ziv
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    In Federated Learning, multi-camera perception, and distributed observability, edge workers produce
                    updates <MathFormula tex="X_t" /> strongly correlated with server-held prior step{' '}
                    <MathFormula tex="Y = X_{t-1}" /> or neighbor sensors—without workers seeing each other’s state.
                    Nested-lattice <strong>Wyner–Ziv quantization</strong> + modulo/syndrome binning compresses{' '}
                    <MathFormula tex="X_t" /> down toward <MathFormula tex="R_{X\mid Y}(D)" />, cutting uplink bytes by
                    2–4× with bounded MSE!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>pre-transformation</strong> in PAC / PACE works so well! Plain Polar codes have a
                relatively large number of minimum-weight codewords at <MathFormula tex="N = 128" />, which hurts ML
                performance unless a 11-bit CRC burns 17% of a 64-bit payload. A rate-1 convolutional/parity
                pre-transform couples frozen and active positions dynamically without spending extra CRC bits—boosting
                minimum Hamming distance <MathFormula tex="d_{\min}" /> while keeping <MathFormula tex="O(N\log N)" />{' '}
                SC-List structure!
              </p>
            </>
          ),
          terms: [
            'Polarization-Adjusted Convolutional (PAC) Codes',
            'PACE Short-Block Polar Codes',
            'Finite-Blocklength Dispersion Bound',
            'Distributed Wyner–Ziv Quantization',
          ],
          references: [
            {
              label: 'From Sequential Decoding to Channel Polarization and Back Again (PAC Codes)',
              authors: 'Arıkan, E.',
              venue: 'arXiv:1908.09594',
              year: 2019,
            },
            {
              label: 'Channel Coding Rate in the Finite Blocklength Regime',
              authors: 'Polyanskiy, Y., Poor, H. V. & Verdú, S.',
              venue: 'IEEE Transactions on Information Theory, 56(5), pp. 2307–2359',
              year: 2010,
            },
            {
              label: 'Parity-Check Pre-Transformed Polar Codes & 6G Short-Block Enhancements',
              authors: 'Rowshan, M., Qiu, M., Xie, Y., Gu, X. & Yuan, J.',
              venue: 'IEEE Communications Surveys & Tutorials (Channel Coding Toward 6G)',
              year: 2024,
            },
          ],
        },
        {
          id: 'trace-4bit-polar-sc-state',
          title: 'Production Trace: 4-Bit Arıkan Polarization SC Decoding & Distributed Log Sizing',
          subtitle: 'Step-by-step state trace of N = 4 BEC(0.5) / LLR Successive Cancellation with frozen bits u₁=u₂=0',
          tag: 'Production · Stage 6 Trace',
          fragments: 0,
          takeaway:
            'Tracing N=4 SC decoding shows exactly how freezing noisy leaves u₁=u₂=0 feeds clean partial sums into g-nodes, rescuing u₃ and u₄ even when one channel wire is weak or erased.',
          visual: (
            <StateTrace
              title="4-Bit Polar SC Decode Trace: True u = [0, 0, 1, 0], Frozen = [1, 1, 0, 0], Noisy Channel LLRs [+0.4, +3.0, −3.2, +2.8]"
              columns={['Node / Register', 'State Value', 'Trace Update']}
              steps={[
                {
                  label: 'Init Channel LLRs',
                  status: 'normal',
                  summary:
                    'Encoded x = u·G₄ = [1, 0, 1, 0] (+1/+3, −3.2, +2.8). Notice wire y₀ has weak wrong-sign LLR = +0.4!',
                  state: {
                    'Channel LLRs [L0..L3]': '[+0.4, +3.0, -3.2, +2.8]',
                    'Frozen Mask [u1..u4]': '[F, F, Info, Info]',
                    'l_minus [f(0,2), f(1,3)]': '[-0.4, +2.8]',
                    'Decoded u_hat': '[?, ?, ?, ?]',
                  },
                },
                {
                  label: 'Freeze u₁ = 0',
                  status: 'normal',
                  summary:
                    'L(u₁) = f(-0.4, +2.8) = -0.4 looks slightly negative, yet u₁ is FROZEN (W⁻⁻) so decoder clamps û₁ = 0.',
                  state: {
                    'Channel LLRs [L0..L3]': '[+0.4, +3.0, -3.2, +2.8]',
                    'Frozen Mask [u1..u4]': '[F, F, Info, Info]',
                    'l_minus [f(0,2), f(1,3)]': '[-0.4, +2.8]',
                    'Decoded u_hat': '[0, ?, ?, ?]',
                  },
                },
                {
                  label: 'Freeze u₂ = 0 & Partial Sums',
                  status: 'normal',
                  summary:
                    'u₂ is also frozen to 0. Propagate partial sums (s₀ = u₁⊕u₂ = 0, s₁ = u₂ = 0) into right W⁺ branch!',
                  state: {
                    'Channel LLRs [L0..L3]': '[+0.4, +3.0, -3.2, +2.8]',
                    'l_plus [g(0,2,0), g(1,3,0)]': '[-2.8, +5.8]',
                    'L(u3) = f(-2.8, +5.8)': '-2.8 (Strong bit 1!)',
                    'Decoded u_hat': '[0, 0, ?, ?]',
                  },
                },
                {
                  label: 'Decode u₃=1 & u₄=0',
                  status: 'ok',
                  summary:
                    'Strong L(u₃) = -2.8 decides û₃ = 1; g(-2.8, +5.8, û₃=1) = +2.8 + 5.8 = +8.6 decides û₄ = 0 cleanly!',
                  state: {
                    'Channel LLRs [L0..L3]': '[+0.4, +3.0, -3.2, +2.8]',
                    'l_plus [g(0,2,0), g(1,3,0)]': '[-2.8, +5.8]',
                    'L(u4) = g(-2.8, +5.8, 1)': '+8.6 (Ultra-clean bit 0!)',
                    'Decoded u_hat': '[0, 0, 1, 0] (EXACT MATCH!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Look at Step 4: even though wire <code>0</code> arrived with wrong-sign noisy LLR <code>+0.4</code>,{' '}
                <MathFormula tex="u_4" /> finished with massive confidence <code>+8.6</code> because{' '}
                <MathFormula tex="W^{++}" /> coherently added energy across all four physical wires! Meanwhile, when
                sizing distributed log compression in production, check conditional entropy{' '}
                <MathFormula tex="H(X \mid Y)" /> across Availability Zones: if two regions share 80% overlapping
                events, Slepian–Wolf syndrome binning saves bandwidth without cross-AZ coordination traffic.
              </p>
            </>
          ),
          terms: ['Successive Cancellation (SC)', 'Channel Polarization'],
        },
        {
          id: 'polar-network-it-interactive-lab',
          title: 'Interactive Lab: Polar Polarization Tree, CA-SCL, Slepian–Wolf & MAC SIC',
          subtitle: 'Predict–Observe–Explain (POE) with live BEC ε and inter-AZ disagreement sliders',
          tag: 'Interactive Lab · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Polarization preserves total capacity while splitting wires into frozen and clean leaves; CA-SCL wins short blocks while QC-LDPC wins long blocks; and Slepian–Wolf & MAC SIC hit joint network limits without wasteful coordination.',
          visual: <PolarNetworkItLab />,
          notes: (
            <>
              <p>
                Work through all four presets using the Step-0 <strong>Predict–Observe–Explain (POE)</strong> workflow:
              </p>
              <ol>
                <li>
                  <strong>4-Bit Polarization Tree:</strong> Slide <MathFormula tex="\epsilon" /> from{' '}
                  <MathFormula tex="0.10 \to 0.90" /> and verify <MathFormula tex="\sum I_4 = 4(1-\epsilon)" /> holds
                  identically at every value!
                </li>
                <li>
                  <strong>CA-SCL vs. LDPC Short Block:</strong> Compare <MathFormula tex="N=128" /> control-channel BLER
                  and serial vs. parallel silicon architecture.
                </li>
                <li>
                  <strong>Slepian–Wolf Compression:</strong> Drag <MathFormula tex="p_{\text{diff}}" /> to inspect how
                  syndrome binning achieves <MathFormula tex="H(X, Y)" /> without inter-AZ communication.
                </li>
                <li>
                  <strong>MAC Pentagon &amp; SIC:</strong> See how Successive Interference Cancellation reaches corner{' '}
                  <MathFormula tex="(0.404, 1.000)" /> and beats unpooled 50/50 TDMA by 40.4%.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Channel Polarization',
            'Slepian–Wolf Theorem',
            'Multiple-Access Channel (MAC)',
          ],
        },
        {
          id: 'check-6g-pace-wyner-ziv',
          title: 'Diagnostic Check: 6G PACE Polar Codes & Distributed Wyner–Ziv Compression',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'PACE/PAC pre-transformation improves short-block Polar minimum weight distance toward the Polyanskiy–Poor–Verdú bound, while Wyner–Ziv quantization + syndrome binning compresses worker streams using server-side prior state.',
          visual: (
            <CheckQuestion
              scenario="A 6G URLLC control link needs 10⁻⁵ BLER at blocklength N = 128 bits, while a fleet of edge IoT nodes streams correlated quantized sensor vectors X_t to a base station that already holds previous-frame estimates Y = X_{t−1} (nodes cannot communicate with the base station’s prior buffer or with each other)."
              prompt="Which pair of modern techniques matches the information-theoretic structure of these two requirements?"
              options={[
                {
                  id: 'a',
                  label: 'Use long-block QC-LDPC at N = 128 to avoid CRC overhead, and force edge nodes to broadcast full raw floats so the server can compute Y',
                  detail: 'Short N=128 LDPC graphs suffer trapping-set error floors, and broadcasting raw floats wastes uplink bandwidth.',
                },
                {
                  id: 'b',
                  label: 'Freeze 100% of bits in Polar encoding to eliminate errors, and apply Forward-KL Slepian–Wolf without quantization',
                  detail: 'Freezing 100% of bits yields 0 data rate, and continuous vectors require lossy Wyner–Ziv quantization before binning.',
                },
                {
                  id: 'c',
                  label: 'Use PAC/PACE pre-transformed Polar codes (convolutional/parity pre-transform + list decoding) at N = 128 toward the PPV bound, and Wyner–Ziv nested-lattice quantization + syndrome binning at the edge nodes',
                  detail: 'Pre-transformation fixes short-block weight spectra near the PPV finite-blocklength bound, and Wyner–Ziv uses decoder-only side info Y = X_{t−1}.',
                },
                {
                  id: 'd',
                  label: 'Use Costa’s Dirty-Paper Coding at the edge sensors (since the base station holds Y) and plain SC Polar (L=1) on the 128-bit link',
                  detail: 'Dirty-Paper Coding requires interference S to be known at the TRANSMITTER, whereas Wyner–Ziv handles side-info known only at the DECODER.',
                },
              ]}
              correctId="c"
              explanation="Notice the exact duality: when side information Y is known ONLY at the decoder (server), the edge sensors use Wyner–Ziv lossy quantization + syndrome binning to achieve R_WZ(D) without synchronizing with the server’s buffer! (In contrast, Dirty-Paper Coding is for interference known at the transmitter.) And at N = 128 URLLC control blocks, PAC/PACE pre-transformed Polar codes improve codeword distance spectra to approach the Polyanskiy–Poor–Verdú finite-blocklength limit!"
            />
          ),
          notes: (
            <>
              <p>
                Notice the crisp duality between <strong>Wyner–Ziv</strong> (side info at the <em>decoder</em>) and{' '}
                <strong>Dirty-Paper Coding</strong> (side info at the <em>encoder</em>): they are dual projections in
                network information theory, and Chapter 8 now turns back to single-user continuous sources and{' '}
                Rate–Distortion Theory!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
