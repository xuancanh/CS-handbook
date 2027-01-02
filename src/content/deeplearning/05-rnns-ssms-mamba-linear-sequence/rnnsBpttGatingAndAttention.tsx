import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

const LSTM_GRU_CELL_CODE = `def lstm_and_gru_step(x_t, h_prev, c_prev, W_lstm, W_gru):
    # x_t: (B, d_x), h_prev: (B, d_h), c_prev: (B, d_h)
    # 1. LSTM: fused 4-gate projection avoids 4 tiny GEMMs
    gates = x_t @ W_lstm.Wx.T + h_prev @ W_lstm.Wh.T + W_lstm.b  # (B, 4*d_h)
    i_t, f_t, o_t, g_t = np.split(gates, 4, axis=-1)
    i_t = sigmoid(i_t)                    # input write gate in (0, 1)
    f_t = sigmoid(f_t + 1.0)              # forget bias +1.0 -> f_t ≈ 0.73+ at init
    o_t = sigmoid(o_t)                    # output exposure gate
    g_t = np.tanh(g_t)                    # candidate write value in (-1, 1)

    # 2. Additive Constant-Error Carousel (CEC) + readout
    c_t = f_t * c_prev + i_t * g_t        # ∂c_t/∂c_prev = diag(f_t) + coupling
    h_t = o_t * np.tanh(c_t)              # bounded hidden readout

    # 3. GRU: 3 gates, no separate cell c_t (coupled convex interpolation)
    z_r = sigmoid(x_t @ W_gru.Wzr.T + h_prev @ W_gru.Uzr.T + W_gru.bzr)
    z_t, r_t = np.split(z_r, 2, axis=-1)  # update z_t, reset r_t
    h_cand = np.tanh(x_t @ W_gru.Wh.T + (r_t * h_prev) @ W_gru.Uh.T + W_gru.bh)
    h_gru = (1.0 - z_t) * h_prev + z_t * h_cand
    return h_t, c_t, h_gru`;

function UnrolledRnnBpttSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Folded recurrent cell unrolled over 3 time steps showing forward state propagation and backward BPTT Jacobian chain"
    >
      <defs>
        <marker id="dl05-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dl05-arr-dan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Folded Graph */}
      <rect x="14" y="10" width="218" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="26" y="31" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        A. Folded Recurrent Cell
      </text>

      <rect x="52" y="84" width="128" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="116" y="104" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        h<tspan baselineShift="sub" fontSize="5.8">t</tspan> = tanh(...)
      </text>
      <text x="116" y="119" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        shared W<tspan baselineShift="sub" fontSize="5.4">hh</tspan>, W<tspan baselineShift="sub" fontSize="5.4">xh</tspan>
      </text>

      {/* Self loop */}
      <path
        d="M 180 96 C 208 64, 208 148, 180 118"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.8"
        markerEnd="url(#dl05-arr-acc)"
      />
      <text x="201" y="109" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        W<tspan baselineShift="sub" fontSize="5.4">hh</tspan>
      </text>

      {/* Input & output */}
      <line x1="116" y1="164" x2="116" y2="132" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#dl05-arr-acc)" />
      <text x="116" y="179" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x<tspan baselineShift="sub" fontSize="5.8">t</tspan> ∈ ℝ<tspan baselineShift="super" fontSize="5.6">d_x</tspan>
      </text>
      <line x1="116" y1="84" x2="116" y2="54" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#dl05-arr-acc)" />
      <text x="116" y="48" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ŷ<tspan baselineShift="sub" fontSize="5.8">t</tspan>
      </text>

      {/* Right: Unrolled DAG */}
      <rect x="244" y="10" width="562" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="260" y="31" fontSize="10.2" fontWeight="700" fill="var(--text)">
        B. Unrolled DAG Through Time (t = 1 → 2 → 3) &amp; BPTT Jacobian Chain
      </text>

      {[0, 1, 2].map((idx) => {
        const bx = 304 + idx * 170;
        const stepNum = idx + 1;
        return (
          <g key={idx}>
            <rect x={bx} y="76" width="122" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x={bx + 61} y="95" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              h<tspan baselineShift="sub" fontSize="5.8">{stepNum}</tspan>
            </text>
            <text x={bx + 61} y="110" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              D<tspan baselineShift="sub" fontSize="5.4">{stepNum}</tspan> = diag(1−h<tspan baselineShift="sub" fontSize="5.4">{stepNum}</tspan>²)
            </text>

            {/* Input x_t */}
            <line x1={bx + 61} y1="154" x2={bx + 61} y2="124" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#dl05-arr-acc)" />
            <text x={bx + 61} y="168" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              x<tspan baselineShift="sub" fontSize="5.6">{stepNum}</tspan>
            </text>

            {/* Loss L_T on last step */}
            {idx === 2 && (
              <>
                <line x1={bx + 61} y1="76" x2={bx + 61} y2="54" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#dl05-arr-dan)" />
                <text x={bx + 61} y="47" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  Loss ℒ<tspan baselineShift="sub" fontSize="5.8">3</tspan>
                </text>
              </>
            )}

            {/* Forward arrow to next step */}
            {idx < 2 && (
              <>
                <line x1={bx + 124} y1="90" x2={bx + 166} y2="90" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#dl05-arr-acc)" />
                <text x={bx + 145} y="84" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--accent)">
                  W<tspan baselineShift="sub" fontSize="5.2">hh</tspan>
                </text>

                {/* Backward BPTT arrow */}
                <line x1={bx + 166} y1="112" x2={bx + 124} y2="112" stroke="var(--danger)" strokeWidth="1.7" strokeDasharray="4 2" markerEnd="url(#dl05-arr-dan)" />
                <text x={bx + 145} y="128" textAnchor="middle" fontSize="7.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  D<tspan baselineShift="sub" fontSize="5.2">{stepNum + 1}</tspan>W<tspan baselineShift="sub" fontSize="5.2">hh</tspan>ᵀ
                </text>
              </>
            )}
          </g>
        );
      })}

      {/* Initial h_0 */}
      <text x="266" y="101" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        h₀=0
      </text>
      <line x1="282" y1="98" x2="300" y2="98" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#dl05-arr-acc)" />

      {/* Bottom summary bar */}
      <text x="525" y="185" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ∂h₃/∂h₁ = (D₃ W<tspan baselineShift="sub" fontSize="5.4">hh</tspan>)(D₂ W<tspan baselineShift="sub" fontSize="5.4">hh</tspan>)  ⇒  Product of T−t Jacobians vanishes or explodes exponentially!
      </text>
    </svg>
  );
}

function LstmVsGruHighwaySvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="LSTM additive Constant-Error Carousel cell highway versus GRU coupled update-reset interpolation"
    >
      <defs>
        <marker id="dl05-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="dl05-arr-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: LSTM Cell Highway */}
      <rect x="14" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="28" y="31" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        A. LSTM Constant-Error Carousel (Additive Highway)
      </text>

      {/* Top Cell Highway */}
      <line x1="34" y1="68" x2="380" y2="68" stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#dl05-arr-ok)" />
      <text x="48" y="57" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        c_(t−1)
      </text>
      <text x="366" y="57" textAnchor="end" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        c_t = f_t⊙c_(t−1) + i_t⊙g_t
      </text>

      {/* Multiply and Add nodes on highway */}
      <circle cx="108" cy="68" r="13" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="108" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">×</text>

      <circle cx="226" cy="68" r="13" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="226" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">+</text>

      {/* Gate boxes (generous >=12px padding/side) */}
      <rect x="68" y="102" width="76" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="106" y="122" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        f_t (σ)
      </text>
      <line x1="108" y1="102" x2="108" y2="83" stroke="var(--ok)" strokeWidth="1.4" markerEnd="url(#dl05-arr-ok)" />

      <rect x="152" y="102" width="68" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="186" y="122" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        i_t (σ)
      </text>

      <rect x="228" y="102" width="78" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="267" y="122" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        g_t (tanh)
      </text>
      <line x1="226" y1="102" x2="226" y2="83" stroke="var(--ok)" strokeWidth="1.4" markerEnd="url(#dl05-arr-ok)" />

      <rect x="312" y="102" width="80" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="352" y="116" textAnchor="middle" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        h_t =
      </text>
      <text x="352" y="129" textAnchor="middle" fontSize="7.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        o_t⊙tanh(c_t)
      </text>

      <rect x="30" y="146" width="356" height="34" rx="7" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="208" y="167" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ∂c_t/∂c_(t−1) = diag(f_t) + …  (f_t→1 preserves gradients linearly!)
      </text>

      {/* Right: GRU Coupled Update */}
      <rect x="418" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="432" y="31" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        B. GRU Coupled Convex Interpolation (3 Gates)
      </text>

      <line x1="438" y1="68" x2="784" y2="68" stroke="var(--purple)" strokeWidth="2.4" markerEnd="url(#dl05-arr-pur)" />
      <text x="452" y="57" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        h_(t−1)
      </text>
      <text x="772" y="57" textAnchor="end" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        h_t = (1−z_t)⊙h_(t−1) + z_t⊙h̃_t
      </text>

      <circle cx="544" cy="68" r="13" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="544" y="72" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--purple)">1−z</text>

      <circle cx="716" cy="68" r="13" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="716" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">+</text>

      <rect x="430" y="102" width="96" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="478" y="122" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        r_t reset (σ)
      </text>

      <rect x="534" y="102" width="102" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="585" y="122" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        z_t update (σ)
      </text>
      <line x1="572" y1="102" x2="552" y2="81" stroke="var(--purple)" strokeWidth="1.3" />

      <rect x="644" y="102" width="146" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="717" y="116" textAnchor="middle" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        h̃_t = tanh(Wx +
      </text>
      <text x="717" y="129" textAnchor="middle" fontSize="7.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        U(r_t ⊙ h_(t−1)))
      </text>
      <line x1="716" y1="102" x2="716" y2="83" stroke="var(--purple)" strokeWidth="1.4" markerEnd="url(#dl05-arr-pur)" />

      <rect x="434" y="146" width="356" height="34" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="612" y="167" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        25% fewer params than LSTM: 3(d² + d·d_x) vs. 4(d² + d·d_x)
      </text>
    </svg>
  );
}

function Seq2SeqVsAttentionSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Fixed-vector Seq2Seq bottleneck compared against Bahdanau and Luong dynamic context attention"
    >
      <defs>
        <marker id="dl05-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="dl05-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Left: Seq2Seq Bottleneck */}
      <rect x="14" y="10" width="368" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="31" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        A. Fixed-Vector Seq2Seq Bottleneck (Sutskever ’14)
      </text>

      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={32 + i * 54} y="68" width="42" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={53 + i * 54} y="88" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
            h<tspan baselineShift="sub" fontSize="5.8">{i + 1}</tspan>
          </text>
          {i < 2 && <line x1={74 + i * 54} y1="84" x2={86 + i * 54} y2="84" stroke="var(--border-strong)" strokeWidth="1.4" />}
        </g>
      ))}

      {/* Bottleneck vector */}
      <rect x="196" y="64" width="44" height="40" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="218" y="83" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        h<tspan baselineShift="sub" fontSize="5.8">T</tspan>
      </text>
      <text x="218" y="96" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        O(d)
      </text>
      <line x1="182" y1="84" x2="194" y2="84" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#dl05-arr-warn)" />
      <line x1="240" y1="84" x2="256" y2="84" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#dl05-arr-warn)" />

      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={258 + i * 56} y="68" width="44" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={280 + i * 56} y="88" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
            s<tspan baselineShift="sub" fontSize="5.8">{i + 1}</tspan>
          </text>
        </g>
      ))}

      <rect x="30" y="128" width="336" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="198" y="148" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Single vector h<tspan baselineShift="sub" fontSize="5.6">T</tspan> ∈ ℝ<tspan baselineShift="super" fontSize="5.4">d</tspan> must pack ALL T source tokens!
      </text>
      <text x="198" y="164" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Translation quality (BLEU) drops sharply past T &gt; 25–30.
      </text>

      {/* Right: Dynamic Attention */}
      <rect x="398" y="10" width="408" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="412" y="31" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        B. Dynamic Context cᵢ = ∑ⱼ αᵢⱼ hⱼ (Bahdanau / Luong ’15)
      </text>

      {[0, 1, 2].map((j) => {
        const hx = 434 + j * 86;
        const w = j === 1 ? 2.4 : 1.1;
        return (
          <g key={j}>
            <rect x={hx} y="128" width="56" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x={hx + 28} y="147" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
              h<tspan baselineShift="sub" fontSize="5.8">{j + 1}</tspan>
            </text>
            <line x1={hx + 28} y1="128" x2="548" y2="96" stroke="var(--teal)" strokeWidth={w} opacity={j === 1 ? 1 : 0.5} markerEnd="url(#dl05-arr-teal)" />
          </g>
        );
      })}

      {/* Context vector c_i */}
      <rect x="514" y="54" width="68" height="38" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="548" y="72" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        c_i
      </text>
      <text x="548" y="84" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        α₁,α₂,α₃
      </text>

      <line x1="582" y1="73" x2="626" y2="73" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#dl05-arr-teal)" />

      <rect x="630" y="54" width="154" height="38" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="707" y="71" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Decoder State s_i
      </text>
      <text x="707" y="84" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Queries all T keys directly
      </text>

      <text x="602" y="180" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Direct O(1) path length to any source h_j — eliminates O(T) recurrence dilution!
      </text>
    </svg>
  );
}

export const rnnsBpttGatingAndAttentionTopic: Topic = {
  id: 'dl-05-rnns-gating-attention',
  number: '5.1',
  title: 'Recurrent Networks, BPTT Eigenvalues, Gating & Seq2Seq Attention',
  summary:
    'Unrolled recurrent computation graphs, spectral bounds on Backpropagation Through Time (BPTT), LSTM/GRU Constant-Error Carousels, and the Seq2Seq information bottleneck resolved by Bahdanau & Luong attention.',
  status: 'ready',
  sections: [
    {
      id: 'dl-05-01-vanilla-rnn-bptt',
      number: '5.1.1',
      title: 'Vanilla RNNs, Unrolled DAGs & BPTT Eigenvalue Instability',
      depth: 'concept',
      summary:
        'Why parameter-sharing recurrence over time creates a deep computation graph whose backward Jacobian product collapses or explodes exponentially unless spectral radius and activation saturation are controlled.',
      prerequisites: ['Chapters 2–3 (Reverse-Mode Autodiff & Eigenvalue Decompositions)'],
      terms: [
        'Elman RNN',
        'Backpropagation Through Time (BPTT)',
        'Spectral Radius ρ(W_hh)',
        'Vanishing / Exploding Gradients',
        'Gradient Norm Clipping',
      ],
      slides: [
        {
          id: 'vanilla-rnn-first-principles',
          title: 'First-Principles Intuition: Sequence Memory as a Dynamical State',
          subtitle: 'Stage 1 · Folding arbitrary-length sequences into a fixed-size state vector h_t ∈ ℝ^d',
          tag: 'Concept · Recurrence',
          fragments: 2,
          takeaway:
            'A Vanilla RNN reuses the exact same transition weights (W_hh, W_xh) at every step t, turning sequence processing into an unrolled depth-T DAG.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <UnrolledRnnBpttSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Elman RNN Transition Equation
                    </div>
                    <MathFormula
                      tex="\mathbf{h}_t = \tanh(W_{hh}\mathbf{h}_{t-1} + W_{xh}\mathbf{x}_t + \mathbf{b}_h), \quad \hat{\mathbf{y}}_t = W_{hy}\mathbf{h}_t + \mathbf{b}_y"
                      display
                    />
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Hidden state <MathFormula tex="\mathbf{h}_t \in \mathbb{R}^d" /> summarizes the sequence so far;{' '}
                      <strong>Backpropagation Through Time (BPTT)</strong> trains the model by unrolling the loop into a
                      depth-<MathFormula tex="T" /> directed acyclic graph (DAG) and running reverse-mode chain rule
                      backward. Weights <MathFormula tex="W_{hh} \in \mathbb{R}^{d \times d}" /> and{' '}
                      <MathFormula tex="W_{xh} \in \mathbb{R}^{d \times d_x}" /> are shared across every step{' '}
                      <MathFormula tex="t = 1 \dots T" />, keeping state size <MathFormula tex="O(d)" /> regardless of
                      sequence length.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Hand-Traceable 1D Example (w_hh = 0.5, w_xh = 1.0, b = 0)
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.78rem' }}>
                      <div className="kv-row">
                        <span>t=0 (init):</span>
                        <span>h₀ = 0.000</span>
                      </div>
                      <div className="kv-row">
                        <span>t=1 (x₁ = 1.0):</span>
                        <span>h₁ = tanh(0.5·0 + 1.0) = 0.762</span>
                      </div>
                      <div className="kv-row">
                        <span>t=2 (x₂ = 0.0):</span>
                        <span>h₂ = tanh(0.5·0.762 + 0) = 0.364</span>
                      </div>
                      <div className="kv-row">
                        <span>t=3 (x₃ = 0.0):</span>
                        <span>h₃ = tanh(0.5·0.364 + 0) = 0.180</span>
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Start with Panel A on the left: the folded recurrent cell is just a compact shorthand for running the
                exact same transformation at every tick, feeding the old state <MathFormula tex="\mathbf{h}_{t-1}" />{' '}
                back through <MathFormula tex="W_{hh}" />. Now look across to Panel B, where we unroll that loop into a
                3-step chain from <MathFormula tex="t = 1" /> to <MathFormula tex="t = 3" />. Forward solid arrows show
                state information moving right; dashed red arrows show BPTT (Backpropagation Through Time) sending error
                gradients backward from the loss <MathFormula tex="\mathcal{L}_3" /> through the local diagonal
                derivative <MathFormula tex="D_k = \operatorname{diag}(1 - \mathbf{h}_k^2)" /> and{' '}
                <MathFormula tex="W_{hh}^T" />.
              </p>
              <p>
                Trace the 1D example in the green card to feel this decay firsthand: after injecting{' '}
                <MathFormula tex="x_1 = 1.0" /> at <MathFormula tex="t = 1" />, we feed zeros at{' '}
                <MathFormula tex="t = 2, 3" />, and the stored signal drops from{' '}
                <MathFormula tex="0.762 \to 0.364 \to 0.180" />—roughly halving each step. Because every step multiplies
                by tied weights, a long sequence behaves mathematically like a very deep feedforward stack.
              </p>
            </>
          ),
          references: [
            {
              label: 'Finding Structure in Time',
              authors: 'J. L. Elman',
              venue: 'Cognitive Science',
              year: 1990,
            },
          ],
        },
        {
          id: 'bptt-eigenvalue-derivation',
          title: 'Formal Theory: BPTT Jacobian Products & Spectral Radius Bounds',
          subtitle: 'Stage 2 · Pascanu et al. (2013) sufficient/necessary conditions for vanishing and exploding gradients',
          tag: 'Theory · BPTT',
          fragments: 1,
          takeaway:
            'Because BPTT multiplies T−t transition Jacobians diag(1 − h_k²) W_hh, singular values below 1/γ decay exponentially while eigenvalues above 1/γ explode unless clipped or gated.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Deriving the BPTT Temporal Credit Assignment Jacobian"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Total Parameter Gradient via Temporal Chain Rule',
                    tex: '\\frac{\\partial \\mathcal{L}_T}{\\partial W_{hh}} = \\sum_{t=1}^{T} \\frac{\\partial \\mathcal{L}_T}{\\partial \\mathbf{h}_T} \\left( \\prod_{k=t+1}^{T} \\frac{\\partial \\mathbf{h}_k}{\\partial \\mathbf{h}_{k-1}} \\right) \\frac{\\partial^+ \\mathbf{h}_t}{\\partial W_{hh}}',
                    note: 'The direct (immediate) partial ∂⁺h_t/∂W_hh captures step t’s weight contribution, while the product pulls error back from T to t.',
                  },
                  {
                    label: 'Single-Step Transition Jacobian',
                    tex: 'J_k := \\frac{\\partial \\mathbf{h}_k}{\\partial \\mathbf{h}_{k-1}} = \\operatorname{diag}(\\phi\'(\\mathbf{z}_k)) W_{hh} = \\operatorname{diag}(\\mathbf{1} - \\mathbf{h}_k^2) W_{hh}',
                    note: 'For tanh, φ′(z) = 1 − tanh²(z) ∈ (0, 1] so γ = sup|φ′| = 1. For logistic sigmoid, γ = 1/4 (4× stronger shrinkage per step!).',
                  },
                  {
                    label: 'Sufficient Condition for Exponential Vanishing',
                    tex: '\\|W_{hh}\\|_2 < \\frac{1}{\\gamma} \\implies \\|J_k\\|_2 \\le \\gamma \\|W_{hh}\\|_2 =: \\eta < 1 \\implies \\left\\|\\prod_{k=t+1}^{T} J_k\\right\\|_2 \\le \\eta^{T-t} \\xrightarrow{T-t \\to \\infty} 0',
                    note: 'Even at η = 0.85, over 50 tokens 0.85⁵⁰ ≈ 2.96 × 10⁻⁴; long-range dependencies become indistinguishable from floating-point noise.',
                  },
                  {
                    label: 'Necessary Condition for Gradient Explosion',
                    tex: '\\left\\|\\prod_{k=t+1}^{T} J_k\\right\\|_2 > 1 \\implies \\exists k:\\; \\sigma_{\\max}(W_{hh}) > \\frac{1}{\\gamma} \\quad (\\text{linearized regime: } \\rho(W_{hh}) > 1/\\gamma)',
                    note: 'Along eigenvectors with |λ_i(W_hh)| > 1 and unsaturated tanh′ ≈ 1, gradient norms spike exponentially, creating steep loss cliffs.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Vanilla RNNs Sit on a Knife-Edge">
                  Here the <strong>spectral radius</strong>{' '}
                  <MathFormula tex="\rho(W_{hh}) := \max_i |\lambda_i(W_{hh})|" /> is the largest eigenvalue magnitude,
                  while the <strong>spectral norm</strong> <MathFormula tex="\|W_{hh}\|_2 = \sigma_{\max}(W_{hh})" />{' '}
                  is the largest singular value (maximum stretching factor on any vector). Unlike feedforward ResNets
                  where each layer has independent weights, a Vanilla RNN applies <em>powers</em> of the single matrix{' '}
                  <MathFormula tex="W_{hh}^k" />. Pushing <MathFormula tex="\rho(W_{hh}) \ge 1" /> to remember across
                  time immediately risks explosion on unsaturated steps, whereas <MathFormula tex="\rho(W_{hh}) < 1" />{' '}
                  guarantees exponential forgetting.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four derivation lines one at a time. In Step 1, BPTT sums credit from every past step{' '}
                <MathFormula tex="t" /> by pulling the final loss gradient backward through a product of transition
                Jacobians <MathFormula tex="J_k = \partial \mathbf{h}_k / \partial \mathbf{h}_{k-1}" />. Step 2 expands
                each Jacobian into <MathFormula tex="\operatorname{diag}(\phi'(\mathbf{z}_k)) W_{hh}" />. Notice how
                the activation slope cap <MathFormula tex="\gamma = \sup|\phi'|" /> matters: for{' '}
                <MathFormula tex="\tanh" />, <MathFormula tex="\gamma = 1" />, whereas for logistic sigmoid{' '}
                <MathFormula tex="\gamma = 1/4" />, which shrinks gradients four times faster on every tick!
              </p>
              <p>
                Now compare Steps 3 and 4 carefully—there is an important asymmetry proved by Pascanu, Mikolov &amp;
                Bengio (2013). Having spectral norm <MathFormula tex="\|W_{hh}\|_2 < 1/\gamma" /> is{' '}
                <em>sufficient</em> to guarantee exponential vanishing. By contrast,{' '}
                <MathFormula tex="\rho(W_{hh}) > 1/\gamma" /> only triggers explosion when units stay near the linear
                region (<MathFormula tex="1 - h_k^2 \approx 1" />). Once pre-activations saturate,{' '}
                <MathFormula tex="\tanh'" /> collapses toward zero and chokes the gradient anyway.
              </p>
            </>
          ),
          references: [
            {
              label: 'On the Difficulty of Training Recurrent Neural Networks',
              authors: 'R. Pascanu, T. Mikolov & Y. Bengio',
              venue: 'ICML',
              year: 2013,
            },
          ],
        },
        {
          id: 'worked-bptt-numerical-trace',
          title: 'Worked BPTT Trace: Vanishing vs. Orthogonal vs. Exploding Regimes',
          subtitle: 'Stage 3 · Exact 20-step backward sensitivity numbers across three spectral regimes',
          tag: 'Internals · Numerical Trace',
          fragments: 1,
          takeaway:
            'Over just T = 20 steps, shifting ρ(W_hh) from 0.70 to 1.35 swings gradient magnitude by over 5 orders of magnitude (8×10⁻⁴ vs. 404).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Scalar RNN Backward Jacobian Trace (z_k ≈ 0 ⇒ tanh′(z_k) = 1.0, T = 20)"
                columns={['Regime / Parameter', 'Step-by-Step Magnitude', 'Gradient Impact']}
                steps={[
                  {
                    label: '1. Subcritical (w = 0.70)',
                    status: 'fault',
                    summary: 'Every backward step shrinks sensitivity by 0.70×; after 20 tokens gradient is 0.0008.',
                    state: {
                      'Spectral Radius ρ(W_hh)': '0.70 (< 1.0)',
                      'After Δt = 5 steps': '0.70⁵ = 0.168',
                      'After Δt = 20 steps': '0.70²⁰ = 7.98 × 10⁻⁴ (VANISHED)',
                      'Tanh Saturation Check': 'Even slower if |z_k| > 1',
                    },
                  },
                  {
                    label: '2. Critical Orthogonal (w = 1.00)',
                    status: 'ok',
                    summary: 'Unitary/orthogonal W_hh (σ_i = 1) is isometric (norm-preserving) if tanh stays linear.',
                    state: {
                      'Spectral Radius ρ(W_hh)': '1.00 (unit circle)',
                      'After Δt = 5 steps': '1.00⁵ = 1.000',
                      'After Δt = 20 steps': '1.00²⁰ = 1.000 (ISOMETRIC)',
                      'Tanh Saturation Check': 'Still vulnerable if |z_k| saturates!',
                    },
                  },
                  {
                    label: '3. Supercritical (w = 1.35)',
                    status: 'fault',
                    summary: 'Eigenvalue > 1 amplifies error exponentially by 1.35²⁰ ≈ 404×, causing NaN loss spikes.',
                    state: {
                      'Spectral Radius ρ(W_hh)': '1.35 (> 1.0)',
                      'After Δt = 5 steps': '1.35⁵ = 4.484',
                      'After Δt = 20 steps': '1.35²⁰ = 404.3 (EXPLODED)',
                      'Tanh Saturation Check': 'Requires norm clipping g ← (τ/‖g‖)g',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <MetricChart
                  title="Gradient Survival Ratio ‖∂h_T / ∂h_0‖₂ at T = 20 (Unsaturated Regime)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'ρ = 0.50 (Strong Decay)',
                      sublabel: '0.50²⁰',
                      value: 0.00000095,
                      displayValue: '9.5e-7',
                      tone: 'danger',
                    },
                    {
                      label: 'ρ = 0.70 (Subcritical)',
                      sublabel: '0.70²⁰',
                      value: 0.000798,
                      displayValue: '8.0e-4',
                      tone: 'warn',
                    },
                    {
                      label: 'ρ = 1.00 (Orthogonal)',
                      sublabel: '1.00²⁰',
                      value: 1.0,
                      displayValue: '1.00',
                      tone: 'ok',
                    },
                    {
                      label: 'ρ = 1.35 (Exploding)',
                      sublabel: '1.35²⁰',
                      value: 404.3,
                      displayValue: '404.3',
                      tone: 'danger',
                    },
                  ]}
                  footnote="Note: Log scale highlights the symmetric exponential separation around ρ = 1.0."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three rows of the <code>StateTrace</code> table assuming unsaturated units (
                <MathFormula tex="\tanh'(z_k) = 1.0" />). In Row 1 (<MathFormula tex="w = 0.70" />), sensitivity drops to{' '}
                <MathFormula tex="0.168" /> after just 5 steps and collapses to <MathFormula tex="7.98 \times 10^{-4}" />{' '}
                after 20 steps. In Row 3 (<MathFormula tex="w = 1.35" />), the exact same horizon explodes to{' '}
                <MathFormula tex="404.3\times" />, creating violent loss spikes. Now look at the log-scale{' '}
                <code>MetricChart</code> below: moving from <MathFormula tex="\rho = 0.50" /> to{' '}
                <MathFormula tex="\rho = 1.35" /> spans nearly nine orders of magnitude!
              </p>
              <p>
                Row 2 (<MathFormula tex="w = 1.00" />) looks ideal because an orthogonal matrix (
                <MathFormula tex="W_{hh}^T W_{hh} = I" />) is <em>isometric</em>—it preserves vector norms. Yet in
                practice, standard gradient updates drift singular values away from 1, and any{' '}
                <MathFormula tex="\tanh" /> saturation still shrinks <MathFormula tex="D_k" /> below 1. That is why we
                need architectural gating, not just careful initialization.
              </p>
            </>
          ),
        },
        {
          id: 'bptt-tradeoffs-clipping-tbptt',
          title: 'Deep Trade-Offs: Gradient Clipping, Truncated BPTT & Expressivity Limits',
          subtitle: 'Stage 4 · Why clipping tames explosion but cannot cure vanishing gradients or truncation bias',
          tag: 'Trade-Offs · Optimization Cliffs',
          fragments: 2,
          takeaway:
            'Norm clipping rescues exploding updates on steep loss cliffs, but truncated BPTT (K steps) permanently blinds the model to dependencies beyond K.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Norm Clipping Geometry (Pascanu et al., 2013)
                    </div>
                    <MathFormula
                      tex="\mathbf{g} \leftarrow \begin{cases} \dfrac{\tau}{\|\mathbf{g}\|_2}\,\mathbf{g} & \text{if } \|\mathbf{g}\|_2 > \tau \\ \mathbf{g} & \text{otherwise} \end{cases}"
                      display
                    />
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Rescales the full parameter gradient vector uniformly so it stays aligned with steepest descent
                      while bounding step length <MathFormula tex="\eta \|\mathbf{g}\|_2 \le \eta \tau" /> against high-curvature walls.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Truncated BPTT (TBPTT) Horizon Bias
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <div>
                        <strong>Truncated BPTT (TBPTT)</strong> caps activation memory at{' '}
                        <MathFormula tex="O(K \cdot d)" /> instead of <MathFormula tex="O(T \cdot d)" /> by stopping
                        gradient flow (detaching <MathFormula tex="\mathbf{h}_{t-K}" /> from the autograd graph) every{' '}
                        <MathFormula tex="K" /> steps.
                      </div>
                      <div>
                        <strong>Pathology:</strong> Any causal link separated by <MathFormula tex="\Delta t > K" /> gets
                        <em>strictly zero</em> gradient—even if forward activations carry it!
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Asymmetric Remedy: Clipping Fixes Explosion, NOT Vanishing">
                Clipping prevents exploding gradients from catapulting weights into NaN or saturated{' '}
                <MathFormula tex="\tanh" /> plateaus, but it does nothing when{' '}
                <MathFormula tex="\|\partial \mathcal{L}_T / \partial \mathbf{h}_t\|_2 \approx 10^{-8}" />. To fix
                vanishing gradients, we must change the <em>recurrence topology</em> from multiplicative to additive.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two practical workarounds side by side. On the left, global gradient norm clipping computes
                the Euclidean norm <MathFormula tex="\|\mathbf{g}\|_2" /> across all parameter tensors together; whenever
                that norm exceeds threshold <MathFormula tex="\tau" />, it scales the vector down to length{' '}
                <MathFormula tex="\tau" /> without changing its direction. (By contrast, elementwise value clipping bends
                the gradient toward the diagonal corners and distorts steepest descent.)
              </p>
              <p>
                On the right, Truncated BPTT keeps training memory manageable on very long streams by cutting the
                backward graph every <MathFormula tex="K" /> steps. The hidden state still flows <em>forward</em>,
                which can fool learners into thinking the model learns long-range rules—but backward credit across more
                than <MathFormula tex="K" /> tokens is strictly zero. Together with the red callout, the lesson is
                clear: clipping fixes explosion, TBPTT cuts memory, and neither cures vanishing gradients.
              </p>
            </>
          ),
        },
        {
          id: 'check-bptt-spectral-radius',
          title: 'Diagnostic Check: BPTT Eigenvalues, Saturation & Clipping',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'A Vanilla RNN with σ_max(W_hh) = 0.8 and tanh activations (γ = 1) experiences guaranteed exponential gradient decay ≤ 0.8^(T−t), which norm clipping cannot restore.',
          visual: (
            <CheckQuestion
              scenario="You train a Vanilla tanh RNN (sup|tanh′(z)| = 1) on sequences of length T = 40 with spectral norm ‖W_hh‖₂ = 0.8 and global gradient norm clipping threshold τ = 1.0."
              prompt="What happens to the temporal gradient norm ‖∂h₄₀ / ∂h₀‖₂, and will lowering the clipping threshold τ fix long-range memorization?"
              options={[
                {
                  id: 'a',
                  label: 'Gradients explode above 10⁴ because tanh′ amplifies eigenvalues; lowering τ fixes memorization.',
                  detail: 'tanh′(z) = 1 − tanh²(z) ≤ 1 always contracts (never amplifies) gradients.',
                },
                {
                  id: 'b',
                  label: 'Gradients vanish (≤ 0.8⁴⁰ ≈ 1.3×10⁻⁴); lowering τ only caps large norms and cannot boost decay.',
                  detail: 'Correct: ‖J_k‖₂ ≤ γ‖W_hh‖₂ = 0.8 < 1 bounds the 40-step product by 0.8⁴⁰, and clipping is a no-op when ‖g‖₂ ≪ τ.',
                },
                {
                  id: 'c',
                  label: 'Gradients stay constant near 1.0 because shared weights W_hh cancel across steps, making τ unused.',
                  detail: 'Shared weights multiply repeatedly (W_hh^40), compounding decay rather than canceling.',
                },
                {
                  id: 'd',
                  label: 'Truncated BPTT with K = 10 recovers the 40-step gradient by detaching older hidden states cleanly.',
                  detail: 'Truncated BPTT detaches the graph at K = 10 steps, zeroing gradients from t < 30.',
                },
              ]}
              correctId="b"
              explanation="By Pascanu et al. (2013), ‖∂h_k/∂h_{k−1}‖₂ ≤ γ‖W_hh‖₂ = 1.0 × 0.8 = 0.8 < 1, so the 40-step Jacobian product is bounded above by 0.8⁴⁰ ≈ 1.33 × 10⁻⁴. Global gradient norm clipping only activates when ‖g‖₂ > τ; it cannot amplify vanishing gradients."
            />
          ),
          notes: (
            <>
              <p>
                Before answering, compute the single-step Jacobian norm cap{' '}
                <MathFormula tex="\gamma \|W_{hh}\|_2" /> and raise it to the horizon <MathFormula tex="T = 40" />, then
                ask whether <MathFormula tex="\|\mathbf{g}\|_2" /> would ever exceed <MathFormula tex="\tau = 1.0" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-05-02-lstm-gru-cec',
      number: '5.1.2',
      title: 'LSTM & GRU Additive Constant-Error Carousels',
      depth: 'mechanism',
      summary:
        'Replacing purely multiplicative state transitions with gated additive highways (Constant-Error Carousels) so gradients flow unimpeded across long horizons.',
      prerequisites: ['Section 5.1.1 (BPTT Jacobian Products)'],
      terms: [
        'Constant-Error Carousel (CEC)',
        'Forget Gate Bias Initialization',
        'LSTM (Long Short-Term Memory)',
        'GRU (Gated Recurrent Unit)',
        'xLSTM (mLSTM / sLSTM)',
      ],
      slides: [
        {
          id: 'lstm-gru-cec-intuition',
          title: 'First-Principles Intuition: The Additive Constant-Error Carousel',
          subtitle: 'Stage 1 · Turning state updates from h_t = ϕ(W h_{t−1}) into gated residual addition c_t = f_t ⊙ c_{t−1} + i_t ⊙ g_t',
          tag: 'Concept · Gated Memory',
          fragments: 2,
          takeaway:
            'Just as ResNets add x + F(x) across depth, LSTMs and GRUs add gated memory along a protected highway, replacing repeated matrix multiplications with elementwise retention.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <LstmVsGruHighwaySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Hand-Traceable Retention: 50 Steps Without Re-Writing
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                      <strong>LSTM (Long Short-Term Memory)</strong> protects an additive{' '}
                      <strong>Constant-Error Carousel (CEC)</strong> cell state <MathFormula tex="c_t" /> using sigmoid
                      gates <MathFormula tex="\sigma(z) = 1/(1+e^{-z}) \in (0,1)" />; <strong>GRU (Gated Recurrent
                      Unit)</strong> merges <MathFormula tex="c_t" /> and <MathFormula tex="h_t" /> with 3 gates.
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.78rem' }}>
                      <div className="kv-row">
                        <span>Init cell at t=0:</span>
                        <span>c₀ = 1.000 (stored token)</span>
                      </div>
                      <div className="kv-row">
                        <span>LSTM (f_t = 0.99, i_t = 0):</span>
                        <span>c₅₀ = 0.99⁵⁰ = 0.605 (60.5%!)</span>
                      </div>
                      <div className="kv-row">
                        <span>Vanilla RNN (w = 0.50):</span>
                        <span>h₅₀ ≈ 0.50⁵⁰ = 8.9 × 10⁻¹⁶</span>
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      Why Decoupling c_t from h_t Matters
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In LSTM, the internal memory <MathFormula tex="c_t" /> stays linear along the highway while{' '}
                      <MathFormula tex="h_t = o_t \odot \tanh(c_t)" /> shields the rest of the network from unbounded
                      cell magnitudes and lets the cell hold info privately until <MathFormula tex="o_t" /> opens.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the thick green horizontal line across the top of Panel A: that is the LSTM’s{' '}
                <strong>Constant-Error Carousel (CEC)</strong>. Instead of passing memory through a dense matrix{' '}
                <MathFormula tex="W_{hh}" /> and a squashing <MathFormula tex="\tanh" /> on every step, the cell state{' '}
                <MathFormula tex="c_t" /> travels straight across with only an elementwise multiply (the forget gate{' '}
                <MathFormula tex="f_t" />) and an addition (<MathFormula tex="i_t \odot g_t" />). Look at the 50-step
                retention card: with <MathFormula tex="f_t = 0.99" />, over 60% of a stored value survives 50 ticks,
                whereas a Vanilla RNN with <MathFormula tex="w = 0.50" /> loses everything down to{' '}
                <MathFormula tex="10^{-16}" />.
              </p>
              <p>
                Now compare Panel B (GRU): it keeps the same additive-highway intuition but drops the separate cell
                vector, blending <MathFormula tex="h_{t-1}" /> and the candidate <MathFormula tex="\tilde{h}_t" /> with
                coupled weights <MathFormula tex="(1 - z_t)" /> and <MathFormula tex="z_t" />. Historically, Hochreiter
                &amp; Schmidhuber (1997) invented the CEC first, and Gers et al. (2000) added the forget gate{' '}
                <MathFormula tex="f_t" /> so continuous streams could clear stale memories—the exact same skip-connection
                idea ResNets later applied across spatial depth.
              </p>
            </>
          ),
          references: [
            {
              label: 'Long Short-Term Memory',
              authors: 'S. Hochreiter & J. Schmidhuber',
              venue: 'Neural Computation',
              year: 1997,
            },
            {
              label: 'Learning to Forget: Continual Prediction with LSTM',
              authors: 'F. A. Gers, J. Schmidhuber & F. Cummins',
              venue: 'Neural Computation',
              year: 2000,
            },
          ],
        },
        {
          id: 'lstm-gru-formal-derivation',
          title: 'Formal Equations, Parameter Counts & CEC Jacobian Derivation',
          subtitle: 'Stage 2 · Exact LSTM (4-gate) vs. GRU (3-gate) equations and ∂c_t / ∂c_{t−1}',
          tag: 'Theory · Gating Equations',
          fragments: 1,
          takeaway:
            'Because ∂c_t / ∂c_{t−1} is dominated by the diagonal forget gate diag(f_t), initializing forget bias b_f = +1 keeps f_t ≈ 0.73+ early in training so gradients traverse long sequences.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="LSTM Cell Equations & Additive Gradient Highway"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'LSTM Four Gate Projections (Params = 4(d² + d·d_x + d))',
                    tex: '\\begin{bmatrix} \\mathbf{i}_t \\\\ \\mathbf{f}_t \\\\ \\mathbf{o}_t \\\\ \\mathbf{g}_t \\end{bmatrix} = \\begin{bmatrix} \\sigma \\\\ \\sigma \\\\ \\sigma \\\\ \\tanh \\end{bmatrix} \\left( W \\mathbf{x}_t + U \\mathbf{h}_{t-1} + \\mathbf{b} \\right), \\quad W \\in \\mathbb{R}^{4d \\times d_x},\\; U \\in \\mathbb{R}^{4d \\times d}',
                    note: 'All 4 gates share the same affine form and are computed in one fused GEMM before splitting.',
                  },
                  {
                    label: 'Additive Cell State & Output Readout',
                    tex: '\\mathbf{c}_t = \\mathbf{f}_t \\odot \\mathbf{c}_{t-1} + \\mathbf{i}_t \\odot \\mathbf{g}_t, \\qquad \\mathbf{h}_t = \\mathbf{o}_t \\odot \\tanh(\\mathbf{c}_t)',
                    note: 'No matrix W_hh touches c_{t−1}! Only elementwise f_t scales the previous cell.',
                  },
                  {
                    label: 'Cell-to-Cell Jacobian Structure',
                    tex: '\\frac{\\partial \\mathbf{c}_t}{\\partial \\mathbf{c}_{t-1}} = \\operatorname{diag}(\\mathbf{f}_t) + \\left( \\frac{\\partial \\mathbf{f}_t}{\\partial \\mathbf{h}_{t-1}}\\operatorname{diag}(\\mathbf{c}_{t-1}) + \\frac{\\partial (\\mathbf{i}_t \\odot \\mathbf{g}_t)}{\\partial \\mathbf{h}_{t-1}} \\right) \\frac{\\partial \\mathbf{h}_{t-1}}{\\partial \\mathbf{c}_{t-1}}',
                    note: 'Unlike Vanilla RNN’s dense W_hh, the direct path diag(f_t) propagates error cleanly whenever f_t ≈ 1.',
                  },
                  {
                    label: 'GRU Coupled Convex Update (Params = 3(d² + d·d_x + d))',
                    tex: '\\mathbf{z}_t = \\sigma(W_z\\mathbf{x}_t + U_z\\mathbf{h}_{t-1}),\\; \\mathbf{r}_t = \\sigma(W_r\\mathbf{x}_t + U_r\\mathbf{h}_{t-1}),\\; \\mathbf{h}_t = (1-\\mathbf{z}_t)\\odot \\mathbf{h}_{t-1} + \\mathbf{z}_t \\odot \\tanh(W_h\\mathbf{x}_t + U_h(\\mathbf{r}_t \\odot \\mathbf{h}_{t-1}))',
                    note: 'GRU merges c_t and h_t and couples retain/write via (1 − z_t) and z_t, saving 25% parameters.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Forget-Gate Bias Initialization (Jozefowicz et al., ICML 2015)">
                  Initializing <MathFormula tex="\mathbf{b}_f = \mathbf{0}" /> yields <MathFormula tex="f_t \approx \sigma(0) = 0.5" />,
                  which still shrinks gradients by <MathFormula tex="0.5^T" /> at step 0! Setting{' '}
                  <MathFormula tex="\mathbf{b}_f \in [+1, +2]" /> initializes <MathFormula tex="f_t \in [0.73, 0.88]" />,
                  dramatically stabilizing early long-horizon learning.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps in order. Step 1 stacks all four LSTM gate projections—input{' '}
                <MathFormula tex="i_t" />, forget <MathFormula tex="f_t" />, output <MathFormula tex="o_t" />, and
                candidate <MathFormula tex="g_t" />—into one fused matrix multiply so GPUs can launch a single wide GEMM
                (General Matrix Multiply). Step 2 shows why the cell highway stays stable: no dense matrix{' '}
                <MathFormula tex="W_{hh}" /> multiplies <MathFormula tex="\mathbf{c}_{t-1}" />.
              </p>
              <p>
                In Step 3, notice the direct diagonal term <MathFormula tex="\operatorname{diag}(\mathbf{f}_t)" /> in
                the Jacobian <MathFormula tex="\partial \mathbf{c}_t / \partial \mathbf{c}_{t-1}" />. If you leave the
                forget bias at <MathFormula tex="\mathbf{b}_f = \mathbf{0}" />, then{' '}
                <MathFormula tex="f_t \approx \sigma(0) = 0.5" /> and gradients still halve per step at initialization!
                As highlighted in the callout, Jozefowicz et al. (2015) showed that initializing{' '}
                <MathFormula tex="\mathbf{b}_f \in [+1, +2]" /> starts <MathFormula tex="f_t" /> at{' '}
                <MathFormula tex="0.73\text{–}0.88" />, immediately unlocking long-horizon learning. Finally, Step 4
                contrasts the GRU’s convex blend, which trims 25% of parameters—though its bounded{' '}
                <MathFormula tex="[-1, 1]" /> state cannot perform unbounded counting like an LSTM cell can.
              </p>
            </>
          ),
          references: [
            {
              label: 'Learning Phrase Representations using RNN Encoder–Decoder (GRU)',
              authors: 'K. Cho, B. van Merriënboer, C. Gulcehre, D. Bahdanau, F. Bougares, H. Schwenk & Y. Bengio',
              venue: 'EMNLP',
              year: 2014,
            },
            {
              label: 'An Empirical Exploration of Recurrent Network Architectures',
              authors: 'R. Jozefowicz, W. Zaremba & I. Sutskever',
              venue: 'ICML',
              year: 2015,
            },
          ],
        },
        {
          id: 'lstm-gru-code-walkthrough',
          title: 'Core Mechanism: Fused LSTM & GRU Step Walkthrough',
          subtitle: 'Stage 3 · Exact tensor shapes, fused gate GEMM, and forget-bias injection',
          tag: 'Internals · Tensor Shapes',
          fragments: 1,
          takeaway:
            'Production LSTM/GRU kernels pack all 4 (or 3) gate matrices into one concatenated matrix multiply before splitting along the hidden dimension.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Fused Single-Step LSTM & GRU Forward Pass"
                filename="lstm_gru_step.py"
                language="python"
                code={LSTM_GRU_CELL_CODE}
                steps={[
                  {
                    title: 'Fused 4-Gate Projection',
                    lines: [4, 5],
                    tag: 'GEMM Fusion',
                    explanation:
                      'Instead of 4 separate (B, d_h) matrix multiplications, concatenating W_i, W_f, W_o, W_g into (4*d_h, d_x) runs one large matmul and splits into 4 tensors of shape (B, d_h).',
                  },
                  {
                    title: 'Gate Nonlinearities & Forget Bias',
                    lines: [6, 7, 8, 9],
                    tag: 'Gates',
                    explanation:
                      'Input i_t, forget f_t, and output o_t pass through sigmoid (0, 1); candidate g_t uses tanh (-1, 1). Adding +1.0 to f_t pre-activation prevents early vanishing.',
                  },
                  {
                    title: 'Additive CEC & Protected Readout',
                    lines: [12, 13],
                    tag: 'CEC Highway',
                    explanation:
                      'c_t combines retained cell f_t * c_prev and new write i_t * g_t linearly; h_t gates a squashed view of c_t.',
                  },
                  {
                    title: 'GRU Coupled Interpolation',
                    lines: [16, 17, 18, 19],
                    tag: 'GRU',
                    explanation:
                      'GRU computes update z_t and reset r_t in a 2*d_h projection, resets h_prev before candidate tanh, and interpolates h_prev with h_cand.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why Sequential Steps Limit Training Throughput
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Even with fused gate GEMMs, computing <MathFormula tex="\mathbf{h}_t" /> depends on the nonlinear{' '}
                    <MathFormula tex="\sigma(U \mathbf{h}_{t-1})" /> from step <MathFormula tex="t-1" />. Across{' '}
                    <MathFormula tex="T = 4096" /> tokens, training requires <MathFormula tex="4096" /> sequential
                    kernel launches—cannot be parallelized across time via associative scan because gates are nonlinear in{' '}
                    <MathFormula tex="\mathbf{h}_{t-1}" />!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the Python walkthrough alongside the shapes noted in line 2:{' '}
                <code>x_t</code> has shape <code>(B, d_x)</code> while both states <code>h_prev</code> and{' '}
                <code>c_prev</code> have shape <code>(B, d_h)</code>. In step 1 (lines 4–5), we concatenate all four gate
                weights into a single projection producing <code>(B, 4*d_h)</code>, avoiding four tiny,
                bandwidth-bound kernel launches, and then slice it with <code>np.split</code>. In step 2 (lines 6–9),
                pay special attention to line 7: adding <code>+1.0</code> inside <code>sigmoid(f_t + 1.0)</code> sets
                initial retention above <MathFormula tex="0.73" />.
              </p>
              <p>
                Steps 3 and 4 show the clean algebraic heart of both cells: LSTM keeps <code>c_t</code> linear and reads
                out <code>h_t = o_t * tanh(c_t)</code>, while GRU fuses the two states via convex interpolation. Pause on
                the blue panel underneath: because those gates depend nonlinearly on <code>h_prev</code>, training over{' '}
                <MathFormula tex="T = 4096" /> tokens still requires 4,096 sequential steps—we cannot parallelize time
                until we remove hidden-state feedback inside the gates, which motivates Topic 5.2.
              </p>
            </>
          ),
        },
        {
          id: 'lstm-tradeoffs-and-xlstm',
          title: 'Deep Trade-Offs & Modern Revival: Sequential Bottleneck & xLSTM (2024)',
          subtitle: 'Stage 4 & 5 · Gate saturation, capacity scaling, and Beck et al. (2024) matrix-memory mLSTM',
          tag: 'Trade-Offs · xLSTM',
          fragments: 2,
          takeaway:
            'Classical LSTMs hit two walls: O(T) sequential training latency and O(d) scalar cell capacity; xLSTM (2024) revives recurrence using exponential gating and O(d²) matrix memory mLSTM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Classical LSTM Scaling Bottlenecks
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <li>
                        <strong>1. Non-Parallelizable Time Loop:</strong> Nonlinear dependence on{' '}
                        <MathFormula tex="\mathbf{h}_{t-1}" /> forces <MathFormula tex="\Omega(T)" /> sequential span,
                        starving GPU matmul parallelism on long contexts.
                      </li>
                      <li>
                        <strong>2. Vector State Compression:</strong> Packing an entire sequence into a{' '}
                        <MathFormula tex="d" />-dim vector <MathFormula tex="c_t" /> limits nearest-neighbor associative
                        recall.
                      </li>
                      <li>
                        <strong>3. Sigmoid Gate Saturation:</strong> If <MathFormula tex="i_t \to 0" /> or{' '}
                        <MathFormula tex="f_t \to 0" />, sigmoid flattens and prevents revising past storage decisions.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      xLSTM Frontier (Beck et al., NeurIPS 2024)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <li>
                        <strong>Exponential Gating + Stabilizer:</strong> Replaces sigmoid input/forget gates with{' '}
                        <MathFormula tex="\exp(\cdot)" /> stabilized by log-domain normalizer <MathFormula tex="m_t" />{' '}
                        to prevent saturation while allowing sharp overwrites.
                      </li>
                      <li>
                        <strong>mLSTM Matrix Memory:</strong> Upgrades scalar cell <MathFormula tex="c_t \in \mathbb{R}^d" />{' '}
                        to a covariance matrix <MathFormula tex="C_t = f_t C_{t-1} + i_t \mathbf{v}_t \mathbf{k}_t^T \in \mathbb{R}^{d \times d}" />{' '}
                        and removes <MathFormula tex="\mathbf{h}_{t-1}" /> gate mixing, unlocking full parallel training!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Convergence of Gated RNNs, Linear Attention & SSMs">
                Notice the striking equation of <code className="mono">mLSTM</code>:{' '}
                <MathFormula tex="C_t = f_t C_{t-1} + i_t \mathbf{v}_t \mathbf{k}_t^T" />. Removing recurrent hidden
                feedback inside the gates turns LSTM directly into <strong>gated matrix linear attention</strong>—the
                exact same mathematical family as Mamba-2 and Gated DeltaNet!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the red panel on the left as a diagnosis of why classic LSTMs fell behind Transformers after 2017.
                First, their sequential <MathFormula tex="\Omega(T)" /> loop leaves GPU tensor cores sitting idle during
                training. Second, a single <MathFormula tex="d" />-dimensional vector <MathFormula tex="c_t" /> has far
                less associative capacity than a key-value cache. Third, saturated sigmoid gates struggle to revise
                earlier write decisions.
              </p>
              <p>
                Now look at the teal panel on the right: <strong>xLSTM</strong> (Beck et al., NeurIPS 2024) fixes all
                three constraints at once. Exponential gating replaces saturating sigmoids (using a running log-domain
                stabilizer <MathFormula tex="m_t" /> to prevent overflow), while <strong>mLSTM</strong> upgrades the
                vector cell to a <MathFormula tex="d \times d" /> covariance matrix{' '}
                <MathFormula tex="C_t = f_t C_{t-1} + i_t \mathbf{v}_t \mathbf{k}_t^T" /> and drops{' '}
                <MathFormula tex="\mathbf{h}_{t-1}" /> from the gates. As the bottom callout notes, that turns LSTM
                into gated matrix linear attention—linking classic RNNs directly to Mamba-2 and Gated DeltaNet in
                Topic 5.2.
              </p>
            </>
          ),
          references: [
            {
              label: 'xLSTM: Extended Long Short-Term Memory',
              authors: 'M. Beck, K. Pöppel, M. Spanring, A. Auer, O. Prudnikova, M. Kopp, G. Klambauer, J. Brandstetter & S. Hochreiter',
              venue: 'NeurIPS',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-lstm-cec-and-gru',
          title: 'Diagnostic Check: LSTM CEC Jacobian, Bias Init & GRU Parameter Count',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'LSTMs preserve gradients along diag(f_t) on the cell highway using 4(d² + d·d_x) weight parameters, whereas GRUs couple retain/update into 3(d² + d·d_x) parameters.',
          visual: (
            <CheckQuestion
              scenario="You configure an LSTM layer and a GRU layer with identical dimensions d_x = 256, d_h = 512 (biases omitted for count comparison). You initialize the LSTM forget bias b_f = +1.5."
              prompt="Which statement accurately describes the parameter counts and why b_f = +1.5 stabilizes early BPTT?"
              options={[
                {
                  id: 'a',
                  label: 'LSTM has 3·512·768 = 1,179,648 weights vs. GRU’s 4 gates; b_f = +1.5 resets cell state c_t each step.',
                  detail: 'LSTM has 4 gates (i, f, o, g), not 3, and positive b_f increases σ(b_f) toward 1 (retain, not reset).',
                },
                {
                  id: 'b',
                  label: 'LSTM and GRU share identical 4·512·768 weight counts; b_f = +1.5 removes the tanh nonlinearity on g_t.',
                  detail: 'LSTM has 4 gate projections vs. GRU’s 3 (33% more weights in LSTM, or 25% fewer in GRU).',
                },
                {
                  id: 'c',
                  label: 'LSTM has 1,572,864 weights vs. GRU’s 1,179,648 (4 vs. 3 gates); b_f = +1.5 sets f_t ≈ 0.82 at init.',
                  detail: 'Correct: 4·512·768 = 1,572,864 vs. 3·512·768 = 1,179,648, and σ(1.5) ≈ 0.818 keeps ∂c_t/∂c_{t−1} ≈ diag(f_t) near 1.',
                },
                {
                  id: 'd',
                  label: 'LSTM has 1,572,864 weights and parallelizes over T via FFT because its cell update c_t is additive.',
                  detail: 'Because f_t, i_t, o_t, g_t depend nonlinearly on h_{t−1}, standard LSTM training still requires O(T) sequential steps.',
                },
              ]}
              correctId="c"
              explanation="LSTM computes 4 projections (input, forget, output, candidate), giving 4 × d_h × (d_h + d_x) = 4 × 512 × 768 = 1,572,864 weights, whereas GRU computes 3 (update, reset, candidate) for 1,179,648 weights. Initializing b_f = +1.5 gives f_t ≈ σ(1.5) ≈ 0.818, preserving the diagonal Constant-Error Carousel ∂c_t/∂c_{t−1} ≈ diag(f_t) early in training."
            />
          ),
          notes: (
            <>
              <p>
                Count the gate projections first—remember each gate multiplies both <MathFormula tex="d_x" /> and{' '}
                <MathFormula tex="d_h" /> into <MathFormula tex="d_h" />—then evaluate{' '}
                <MathFormula tex="\sigma(+1.5)" /> to see whether the forget gate starts open (retaining) or closed.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-05-03-seq2seq-bahdanau-luong',
      number: '5.1.3',
      title: 'Seq2Seq Bottleneck & Bahdanau / Luong Additive & Multiplicative Attention',
      depth: 'internals',
      summary:
        'Why compressing variable-length inputs into a single final encoder state fails on long sequences, and how additive (Bahdanau) and multiplicative (Luong) attention laid the mathematical foundation for Transformers.',
      prerequisites: ['Section 5.1.2 (LSTM / GRU Encoders)'],
      terms: [
        'Seq2Seq Information Bottleneck',
        'Bahdanau Additive Attention',
        'Luong Multiplicative Attention',
        'Alignment Score Matrix α_{ij}',
        'KV-Cache Inference Bottleneck',
      ],
      slides: [
        {
          id: 'seq2seq-bottleneck-intuition',
          title: 'First-Principles Intuition: Breaking the Fixed-Vector Information Bottleneck',
          subtitle: 'Stage 1 · From single-vector summary h_T ∈ ℝ^d to dynamic content-addressable retrieval c_i',
          tag: 'Concept · Attention Origins',
          fragments: 2,
          takeaway:
            'Standard Seq2Seq forces an entire T-token source sentence through one O(d) vector h_T; attention gives the decoder direct read access to all T encoder states h₁…h_T.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Seq2SeqVsAttentionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Information-Theoretic Capacity Wall
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In a <strong>Sequence-to-Sequence (Seq2Seq)</strong> encoder–decoder (Sutskever et al., 2014;
                      Cho et al., 2014), the decoder only sees the single final vector{' '}
                      <MathFormula tex="\mathbf{h}_T \in \mathbb{R}^d" />. Even in FP16 with <MathFormula tex="d = 1024" />,
                      a fixed vector has bounded capacity while source information grows as <MathFormula tex="\Omega(T)" />,
                      causing translation quality (measured by <strong>BLEU</strong> n-gram overlap) to collapse on long
                      sentences.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Non-Parametric Associative Memory Breakthrough
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Attention keeps all <MathFormula tex="T" /> encoder vectors{' '}
                      <MathFormula tex="\{\mathbf{h}_1, \dots, \mathbf{h}_T\}" /> alive as a dynamic{' '}
                      <MathFormula tex="O(T \cdot d)" /> memory bank, computing a fresh weighted context{' '}
                      <MathFormula tex="\mathbf{c}_i = \sum_{j=1}^T \alpha_{ij}\mathbf{h}_j" /> for every output token{' '}
                      <MathFormula tex="i" />.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panel A and Panel B in the diagram directly. In Panel A (vanilla Seq2Seq), the encoder reads
                tokens <MathFormula tex="h_1, h_2, h_3, \dots" /> and throws away every intermediate vector, forcing the
                entire source sentence to squeeze through the single red box <MathFormula tex="h_T" /> of size{' '}
                <MathFormula tex="O(d)" />. Once a sentence passes 25–30 tokens, early words get overwritten and
                translation quality drops sharply.
              </p>
              <p>
                Panel B (Bahdanau &amp; Luong attention) changes the memory model fundamentally: instead of compressing
                everything into one fixed-size vector, we keep <em>all</em> encoder states{' '}
                <MathFormula tex="h_1, \dots, h_T" /> alive and let decoder step <MathFormula tex="i" /> build a custom
                context vector <MathFormula tex="c_i = \sum_j \alpha_{ij} h_j" />. The thicker teal arrow pointing from{' '}
                <MathFormula tex="h_2" /> represents a larger attention weight <MathFormula tex="\alpha_{i2}" />. That
                single leap bought direct <MathFormula tex="O(1)" /> access to any source token, setting up the
                Transformer era.
              </p>
            </>
          ),
          references: [
            {
              label: 'Sequence to Sequence Learning with Neural Networks',
              authors: 'I. Sutskever, O. Vinyals & Q. V. Le',
              venue: 'NeurIPS',
              year: 2014,
            },
            {
              label: 'Neural Machine Translation by Jointly Learning to Align and Translate',
              authors: 'D. Bahdanau, K. Cho & Y. Bengio',
              venue: 'ICLR',
              year: 2015,
            },
          ],
        },
        {
          id: 'bahdanau-vs-luong-derivation',
          title: 'Formal Theory: Bahdanau Additive vs. Luong Multiplicative Attention',
          subtitle: 'Stage 2 · Alignment scoring functions, softmax normalization, and the bridge to scaled dot-product attention',
          tag: 'Theory · Alignment Scores',
          fragments: 1,
          takeaway:
            'Bahdanau scores pairs via a 1-hidden-layer tanh MLP (additive), whereas Luong simplifies scoring to a bilinear/dot product s_iᵀ W_a h_j that maps directly to fast GEMMs and Vaswani’s QKᵀ/√d_k.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Comparing Additive vs. Multiplicative Alignment Formulations"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Bahdanau (Additive / Concat) Attention (ICLR 2015)',
                    tex: 'e_{ij} = \\mathbf{v}_a^T \\tanh\\!\\left(W_a \\mathbf{s}_{i-1} + U_a \\mathbf{h}_j\\right), \\quad \\mathbf{s}_{i-1} \\in \\mathbb{R}^{d_s},\\; \\mathbf{h}_j \\in \\mathbb{R}^{d_h},\\; \\mathbf{v}_a \\in \\mathbb{R}^{d_a}',
                    note: 'Uses previous decoder state s_{i−1} before advancing to s_i. Costs O(T_dec · T_enc · d_a) additions + tanh.',
                  },
                  {
                    label: 'Luong (Multiplicative / General & Dot) Attention (EMNLP 2015)',
                    tex: 'e_{ij} = \\begin{cases} \\mathbf{s}_i^T W_a \\mathbf{h}_j & (\\text{general bilinear}) \\\\ \\mathbf{s}_i^T \\mathbf{h}_j & (\\text{dot-product, when } d_s = d_h) \\end{cases}',
                    note: 'Uses current decoder state s_i and replaces elementwise tanh with a single matrix multiply S W_a Hᵀ.',
                  },
                  {
                    label: 'Softmax Alignment Weights & Context Readout',
                    tex: '\\alpha_{ij} = \\frac{\\exp(e_{ij})}{\\sum_{k=1}^{T_{\\text{enc}}} \\exp(e_{ik})}, \\qquad \\mathbf{c}_i = \\sum_{j=1}^{T_{\\text{enc}}} \\alpha_{ij}\\mathbf{h}_j \\in \\mathbb{R}^{d_h}',
                    note: 'α_{i,·} forms a differentiable probability distribution over source positions, yielding expected value c_i.',
                  },
                  {
                    label: 'Bridge to Transformer Scaled Dot-Product (Vaswani et al., 2017)',
                    tex: 'e_{ij} = \\frac{\\mathbf{q}_i^T \\mathbf{k}_j}{\\sqrt{d_k}}, \\qquad \\mathbf{q}_i = W_Q \\mathbf{x}_i,\\; \\mathbf{k}_j = W_K \\mathbf{x}_j,\\; \\mathbf{v}_j = W_V \\mathbf{x}_j',
                    note: 'Factoring W_a = W_Q^T W_K and scaling by 1/√d_k stabilizes softmax variance at O(1) as d_k grows, while dropping the RNN loop.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Multiplicative Won on Modern Hardware">
                  Although Bahdanau and Luong achieve similar expressivity at small hidden sizes, Bahdanau requires
                  materializing a 3D broadcast tensor <MathFormula tex="(B, T_{\text{dec}}, T_{\text{enc}}, d_a)" /> before
                  applying <MathFormula tex="\tanh" />, whereas Luong’s <MathFormula tex="S W_a H^T" /> lowers cleanly to
                  highly optimized Tensor-Core GEMMs.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all four equations to trace the exact lineage from RNN attention to modern Transformers. In
                Step 1, <strong>Bahdanau (additive) attention</strong> combines the previous decoder state{' '}
                <MathFormula tex="\mathbf{s}_{i-1}" /> and each encoder state <MathFormula tex="\mathbf{h}_j" />{' '}
                inside a tiny one-hidden-layer <MathFormula tex="\tanh" /> MLP to produce raw alignment score{' '}
                <MathFormula tex="e_{ij}" />. Step 2 shows <strong>Luong (multiplicative) attention</strong>, which
                switches to the current state <MathFormula tex="\mathbf{s}_i" /> and scores alignment with a simple
                bilinear product <MathFormula tex="\mathbf{s}_i^T W_a \mathbf{h}_j" /> (or plain dot product when
                dimensions match).
              </p>
              <p>
                Step 3 converts raw scores into a probability distribution <MathFormula tex="\alpha_{ij}" /> via
                softmax and computes the weighted average context <MathFormula tex="\mathbf{c}_i" />. Notice also the
                wiring difference: Bahdanau feeds <MathFormula tex="\mathbf{c}_i" /> into the RNN cell to compute{' '}
                <MathFormula tex="\mathbf{s}_i" />, while Luong computes <MathFormula tex="\mathbf{s}_i" /> first and
                then combines it with <MathFormula tex="\mathbf{c}_i" />. Step 4 shows the final bridge: factoring{' '}
                <MathFormula tex="W_a = W_Q^T W_K" /> and dividing by <MathFormula tex="\sqrt{d_k}" /> yields
                Vaswani’s scaled dot-product attention, which runs cleanly as Tensor-Core matrix multiplies without the
                huge 3D broadcast tensor Bahdanau requires.
              </p>
            </>
          ),
          references: [
            {
              label: 'Effective Approaches to Attention-based Neural Machine Translation',
              authors: 'M.-T. Luong, H. Pham & C. D. Manning',
              venue: 'EMNLP',
              year: 2015,
            },
            {
              label: 'Attention Is All You Need',
              authors: 'A. Vaswani, N. Shazeer, N. Parmar, J. Uszkoreit, L. Jones, A. N. Gomez, Ł. Kaiser & I. Polosukhin',
              venue: 'NeurIPS',
              year: 2017,
            },
          ],
        },
        {
          id: 'worked-attention-alignment-trace',
          title: 'Worked Alignment Trace: Multiplicative Scores, Softmax & Context Vector',
          subtitle: 'Stage 3 · Exact 3-token source retrieval example with numerical values',
          tag: 'Internals · Worked Trace',
          fragments: 1,
          takeaway:
            'Attention acts as a soft dictionary lookup: dot-product similarity exponentiated by softmax concentrates weight onto the matching source state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Luong Dot-Product Attention Step (d = 2, T_enc = 3)"
                columns={['Tensor / Operation', 'Exact Numerical Value', 'Role']}
                steps={[
                  {
                    label: '1. Encoder States & Query',
                    status: 'normal',
                    summary: 'Three encoder vectors h₁, h₂, h₃ and decoder query s₁ ∈ ℝ².',
                    state: {
                      'Encoder H (3×2)': 'h₁=[1, 0], h₂=[0, 2], h₃=[−1, 1]',
                      'Decoder Query s₁': '[0.0, 1.5]ᵀ',
                      'Raw Scores e = H s₁': 'pending',
                      'Context Vector c₁': 'pending',
                    },
                  },
                  {
                    label: '2. Multiplicative Scores e₁ⱼ',
                    status: 'normal',
                    summary: 'Dot product s₁ᵀ h_j peaks sharply at h₂ (score = +3.0).',
                    state: {
                      'Encoder H (3×2)': 'h₁=[1, 0], h₂=[0, 2], h₃=[−1, 1]',
                      'Decoder Query s₁': '[0.0, 1.5]ᵀ',
                      'Raw Scores e = H s₁': '[0.0, +3.0, +1.5]',
                      'Context Vector c₁': 'pending',
                    },
                  },
                  {
                    label: '3. Softmax Alignment α₁ⱼ',
                    status: 'ok',
                    summary: 'exp([0, 3.0, 1.5]) = [1.00, 20.09, 4.48], sum = 25.57.',
                    state: {
                      'Encoder H (3×2)': 'h₁=[1, 0], h₂=[0, 2], h₃=[−1, 1]',
                      'Decoder Query s₁': '[0.0, 1.5]ᵀ',
                      'Weights α₁ = softmax(e)': '[0.039, 0.786, 0.175]',
                      'Context Vector c₁': 'pending',
                    },
                  },
                  {
                    label: '4. Context Vector c₁ = ∑ α₁ⱼ hⱼ',
                    status: 'ok',
                    summary: 'c₁ = 0.039[1,0] + 0.786[0,2] + 0.175[−1,1] = [−0.136, 1.747].',
                    state: {
                      'Encoder H (3×2)': 'h₁=[1, 0], h₂=[0, 2], h₃=[−1, 1]',
                      'Decoder Query s₁': '[0.0, 1.5]ᵀ',
                      'Weights α₁ = softmax(e)': '[0.039, 0.786, 0.175]',
                      'Context Vector c₁': '[−0.136, 1.747]ᵀ (78.6% h₂)',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why Softmax Attention Beats Fixed-State Recurrence on Retrieval
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Notice that <MathFormula tex="\mathbf{h}_2" /> could sit at position <MathFormula tex="j = 2" /> or{' '}
                    <MathFormula tex="j = 20{,}000" />: as long as <MathFormula tex="\mathbf{s}_1^T \mathbf{h}_2" /> is
                    highest, <MathFormula tex="\mathbf{c}_1" /> retrieves <MathFormula tex="\mathbf{h}_2" /> in{' '}
                    <MathFormula tex="O(1)" /> hops without suffering exponential decay over intermediate tokens.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Click through all four rows of the <code>StateTrace</code> to watch a soft dictionary lookup happen with
                real numbers. Row 1 sets up three encoder vectors (<MathFormula tex="h_1, h_2, h_3" />) and a decoder
                query <MathFormula tex="s_1 = [0.0, 1.5]^T" /> pointing strictly along the second coordinate. In Row 2,
                taking the dot product <MathFormula tex="s_1^T h_j" /> scores <MathFormula tex="h_2 = [0, 2]" /> highest
                at <MathFormula tex="+3.0" />, while <MathFormula tex="h_1" /> scores <MathFormula tex="0.0" /> and{' '}
                <MathFormula tex="h_3" /> scores <MathFormula tex="+1.5" />.
              </p>
              <p>
                Row 3 exponentiates those scores—<MathFormula tex="e^3 \approx 20.09" /> dominates the sum{' '}
                <MathFormula tex="25.57" />—concentrating <MathFormula tex="78.6\%" /> of the weight on{' '}
                <MathFormula tex="h_2" />. Row 4 blends the vectors to produce{' '}
                <MathFormula tex="c_1 = [-0.136, 1.747]^T" />, closely tracking <MathFormula tex="h_2" /> regardless of
                how far back in the sentence <MathFormula tex="h_2" /> sat. (Remember: when dimension{' '}
                <MathFormula tex="d_k" /> grows large, unscaled dot products spike in variance and saturate softmax,
                which is why Transformers divide by <MathFormula tex="\sqrt{d_k}" />.)
              </p>
            </>
          ),
        },
        {
          id: 'attention-vs-recurrence-duality-motivation',
          title: 'Deep Trade-Offs: The Recurrence–Attention Paradox & Production Motivation',
          subtitle: 'Stage 4 & 6 · Why Transformers win at parallel training while SSMs/RNNs win at O(1) inference',
          tag: 'Trade-Offs · Architecture Selection',
          fragments: 2,
          takeaway:
            'Transformers achieve O(1) training span and unbounded recall at O(T²) prefill / O(T) KV-cache cost; Topic 5.2 resolves this tension via parallel-scannable O(1)-state models.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Recurrent Models (LSTM / GRU)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <li><strong>Training Parallelism:</strong> Poor — <MathFormula tex="\Omega(T)" /> sequential span.</li>
                      <li><strong>Inference per Token:</strong> Optimal — <MathFormula tex="O(1)" /> compute &amp; <MathFormula tex="O(d)" /> state.</li>
                      <li><strong>Exact Associative Recall:</strong> Weak — bounded <MathFormula tex="O(d)" /> capacity.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Self-Attention (Transformers)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <li><strong>Training Parallelism:</strong> Optimal — <MathFormula tex="O(1)" /> sequential depth across <MathFormula tex="T" />.</li>
                      <li><strong>Inference per Token:</strong> Expensive — <MathFormula tex="O(T)" /> compute &amp; <MathFormula tex="O(T \cdot d)" /> <strong>KV cache</strong> (stored past key/value vectors).</li>
                      <li><strong>Exact Associative Recall:</strong> Optimal — lossless access to all past keys/values.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="The Grand Unification Quest of Topic 5.2">
                Can a sequence model combine <strong>Transformer-like parallel training</strong> (<MathFormula tex="\tilde{O}(T)" />{' '}
                work, sub-linear span) with <strong>RNN-like <MathFormula tex="O(1)" /> per-token inference</strong> AND
                high associative recall? That exact quest produced <strong>HiPPO, S4, Mamba-2, RWKV, Gated DeltaNet, and TTT</strong>!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Take a moment to appreciate the exact mirror-image trade-off captured in those two cards. Recurrent models
                (blue card) shine at autoregressive serving: generating each new token touches only a tiny fixed-size
                state of size <MathFormula tex="O(d)" />, taking constant <MathFormula tex="O(1)" /> work. Their flaws
                are slow sequential training (<MathFormula tex="\Omega(T)" /> depth) and limited recall capacity.
              </p>
              <p>
                Self-Attention Transformers (purple card) flip every property upside down: training runs all tokens in
                parallel (<MathFormula tex="O(1)" /> sequential depth across <MathFormula tex="T" />), and every query
                reads past keys losslessly. Yet serving a 100k- or 1M-token context forces the GPU to store and re-read
                an ever-growing <MathFormula tex="O(T \cdot d)" /> KV cache for every single generated token! Read the
                bottom callout as the road map for Topic 5.2: HiPPO, S4, Mamba-2, RWKV, Gated DeltaNet, and TTT were all
                built to capture the best of both columns simultaneously.
              </p>
            </>
          ),
        },
        {
          id: 'check-seq2seq-bahdanau-luong',
          title: 'Diagnostic Check: Seq2Seq Bottleneck & Attention Scoring',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.3',
          fragments: 0,
          takeaway:
            'Attention breaks the O(d) Seq2Seq compression bottleneck by letting each decoder step query all T encoder states via additive (Bahdanau) or multiplicative (Luong) scoring.',
          visual: (
            <CheckQuestion
              scenario="A machine translation model translates 60-token technical paragraphs. Moving from vanilla LSTM Seq2Seq to LSTM + Luong general attention dramatically improves translation of early clauses."
              prompt="Why does Luong attention fix the degradation on 60-token sequences, and what is the computational cost of computing attention scores across T_enc = T_dec = T tokens?"
              options={[
                {
                  id: 'a',
                  label: 'Decoder queries every h_j via s_iᵀ W_a h_j in O(1) hops, bypassing the h_T bottleneck at O(T²·d) cost.',
                  detail: 'Correct: direct scoring connects every target step to all T source states at quadratic O(T²) pairwise complexity.',
                },
                {
                  id: 'b',
                  label: 'Luong attention compresses the final encoder vector h_T even further, cutting decoder memory down to O(1).',
                  detail: 'Attention retains all T encoder states h₁…h_T in memory, increasing memory from O(d) to O(T·d).',
                },
                {
                  id: 'c',
                  label: 'Luong uses a broadcast tanh MLP on (s_i + h_j) pairs at O(T²·d) cost, while Bahdanau uses dot products.',
                  detail: 'That is reversed: Bahdanau uses the additive tanh MLP v_aᵀ tanh(W_a s_{i−1} + U_a h_j), while Luong uses multiplicative s_iᵀ W_a h_j.',
                },
                {
                  id: 'd',
                  label: 'Luong attention removes all O(T) sequential recurrence in both encoder and decoder at O(T·d) total cost.',
                  detail: 'In Seq2Seq + Luong attention, the encoder and decoder LSTMs remain sequential; only self-attention drops the RNN.',
                },
              ]}
              correctId="a"
              explanation="Vanilla Seq2Seq forces all 60 tokens through one fixed h_T ∈ ℝ^d vector. Luong attention computes pairwise bilinear scores e_{ij} = s_iᵀ W_a h_j across all T source states, creating a direct O(1)-hop gradient and information path at O(T² d) scoring cost."
            />
          ),
          notes: (
            <>
              <p>
                Separate two independent facts before choosing: first, which formula distinguishes Luong
                (multiplicative) from Bahdanau (additive); second, whether adding attention removes the underlying
                encoder/decoder RNN loop.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
