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
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-bit Arikan channel polarization butterfly splitting two BEC(0.5) wires into W minus at 0.25 bits and W plus at 0.75 bits, extending to a 4-bit polarization tree"
    >
      {/* Left: 2x2 Butterfly */}
      <rect x="14" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        A. 2-Bit Arıkan Kernel G₂: Splitting Two BEC(0.50) Wires
      </text>
      <text x="30" y="47" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x₁ = u₁ ⊕ u₂, x₂ = u₂ · Total raw capacity = 0.50 + 0.50 = 1.00 bit
      </text>

      {/* Top wire u1 */}
      <text x="36" y="88" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">u₁</text>
      <line x1="56" y1="84" x2="174" y2="84" stroke="var(--danger)" strokeWidth="2" />
      <circle cx="116" cy="84" r="11" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="116" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">⊕</text>

      {/* Bottom wire u2 */}
      <text x="36" y="144" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">u₂</text>
      <line x1="56" y1="140" x2="174" y2="140" stroke="var(--ok)" strokeWidth="2" />
      <line x1="116" y1="140" x2="116" y2="95" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="116" cy="140" r="3.5" fill="var(--accent)" />

      {/* Channel boxes */}
      <rect x="174" y="68" width="70" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="209" y="88" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">W (0.5)</text>
      <rect x="174" y="124" width="70" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="209" y="144" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">W (0.5)</text>

      {/* Outputs & polarized rates */}
      <text x="262" y="88" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        W⁻: I = 0.25 b (ε⁻=0.75)
      </text>
      <text x="262" y="144" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        W⁺: I = 0.75 b (ε⁺=0.25)
      </text>

      <rect x="30" y="164" width="356" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="208" y="179" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        I(W⁻) + I(W⁺) = 0.25 + 0.75 = 1.00 bit (Zero capacity lost!)
      </text>

      {/* Right: 4-Bit Tree */}
      <rect x="418" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        B. 4-Bit Recursion: [0.0625, 0.4375, 0.5625, 0.9375]
      </text>
      <text x="434" y="47" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Freeze noisy u₁, u₂ to 0; carry data bits on clean u₃, u₄!
      </text>

      {[
        { label: 'u₁ (W⁻⁻)', val: '0.0625', tag: 'FROZEN = 0', w: 12, color: 'var(--danger)', y: 66 },
        { label: 'u₂ (W⁻⁺)', val: '0.4375', tag: 'FROZEN = 0', w: 74, color: 'var(--warn)', y: 98 },
        { label: 'u₃ (W⁺⁻)', val: '0.5625', tag: 'INFO DATA', w: 95, color: 'var(--teal)', y: 130 },
        { label: 'u₄ (W⁺⁺)', val: '0.9375', tag: 'INFO DATA', w: 158, color: 'var(--ok)', y: 162 },
      ].map((row) => (
        <g key={row.label}>
          <text x="436" y={row.y + 13} fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill={row.color}>
            {row.label}
          </text>
          <rect x="514" y={row.y} width="168" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
          <rect x="514" y={row.y} width={row.w} height="18" rx="4" fill={row.color} opacity="0.85" />
          <text x="690" y={row.y + 13} fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill={row.color}>
            {row.val} ({row.tag})
          </text>
        </g>
      ))}
    </svg>
  );
}

const POLAR_SC_CODE = `import math

def f_minsum(l1, l2):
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
        'Chapter 2 (infotheory-01-entropy: Mutual Information Chain Rule)',
        'Chapter 6 (infotheory-03-channel-fec: BSC & BEC Channel Capacity)',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ArikanButterflyAndTreeSvg />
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
                Erdal Arıkan (2009) asked a deceptively simple question: Shannon proved random codes achieve capacity{' '}
                <MathFormula tex="C" />, and Chapter 6 showed iterative LDPC approaches it empirically—but can we{' '}
                <em>explicitly construct</em> a deterministic code with provable <MathFormula tex="O(N\log N)" /> encoding
                and decoding that mathematically reaches capacity <MathFormula tex="C" /> on every symmetric binary-input
                channel? The answer was <strong>Channel Polarization</strong>!
              </p>
              <Callout kind="invariant" title="Frozen Bits Are Not Wasted">
                If you freeze the bad inputs <MathFormula tex="\mathcal{F}" /> (like <MathFormula tex="u_1" /> in{' '}
                <MathFormula tex="W^-" />) to known constant <code>0</code> shared by encoder and decoder, you don’t
                pay transmission errors on them—while unlocking the upgraded synthetic channels{' '}
                <MathFormula tex="\mathcal{A} = \mathcal{F}^c" /> for real payload bits!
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
            'Because G₂ is invertible over GF(2), Mutual Information Chain Rule guarantees I(W⁻)+I(W⁺) = 2I(W); meanwhile, Bhattacharyya recursion Z(W⁺) = Z(W)² drives a fraction I(W) of synthetic channels to Z → 0 with error O(2^(−N^β)) for β < ½.',
          visual: (
            <Derivation
              title="Polarization Conservation & Bhattacharyya Convergence"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Bijection Preserves Joint Mutual Information',
                  tex: 'I(U_1, U_2; Y_1, Y_2) = I(X_1, X_2; Y_1, Y_2) = I(X_1; Y_1) + I(X_2; Y_2) = 2 I(W)',
                  note: 'Since (x₁, x₂) = (u₁⊕u₂, u₂) is a 1-to-1 linear map over GF(2) and the two channel uses are independent, total mutual info is strictly 2 I(W).',
                },
                {
                  label: 'Chain Rule Splits Capacity into W⁻ and W⁺',
                  tex: 'I(U_1, U_2; Y_1, Y_2) = \\underbrace{I(U_1; Y_1, Y_2)}_{I(W^-)} + \\underbrace{I(U_2; Y_1, Y_2, U_1)}_{I(W^+)} = 2 I(W)',
                  note: 'With uniform U₁, U₂, U₁ is independent of U₂ so I(U₂; Y₁,Y₂ | U₁) = I(U₂; Y₁,Y₂,U₁) = I(W⁺). Moreover I(W⁻) ≤ I(W) ≤ I(W⁺)!',
                },
                {
                  label: 'Bhattacharyya Parameter Z(W) Recursion',
                  tex: 'Z(W) = \\sum_y \\sqrt{W(y\\mid 0)W(y\\mid 1)},\\qquad Z(W^+) = Z(W)^2,\\qquad Z(W^-) \\le 2Z(W) - Z(W)^2',
                  note: 'Z(W) ∈ [0, 1] upper-bounds single-bit ML error (≤ Z(W)). Every "+" step squares Z(W), rapidly crushing error on good channels!',
                },
                {
                  label: 'Arıkan–Telatar Rate & Error Exponent (N = 2ⁿ)',
                  tex: '\\lim_{N\\to\\infty} \\frac{\\bigl|\\{i : I(W_N^{(i)}) > 1 - \\delta\\}\\bigr|}{N} = I(W),\\qquad P_e(\\mathrm{SC}) \\le \\sum_{i \\in \\mathcal{A}} Z(W_N^{(i)}) = O\\!\\left(2^{-N^{\\beta}}\\right)\\;\\forall \\beta < \\tfrac{1}{2}',
                  note: 'Any rate R < C is achieved reliably with O(N log N) encoding G_N = B_N F^{⊗n} and O(N log N) Successive Cancellation decoding!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <MathFormula tex="I(W_N^{(i)})" /> forms a <strong>bounded martingale</strong> as{' '}
                <MathFormula tex="n \to \infty" />! At each tree split, one child gains capacity and the other loses the{' '}
                <em>exact same amount</em>, so the expected capacity across leaves stays equal to{' '}
                <MathFormula tex="I(W)" />, while the variance forces every leaf to converge to either{' '}
                <MathFormula tex="0" /> (useless) or <MathFormula tex="1" /> (noiseless)—making Polar codes the first
                explicit capacity-achieving family with low-complexity decoding!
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
                Notice how cleanly the BEC recursion works even by hand: <MathFormula tex="I(W^{--}) = (1-\epsilon)^4" />{' '}
                while <MathFormula tex="I(W^{++}) = 1 - \epsilon^4" />!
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
            <CodeWalkthrough
              title="Recursive N = 4 Successive Cancellation (SC) LLR Decoder"
              filename="polar_sc_decode.py"
              language="python"
              code={POLAR_SC_CODE}
              steps={[
                {
                  title: '1. W⁻ Check-Node Min-Sum Rule (f-node)',
                  lines: [3, 4, 5, 6],
                  tag: 'f-node',
                  explanation:
                    'Equivalent to LDPC’s parity check for u₁ = x₁⊕x₂: sign is the XOR of signs, and reliability is capped by the weaker branch min(|L₁|, |L₂|).',
                },
                {
                  title: '2. W⁺ Variable-Node Update (g-node)',
                  lines: [8, 9, 10],
                  tag: 'g-node',
                  explanation:
                    'Once û₁ is decided, x₁ = u₁⊕u₂ implies LLR(u₂) adds +L₁ (if û₁=0) or −L₁ (if û₁=1) directly to L₂—boosting reliability!',
                },
                {
                  title: '3. Decode Left Subtree (u₁, u₂) with Frozen Clamping',
                  lines: [14, 15, 16, 17, 18, 19],
                  tag: 'Left Subtree',
                  explanation:
                    'If frozen_mask[i] is True, force û_i = 0 unconditionally regardless of noisy channel LLR! Otherwise decide 0 if LLR ≥ 0 else 1.',
                },
                {
                  title: '4. Propagate Partial Sums into Right Subtree (u₃, u₄)',
                  lines: [21, 22, 23, 24, 25, 26, 27, 28],
                  tag: 'Partial Sums',
                  explanation:
                    'Re-encode partial sums (u₁⊕u₂, u₂) to feed exact g_combine values into the right half, unlocking high-reliability u₃ and u₄!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the striking parallel between Chapter 6’s LDPC Min-Sum rule and Polar’s{' '}
                <code>f_minsum</code>! Both solve the exact same 2-variable parity constraint{' '}
                <MathFormula tex="u_1 = x_1 \oplus x_2" /> in Log-Likelihood Ratio (LLR) arithmetic, while{' '}
                <code>g_combine</code> adds two independent LLRs just like an LDPC variable node!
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
                    <MathFormula tex="\hat{u}_i \neq \text{hard}(L_i)" />, and prunes back to top <MathFormula tex="L" />{' '}
                    (e.g., <MathFormula tex="L = 8" /> or <MathFormula tex="32" />). At the end, an appended{' '}
                    <strong>11- or 24-bit CRC</strong> selects the single valid path—often beating the top-PM unverified
                    path by &gt;1 dB!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. 5G NR (3GPP TS 38.212) Rate Matching
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Arıkan mother codes exist only at lengths <MathFormula tex="N = 2^n" /> (e.g. 64, 128, 256, 512,
                    1024), whereas 5G NR control channels (<strong>PDCCH / PUCCH / PBCH</strong>) need arbitrary packet
                    lengths <MathFormula tex="E" />. 3GPP uses sub-block interleaving plus:
                  </p>
                  <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Puncturing</strong> (<MathFormula tex="E &lt; N" />, low rate): omit bits, set LLR = 0;</li>
                    <li><strong>Shortening</strong> (<MathFormula tex="E &lt; N" />, high rate): force known 0s, set LLR = +∞;</li>
                    <li><strong>Repetition</strong> (<MathFormula tex="E &gt; N" />): wrap circular buffer &amp; combine LLRs!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a clever 5G NR engineering trick: <strong>Distributed CRC</strong>! Instead of putting all CRC
                check bits at the very end of the payload, 5G NR interleaves CRC parity bits across the message so an
                illegal path can be pruned early inside the list decoder, saving power and cutting false-alarm rates on
                blind PDCCH control-channel searches!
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
              label: 'Polar Codes for 5G NR (3GPP TS 38.212)',
              authors: 'Bioglio, V., Condo, C. & Land, I.',
              venue: 'IEEE Communications Surveys & Tutorials, 23(1), pp. 29–55',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="5G NR Control (N=128) vs. Data (N=8192) Silicon Trade-Off Profile"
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
                    sublabel: 'Massive parallel circulant barrel shifters; >20 Gbps/ASIC throughput',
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
                footnote="Finite-blocklength Polar rate scales with scaling exponent μ ≈ 3.63 (slower than optimal random coding dispersion μ = 2), motivating CA-SCL list decoding and PAC/PACE pre-transforms."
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
                      At <MathFormula tex="N = 4{,}096\text{–}16{,}384" />, <strong>QC-LDPC</strong> evaluates thousands
                      of check and variable nodes in <em>simultaneous hardware lanes</em> every iteration, achieving
                      tens of Gbps at low area/watt—whereas at <MathFormula tex="N = 64\text{–}512" />, LDPC Tanner graphs
                      develop short cycles/trapping sets where Polar CA-SCL wins cleanly!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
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
                Notice how cleanly Chapter 6 (LDPC) and Chapter 7 (Polar) fit together in real hardware: neither code
                dominates everywhere—blocklength <MathFormula tex="N" /> and serial vs. parallel silicon constraints
                dictate the boundary!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
