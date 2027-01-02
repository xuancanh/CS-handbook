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
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Slepian-Wolf distributed lossless compression rate region and Multiple-Access Channel MAC capacity pentagon with Successive Interference Cancellation corner points"
    >
      {/* Left: Slepian-Wolf */}
      <rect x="14" y="10" width="388" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        A. Slepian–Wolf Region (Distributed Source Coding)
      </text>
      <text x="30" y="47" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Encoders never talk, yet R₁ + R₂ hits joint entropy H(X,Y)!
      </text>

      <line x1="68" y1="168" x2="366" y2="168" stroke="var(--text-muted)" strokeWidth="1.4" />
      <line x1="68" y1="168" x2="68" y2="58" stroke="var(--text-muted)" strokeWidth="1.4" />
      <text x="366" y="182" textAnchor="end" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">R₁</text>
      <text x="60" y="66" textAnchor="end" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">R₂</text>

      {/* Dashed projections to axes */}
      <line x1="154" y1="84" x2="154" y2="168" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="154" y1="84" x2="68" y2="84" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="244" y1="136" x2="244" y2="168" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="244" y1="136" x2="68" y2="136" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />
      <text x="154" y="181" textAnchor="middle" fontSize="6.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">H(X|Y)</text>
      <text x="244" y="181" textAnchor="middle" fontSize="6.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">H(X)</text>
      <text x="63" y="87" textAnchor="end" fontSize="6.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">H(Y)</text>
      <text x="63" y="139" textAnchor="end" fontSize="6.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">H(Y|X)</text>

      {/* Achievable region */}
      <polygon points="154,60 356,60 356,136 244,136 154,84" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <circle cx="244" cy="136" r="4.5" fill="var(--ok)" />
      <text x="252" y="148" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        (H(X), H(Y|X))
      </text>
      <circle cx="154" cy="84" r="4.5" fill="var(--ok)" />
      <text x="162" y="80" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        (H(X|Y), H(Y))
      </text>
      <text x="266" y="103" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        R₁ + R₂ ≥ H(X, Y)
      </text>

      {/* Right: MAC Pentagon */}
      <rect x="418" y="10" width="388" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        B. Multiple-Access Channel (MAC) Capacity Pentagon
      </text>
      <text x="434" y="47" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Two transmitters → 1 receiver; corners via SIC decoding!
      </text>

      <line x1="470" y1="168" x2="770" y2="168" stroke="var(--text-muted)" strokeWidth="1.4" />
      <line x1="470" y1="168" x2="470" y2="58" stroke="var(--text-muted)" strokeWidth="1.4" />
      <text x="770" y="182" textAnchor="end" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">R₁</text>
      <text x="462" y="66" textAnchor="end" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">R₂</text>

      <polygon points="470,168 470,76 558,76 654,128 654,168" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <line x1="470" y1="76" x2="654" y2="168" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="530" y="138" fontSize="7.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        TDMA line
      </text>

      <circle cx="558" cy="76" r="4.5" fill="var(--accent)" />
      <text x="566" y="73" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        (I(X₁;Y), I(X₂;Y|X₁))
      </text>

      <circle cx="654" cy="128" r="4.5" fill="var(--accent)" />
      <text x="664" y="124" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        (I(X₁;Y|X₂),
      </text>
      <text x="664" y="135" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        I(X₂;Y))
      </text>

      <text x="560" y="114" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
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
        'Joint & Conditional Entropy H(X,Y) = H(X) + H(Y|X)',
        'Single-Link Shannon Channel Capacity (e.g., ½ log₂(1 + SNR))',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.66rem' }}>
              <NetworkRegionsSvg />
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.72rem',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-subtle)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Worked binary example &amp; primer:</strong>{' '}
                If <MathFormula tex="X \sim \mathrm{Bern}(0.5)" /> (<MathFormula tex="H(X){=}1" /> bit) and{' '}
                <MathFormula tex="Y = X \oplus Z" /> disagrees with <MathFormula tex="\Pr[Z{=}1]{=}0.11" /> (
                <MathFormula tex="H(Y\mid X) \approx 0.50" /> bit), joint entropy is{' '}
                <MathFormula tex="H(X,Y){=}1.50" /> bits instead of <MathFormula tex="2.00" />!{' '}
                <strong>Syndrome binning</strong> groups similar bitstrings into hash/parity buckets (like sending 1
                parity bit <MathFormula tex="s = y_1{\oplus}y_2{\oplus}y_3" /> so a decoder holding{' '}
                <MathFormula tex="X" /> picks the closest match inside that bucket).
              </div>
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
                      Encoder 1 sees only <MathFormula tex="X" />; Encoder 2 sees only <MathFormula tex="Y" />. By
                      binning typical sequences into <MathFormula tex="2^{nR_i}" /> hash/syndrome buckets (implemented
                      practically via <strong>LDPC or Polar syndromes</strong>), the joint decoder resolves ambiguities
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
                      Encoder compresses <MathFormula tex="X" /> to average distortion <MathFormula tex="D" /> without
                      seeing decoder-side <MathFormula tex="Y" />. Quantizing <MathFormula tex="X \to U" /> and binning{' '}
                      <MathFormula tex="U" /> against <MathFormula tex="Y" /> saves <MathFormula tex="I(Y;U)" /> bits—and
                      for jointly Gaussian <MathFormula tex="(X,Y)" /> under Mean Squared Error (<strong>MSE</strong>),{' '}
                      <MathFormula tex="R_{\mathrm{WZ}}(D) = R_{X\mid Y}(D)" /> (zero penalty vs. knowing{' '}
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
                Two isolated sensors measuring correlated binary streams <MathFormula tex="X" /> and{' '}
                <MathFormula tex="Y" /> look like they need <MathFormula tex="2.00" /> bits total without talking to
                each other. Slepian and Wolf proved that as long as the <em>collector</em> decodes jointly, the
                encoders hit joint entropy <MathFormula tex="H(X, Y) = 1.50" /> bits with zero inter-node traffic.
              </p>
              <p>
                Panel A plots the achievable rate region: the diagonal <MathFormula tex="R_1 + R_2 \ge H(X,Y)" /> cuts
                off the naive corner. By <strong>syndrome binning</strong>, Sensor 1 sends <MathFormula tex="X" /> (1.00
                bit) while Sensor 2 sends only a parity-bucket index (0.50 bit); knowing <MathFormula tex="X" /> pins
                down the unique close match for <MathFormula tex="Y" />.
              </p>
              <p>
                Wyner and Ziv extend this to lossy compression: quantize <MathFormula tex="X \to U" /> (costing{' '}
                <MathFormula tex="I(X;U)" />), then bin <MathFormula tex="U" /> against decoder-side{' '}
                <MathFormula tex="Y" /> (saving <MathFormula tex="I(Y;U)" />). For Gaussian MSE there is zero rate
                penalty. Next, we move from multi-user <em>sources</em> to multi-user <em>channels</em>.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.72rem',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-subtle)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Small-number preview:</strong>{' '}
                On a Gaussian MAC (<MathFormula tex="S_1{=}S_2{=}3" />), <strong>TDMA/FDMA</strong> (splitting time/frequency
                50/50 without power pooling) hits <MathFormula tex="0.5+0.5 = 1.000" /> bit/use, while{' '}
                <strong>SIC</strong> hits <MathFormula tex="\tfrac{1}{2}\log_2(1{+}3{+}3) \approx 1.404" /> bits/use
                (+40.4%). For <strong>DPC</strong> with transmit power <MathFormula tex="P{=}3" />, noise{' '}
                <MathFormula tex="N{=}1" />, and strong interference <MathFormula tex="\mathrm{Var}(S){=}100" />: naive
                decoding gets <MathFormula tex="\approx 0.021" /> b/use, while DPC still hits{' '}
                <MathFormula tex="\tfrac{1}{2}\log_2(1{+}3) = 1.000" /> b/use!
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Multiple-Access Channel (MAC)
                    </div>
                    <MathFormula tex="R_1 \le I(X_1;Y\mid X_2),\; R_2 \le I(X_2;Y\mid X_1),\; R_1+R_2 \le I(X_1,X_2;Y)" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Two senders share one receiver. Instead of isolating them in <strong>TDMA/FDMA</strong> slots,{' '}
                      <strong>Successive Interference Cancellation (SIC)</strong> decodes User 1 treating User 2 as noise
                      (<MathFormula tex="I(X_1;Y)" />), subtracts <MathFormula tex="X_1" />, and decodes User 2 cleanly
                      (<MathFormula tex="I(X_2;Y\mid X_1)" />)—reaching the pentagon corners!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Broadcast &amp; Relay Cut-Set Bound
                    </div>
                    <MathFormula tex="\sum_{i \in S,\, j \in S^c} R_{ij} \;\le\; I(X_S;\, Y_{S^c} \mid X_{S^c})" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      For any network partition (<strong>cut</strong>) separating node set <MathFormula tex="S" /> from{' '}
                      <MathFormula tex="S^c" />, total flow across the cut cannot exceed conditional mutual information
                      (assuming nodes inside <MathFormula tex="S" /> cooperate). Downlink <strong>Broadcast</strong>{' '}
                      channels use <em>superposition coding</em> (layering weak + strong user power) plus SIC!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Dirty-Paper Coding (Costa, 1983)
                    </div>
                    <MathFormula tex="Y = X + S + Z \implies C_{\mathrm{DPC}} = \frac{1}{2}\log_2\!\left(1 + \frac{P}{N}\right)" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      When Gaussian interference <MathFormula tex="S" /> is known <strong>non-causally</strong> (the whole
                      sequence in advance) only to the transmitter—not the receiver—encoding{' '}
                      <MathFormula tex="U = X + \alpha S" /> with <MathFormula tex="\alpha = \frac{P}{P+N}" /> achieves
                      the <strong>clean-channel capacity</strong> (zero loss from <MathFormula tex="S" />), powering
                      Multi-User MIMO downlink precoding!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                On a shared uplink (<strong>MAC</strong>), splitting time or frequency (TDMA/FDMA) wastes capacity
                keeping users silent. Allowing simultaneous transmission with <strong>Successive Interference
                Cancellation (SIC)</strong> peels signals off in order: decode User 1 against noise, subtract it from{' '}
                <MathFormula tex="Y" />, then decode User 2 interference-free to hit the pentagon corners.
              </p>
              <p>
                In multi-hop relay graphs, the <strong>Cut-Set bound</strong> acts as information-theoretic max-flow
                min-cut: partition nodes into <MathFormula tex="S" /> and <MathFormula tex="S^c" /> and bound flow by the
                conditional mutual information crossing the cut. Downlink Broadcast channels approach capacity via
                superposed power layers plus SIC.
              </p>
              <p>
                Finally, Costa’s <strong>Dirty-Paper Coding (DPC)</strong> handles interference <MathFormula tex="S" />{' '}
                known only at the transmitter. Shifting the codebook with <MathFormula tex="\alpha = P/(P+N)" /> weaves
                around the dirt instead of erasing it, preserving full capacity{' '}
                <MathFormula tex="\frac{1}{2}\log_2(1 + P/N)" /> regardless of <MathFormula tex="\mathrm{Var}(S)" />.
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
                Every wrong option tests a classic multi-user misconception: option (a) double-counts the noise-free
                channels inside a shared MAC instead of adding SNRs inside a single logarithm (
                <MathFormula tex="\tfrac{1}{2}\log_2(1 + 7 + 3) \approx 1.73" /> bits/use), while option (c) overlooks
                the famous Gaussian MSE surprise in Wyner–Ziv coding.
              </p>
              <p>
                Remarkably, the exact same Arıkan Polar matrix <MathFormula tex="G_N" /> from Section 7.1 builds
                explicit <MathFormula tex="O(N \log N)" /> Slepian–Wolf and Wyner–Ziv codes by aligning correlated
                sources onto polarized synthetic channels—connecting both halves of this chapter into one unified
                toolkit.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.72rem',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-subtle)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>On-canvas primer:</strong>{' '}
                <strong>URLLC</strong> (Ultra-Reliable Low-Latency Communications) carries tiny safety/control packets
                under ~1 ms. <MathFormula tex="d_{\min}" /> is the minimum number of bit flips between any two distinct
                codewords. <strong>Fano decoding</strong> is a backtracking tree search scored by LLR likelihoods.{' '}
                <strong>Federated Learning</strong> trains a shared model from edge devices sending gradient updates
                without uploading raw user data.
              </div>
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
                      CA-SCL pays CRC overhead and suboptimal <MathFormula tex="d_{\min}" />. Arıkan’s{' '}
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
                      <strong> Nested-lattice Wyner–Ziv quantization</strong> (rounding onto a fine grid, then sending
                      only the index modulo a coarser grid) compresses <MathFormula tex="X_t" /> toward{' '}
                      <MathFormula tex="R_{X\mid Y}(D)" />, cutting uplink bytes by 2–4× with bounded MSE!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Both frontiers close real finite-budget gaps directly from this chapter’s theory. At short 64-bit URLLC
                lengths, an 11-bit CRC burns 17% overhead and Polar leaves too many low-weight codewords. Applying a
                rate-1 convolutional or parity pre-transform before <MathFormula tex="G_N" /> (Arıkan PAC and 6G PACE
                designs) dynamically couples frozen slots to raise <MathFormula tex="d_{\min}" /> without extra CRC
                bits.
              </p>
              <p>
                In Federated Learning and edge sensor fleets, consecutive updates barely change—yet workers cannot sync
                with one another. Nested-lattice <strong>Wyner–Ziv quantization</strong> rounds each update onto a fine
                grid and sends only its modulo index relative to a coarse lattice.
              </p>
              <p>
                The server snaps that index closest to its prior state <MathFormula tex="Y = X_{t-1}" />, cutting uplink
                bytes 2–4× with bounded MSE. Next, we trace a 4-bit SC decode step by step before opening the
                interactive lab.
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
              label: 'Channel Coding Toward 6G: Technical Overview and Outlook',
              authors: 'Rowshan, M., Qiu, M., Xie, Y., Gu, X. & Yuan, J.',
              venue: 'IEEE Open Journal of the Communications Society, 5, pp. 2585–2685',
              year: 2024,
            },
          ],
        },
        {
          id: 'trace-4bit-polar-sc-state',
          title: 'Production Trace: 4-Bit Arıkan Polarization SC Decoding & Distributed Log Sizing',
          subtitle: 'Step-by-step state trace of N = 4 LLR Successive Cancellation with frozen bits u₁=u₂=0',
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
                    'Encoded x = u·G₄ = [1, 0, 1, 0] received with LLRs [+0.4, +3.0, −3.2, +2.8]. Notice wire y₀ has weak wrong-sign LLR = +0.4!',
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
                    'L(u₂) = g(-0.4, +2.8, 0) = +2.4, and u₂ is frozen to 0. Propagate partial sums (s₀ = u₁⊕u₂ = 0, s₁ = u₂ = 0) into right W⁺ branch!',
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
                Step through this concrete 4-bit execution with the Python kernel from Section 7.1.2 fresh in mind. The
                encoder mapped <MathFormula tex="u = [0,0,1,0]" /> to codeword <MathFormula tex="x = [1,0,1,0]" />, so
                ideal noise-free LLR signs would be <MathFormula tex="[-, +, -, +]" />. Channel noise flipped wire 0
                to a weak wrong sign <MathFormula tex="+0.4" />. In Steps 1 and 2, that wrong sign even nudges{' '}
                <MathFormula tex="L(u_1)" /> negative to <MathFormula tex="-0.4" />, yet freezing{' '}
                <MathFormula tex="u_1 = 0" /> absorbs the error harmlessly instead of propagating it.
              </p>
              <p>
                Once Step 3 passes the clean partial sums <MathFormula tex="(s_0, s_1) = (0, 0)" /> into{' '}
                <code>g_combine</code>, the right <MathFormula tex="W^+" /> branch cancels wire 0’s weak error against
                wire 2’s strong <MathFormula tex="-3.2" />, yielding <MathFormula tex="l_{\text{plus}} = [-2.8, +5.8]" />.
                By Step 4, <MathFormula tex="u_3" /> decodes cleanly to <code>1</code>, and <MathFormula tex="u_4" />{' '}
                reaches massive confidence <MathFormula tex="+8.6" /> because <MathFormula tex="W^{++}" /> coherently
                sums signal energy across all four physical wires.
              </p>
              <p>
                That same capacity-sizing intuition applies to cloud telemetry across independent data-center fault
                domains, called <strong>Availability Zones (AZs)</strong>: measure conditional entropy{' '}
                <MathFormula tex="H(X \mid Y)" /> between neighboring AZ log streams to see how much Slepian–Wolf
                syndrome compression saves without paying cross-AZ coordination traffic. The interactive lab on the next
                slide lets you test all four mechanisms hands-on.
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
                Work through the four presets using the Step-0 <strong>Predict–Observe–Explain (POE)</strong> habit:
                lock in your prediction first before clicking Next so any surprise sharpens your mental model. Start on
                the <strong>4-Bit Polarization Tree</strong> preset with <MathFormula tex="\epsilon = 0.50" />, then drag
                the erasure slider from <MathFormula tex="0.10" /> up to <MathFormula tex="0.90" /> and verify that the
                sum <MathFormula tex="\sum I_4" /> always equals <MathFormula tex="4(1-\epsilon)" /> identically while
                the gap between frozen leaf <MathFormula tex="u_1" /> and clean leaf <MathFormula tex="u_4" /> widens.
              </p>
              <p>
                Next, switch to <strong>CA-SCL vs. LDPC Short Block</strong> to compare block error rates and silicon
                parallelism at <MathFormula tex="N = 128" />, seeing visually why 5G NR reserves CA-SCL for short
                control headers while keeping parallel QC-LDPC for multi-Gbps bulk traffic. Then explore the{' '}
                <strong>Slepian–Wolf Compression</strong> preset: slide inter-AZ disagreement{' '}
                <MathFormula tex="p_{\text{diff}}" /> toward <MathFormula tex="0.02" /> and watch the green achievable
                region expand dynamically to save nearly half the uplink bandwidth without any inter-zone chat.
              </p>
              <p>
                Finish with the <strong>MAC Pentagon &amp; SIC</strong> preset, comparing the dashed TDMA line at{' '}
                <MathFormula tex="(0.50, 0.50)" /> against Successive Interference Cancellation at corner{' '}
                <MathFormula tex="(0.404, 1.000)" />. Notice that decoding User 1 first and subtracting its clean
                codeword gains <MathFormula tex="+40.4\%" /> total throughput over unpooled time-sharing—closing the
                loop between single-wire coding and network capacity.
              </p>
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
                Keep the crisp symmetry between option (c) and distractor (d) locked in memory: <strong>Wyner–Ziv</strong>{' '}
                handles side information known only at the <em>decoder</em> (like a server holding stale state{' '}
                <MathFormula tex="X_{t-1}" />), whereas <strong>Dirty-Paper Coding</strong> handles interference known
                only at the <em>encoder</em> (like a base station knowing downlink cross-user interference).
              </p>
              <p>
                With Polar channel coding and multi-user networks now unified, Chapter 8 completes Book 7 by turning to
                continuous signals: Differential Entropy, the Gaussian AWGN channel capacity formula, Rate–Distortion
                reverse water-filling, and modern LLM quantization.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
