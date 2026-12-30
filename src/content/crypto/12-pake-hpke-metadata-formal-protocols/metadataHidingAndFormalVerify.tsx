import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { PakeHpkeVerifyLab } from './labs/PakeHpkeVerifyLab';

const VERIFY_CLI_CODE = `# 1. Symbolic verification with ProVerif (applied pi-calculus -> Horn clauses)
proverif -in pitype opaque_ake.pv
#   Query not attacker(session_key[]) is true.        (secrecy)
#   Query inj-event(AcceptC(id)) ==> inj-event(InitS(id)) is true. (injective auth)

# 2. Symbolic verification with Tamarin Prover (multiset rewriting, mutable state)
tamarin-prover --prove mls_treekem_pq.spthy
#   lemma post_compromise_security: verified (steps: 412)
#   lemma no_reflection_or_uks: verified (steps: 189)

# 3. Inspect OHTTP Encapsulated Request (RFC 9458 + RFC 9292 Binary HTTP)
#    media-type: message/ohttp-req = [key_id(1B) || kem_id(2B) || kdf_id(2B) || aead_id(2B) || enc || ct]
curl -sS -X POST https://relay.example/ohttp-gateway \\
  -H "Content-Type: message/ohttp-req" --data-binary @sealed_bhttp.bin`;

function OhttpArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 840 270"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Oblivious HTTP (RFC 9458) architecture splitting Client IP visibility at the Oblivious Relay from HPKE-encrypted BHTTP request visibility at the Oblivious Gateway"
    >
      <defs>
        <marker id="oh-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="oh-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="812" height="250" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Oblivious HTTP (OHTTP · RFC 9458): Two-Party Trust Split via HPKE + Binary HTTP (RFC 9292)
      </text>

      {/* Client */}
      <rect x="28" y="60" width="194" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="125" y="82" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">Client (198.51.100.9)</text>
      <text x="125" y="102" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">1. Encode BHTTP req</text>
      <text x="125" y="118" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">2. HPKE.Seal(pk_GW, req)</text>
      <text x="125" y="138" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Knows: IP + BHTTP Body</text>
      <rect x="40" y="152" width="170" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="125" y="170" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">info = "message/bhttp"</text>
      <text x="125" y="185" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">|| key_id || kem/kdf/aead</text>

      {/* Arrow Client -> Relay */}
      <line x1="222" y1="126" x2="296" y2="126" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#oh-arr-acc)" />
      <text x="259" y="116" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">ohttp-req</text>

      {/* Relay */}
      <rect x="300" y="60" width="218" height="148" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="409" y="82" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">Oblivious Relay (Fastly / ISP)</text>
      <text x="409" y="104" textAnchor="middle" fontSize="8.8" fill="var(--ok)">✓ Sees: Client IP (198.51.100.9)</text>
      <text x="409" y="122" textAnchor="middle" fontSize="8.8" fill="var(--danger)">✗ Blind to: BHTTP URL / Body</text>
      <text x="409" y="142" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Strips Client IP, forwards</text>
      <text x="409" y="158" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">binary capsule over pooled TLS</text>
      <text x="409" y="182" textAnchor="middle" fontSize="8.2" fontWeight="600" fill="var(--warn)">Non-collusion assumption w/ GW!</text>

      {/* Arrow Relay -> Gateway */}
      <line x1="518" y1="126" x2="592" y2="126" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#oh-arr-teal)" />
      <text x="555" y="116" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--teal)">no client IP</text>

      {/* Gateway */}
      <rect x="596" y="60" width="214" height="148" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="703" y="82" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--teal)">Oblivious Gateway (sk_GW)</text>
      <text x="703" y="104" textAnchor="middle" fontSize="8.8" fill="var(--ok)">✓ Sees: BHTTP Request Body</text>
      <text x="703" y="122" textAnchor="middle" fontSize="8.8" fill="var(--danger)">✗ Blind to: Client IP</text>
      <text x="703" y="144" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">HPKE.Open(sk_GW, ct)</text>
      <text x="703" y="164" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Resp key via HPKE Export</text>
      <text x="703" y="184" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">Enforces replay cache on enc</text>

      <text x="420" y="238" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Caveat: Single-hop OHTTP adds ~0 crypto RTT, but a Global Passive Adversary (GPA) can still correlate packet timing/sizes without batching!
      </text>
    </svg>
  );
}

export const metadataHidingAndFormalVerifyTopic: Topic = {
  id: 'metadata-hiding-formal-verify',
  number: '7.2',
  title: 'Metadata-Hiding Protocols (OHTTP, Mixnets) & Formal Verification (ProVerif / Tamarin)',
  summary:
    'Decoupling network IP from request payloads via Oblivious HTTP (RFC 9458), low-latency onion routing (Tor) vs. Sphinx mixnets against Global Passive Adversaries, ProVerif vs. Tamarin symbolic provers, 2024–2026 MLS TreeKEM + PQ HPKE compositions, and protocol spec auditing.',
  status: 'ready',
  sections: [
    {
      id: 'ohttp-mixnets-and-proverif-tamarin',
      number: '7.3',
      title: 'OHTTP (RFC 9458), Mixnets vs. Onion Routing & ProVerif / Tamarin',
      depth: 'internals',
      summary:
        'Two-party IP/payload separation in OHTTP, Sphinx mixnet padding/delays against Global Passive Adversaries, and symbolic verification with ProVerif and Tamarin.',
      prerequisites: ['Section 7.2 (HPKE RFC 9180 & Dolev–Yao model)'],
      terms: [
        'Oblivious HTTP (OHTTP RFC 9458)',
        'Binary HTTP (BHTTP RFC 9292)',
        'Onion Routing (Tor)',
        'Sphinx Mixnet',
        'Global Passive Adversary (GPA)',
        'ProVerif',
        'Tamarin Prover',
      ],
      slides: [
        {
          id: 'ohttp-rfc9458-internals',
          title: 'Oblivious HTTP (OHTTP · RFC 9458): IP/Payload Unlinkability at Web Scale',
          subtitle: 'Wrapping Binary HTTP (RFC 9292) inside HPKE so Relays see only IPs and Gateways see only Requests',
          tag: 'Stage 3 · Metadata Hiding',
          fragments: 2,
          takeaway:
            'OHTTP splits trust between an Oblivious Relay (knows Client IP, cannot decrypt HPKE) and an Oblivious Gateway (decrypts BHTTP, sees only Relay IP)—requiring zero interactive handshake per request.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <OhttpArchitectureSvg />

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--teal)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      HPKE Response Sealing &amp; Chunked Streaming
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      How does the Gateway encrypt the HTTP response back to an anonymous Client without knowing a client
                      public key? It calls the HPKE context&apos;s{' '}
                      <code>Export(&quot;message/bhttp response&quot;, N_secret)</code>, mixes a fresh{' '}
                      <code>response_nonce</code> via HKDF, and seals the response AEAD—and{' '}
                      <strong>chunked OHTTP</strong> extends this to streaming LLM/telemetry payloads!
                    </div>
                  </div>
                  <Fragment index={2}>
                    <div className="panel-box" style={{ borderLeft: '3px solid var(--danger)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                        Anti-Replay &amp; Key Consistency Traps
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Because OHTTP is single-shot non-interactive (Base HPKE), a malicious Relay could replay a
                        captured <code>ohttp-req</code> twice unless the Gateway deduplicates <code>enc</code> or accepts
                        only idempotent operations—and if the Gateway serves tailored <code>key_config</code> per user,
                        it can fingerprint clients!
                      </div>
                    </div>
                  </Fragment>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why OHTTP fits production mobile telemetry, Safe Browsing lookups, DoH (Oblivious DoH), and
                private AI inference (such as Apple&apos;s Private Cloud Compute): clients fetch the Gateway&apos;s
                static HPKE public key configuration out-of-band (or via Privacy Pass / CDN consensus) and immediately
                send single-flight requests with only 1 proxy hop latency.
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 9458: Oblivious HTTP',
              authors: 'M. Thomson, C. A. Wood',
              venue: 'IETF',
              year: 2023,
            },
          ],
        },
        {
          id: 'onion-vs-mixnets',
          title: 'Onion Routing (Tor) vs. Mixnets (Sphinx) Against Global Passive Adversaries',
          subtitle: 'Why low-latency Tor circuits succumb to ingress/egress timing correlation while Sphinx mixnets pay latency + cover-traffic costs',
          tag: 'Stage 3/4 · Traffic Analysis Trade-Offs',
          fragments: 1,
          takeaway:
            'Tor’s low-latency 3-hop onion routing hides IP from destinations against local attackers, but a Global Passive Adversary (GPA) correlates packet bursts end-to-end; Sphinx mixnets defeat GPA using bitwise-indistinguishable packet formats, Poisson mixing delays, and cover traffic.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Metadata-Hiding Latency Overhead vs. Adversarial Resilience"
                defaultScale="log"
                items={[
                  {
                    label: 'OHTTP (RFC 9458 · 1 Relay)',
                    sublabel: 'Splits IP/body · Vulnerable to Relay+GW collusion & GPA timing',
                    value: 15,
                    displayValue: '+5–20 ms (Non-colluding 2-party)',
                    tone: 'accent',
                  },
                  {
                    label: 'Tor Onion Routing (3 Hops)',
                    sublabel: 'Low-latency circuits · Vulnerable to end-to-end GPA correlation',
                    value: 250,
                    displayValue: '+150–400 ms (Circuit correlation risk)',
                    tone: 'teal',
                  },
                  {
                    label: 'Loopix / Nym Sphinx Mixnet',
                    sublabel: 'Uniform Sphinx pkts + Poisson mix delays + dummy cover traffic',
                    value: 2000,
                    displayValue: '+0.8–5 s (Resists GPA!)',
                    tone: 'ok',
                  },
                ]}
                footnote="Log-scale latency overhead; defending against an ISP/AS-level Global Passive Adversary requires delaying, reordering, and padding packets so ingress and egress traffic timings decouple."
              />

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--teal)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Tor Onion Routing Mechanics
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Client builds a telescoping 3-hop circuit (<code>Guard → Middle → Exit</code>) using 512-byte
                      fixed cells and nested Curve25519 keys (<code>ntor</code>). Because packets forward immediately
                      (FIFO), interactive web browsing works—but any adversary watching Guard ingress and Exit egress
                      correlates TCP burst rhythms with high precision.
                    </div>
                  </div>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Sphinx Mixnet Packet Format (Danezis–Goldberg)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every packet has an <strong>identical constant byte length</strong> across every hop: each mix
                      node computes a shared key via blinded group element <MathFormula tex="\alpha_i" />, strips its
                      routing MAC + header, re-pads the header with zeros so length stays invariant, holds the packet for
                      an exponential Poisson delay, and mixes it with dummy loop traffic!
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the fundamental systems impossibility (Trilemma of Anonymity): you cannot simultaneously achieve{' '}
                <strong>low latency</strong>, <strong>low bandwidth overhead</strong>, and{' '}
                <strong>strong GPA anonymity</strong>. OHTTP optimizes latency/bandwidth for the 2-party trust split;
                Tor optimizes interactive multi-hop browsing without cover traffic; Sphinx mixnets (used in Nym and
                message-delivery research) pay delay + cover traffic to defeat GPA!
              </p>
            </>
          ),
          references: [
            {
              label: 'Sphinx: A Compact and Provably Secure Mix Format',
              authors: 'George Danezis, Ian Goldberg',
              venue: 'IEEE S&P',
              year: 2009,
            },
          ],
        },
        {
          id: 'proverif-and-tamarin-provers',
          title: 'Automated Formal Verification: ProVerif vs. Tamarin Prover',
          subtitle: 'Exhaustive symbolic state-space exploration of TLS 1.3, Signal, WireGuard, OPAQUE, and MLS',
          tag: 'Stage 3/4 · Symbolic Provers',
          fragments: 2,
          takeaway:
            'ProVerif compiles applied pi-calculus processes into Horn clauses for rapid automated proof of stateless protocols, whereas Tamarin uses multiset rewriting to verify stateful loops, ratchets, and mutable memory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    ProVerif (Applied Pi-Calculus → Horn Clauses)
                  </div>
                  <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Strength:</strong> Blazingly fast, fully automated resolution over unbounded sessions; excels at secrecy, correspondence assertions (<code>inj-event</code>), and weak equivalence.</li>
                    <li><strong>Limitation:</strong> Horn-clause abstraction drops state ordering (monotonically accumulating facts)—so mutable counters, key ratchets, or replay tables can trigger false attacks unless carefully encoded.</li>
                  </ul>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Tamarin Prover (Multiset Rewriting + Equational Theories)
                    </div>
                    <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Strength:</strong> Models exact mutable state transitions (ratchet epochs, key deletion, revocation trees) with backward constraint solving + interactive/oracle proof guidance.</li>
                      <li><strong>Landmark Wins:</strong> Verified <strong>TLS 1.3</strong> (Cremers et al.), <strong>WireGuard</strong>, <strong>5G-AKA</strong> (exposing linkability flaws), <strong>Signal</strong>, and <strong>MLS TreeKEM</strong>!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="research" title="Bridging to Computational Machine-Checked Proofs (CryptoVerif & EasyCrypt)">
                  When symbolic proofs aren&apos;t enough—such as exact <MathFormula tex="2^{-128}" /> nonce bounds or
                  IND-CPA reductions—teams pair <code>Tamarin</code>/<code>ProVerif</code> with{' '}
                  <strong>CryptoVerif</strong> (used on TLS 1.3, Signal, and WireGuard) or <strong>F*/HACL*</strong>{' '}
                  to tie symbolic trace properties directly to verified C/Rust implementations!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Tamarin discovered real bugs during TLS 1.3 draft reviews (e.g., subtle 0-RTT / PSK
                authentication ambiguities before RFC 8446 froze the transcript hash) and exposed privacy linkability in
                the 3GPP 5G-AKA mobile authentication standard before deployment!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Comprehensive Symbolic Analysis of TLS 1.3',
              authors: 'Cas Cremers, Marko Horvat, Jonathan Hoyland, Sam Scott, Thyla van der Merwe',
              venue: 'ACM CCS',
              year: 2017,
            },
          ],
        },
        {
          id: 'ohttp-proverif-check',
          title: 'Retrieval Check: OHTTP, Mixnets & ProVerif vs. Tamarin',
          tag: 'Check · Stage 3/4',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="Which statement correctly distinguishes OHTTP, Sphinx Mixnets, ProVerif, and Tamarin?"
              options={[
                {
                  id: 'a',
                  label: 'OHTTP (RFC 9458) defeats a Global Passive Adversary because HPKE pads all requests to 64 KB and introduces random Poisson delays.',
                },
                {
                  id: 'b',
                  label: 'OHTTP splits IP (Relay) from BHTTP payload (Gateway) at low latency but does not resist a GPA; Sphinx mixnets resist GPA via uniform packets + delays + cover traffic; Tamarin handles mutable ratchet state more naturally than ProVerif Horn clauses.',
                },
                {
                  id: 'c',
                  label: 'ProVerif verifies computational IND-CCA2 bounds in bits, while Tamarin checks only C/Rust memory safety.',
                },
                {
                  id: 'd',
                  label: 'Tor 3-hop onion routing uses Poisson mixing delays at every relay, eliminating ingress/egress timing correlation.',
                },
              ]}
              correctId="b"
              explanation="OHTTP removes client IPs from Gateway logs with ~1-hop latency, assuming non-collusion and not defending against GPA timing analysis. Sphinx mixnets add uniform packet lengths, delays, and dummy traffic to defeat GPA. Tamarin's multiset rewriting natively models mutable state (ratchets/epochs) where ProVerif's monotonic Horn clauses can over-approximate."
            />
          ),
          notes: (
            <>
              <p>
                Keep straight: both <code>ProVerif</code> and <code>Tamarin</code> are <em>symbolic</em> (Dolev–Yao)
                provers; computational bitstring reduction provers are <code>CryptoVerif</code> and <code>EasyCrypt</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-mls-pq-hpke-auditing-lab',
      number: '7.4',
      title: '2024–2026 MLS + PQ HPKE, Spec Audits & Interactive Lab',
      depth: 'sota',
      summary:
        '2024–2026 MLS (RFC 9420) TreeKEM + post-quantum HPKE compositions, auditing protocol specifications for reflection/UKS/downgrade/OPRF bugs, CLI verification harnesses, and PakeHpkeVerifyLab.',
      prerequisites: ['Section 7.3 (OHTTP, ProVerif, Tamarin)', 'Chapter 6 (MLS TreeKEM)'],
      terms: [
        'MLS TreeKEM + PQ HPKE',
        'X-Wing / ML-KEM HPKE',
        'Protocol Spec Audit',
        'Downgrade Sentinel',
        'Injective Agreement',
      ],
      slides: [
        {
          id: 'sota-mls-pq-hpke-2026',
          title: '2024–2026 SOTA: MLS (RFC 9420) TreeKEM + Post-Quantum HPKE & OPAQUE RFC 9807',
          subtitle: 'Composing hybrid ML-KEM + X25519 inside RFC 9180 HPKE to upgrade 50,000-member MLS group trees against HNDL',
          tag: 'Stage 5 · 2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'MLS (RFC 9420) relies on HPKE EncryptWithLabel to update its O(log N) TreeKEM ratchet tree; swapping DHKEM for hybrid post-quantum KEMs (e.g., X-Wing / ML-KEM-768 + X25519) upgrades entire E2EE group messaging stacks to quantum-resilient PCS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Why MLS (RFC 9420) Uses HPKE at Every TreeKEM Node
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In Chapter 6 we saw MLS scale group E2EE to <MathFormula tex="N = 50{,}000" /> members in{' '}
                    <MathFormula tex="O(\log N)" /> updates. Every <code>Commit</code> and <code>Welcome</code>{' '}
                    encrypts new copath secrets to sibling subtrees using <strong>HPKE Base</strong>:{' '}
                    <code>HPKE.Seal(pk_node, info = EncryptWithLabel("MLS 1.0 TreeKEM", GroupContext), path_secret)</code>.
                    Binding <code>GroupContext</code> (group ID, epoch, tree hash, confirmed transcript) inside HPKE{' '}
                    <code>info</code> prevents cross-epoch or cross-group replay!
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2024–2026 PQ-HPKE &amp; Ciphersuite Extensions
                    </div>
                    <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><strong>PQ KEMs in HPKE:</strong> IETF CFRG/HPKE extensions introduce <code>ML-KEM-768</code> and hybrid <code>X-Wing</code> (<code>X25519 + ML-KEM-768</code>, 1,120 B ciphertext) directly into RFC 9180&apos;s KEM registry (<code>Auth</code> mode is dropped for pure lattice KEMs since ML-KEM lacks non-interactive DH!).</li>
                      <li><strong>OPAQUE (RFC 9807) Rollouts:</strong> Production deployment for passwordless-recovery E2EE cloud backups and zero-knowledge-password logins.</li>
                      <li><strong>Apple Private Cloud Compute &amp; Mozilla/Fastly OHTTP:</strong> Mainstream RFC 9458 adoption separating telemetry/AI queries from client IP.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="invariant" title="Important PQ-HPKE Architectural Shift: No Non-Interactive Auth Mode">
                  Classical <code>DHKEM</code> supported HPKE <code>Auth</code> (<MathFormula tex="\text{DH}(sk_S, pk_R)" />)
                  because Diffie–Hellman is non-interactive. Pure KEMs like <strong>ML-KEM (FIPS 203)</strong> and
                  hybrid <strong>X-Wing</strong> do <em>not</em> have a static-static DH operation—so PQ-HPKE runs in{' '}
                  <code>Base</code> (or <code>PSK</code>) mode and pairs with an explicit signature (e.g.,{' '}
                  <code>ML-DSA</code> / <code>Ed25519</code>) inside MLS <code>FramedContentAuthData</code>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly MLS&apos;s modular HPKE abstraction pays off for post-quantum agility (Ch 8 &amp; Ch
                12): updating the MLS <code>CipherSuite</code> from X25519 HPKE to hybrid PQ-HPKE changes only the KEM
                ciphertext size along the <MathFormula tex="\log_2 N" /> copath (from ~32 B to ~1,120 B per node),
                preserving the entire TreeKEM state machine—which is actively verified in Tamarin/ProVerif!
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 9420: The Messaging Layer Security (MLS) Protocol',
              authors: 'R. Barnes, B. Beurdouche, R. Robert, J. Millican, E. Omara, K. Cohn-Gordon',
              venue: 'IETF',
              year: 2023,
            },
          ],
        },
        {
          id: 'protocol-spec-audit-sizing',
          title: 'Production Spec Auditing, Formal Tooling CLI & Bandwidth Sizing',
          subtitle: 'Systematic audit methodology for downgrade, reflection, UKS, and OPRF leaks + ProVerif/Tamarin CLI',
          tag: 'Stage 6 · Principal Spec Audit',
          fragments: 2,
          takeaway:
            'Before writing code, audit every auth/protocol RFC or internal spec against 6 failure axes (role tags, transcript hashes, HPKE `info`, UKS proof-of-possession, downgrade sentinels, and symbolic-vs-timing gaps) and verify invariants in ProVerif/Tamarin.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Formal Verification & OHTTP Protocol Inspection Harness"
                filename="verify_protocol.sh"
                language="bash"
                code={VERIFY_CLI_CODE}
                steps={[
                  {
                    title: 'Run ProVerif Injective Agreement & Secrecy',
                    lines: [1, 2, 3, 4],
                    tag: 'ProVerif',
                    explanation:
                      'Checks unbounded-session secrecy of session keys and inj-event correspondence (every client accept maps 1-to-1 to a unique server init—catching replay and UKS!).',
                  },
                  {
                    title: 'Prove Stateful Epoch & PCS Lemmas in Tamarin',
                    lines: [6, 7, 8, 9],
                    tag: 'Tamarin',
                    explanation:
                      'Models mutable ratchet state / TreeKEM epochs and verifies Post-Compromise Security + resistance to reflection/UKS attacks.',
                  },
                  {
                    title: 'Inspect RFC 9458 OHTTP Binary Encapsulation',
                    lines: [11, 12, 13, 14],
                    tag: 'OHTTP Wire',
                    explanation:
                      'Confirms explicit key_id + KEM/KDF/AEAD suite prefix and ensures Relay forwards ciphertext without injecting identifying client headers.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Principal Spec Audit Checklist (6 Mandatory Checks)
                    </div>
                    <ol style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Reflection:</strong> Distinct directional role strings inside every MAC/signature.</li>
                      <li><strong>UKS:</strong> Both peer IDs + public keys bound into KDF &amp; Proof-of-Possession on CA keys.</li>
                      <li><strong>Downgrade:</strong> Full ClientHello/Offer/Suite list covered by <code>Transcript-Hash</code>.</li>
                      <li><strong>HPKE <code>info</code>:</strong> Unique app + version + endpoint URI string passed to Setup.</li>
                      <li><strong>OPRF:</strong> Constant-time blind check + HSM/KMS-isolated key + masked error responses.</li>
                      <li><strong>Side-Channel Bridge:</strong> Complement Tamarin proof with constant-time <code>dudect</code> checks (Ch 12).</li>
                    </ol>
                  </div>

                  <Fragment index={2}>
                    <div className="panel-box" style={{ borderLeft: '3px solid var(--teal)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                        Production Sizing Math (OPAQUE, OHTTP &amp; PQ MLS)
                      </div>
                      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        <li><strong>OPAQUE Login:</strong> 3 messages (~350 B total) + client Argon2id (64 MiB, ~50–150 ms mobile) offloading CPU cost from your auth servers!</li>
                        <li><strong>OHTTP Capsule Overhead:</strong> 7 B header + 32 B X25519 <code>enc</code> + 16 B AEAD tag = <strong>55 B</strong> (or ~1,143 B with X-Wing PQ KEM).</li>
                        <li><strong>PQ MLS Commit (N=4,096):</strong> <MathFormula tex="\log_2(4096) = 12" /> copath HPKE ciphertexts × 1,120 B ≈ <strong>13.4 KB</strong> per member update.</li>
                      </ul>
                    </div>
                  </Fragment>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Highlight the hidden scaling win of <strong>OPAQUE</strong>: in classic HTTPS + Argon2id, running 64 MiB
                Argon2id at 10,000 logins/sec burns huge server RAM/CPU or creates DoS amplification. In OPAQUE, the{' '}
                <em>client</em> executes Argon2id locally on its unblinded OPRF output, while the server only performs a
                single ~30 µs Ristretto255 scalar multiply + 3DH!
              </p>
            </>
          ),
        },
        {
          id: 'pake-hpke-verify-lab',
          title: 'Interactive Lab: OPAQUE OPRF, HPKE, OHTTP & Dolev–Yao Protocol Audit',
          subtitle: 'Step-0 Predict → Observe → Explain across exact Z_47* OPRF blinding, RFC 9180 HPKE, OHTTP & UKS/Reflection traces',
          tag: 'Stage 6 · Interactive Lab',
          fragments: 0,
          visual: <PakeHpkeVerifyLab />,
          notes: (
            <>
              <p>
                Step through all 4 scenarios: test how changing the client blind <MathFormula tex="r" /> leaves the
                unblinded OPRF output <MathFormula tex="H(pw)^{k_s}" /> invariant, toggle HPKE <code>info</code> context
                binding, compare OHTTP vs. Tor vs. Sphinx Mixnet visibility against a Global Passive Adversary, and watch
                how binding identities &amp; roles inside the signed transcript kills UKS/reflection attacks.
              </p>
            </>
          ),
        },
        {
          id: 'mls-pq-hpke-audit-check',
          title: 'Retrieval Check: MLS + PQ-HPKE & Spec Auditing',
          tag: 'Check · Stage 5/6',
          fragments: 0,
          visual: (
            <CheckQuestion
              prompt="When migrating MLS (RFC 9420) TreeKEM from X25519 HPKE to a pure post-quantum KEM like ML-KEM-768 or hybrid X-Wing, why can’t HPKE simply use Mode Auth (0x02) for sender authentication, and what must remain inside HPKE `info`?"
              options={[
                {
                  id: 'a',
                  label: 'ML-KEM is too slow for HPKE Mode Auth, and `info` must contain the user’s Argon2id password.',
                },
                {
                  id: 'b',
                  label: 'HPKE Mode Auth requires a 32-bit sequence counter, whereas ML-KEM only supports 64-bit counters.',
                },
                {
                  id: 'c',
                  label: 'Lattice KEMs (ML-KEM / X-Wing) lack a non-interactive static-static DH operation, so PQ-HPKE runs in Base/PSK mode while MLS signs commits explicitly; HPKE `info` must still bind the MLS GroupContext (epoch, group ID, tree hash) to block cross-epoch replay.',
                },
                {
                  id: 'd',
                  label: 'PQ-HPKE replaces TreeKEM’s O(log N) copath with O(1) broadcast encryption, removing the need for `info`.',
                },
              ]}
              correctId="c"
              explanation="Unlike Diffie–Hellman (DHKEM), general IND-CCA2 KEMs such as ML-KEM-768 and X-Wing do not support non-interactive AuthEncap(pk_R, sk_S). Therefore PQ-HPKE uses Base/PSK mode alongside MLS's explicit signature layer, while still binding GroupContext in `info` so ciphertexts cannot replay across epochs or groups."
            />
          ),
          notes: (
            <>
              <p>
                Next in Chapter 8, we examine Post-Quantum Cryptography (FIPS 203/204/205) in full lattice and
                hybrid-handshake detail—now grounded in both TLS 1.3 (Ch 6) and PQ-HPKE/MLS (Ch 7)!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
