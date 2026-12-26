import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { ChannelCapacityFecLab } from './labs/ChannelCapacityFecLab';

const LDPC_MINSUM_CODE = `def ldpc_minsum_decode(llr_ch, checks, var_to_checks, max_iter=15, scale=0.75):
    # llr_ch[v] = ln(P(v=0)/P(v=1)); >0 favors 0, <0 favors 1
    m_vc = {(v, c): llr_ch[v] for v, cs in enumerate(var_to_checks) for c in cs}
    m_cv = {(c, v): 0.0 for c, vs in enumerate(checks) for v in vs}

    for _ in range(max_iter):
        # 1. Check-to-Variable Min-Sum update along sparse edges
        for c, vs in enumerate(checks):
            for v in vs:
                others = [m_vc[(u, c)] for u in vs if u != v]
                sign = 1.0
                min_mag = float('inf')
                for val in others:
                    if val < 0.0:
                        sign = -sign
                    min_mag = min(min_mag, abs(val))
                m_cv[(c, v)] = scale * sign * min_mag

        # 2. Posterior LLR & hard-decision parity syndrome check
        post = [llr_ch[v] + sum(m_cv[(c, v)] for c in cs) for v, cs in enumerate(var_to_checks)]
        bits = [1 if L < 0.0 else 0 for L in post]
        if all((sum(bits[v] for v in vs) & 1) == 0 for vs in checks):
            return bits, True

        # 3. Extrinsic Variable-to-Check update (exclude self-message m_cv)
        for v, cs in enumerate(var_to_checks):
            for c in cs:
                m_vc[(v, c)] = post[v] - m_cv[(c, v)]
    return bits, False`;

function HammingSpheresSvg() {
  return (
    <svg
      viewBox="0 0 820 188"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hamming spheres around valid codewords showing d_min = 3 allows 1-bit correction or 2-bit detection, while d_min = 4 enables simultaneous SECDED"
    >
      {/* Left: d_min = 3 */}
      <rect x="14" y="10" width="386" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.4" fontWeight="700" fill="var(--warn)">
        A. Hamming (7,4): d_min = 3 (SEC Only, 2-Bit Aliasing)
      </text>
      <circle cx="118" cy="100" r="52" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 2" />
      <circle cx="294" cy="100" r="52" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="4 2" />
      <circle cx="118" cy="100" r="6" fill="var(--accent)" />
      <circle cx="294" cy="100" r="6" fill="var(--teal)" />
      <text x="118" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">c₁</text>
      <text x="294" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">c₂</text>

      {/* Received word r at distance 2 from c1, distance 1 from c2 */}
      <circle cx="248" cy="100" r="5.5" fill="var(--danger)" />
      <text x="248" y="119" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">r (2 flips from c₁)</text>
      <text x="206" y="162" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        d(c₁, c₂) = 3 ⇒ d(c₁, r)=2 lands INSIDE c₂’s radius-1 ball!
      </text>

      {/* Right: d_min = 4 SECDED */}
      <rect x="420" y="10" width="386" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Extended Hamming (8,4): d_min = 4 (SECDED)
      </text>
      <circle cx="516" cy="100" r="46" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <circle cx="710" cy="100" r="46" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <circle cx="516" cy="100" r="6" fill="var(--accent)" />
      <circle cx="710" cy="100" r="6" fill="var(--teal)" />
      <text x="516" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">c₁ (even)</text>
      <text x="710" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">c₂ (even)</text>

      {/* Gap zone */}
      <rect x="576" y="76" width="74" height="48" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <circle cx="613" cy="96" r="5" fill="var(--warn)" />
      <text x="613" y="114" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">d=2 gap!</text>

      <text x="613" y="162" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        d(c₁, c₂) = 4 ⇒ 2-bit errors hit parity mismatch &amp; trigger MCE alert!
      </text>
    </svg>
  );
}

function LdpcTannerSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Sparse parity check matrix H on the left mapped to a bipartite Tanner graph of variable nodes and check nodes exchanging soft Log-Likelihood Ratio messages on the right"
    >
      <defs>
        <marker id="ldpc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Sparse Parity-Check Matrix H */}
      <rect x="14" y="10" width="278" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        A. Sparse Matrix H (H·xᵀ = 0 mod 2)
      </text>
      <text x="30" y="50" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Most entries are 0 ⇒ O(n) edges!
      </text>

      <rect x="30" y="64" width="246" height="90" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="153" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        v₁  v₂  v₃  v₄  v₅  v₆
      </text>
      <text x="153" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        c₁: [ 1   1   1   0   0   0 ]
      </text>
      <text x="153" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        c₂: [ 0   1   0   1   1   0 ]
      </text>
      <text x="153" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        c₃: [ 0   0   1   0   1   1 ]
      </text>
      <text x="153" y="176" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Each row cⱼ = 1 parity check · girth ≥ 6
      </text>

      {/* Right: Bipartite Tanner Graph */}
      <rect x="310" y="10" width="496" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="328" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        B. Bipartite Tanner Graph &amp; Extrinsic Belief Propagation (BP)
      </text>

      {/* Edges */}
      {[
        { vx: 372, cx: 438, col: 'var(--accent)' },
        { vx: 448, cx: 438, col: 'var(--accent)' },
        { vx: 524, cx: 438, col: 'var(--accent)' },
        { vx: 448, cx: 562, col: 'var(--teal)' },
        { vx: 600, cx: 562, col: 'var(--teal)' },
        { vx: 676, cx: 562, col: 'var(--teal)' },
        { vx: 524, cx: 686, col: 'var(--purple)' },
        { vx: 676, cx: 686, col: 'var(--purple)' },
        { vx: 752, cx: 686, col: 'var(--purple)' },
      ].map((e, idx) => (
        <line key={`tan-e-${idx}`} x1={e.vx} y1="84" x2={e.cx} y2="144" stroke={e.col} strokeWidth="1.8" opacity="0.85" />
      ))}

      {/* Variable Nodes (Circles) */}
      {['v₁', 'v₂', 'v₃', 'v₄', 'v₅', 'v₆'].map((lbl, idx) => {
        const vx = 372 + idx * 76;
        return (
          <g key={lbl}>
            <circle cx={vx} cy="66" r="18" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.7" />
            <text x={vx} y="70" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {lbl}
            </text>
          </g>
        );
      })}

      {/* Check Nodes (Squares) */}
      {[
        { lbl: 'c₁ (⊕)', x: 438, col: 'var(--accent)' },
        { lbl: 'c₂ (⊕)', x: 562, col: 'var(--teal)' },
        { lbl: 'c₃ (⊕)', x: 686, col: 'var(--purple)' },
      ].map((c) => (
        <g key={c.lbl}>
          <rect x={c.x - 32} y="144" width="64" height="28" rx="6" fill="var(--bg-subtle)" stroke={c.col} strokeWidth="1.7" />
          <text x={c.x} y="162" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={c.col}>
            {c.lbl}
          </text>
        </g>
      ))}

      {/* Message Passing Label */}
      <text x="558" y="186" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Variables pass soft Log-Likelihood Ratios (LLRs) up &amp; down edges iteratively
      </text>
    </svg>
  );
}

export const errorCorrectionAndModernFecTopic: Topic = {
  id: 'infotheory-03-fec-ldpc',
  number: '4.2',
  title: 'Forward Error Correction: Hamming, Reed–Solomon & LDPC',
  summary:
    'Move from Shannon’s existential proofs to concrete algebraic and graphical Forward Error Correction (FEC): Hamming (7,4) syndromes & SECDED DRAM ECC, Reed–Solomon Galois Field GF(2⁸) MDS erasure coding for Ceph/S3, and Low-Density Parity-Check (LDPC) sparse Belief Propagation.',
  status: 'ready',
  sections: [
    {
      id: 'hamming-and-reed-solomon-mds',
      number: '4.2.1',
      title: 'Hamming (7,4) Syndromes, SECDED & Reed–Solomon MDS Codes',
      depth: 'mechanism',
      summary:
        'Connect minimum Hamming distance d_min to detection/correction radii, step through Hamming (7,4) syndrome lookup and 8-bit SECDED extension, and derive Reed–Solomon Maximum Distance Separable (MDS) polynomial erasure coding over GF(2⁸).',
      prerequisites: ['Section 4.1.1 (BSC & BEC Channel Models)'],
      terms: [
        'Hamming Distance',
        'Syndrome Decoding',
        'Single-Error Correcting, Double-Error Detecting (SECDED)',
        'Singleton Bound',
        'Maximum Distance Separable (MDS)',
        'Reed–Solomon (RS) Code',
      ],
      slides: [
        {
          id: 'hamming-distance-sphere-packing',
          title: 'Hamming Distance d_min, Sphere Packing & Single-Error Correcting, Double-Error Detecting (SECDED)',
          subtitle: 'Geometric separation between codewords governs both bit-flip resilience and erasure recovery',
          tag: 'Mechanism · Code Geometry',
          fragments: 2,
          takeaway:
            'Minimum distance d_min guarantees detection of (d_min − 1) bit errors, correction of ⌊(d_min − 1)/2⌋ flips, or recovery of (d_min − 1) located erasures—capped by the Singleton bound d_min ≤ n − k + 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <HammingSpheresSvg />
              <BitField
                title="Extended Hamming (8,4) SECDED Frame (DRAM Error-Correcting Code, ECC)"
                wordWidthLabel="8-bit codeword (4 data + 4 parity)"
                defaultSelectedId="p0"
                segments={[
                  {
                    id: 'p0',
                    bits: '0',
                    name: 'p₀ (overall)',
                    value: '0/1',
                    widthWeight: 1,
                    tone: 'ok',
                    description: 'Overall even parity across all 8 bits (p₀ ⊕ p₁ ⊕ p₂ ⊕ d₁ ⊕ p₄ ⊕ d₂ ⊕ d₃ ⊕ d₄ = 0). Lifts d_min from 3 to 4.',
                    hardwareEffect: 'p₀ = 0 with non-zero (s₄,s₂,s₁) flags an uncorrectable 2-bit Machine Check Exception (MCE) instead of miscorrecting!',
                  },
                  {
                    id: 'p1',
                    bits: '1',
                    name: 'p₁ (001)',
                    value: 'LSB=1',
                    widthWeight: 1,
                    tone: 'purple',
                    description: 'Covers positions with bit 0 set: {1, 3, 5, 7}.',
                  },
                  {
                    id: 'p2',
                    bits: '2',
                    name: 'p₂ (010)',
                    value: 'b1=1',
                    widthWeight: 1,
                    tone: 'purple',
                    description: 'Covers positions with bit 1 set: {2, 3, 6, 7}.',
                  },
                  {
                    id: 'd1',
                    bits: '3',
                    name: 'd₁',
                    widthWeight: 1,
                    tone: 'accent',
                    description: 'Payload data bit 1 (checked by p₁, p₂, and p₀).',
                  },
                  {
                    id: 'p4',
                    bits: '4',
                    name: 'p₄ (100)',
                    value: 'MSB=1',
                    widthWeight: 1,
                    tone: 'purple',
                    description: 'Covers positions with bit 2 set: {4, 5, 6, 7}.',
                  },
                  {
                    id: 'd2',
                    bits: '5',
                    name: 'd₂',
                    widthWeight: 1,
                    tone: 'accent',
                    description: 'Payload data bit 2 (checked by p₁, p₄, and p₀).',
                  },
                  {
                    id: 'd3',
                    bits: '6',
                    name: 'd₃',
                    widthWeight: 1,
                    tone: 'accent',
                    description: 'Payload data bit 3 (checked by p₂, p₄, and p₀).',
                  },
                  {
                    id: 'd4',
                    bits: '7',
                    name: 'd₄',
                    widthWeight: 1,
                    tone: 'accent',
                    description: 'Payload data bit 4 (checked by p₁, p₂, p₄, and p₀).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Flips vs. Erasures under d_min</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For unknown flip locations (BSC), correcting <MathFormula tex="t" /> flips requires disjoint balls
                      of radius <MathFormula tex="t" />, so <MathFormula tex="d_{\min} \ge 2t + 1" />. For located
                      erasures (BEC), you only need <MathFormula tex="d_{\min} \ge e + 1" />—recovering{' '}
                      <strong>twice as many</strong> erasures as silent bit flips!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. The Singleton Bound
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Any <MathFormula tex="(n, k)" /> code over alphabet <MathFormula tex="q" /> obeys{' '}
                      <MathFormula tex="d_{\min} \le n - k + 1" /> (erasing any <MathFormula tex="d_{\min}-1" /> symbols
                      must leave <MathFormula tex="\ge k" /> symbols to distinguish all <MathFormula tex="q^k" />{' '}
                      messages). Codes meeting equality are <strong>Maximum Distance Separable (MDS)</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Server Dynamic Random-Access Memory (DRAM) scales this exact idea to{' '}
                <strong>(72, 64) SECDED</strong>: 64 payload bits plus 8 parity bits (<MathFormula tex="7 + 1" />{' '}
                since <MathFormula tex="2^7 - 1 = 127 \ge 71" />). One overall parity bit prevents silent double-bit
                miscorrections—raising an OS hardware alert instead of returning corrupted database pages.
              </p>
            </>
          ),
          terms: [
            'Hamming Distance',
            'Single-Error Correcting, Double-Error Detecting (SECDED)',
            'Singleton Bound',
          ],
          references: [
            {
              label: 'Error Detecting and Error Correcting Codes',
              authors: 'Hamming, R. W.',
              venue: 'Bell System Technical Journal, 29(2), pp. 147–160',
              year: 1950,
            },
            {
              label: 'Maximum Distance q-nary Codes',
              authors: 'Singleton, R. C.',
              venue: 'IEEE Transactions on Information Theory, 10(2), pp. 116–118',
              year: 1964,
            },
          ],
        },
        {
          id: 'hamming-74-syndrome-trace',
          title: 'Hamming (7,4) Parity-Check Matrix H & Syndrome Lookup',
          subtitle: 'Columns of H encode binary indices 1..7 so matrix-vector product s = H·rᵀ directly names the flipped bit',
          tag: 'Mechanism · Syndrome Algebra',
          fragments: 0,
          takeaway:
            'By placing binary representations of column index j into column j of H, single-bit error e_j produces syndrome s = H·(c ⊕ e_j)ᵀ = column j of H—an O(1) XOR hardware lookup.',
          visual: (
            <StateTrace
              title="Hamming (7,4) Encode, 1-Bit Repair & 2-Bit Aliasing Trace"
              columns={['Signal / Vector', 'State (positions 1..7)', 'Algebraic Effect']}
              steps={[
                {
                  label: 'Encode d = [1,0,1,1]',
                  summary:
                    'Place data d₁..d₄ in non-power-of-2 slots {3,5,6,7} and solve Exclusive OR (XOR) parities p₁, p₂, p₄ at {1,2,4} so H·cᵀ = 0.',
                  status: 'ok',
                  state: {
                    'Data d[1..4]': '[d₁=1, d₂=0, d₃=1, d₄=1]',
                    'Parity (p₁,p₂,p₄)': 'p₁=1⊕0⊕1=0, p₂=1⊕1⊕1=1, p₄=0⊕1⊕1=0',
                    'Codeword c': '[0, 1, 1, 0, 0, 1, 1]',
                    'Syndrome s = H·cᵀ': '000₂ (0) — valid codeword',
                  },
                },
                {
                  label: '1-Bit Flip at Pos 5',
                  summary:
                    'Channel flips bit 5 (d₂: 0 → 1). Parity checks s₁ (odd slots) and s₄ (slots 4..7) fail, yielding binary index 5!',
                  status: 'fault',
                  state: {
                    'Received r₁': '[0, 1, 1, 0, 1*, 1, 1]  (pos 5 flipped)',
                    's₁ {1,3,5,7}': '0 ⊕ 1 ⊕ 1 ⊕ 1 = 1',
                    's₂ {2,3,6,7}': '1 ⊕ 1 ⊕ 1 ⊕ 1 = 0',
                    's₄ {4,5,6,7}': '0 ⊕ 1 ⊕ 1 ⊕ 1 = 1',
                    'Syndrome (s₄,s₂,s₁)': '101₂ = 5 ⇒ exact flipped index!',
                  },
                },
                {
                  label: 'Exact 1-Bit Repair',
                  summary:
                    'Decoder XOR-flips bit 5 (1 → 0), restoring exact codeword c and extracting d = [1,0,1,1].',
                  status: 'ok',
                  state: {
                    'Repaired ĉ': '[0, 1, 1, 0, 0, 1, 1]',
                    'Decoded d̂': '[1, 0, 1, 1] ✓ exact match',
                  },
                },
                {
                  label: '2-Bit Flip (Pos 3 & 5)',
                  summary:
                    'If TWO bits flip (pos 3=011₂ and pos 5=101₂), linearity yields s = H·e₃ ⊕ H·e₅ = 011₂ ⊕ 101₂ = 110₂ = 6!',
                  status: 'fault',
                  state: {
                    'Received r₂': '[0, 1, 0*, 0, 1*, 1, 1]  (pos 3 & 5 flipped)',
                    'Syndrome (s₄,s₂,s₁)': '110₂ = 6 (3 ⊕ 5)',
                    'Miscorrected word': '[0, 1, 0, 0, 1, 0*, 1] (3 bits wrong!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why Hamming placed parity bits at powers of 2 (<MathFormula tex="1, 2, 4, 8, \dots" />): each
                parity bit covers indices whose binary expansion has bit <MathFormula tex="2^i" /> set, so the
                syndrome vector <MathFormula tex="(s_4, s_2, s_1)" /> literally <em>is</em> the 1-indexed binary address
                of the single corrupted bit!
              </p>
            </>
          ),
          terms: ['Syndrome Decoding'],
          references: [
            {
              label: 'Error Detecting and Error Correcting Codes',
              authors: 'Hamming, R. W.',
              venue: 'Bell System Technical Journal, 29(2), pp. 147–160',
              year: 1950,
            },
          ],
        },
        {
          id: 'reed-solomon-mds-erasure',
          title: 'Reed–Solomon (RS) Polynomial Maximum Distance Separable (MDS) Erasure Coding',
          subtitle: 'Evaluating degree-(k−1) polynomials over Galois Field GF(2⁸) achieves optimal n − k parity shards in S3 & Ceph',
          tag: 'Mechanism · Algebraic MDS',
          fragments: 0,
          takeaway:
            'Reed–Solomon encodes k bytes into n bytes via degree-(k−1) polynomial evaluation over GF(2⁸), achieving the Singleton bound d_min = n − k + 1 so ANY k surviving shards reconstruct the data.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Reed–Solomon (n, k) MDS Erasure Coding over GF(2⁸)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Message as a Polynomial over Finite Field GF(2⁸)',
                    tex: 'm(x) = m_0 + m_1 x + m_2 x^2 + \\dots + m_{k-1} x^{k-1}, \\quad m_i \\in \\mathrm{GF}(2^8)',
                    note: 'Each byte (0..255) is an element of Galois Field GF(2⁸), where addition is bytewise XOR and multiplication is polynomial multiplication modulo an irreducible degree-8 primitive polynomial (zero integer overflow!).',
                  },
                  {
                    label: 'Evaluation (or Systematic Cauchy/Vandermonde) Encoding',
                    tex: 'c = \\bigl(m(\\alpha_1),\\; m(\\alpha_2),\\; \\dots,\\; m(\\alpha_n)\\bigr) \\quad\\text{or systematic } c = (d_1,\\dots,d_k,\\; p_1,\\dots,p_{n-k})',
                    note: 'Production systems (Ceph, Amazon S3, MinIO) multiply the k data shard buffers by an n×k Cauchy or Vandermonde generator matrix so the first k shards store raw data for zero-decode fast reads.',
                  },
                  {
                    label: 'Why Any k of n Shards Suffice (MDS Optimality)',
                    tex: '\\deg(m_1 - m_2) \\le k - 1 \\implies m_1, m_2 \\text{ agree at } \\le k-1 \\text{ points} \\implies d_{\\min} = n - (k-1) = n - k + 1',
                    note: 'Two distinct degree-(k−1) polynomials intersect in at most k − 1 points! Therefore Reed–Solomon meets the Singleton bound with equality (Maximum Distance Separable, MDS) and survives ANY m = n − k simultaneous disk/rack failures.',
                  },
                  {
                    label: 'Storage Overhead Math: Ceph/S3 RS(10, 4) vs. 3× Replication',
                    tex: '\\text{RS}(14, 10): \\; \\frac{n}{k} = \\frac{14}{10} = 1.40\\times\\text{ storage}, \\quad \\text{tolerates } 4 \\text{ failures (vs. } 3.0\\times \\text{ for } 2\\text{ failures!)}',
                    note: 'RS(10+4) cuts datacenter disk cost by more than 2× relative to 3-way replication while surviving double the simultaneous host/rack outages—at the cost of k-shard network fan-in on degraded rebuilds.',
                  },
                ]}
              />
              <Callout kind="pitfall" title="Naive Vandermonde Matrices Can Be Singular Over GF(2⁸)!">
                Wait: a square submatrix of an arbitrary Vandermonde matrix over{' '}
                <MathFormula tex="\mathrm{GF}(2^8)" /> is invertible, <em>but</em> once you convert it to systematic
                form <MathFormula tex="[I_k \mid P]" /> by inverting the top <MathFormula tex="k \times k" /> block,
                arbitrary <MathFormula tex="k \times k" /> submatrices containing mixed data and parity rows can lose
                invertibility unless you use a <strong>Cauchy matrix</strong>{' '}
                <MathFormula tex="A_{i,j} = 1/(x_i \oplus y_j)" /> (every square submatrix of a Cauchy matrix is
                guaranteed non-singular!).
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Reed–Solomon spans both channels: as an <strong>erasure code</strong> (BEC, where HTTP/disk
                checksums tell you which <MathFormula tex="m = n - k" /> shards are missing), solving the linear
                system recovers up to <MathFormula tex="n - k" /> erasures. As an <strong>error-correcting code</strong>{' '}
                (unknown error locations, e.g., QR codes, Blu-ray, 800G Ethernet KP4), Berlekamp–Massey locates and
                fixes up to <MathFormula tex="\lfloor (n-k)/2 \rfloor" /> corrupted symbols!
              </p>
            </>
          ),
          terms: ['Maximum Distance Separable (MDS)', 'Reed–Solomon (RS) Code'],
          references: [
            {
              label: 'Polynomial Codes Over Certain Finite Fields',
              authors: 'Reed, I. S. & Solomon, G.',
              venue: 'Journal of the Society for Industrial and Applied Mathematics, 8(2), pp. 300–304',
              year: 1960,
            },
            {
              label: 'A Tutorial on Reed–Solomon Coding for Fault-Tolerance in RAID-like Systems',
              authors: 'Plank, J. S.',
              venue: 'Software: Practice and Experience, 27(9), pp. 995–1012',
              year: 1997,
            },
            {
              label: "f4: Facebook's Warm BLOB Storage System",
              authors: 'Muralidhar, S. et al.',
              venue: 'USENIX OSDI',
              year: 2014,
            },
            {
              label: 'Erasure Coding in Windows Azure Storage',
              authors: 'Huang, C. et al.',
              venue: 'USENIX ATC',
              year: 2012,
            },
          ],
        },
        {
          id: 'check-hamming-rs',
          title: 'Diagnostic Check: Hamming (7,4) Distance & Reed–Solomon MDS Overhead',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'RS(k+m, k) is MDS (surviving any m shard erasures at (k+m)/k storage cost), whereas unextended Hamming (7,4) has d_min = 3 and miscorrects 2-bit flips.',
          visual: (
            <CheckQuestion
              scenario="An object store protects 100 TB of user blobs with Reed–Solomon RS(k = 12, m = 4) over GF(2⁸) (16 total shards per stripe), while its DRAM DIMMs use standard Hamming (7,4) without an overall parity bit."
              prompt="How much raw storage does RS(12, 4) consume and how many shard losses can a stripe survive—and what happens when two bits flip inside one Hamming (7,4) word?"
              options={[
                {
                  id: 'a',
                  label: '133.3 TB raw surviving any 4 shard erasures; Hamming (7,4) miscorrects a 3rd bit',
                  detail: 'Overhead is 16/12 = 1.333×; d_min = 3 causes 2-bit errors to alias into a neighbor’s radius-1 ball.',
                },
                {
                  id: 'b',
                  label: '133.3 TB raw surviving any 2 shard erasures; Hamming (7,4) detects both flips cleanly',
                  detail: 'Confuses erasure resilience (n − k = 4) with unknown-location symbol correction (⌊4/2⌋ = 2).',
                },
                {
                  id: 'c',
                  label: '160.0 TB raw surviving any 4 shard erasures; Hamming (7,4) outputs syndrome 000₂',
                  detail: '16/12 is 1.333× (not 1.6×), and 2 distinct flips cannot cancel to syndrome 000₂ since columns of H are distinct.',
                },
                {
                  id: 'd',
                  label: '125.0 TB raw surviving 4 parity-only erasures; Hamming (7,4) recovers both flips via GF(2⁸)',
                  detail: 'MDS means ANY 4 shards (data or parity) can be lost; Hamming (7,4) is binary over GF(2).',
                },
              ]}
              correctId="a"
              explanation="With k = 12 data shards and m = 4 parity shards (n = 16), RS(12, 4) is Maximum Distance Separable (d_min = 5), so raw storage is 100 × (16/12) = 133.3 TB and ANY 4 lost shards (data or parity) are exactly recoverable. Meanwhile, unextended Hamming (7,4) has d_min = 3: every weight-2 error vector produces a non-zero syndrome matching a third bit index, flipping a 3rd bit unless an 8th overall parity bit (SECDED) is added."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option C’s claim about syndrome <code>000₂</code> is algebraically impossible for 2-bit errors
                in Hamming (7,4): two distinct columns <MathFormula tex="h_i \neq h_j" /> of <MathFormula tex="H" />{' '}
                cannot sum to <MathFormula tex="0 \pmod 2" /> because all columns of <MathFormula tex="H" /> are
                distinct non-zero 3-bit numbers! Only 3 or more errors can produce syndrome <MathFormula tex="000_2" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ldpc-tanner-graphs-and-sota',
      number: '4.2.2',
      title: 'LDPC Sparse Belief Propagation, Production FEC & Interactive Lab',
      depth: 'sota',
      summary:
        'Decode Low-Density Parity-Check (LDPC) codes via sparse Tanner graphs and Log-Likelihood Ratio (LLR) Min-Sum Belief Propagation, survey 2024–2026 NVMe/Wi-Fi 7/5G NR/ISA-L production pipelines, and experiment in ChannelCapacityFecLab.',
      prerequisites: [
        'Section 4.1.2 (Shannon–Hartley AWGN Channel)',
        'Section 4.2.1 (Parity-Check Matrix H & Syndrome Checks)',
      ],
      terms: [
        'Low-Density Parity-Check (LDPC) Code',
        'Tanner Graph',
        'Log-Likelihood Ratio (LLR)',
        'Belief Propagation (BP)',
        'Quasi-Cyclic LDPC (QC-LDPC)',
        'Locally Repairable Code (LRC)',
      ],
      slides: [
        {
          id: 'ldpc-tanner-graph-sparse',
          title: 'Low-Density Parity-Check (LDPC) Codes: Sparse Tanner Graphs & Belief Propagation',
          subtitle: 'Why Gallager’s 1962 sparse bipartite graphs scale to O(n) silicon pipelines and approach Shannon capacity within 0.05 dB',
          tag: 'Internals · Graphical Codes',
          fragments: 2,
          takeaway:
            'LDPC codes define codewords with a sparse parity-check matrix H (O(1) ones per row/col), letting soft Log-Likelihood Ratio (LLR) Belief Propagation (BP) decode near the Shannon limit in O(n) work per iteration.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LdpcTannerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Sparsity Unlocks Near-Capacity Long Blocks</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Reed–Solomon decoding over dense matrices costs <MathFormula tex="O(n^2)" /> and relies on hard
                      symbols. An LDPC matrix <MathFormula tex="H" /> has constant row/column weights (e.g.,{' '}
                      <MathFormula tex="d_v = 3, d_c = 6" />), so block lengths <MathFormula tex="n = 4{,}096\text{–}64{,}800" />{' '}
                      run in <MathFormula tex="O(n)" /> hardware cycles and exploit continuous{' '}
                      <strong>soft Log-Likelihood Ratios (LLRs)</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Extrinsic Message Passing &amp; Girth ≥ 6
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Under <strong>Belief Propagation (BP)</strong> (Sum-Product Algorithm, SPA), node{' '}
                      <MathFormula tex="v" /> sends check <MathFormula tex="c" /> only{' '}
                      <em>extrinsic</em> beliefs from <em>other</em> checks <MathFormula tex="c' \neq c" /> to avoid
                      echoing its own opinion back. Avoiding 4-cycles in the Tanner graph (girth{' '}
                      <MathFormula tex="\ge 6" />) prevents premature self-reinforcing traps.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Robert Gallager invented LDPC codes in his 1960/1962 MIT PhD thesis, but 1960s transistors couldn’t
                store or iterate soft LLRs across thousands of nodes. Rediscovered by MacKay and Neal in the late
                1990s, irregular LDPC codes (with optimized degree distributions) empirically operate within{' '}
                <strong>0.0045 dB</strong> of the Shannon limit on long blocks!
              </p>
            </>
          ),
          terms: [
            'Low-Density Parity-Check (LDPC) Code',
            'Tanner Graph',
            'Log-Likelihood Ratio (LLR)',
            'Belief Propagation (BP)',
          ],
          references: [
            {
              label: 'Low-Density Parity-Check Codes',
              authors: 'Gallager, R. G.',
              venue: 'IRE Transactions on Information Theory, 8(1), pp. 21–28',
              year: 1962,
            },
            {
              label: 'Good Error-Correcting Codes Based on Very Sparse Matrices',
              authors: 'MacKay, D. J. C.',
              venue: 'IEEE Transactions on Information Theory, 45(2), pp. 399–431',
              year: 1999,
            },
          ],
        },
        {
          id: 'ldpc-llr-minsum-code',
          title: 'Log-Likelihood Ratio (LLR) Min-Sum Belief Propagation Kernel',
          subtitle: 'Replacing expensive hyperbolic-tangent Sum-Product updates with hardware-friendly sign-and-min arithmetic',
          tag: 'Internals · Decoder Kernel',
          fragments: 0,
          takeaway:
            'Normalized Min-Sum approximates exact Sum-Product tanh(L/2) messages using only XOR sign bits, integer comparisons, and a scaling factor α ≈ 0.75—fitting cleanly in ASICs and SIMD lanes.',
          visual: (
            <CodeWalkthrough
              title="Soft LLR Normalized Min-Sum LDPC Decoder"
              filename="ldpc_minsum.py"
              language="python"
              code={LDPC_MINSUM_CODE}
              steps={[
                {
                  title: '1. Initialize Variable-to-Check Messages with Channel LLRs',
                  lines: [2, 3, 4],
                  tag: 'Init',
                  explanation:
                    'Each bit enters with soft confidence llr_ch[v] = ln(P(v=0)/P(v=1)): +4.0 means confident 0, −4.0 means confident 1, and +0.2 means weak/ambiguous 0.',
                },
                {
                  title: '2. Check-to-Variable Min-Sum Rule',
                  lines: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
                  tag: 'Check → Var',
                  explanation:
                    'Parity equation ∑ u = 0 (mod 2) means bit v must equal the XOR of all other bits u ≠ v in check c: the output sign is the product of other signs, and the bottleneck reliability is capped by the weakest neighbor min|m_vc| (scaled by α = 0.75 to correct Min-Sum over-optimism).',
                },
                {
                  title: '3. Posterior Decision & Early Syndrome Termination',
                  lines: [19, 20, 21, 22, 23],
                  tag: 'Syndrome',
                  explanation:
                    'Sum channel LLR plus all incoming check messages to get posterior belief post[v]. As soon as hard decisions satisfy every sparse parity check (H·bitsᵀ = 0), stop immediately—saving latency and SSD controller power!',
                },
                {
                  title: '4. Extrinsic Variable-to-Check Subtraction',
                  lines: [25, 26, 27],
                  tag: 'Var → Check',
                  explanation:
                    'Before the next iteration, subtract m_cv[(c,v)] from post[v] so variable v never feeds check c’s own previous advice back to c.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why does the exact Sum-Product Algorithm (SPA) use{' '}
                <MathFormula tex="2\operatorname{atanh}\!\bigl(\prod_{u \neq v}\tanh(m_{u\to c}/2)\bigr)" />, and why
                does silicon replace it with <strong>Normalized Min-Sum</strong>? Because{' '}
                <MathFormula tex="2\operatorname{atanh}(\prod \tanh(x_i/2)) \approx (\prod \operatorname{sgn}(x_i)) \cdot \min |x_i|" />{' '}
                with a tiny overestimate corrected by multiplying by <MathFormula tex="\alpha \approx 0.75" />—eliminating
                lookup tables and transcendental math from 100+ Gbps decoder ASICs!
              </p>
            </>
          ),
          terms: ['Log-Likelihood Ratio (LLR)', 'Belief Propagation (BP)'],
          references: [
            {
              label: 'Reduced-Complexity Decoding of LDPC Codes',
              authors: 'Chen, J., Dholakia, A., Eleftheriou, E., Fossorier, M. P. C. & Hu, X.-Y.',
              venue: 'IEEE Transactions on Communications, 53(8), pp. 1288–1299',
              year: 2005,
            },
            {
              label: 'Modern Coding Theory (Chapter 3–4: LDPC & Density Evolution)',
              authors: 'Richardson, T. & Urbanke, R.',
              venue: 'Cambridge University Press',
              year: 2008,
            },
          ],
        },
        {
          id: 'production-fec-stack-sota',
          title: 'Production Stack & SOTA (2024–2026): NVMe LDPC, Ceph ISA-L & 5G NR / Wi-Fi 7',
          subtitle: 'How storage controllers, cloud object stores, and wireless/optical PHYs match code structure to silicon & failure modes',
          tag: 'SOTA · Production FEC',
          fragments: 3,
          takeaway:
            'Modern systems select FEC by channel physics: NVMe SSDs use 4 KiB QC-LDPC with soft-read LLR retries, S3/Ceph pair GF(2⁸) Reed–Solomon/LRC with AVX-512 GFNI SIMD, and 5G NR/Wi-Fi 7 run Quasi-Cyclic LDPC.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Non-Volatile Memory Express (NVMe) 4K LDPC</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Triple-Level and Quad-Level Cell (TLC/QLC) NAND flash wears over program/erase cycles, shifting
                    threshold voltages. Enterprise NVMe controllers use <strong>Quasi-Cyclic LDPC (QC-LDPC)</strong>{' '}
                    over 4 KiB pages: fast hard-decision reads pass in 1–2 iterations, falling back on read failure to
                    multi-threshold <strong>soft LLR reads</strong> (3–7 voltage strobes) to rescue aged cells!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Ceph / S3 ISA-L &amp; Locally Repairable Codes
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Intel’s <strong>Intelligent Storage Acceleration Library (ISA-L)</strong> compiles{' '}
                    <MathFormula tex="\mathrm{GF}(2^8)" /> Reed–Solomon into Single Instruction, Multiple Data (SIMD)
                    16-entry nibble lookup shuffles (<code>vpshufb</code> / AVX-512 <code>vgf2p8affineqb</code>), hitting
                    &gt;20 GB/s/core. For single-disk rebuilds, <strong>Locally Repairable Codes (LRC)</strong> add
                    local group parities to cut rebuild network I/O by ~2×!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. 5G NR, Wi-Fi 7 &amp; 800G Ethernet PHYs
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Fifth-Generation New Radio (5G NR)</strong> and <strong>Wi-Fi 7 (IEEE 802.11be)</strong>{' '}
                    run hardware-pipelined QC-LDPC (circulant-block shifted matrices) for multi-Gbps data channels,
                    pairing 5G control channels with Arıkan’s Polar codes. Meanwhile, 400G/800G optical datacenter
                    links enforce hard-latency KP4 Reed–Solomon <code>RS(544, 514)</code> at &lt;100 ns!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Quasi-Cyclic LDPC (QC-LDPC)</strong> dominates hardware silicon: instead of wiring
                arbitrary random edges across 16,000 flip-flops, QC-LDPC builds <MathFormula tex="H" /> out of{' '}
                <MathFormula tex="Z \times Z" /> identity matrices cyclically shifted by offsets. That turns irregular
                graph routing into regular barrel-shifter lanes that process <MathFormula tex="Z" /> edges in parallel
                every clock cycle!
              </p>
              <Callout kind="research" title="Why LRC Trades Tiny Storage for Rebuild Bandwidth">
                Standard <MathFormula tex="\text{RS}(12, 4)" /> forces a cluster to read 12 healthy shards across the
                datacenter just to reconstruct 1 dead disk. Microsoft Azure’s{' '}
                <strong>Locally Repairable Code (LRC)</strong> (e.g., <MathFormula tex="(12, 2, 2)" />: 12 data shards
                split into two groups of 6 each with a local parity + 2 global parities) recovers any single disk from
                only 6 shards—halving cross-rack repair traffic!
              </Callout>
            </>
          ),
          terms: ['Quasi-Cyclic LDPC (QC-LDPC)', 'Locally Repairable Code (LRC)'],
          references: [
            {
              label: 'Erasure Coding in Windows Azure Storage (Locally Repairable Codes)',
              authors: 'Huang, C., Simitci, H., Xu, Y., Ogus, A., Calder, B., Gopalan, P., Li, J. & Yekhanin, S.',
              venue: 'USENIX Annual Technical Conference (ATC)',
              year: 2012,
            },
            {
              label: '3GPP TS 38.212: NR Multiplexing and Channel Coding (QC-LDPC & Polar Codes)',
              authors: '3GPP',
              venue: 'Technical Specification',
              year: 2024,
            },
          ],
        },
        {
          id: 'channel-capacity-fec-interactive-lab',
          title: 'Interactive Lab: Channel Capacity, Shannon–Hartley, Hamming & LDPC',
          subtitle: 'Predict–Observe–Explain (POE) across BSC/BEC capacity, AWGN power limits, Hamming (7,4) aliasing, and LDPC Min-Sum decoding',
          tag: 'Interactive Lab · Section 4.2.2',
          fragments: 0,
          takeaway:
            'Channel limits (C_BSC, C_BEC, Shannon–Hartley) tell you what rates are physically possible, while algebraic codes (Hamming, Reed–Solomon) and sparse graphical decoders (LDPC) construct practical systems approaching those limits.',
          visual: <ChannelCapacityFecLab />,
          notes: (
            <>
              <p>
                Work through all four presets using the Step-0{' '}
                <strong>Predict–Observe–Explain (POE)</strong> workflow:
              </p>
              <ol>
                <li>
                  <strong>BSC vs. BEC Capacity:</strong> See why visible erasures (<MathFormula tex="1-\epsilon" />)
                  beat silent flips (<MathFormula tex="1-H_2(p)" />) by <MathFormula tex="0.390\text{ bits/use}" /> at{' '}
                  <MathFormula tex="11\%" /> corruption.
                </li>
                <li>
                  <strong>Shannon–Hartley Trade-Off:</strong> Observe widening bandwidth from{' '}
                  <MathFormula tex="20 \to 40\text{ MHz}" /> at fixed transmit power halve SNR (<MathFormula tex="15 \to 7.5" />)
                  yet still lift capacity from <MathFormula tex="80 \to 123.5\text{ Mbps}" /> toward{' '}
                  <MathFormula tex="C_\infty = 432.8\text{ Mbps}" />.
                </li>
                <li>
                  <strong>Hamming (7,4) Double-Bit Trap:</strong> Watch two flips at positions 3 and 5 produce syndrome{' '}
                  <MathFormula tex="3 \oplus 5 = 6" />, triggering a silent 3rd-bit corruption.
                </li>
                <li>
                  <strong>LDPC Belief Propagation:</strong> Trace one Min-Sum pass where two satisfied neighbors pass{' '}
                  <MathFormula tex="-4.0" /> messages into <MathFormula tex="v_3" />, rescuing its weak wrong-sign
                  channel LLR (<MathFormula tex="+0.2 \to -7.8" />).
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Binary Symmetric Channel (BSC)',
            'Binary Erasure Channel (BEC)',
            'Low-Density Parity-Check (LDPC) Code',
          ],
        },
        {
          id: 'check-ldpc-sota',
          title: 'Diagnostic Check: Sparse LDPC Belief Propagation & Production FEC',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          fragments: 0,
          takeaway:
            'LDPC exploits sparse Tanner graphs and continuous soft LLR messages (avoiding self-feedback via extrinsic updates and girth ≥ 6) to approach Shannon capacity in O(n) hardware complexity.',
          visual: (
            <CheckQuestion
              scenario="An enterprise NVMe SSD controller uses a 4 KiB Quasi-Cyclic LDPC (QC-LDPC) code with Normalized Min-Sum Belief Propagation (BP). After heavy NAND wear, a page fails hard-decision decoding on the first read, triggering a 5-threshold soft voltage read."
              prompt="Why do soft Log-Likelihood Ratios (LLRs) paired with extrinsic message passing rescue pages that hard-decision algebraic decoding cannot?"
              options={[
                {
                  id: 'a',
                  label: 'Soft LLRs convert the NAND channel into a Reed–Solomon Cauchy matrix over GF(2⁸)',
                  detail: 'Reed–Solomon uses algebraic finite-field symbols, not iterative binary LLR message passing.',
                },
                {
                  id: 'b',
                  label: 'Variable nodes feed their full posterior LLR back to every check to double confidence each round',
                  detail: 'Feeding a check’s own message back (non-extrinsic) creates echo loops that stall convergence.',
                },
                {
                  id: 'c',
                  label: 'Soft LLRs preserve per-bit reliability magnitudes so strong neighbors flip weak ambiguous cells extrinsically',
                  detail: 'Min-Sum weights check evidence by the weakest neighbor’s |LLR| and subtracts self-messages.',
                },
                {
                  id: 'd',
                  label: 'QC-LDPC packs parity matrices with 50% ones (dense H) so every bit checks all 32,768 bits directly',
                  detail: 'Dense H costs O(n²) and creates countless 4-cycles; LDPC relies strictly on sparse H.',
                },
              ]}
              correctId="c"
              explanation="Hard-slicing every flash cell to {0, 1} discards voltage-margin information—making a cell right on the decision boundary look identical to a deeply programmed cell. Multi-threshold reads supply soft LLRs (sign + confidence magnitude), allowing strong neighbors on sparse parity checks to extrinsically flip only the low-confidence corrupted cells in O(n) iterations."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the three FEC families partition modern infrastructure: <strong>Hamming/SECDED</strong>{' '}
                for single-cycle DRAM words, <strong>Reed–Solomon / LRC</strong> over <MathFormula tex="\mathrm{GF}(2^8)" />{' '}
                for distributed storage shards and optical packets, and <strong>QC-LDPC</strong> for soft-decision radio
                (Wi-Fi 7 / 5G NR) and NAND flash (NVMe SSDs)!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
