import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { DoubleRatchetKeyLab } from './labs/DoubleRatchetKeyLab';

function DoubleRatchetChainsSvg() {
  return (
    <svg
      viewBox="0 0 840 364"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Signal Double Ratchet architecture showing the top Root Key DH Ratchet feeding fresh Curve25519 entropy into the left Symmetric Sending Chain (CKs) for Forward Secrecy and the right Symmetric Receiving Chain (CKr) plus MKSKIPPED cache for out-of-order messages"
    >
      {/* Top Root Chain Connectors */}
      <line x1="186" y1="60" x2="222" y2="60" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="422" y1="60" x2="458" y2="60" stroke="var(--teal)" strokeWidth="1.8" />
      <line x1="658" y1="60" x2="688" y2="60" stroke="var(--ok)" strokeWidth="1.8" />

      {/* Downward feeds from Root Chain to CKs_0 and CKr_0 */}
      <line x1="322" y1="92" x2="322" y2="114" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="322" y1="114" x2="90" y2="114" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="90" y1="114" x2="90" y2="148" stroke="var(--accent)" strokeWidth="1.6" />

      <line x1="558" y1="92" x2="558" y2="114" stroke="var(--teal)" strokeWidth="1.6" />
      <line x1="558" y1="114" x2="498" y2="114" stroke="var(--teal)" strokeWidth="1.6" />
      <line x1="498" y1="114" x2="498" y2="148" stroke="var(--teal)" strokeWidth="1.6" />

      {/* Top Row: DH Ratchet (Root Chain) */}
      <text x="420" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1. DIFFIE–HELLMAN ROOT RATCHET (POST-COMPROMISE SECURITY)
      </text>

      <rect x="26" y="30" width="160" height="62" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="106" y="51" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X3DH Secret SK
      </text>
      <text x="106" y="68" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        RK_0 + Bob DHb0
      </text>
      <text x="106" y="82" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Initial session anchor
      </text>

      <rect x="222" y="30" width="200" height="62" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="322" y="50" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        KDF_RK(RK_0, DH(DHa0,DHb0))
      </text>
      <text x="322" y="67" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        -&gt; (RK_1, CKs_0)
      </text>
      <text x="322" y="82" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Alice&apos;s send turn
      </text>

      <rect x="458" y="30" width="200" height="62" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="558" y="50" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        KDF_RK(RK_1, DH(DHa0,DHb1))
      </text>
      <text x="558" y="67" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        -&gt; (RK_2, CKr_0)
      </text>
      <text x="558" y="82" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Bob replies w/ DHb1
      </text>

      <rect x="688" y="30" width="126" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="751" y="52" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        PCS Healing
      </text>
      <text x="751" y="68" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fresh DH locks out
      </text>
      <text x="751" y="81" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        prior state leaks
      </text>

      {/* Left Panel: Symmetric Sending Chain */}
      <rect x="26" y="128" width="374" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="213" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        2. SENDING CHAIN (CKs) · FORWARD SECRECY
      </text>

      <line x1="132" y1="172" x2="164" y2="172" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="252" y1="172" x2="284" y2="172" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="90" y1="194" x2="90" y2="218" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="208" y1="194" x2="208" y2="218" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="328" y1="194" x2="328" y2="218" stroke="var(--border-strong)" strokeWidth="1.4" />

      <rect x="46" y="152" width="86" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="89" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">CKs_0</text>
      <text x="89" y="185" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">erased</text>

      <rect x="164" y="152" width="88" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="208" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">CKs_1</text>
      <text x="208" y="185" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">erased</text>

      <rect x="284" y="152" width="90" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="329" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">CKs_2</text>
      <text x="329" y="185" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">active</text>

      <rect x="46" y="218" width="86" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="89" y="239" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">MK_0 (msg 0)</text>

      <rect x="164" y="218" width="88" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="208" y="239" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">MK_1 (msg 1)</text>

      <rect x="284" y="218" width="90" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="329" y="239" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">MK_2 (msg 2)</text>

      <text x="213" y="278" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        KDF_CK(CK) = (HMAC(CK, 0x02), HMAC(CK, 0x01)) · One-way!
      </text>

      {/* Right Panel: Symmetric Receiving Chain + MKSKIPPED */}
      <rect x="434" y="128" width="380" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="624" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        3. RECEIVING CHAIN (CKr) &amp; MKSKIPPED CACHE
      </text>

      <line x1="540" y1="172" x2="572" y2="172" stroke="var(--teal)" strokeWidth="1.6" />
      <line x1="660" y1="172" x2="692" y2="172" stroke="var(--teal)" strokeWidth="1.6" />

      <rect x="454" y="152" width="86" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="497" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">CKr_0</text>
      <text x="497" y="185" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">skipped</text>

      <rect x="572" y="152" width="88" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="616" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">CKr_1</text>
      <text x="616" y="185" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">skipped</text>

      <rect x="692" y="152" width="102" height="42" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="743" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">CKr_2</text>
      <text x="743" y="185" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Nr = 2</text>

      <rect x="454" y="212" width="340" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.3" />
      <text x="624" y="231" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        MKSKIPPED[(DHb1, 0)] = MK_0  (pop &amp; delete on arrival)
      </text>
      <text x="624" y="247" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Bounded by MAX_SKIP (e.g. 1000) before stepping CKr to block DoS
      </text>

      <text x="624" y="278" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Each message header carries (DH_pub, N, PN) + AEAD ciphertext
      </text>

      {/* Bottom Summary Bar */}
      <rect x="26" y="308" width="788" height="40" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="42" y="325" fontSize="10" fontWeight="700" fill="var(--text)">
        Dual Ratchet Separation of Duties:
      </text>
      <text x="42" y="340" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Symmetric KDF (per-message) = Forward Secrecy | Curve25519 DH Ping-Pong (per-turn) = Post-Compromise Security.
      </text>
    </svg>
  );
}

export const asyncE2eeAndMlsTopic: Topic = {
  id: 'async-e2ee-double-ratchet-mls',
  number: '6.2',
  title: 'Asynchronous E2EE: X3DH, Double Ratchet & MLS',
  summary:
    'See how X3DH establishes shared secrets while recipients are offline, how the Signal Double Ratchet combines symmetric FS chains with DH PCS ping-pong, and how MLS TreeKEM (RFC 9420) scales groups to O(log n).',
  status: 'ready',
  sections: [
    {
      id: 'x3dh-double-ratchet-mls',
      number: '6.3',
      title: 'Asynchronous E2EE — X3DH, Double Ratchet & MLS',
      depth: 'sota',
      summary:
        'PreKey bundles and Extended Triple Diffie-Hellman (X3DH); Signal Double Ratchet symmetric KDF chains, DH ping-pong, and bounded MKSKIPPED caches; interactive DoubleRatchetKeyLab; and MLS TreeKEM (RFC 9420) O(log n) group key agreement.',
      terms: [
        'X3DH',
        'PreKey Bundle',
        'Signed PreKey',
        'One-Time PreKey',
        'Double Ratchet',
        'MAX_SKIP',
        'MLS',
        'TreeKEM',
      ],
      slides: [
        {
          id: 'x3dh-asynchronous-prekey-bundle',
          title: 'Asynchronous Handshakes: PreKey Bundles & X3DH',
          subtitle: 'Extended Triple Diffie–Hellman (X3DH) completes a mutually authenticated handshake while Bob sleeps',
          tag: 'Concept · Signal X3DH',
          fragments: 2,
          takeaway:
            'Extended Triple Diffie–Hellman (X3DH) lets Alice derive a forward-secret key SK for an offline Bob using 3 DHs (when OPK_B is exhausted) or 4 DHs (when OPK_B is present).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <strong>E2EE</strong> (<em>End-to-End Encryption</em>) lets Alice message Bob even when Bob&apos;s phone
                is offline. <strong>Extended Triple Diffie–Hellman (X3DH)</strong> combines Bob&apos;s server-hosted
                PreKey bundle with Alice&apos;s ephemeral key <code>EK_A</code>: it runs <strong>3 DHs</strong> (
                <code>DH1..DH3</code>) if One-Time PreKeys are exhausted, or <strong>4 DHs</strong> (
                <code>DH1..DH4</code>) when <code>OPK_B</code> is present.
              </div>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Identity Key (<code>IK_B</code>)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Bob&apos;s long-term Curve25519 key (safety number / QR fingerprint). Proves who Bob is across
                    sessions, never deleted while the device lives.
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Signed PreKey (<code>SPK_B</code>)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Medium-term X25519 key signed by <code>IK_B</code> (rotated weekly/monthly) so an untrusted server
                    cannot swap in fake PreKeys without forging <code>IK_B</code>&apos;s signature.
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. One-Time PreKey (<code>OPK_B</code>)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    A batch of single-use ephemeral X25519 keys uploaded by Bob. The server hands out one{' '}
                    <code>OPK_B</code> to Alice and <strong>deletes it immediately</strong>.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.65rem 0.9rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                    Extended Triple Diffie–Hellman (X3DH) Key Derivation
                  </div>
                  <MathFormula
                    tex="\text{DH}_1 = \text{DH}(IK_A, SPK_B),\quad \text{DH}_2 = \text{DH}(EK_A, IK_B),\quad \text{DH}_3 = \text{DH}(EK_A, SPK_B),\quad \text{DH}_4 = \text{DH}(EK_A, OPK_B)"
                    display
                  />
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    <MathFormula tex="SK = \text{HKDF}(\text{DH}_1 \parallel \text{DH}_2 \parallel \text{DH}_3 \parallel [\text{DH}_4])" />
                    . Alice sends <code>(IK_A, EK_A, OPK_B_id)</code> plus her encrypted first message—when Bob wakes up,
                    he computes the exact same 4 DHs (or 3 if <code>OPK_B</code> was absent) and deletes <code>OPK_B</code>!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Why All Four DH Terms Are Required">
                  <code>DH1</code> &amp; <code>DH2</code> provide mutual authentication (binding both{' '}
                  <code>IK_A</code> and <code>IK_B</code>). <code>DH3</code> &amp; <code>DH4</code> provide immediate{' '}
                  <strong>Forward Secrecy</strong>: once Bob deletes <code>OPK_B</code> (and later rotates{' '}
                  <code>SPK_B</code>), even stealing <code>IK_A</code> and <code>IK_B</code> cannot recover{' '}
                  <code>SK</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice what happens if a malicious server lies and claims Bob ran out of One-Time PreKeys (forcing
                triple-DH without <code>DH4</code>): Forward Secrecy for Alice&apos;s initial message falls back to
                Bob&apos;s medium-term <code>SPK_B</code> until Bob rotates it or replies via the Double Ratchet.
              </p>
              <p>
                Also note: X3DH gives <strong>cryptographic deniability</strong> because Bob could have simulated the
                exact same transcript using his own private keys (unlike an Ed25519 signature over every chat message).
              </p>
            </>
          ),
        },
        {
          id: 'signal-double-ratchet-architecture',
          title: 'Signal Double Ratchet: Symmetric KDF (FS) + DH Ping-Pong (PCS)',
          subtitle: 'Two interlocking ratchets give per-message Forward Secrecy and self-healing Post-Compromise Security',
          tag: 'Mechanism · Double Ratchet',
          fragments: 1,
          takeaway:
            'The symmetric KDF chain gives per-message Forward Secrecy by erasing old keys, while the Curve25519 DH ping-pong ratchet restores Post-Compromise Security on every reply turn.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <DoubleRatchetChainsSvg />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)', padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      Symmetric Chain vs. DH Ratchet Roles
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If Alice sends 10 texts before Bob replies, only <code>KDF_CK</code> runs 10 times (zero DH
                      latency, full FS). The moment Bob replies with a fresh <code>DHb1</code>, <code>KDF_RK</code>{' '}
                      injects unguessable Curve25519 entropy for <strong>PCS healing</strong>.
                    </div>
                  </div>

                  <div className="panel-box" style={{ borderLeft: '4px solid var(--teal)', padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.2rem' }}>
                      <code>MKSKIPPED</code> Dictionary &amp; <code>MAX_SKIP</code> Bound
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      UDP/mobile push reordering means msg <code>N=5</code> may arrive before <code>N=3</code>. The
                      receiver steps <code>CKr</code> forward, caches skipped <code>MK_3, MK_4</code> in{' '}
                      <code>MKSKIPPED</code> (deleted immediately upon use), and enforces <code>N - Nr &lt;= MAX_SKIP</code>{' '}
                      before advancing <code>CKr</code> to block OOM/CPU DoS.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the 3 numbered regions of the Double Ratchet diagram:</strong> At the top (
                <strong>1. DH Root Ratchet</strong>), each time the speaker switches turns, a fresh Curve25519 key
                (<code>DHa0</code>, <code>DHb1</code>, ...) feeds into <code>KDF_RK</code> to reset the Root Key{' '}
                <code>RK</code> and spawn a fresh chain key—giving <strong>PCS</strong> (<em>Post-Compromise
                Security</em>) self-healing. On the bottom left (<strong>2. Sending Chain CKs</strong>), every outgoing
                message cranks a fast one-way HMAC chain (<code>KDF_CK</code>) and erases the prior chain key, giving
                per-message <strong>FS</strong> (<em>Forward Secrecy</em>). On the bottom right (
                <strong>3. Receiving Chain CKr &amp; MKSKIPPED</strong>), if message <code>2</code> arrives before
                <code>0</code>, the receiver caches skipped keys <code>MK_0, MK_1</code> (bounded by{' '}
                <code>MAX_SKIP</code> to prevent DoS) and deletes each key the moment it decrypts.
              </p>
              <p>
                Watch a subtle PCS edge case: if an attacker steals Alice&apos;s state <code>(RK, DHa0_priv, CKs)</code>,
                Bob&apos;s very first reply with fresh <code>DHb1</code> still computes <code>DH(DHb1, DHa0)</code>—which
                the passive attacker can reproduce using stolen <code>DHa0_priv</code>! Full PCS locks the attacker out
                only when <strong>Alice replies</strong> with a fresh <code>DHa1</code> (tested live in the next lab).
              </p>
            </>
          ),
        },
        {
          id: 'lab-double-ratchet-simulator',
          title: 'Interactive Lab: Signal Double Ratchet & Key Healing',
          subtitle: 'Predict → Observe → Explain using real Curve25519 X25519 + HKDF-SHA256 derivations',
          tag: 'Interactive Lab · Step-0 POE',
          takeaway:
            'Stepping real X25519 + HMAC-SHA256 chains confirms that symmetric leaks leave past messages safe (FS), while a full DH ping-pong locks out passive state thieves (PCS).',
          visual: <DoubleRatchetKeyLab />,
          notes: (
            <>
              <p>
                Walk through all four presets in order:
              </p>
              <ol>
                <li>
                  <strong>1. Normal Ping-Pong:</strong> Observe <code>KDF_CK</code> rotating <code>CKs</code> on
                  consecutive sends vs. <code>KDF_RK</code> rotating <code>RK</code> on speaker turns.
                </li>
                <li>
                  <strong>2. Chain Leak (FS):</strong> Compromising <code>CKs_2</code> leaves erased <code>MK_0</code>{' '}
                  unrecoverable, but exposes <code>MK_2</code> until a DH ratchet occurs.
                </li>
                <li>
                  <strong>3. Full Compromise -&gt; PCS:</strong> Watch why Bob&apos;s first reply alone still shares{' '}
                  <code>DH(DHb1, DHa0_stolen)</code>, and why Alice&apos;s fresh <code>DHa1</code> completely heals{' '}
                  <code>RK</code>.
                </li>
                <li>
                  <strong>4. Skipped &amp; MAX_SKIP:</strong> Watch <code>MKSKIPPED</code> handle out-of-order delivery
                  and reject forged high counters <code>N=5000</code> prior to running KDF loops.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'mls-treekem-group-scaling',
          title: 'Scaling Group E2EE: O(n) Pairwise vs. O(log n) MLS TreeKEM',
          subtitle: 'Messaging Layer Security (RFC 9420) replaces linear fan-out with a binary Ratchet Tree',
          tag: 'SOTA · RFC 9420 MLS',
          fragments: 1,
          takeaway:
            'Pairwise Double Ratchet costs O(n) per message and Sender Keys lack group PCS; MLS TreeKEM (RFC 9420) achieves O(log n) group commits with full FS and PCS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Pairwise Double Ratchet
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Encrypts every message separately for all <code>N - 1</code> peers. Gives FS + PCS, but costs{' '}
                    <strong>O(N)</strong> ciphertexts per message—unusable at <code>N = 5,000</code>.
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Sender Keys (Signal Groups)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Broadcasts 1 symmetric ciphertext per message (<code>O(1)</code> send!), but rotating keys on
                    every member removal costs <strong>O(N)</strong> pairwise re-distribution.
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. MLS TreeKEM (RFC 9420)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Places <code>N</code> members at leaves of a binary{' '}
                    <strong>Hybrid Public Key Encryption (HPKE, RFC 9180)</strong> Ratchet Tree. Updating a leaf key
                    encrypts a Commit <code>UpdatePath</code> only to <strong>⌈log₂ N⌉</strong> co-path nodes—giving{' '}
                    <strong>O(log N)</strong> group PCS + FS!
                  </div>
                </div>
              </div>

              <MetricChart
                title="Public-Key Encryptions Required to Heal / Remove a Member (N = 4,096 Group)"
                defaultScale="log"
                items={[
                  {
                    label: 'Pairwise / Sender-Key Re-key (O(N))',
                    sublabel: '4,095 individual peer HPKE / Double Ratchet encryptions',
                    value: 4095,
                    displayValue: '4,095 ops',
                    tone: 'danger',
                  },
                  {
                    label: 'MLS TreeKEM UpdatePath (O(log₂ N))',
                    sublabel: '12 co-path HPKE encryptions along tree height ⌈log₂ 4096⌉',
                    value: 12,
                    displayValue: '12 ops (341× less)',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: Data messages in both Sender Keys and MLS encrypt once symmetrically using the shared epoch secret (O(1)); the bottleneck is membership changes and PCS healing commits."
              />

              <Fragment index={1}>
                <Callout kind="research" title="MLS Delivery Service & Epoch Consistency">
                  Every MLS <code>Commit</code> advances a monotonic <code>epoch</code> counter and hashes the entire
                  tree state into <code>confirmed_transcript_hash</code>, ensuring all <code>N</code> participants agree
                  on the exact group roster and epoch secret—preventing silent split-brain attacks.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how TreeKEM works in RFC 9420: each internal node in the binary tree holds an HPKE keypair whose
                private key is known to all members in its subtree. When Alice updates her leaf secret (or removes a
                compromised member Bob), she hashes fresh secrets straight up her direct path to the root (changing the
                group epoch secret) and HPKE-encrypts each intermediate path secret to the <em>sibling</em> subtree along
                her co-path—requiring only <code>⌈log₂ N⌉</code> ciphertexts when the tree is unblanked!
              </p>
            </>
          ),
        },
        {
          id: 'check-double-ratchet-and-mls',
          title: 'Diagnostic Check: X3DH, Double Ratchet & MLS TreeKEM',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.3',
          takeaway:
            'In Double Ratchet, a passive state thief can still follow the next inbound DH until the compromised peer emits a fresh DH key, while MLS TreeKEM scales group PCS commits to O(log n).',
          visual: (
            <CheckQuestion
              scenario="An attacker dumps Alice's complete Signal Double Ratchet state (RK, DHa0_priv, CKs, CKr) while Alice is idle. Bob (uncompromised) then sends a reply carrying a brand-new ephemeral keypair DHb1, and Alice later replies with a brand-new keypair DHa1."
              prompt="At which exact protocol event does the passive attacker lose the ability to derive the new Root Key (RK) and future Message Keys?"
              options={[
                {
                  id: 'a',
                  label: 'When Alice replies with fresh DHa1, because DH(DHa1, DHb1) needs a private key not leaked',
                  detail: 'Only then are both halves of the Curve25519 exchange unknown to the passive thief.',
                },
                {
                  id: 'b',
                  label: 'Immediately when Bob sends DHb1, because Bob’s new private key never existed on Alice’s device',
                  detail: 'Bob’s single DH step alone renders DH(DHb1, DHa0) unpredictable from Alice’s stolen RAM.',
                },
                {
                  id: 'c',
                  label: 'Never during the session, because X3DH Identity Keys remain fixed until the app is reinstalled',
                  detail: 'Long-term IK_A and IK_B continually feed into KDF_RK on every Double Ratchet reply turn.',
                },
                {
                  id: 'd',
                  label: 'Only after MKSKIPPED reaches MAX_SKIP, triggering a forced symmetric KDF reset to RK_0',
                  detail: 'Overflowing the skipped-key dictionary clears leaked symmetric chain material automatically.',
                },
              ]}
              correctId="a"
              explanation="When Bob sends DHb1, he computes DH(DHb1, DHa0) = DH(DHa0_priv, DHb1_pub). Because the attacker already stole Alice's DHa0_priv and sees DHb1_pub on the wire, the attacker can still compute that intermediate shared secret and follow Bob's incoming chain! Full Post-Compromise Security (PCS) heals the session as soon as Alice generates a fresh uncompromised DHa1 and computes DH(DHa1, DHb1)—now neither DHa1_priv nor DHb1_priv is known to the passive attacker."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Trace both inputs to Bob&apos;s next Root Key step:{' '}
                <code>DH(DHb1, DHa0)</code> mixes Bob&apos;s fresh private key <code>DHb1_priv</code> with Alice&apos;s{' '}
                <em>already-stolen</em> <code>DHa0_priv</code>—so by Diffie–Hellman symmetry, the thief computes the
                exact same shared secret from <code>DH(DHa0_priv, DHb1_pub)</code>! Healing completes only when Alice
                generates a brand-new uncompromised key <code>DHa1</code> and sends <code>DH(DHa1, DHb1)</code>: now
                neither private key belongs to the attacker (Cohn-Gordon et al. Double Ratchet proof).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
