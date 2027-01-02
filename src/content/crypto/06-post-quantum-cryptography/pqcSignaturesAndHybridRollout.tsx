import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { PqcHandshakeBudgetLab } from './labs/PqcHandshakeBudgetLab';

function PqcWireBudgetSvg() {
  return (
    <svg
      viewBox="0 0 840 360"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Two-panel wire budget diagram: Panel A shows TLS 1.3 ClientHello crossing the 1,460-byte IPv4 TCP MSS threshold when upgrading from X25519 (340 bytes, 1 packet) to hybrid X25519MLKEM768 (1,524 bytes, 2 packets); Panel B shows Server first flight vs 14,600-byte TCP IW10 congestion window where hybrid KEM plus ECDSA fits cleanly while full ML-DSA-65 chains overflow IW10 and add 1 RTT"
    >
      {/* Panel A: ClientHello vs TCP MSS */}
      <rect x="14" y="12" width="812" height="152" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. TLS 1.3 ClientHello vs. Standard TCP MSS (1,460 B)
      </text>
      <text x="810" y="34" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1,500 B Ethernet MTU − 40 B IPv4/TCP = 1,460 B MSS
      </text>

      {/* MSS dashed vertical marker at x=590 */}
      <line x1="590" y1="48" x2="590" y2="150" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="590" y="158" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1 MSS = 1,460 B
      </text>

      {/* Row 1: Classic ClientHello */}
      <text x="30" y="74" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Classic X25519
      </text>
      <text x="30" y="88" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        32 B key_share
      </text>
      <rect x="210" y="58" width="88" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="254" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Seg 1
      </text>
      <text x="308" y="76" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        340 B · 1 TCP packet
      </text>

      {/* Row 2: Hybrid ClientHello */}
      <text x="30" y="116" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Hybrid X25519MLKEM768
      </text>
      <text x="30" y="130" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1,216 B key_share
      </text>
      <rect x="210" y="100" width="380" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="400" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Segment 1 (1,460 B)
      </text>
      <rect x="590" y="100" width="18" height="28" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="618" y="118" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1,524 B · 2 TCP pkts (crosses MSS)
      </text>

      {/* Panel B: Server Flight vs TCP IW10 */}
      <rect x="14" y="178" width="812" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="30" y="200" fontSize="12" fontWeight="700" fill="var(--teal)">
        B. Server First Flight vs. TCP Initial Window IW10 (14,600 B)
      </text>
      <text x="810" y="200" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        RFC 6928 IW10 = 10 × 1,460 B before ACK wait
      </text>

      {/* IW10 dashed vertical marker at x=590 */}
      <line x1="590" y1="212" x2="590" y2="332" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="590" y="342" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        IW10 Ceiling = 14,600 B
      </text>

      {/* Row 1: Classic Server */}
      <text x="30" y="236" fontSize="10.3" fontWeight="700" fill="var(--text)">
        Classic + ECDSA-P256
      </text>
      <rect x="210" y="218" width="64" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="284" y="234" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ~2,450 B · 2 pkts (17% IW10)
      </text>

      {/* Row 2: Hybrid KEM + ECDSA */}
      <text x="30" y="274" fontSize="10.3" fontWeight="700" fill="var(--text)">
        Hybrid KEM + ECDSA
      </text>
      <rect x="210" y="256" width="92" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="312" y="272" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        ~3,538 B · 3 pkts (24% IW10 · 0 extra RTTs)
      </text>

      {/* Row 3: Full PQC ML-DSA-65 */}
      <text x="30" y="312" fontSize="10.3" fontWeight="700" fill="var(--text)">
        Hybrid KEM + ML-DSA-65
      </text>
      <rect x="210" y="294" width="380" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <rect x="590" y="294" width="68" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="668" y="310" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ~17.2 KB · +1 RTT stall!
      </text>
    </svg>
  );
}

export const pqcSignaturesAndHybridRolloutTopic: Topic = {
  id: 'pqc-signatures-and-hybrid-rollout',
  number: '8.2',
  title: 'Post-Quantum Signatures & Hybrid TLS 1.3 Rollout',
  summary:
    'Compare NIST FIPS 204 ML-DSA (Fiat–Shamir with Aborts) against stateless hash-based NIST FIPS 205 SLH-DSA, analyze byte budgets across classical and PQC primitives, evaluate hybrid X25519MLKEM768 TLS 1.3 MTU and TCP IW10 effects, and explore wire/error budgets interactively.',
  status: 'ready',
  sections: [
    {
      id: 'pqc-signatures-and-hybrid-tls',
      number: '8.3',
      title: 'Post-Quantum Signatures & Hybrid Rollout',
      depth: 'sota',
      summary:
        'Contrast lattice signatures (ML-DSA / FIPS 204) with stateless hash-based hedges (SLH-DSA / FIPS 205), measure exact wire footprints, and trace hybrid X25519MLKEM768 deployment across TLS 1.3 MSS and TCP IW10.',
      prerequisites: ['Section 8.2 (Module-LWE)', 'Chapter 5 (Schnorr/Ed25519, PKI)', 'Chapter 6 (TLS 1.3)', 'Chapter 7 (PQ-HPKE)'],
      terms: [
        'ML-DSA (FIPS 204)',
        'Fiat–Shamir with Aborts',
        'SLH-DSA (FIPS 205)',
        'X25519MLKEM768',
        'TCP IW10 (RFC 6928)',
      ],
      slides: [
        {
          id: 'ml-dsa-vs-slh-dsa',
          title: 'NIST FIPS 204 ML-DSA vs. FIPS 205 SLH-DSA',
          subtitle: 'Module-Lattice-Based Digital Signature Algorithm (ML-DSA) vs. Stateless Hash-Based Digital Signature Algorithm (SLH-DSA)',
          tag: 'Mechanism · Post-Quantum Signatures',
          fragments: 1,
          takeaway:
            'ML-DSA uses Fiat–Shamir with Aborts rejection sampling so z = y + c·s₁ stays independent of secret s₁, while stateless SLH-DSA bets solely on hash security as a lattice-failure hedge.',
          visual: (
            <div className="lab-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    FIPS 204: ML-DSA (Dilithium) — Lattice Primary
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                    <div>
                      <strong>Algebra:</strong> Module-LWE and <strong>Module-SIS</strong> (<em>Module Short Integer
                      Solution</em>: finding a short non-zero vector <MathFormula tex="z" /> with{' '}
                      <MathFormula tex="A z \equiv 0 \pmod{q}" /> is hard) over{' '}
                      <MathFormula tex="R_q = \mathbb{Z}_{8380417}[X]/(X^{256}+1)" />. At Category 3 (
                      <strong>ML-DSA-65</strong>), public key = <strong>1,952 B</strong> and signature ={' '}
                      <strong>3,309 B</strong>.
                    </div>
                    <div>
                      <strong>Fiat–Shamir with Aborts:</strong> To stop signatures from revealing the secret direction,
                      any candidate landing near the sampling box boundary is discarded and retried with fresh randomness!
                      Prover masks secret <MathFormula tex="s_1" /> with <MathFormula tex="y" />, hashes high bits of{' '}
                      <MathFormula tex="w = A y" /> into challenge <MathFormula tex="c" />, and forms{' '}
                      <MathFormula tex="z = y + c s_1" />—aborting if <MathFormula tex="\|z\|_\infty \ge \gamma_1 - \beta" />.
                    </div>
                  </div>
                </div>

                <Callout kind="invariant" title="Why Rejection Sampling Is Crucial">
                  Unlike Schnorr over <MathFormula tex="\mathbb{Z}_\ell" /> where <MathFormula tex="y + c s \bmod \ell" />{' '}
                  wraps uniformly, bounded lattice masking <MathFormula tex="y" /> leaks the statistical direction of{' '}
                  <MathFormula tex="c s_1" /> unless boundary-crossing <MathFormula tex="z" /> candidates are discarded!
                </Callout>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      FIPS 205: SLH-DSA (SPHINCS+) — Hash-Based Hedge
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem' }}>
                      <div>
                        <strong>Minimal Assumptions:</strong> Security reduces <em>only</em> to collision/preimage
                        properties of SHA-256 or SHAKE256—zero lattices, zero codes, zero algebraic structure.
                      </div>
                      <div>
                        <strong>Stateless Hypertree:</strong> Combines <strong>WOTS+</strong> (<em>Winternitz One-Time
                        Signature Plus</em>) hash chains, <strong>FORS</strong> (<em>Forest of Random Subsets</em>)
                        few-time trees, and a multi-layer Merkle hypertree indexed pseudorandomly—eliminating stateful
                        leaf-reuse bugs in <strong>XMSS/LMS</strong> (<em>eXtended Merkle / Leighton–Micali</em>).
                      </div>
                      <div>
                        <strong>Cost Trade-off:</strong> Tiny <strong>32 B</strong> public key (<code>SLH-DSA-128s</code>),
                        but <strong>7,856 B</strong> (small) to <strong>17,088 B</strong> (fast) signatures and slower
                        signing.
                      </div>
                    </div>
                  </div>

                  <Callout kind="production" title="Where Each Standard Fits">
                    Use <strong>ML-DSA-65</strong> for high-volume TLS/API auth and ephemeral tokens; reserve{' '}
                    <strong>SLH-DSA</strong> for root CAs, firmware signing, and long-lived trust anchors where
                    conservative hash assumptions beat signature compactness.
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice FIPS 204 defaults to hedged deterministic signing (mixing random <code>rnd</code> with{' '}
                <MathFormula tex="\text{sk}" /> and <MathFormula tex="\mu" />) so a weak RNG never leaks the key, while
                allowing a pure deterministic mode for reproducible hardware/KAT testing. Meanwhile, FIPS 205 SLH-DSA
                exposes both <code>-s</code> (small signature, slower signing) and <code>-f</code> (fast signing, larger
                signature) parameter sets across 128/192/256-bit security levels.
              </p>
            </>
          ),
          references: [
            {
              label: 'FIPS 204: Module-Lattice-Based Digital Signature Standard',
              authors: 'NIST',
              venue: 'Federal Information Processing Standards Publication',
              year: 2024,
            },
            {
              label: 'FIPS 205: Stateless Hash-Based Digital Signature Standard',
              authors: 'NIST',
              venue: 'Federal Information Processing Standards Publication',
              year: 2024,
            },
          ],
        },
        {
          id: 'pqc-footprint-metric-chart',
          title: 'Key & Wire Footprint Explosion: Classical vs. NIST PQC',
          subtitle: 'Comparing combined public key + wire artifact (ciphertext or signature) sizes across primitives',
          tag: 'Mechanism · Footprint Scaling',
          takeaway:
            'Moving from X25519/Ed25519 (64–96 B) to ML-KEM-768 (2,272 B), ML-DSA-65 (5,261 B), and SLH-DSA-128s (7,888 B) multiplies handshake bytes by 35×–82×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Public Key + Wire Artifact (Ciphertext / Signature) Footprint in Bytes"
                defaultScale="log"
                footnote="Exact standard byte sums: X25519 (32 B cli + 32 B srv share), Ed25519 (32 B pk + 64 B sig), ML-KEM-768 (1,184 B ek + 1,088 B ct), ML-DSA-65 (1,952 B pk + 3,309 B sig), SLH-DSA-SHA2-128s (32 B pk + 7,856 B sig; 128f is 17,120 B)."
                items={[
                  {
                    label: 'X25519 (RFC 7748)',
                    sublabel: '32 B cli pk + 32 B srv pk',
                    value: 64,
                    displayValue: '64 B',
                    tone: 'ok',
                  },
                  {
                    label: 'Ed25519 (RFC 8032)',
                    sublabel: '32 B pk + 64 B sig',
                    value: 96,
                    displayValue: '96 B',
                    tone: 'teal',
                  },
                  {
                    label: 'ML-KEM-768 (FIPS 203)',
                    sublabel: '1,184 B pk + 1,088 B ct (35× X25519)',
                    value: 2272,
                    displayValue: '2,272 B',
                    tone: 'accent',
                  },
                  {
                    label: 'ML-DSA-65 (FIPS 204)',
                    sublabel: '1,952 B pk + 3,309 B sig (55× Ed25519)',
                    value: 5261,
                    displayValue: '5,261 B',
                    tone: 'purple',
                  },
                  {
                    label: 'SLH-DSA-128s (FIPS 205)',
                    sublabel: '32 B pk + 7,856 B sig (82× Ed25519)',
                    value: 7888,
                    displayValue: '7,888 B',
                    tone: 'warn',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 5 log-scale bars top to bottom:</strong> Classical <code>X25519</code> (64 B)
                and <code>Ed25519</code> (96 B) are tiny—barely visible if you flip the chart to Linear scale! Moving to
                lattice-based <strong>ML-KEM-768</strong> jumps 35× to 2,272 B; lattice signatures (
                <strong>ML-DSA-65</strong>) jump 55× to 5,261 B; and hash-based <strong>SLH-DSA-128s</strong> jumps 82×
                to 7,888 B (with the fast variant <code>128f</code> hitting 17.1 KB). Remember that an X.509 certificate
                chain carries multiple keys and signatures (leaf + intermediate + <code>CertificateVerify</code>),
                multiplying the ML-DSA-65 cost 2×–3× on every fresh TLS connection!
              </p>
            </>
          ),
        },
        {
          id: 'hybrid-tls-mtu-iw10',
          title: 'Hybrid X25519MLKEM768 in TLS 1.3 & TCP MTU / IW10 Effects',
          subtitle: 'Defense-in-depth combiners, 2-packet ClientHello splits, and avoiding +1 RTT certificate stalls',
          tag: 'SOTA · TLS 1.3 Rollout & Congestion',
          fragments: 1,
          takeaway:
            'Hybrid X25519MLKEM768 splits ClientHello across 2 TCP segments (>1,460 B MSS) while keeping Server flights well inside IW10 (14,600 B); full ML-DSA-65 cert chains overflow IW10.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PqcWireBudgetSvg />
              <Fragment index={1}>
                <div className="lab-grid-2" style={{ alignItems: 'start' }}>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Hybrid Combiner, OpenSSL 3.5 &amp; OpenSSH PQC KEX
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div>
                        <strong>TLS Combiner Security:</strong> Per <code>draft-ietf-tls-ecdhe-mlkem</code>,{' '}
                        <code>X25519MLKEM768</code> concatenates{' '}
                        <MathFormula tex="K_{\text{ML-KEM}} \parallel K_{\text{X25519}}" /> into the TLS 1.3 HKDF
                        key schedule—remaining secure if <em>either</em> Module-LWE or ECDLP holds.
                      </div>
                      <div>
                        <strong>OpenSSH Hybrid KEX:</strong> OpenSSH defaults to{' '}
                        <code>mlkem768x25519-sha256</code> (since 9.9) or <code>sntrup761x25519-sha512</code>; verify
                        with <code>ssh -Q kex</code> and pin via <code>KexAlgorithms</code>.
                      </div>
                      <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                        openssl s_client -connect cloudflare.com:443 -groups X25519MLKEM768
                      </div>
                    </div>
                  </div>

                  <Callout kind="production" title="Why Certificates Don’t Use ML-DSA-65 Everywhere Yet">
                    A 2-packet <code>ClientHello</code> (~1,524 B, crossing the 1,460 B <strong>MSS</strong>,{' '}
                    <em>Maximum Segment Size</em>, derived from 1,500 B Ethernet <strong>MTU</strong>) rarely adds
                    latency—only buggy <strong>DPI</strong> (<em>Deep Packet Inspection</em>) middleboxes choke on split
                    ClientHellos. By contrast, overflowing TCP <strong>IW10</strong> (14,600 B) on the server flight
                    stalls handshake completion by an entire <strong>+1 RTT</strong>!
                  </Callout>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the two horizontal budget bars in the diagram:</strong> In <strong>Panel A</strong>{' '}
                (top), compare the classic 340 B <code>ClientHello</code> (fits cleanly inside 1 packet of 1,460 B MSS)
                with hybrid <code>X25519MLKEM768</code> (1,524 B—spilling just 64 bytes into a 2nd TCP segment). In{' '}
                <strong>Panel B</strong> (bottom), compare the server&apos;s first flight against the RFC 6928{' '}
                <strong>IW10</strong> ceiling (14,600 B sent before waiting for a client ACK): hybrid KEM + ECDSA sits
                comfortably at ~3.5 KB (24% of IW10, 0 extra RTTs!), while full <code>ML-DSA-65</code> certificate chains
                blow past 14,600 B to ~17.2 KB, stalling for an extra <strong>+1 RTT</strong>.
              </p>
              <p>
                Real-world Chrome/Cloudflare telemetry showed that <code>X25519MLKEM768</code> adds negligible median
                TLS latency globally, while uncovering a handful of middleboxes that assumed <code>ClientHello</code>{' '}
                always fits in 1 packet. IETF drafts such as <strong>Merkle Tree Certificates (MTC)</strong> aim to keep
                future PQ authentication inside IW10.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 6928: Increasing TCP’s Initial Window (IW10)',
              authors: 'Chu, J., Dukkipati, N., Cheng, Y., & Mathis, M.',
              venue: 'IETF',
              year: 2013,
            },
            {
              label: 'RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3',
              authors: 'Rescorla, E.',
              venue: 'IETF',
              year: 2018,
            },
          ],
        },
        {
          id: 'pqc-handshake-budget-lab',
          title: 'Interactive Lab: TLS 1.3 PQC Wire Budget, IW10 & LWE Error Margin',
          subtitle: 'Predict at Step 0, then compare Classic vs. Hybrid X25519MLKEM768 + ML-DSA-65 fragmentation and Z_3329 decoding margins',
          tag: 'Interactive Lab · Step-0 POE',
          takeaway:
            'Hybrid X25519MLKEM768 splits ClientHello across 2 TCP packets while staying safely inside IW10, full ML-DSA-65 chains overflow 14,600 B (+1 RTT), and crossing LWE noise threshold ⌊3329/4⌋ = 832 triggers FO implicit rejection.',
          visual: <PqcHandshakeBudgetLab />,
          notes: (
            <>
              <p>
                Use the four presets to contrast transport and lattice mechanics side by side:
              </p>
              <ol>
                <li>
                  <strong>1. Classic TLS 1.3:</strong> 340 B ClientHello (1 pkt) + 2,450 B Server flight (17% IW10), but
                  exposed to HNDL.
                </li>
                <li>
                  <strong>2. Hybrid X25519MLKEM768:</strong> 1,524 B ClientHello (crosses 1,460 B MSS → 2 pkts), yet
                  Server flight (~3,538 B) sits at 24% of IW10 with 0 extra RTTs.
                </li>
                <li>
                  <strong>3. Full ML-KEM + ML-DSA-65:</strong> Leaf + intermediate <code>ML-DSA-65</code> certs plus{' '}
                  <code>CertificateVerify</code> push Server flight past 14,600 B IW10 → +1 RTT congestion stall.
                </li>
                <li>
                  <strong>4. LWE Error Margin:</strong> Toggle <MathFormula tex="\eta" /> and tamper perturbation{' '}
                  <MathFormula tex="\Delta e" /> in <MathFormula tex="\mathbb{Z}_{3329}" /> to see bit flips past{' '}
                  <MathFormula tex="\lfloor q/4 \rfloor = 832" /> trigger FO implicit rejection{' '}
                  <MathFormula tex="\bar{K} = J(z \parallel c)" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-pqc-signatures-hybrid',
          title: 'Diagnostic Check: ML-DSA, SLH-DSA & Hybrid TLS Budgets',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.3',
          takeaway:
            'Hybrid X25519MLKEM768 + classical certs stops HNDL with 0 extra RTTs inside IW10, whereas full ML-DSA-65 chains overflow 14,600 B IW10 and SLH-DSA serves as a hash-only anchor.',
          visual: (
            <CheckQuestion
              scenario="A latency-sensitive CDN enables hybrid X25519MLKEM768 in TLS 1.3 while temporarily keeping ECDSA P-256 certificates, and separately provisions SLH-DSA-128s keys for its offline root CA."
              prompt="Which engineering rationale accurately explains BOTH architectural choices?"
              options={[
                {
                  id: 'a',
                  label: 'X25519MLKEM768 halves ClientHello size below 1,460 B, and SLH-DSA runs faster than ML-DSA at signing.',
                },
                {
                  id: 'b',
                  label: 'ECDSA certificates prevent Shor’s algorithm on ClientHello, and SLH-DSA requires stateful leaf counters.',
                },
                {
                  id: 'c',
                  label: 'Hybrid KEM stops HNDL inside IW10 without +1 RTT stalls, and SLH-DSA hedges root CAs on hash security.',
                },
                {
                  id: 'd',
                  label: 'ML-DSA-65 relies on RSA factoring trapdoors, whereas SLH-DSA enables 64-byte compact TLS signatures.',
                },
              ]}
              correctId="c"
              explanation="Deploying X25519MLKEM768 immediately defeats Harvest Now Decrypt Later while keeping the server’s first flight (~3.5 KB) well under TCP IW10 (14,600 B), whereas full ML-DSA-65 cert chains (~17 KB) overflow IW10 by +1 RTT. Meanwhile, stateless SLH-DSA hedges long-lived root CAs purely on hash-function security."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Check every distractor against the exact wire and
                algorithmic facts: Option A flips both size and speed (hybrid <code>ClientHello</code> exceeds 1,460 B
                MSS, and SLH-DSA signing is slower than ML-DSA); Option B confuses stateless SLH-DSA with stateful
                XMSS/LMS leaf counters; Option D mixes up RSA factoring and 64-byte signatures. Option C accurately
                pairs the two production realities: hybrid KEM kills HNDL inside IW10 without adding an RTT, and
                stateless SLH-DSA gives long-lived root CAs a pure hash-based safety net.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
