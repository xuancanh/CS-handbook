import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function ArikanButterflyAndTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-bit Arikan channel polarization butterfly splitting two BEC(0.5) wires into W minus at 0.25 bits and W plus at 0.75 bits, extending to a 4-bit polarization tree"
    >
      {/* Left: 2x2 Butterfly */}
      <rect x="14" y="10" width="388" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        A. 2-Bit Arıkan Kernel G₂: Two BEC(0.50) Wires
      </text>
      <text x="30" y="47" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x₁ = u₁ ⊕ u₂, x₂ = u₂ · Raw sum = 0.50 + 0.50 = 1.00 bit
      </text>

      {/* Top wire u1 -> x1 */}
      <text x="34" y="88" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">u₁</text>
      <line x1="54" y1="84" x2="162" y2="84" stroke="var(--danger)" strokeWidth="2" />
      <circle cx="106" cy="84" r="11" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="106" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">⊕</text>
      <text x="142" y="76" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">x₁</text>

      {/* Bottom wire u2 -> x2 */}
      <text x="34" y="144" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">u₂</text>
      <line x1="54" y1="140" x2="162" y2="140" stroke="var(--ok)" strokeWidth="2" />
      <line x1="106" y1="140" x2="106" y2="95" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="106" cy="140" r="3.5" fill="var(--accent)" />
      <text x="142" y="132" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">x₂</text>

      {/* Channel boxes */}
      <rect x="162" y="68" width="66" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="195" y="88" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">W (0.5)</text>
      <rect x="162" y="124" width="66" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="195" y="144" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">W (0.5)</text>

      {/* Output arrows */}
      <line x1="228" y1="84" x2="244" y2="84" stroke="var(--danger)" strokeWidth="1.6" />
      <line x1="228" y1="140" x2="244" y2="140" stroke="var(--ok)" strokeWidth="1.6" />

      {/* Outputs & polarized rates (generous right padding inside x=402) */}
      <text x="250" y="81" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        W⁻: I = 0.25 bit
      </text>
      <text x="250" y="95" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        erasure ε⁻ = 0.75
      </text>
      <text x="250" y="137" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        W⁺: I = 0.75 bit
      </text>
      <text x="250" y="151" fontSize="7.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        erasure ε⁺ = 0.25
      </text>

      <rect x="30" y="166" width="356" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="208" y="181" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        I(W⁻) + I(W⁺) = 0.25 + 0.75 = 1.00 bit (Zero loss!)
      </text>

      {/* Right: 4-Bit Tree */}
      <rect x="418" y="10" width="388" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. 4-Bit Recursion: [0.0625, 0.4375, 0.5625, 0.9375]
      </text>
      <text x="434" y="47" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Freeze noisy u₁, u₂ to 0; carry payload on clean u₃, u₄!
      </text>

      {[
        { label: 'u₁ (W⁻⁻)', val: '0.0625', tag: 'FROZEN = 0', w: 10, color: 'var(--danger)', y: 66 },
        { label: 'u₂ (W⁻⁺)', val: '0.4375', tag: 'FROZEN = 0', w: 70, color: 'var(--warn)', y: 98 },
        { label: 'u₃ (W⁺⁻)', val: '0.5625', tag: 'INFO DATA', w: 90, color: 'var(--teal)', y: 130 },
        { label: 'u₄ (W⁺⁺)', val: '0.9375', tag: 'INFO DATA', w: 150, color: 'var(--ok)', y: 162 },
      ].map((row) => (
        <g key={row.label}>
          <text x="436" y={row.y + 13} fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={row.color}>
            {row.label}
          </text>
          <rect x="512" y={row.y} width="160" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
          <rect x="512" y={row.y} width={row.w} height="18" rx="4" fill={row.color} opacity="0.85" />
          <text x="682" y={row.y + 13} fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill={row.color}>
            {row.val} ({row.tag})
          </text>
        </g>
      ))}
    </svg>
  );
}

const POLAR_SC_CODE = `def f_minsum(l1, l2):
    """W^- check-node LLR: sign product * min magnitude."""
    sgn = 1.0 if (l1 >= 0) == (l2 >= 0) else -1.0
    return sgn * min(abs(l1), abs(l2))

def g_combine(l1, l2, u_hat):
    """W^+ variable-node LLR conditioned on decoded u_hat in {0, 1}."""
    return (l1 if u_hat == 0 else -l1) + l2

def sc_decode_4bit(llr, frozen_mask):
    """Exact recursive N=4 Successive Cancellation (SC) Polar decoder."""
    # Stage 1: left W^- branch (u1, u2)
    l_minus = [f_minsum(llr[0], llr[2]), f_minsum(llr[1], llr[3])]
    L_u1 = f_minsum(l_minus[0], l_minus[1])
    u1 = 0 if frozen_mask[0] or L_u1 >= 0 else 1

    L_u2 = g_combine(l_minus[0], l_minus[1], u1)
    u2 = 0 if frozen_mask[1] or L_u2 >= 0 else 1

    # Partial sums propagate decoded (u1, u2) into right W^+ branch
    s0, s1 = u1 ^ u2, u2
    l_plus = [g_combine(llr[0], llr[2], s0), g_combine(llr[1], llr[3], s1)]
    L_u3 = f_minsum(l_plus[0], l_plus[1])
    u3 = 0 if frozen_mask[2] or L_u3 >= 0 else 1

    L_u4 = g_combine(l_plus[0], l_plus[1], u3)
    u4 = 0 if frozen_mask[3] or L_u4 >= 0 else 1
    return [u1, u2, u3, u4]`;

export const channelPolarizationAndPolarCodesTopic: Topic = {
  id: 'channel-polarization-and-polar-codes',
  number: '7.1',
  title: 'Channel Polarization, Arıkan Polar Codes & CA-SCL Decoding',
  summary:
    'Discover how Arıkan’s recursive 2×2 transform turns identical noisy channels into pure noiseless and useless synthetic wires, derive capacity conservation and Bhattacharyya polarization bounds, trace Successive Cancellation (SC) and CRC-Aided SC-List (CA-SCL) decoding, and analyze 5G NR finite-blocklength trade-offs vs. LDPC.',
  status: 'ready',
  sections: [
    {
      id: 'arikan-polarization-and-bhattacharyya',
      number: '7.1.1',
      title: 'Channel Polarization (W⁻, W⁺), Capacity Conservation & Arıkan’s Theorem',
      depth: 'concept',
      summary:
        'Trace how combining two identical channels via x₁ = u₁⊕u₂, x₂ = u₂ concentrates capacity onto W⁺ while pushing noise onto W⁻, prove I(W⁻)+I(W⁺) = 2I(W), and bound reliability with the Bhattacharyya parameter Z(W).',
      prerequisites: [
        'Mutual Information & Chain Rule I(A,B;C) = I(A;C) + I(B;C|A)',
        'Binary Erasure & Symmetric Channel Capacity (BEC(ε), BSC(p))',
      ],
      terms: [
        'Channel Polarization',
        'Arıkan Polar Code',
        'Frozen Bits',
        'Bhattacharyya Parameter Z(W)',
      ],
      slides: [
        {
          id: 'polar-two-bad-wires-intuition',
          title: 'Two Bad Wires → One Clean + One Useless Wire: Arıkan’s Core Trick',
          subtitle: 'Exact capacity arithmetic on BEC(0.50) without losing a single bit of total capacity',
          tag: 'Basics · Stage 1 Intuition',
          fragments: 2,
          takeaway:
            'XOR-coupling two identical BEC(ε) channels splits total capacity 2(1−ε) unevenly: u₁ sees degraded channel W⁻ with erasure 2ε−ε², while u₂ (given u₁) sees upgraded channel W⁺ with erasure ε².',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <ArikanButterflyAndTreeSvg />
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
                <strong>BEC(ε)</strong> (Binary Erasure Channel) delivers each bit intact with probability{' '}
                <MathFormula tex="1-\epsilon" /> or erases it to <code>?</code> with probability{' '}
                <MathFormula tex="\epsilon" />. Its capacity (max reliable bits/use) is{' '}
                <MathFormula tex="I(W) = 1 - \epsilon" />.{' '}
                <strong>⊕</strong> is modulo-2 addition (XOR over <code>GF(2)</code>, where{' '}
                <code>1⊕1 = 0</code>), and <strong>frozen bits</strong> are weak input slots pinned to a
                shared constant <code>0</code>.
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.85rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why W⁻ Gets Worse (u₁ Before u₂)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      To recover <MathFormula tex="u_1 = x_1 \oplus x_2" /> from <MathFormula tex="(y_1, y_2)" />, the
                      decoder needs <em>both</em> <MathFormula tex="y_1" /> and <MathFormula tex="y_2" /> unerased! On{' '}
                      <MathFormula tex="\mathrm{BEC}(0.5)" />, that succeeds only{' '}
                      <MathFormula tex="0.5 \times 0.5 = 0.25" /> of the time (<MathFormula tex="\epsilon^- = 0.75" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why W⁺ Gets Better (u₂ Given u₁)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Once <MathFormula tex="u_1" /> is known (e.g., <strong>frozen to 0</strong>!), the decoder gets{' '}
                      <em>two</em> independent observations of <MathFormula tex="u_2" />: directly via{' '}
                      <MathFormula tex="y_2" /> AND via <MathFormula tex="y_1 \oplus u_1" />! It fails only if both
                      erase (<MathFormula tex="\epsilon^+ = 0.5^2 = 0.25" />)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you have two identical flaky wires that each erase half of all bits—a Binary Erasure Channel
                with <MathFormula tex="\epsilon = 0.50" /> and capacity <MathFormula tex="I(W) = 0.50" /> bit. Earlier
                we saw random long codes and sparse-graph LDPC codes approach that limit. In 2009, Erdal Arıkan asked
                whether an <em>explicit, deterministic</em> code could prove capacity achievement with{' '}
                <MathFormula tex="O(N \log N)" /> complexity.
              </p>
              <p>
                In Panel A, Arıkan couples two inputs with one XOR gate: <MathFormula tex="x_1 = u_1 \oplus u_2" /> and{' '}
                <MathFormula tex="x_2 = u_2" />. Decoding <MathFormula tex="u_1" /> first fails if <em>either</em> wire
                erases, dropping capacity to <MathFormula tex="0.25" /> bit (<MathFormula tex="W^-" />). Once{' '}
                <MathFormula tex="u_1" /> is known, <MathFormula tex="u_2" /> gets two independent observations (
                <MathFormula tex="y_2" /> and <MathFormula tex="y_1 \oplus u_1" />), lifting capacity to{' '}
                <MathFormula tex="0.75" /> bit (<MathFormula tex="W^+" />)—conserving total capacity at{' '}
                <MathFormula tex="1.00" /> bit.
              </p>
              <p>
                Panel B applies the same butterfly recursively to four wires, polarizing capacities to{' '}
                <MathFormula tex="[0.0625, 0.4375, 0.5625, 0.9375]" /> (sum <MathFormula tex="2.00" />). Freezing the
                noisy slots (<MathFormula tex="u_1, u_2" />) to <code>0</code> leaves clean channels for data. Next, we
                prove why this works on every symmetric binary-input channel.
              </p>
              <Callout kind="invariant" title="Frozen Bits Are Not Wasted">
                Freezing the bad inputs <MathFormula tex="\mathcal{F}" /> (like <MathFormula tex="u_1" /> in{' '}
                <MathFormula tex="W^-" />) to known constant <code>0</code> prevents transmission errors on unreliable
                leaves while unlocking the upgraded synthetic channels{' '}
                <MathFormula tex="\mathcal{A} = \mathcal{F}^c" /> for real payload bits.
              </Callout>
            </>
          ),
          terms: ['Channel Polarization', 'Arıkan Polar Code', 'Frozen Bits'],
          references: [
            {
              label: 'Channel Polarization: A Method for Constructing Capacity-Achieving Codes for Symmetric Binary-Input Memoryless Channels',
              authors: 'Arıkan, E.',
              venue: 'IEEE Transactions on Information Theory, 55(7), pp. 3051–3073',
              year: 2009,
            },
          ],
        },
        {
          id: 'arikan-polarization-theorem-derivation',
          title: 'Capacity Conservation, Bhattacharyya Bounds & Arıkan’s Polarization Theorem',
          subtitle: 'Proving I(W⁻) + I(W⁺) = 2I(W) via the Chain Rule and bounding error decay O(2^(−√N))',
          tag: 'Foundations · Stage 2 Proof',
          fragments: 0,
          takeaway:
            'Because G₂ is invertible over GF(2), the Mutual Information Chain Rule guarantees I(W⁻)+I(W⁺) = 2I(W); meanwhile, Bhattacharyya recursion Z(W⁺) = Z(W)² drives a fraction I(W) of synthetic channels to Z → 0 with error O(2^(−N^β)) for β < ½.',
          visual: (
            <Derivation
              title="Polarization Conservation & Bhattacharyya Convergence"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Bijection Preserves Joint Mutual Information',
                  tex: 'I(U_1, U_2; Y_1, Y_2) = I(X_1, X_2; Y_1, Y_2) = I(X_1; Y_1) + I(X_2; Y_2) = 2 I(W)',
                  note: 'Recall mutual information I(X;Y) measures bits learned about X from observing Y. Because (x₁, x₂) = (u₁⊕u₂, u₂) is a 1-to-1 linear map over GF(2) and both channel uses are independent, total information is strictly 2 I(W).',
                },
                {
                  label: 'Chain Rule Splits Capacity into W⁻ and W⁺',
                  tex: 'I(U_1, U_2; Y_1, Y_2) = \\underbrace{I(U_1; Y_1, Y_2)}_{I(W^-)} + \\underbrace{I(U_2; Y_1, Y_2 \\mid U_1)}_{I(W^+)} = 2 I(W)',
                  note: 'By the Chain Rule I(A,B;C) = I(A;C) + I(B;C|A). With uniform independent U₁, U₂ (so I(U₁;U₂)=0), I(U₂; Y₁,Y₂ | U₁) = I(U₂; Y₁,Y₂,U₁) = I(W⁺). Moreover, I(W⁻) ≤ I(W) ≤ I(W⁺)!',
                },
                {
                  label: 'Bhattacharyya Parameter Z(W) Recursion',
                  tex: 'Z(W) = \\sum_y \\sqrt{W(y\\mid 0)W(y\\mid 1)},\\qquad Z(W^+) = Z(W)^2,\\qquad Z(W^-) \\le 2Z(W) - Z(W)^2',
                  note: 'Z(W) ∈ [0, 1] upper-bounds single-bit maximum-likelihood error. Plug in numbers: for BEC(ε), Z(W) = ε identically (so Z(W⁺)=ε², Z(W⁻)=2ε−ε² with equality!). For BSC(0.1), Z = 2√(0.1·0.9) = 0.6 exactly.',
                },
                {
                  label: 'Arıkan–Telatar Rate & Error Exponent (N = 2ⁿ)',
                  tex: '\\lim_{N\\to\\infty} \\frac{\\bigl|\\{i : I(W_N^{(i)}) > 1 - \\delta\\}\\bigr|}{N} = I(W),\\qquad P_e(\\mathrm{SC}) \\le \\sum_{i \\in \\mathcal{A}} Z(W_N^{(i)}) = O\\!\\left(2^{-N^{\\beta}}\\right)\\;\\forall \\beta < \\tfrac{1}{2}',
                  note: 'Here 𝒜 is the set of active info-bit indices, and G_N = B_N F^{⊗n} is the n-fold Kronecker power of F = [[1,0],[1,1]] (with bit-reversal permutation B_N). Any rate R < C is achieved reliably in O(N log N) time!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step 1 relies purely on invertibility: because <MathFormula tex="(u_1, u_2)" /> maps 1-to-1 onto{' '}
                <MathFormula tex="(x_1, x_2)" />, total mutual information stays strictly <MathFormula tex="2I(W)" />.
                Step 2 applies the Chain Rule to split that fixed budget unevenly into <MathFormula tex="W^-" />{' '}
                (decoding <MathFormula tex="u_1" /> alone) and <MathFormula tex="W^+" /> (decoding{' '}
                <MathFormula tex="u_2" /> with <MathFormula tex="u_1" /> revealed).
              </p>
              <p>
                To prove errors actually vanish, Arıkan tracks the Bhattacharyya overlap <MathFormula tex="Z(W)" />. On
                a Binary Symmetric Channel flipping bits with <MathFormula tex="p = 0.1" />,{' '}
                <MathFormula tex="Z = 2\sqrt{0.1 \cdot 0.9} = 0.6" />. Each <code>+</code> step squares{' '}
                <MathFormula tex="Z" /> (<MathFormula tex="0.6 \to 0.36 \to 0.1296" />), driving error probability
                rapidly toward zero.
              </p>
              <p>
                Across the full tree, leaf capacities form a <strong>bounded martingale</strong>: their average remains{' '}
                <MathFormula tex="I(W)" /> while splitting variance forces leaves toward <MathFormula tex="0" /> or{' '}
                <MathFormula tex="1" />. Section 7.1.2 next turns this theorem into an <MathFormula tex="O(N \log N)" />{' '}
                decoder.
              </p>
            </>
          ),
          terms: ['Channel Polarization', 'Bhattacharyya Parameter Z(W)', 'Arıkan Polar Code'],
          references: [
            {
              label: 'On the Rate of Channel Polarization',
              authors: 'Arıkan, E. & Telatar, E.',
              venue: 'IEEE International Symposium on Information Theory (ISIT)',
              year: 2009,
            },
          ],
        },
        {
          id: 'check-arikan-polarization',
          title: 'Diagnostic Check: Arıkan Polarization & Capacity Conservation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'Channel polarization preserves total mutual information I(W⁻)+I(W⁺) = 2I(W) while squaring Z(W⁺) = Z(W)² on good branches so payload bits placed on high-capacity leaves achieve rate R < C.',
          visual: (
            <CheckQuestion
              scenario="An engineer builds an N = 4 Polar code over independent Binary Erasure Channels BEC(ε = 0.25), where each raw wire has capacity I(W) = 1 − 0.25 = 0.75 bits (total raw capacity = 3.00 bits across 4 uses)."
              prompt="After 2 levels of Arıkan polarization (W⁻⁻, W⁻⁺, W⁺⁻, W⁺⁺), what happens to the capacities of the 4 synthetic channels and where should the k = 3 information bits be placed?"
              options={[
                {
                  id: 'a',
                  label: 'All 4 channels drop below 0.75 because XOR coupling introduces extra erasure noise, reducing total capacity below 3.00 bits',
                  detail: 'G₂ is a bijection over GF(2), so total mutual information is conserved identically at 4 × 0.75 = 3.000 bits.',
                },
                {
                  id: 'b',
                  label: 'W⁻⁻ has the lowest capacity (0.5625² ≈ 0.316 b) and is frozen to 0, while W⁻⁺ (0.809), W⁺⁻ (0.879), and W⁺⁺ (0.996) carry the 3 payload bits—summing strictly to 3.000 bits',
                  detail: 'Exact BEC formulas give ε⁻ = 0.4375, ε⁺ = 0.0625, yielding leaf capacities [0.3164, 0.8086, 0.8789, 0.9961] summing to 3.0000 bits.',
                },
                {
                  id: 'c',
                  label: 'W⁻⁻ is the strongest channel (0.996 b) because it combines both observations before decoding u₂',
                  detail: 'W⁻⁻ suffers erasures whenever ANY of the 4 wires erases, making it the weakest channel (0.75⁴ = 0.3164).',
                },
                {
                  id: 'd',
                  label: 'Frozen bits must be transmitted out-of-band over a separate wire so the decoder knows their values',
                  detail: 'Frozen bit positions and their fixed values (typically all 0s) are predetermined constants shared at design time.',
                },
              ]}
              correctId="b"
              explanation="For BEC(0.25): stage 1 gives I(W⁻) = (1−0.25)² = 0.5625 and I(W⁺) = 1 − 0.25² = 0.9375 (sum = 1.50). Stage 2 splits W⁻ into [0.5625², 1 − 0.4375²] = [0.3164, 0.8086] and W⁺ into [0.9375², 1 − 0.0625²] = [0.8789, 0.9961]. Notice 0.3164 + 0.8086 + 0.8789 + 0.9961 = 3.0000 identically! Freezing the weakest leaf u₁ (W⁻⁻) protects all 3 remaining information channels."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the BEC recursion predicts the extremes even by hand: taking only <code>−</code>{' '}
                branches gives <MathFormula tex="I(W^{--}) = (1-\epsilon)^4 = 0.75^4 \approx 0.3164" />, whereas taking
                only <code>+</code> branches gives <MathFormula tex="I(W^{++}) = 1 - \epsilon^4 = 1 - 0.25^4 \approx 0.9961" />.
                Meanwhile, the total across all four leaves never moves from <MathFormula tex="4(1-\epsilon) = 3.000" />.
              </p>
              <p>
                The common misconception behind option (c) is reversing the decoding order: <MathFormula tex="u_1" />{' '}
                sees <MathFormula tex="W^{--}" /> precisely because it must be decoded <em>first</em> with zero side
                information, so every single erasure along the chain hurts it. Freezing <MathFormula tex="u_1 = 0" />{' '}
                at design time needs no side channel and unlocks the three strong leaves for payload data.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sc-ca-scl-decoding-and-5g-nr',
      number: '7.1.2',
      title: 'Successive Cancellation (SC), CA-SCL Decoding & 5G NR Trade-Offs vs. LDPC',
      depth: 'internals',
      summary:
        'Trace the O(N log N) Successive Cancellation LLR tree (f-node and g-node), fix finite-blocklength polarization error cascades with CRC-Aided SC-List (CA-SCL) decoding and 5G NR rate matching, and compare Polar latency against parallel QC-LDPC.',
      prerequisites: ['Section 7.1.1 (Arıkan Polarization Tree & Frozen Bits)'],
      terms: [
        'Successive Cancellation (SC)',
        'CRC-Aided SC-List (CA-SCL)',
        'Path Metric (PM)',
        '5G NR Polar Rate Matching',
      ],
      slides: [
        {
          id: 'sc-polar-decoder-code',
          title: 'Successive Cancellation (SC) Polar Decoding: f-Nodes, g-Nodes & Partial Sums',
          subtitle: 'Exact O(N log N) recursive LLR tree traversal in Python',
          tag: 'Internals · Decoder Kernel',
          fragments: 0,
          takeaway:
            'Successive Cancellation walks a depth-log₂(N) binary tree: left branches compute box-plus f-node LLRs for W⁻, and right branches combine previously decoded partial sums via additive g-node LLRs for W⁺.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{
                  padding: '0.45rem 0.72rem',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-subtle)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>LLR convention:</strong> A{' '}
                <strong>Log-Likelihood Ratio</strong> <MathFormula tex="L(x) = \ln\!\bigl(P(y\mid x{=}0)/P(y\mid x{=}1)\bigr)" />{' '}
                encodes both bit sign (<code>+</code> favors <code>0</code>, <code>−</code> favors <code>1</code>) and
                confidence (magnitude <MathFormula tex="|L|" />). Hardware uses <code>f_minsum</code> as a fast
                approximation to the exact box-plus rule{' '}
                <MathFormula tex="2\,\mathrm{atanh}\!\bigl(\tanh(L_1/2)\tanh(L_2/2)\bigr)" />.
              </div>
              <CodeWalkthrough
                title="Recursive N = 4 Successive Cancellation (SC) LLR Decoder"
                filename="polar_sc_decode.py"
                language="python"
                code={POLAR_SC_CODE}
                steps={[
                  {
                    title: '1. W⁻ Check-Node Min-Sum Rule (f-node)',
                    lines: [1, 2, 3, 4],
                    tag: 'f-node',
                    explanation:
                      'Solves the parity constraint u₁ = x₁⊕x₂: sign is the XOR of signs, and reliability is capped by the weaker branch min(|L₁|, |L₂|).',
                  },
                  {
                    title: '2. W⁺ Variable-Node Update (g-node)',
                    lines: [6, 7, 8],
                    tag: 'g-node',
                    explanation:
                      'Once û₁ is decided, x₁ = u₁⊕u₂ implies LLR(u₂) adds +L₁ (if û₁=0) or −L₁ (if û₁=1) directly to L₂—boosting reliability!',
                  },
                  {
                    title: '3. Decode Left Subtree (u₁, u₂) with Frozen Clamping',
                    lines: [12, 13, 14, 15, 16, 17, 18],
                    tag: 'Left Subtree',
                    explanation:
                      'If frozen_mask[i] is True, force û_i = 0 unconditionally regardless of noisy channel LLR! Otherwise decide 0 if LLR ≥ 0 else 1.',
                  },
                  {
                    title: '4. Propagate Partial Sums into Right Subtree (u₃, u₄)',
                    lines: [20, 21, 22, 23, 24, 26, 27, 28],
                    tag: 'Partial Sums',
                    explanation:
                      'Re-encode partial sums (u₁⊕u₂, u₂) to feed exact g_combine values into the right half, unlocking high-reliability u₃ and u₄!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Real decoders replace erasures with soft Log-Likelihood Ratios (LLRs): positive favors <code>0</code>,
                negative favors <code>1</code>, and larger magnitude signals higher confidence. Notice how{' '}
                <code>f_minsum</code> and <code>g_combine</code> mirror the check-node and variable-node rules of LDPC
                sparse-graph belief propagation.
              </p>
              <p>
                Walk through <code>sc_decode_4bit</code> top-down. First, <code>l_minus</code> applies{' '}
                <code>f_minsum</code> to pairs <code>(0, 2)</code> and <code>(1, 3)</code>, capping magnitude at the
                weaker branch. After clamping frozen bits to <code>0</code> and deciding <code>u1</code> and{' '}
                <code>u2</code>, line 21 re-encodes partial sums <code>s0 = u1 ^ u2</code> and <code>s1 = u2</code>.
              </p>
              <p>
                Feeding those sums into <code>g_combine</code> removes XOR coupling and coherently adds both wires’
                LLRs, boosting <code>u3</code> and <code>u4</code>. Total work is <MathFormula tex="O(N \log N)" />,
                yet one bad early bit cascades downstream—motivating list decoding next.
              </p>
            </>
          ),
          terms: ['Successive Cancellation (SC)'],
        },
        {
          id: 'ca-scl-and-5g-nr-rate-matching',
          title: 'CRC-Aided SC-List (CA-SCL) Decoding & 5G NR Control-Channel Rate Matching',
          subtitle: 'Why Tal & Vardy’s list decoding + embedded CRC rescued Polar codes for 3GPP 5G New Radio',
          tag: 'Internals · 5G NR Standard',
          fragments: 2,
          takeaway:
            'Plain SC fails at short blocklengths because one early mistake cascades down the tree; Tal–Vardy CA-SCL tracks L candidate paths scored by LLR Path Metric (PM) and filters survivors with an embedded CRC, matching ML decoding at N ≤ 1024.',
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
                <strong>CRC</strong> (Cyclic Redundancy Check) appends a short polynomial checksum to detect corrupted
                candidates. <strong>ML</strong> (Maximum Likelihood) decoding picks the globally closest valid codeword.{' '}
                <strong>BLER</strong> (Block Error Rate) is the fraction of whole packets decoded with ≥1 wrong bit, and{' '}
                <strong>dB</strong> (decibels) measures SNR gain on a log scale (<MathFormula tex="10\log_{10}" />).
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
                      1. Tal–Vardy SC-List &amp; CRC-Aided (CA-SCL)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      At each unfrozen bit <MathFormula tex="u_i" />, SC-List forks every active path into{' '}
                      <code>0</code> and <code>1</code> (doubling <MathFormula tex="L \to 2L" /> paths), penalizes
                      disagreeing LLR signs via hardware-friendly{' '}
                      <strong>Path Metric</strong> <MathFormula tex="\mathrm{PM}_i = \mathrm{PM}_{i-1} + |L_i|" /> when{' '}
                      <MathFormula tex="\hat{u}_i \neq \text{hard}(L_i)" />, and prunes back to the lowest-cost{' '}
                      <MathFormula tex="L" /> paths (e.g., <MathFormula tex="L = 8" /> or <MathFormula tex="32" />). At
                      the end, an appended <strong>11- or 24-bit CRC</strong> selects the single valid path—often
                      beating the top-PM unverified path by &gt;1 dB!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. 5G NR (3GPP TS 38.212) Rate Matching
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Arıkan mother codes exist only at lengths <MathFormula tex="N = 2^n" /> (64, 128, 256, 512,
                      1024), whereas 5G NR control channels (<strong>PDCCH</strong> downlink, <strong>PUCCH</strong>{' '}
                      uplink, <strong>PBCH</strong> broadcast) need arbitrary packet lengths <MathFormula tex="E" />.
                      3GPP applies sub-block interleaving plus:
                    </p>
                    <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Puncturing</strong> (<MathFormula tex="E &lt; N" />, low rate): omit bits, set LLR = 0;</li>
                      <li><strong>Shortening</strong> (<MathFormula tex="E &lt; N" />, high rate): force known 0s, set LLR = +∞;</li>
                      <li><strong>Repetition</strong> (<MathFormula tex="E &gt; N" />): wrap circular buffer &amp; sum LLRs!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                At short lengths like <MathFormula tex="N = 128" />, polarization is incomplete. If a mediocre leaf
                shows a weak LLR of <MathFormula tex="+0.2" />, plain SC commits to <code>0</code>—and if true bit{' '}
                <code>1</code> was sent, every downstream partial sum turns toxic. Tal and Vardy’s{' '}
                <strong>SC-List (SCL)</strong> keeps <MathFormula tex="L" /> candidate paths alive instead of gambling.
              </p>
              <p>
                For <MathFormula tex="L = 2" />, picking <code>0</code> agrees with <MathFormula tex="+0.2" /> (penalty{' '}
                <code>0</code>) while picking <code>1</code> pays just <MathFormula tex="0.2" />, so both survive. Later
                strong evidence kills the bad branch, and a trailing CRC selects the single valid codeword even if a
                corrupted path scored slightly better.
              </p>
              <p>
                To match arbitrary packet lengths to power-of-two mother codes, 5G NR combines sub-block interleaving
                with puncturing, shortening, or repetition. It also interleaves <strong>Distributed CRC</strong> bits
                across the payload to prune illegal paths early during blind PDCCH searches—before switching to LDPC on
                long data frames next.
              </p>
            </>
          ),
          terms: ['CRC-Aided SC-List (CA-SCL)', 'Path Metric (PM)', '5G NR Polar Rate Matching'],
          references: [
            {
              label: 'List Decoding of Polar Codes',
              authors: 'Tal, I. & Vardy, A.',
              venue: 'IEEE Transactions on Information Theory, 61(5), pp. 2213–2226',
              year: 2015,
            },
            {
              label: 'Design of Polar Codes in 5G New Radio',
              authors: 'Bioglio, V., Condo, C. & Land, I.',
              venue: 'IEEE Communications Surveys & Tutorials, 23(1), pp. 29–40',
              year: 2021,
            },
          ],
        },
        {
          id: 'polar-vs-ldpc-finite-blocklength',
          title: 'Trade-Offs: Finite-Blocklength Polar Rate Loss vs. LDPC Throughput & Latency',
          subtitle: 'Why 5G NR splits control channels (Polar CA-SCL) from multi-Gbps data channels (QC-LDPC)',
          tag: 'Trade-Offs · Stage 4 Architecture',
          fragments: 2,
          takeaway:
            'Polar CA-SCL beats QC-LDPC at short control blocklengths (N ≤ 1024) with zero error floor, but suffers O(N) serial bit-by-bit dependencies and O(N^(−1/2)) finite-blocklength polarization rate loss that let parallel QC-LDPC dominate multi-Gbps long blocks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
              <MetricChart
                title="5G NR Control (N=128) vs. Data (N=8192) Relative Regime Suitability (0–100)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Polar CA-SCL (L=8, N=128 Control)',
                    sublabel: 'Best short-block BLER & zero error floor; serial tree depth ~2N cycles',
                    value: 92,
                    displayValue: 'Wins N ≤ 1024',
                    tone: 'ok',
                  },
                  {
                    label: 'QC-LDPC (Min-Sum, N=8192 Data)',
                    sublabel: 'Quasi-Cyclic LDPC parallel circulant shifters; >20 Gbps/ASIC throughput',
                    value: 96,
                    displayValue: 'Wins N ≥ 4096',
                    tone: 'accent',
                  },
                  {
                    label: 'Plain Polar SC (L=1, N=128)',
                    sublabel: 'Suffers finite-blocklength polarization rate loss & unrecoverable bit errors',
                    value: 45,
                    displayValue: '~1.5 dB BLER Loss',
                    tone: 'warn',
                  },
                ]}
                footnote="Bars show relative suitability for each target regime (not raw dB/Gbps). Finite-blocklength Polar gap scales as N^(−1/μ) with μ ≈ 3.63 on BEC (slower than optimal random coding μ = 2), motivating CA-SCL and PAC/PACE pre-transforms."
              />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.85rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Serial Dependency Bottleneck of SC/SCL
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In SC/SCL, bit <MathFormula tex="u_4" /> cannot compute its <code>g_combine</code> LLR until{' '}
                      <MathFormula tex="u_1, u_2, u_3" /> are decided—forcing sequential tree walks (partially sped up
                      by <em>Fast-SSC</em> Rate-0/Rate-1/SPC node shortcuts, yet still fundamentally sequential at{' '}
                      <MathFormula tex="L = 32" /> list sorting!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why QC-LDPC Wins Multi-Gbps Long Blocks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>QC-LDPC</strong> (Quasi-Cyclic LDPC) structures parity matrices from shifted identity
                      blocks so hardware updates thousands of nodes in <em>parallel lanes</em> at{' '}
                      <MathFormula tex="N = 4{,}096\text{–}16{,}384" />. At short <MathFormula tex="N = 64\text{–}512" />,
                      however, its sparse graph develops short cycles called <strong>trapping sets</strong> that flatten
                      error decay into an <em>error floor</em>—where Polar CA-SCL wins cleanly!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every real modem balances two competing physics constraints: error-correction quality at finite block
                length <MathFormula tex="N" />, and silicon parallelism measured in gigabits per second per watt. On
                short control packets (<MathFormula tex="N \le 1{,}024" />), sparse LDPC parity-check graphs have too
                few edges to stay locally tree-like. Short cycles form small near-codeword configurations called{' '}
                <strong>trapping sets</strong> where iterative message passing gets stuck even at high SNR, creating a
                stubborn error floor. Polar CA-SCL avoids those graph cycles completely and achieves clean waterfall
                reliability right down to <MathFormula tex="10^{-5}" /> BLER.
              </p>
              <p>
                Flip to long bulk data frames (<MathFormula tex="N = 4{,}096\text{–}16{,}384" />) and the trade-off
                inverts. Polar’s sequential chain of decisions (<MathFormula tex="u_1 \to u_2 \to \dots \to u_N" />)
                prevents decoding the right half of the tree until the left half finishes, and sorting{' '}
                <MathFormula tex="2L" /> Path Metrics at every unfrozen bit eats critical-path latency. Meanwhile,
                Quasi-Cyclic LDPC evaluates thousands of parity checks in parallel across barrel shifters every clock
                cycle, pushing past 20 Gbps per ASIC with a fraction of the latency.
              </p>
              <Callout kind="production" title="Fast-SSC Pruning Cuts Polar Latency 5–10×">
                Real 5G silicon never steps down to single leaves when an entire subtree consists of all frozen bits
                (Rate-0 node → return all 0s immediately), all info bits (Rate-1 node → hard-slice LLRs in parallel), or
                a Single Parity-Check (SPC) node (flip weakest bit if parity fails). Fast-SSC collapses thousands of
                sequential tree steps into parallel node operations!
              </Callout>
            </>
          ),
          terms: ['CRC-Aided SC-List (CA-SCL)', 'Quasi-Cyclic LDPC (QC-LDPC)'],
        },
        {
          id: 'check-polar-vs-ldpc',
          title: 'Diagnostic Check: CA-SCL Polar Decoding vs. QC-LDPC Trade-Offs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'CA-SCL eliminates Polar’s short-block cascade errors and beats LDPC at N ≤ 1024 with zero error floor, whereas parallel circulant QC-LDPC dominates multi-Gbps N ≥ 4096 data channels.',
          visual: (
            <CheckQuestion
              scenario="A wireless PHY architect must choose channel codes for two 5G/6G links: (Link 1) a 128-bit mission-critical control header requiring 10⁻⁵ BLER with zero trapping-set error floor, and (Link 2) a 25 Gbps 8,192-bit user data stream."
              prompt="Which assignment matches the fundamental finite-blocklength and hardware-concurrency physics of Polar CA-SCL vs. QC-LDPC?"
              options={[
                {
                  id: 'a',
                  label: 'Link 1 (128-bit control): Polar CA-SCL (L ≥ 8 + CRC); Link 2 (25 Gbps 8192-bit data): parallel QC-LDPC',
                  detail: 'CA-SCL excels at short blocklengths with zero error floor, while QC-LDPC parallelizes across Z×Z circulants for 25+ Gbps data throughput.',
                },
                {
                  id: 'b',
                  label: 'Link 1 (128-bit control): Plain Polar SC (L=1) without CRC; Link 2 (25 Gbps data): Polar CA-SCL (L=32)',
                  detail: 'Plain SC suffers severe polarization rate loss at N=128, and L=32 serial list sorting cannot match QC-LDPC’s multi-Gbps parallel throughput at N=8192.',
                },
                {
                  id: 'c',
                  label: 'Use QC-LDPC on Link 1 because 128-bit Tanner graphs have higher girth than 8192-bit graphs',
                  detail: 'Shorter Tanner graphs are MORE constrained and prone to short-cycle trapping sets and error floors.',
                },
                {
                  id: 'd',
                  label: 'Use Polar CA-SCL on both links because Successive Cancellation decodes all N bits simultaneously in 1 cycle',
                  detail: 'SC has sequential data dependencies (u₁ → u₂ → … → u_N), unlike parallel LDPC message passing.',
                },
              ]}
              correctId="a"
              explanation="3GPP 5G NR standardized Polar CA-SCL for short control payloads (Link 1, N ≤ 1024) because list decoding + CRC eliminates short-block cascade errors and avoids LDPC’s short-graph trapping-set error floor. For multi-Gbps data traffic (Link 2, N = 8192), QC-LDPC’s parallel barrel-shifter message passing avoids SC’s serial dependency bottleneck!"
            />
          ),
          notes: (
            <>
              <p>
                Notice why option (c) gets graph girth backward: Tanner graphs represent parity equations as edges
                connecting check and variable nodes. Squeezing a useful code into just 128 bits leaves very little room
                to route edges without creating short 4-cycles that trap iterative belief propagation into an error
                floor, giving Polar CA-SCL a decisive advantage on short headers.
              </p>
              <p>
                This completes our single-link picture of modern error correction: Polar codes and LDPC divide the
                blocklength spectrum neatly in real 5G silicon. In Section 7.2 we zoom out from a single point-to-point
                wire to <em>networks</em> with multiple encoders, receivers, relays, and shared interference.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
