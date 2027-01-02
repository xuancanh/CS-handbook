import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function PathOramTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 285"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Path ORAM architecture: Client stores PositionMap and small Stash; Server stores encrypted binary tree of Z=4-block buckets. Reading Block B1 fetches Path(L2), remaps B1 to a fresh random leaf L1, and greedily evicts blocks back down Path(L2)."
    >
      <defs>
        <marker id="oram-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="812" height="265" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Path ORAM (Stefanov et al., 2013): O(log N) Bandwidth &amp; Oblivious Access Pattern Hiding
      </text>

      {/* Client Box */}
      <rect x="28" y="52" width="248" height="206" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="152" y="74" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Trusted Client (O(N) tiny map / recursive)
      </text>
      <rect x="42" y="88" width="220" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="52" y="106" fontSize="9.8" fontWeight="700" fill="var(--text)">PositionMap [block → leaf]</text>
      <text x="52" y="124" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">B1: Leaf 2  →  remap Leaf 1!</text>
      <text x="52" y="142" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">B2: Leaf 0, B3: Leaf 3, B4: Leaf 1</text>

      <rect x="42" y="172" width="220" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="52" y="190" fontSize="9.8" fontWeight="700" fill="var(--teal)">Local Stash (O(log N) blocks w.h.p.)</text>
      <text x="52" y="208" fontSize="9.1" fill="var(--text-secondary)">Decrypt Path(L2), read/update B1,</text>
      <text x="52" y="224" fontSize="9.1" fill="var(--text-secondary)">re-encrypt &amp; push deep into Path(L2)</text>

      {/* Arrow */}
      <line x1="276" y1="155" x2="322" y2="155" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#oram-arr)" />

      {/* Server Tree Box */}
      <rect x="326" y="52" width="484" height="206" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="568" y="74" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Untrusted Server Binary Tree (Buckets of Z = 4 Encrypted Blocks + Dummies)
      </text>

      {/* Tree edges */}
      <line x1="568" y1="114" x2="452" y2="156" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="568" y1="114" x2="684" y2="156" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="452" y1="184" x2="394" y2="218" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="452" y1="184" x2="510" y2="218" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="684" y1="184" x2="626" y2="218" stroke="var(--ok)" strokeWidth="2.4" />
      <line x1="684" y1="184" x2="742" y2="218" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Root */}
      <rect x="518" y="88" width="100" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="568" y="106" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Root [Z=4]</text>

      {/* Level 1 */}
      <rect x="404" y="156" width="96" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="452" y="174" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Node 0..1</text>

      <rect x="636" y="156" width="96" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="684" y="174" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Node 2..3</text>

      {/* Leaves */}
      <rect x="350" y="218" width="88" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="394" y="236" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Leaf 0</text>

      <rect x="466" y="218" width="88" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="510" y="236" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Leaf 1</text>

      <rect x="582" y="218" width="88" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="626" y="236" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Leaf 2 (Hit)</text>

      <rect x="698" y="218" width="88" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="742" y="236" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Leaf 3</text>
    </svg>
  );
}

export const mpcPsiPirOramThresholdTopic: Topic = {
  id: 'mpc-psi-pir-oram-threshold',
  number: '10.2',
  title: 'PSI, Private Retrieval (PIR / ORAM) & Threshold Signatures (FROST / CGGMP21)',
  summary:
    'Compute intersections privately with OPRF-PSI, query public databases blindly via single-server RLWE PIR (FrodoPIR / Spiral), hide access patterns with Path ORAM, deploy FROST (RFC 9591) & CGGMP21 threshold signatures, and size WAN MPC fleets.',
  status: 'ready',
  sections: [
    {
      id: 'mpc-psi-pir-oram',
      number: '10.3',
      title: 'Private Set Intersection (PSI), RLWE PIR & Path ORAM',
      depth: 'internals',
      summary:
        'Why naive hash intersection leaks low-entropy inputs, DH/VOLE OPRF-PSI at 10M+ items, single-server RLWE PIR (FrodoPIR / Spiral), and Path ORAM O(log N) stash/tree eviction.',
      prerequisites: [
        'Section 10.2 (OT & SPDZ)',
        'Chapter 8 (LWE & RLWE)',
      ],
      terms: [
        'Private Set Intersection (PSI)',
        'OPRF-PSI',
        'Private Information Retrieval (PIR)',
        'FrodoPIR / Spiral',
        'Path ORAM',
        'Stash & Position Map',
      ],
      slides: [
        {
          id: 'psi-oprf-vs-naive-hash',
          title: 'Private Set Intersection (PSI): Why Naive SHA-256 Fails & OPRF-PSI',
          subtitle: 'Computing A ∩ B without leaking non-matching elements or falling to dictionary brute force',
          tag: 'Stage 3–4 · OPRF-PSI',
          fragments: 2,
          takeaway:
            'Hashing phone numbers or passwords with SHA-256(x) fails because the peer can brute-force the small domain offline; OPRF-PSI computes F_k(x) where only the key-holder controls k and never sees x.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Naive <code>SHA256(item)</code> Intersection Is Broken
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    If Client and Server exchange <code>SHA256(phone)</code> or <code>SHA256(email)</code> sets, Server
                    can precompute <code>SHA256</code> across all <MathFormula tex="10^{10}" /> possible 10-digit phone
                    numbers in seconds on one GPU—recovering <em>every</em> contact in Client&apos;s address book!
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      DH-OPRF PSI (Commutative Blind PRF)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Server holds secret key <MathFormula tex="k" /> (zero offline dictionary attack for Client!). Client
                      blinds item <MathFormula tex="x" /> as <MathFormula tex="U = [r]H(x)" /> in Ristretto255, Server
                      returns <MathFormula tex="V = [k]U" />, and Client unblinds <MathFormula tex="[r^{-1}]V = [k]H(x)" />{' '}
                      to compare against Server&apos;s <MathFormula tex="\{[k]H(y)\}" />!
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="research" title="High-Throughput SOTA: KKRT & Vector-OLE PSI (Cuckoo Hashing)">
                  For <MathFormula tex="10^7\text{--}10^8" /> elements, DH exponentiation per item is too slow. Modern{' '}
                  <strong>OPRF-PSI</strong> uses <strong>Cuckoo hashing</strong> (client puts each item into 1 of 3
                  candidate bins) + <strong>KKRT / Vector-OLE (VOLE) Silent OT</strong> symmetric OPRFs—intersecting{' '}
                  <MathFormula tex="10^6" /> elements in &lt;0.5 seconds!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Unbalanced PSI (Mobile Client vs. 1B-Row Server):</strong> When a thin phone holds 500 contacts
                and a server holds 1 billion records, sending 1B server OPRF tags is too big—production systems combine{' '}
                <strong>OPRF</strong> with <strong>Fully Homomorphic Encryption (RLWE)</strong> or <strong>bucketed prefix filtering</strong>{' '}
                so network bandwidth scales with the <em>smaller</em> set!
              </p>
            </>
          ),
          references: [
            {
              label: 'Efficient Batched Oblivious PRF with Applications to Private Set Intersection (KKRT)',
              authors: 'Kolesnikov, Kumaresan, Rosulek, Trieu',
              venue: 'ACM CCS',
              year: 2016,
            },
          ],
        },
        {
          id: 'pir-single-server-rlwe',
          title: 'Private Information Retrieval (PIR): Single-Server RLWE (FrodoPIR / Spiral)',
          subtitle: 'Fetching record DB[i] from an untrusted server without revealing index i—and without downloading DB',
          tag: 'Stage 3–5 · Single-Server PIR',
          fragments: 2,
          takeaway:
            'Single-server computational PIR encrypts a unit selection vector under LWE/RLWE so the server computes an inner product over DB blindly; SimplePIR/FrodoPIR and Spiral achieve sublinear queries at GB/s server throughput.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Multi-Server IT-PIR vs. Single-Server RLWE PIR
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>2-Server IT-PIR (Chor et al. 1995):</strong> Client sends <MathFormula tex="q_1 = r" /> to
                    Server 1 and <MathFormula tex="q_2 = r \oplus e_i" /> to Server 2—information-theoretically private{' '}
                    <em>if</em> the two servers never collude.
                    <br />
                    <strong>Single-Server PIR:</strong> Drops non-collusion completely by encrypting index{' '}
                    <MathFormula tex="i" /> under LWE/RLWE! Note: Server MUST touch every DB row once per query (otherwise
                    untouched rows reveal <MathFormula tex="\neq i" />), so optimization targets <strong>GB/s SIMD memory scan</strong> + tiny query size.
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2023–2025 SOTA: SimplePIR / FrodoPIR &amp; Spiral
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                        <li>
                          <strong>SimplePIR / FrodoPIR:</strong> View DB as a <MathFormula tex="\sqrt{N} \times \sqrt{N}" />{' '}
                          matrix <MathFormula tex="D" />. Precompute an offline hint <MathFormula tex="H = D \cdot A" />;
                          online query is a tiny LWE vector <MathFormula tex="A\mathbf{s} + \mathbf{e} + \Delta \mathbf{u}_i" />,
                          and server does pure native 32-bit/64-bit matrix-vector multiply at <strong>&gt;10 GB/s/core</strong>!
                        </li>
                        <li>
                          <strong>Spiral (Menon–Wu, S&amp;P 2022):</strong> Combines RLWE + RGSW query compression and
                          LWE-to-RLWE packing to shrink single-server PIR queries to ~14 KB with zero offline hint!
                        </li>
                      </ul>
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="production" title="Where Single-Server PIR Ships Today">
                  Apple&apos;s Live Caller ID Lookup (iOS 18) and Brave/Tor metadata-private blocklist queries deploy
                  single-server homomorphic PIR (with RLWE/shard batching) so servers resolve phone/URL lookups without
                  ever logging which query a user requested!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the two cards side-by-side:</strong> Left explains why plain{' '}
                <strong>PIR</strong> (<em>Private Information Retrieval</em>) either splits trust across 2 non-colluding
                servers (<code>IT-PIR</code>, sending <code>r</code> and <code>r ⊕ e_i</code>) or uses a single server
                with <code>LWE/RLWE</code> encryption so the server computes blindly across every row at GB/s SIMD speed.
                Right highlights 2023–2025 systems: <strong>SimplePIR / FrodoPIR</strong> precompute a client hint for
                blazing &gt;10 GB/s/core native matrix-vector scans, while <strong>Spiral</strong> packs queries with
                RLWE+RGSW down to ~14 KB with zero offline hint!
              </p>
              <p>
                <strong>Sublinear-Time Stateful PIR:</strong> While stateless single-server PIR must touch{' '}
                <MathFormula tex="\Omega(N)" /> bits per query, preprocessing PIR schemes (<em>Checklist</em>,{' '}
                <em>Piano</em>) download an <MathFormula tex="O(\sqrt{N})" /> local hint once so online queries touch
                only <MathFormula tex="O(\sqrt{N})" /> rows!
              </p>
            </>
          ),
          references: [
            {
              label: 'Spiral: Fast, High-Rate Single-Server PIR via FHE Composition',
              authors: 'Menon, Wu',
              venue: 'IEEE S&P',
              year: 2022,
            },
            {
              label: 'One Server for the Price of Two: Simple and Fast Single-Server Private Information Retrieval (SimplePIR)',
              authors: 'Henzinger, Hong, Corrigan-Gibbs, Meiklejohn, Vaikuntanathan',
              venue: 'USENIX Security',
              year: 2023,
            },
          ],
        },
        {
          id: 'path-oram-access-patterns',
          title: 'Oblivious RAM (Path ORAM): Hiding Memory & Storage Access Patterns',
          subtitle: 'Why AEAD encryption alone leaks which block you read—and how O(log N) tree eviction makes every access look uniform',
          tag: 'Stage 3–4 · Path ORAM',
          fragments: 2,
          takeaway:
            'Encrypted disk/cloud blocks still leak access-pattern frequencies; Path ORAM maintains a binary tree of Z=4 buckets where every read fetches Path(leaf), remaps the block to a fresh random leaf, and greedily evicts blocks back down.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PathOramTreeSvg />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      The Path ORAM Invariant
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every logical block <MathFormula tex="a" /> currently mapped to leaf{' '}
                      <MathFormula tex="x = \text{PositionMap}[a]" /> MUST reside either in the client&apos;s{' '}
                      <strong>Stash</strong> or inside some bucket on the unique root-to-<MathFormula tex="x" /> path{' '}
                      <MathFormula tex="\mathcal{P}(x)" />. Reading <MathFormula tex="a" /> reads <em>and</em> re-writes the
                      entire path <MathFormula tex="\mathcal{P}(x)" />—hiding reads vs. writes identically!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Stash Size Stays O(log N) (Bucket Capacity Z = 4)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Before writing back, client updates <MathFormula tex="\text{PositionMap}[a] \leftarrow \text{Uniform}(0..2^L-1)" />,
                      then greedily places every stash block into the <strong>deepest</strong> bucket along{' '}
                      <MathFormula tex="\mathcal{P}(x)" /> that still shares its prefix with the block&apos;s assigned leaf.
                      With <MathFormula tex="Z = 4" />, stash overflow probability decays exponentially!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the Path ORAM diagram left to right:</strong> The trusted client (left) keeps two
                tiny structures: a <code>PositionMap</code> mapping logical block <code>B1</code> to a random leaf{' '}
                <code>Leaf 2</code>, and a small local <code>Stash</code>. When reading <code>B1</code>, the client
                downloads the entire green root-to-leaf path (<code>Root → Node 2..3 → Leaf 2</code>) from the untrusted
                server binary tree (right), decrypts it into the Stash, <strong>remaps <code>B1</code> to a fresh
                random leaf</strong> (<code>Leaf 1</code>), re-encrypts every block, and greedily pushes blocks as deep
                back down that path as their assigned leaves allow!
              </p>
              <p>
                Because every access touches an independent uniform random path and hides reads vs. writes identically,
                the server learns nothing about which block you fetched—and recursive Path ORAM shrinks the client map
                to <MathFormula tex="O(1)" /> registers at <MathFormula tex="O(\log^2 N)" /> bandwidth.
              </p>
            </>
          ),
          references: [
            {
              label: 'Path ORAM: An Extremely Simple Oblivious RAM Protocol',
              authors: 'Stefanov, van Dijk, Shi, Fletcher, Ren, Yu, Devadas',
              venue: 'ACM CCS / J. ACM',
              year: 2013,
            },
          ],
        },
        {
          id: 'check-psi-pir-oram',
          title: 'Retrieval Check: OPRF-PSI, RLWE PIR & Path ORAM',
          subtitle: 'Predict → Observe → Explain on low-entropy dictionary leaks and oblivious storage',
          tag: 'Check · Section 10.3',
          visual: (
            <CheckQuestion
              scenario="An encrypted cloud file store encrypts every 4 KB page with AES-256-GCM under a client key, while a breach-check API compares unsalted SHA-256(password) hashes sent by users against a 1B-entry breach table."
              prompt="Which pair of vulnerabilities persists—and which protocols fix them?"
              options={[
                {
                  id: 'a',
                  label: 'AES-GCM reveals plaintext bytes on disk, fixed by Shamir (t, n); SHA-256 fails length extension, fixed by HMAC.',
                },
                {
                  id: 'b',
                  label: 'AES-GCM alone leaks access patterns (fixed by Path ORAM), while raw SHA-256 leaks low-entropy passwords to dictionary attacks (fixed by OPRF-PSI).',
                },
                {
                  id: 'c',
                  label: 'Path ORAM requires two non-colluding servers, while SimplePIR prevents clients from knowing which index they queried.',
                },
                {
                  id: 'd',
                  label: 'OPRF-PSI requires uploading the client’s entire private key to the breach server, whereas SHA-256 hides query indices via Spiral.',
                },
              ]}
              correctId="b"
              explanation="AEAD encryption hides page contents but NOT which encrypted page indices are fetched repeatedly (access-pattern leakage, mitigated by Path ORAM). Meanwhile, sending unsalted SHA-256(password) allows the server to run offline dictionary attacks against common passwords—OPRF-PSI computes [k]H(pw) blindly so neither side learns non-intersecting items."
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Keep the three privacy goals strictly distinct:
                <strong>PIR</strong> hides which record in a <em>public</em> DB you read; <strong>Path ORAM</strong>{' '}
                hides your read/write access sequence to your own <em>private</em> encrypted storage (fixing AES-GCM
                page-index leakage); and <strong>OPRF-PSI</strong> computes only <MathFormula tex="A \cap B" />{' '}
                without letting a server brute-force low-entropy passwords from raw <code>SHA-256</code> hashes!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mpc-threshold-sota-production',
      number: '10.4',
      title: '2024–2026 SOTA: FROST (RFC 9591), CGGMP21 & Production MPC Sizing',
      depth: 'sota',
      summary:
        'Master 2-round threshold Schnorr (FROST, RFC 9591), non-linear threshold ECDSA (CGGMP21) + proactive refresh, institutional custody quorums, Apple/Google password PSI, and WAN RTT vs. bandwidth cliffs.',
      prerequisites: ['Section 10.1 (Shamir & Pedersen DKG)', 'Section 10.3 (OPRF-PSI)', 'Chapter 5 (Schnorr & ECDSA)'],
      terms: [
        'FROST (RFC 9591)',
        'Drijvers k-sum Attack',
        'CGGMP21',
        'Multiplicative-to-Additive (MtA)',
        'Proactive Share Refresh',
        'Identifiable Abort',
      ],
      slides: [
        {
          id: 'frost-rfc-9591-threshold-schnorr',
          title: '2024–2026 SOTA: FROST (RFC 9591) 2-Round Threshold Schnorr',
          subtitle: 'Why naive parallel Schnorr signing falls to Wagner’s k-sum attack—and how FROST binding factors fix it',
          tag: 'Stage 5 · RFC 9591',
          fragments: 2,
          takeaway:
            'FROST binds every signer’s nonce pair (Dᵢ, Eᵢ) with transcript factor ρᵢ = H₁(i, m, B) so attackers cannot combine concurrent sessions via Wagner’s k-sum attack, producing standard 64-byte Schnorr/Ed25519 signatures in 2 rounds (1 online round with preprocessing).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="FROST Two-Round Threshold Schnorr Protocol (RFC 9591 · Quorum S, |S| ≥ t)"
                actors={[
                  { id: 'c', label: 'Coordinator', sublabel: 'untrusted aggregator' },
                  { id: 's1', label: 'Signer i ∈ S', sublabel: 'holds share sᵢ, Yᵢ=[sᵢ]G' },
                ]}
                steps={[
                  {
                    from: 's1',
                    to: 'c',
                    label: 'Round 1 (Preprocessable): sample (dᵢ, eᵢ), send (Dᵢ=[dᵢ]G, Eᵢ=[eᵢ]G)',
                    detail: 'Nonces may be pre-published ahead of message m; never reuse (dᵢ, eᵢ)!',
                  },
                  {
                    from: 'c',
                    to: 's1',
                    label: 'Broadcast signing set B = {(j, Dⱼ, Eⱼ)}_{j ∈ S} + message m',
                    detail: 'Locks the exact participant nonce commitments into the session.',
                    kind: 'return',
                  },
                  {
                    from: 's1',
                    to: 'c',
                    label: 'Round 2: ρᵢ = H₁(i, m, B), R = Σ(Dⱼ + [ρⱼ]Eⱼ), send zᵢ = dᵢ + eᵢ·ρᵢ + λᵢ·sᵢ·c',
                    detail: 'Coordinator checks each zᵢ against Rᵢ + [λᵢ·c]Yᵢ (identifiable abort!) and sums z = Σ zᵢ.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <Callout kind="pitfall" title="Why Naive 2-Round Threshold Schnorr Was Broken (Drijvers et al., S&P 2019)">
                    If each signer simply sent <MathFormula tex="R_i" /> and signed <MathFormula tex="z_i = r_i + c \lambda_i s_i" />{' '}
                    without binding factor <MathFormula tex="\rho_i" />, an attacker opening 256 concurrent signing sessions
                    could use Wagner&apos;s generalized birthday (<MathFormula tex="k" />-sum) algorithm in sub-exponential
                    time (<MathFormula tex="2^{64}" />) to forge a signature!
                  </Callout>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      FROST Algebraic Verification &amp; Identifiable Abort
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="\sum \lambda_i s_i = s" /> and <MathFormula tex="c = H_2(R, Y, m)" />, the
                      summed signature <MathFormula tex="(R, z)" /> verifies as a <strong>single standard Schnorr/Ed25519/BIP-340 signature</strong>!
                      If any corrupt signer sends a bad <MathFormula tex="z_i" />, checking{' '}
                      <MathFormula tex="[z_i]G \stackrel{?}{=} R_i + [\lambda_i c]Y_i" /> pinpoints the exact cheater.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Standards status:</strong> Standardized in <strong>IETF RFC 9591 (2024)</strong> with ciphersuites for
                Ed25519, Ed448, Ristretto255, P-256, and secp256k1 (<code>ZFrost</code> / Bitcoin BIP-340 Taproot compatibility),
                supporting 1-round online signing whenever Round-1 commitments are cached in advance!
              </p>
            </>
          ),
          references: [
            {
              label: 'RFC 9591: Two-Round Threshold Schnorr Signatures with FROST',
              authors: 'Connolly, Komlo, Goldberg, Wood',
              venue: 'IETF',
              year: 2024,
            },
            {
              label: 'On the Security of Two-Round Multi-Signatures (Drijvers k-sum Attack)',
              authors: 'Drijvers, Edalatnejad, Ford, Kiltz, Loss, Neven, Stepanovs',
              venue: 'IEEE S&P',
              year: 2019,
            },
          ],
        },
        {
          id: 'cggmp21-threshold-ecdsa-refresh',
          title: 'Threshold ECDSA (CGGMP21) & Proactive Share Refresh',
          subtitle: 'Handling non-linear s = k⁻¹(z + rd) via Paillier MtA—and invalidating stolen shares without changing Q',
          tag: 'Stage 5 · Threshold ECDSA',
          fragments: 2,
          takeaway:
            'Because ECDSA s = k⁻¹(z + rd) multiplies secret shares k⁻¹ and d, CGGMP21 uses Paillier Multiplicative-to-Additive (MtA) conversions plus ZK range proofs for UC security and identifiable abort; proactive refresh adds zero-shares δ(0)=0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Why ECDSA Is Harder Than Schnorr (CGGMP21)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In Ch 5, ECDSA computes <MathFormula tex="s = k^{-1}(z + r \cdot d) \bmod q" />. Neither{' '}
                    <MathFormula tex="k^{-1}" /> nor <MathFormula tex="k^{-1} \cdot d" /> is linear in additive shares{' '}
                    <MathFormula tex="(k_i, d_i)" />!
                    <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.1rem' }}>
                      <li>
                        <strong>Paillier MtA (Multiplicative-to-Additive):</strong> Party <MathFormula tex="i" /> encrypts{' '}
                        <MathFormula tex="a_i" /> under its Paillier homomorphic key; Party <MathFormula tex="j" /> computes{' '}
                        <MathFormula tex="\text{Enc}(a_i b_j - \beta_{ij})" /> so <MathFormula tex="\alpha_{ij} + \beta_{ij} = a_i b_j" />!
                      </li>
                      <li>
                        <strong>Pre-signing + 1-Round Online:</strong> CGGMP21 precomputes <MathFormula tex="(R, k_i, \chi_i)" />{' '}
                        offline (3 rounds), leaving a <strong>1-round online signature</strong> + UC identifiable abort.
                      </li>
                    </ul>
                  </div>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Proactive Share Refresh (Mobile-Adversary Defense)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose an attacker compromises Node 1 in Month 1 and Node 2 in Month 3 (before reaching{' '}
                      <MathFormula tex="t=3" /> at once). <strong>Proactive Share Refresh</strong> runs a DKG-like round
                      generating a degree-<MathFormula tex="(t-1)" /> polynomial <MathFormula tex="\delta(X)" /> with{' '}
                      <strong>constant term <MathFormula tex="\delta(0) = 0" /></strong>:
                      <div style={{ margin: '0.25rem 0' }}>
                        <MathFormula tex="s'_i \leftarrow s_i + \delta(i) \pmod q \implies s' = f(0) + \delta(0) = s" />
                      </div>
                      Public key <MathFormula tex="Q = [s]G" /> stays unchanged—yet Month-1 shares become mathematically useless!
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <Derivation
                  title="Why CGGMP21 Requires ZK Range Proofs on Paillier Ciphertexts"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Paillier Modulus N_i ≫ Curve Order q',
                      tex: '\\text{Paillier computes } \\bmod N_i \\text{ (2048+ bits), NOT } \\bmod q \\text{ (256 bits)}',
                      note: 'An attacker could inject huge a_i > q inside Enc(a_i) to cause wrap-around mod N_i and leak secret share bits via abort oracle!',
                    },
                    {
                      label: '2. Zero-Knowledge Range Proof (Ring-Pedersen)',
                      tex: '\\pi_{\\text{range}}: \\; a_i \\in [-2^\\ell,\\, 2^\\ell] \\ll N_i / q',
                      note: 'Eliminates Paillier overflow leaks (closing the classic Alpha-rays / MtA bit-extraction bugs in pre-2021 threshold ECDSA).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Alternative OT-based Threshold ECDSA (DKLs19 / DKLs23):</strong> Instead of heavy 2048-bit Paillier
                moduli and range proofs, the Doerner–Kondi–Lee–Shelat (DKLs) family replaces Paillier MtA with fast{' '}
                <strong>Silent OT / IKNP OT extension</strong>—dramatically faster in CPU and mobile WASM clients!
              </p>
            </>
          ),
          references: [
            {
              label: 'UC Non-Interactive, Proactive, Threshold ECDSA with Identifiable Aborts (CGGMP21)',
              authors: 'Canetti, Gennaro, Goldfeder, Makriyannis, Peled',
              venue: 'ACM CCS',
              year: 2020,
            },
          ],
        },
        {
          id: 'mpc-production-custody-psi-wan',
          title: 'Production MPC: Custody Quorums, Password PSI & WAN Bottlenecks',
          subtitle: 'Staff engineering reality: policy co-signers, Apple/Google breach checks, and RTT vs. bandwidth cliffs',
          tag: 'Stage 6 · Production Engineering',
          fragments: 2,
          takeaway:
            'Production MPC pairs geo-distributed threshold signers with policy co-signers, scales breach-password PSI via bucketed OPRF, and must match protocol choice (Yao vs. SPDZ/FROST) to WAN RTT vs. bandwidth budgets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Institutional MPC Custody &amp; Apple/Google Breach PSI
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                      <li>
                        <strong>Custody Quorum Policy:</strong> Split signing key across mobile HSM/enclave + cloud policy
                        engine + disaster-recovery cold share (e.g., 2-of-3 online + automated velocity/allowlist check in
                        Policy Co-Signer before contributing its share, plus periodic proactive refresh).
                      </li>
                      <li>
                        <strong>Google Password Checkup / Apple Keychain:</strong> Hash username+password, group by short
                        prefix bucket to limit server response size, and run commutative <strong>DH-OPRF</strong> (over
                        NIST P-256 / Ristretto255) so neither user passwords nor non-matching breach entries ever leak!
                      </li>
                    </ul>
                  </div>
                </div>

                <Fragment index={1}>
                  <MetricChart
                    title="MPC Protocol Wall-Clock Latency Profile (10k-AND Depth-40 Circuit on 80 ms WAN)"
                    defaultScale="linear"
                    footnote="Over 80 ms RTT WAN links, round count dominates multi-round SPDZ/GMW; over 0.2 ms LAN, Silent-OT SPDZ overtakes Yao."
                    items={[
                      { label: 'FROST Pre-signed (1 RTT)', sublabel: 'Threshold Schnorr online step', value: 80, displayValue: '~80 ms', tone: 'ok' },
                      { label: 'Yao Half-Gates (2 RTT)', sublabel: '~320 KB garbled tables · O(1) rounds', value: 180, displayValue: '~180 ms', tone: 'teal' },
                      { label: 'CGGMP21 Online (1+3 RTT)', sublabel: '3-round presign + 1-round sign', value: 320, displayValue: '~320 ms', tone: 'accent' },
                      { label: 'SPDZ Depth-40 (40 RTT)', sublabel: '40 × 80 ms sequential openings', value: 3200, displayValue: '~3,200 ms', tone: 'danger' },
                    ]}
                  />
                </Fragment>
              </div>

              <Fragment index={2}>
                <Callout kind="production" title="Operational Traps in Distributed MPC Fleets">
                  (1) <strong>Nonce DB Desync:</strong> In FROST/CGGMP21, pre-signed nonces MUST be marked spent atomically
                  (e.g., Raft/Postgres serializable txn) <em>before</em> broadcasting Round 2—a crash-replay reusing one{' '}
                  <MathFormula tex="(d_i, e_i)" /> leaks share <MathFormula tex="s_i" /> identically to Ch 5&apos;s PS3 ECDSA bug!
                  (2) <strong>TLS/mTLS Replay &amp; Clock Skew:</strong> Always bind session IDs + message digests into every
                  MPC transcript.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the two panels and the latency bar chart above:</strong> Left describes two major
                production deployments: institutional MPC custody quorums (splitting keys across enclave + policy
                co-signer + cold DR share) and Google/Apple breach-password checks (bucketed prefix + commutative{' '}
                <code>DH-OPRF</code>). Right plots real wall-clock latency on an 80 ms WAN: <strong>FROST</strong>{' '}
                pre-signed needs 1 RTT (~80 ms) and <strong>Yao Half-Gates</strong> needs 2 RTT (~180 ms), whereas{' '}
                <strong>SPDZ</strong> stalls across 40 sequential round-trips (~3,200 ms)!
              </p>
              <p>
                <strong>Choosing the right threshold scheme in 2026:</strong> Whenever the verifier supports
                Schnorr/Ed25519/BIP-340 (Bitcoin Taproot, Solana, SSH, Nostr, DNSSEC-Ed25519), pick{' '}
                <strong>FROST (RFC 9591)</strong>—avoiding 2048-bit Paillier keys completely. Reserve{' '}
                <strong>CGGMP21 / DKLs23</strong> strictly for legacy ECDSA verifiers (Ethereum EOAs, secp256r1
                WebAuthn/TLS).
              </p>
            </>
          ),
          references: [
            {
              label: 'Password Checkup / Private Breach Credential Detection (Google Security)',
              authors: 'Thomas, Pullman, Yeo, Raghunathan, Kelley, et al.',
              venue: 'USENIX Security / Google Blog',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-threshold-production',
          title: 'Retrieval Check: FROST, CGGMP21 & Proactive Refresh',
          subtitle: 'Predict → Observe → Explain on nonce replay, Paillier MtA, and proactive refresh',
          tag: 'Check · Section 10.4',
          visual: (
            <CheckQuestion
              scenario="A custody team runs a 3-of-5 FROST threshold Ed25519 service across 5 regions, caches 1,000 preprocessed Round-1 nonce pairs in Redis without durable write-ahead locking, and runs proactive share refresh every 30 days."
              prompt="Which assessment accurately captures BOTH the proactive refresh effect and the Redis caching hazard?"
              options={[
                {
                  id: 'a',
                  label: 'Proactive refresh changes the public key Q every 30 days, while reusing a Round-1 nonce only aborts the session safely.',
                },
                {
                  id: 'b',
                  label: 'Redis nonce reuse leaks nothing because binding factor ρᵢ varies across messages, and proactive refresh breaks old signatures.',
                },
                {
                  id: 'c',
                  label: 'Proactive refresh requires CGGMP21 Paillier MtA keys, while FROST eliminates nonces via deterministic RFC 6979.',
                },
                {
                  id: 'd',
                  label: 'Proactive refresh preserves public key Q while invalidating old stolen shares, whereas a Redis failover replaying a Round-1 nonce (dᵢ, eᵢ) across two messages leaks signer share sᵢ!',
                },
              ]}
              correctId="d"
              explanation="Proactive refresh adds a zero-secret polynomial δ(0)=0, keeping Q = [s]G identical while making pre-refresh shares incompatible with post-refresh shares. However, if a Redis cache failover replays the same preprocessed (Dᵢ, Eᵢ) across two distinct (m₁, c₁) and (m₂, c₂), solving the two linear Round-2 equations exposes signer i's secret share sᵢ immediately!"
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to read this retrieval check:</strong> Check both mechanisms independently. First,
                <strong>proactive share refresh</strong> adds a zero-intercept polynomial{' '}
                <MathFormula tex="\delta(0) = 0" />, leaving public key <code>Q = [s]G</code> identical while rendering
                old stolen shares unusable. Second, <strong>threshold FROST</strong> is <em>not</em> deterministic
                single-signer Ed25519 (RFC 8032): if a Redis failover replays a Round-1 nonce pair{' '}
                <code>(d_i, e_i)</code> across two distinct messages/challenges, solving the two linear Round-2
                equations exposes signer <code>i</code>&apos;s secret share <code>s_i</code> immediately! Always mark
                nonces spent atomically inside a durable database before broadcasting Round 2.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
