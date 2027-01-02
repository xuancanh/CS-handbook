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

const MATRIX_VJP_CODE = `import numpy as np

def mlp_forward_and_vjp(X, W1, b1, W2, b2, y):
    # X: (B, d_in), W1: (d_in, d_h), W2: (d_h, 1), y: (B, 1)
    Z1 = X @ W1 + b1              # (B, d_h)  pre-activation
    H1 = np.maximum(0.0, Z1)      # (B, d_h)  ReLU activation
    y_hat = H1 @ W2 + b2          # (B, 1)    prediction
    loss = 0.5 * np.mean((y_hat - y) ** 2)

    # Reverse-mode VJP: start with scalar adjoint dL/d(loss) = 1.0
    B = X.shape[0]
    d_yhat = (y_hat - y) / B      # (B, 1)    upstream adjoint

    # Linear VJP for y_hat = H1 @ W2 + b2
    dW2 = H1.T @ d_yhat           # (d_h, B) @ (B, 1) -> (d_h, 1)
    db2 = d_yhat.sum(axis=0)      # (1,)      sum over batch
    dH1 = d_yhat @ W2.T           # (B, 1) @ (1, d_h) -> (B, d_h)

    # ReLU VJP: zero adjoint where Z1 <= 0 (requires cached Z1!)
    dZ1 = dH1 * (Z1 > 0.0)        # (B, d_h)  elementwise mask

    # Linear VJP for Z1 = X @ W1 + b1
    dW1 = X.T @ dZ1               # (d_in, d_h)
    db1 = dZ1.sum(axis=0)         # (d_h,)
    dX = dZ1 @ W1.T               # (B, d_in) passed upstream
    return loss, {"dW1": dW1, "db1": db1, "dW2": dW2, "db2": db2, "dX": dX}`;

const INIT_AUDIT_CODE = `import math, torch
import torch.nn as nn

def audit_mlp_variance(depth=24, width=512, mode="kaiming"):
    layers = [nn.Linear(width, width, bias=False) for _ in range(depth)]
    for idx, lin in enumerate(layers):
        if mode == "xavier":
            nn.init.normal_(lin.weight, std=math.sqrt(1.0 / width))
        elif mode == "kaiming":
            nn.init.normal_(lin.weight, std=math.sqrt(2.0 / width))
        elif mode == "residual_scaled":
            # Scale output projections by 1/sqrt(2*depth) for residual blocks
            nn.init.normal_(lin.weight, std=math.sqrt(2.0 / width) / math.sqrt(2 * depth))

    x = torch.randn(128, width, requires_grad=True)
    h = x
    acts = []
    for lin in layers:
        h = torch.relu(lin(h))
        h.retain_grad()
        acts.append(h)

    loss = (h ** 2).mean()
    loss.backward()
    fwd_stds = [round(a.std().item(), 4) for a in (acts[0], acts[11], acts[-1])]
    bwd_stds = [round(a.grad.std().item(), 6) for a in (acts[0], acts[11], acts[-1])]
    return fwd_stds, bwd_stds`;

function ComputationalDagSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Computational DAG showing forward primal values and reverse-mode VJP adjoints for L = 0.5*(w2*ReLU(w1*x) - y)^2"
    >
      <defs>
        <marker id="dag-fwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="dag-bwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="31" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Hand-Traceable DAG: L = ½(w₂ · ReLU(w₁x) − y)² with x = 2, w₁ = 1.5, w₂ = −1, y = 1
      </text>

      {/* Nodes: x, w1 -> u1 -> a1 -> u2 (with w2) -> e (with y) -> L */}
      {/* Inputs */}
      <rect x="28" y="54" width="94" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="75" y="73" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        x = 2.0
      </text>
      <text x="75" y="88" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        x̄ = +6.0
      </text>

      <rect x="28" y="114" width="94" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="75" y="133" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        w₁ = 1.5
      </text>
      <text x="75" y="148" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        w̄₁ = +8.0
      </text>

      {/* Node u1 = w1 * x */}
      <rect x="164" y="84" width="112" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="220" y="102" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u₁ = w₁·x
      </text>
      <text x="220" y="116" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        fwd: 3.0
      </text>
      <text x="220" y="129" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        ū₁ = +4.0
      </text>

      {/* Node a1 = ReLU(u1) */}
      <rect x="316" y="84" width="114" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="373" y="102" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a₁ = ReLU(u₁)
      </text>
      <text x="373" y="116" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        fwd: 3.0 (gate 1)
      </text>
      <text x="373" y="129" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        ā₁ = +4.0
      </text>

      {/* Weight w2 */}
      <rect x="316" y="152" width="114" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="373" y="170" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        w₂ = −1.0
      </text>
      <text x="373" y="185" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        w̄₂ = a₁·ū₂ = −12
      </text>

      {/* Node u2 = w2 * a1 */}
      <rect x="472" y="84" width="114" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="529" y="102" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        u₂ = w₂·a₁
      </text>
      <text x="529" y="116" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        fwd: −3.0
      </text>
      <text x="529" y="129" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        ū₂ = −4.0
      </text>

      {/* Loss L */}
      <rect x="628" y="84" width="156" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="706" y="102" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        L = ½(u₂ − 1)²
      </text>
      <text x="706" y="116" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        fwd: ½(−4)² = 8.0
      </text>
      <text x="706" y="129" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        L̄ = 1.0 (seed)
      </text>

      {/* Forward arrows (top) */}
      <line x1="122" y1="76" x2="160" y2="98" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#dag-fwd)" />
      <line x1="122" y1="134" x2="160" y2="116" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#dag-fwd)" />
      <line x1="276" y1="104" x2="312" y2="104" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#dag-fwd)" />
      <line x1="430" y1="104" x2="468" y2="104" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#dag-fwd)" />
      <line x1="430" y1="170" x2="470" y2="122" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#dag-fwd)" />
      <line x1="586" y1="104" x2="624" y2="104" stroke="var(--teal)" strokeWidth="1.6" markerEnd="url(#dag-fwd)" />

      {/* Backward VJP dashed arrows */}
      <line x1="624" y1="120" x2="590" y2="120" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#dag-bwd)" />
      <line x1="468" y1="120" x2="434" y2="120" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#dag-bwd)" />
      <line x1="312" y1="120" x2="280" y2="120" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#dag-bwd)" />

      <text x="28" y="204" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Forward (left→right): caches primals (x=2, u₁=3, a₁=3) · Reverse (right→left): propagates adjoints ū₂=(u₂−y)=−4, ā₁=w₂·ū₂=+4, w̄₁=x·ū₁=+8
      </text>
    </svg>
  );
}

function JacobianEllipsoidSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Unit gradient sphere distorted across L layers by Jacobian singular values: vanishing (sigma < 1), exploding (sigma > 1), and dynamical isometry (sigma near 1)"
    >
      <rect x="12" y="10" width="252" height="186" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="26" y="32" fontSize="10" fontWeight="700" fill="var(--danger)">
        A. Vanishing (σ<tspan baselineShift="sub" fontSize="7.2">max</tspan>(J<tspan baselineShift="sub" fontSize="7.2">ℓ</tspan>) &lt; 1)
      </text>
      <text x="26" y="48" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        e.g. Sigmoid σ′ ≤ 0.25 or σ=0.7
      </text>
      <circle cx="72" cy="112" r="34" fill="none" stroke="var(--text-muted)" strokeWidth="1.3" strokeDasharray="3 3" />
      <text x="72" y="160" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">g<tspan baselineShift="sub" fontSize="5.8">L</tspan> (||g||=1)</text>
      <ellipse cx="194" cy="112" rx="10" ry="6" fill="var(--danger)" fillOpacity="0.4" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="194" y="160" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">g₁ ~ 0.7²⁰ ≈ 8e-4</text>
      <text x="138" y="182" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Signal shrinks to 0 → stalled early layers
      </text>

      <rect x="284" y="10" width="252" height="186" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="298" y="32" fontSize="10" fontWeight="700" fill="var(--warn)">
        B. Exploding (σ<tspan baselineShift="sub" fontSize="7.2">max</tspan>(J<tspan baselineShift="sub" fontSize="7.2">ℓ</tspan>) &gt; 1)
      </text>
      <text x="298" y="48" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        e.g. Over-scaled W, σ=1.35
      </text>
      <circle cx="338" cy="112" r="14" fill="none" stroke="var(--text-muted)" strokeWidth="1.3" strokeDasharray="3 3" />
      <text x="338" y="160" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">g<tspan baselineShift="sub" fontSize="5.8">L</tspan></text>
      <ellipse cx="458" cy="112" rx="54" ry="18" transform="rotate(-24 458 112)" fill="var(--warn)" fillOpacity="0.28" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="458" y="160" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">g₁ ~ 1.35²⁰ ≈ 404</text>
      <text x="410" y="182" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Rank-1 blow-up → NaN / loss spike
      </text>

      <rect x="556" y="10" width="252" height="186" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="570" y="32" fontSize="10" fontWeight="700" fill="var(--ok)">
        C. Dynamical Isometry (σᵢ ≈ 1)
      </text>
      <text x="570" y="48" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All Jacobian σᵢ(∏ J<tspan baselineShift="sub" fontSize="6.0">ℓ</tspan>) ≈ 1
      </text>
      <circle cx="622" cy="112" r="32" fill="none" stroke="var(--text-muted)" strokeWidth="1.3" strokeDasharray="3 3" />
      <text x="622" y="160" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">g<tspan baselineShift="sub" fontSize="5.8">L</tspan></text>
      <circle cx="744" cy="112" r="32" fill="var(--ok)" fillOpacity="0.2" stroke="var(--ok)" strokeWidth="2" />
      <text x="744" y="160" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">||g₁|| ≈ ||g<tspan baselineShift="sub" fontSize="5.8">L</tspan>||</text>
      <text x="682" y="182" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Norm &amp; direction spectrum preserved ✓
      </text>
    </svg>
  );
}

function InitSchemesGainSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Variance preservation comparison across Xavier/Glorot, Kaiming/He ReLU, and Residual 1/sqrt(2L) output scaling"
    >
      <rect x="14" y="10" width="252" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="10" fontWeight="700" fill="var(--accent)">
        Xavier / Glorot (2010)
      </text>
      <text x="28" y="52" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Var(W) = 2 / (n<tspan baselineShift="sub" fontSize="6.0">in</tspan> + n<tspan baselineShift="sub" fontSize="6.0">out</tspan>)
      </text>
      <text x="28" y="70" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Target: Linear / Tanh (φ′(0)=1)
      </text>
      <rect x="28" y="88" width="224" height="84" rx="6" fill="var(--accent-soft)" />
      <text x="40" y="108" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        • Fwd match: Var(W) = 1 / n<tspan baselineShift="sub" fontSize="5.8">in</tspan>
      </text>
      <text x="40" y="126" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        • Bwd match: Var(W) = 1 / n<tspan baselineShift="sub" fontSize="5.8">out</tspan>
      </text>
      <text x="40" y="144" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        • Harmonic avg balances both
      </text>
      <text x="40" y="162" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Fails ReLU (−50% var/layer)
      </text>

      <rect x="284" y="10" width="252" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="298" y="32" fontSize="10" fontWeight="700" fill="var(--ok)">
        Kaiming / He (2015)
      </text>
      <text x="298" y="52" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Var(W) = 2 / n<tspan baselineShift="sub" fontSize="6.0">in</tspan>  (fan<tspan baselineShift="sub" fontSize="5.8">in</tspan> = inputs)
      </text>
      <text x="298" y="70" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Target: ReLU / LeakyReLU / SiLU
      </text>
      <rect x="298" y="88" width="224" height="84" rx="6" fill="var(--ok-soft)" />
      <text x="310" y="108" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        • ReLU kills z &lt; 0 ⇒ ½ energy
      </text>
      <text x="310" y="126" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        • Gain g = √2 compensates ½
      </text>
      <text x="310" y="144" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        • Leaky(α): g = √(2/(1+α²))
      </text>
      <text x="310" y="162" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Preserves Var(h<tspan baselineShift="sub" fontSize="5.8">ℓ</tspan>) = 1.0 ✓
      </text>

      <rect x="554" y="10" width="252" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="568" y="32" fontSize="10" fontWeight="700" fill="var(--purple)">
        Residual &amp; μP Scaling
      </text>
      <text x="568" y="52" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        W<tspan baselineShift="sub" fontSize="6.0">out</tspan> std = σ<tspan baselineShift="sub" fontSize="6.0">base</tspan> / √(2N)
      </text>
      <text x="568" y="70" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Target: N-block Transformers
      </text>
      <rect x="568" y="88" width="224" height="84" rx="6" fill="var(--purple-soft)" />
      <text x="580" y="108" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        • 2N residual adds (Attn+FFN)
      </text>
      <text x="580" y="126" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        • Keeps Var(x<tspan baselineShift="sub" fontSize="5.8">N</tspan>) = O(1) vs depth
      </text>
      <text x="580" y="144" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text)">
        • μP: LR ~ 1/d<tspan baselineShift="sub" fontSize="5.8">model</tspan> transfers
      </text>
      <text x="580" y="162" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        Zero-shot width HP transfer ✓
      </text>
    </svg>
  );
}

export const backpropAndInitializationTopic: Topic = {
  id: 'backprop-jacobians-and-init',
  number: '2.1',
  title: 'Reverse-Mode VJP, Jacobian Spectra & Variance-Preserving Initialization',
  summary:
    'Trace reverse-mode Vector-Jacobian Products on computational DAGs, analyze deep Jacobian singular-value products, derive Xavier/Kaiming initialization, and scale residual projections and width via μP.',
  status: 'ready',
  sections: [
    {
      id: 'computational-dags-and-reverse-vjp',
      number: '2.1.1',
      title: 'Computational DAGs & Reverse-Mode Vector-Jacobian Products (VJP)',
      depth: 'concept',
      summary:
        'Unpack how neural networks compile to Directed Acyclic Graphs (DAGs), why scalar losses make reverse-mode VJP O(1) passes regardless of parameter count, and how ReLU kinks create dead neurons.',
      prerequisites: ['Chapter 1 (Perceptrons & MLPs)', 'Single-variable chain rule'],
      terms: [
        'Directed Acyclic Graph (DAG)',
        'Vector-Jacobian Product (VJP)',
        'Jacobian-Vector Product (JVP)',
        'Adjoint',
        'Dead ReLU',
      ],
      slides: [
        {
          id: 'dag-forward-backward-hand-trace',
          title: 'Computational DAGs: Hand-Tracing Forward Primals & Reverse Adjoints',
          subtitle: 'Stage 1 · Concrete numerical trace of a 4-operation scalar loss graph',
          tag: 'First Principles · Section 2.1.1',
          fragments: 2,
          takeaway:
            'Every training step executes two sweeps over a Directed Acyclic Graph (DAG): a forward sweep caching intermediate primals and a reverse sweep accumulating scalar loss adjoints ū = ∂L/∂u.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ComputationalDagSvg />
              <div className="panel-box" style={{ fontSize: '0.78rem', padding: '0.5rem 0.8rem', background: 'var(--bg-subtle)' }}>
                <strong>Key Terms:</strong> A <strong>DAG</strong> (Directed Acyclic Graph) connects operations in
                dependency order with no cycles so values flow strictly forward. A <strong>primal</strong> is the
                concrete forward-pass number stored at a node. Its <strong>adjoint</strong>{' '}
                <MathFormula tex="\bar{v} = \partial L / \partial v" /> measures how much the final scalar loss{' '}
                <MathFormula tex="L" /> changes when node <MathFormula tex="v" /> nudges slightly.
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Forward Pass (Primal Evaluation &amp; Cache)
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.79rem' }}>
                      <div className="kv-row"><span>u₁ = w₁·x = 1.5 × 2.0</span><strong>= 3.0</strong></div>
                      <div className="kv-row"><span>a₁ = ReLU(u₁) = max(0, 3.0)</span><strong>= 3.0</strong></div>
                      <div className="kv-row"><span>u₂ = w₂·a₁ = −1.0 × 3.0</span><strong>= −3.0</strong></div>
                      <div className="kv-row"><span>L = ½(u₂ − y)² = ½(−3 − 1)²</span><strong>= 8.0</strong></div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Reverse Pass (Adjoint v̄ = ∂L/∂v Accumulation)
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.79rem' }}>
                      <div className="kv-row"><span>ū₂ = (u₂ − y) · L̄ = −4 × 1</span><strong>= −4.0</strong></div>
                      <div className="kv-row"><span>w̄₂ = a₁ · ū₂ = 3.0 × (−4)</span><strong>= −12.0</strong></div>
                      <div className="kv-row"><span>ā₁ = w₂ · ū₂ = −1.0 × (−4)</span><strong>= +4.0</strong></div>
                      <div className="kv-row"><span>ū₁ = 𝟙[u₁&gt;0]·ā₁ = +4.0 ⇒ w̄₁ = x·ū₁</span><strong>= +8.0</strong></div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before jumping into matrices and GPUs, let us trace backpropagation by hand on four tiny scalar steps:{' '}
                <MathFormula tex="L = \frac{1}{2}(w_2 \cdot \mathrm{ReLU}(w_1 x) - y)^2" />. Look at the teal forward
                arrows moving left to right in the diagram above. Every box computes one elementary operation and saves
                its <strong>primal</strong> result—notice <MathFormula tex="u_1 = 3.0" /> and{' '}
                <MathFormula tex="a_1 = 3.0" />. We cache those numbers because the reverse sweep needs them: multiplying
                through <MathFormula tex="w_2" /> uses <MathFormula tex="a_1" /> to compute{' '}
                <MathFormula tex="\bar{w}_2 = a_1 \bar{u}_2 = -12" />, and the ReLU node checks whether{' '}
                <MathFormula tex="u_1 > 0" /> to decide if the gradient gate stays open.
              </p>
              <p>
                Now follow the dashed purple arrows moving right to left. Start at the loss with seed adjoint{' '}
                <MathFormula tex="\bar{L} = 1.0" />, step back to <MathFormula tex="\bar{u}_2 = u_2 - y = -4.0" />,
                pass through <MathFormula tex="w_2 = -1.0" /> to get <MathFormula tex="\bar{a}_1 = +4.0" />, pass the
                open ReLU gate to <MathFormula tex="\bar{u}_1 = +4.0" />, and multiply by{' '}
                <MathFormula tex="x = 2.0" /> to land at <MathFormula tex="\bar{w}_1 = +8.0" />. You can verify that
                number in your head: nudging <MathFormula tex="w_1" /> up by <MathFormula tex="0.001" /> shifts{' '}
                <MathFormula tex="u_2" /> by <MathFormula tex="-0.002" />, pushing <MathFormula tex="L" /> from{' '}
                <MathFormula tex="8.0" /> to <MathFormula tex="\frac{1}{2}(-4.002)^2 \approx 8.008" />, a slope of{' '}
                <MathFormula tex="+8.0" />.
              </p>
            </>
          ),
          terms: ['Directed Acyclic Graph (DAG)', 'Adjoint'],
        },
        {
          id: 'jvp-vs-vjp-complexity-derivation',
          title: 'Formal Chain Rule on DAGs: Forward JVP vs. Reverse-Mode VJP',
          subtitle: 'Stage 2 · Why neural networks differentiate scalar losses in 1 backward pass instead of P forward passes',
          tag: 'Formal Theory · Section 2.1.1',
          fragments: 0,
          takeaway:
            'For f: ℝᴾ → ℝᴹ, forward-mode JVP costs O(P) passes while reverse-mode VJP costs O(M) passes; scalar training loss (M = 1) makes reverse-mode autodiff optimal at ~2–3× forward FLOPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ fontSize: '0.78rem', padding: '0.5rem 0.8rem', background: 'var(--bg-subtle)' }}>
                <strong>Intuition:</strong> A <strong>JVP</strong> (Jacobian-Vector Product) pushes one input nudge{' '}
                <em>forward</em> to see how every output responds. A <strong>VJP</strong> (Vector-Jacobian Product) pulls
                one loss gradient <em>backward</em> to see how every parameter affects that loss.
              </div>
              <Derivation
                title="Multivariable Chain Rule & Reverse-Mode Adjoint Accumulation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Topological Ordering of Computational DAG',
                    tex: String.raw`v_k = \phi_k\!\left(\{v_i : i \in \mathrm{Pa}(k)\}\right), \quad k = 1, \dots, K, \quad v_K = L \in \mathbb{R}`,
                    note: 'Inputs/parameters sit at indices 1..P; each intermediate node depends only on earlier parents Pa(k) in topological order.',
                  },
                  {
                    label: 'Forward-Mode Jacobian-Vector Product (JVP)',
                    tex: String.raw`\dot{v}_k := \frac{\partial v_k}{\partial \theta_p} = \sum_{i \in \mathrm{Pa}(k)} \frac{\partial v_k}{\partial v_i}\,\dot{v}_i`,
                    note: 'Seeding a single parameter tangent vector e_p computes ∂L/∂θ_p for ALL outputs simultaneously—but requires P separate passes for P parameters (10⁹–10¹² in LLMs!).',
                  },
                  {
                    label: 'Reverse-Mode Vector-Jacobian Product (VJP)',
                    tex: String.raw`\bar{v}_i := \left(\frac{\partial L}{\partial v_i}\right)^T = \sum_{j \in \mathrm{Ch}(i)} \left(\frac{\partial v_j}{\partial v_i}\right)^T \bar{v}_j, \qquad \bar{v}_K = 1`,
                    note: 'Fan-out rule: when node v_i feeds multiple downstream children Ch(i) (e.g. residual skips or tied weights), adjoints SUM linearly across all outgoing edges.',
                  },
                  {
                    label: 'Asymptotic Compute vs. Activation Memory Trade-off',
                    tex: String.raw`\mathrm{FLOPs}(\mathrm{VJP}) \le 3 \cdot \mathrm{FLOPs}(\mathrm{Fwd}), \qquad \mathrm{Mem}(\mathrm{VJP}) = \Theta(\text{non-linear primals})`,
                    note: 'Baur–Strassen theorem guarantees reverse mode computes all P gradients in O(1) passes, trading activation storage along the DAG for P× speedup.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps in order. Step 1 simply numbers every node in our DAG so parents
                always appear before children. Step 2 shows forward-mode differentiation (<strong>JVP</strong>): if you
                wiggle one parameter <MathFormula tex="\theta_p" />, you get its effect on every output in one pass—great
                when a function has 3 inputs and a million outputs, terrible when an LLM has billions of parameters and a
                single scalar loss!
              </p>
              <p>
                Step 3 flips the direction to reverse-mode differentiation (<strong>VJP</strong>). Because the loss{' '}
                <MathFormula tex="L" /> is just one number (<MathFormula tex="M = 1" />), seeding{' '}
                <MathFormula tex="\bar{v}_K = 1" /> and sweeping backward recovers every parameter&apos;s gradient in
                a single pass. Notice the transpose <MathFormula tex="(\partial v_j / \partial v_i)^T \bar{v}_j" />:
                autodiff engines never build that giant Jacobian matrix in memory; instead, each operator runs a compact
                VJP rule that multiplies the incoming vector directly. Finally, Step 4 highlights the classic systems
                trade-off: reverse mode buys a billion-fold compute speedup by paying memory to cache forward primals.
              </p>
            </>
          ),
          terms: ['Vector-Jacobian Product (VJP)', 'Jacobian-Vector Product (JVP)'],
          references: [
            {
              label: 'Learning representations by back-propagating errors',
              authors: 'Rumelhart, D. E., Hinton, G. E., & Williams, R. J.',
              venue: 'Nature, 323, pp. 533–536',
              year: 1986,
            },
          ],
        },
        {
          id: 'matrix-vjp-shapes-and-code',
          title: 'Matrix-Level VJPs: Linear Projections, Batch Reductions & Shape Invariants',
          subtitle: 'Stage 3 · Exact forward & backward tensor algebra for a batched 2-layer MLP',
          tag: 'Mechanisms · Section 2.1.1',
          fragments: 0,
          takeaway:
            'In matrix linear layers Z = XW + b, parameter gradient dW = Xᵀ dZ contracts over batch B, bias gradient db sums over batch B, and input adjoint dX = dZ Wᵀ propagates upstream.',
          visual: (
            <CodeWalkthrough
              title="Manual Reverse-Mode VJP for a Batched 2-Layer ReLU MLP"
              filename="mlp_vjp.py"
              language="python"
              code={MATRIX_VJP_CODE}
              steps={[
                {
                  title: 'Forward Pass & Mean Loss Scaling',
                  lines: [4, 5, 6, 7],
                  tag: 'Primal Cache',
                  explanation:
                    'Batched matrix multiplication Z1 = X @ W1 + b1 maps (B, d_in) → (B, d_h). Pre-activation Z1 and hidden activation H1 must be retained in the graph context for the backward VJP.',
                },
                {
                  title: 'Seed Adjoint & Output Linear VJP',
                  lines: [10, 11, 14, 15, 16],
                  tag: 'Linear VJP',
                  explanation:
                    'Mean loss divides by B, so d_yhat carries 1/B. For Y = H1 @ W2 + b2, matching matrix shapes forces dW2 = H1.T @ d_yhat (d_h, 1), db2 = sum over batch B, and dH1 = d_yhat @ W2.T.',
                },
                {
                  title: 'Elementwise Activation VJP Gate',
                  lines: [19],
                  tag: 'Non-linearity',
                  explanation:
                    'ReLU has diagonal local Jacobian diag(1[Z1 > 0]). Multiplying upstream dH1 by the binary mask blocks gradients wherever Z1 <= 0.',
                },
                {
                  title: 'Upstream Propagation to W1 and Input X',
                  lines: [22, 23, 24],
                  tag: 'Gradient Flow',
                  explanation:
                    'dW1 = X.T @ dZ1 updates layer-1 weights while dX = dZ1 @ W1.T passes the adjoint backward to earlier layers (or input embeddings).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through this Python implementation line by line to see how PyTorch and JAX turn the scalar DAG rule
                into batched linear algebra. Here <MathFormula tex="B" /> is the mini-batch size,{' '}
                <MathFormula tex="d_{\text{in}}" /> is input width, and <MathFormula tex="d_{\text{h}}" /> is hidden
                width. In the forward block, keep your eye on <code className="mono">Z1</code> and{' '}
                <code className="mono">H1</code>: both must stay alive in memory until the backward pass finishes.
              </p>
              <p>
                When reading the backward block, lean on the single most useful sanity check in deep learning:{' '}
                <strong>shape matching</strong>. Because <code className="mono">d_yhat</code> has shape{' '}
                <MathFormula tex="(B, 1)" /> and <code className="mono">H1</code> has shape{' '}
                <MathFormula tex="(B, d_{\text{h}})" />, the only matrix product that gives{' '}
                <code className="mono">dW2</code> its parameter shape <MathFormula tex="(d_{\text{h}}, 1)" /> is{' '}
                <code className="mono">H1.T @ d_yhat</code>, contracting away the batch axis <MathFormula tex="B" />.
                Likewise, summing over <code className="mono">axis=0</code> produces <code className="mono">db2</code>,
                and <code className="mono">d_yhat @ W2.T</code> restores shape <MathFormula tex="(B, d_{\text{h}})" />{' '}
                to keep flowing backward through the ReLU mask <code className="mono">(Z1 &gt; 0.0)</code> into layer 1.
              </p>
            </>
          ),
        },
        {
          id: 'kinks-subgradients-dead-relu',
          title: 'Activation Kinks, Clarke Subgradients & The Dead-ReLU Trap',
          subtitle: 'Stage 4 · How piecewise-linear boundaries kill gradient flow vs. smooth GELU/SiLU',
          tag: 'Pathologies · Section 2.1.1',
          fragments: 0,
          takeaway:
            'When a ReLU unit’s pre-activations fall below 0 across the entire training distribution, its VJP mask stays identically 0, permanently freezing its weights unless smooth tail activations (GELU/SiLU) are used.',
          visual: (
            <StateTrace
              title="Tracing a Single ReLU Neuron Across 3 Optimization Steps (x ∈ {0.5, 1.0})"
              columns={['Variable / State', 'Value', 'Transition']}
              steps={[
                {
                  label: 'Active Region (z > 0)',
                  summary: 'Pre-activation z = w·x + b is strictly positive across the mini-batch; gradient flows cleanly.',
                  status: 'ok',
                  state: {
                    'weights (w, b)': '(1.20, +0.10)',
                    'pre-act z (min, max)': '(+0.70, +1.30)',
                    'ReLU gate 1[z > 0]': '1.0 (all samples)',
                    'adjoint (dL/dw, dL/db)': '(-0.60, -0.80)',
                  },
                },
                {
                  label: 'Kink Boundary (z = 0)',
                  summary: 'Large step pushes one sample right onto the non-differentiable kink z = 0; PyTorch/JAX assign subgradient 0 by convention.',
                  status: 'normal',
                  state: {
                    'weights (w, b)': '(0.60, -0.30)',
                    'pre-act z (min, max)': '(0.00, +0.30)',
                    'ReLU gate 1[z > 0]': '0 at z=0, 1 at z>0',
                    'adjoint (dL/dw, dL/db)': '(-0.20, -0.20)',
                  },
                },
                {
                  label: 'Dead-ReLU Collapse (z < 0)',
                  summary: 'Excessive learning rate knocks bias b = -1.50; now z < 0 for every input x, permanently zeroing dL/dw and dL/db!',
                  status: 'fault',
                  state: {
                    'weights (w, b)': '(0.20, -1.50)',
                    'pre-act z (min, max)': '(-1.40, -1.30)',
                    'ReLU gate 1[z > 0]': '0.0 (DEAD NEURON)',
                    'adjoint (dL/dw, dL/db)': '(0.00, 0.00) — frozen!',
                  },
                },
                {
                  label: 'Smooth Alternative (SiLU / GELU)',
                  summary: 'Replacing ReLU with SiLU(z) = z·σ(z) retains small non-zero derivatives at z < 0, allowing recovery from negative bias drift.',
                  status: 'ok',
                  state: {
                    'weights (w, b)': '(0.20, -1.50)',
                    'pre-act z (min, max)': '(-1.40, -1.30)',
                    'SiLU′(z) gate': '(-0.08, -0.09) non-zero',
                    'adjoint (dL/dw, dL/db)': 'non-zero (recoverable)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Click through the four trace states above to watch a single ReLU neuron die in slow motion. In Step 1,
                both mini-batch inputs (<MathFormula tex="x = 0.5" /> and <MathFormula tex="x = 1.0" />) produce
                positive pre-activations (<MathFormula tex="+0.70" /> and <MathFormula tex="+1.30" />), so the ReLU
                derivative gate equals <MathFormula tex="1" /> for every sample and healthy gradients flow into both{' '}
                <MathFormula tex="w" /> and <MathFormula tex="b" />. In Step 2, one sample lands right on the sharp corner{' '}
                <MathFormula tex="z = 0" />. Technically, ReLU has no unique slope at that kink—its{' '}
                <strong>Clarke subdifferential</strong> is the whole interval <MathFormula tex="[0, 1]" />—so frameworks
                deterministically pick <MathFormula tex="0" /> because exact floating-point zeros almost never happen by
                accident.
              </p>
              <p>
                In Step 3, one oversized gradient step shoves the bias down to <MathFormula tex="b = -1.50" />. Now{' '}
                <em>every</em> sample has <MathFormula tex="z < 0" />, locking the gate at <MathFormula tex="0.0" /> and
                freezing both gradients permanently. Step 4 shows why smooth activations like <strong>SiLU</strong>{' '}
                (<MathFormula tex="z \cdot \sigma(z)" />) or <strong>GELU</strong> solve this: even at{' '}
                <MathFormula tex="z = -1.40" />, the slope is non-zero (<MathFormula tex="-0.08" />), letting the neuron
                climb back toward active territory.
              </p>
              <Callout kind="pitfall" title="High Learning Rates + ReLU = Permanent Capacity Loss">
                With large initial learning rates or unclipped gradient spikes, up to 30–50% of ReLU units can die in
                epoch 1 and never fire again (except via decoupled weight decay shrinking{' '}
                <MathFormula tex="|b|" />). Modern LLMs use <strong>SwiGLU / GeGLU</strong> partly for smooth
                gradient flow near zero.
              </Callout>
            </>
          ),
          terms: ['Dead ReLU'],
        },
        {
          id: 'check-vjp-fanout-and-shapes',
          title: 'Diagnostic Check: DAG Fan-Out & Reverse-Mode VJP Algebra',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          fragments: 0,
          takeaway:
            'Fan-out nodes sum incoming adjoints linearly across all outgoing edges, and matrix linear VJPs require transposing the forward partner matrix to contract along matching axes.',
          visual: (
            <CheckQuestion
              scenario="Consider a residual-like branch where hidden vector h ∈ ℝ^(B×d) feeds BOTH a linear projection Y = h W (with W ∈ ℝ^(d×k)) AND an identity skip directly to the output Z = Y U + h (with U ∈ ℝ^(k×d))."
              prompt="Given upstream loss adjoint dZ ∈ ℝ^(B×d), what is the exact reverse-mode VJP adjoint dh?"
              options={[
                {
                  id: 'a',
                  label: 'dh = (dZ · Uᵀ) · Wᵀ',
                  detail: 'Only multiplies through the branch weights, ignoring the skip edge',
                },
                {
                  id: 'b',
                  label: 'dh = dZ + dZ · Uᵀ · Wᵀ',
                  detail: 'Sums the direct skip adjoint dZ with the branch adjoint (dZ Uᵀ) Wᵀ',
                },
                {
                  id: 'c',
                  label: 'dh = dZ · (W · U) + dZ',
                  detail: 'Sums the skip edge but forgets to transpose W and U when pulling back through Z = h W U + h',
                },
                {
                  id: 'd',
                  label: 'dh = (W · U)ᵀ · dZᵀ',
                  detail: 'Left-multiplies transposed weight product without summing skip and flips batch axis',
                },
              ]}
              correctId="b"
              explanation="Because h fans out to two consumers (Z directly and Y = hW), the reverse-mode DAG rule sums both outgoing adjoints: ∂L/∂h|_skip = dZ and ∂L/∂h|_branch = dY Wᵀ = (dZ Uᵀ) Wᵀ. Every tensor retains shape (B, d)."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the DAG fan-out rule unifies skip connections, weight tying (embedding &amp; LM head
                sharing weights <MathFormula tex="W_E" />), and multi-head attention projections: every reuse of a tensor
                in the forward graph turns into an addition in the reverse graph.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'jacobian-singular-values-vanishing-exploding',
      number: '2.1.2',
      title: 'Jacobian Singular-Value Products: Vanishing & Exploding Physics',
      depth: 'mechanism',
      summary:
        'Connect deep backpropagation to products of layer Jacobians, derive singular-value spectral bounds, diagnose activation saturation and rank collapse, and establish Dynamical Isometry.',
      prerequisites: ['Section 2.1.1 (Reverse-Mode VJP)', 'Singular Value Decomposition (SVD) basics'],
      terms: [
        'Layer Jacobian',
        'Singular Value Spectrum',
        'Dynamical Isometry',
        'Rank Collapse',
        'Orthogonal Initialization',
      ],
      slides: [
        {
          id: 'deep-chain-rule-jacobian-product',
          title: 'Deep Backpropagation as a Long Matrix Product of Layer Jacobians',
          subtitle: 'Stage 1 · Why multiplying L matrices amplifies small deviations into exponential collapse or blow-up',
          tag: 'Intuition · Section 2.1.2',
          fragments: 2,
          takeaway:
            'In a plain L-layer network h_ℓ = φ(W_ℓ h_{ℓ-1}), the gradient at layer 0 is a product of L layer Jacobians ∏(D_ℓ W_ℓ)ᵀ; any systematic σ ≠ 1 compounds exponentially as σ^L.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <JacobianEllipsoidSvg />
              <div className="panel-box" style={{ fontSize: '0.78rem', padding: '0.5rem 0.8rem', background: 'var(--bg-subtle)' }}>
                <strong>Key Terms:</strong> A layer&apos;s <strong>Jacobian</strong>{' '}
                <MathFormula tex="J_\ell = \partial h_\ell / \partial h_{\ell-1}" /> is the matrix of local slopes
                showing how tiny input perturbations stretch or rotate. Its <strong>singular values</strong>{' '}
                <MathFormula tex="\sigma_i" /> are the stretch factors along orthogonal axes (turning a circle into an
                ellipse), and the <strong>spectral norm</strong> <MathFormula tex="\sigma_{\max}(J_\ell)" /> is the
                largest stretch factor.
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      Exponential Collapse (σ<sub>max</sub> = 0.5, L = 30)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If each layer attenuates gradient norm by <MathFormula tex="0.5\times" />, then across{' '}
                      <MathFormula tex="30" /> layers <MathFormula tex="0.5^{30} \approx 9.3 \times 10^{-10}" />.
                      Early layers effectively stop learning while top layers overfit.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      Exponential Explosion &amp; Rank-1 Alignment (σ<sub>max</sub> = 1.5, L = 30)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Conversely, <MathFormula tex="1.5^{30} \approx 1.9 \times 10^{5}" />. Worse, repeated matrix
                      multiplication aligns all vectors along the top singular direction (Perron–Frobenius / power
                      iteration effect), collapsing representation rank!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three panels from left to right as a picture of what happens when a unit-length gradient sphere{' '}
                <MathFormula tex="g_L" /> travels backward through <MathFormula tex="L" /> layers. Each layer multiplies
                that vector by a <strong>Jacobian</strong> matrix, stretching some directions and shrinking others. In
                Panel A, every stretch factor is below <MathFormula tex="1" /> (here <MathFormula tex="0.7" />): one
                step shrinks the circle slightly, yet twenty layers compound it to{' '}
                <MathFormula tex="0.7^{20} \approx 8 \times 10^{-4}" />, starving early layers of signal.
              </p>
              <p>
                Panel B flips the sign of the error: when the largest singular value (the <strong>spectral norm</strong>)
                sits above <MathFormula tex="1" /> (here <MathFormula tex="1.35" />), the circle explodes into a razor-thin
                tilted ellipse (<MathFormula tex="1.35^{20} \approx 404" />). Notice the geometry—it does not just grow
                bigger; every input collapses onto one dominant direction, causing numerical overflow and rank collapse.
                Panel C shows the ideal target called <strong>dynamical isometry</strong>: every singular value stays
                near <MathFormula tex="1" />, so the sphere arrives at layer 1 with its exact size and all orthogonal
                directions intact.
              </p>
            </>
          ),
          terms: ['Layer Jacobian'],
        },
        {
          id: 'singular-value-bounds-dynamical-isometry',
          title: 'Singular-Value Bounds & Dynamical Isometry',
          subtitle: 'Stage 2 · Spectral norm inequalities and condition numbers of deep input-output Jacobians',
          tag: 'Formal Theory · Section 2.1.2',
          fragments: 0,
          takeaway:
            'Achieving Dynamical Isometry—all singular values of the composed Jacobian J = ∏ D_ℓ W_ℓ clustered tightly around 1—guarantees depth-independent gradient norms and well-conditioned optimization.',
          visual: (
            <Derivation
              title="Spectral Bounds on Deep Gradient Propagation"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Factoring the Layer-ℓ Jacobian',
                  tex: String.raw`h_\ell = \phi(W_\ell h_{\ell-1} + b_\ell) \implies J_\ell := \frac{\partial h_\ell}{\partial h_{\ell-1}} = D_\ell W_\ell, \quad D_\ell = \mathrm{diag}\!\big(\phi'(z_\ell)\big)`,
                  note: 'Every layer Jacobian splits cleanly into the diagonal activation slope matrix D_ℓ and the weight matrix W_ℓ.',
                },
                {
                  label: 'Deep Gradient as Transposed Matrix Product',
                  tex: String.raw`g_0 := \frac{\partial L}{\partial h_0} = \left(\prod_{\ell=1}^{L} D_\ell W_\ell\right)^T g_L = W_1^T D_1 \cdots W_L^T D_L\, g_L`,
                  note: 'Gradient propagation reverses the forward matrix chain and replaces each operator with its transpose.',
                },
                {
                  label: 'Sub-multiplicative Operator-Norm Ceiling',
                  tex: String.raw`\|g_0\|_2 \le \left(\prod_{\ell=1}^{L} \|D_\ell\|_2 \|W_\ell\|_2\right) \|g_L\|_2 = \left(\prod_{\ell=1}^{L} \max_i |\phi'(z_{\ell,i})|\, \sigma_{\max}(W_\ell)\right) \|g_L\|_2`,
                  note: 'Because ||AB||_2 ≤ ||A||_2 ||B||_2, if max|φ′| · σ_max(W_ℓ) < 1 everywhere, gradients MUST decay exponentially.',
                },
                {
                  label: 'Dynamical Isometry Condition (Saxe et al. 2014)',
                  tex: String.raw`\sigma_i\!\left(\mathcal{J}_{L:1}\right) \approx 1 \quad \forall i \in \{1,\dots,d\} \implies \kappa(\mathcal{J}_{L:1}) = \frac{\sigma_{\max}}{\sigma_{\min}} \approx 1`,
                  note: 'Preserving just the norm of one vector is not enough: all singular values near 1 prevent rank collapse and make first-order learning depth-independent.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This derivation turns the ellipsoid picture into exact inequalities. In Step 1, pause on the factorization{' '}
                <MathFormula tex="J_\ell = D_\ell W_\ell" />: the weight matrix <MathFormula tex="W_\ell" /> mixes
                coordinates, while the diagonal matrix <MathFormula tex="D_\ell" /> simply scales each coordinate by its
                activation derivative <MathFormula tex="\phi'(z_{\ell,i})" />. In Step 2, backpropagation chains all{' '}
                <MathFormula tex="L" /> layers together in reverse order with transposes.
              </p>
              <p>
                Step 3 applies the sub-multiplicative norm ceiling <MathFormula tex="\|AB\|_2 \le \|A\|_2 \|B\|_2" />:
                the product of spectral norms bounds how large the early-layer gradient can possibly be. If every layer
                keeps <MathFormula tex="\max |\phi'| \cdot \sigma_{\max}(W_\ell) < 1" />, vanishing is a mathematical
                certainty—not bad luck! Step 4 distinguishes mere <strong>norm preservation</strong> (one random vector
                keeping average length <MathFormula tex="1" />) from <strong>dynamical isometry</strong> (condition
                number <MathFormula tex="\kappa = \sigma_{\max}/\sigma_{\min} \approx 1" />), which guarantees that every
                gradient direction learns at comparable speed across depth.
              </p>
            </>
          ),
          terms: ['Singular Value Spectrum', 'Dynamical Isometry', 'Rank Collapse'],
          references: [
            {
              label: 'Exact solutions to the nonlinear dynamics of learning in deep linear neural networks',
              authors: 'Saxe, A. M., McClelland, J. L., & Ganguli, S.',
              venue: 'ICLR',
              year: 2014,
            },
          ],
        },
        {
          id: 'activation-saturation-and-spectral-decay',
          title: 'Activation Saturation & Empirical 20-Layer Gradient Survival',
          subtitle: 'Stage 3 · Quantifying Sigmoid 0.25 ceiling, unscaled ReLU 0.50 decay, Xavier-Tanh, and He-ReLU',
          tag: 'Mechanisms · Section 2.1.2',
          fragments: 0,
          takeaway:
            'Logistic Sigmoid has max derivative 0.25, forcing σ_max(D_ℓ W_ℓ) ≤ 0.25 at unit weights (0.25²⁰ ≈ 10⁻¹²); only activations with slope ≈ 1 near zero (Tanh, ReLU, GELU) avoid structural attenuation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Expected Layer-1 Gradient Norm Ratio ||g₁|| / ||g₂₀|| After 20 Plain Layers"
                defaultScale="log"
                items={[
                  {
                    label: 'Sigmoid + Unit σ=1/√n',
                    sublabel: 'φ′(0) = 0.25 → (0.25)²⁰ decay',
                    value: 1e-12,
                    displayValue: '~9.1e-13',
                    tone: 'danger',
                  },
                  {
                    label: 'ReLU + Xavier (σ=1/√n)',
                    sublabel: '50% active → (1/√2)²⁰ ≈ 2⁻¹⁰',
                    value: 0.000977,
                    displayValue: '9.8e-4',
                    tone: 'warn',
                  },
                  {
                    label: 'Tanh + Xavier (σ=1/√n)',
                    sublabel: 'φ′(0) = 1.0, mild tail sat.',
                    value: 0.42,
                    displayValue: '0.42',
                    tone: 'accent',
                  },
                  {
                    label: 'ReLU + Kaiming He (√(2/n))',
                    sublabel: '0.5 × (√2)² = 1.0 per layer',
                    value: 1.0,
                    displayValue: '1.00',
                    tone: 'ok',
                  },
                  {
                    label: 'Orthogonal Linear (WᵀW=I)',
                    sublabel: 'All singular values σᵢ ≡ 1.0',
                    value: 1.0,
                    displayValue: '1.00 (exact)',
                    tone: 'teal',
                  },
                ]}
                footnote="Log₁₀ scale compares expected gradient RMS across 20 hidden layers (width d = 512) prior to residual skips or normalization."
              />
              <Callout kind="invariant" title="Why Pre-2010 Deep Nets Failed to Train">
                In a sigmoid network with standard <MathFormula tex="\sigma = 1/\sqrt{n}" /> weights,{' '}
                <MathFormula tex="\sigma'(z) = \sigma(z)(1-\sigma(z)) \le \frac{1}{4}" /> everywhere. Even before any
                weight decay or saturation, 20 layers shrink gradients by at least <MathFormula tex="4^{-20} \approx 10^{-12}" />,
                buried below FP32 machine epsilon (<MathFormula tex="\approx 1.2 \times 10^{-7}" />).
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Read this chart from top to bottom on the logarithmic horizontal axis—every tick jump represents a
                massive order-of-magnitude swing in how much gradient survives 20 layers. Start at the red bar: Sigmoid
                peaks at slope <MathFormula tex="\sigma'(0) = 0.25" />, so multiplying 20 layers collapses gradients to{' '}
                <MathFormula tex="\sim 10^{-12}" />, far below FP32 machine epsilon (<MathFormula tex="1.2 \times 10^{-7}" />
                ). Next, notice the amber bar for ReLU with Xavier weights: because ReLU zeros half its inputs, each
                layer loses a factor of <MathFormula tex="\sqrt{2}" /> in gradient norm, dropping to{' '}
                <MathFormula tex="9.8 \times 10^{-4}" /> by layer 1.
              </p>
              <p>
                Moving to Tanh with Xavier recovers <MathFormula tex="0.42" /> because Tanh has slope{' '}
                <MathFormula tex="1.0" /> right at the origin, dipping slightly below <MathFormula tex="1.0" /> only in
                its curved tails. Finally, the bottom two bars hit exact <MathFormula tex="1.00" />: Kaiming He scales
                ReLU weights by <MathFormula tex="\sqrt{2}" /> to cancel the 50% masking, while an{' '}
                <strong>orthogonal matrix</strong> (<MathFormula tex="W^T W = I" />) keeps every singular value pinned at{' '}
                <MathFormula tex="1" /> exactly.
              </p>
            </>
          ),
        },
        {
          id: 'orthogonal-init-and-finite-width-depth-limits',
          title: 'Orthogonal Init, Marchenko–Pastur Spread & Finite-Width Depth Limits',
          subtitle: 'Stage 4/5 · Why i.i.d. Gaussian matrices still destabilize extreme depth unless width d ≫ L',
          tag: 'Advanced & SOTA · Section 2.1.2',
          fragments: 0,
          takeaway:
            'Even with variance 1/d, products of L i.i.d. Gaussian matrices exhibit log-normal variance growth exp(O(L/d)) (Hanin & Nica 2020); orthogonal initialization eliminates random singular-value spread.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                    1. Random Gaussian W ~ N(0, 1/d): Marchenko–Pastur Spread
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <li>
                      The <strong>Marchenko–Pastur law</strong> governs random-matrix spectra: a square{' '}
                      <MathFormula tex="d \times d" /> Gaussian matrix with variance <MathFormula tex="1/d" />{' '}
                      does <em>not</em> cluster singular values at <MathFormula tex="1" />—they spread across{' '}
                      <MathFormula tex="[0, 2]" /> (quarter-circle law)!
                    </li>
                    <li>
                      Multiplying <MathFormula tex="L" /> independent matrices produces heavy-tailed log-normal variance:{' '}
                      <MathFormula tex="\mathrm{Var}(\|g_0\|^2) \sim \exp(c \cdot L / d)" /> (Hanin &amp; Nica 2020).
                    </li>
                    <li>
                      Consequence: narrow-deep plain MLPs (<MathFormula tex="L \ge d" />) fluctuate wildly across seeds!
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                    2. Orthogonal Init (WᵀW = I) &amp; Mean-Field Edge of Chaos
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <li>
                      An <strong>orthogonal matrix</strong> satisfies <MathFormula tex="W^T W = I" /> (preserving all
                      lengths and angles). Drawing <MathFormula tex="W_\ell" /> from Haar-orthogonal matrices (QR
                      decomposition of Gaussian) pins every singular value to <MathFormula tex="\sigma_i(W_\ell) = 1" />.
                    </li>
                    <li>
                      In deep linear nets, orthogonal init achieves <strong>exact dynamical isometry</strong> at any
                      depth <MathFormula tex="L" />, training exponentially faster than Gaussian init (Saxe et al. 2014).
                    </li>
                    <li>
                      With ReLU, orthogonal matrices scaled by <MathFormula tex="\sqrt{2}" /> reduce finite-width
                      variance fluctuations significantly compared to i.i.d. Gaussian weights.
                    </li>
                  </ul>
                </div>
              </div>

              <Callout kind="research" title="Aspect Ratio Invariant: Depth-to-Width Ratio (L / d)">
                Hanin &amp; Nica (2020, <em>Communications in Mathematical Physics</em>) proved that ReLU gradient
                variance grows as <MathFormula tex="\exp(\frac{5}{2} L / d)" /> even under exact Kaiming He
                initialization! Keeping depth-to-width ratio <MathFormula tex="L/d \ll 1" /> (plus residual skips) is
                essential for predictable gradient scale across random seeds.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is a surprising fact that trips up many practitioners: even when you initialize every matrix with
                the exact textbook variance <MathFormula tex="1/d" />, random Gaussian matrices do <em>not</em> have
                all singular values equal to <MathFormula tex="1" />. By the <strong>Marchenko–Pastur</strong> random-matrix
                law (its square-matrix special case is the quarter-circle law), singular values spread all the way from{' '}
                <MathFormula tex="0" /> to <MathFormula tex="2" />. Multiplying <MathFormula tex="L" /> such matrices
                makes the variance of your gradient grow exponentially in the aspect ratio <MathFormula tex="L/d" />.
              </p>
              <p>
                Compare the two cards directly. An <strong>orthogonal matrix</strong> (<MathFormula tex="W^T W = I" />)
                completely eliminates that random spread by pinning every singular value to <MathFormula tex="1" /> via
                QR decomposition. And in production LLMs, architecture shapes help too: Llama-3-70B uses depth{' '}
                <MathFormula tex="L = 80" /> and width <MathFormula tex="d_{\text{model}} = 8192" />, keeping{' '}
                <MathFormula tex="L / d \approx 0.01 \ll 1" /> so gradients stay tightly concentrated across seeds.
              </p>
            </>
          ),
          terms: ['Orthogonal Initialization'],
          references: [
            {
              label: 'Products of Many Large Random Matrices and Gradients in Deep Neural Networks',
              authors: 'Hanin, B., & Nica, M.',
              venue: 'Communications in Mathematical Physics, 376, pp. 287–322',
              year: 2020,
            },
          ],
        },
        {
          id: 'check-jacobian-spectral-product',
          title: 'Diagnostic Check: Jacobian Singular Values & Activation Attenuation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          fragments: 0,
          takeaway:
            'Every layer Jacobian factors as D_ℓ W_ℓ; sub-unit activation derivatives or uncompensated ReLU half-masking multiply exponentially over depth, whereas orthogonal/isometric Jacobians preserve singular values near 1.',
          visual: (
            <CheckQuestion
              scenario="An engineer builds a 32-layer plain MLP (no skip connections, no LayerNorm) using Sigmoid activations and initializes weights orthogonally with W_ℓᵀ W_ℓ = I (so σ_i(W_ℓ) = 1.0 for every singular value)."
              prompt="Will orthogonal initialization prevent vanishing gradients in this 32-layer Sigmoid MLP?"
              options={[
                {
                  id: 'a',
                  label: 'Yes — orthogonal weights guarantee σ_i(∏ J_ℓ) = 1.0 regardless of activation',
                },
                {
                  id: 'b',
                  label: 'Yes — Sigmoid rescales small gradients back toward 1.0 at every hidden layer',
                },
                {
                  id: 'c',
                  label: 'No — D_ℓ = diag(σ′(z_ℓ)) satisfies ||D_ℓ||₂ ≤ 0.25, shrinking ||g₀||₂ by 0.25³²',
                },
                {
                  id: 'd',
                  label: 'No — orthogonal matrices cause gradients to explode exponentially with depth',
                },
              ]}
              correctId="c"
              explanation="The full layer Jacobian is J_ℓ = D_ℓ W_ℓ, not W_ℓ alone. Even when every singular value of W_ℓ is 1.0, Sigmoid satisfies σ′(z) ≤ 0.25 everywhere, so ||J_ℓ||₂ ≤ 0.25 · 1.0 = 0.25. Across 32 layers, gradients shrink by at least 0.25³² ≈ 5.4×10⁻¹⁹."
            />
          ),
          notes: (
            <>
              <p>
                Always factor <em>both</em> pieces of <MathFormula tex="J_\ell = D_\ell W_\ell" /> when diagnosing
                gradient propagation: orthogonal <MathFormula tex="W_\ell" /> fixes the weight spectrum, but cannot
                override an activation whose derivative ceiling <MathFormula tex="\|D_\ell\|_2" /> is strictly less
                than <MathFormula tex="1" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'variance-preserving-initialization-mup',
      number: '2.1.3',
      title: 'Variance-Preserving Initialization: Xavier, Kaiming He & μP Scaling',
      depth: 'internals',
      summary:
        'Derive Glorot/Xavier and Kaiming/He initializations from forward/backward second moments, scale residual output projections by 1/√(2L), introduce μP width transfer, and audit empirical variance in PyTorch.',
      prerequisites: ['Section 2.1.2 (Jacobian Spectra)', 'Expectation & Variance of sums of independent variables'],
      terms: [
        'Xavier / Glorot Initialization',
        'Kaiming / He Initialization',
        'Maximal Update Parametrization (μP)',
        'Residual Output Scaling',
      ],
      slides: [
        {
          id: 'xavier-glorot-variance-derivation',
          title: 'Deriving Xavier / Glorot Initialization (2010)',
          subtitle: 'Stage 2 · Balancing forward activation variance and backward gradient variance',
          tag: 'Derivation · Section 2.1.3',
          fragments: 0,
          takeaway:
            'Preserving forward variance requires Var(W) = 1/n_in while preserving backward gradient variance requires Var(W) = 1/n_out; Xavier compromises with the harmonic mean Var(W) = 2/(n_in + n_out).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ fontSize: '0.78rem', padding: '0.5rem 0.8rem', background: 'var(--bg-subtle)' }}>
                <strong>Key Terms:</strong> <code className="mono">fan_in</code> (<MathFormula tex="n_{\text{in}}" />) is
                the number of incoming features summed to produce one neuron; <code className="mono">fan_out</code> (
                <MathFormula tex="n_{\text{out}}" />) is the number of outgoing neurons feeding gradients back to it.
              </div>
              <Derivation
                title="Xavier / Glorot Variance-Preservation Derivation (Linear Regime φ′(0)=1)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Independent Zero-Mean Forward Sum',
                    tex: String.raw`z_j = \sum_{i=1}^{n_{\text{in}}} W_{ji} x_i, \qquad \mathbb{E}[W_{ji}] = \mathbb{E}[x_i] = 0`,
                    note: 'Assume W_{ji} and x_i are independent across i and across weights/inputs at initialization.',
                  },
                  {
                    label: 'Forward Activation Variance Preservation',
                    tex: String.raw`\mathrm{Var}(z_j) = \sum_{i=1}^{n_{\text{in}}} \mathrm{Var}(W_{ji})\mathrm{Var}(x_i) = n_{\text{in}}\mathrm{Var}(W)\mathrm{Var}(x) \implies \mathrm{Var}(W) = \frac{1}{n_{\text{in}}}`,
                    note: 'Setting Var(W) = 1 / n_in keeps Var(z_j) = Var(x) across layers in the linear regime.',
                  },
                  {
                    label: 'Backward Gradient Variance Preservation',
                    tex: String.raw`\frac{\partial L}{\partial x_i} = \sum_{j=1}^{n_{\text{out}}} W_{ji} \frac{\partial L}{\partial z_j} \implies \mathrm{Var}\!\left(\frac{\partial L}{\partial x_i}\right) = n_{\text{out}}\mathrm{Var}(W)\mathrm{Var}\!\left(\frac{\partial L}{\partial z}\right) \implies \mathrm{Var}(W) = \frac{1}{n_{\text{out}}}`,
                    note: 'Transpose Wᵀ sums over n_out downstream neurons, imposing the dual constraint Var(W) = 1 / n_out.',
                  },
                  {
                    label: 'Harmonic Compromise (Glorot & Bengio 2010)',
                    tex: String.raw`\mathrm{Var}_{\text{Xavier}}(W) = \frac{2}{n_{\text{in}} + n_{\text{out}}}, \qquad W_{ji} \sim \mathcal{U}\!\left[-\sqrt{\frac{6}{n_{\text{in}} + n_{\text{out}}}},\, +\sqrt{\frac{6}{n_{\text{in}} + n_{\text{out}}}}\right]`,
                    note: 'Since Var(U[-a, a]) = a²/3, setting a²/3 = 2/(n_in + n_out) gives exact Uniform boundary √(6/(n_in + n_out)).',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four steps carefully—this is one of the cleanest derivations in deep learning. Step 1
                writes one neuron&apos;s pre-activation as a sum of <MathFormula tex="n_{\text{in}}" /> independent
                products. Because variances of independent zero-mean variables add, Step 2 shows the output variance
                multiplies by <MathFormula tex="n_{\text{in}} \mathrm{Var}(W)" />; setting that multiplier to{' '}
                <MathFormula tex="1" /> gives the forward rule <MathFormula tex="\mathrm{Var}(W) = 1/n_{\text{in}}" />.
              </p>
              <p>
                Step 3 runs the exact same math in reverse! Pulling gradients through <MathFormula tex="W^T" /> sums{' '}
                <MathFormula tex="n_{\text{out}}" /> downstream terms, demanding{' '}
                <MathFormula tex="\mathrm{Var}(W) = 1/n_{\text{out}}" />. When a layer is rectangular (
                <MathFormula tex="n_{\text{in}} \neq n_{\text{out}}" />), you cannot satisfy both equations at once, so
                Step 4 takes their harmonic average <MathFormula tex="2/(n_{\text{in}} + n_{\text{out}})" />—and note
                where the famous <MathFormula tex="\sqrt{6}" /> comes from in PyTorch&apos;s{' '}
                <code className="mono">xavier_uniform_</code>: a uniform distribution on{' '}
                <MathFormula tex="[-a, a]" /> has variance <MathFormula tex="a^2/3" />. For hugely rectangular layers
                like a vocabulary head (<MathFormula tex="512 \to 100{,}000" />), that compromise pleases neither
                direction, so teams set explicit stds instead.
              </p>
            </>
          ),
          terms: ['Xavier / Glorot Initialization'],
          references: [
            {
              label: 'Understanding the difficulty of training deep feedforward neural networks',
              authors: 'Glorot, X., & Bengio, Y.',
              venue: 'AISTATS, pp. 249–256',
              year: 2010,
            },
          ],
        },
        {
          id: 'kaiming-he-relu-gain-correction',
          title: 'Kaiming / He Initialization (2015) & Non-Linear Gain Factors',
          subtitle: 'Stage 2/3 · Accounting for ReLU’s asymmetric 50% energy attenuation',
          tag: 'Derivation · Section 2.1.3',
          fragments: 2,
          takeaway:
            'Because ReLU sets negative pre-activations to zero, E[ReLU(z)²] = ½ Var(z), requiring Var(W) = 2 / n_in (gain √2) to keep activation variance constant across arbitrary depth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Kaiming / He Second-Moment Derivation for ReLU"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Symmetric Pre-Activation Distribution',
                    tex: String.raw`x_\ell = \mathrm{ReLU}(z_{\ell-1}), \qquad z_{\ell-1} \text{ symmetric around } 0`,
                    note: 'Because W_{\ell-1} is symmetric zero-mean, z_{\ell-1} has zero mean and equal probability mass on z > 0 and z < 0.',
                  },
                  {
                    label: 'Half Second-Moment Energy Loss',
                    tex: String.raw`\mathbb{E}[x_\ell^2] = \int_0^\infty z^2 p(z)\,dz = \frac{1}{2}\mathbb{E}[z_{\ell-1}^2] = \frac{1}{2}\mathrm{Var}(z_{\ell-1})`,
                    note: 'Note: E[x_ℓ] > 0 (ReLU shifts mean positive!), so we track second moment E[x_ℓ²] directly.',
                  },
                  {
                    label: 'Kaiming He Variance Condition',
                    tex: String.raw`\mathrm{Var}(z_\ell) = n_{\text{in}}\mathrm{Var}(W_\ell)\,\mathbb{E}[x_\ell^2] = \frac{1}{2} n_{\text{in}}\mathrm{Var}(W_\ell)\mathrm{Var}(z_{\ell-1}) \implies \mathrm{Var}(W_\ell) = \frac{2}{n_{\text{in}}}`,
                    note: 'Setting std(W) = √(2 / n_in) gives exact unit multiplier 1.0 per layer. Backward mode symmetrically uses 2 / n_out.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <InitSchemesGainSvg />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ fontSize: '0.8rem', padding: '0.65rem 0.9rem' }}>
                  <strong>General Activation Gain Rule:</strong>{' '}
                  <MathFormula tex="\mathrm{std}(W) = \frac{g}{\sqrt{n_{\text{in}}}}" /> where{' '}
                  <MathFormula tex="g = 1" /> (Linear/Tanh near 0), <MathFormula tex="g = \sqrt{2}" /> (ReLU),{' '}
                  <MathFormula tex="g = \sqrt{\frac{2}{1 + \alpha^2}}" /> (LeakyReLU slope <MathFormula tex="\alpha" />),
                  and <MathFormula tex="g \approx 1.7\text{–}1.8" /> (GELU/SiLU empirical unit-variance match).
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the three derivation steps to see why ReLU breaks Xavier&apos;s linear assumption. Because zero-mean
                weights produce a symmetric pre-activation distribution <MathFormula tex="z_{\ell-1}" />, ReLU leaves
                positive values untouched and flattens all negative values to zero—literally throwing away half of the
                second-moment energy (<MathFormula tex="\mathbb{E}[x_\ell^2] = \frac{1}{2}\mathrm{Var}(z_{\ell-1})" />).
                Notice we track <MathFormula tex="\mathbb{E}[x_\ell^2]" /> rather than variance alone because ReLU
                shifts the mean above zero.
              </p>
              <p>
                Step 3 plugs that factor of <MathFormula tex="\frac{1}{2}" /> straight back into the forward variance
                sum, giving the famous Kaiming He condition <MathFormula tex="\mathrm{Var}(W_\ell) = 2/n_{\text{in}}" />
                —a gain factor of <MathFormula tex="g = \sqrt{2}" /> in the middle green card of the summary figure. A
                subtle bonus from He et al. (2015): you do not have to compromise between{' '}
                <code className="mono">fan_in</code> and <code className="mono">fan_out</code> like Xavier did. Along
                a chain <MathFormula tex="n_0 \to n_1 \to \dots \to n_L" />, the ratios{' '}
                <MathFormula tex="n_\ell / n_{\ell-1}" /> telescope to the constant <MathFormula tex="n_L / n_0" />,
                independent of depth <MathFormula tex="L" />.
              </p>
            </>
          ),
          terms: ['Kaiming / He Initialization'],
          references: [
            {
              label: 'Delving Deep into Rectifiers: Surpassing Human-Level Performance on ImageNet Classification',
              authors: 'He, K., Zhang, X., Ren, S., & Sun, J.',
              venue: 'ICCV, pp. 1026–1034',
              year: 2015,
            },
          ],
        },
        {
          id: 'residual-scaling-and-mup-width-transfer',
          title: 'Depth Scaling (1/√2N) & Maximal Update Parametrization (μP)',
          subtitle: 'Stage 4/5 · Preventing residual variance blow-up and enabling zero-shot width HP transfer',
          tag: 'Frontier Scaling · Section 2.1.3',
          fragments: 0,
          takeaway:
            'Scaling residual output projections by 1/√(2N) keeps forward stream variance O(1) across N blocks, while μP scales weight variance and learning rate with width d so optimal hyperparameters transfer from small proxies to 10B+ models.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Depth Residual Scaling (GPT-2 / Fixup): 1 / √(2N)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In an <MathFormula tex="N" />-block Transformer (<MathFormula tex="2N" /> residual additions: Attention
                    + FFN), unscaled branches satisfy:
                  </p>
                  <MathFormula
                    display
                    tex={String.raw`\mathrm{Var}(x_N) = \mathrm{Var}(x_0) + \sum_{k=1}^{2N}\mathrm{Var}(F_k) = (1 + 2N)\,\sigma_0^2`}
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Scaling each block&apos;s output projection (<code className="mono">W_O</code>,{' '}
                    <code className="mono">W_down</code>) by <MathFormula tex="1/\sqrt{2N}" /> keeps{' '}
                    <MathFormula tex="\mathrm{Var}(x_N) = 2\sigma_0^2 = \Theta(1)" /> independent of depth!
                  </p>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    2. Maximal Update Parametrization (μP, Yang et al. 2022)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Under Standard Parametrization (SP, <MathFormula tex="\mathrm{std}=1/\sqrt{d}" /> and fixed AdamW
                    LR <MathFormula tex="\eta" />), widening a model (<MathFormula tex="d: 256 \to 4096" />) shifts
                    optimal LR downward because hidden updates scale inconsistently across layer types:
                  </p>
                  <div className="kv-list mono" style={{ fontSize: '0.76rem' }}>
                    <div className="kv-row"><span>Input / Embed W_in</span><strong>init Θ(1), Adam LR Θ(1)</strong></div>
                    <div className="kv-row"><span>Hidden W_hid (d×d)</span><strong>init Θ(1/√d), Adam LR Θ(1/d)</strong></div>
                    <div className="kv-row"><span>Output Unembed W_out</span><strong>init Θ(1/d), Adam LR Θ(1/d)</strong></div>
                  </div>
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.78rem', color: 'var(--purple)' }}>
                    Result: every layer&apos;s feature update <MathFormula tex="\|\Delta h_\ell\|_2 / \sqrt{d} = \Theta(1)" />{' '}
                    as <MathFormula tex="d \to \infty" />, enabling exact zero-shot LR &amp; init transfer!
                  </p>
                </div>
              </div>

              <Callout kind="production" title="Why Frontier Labs Tune on 50M–300M Proxies via μP">
                Instead of grid-searching learning rate and init scale directly on a 70B run, teams parametrize in{' '}
                <strong>μP</strong> (or CompleteP for depth+width), sweep hyperparameters cheaply at{' '}
                <MathFormula tex="d=256" />, and transfer the exact optimal LR directly to{' '}
                <MathFormula tex="d=8192" />.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two panels side by side: the left panel solves <strong>depth</strong> scaling, while the
                right panel solves <strong>width</strong> scaling. On the left, every Transformer block adds two
                branches (Attention and FFN) onto the residual stream, giving <MathFormula tex="2N" /> additions. If
                every branch starts with variance <MathFormula tex="\sigma_0^2" />, the total variance grows linearly as{' '}
                <MathFormula tex="(1 + 2N)\sigma_0^2" />. Multiplying each branch&apos;s output projection by{' '}
                <MathFormula tex="1/\sqrt{2N}" /> cuts its variance by <MathFormula tex="1/(2N)" />, pinning total
                variance at <MathFormula tex="2\sigma_0^2" /> whether you train 12 layers or 120!
              </p>
              <p>
                On the right, <strong>μP</strong> (Maximal Update Parametrization) answers a crucial question for AdamW:
                when you widen a model from <MathFormula tex="d = 256" /> to <MathFormula tex="d = 4096" />, why does
                the best learning rate shrink? Because Adam normalizes every entry of <MathFormula tex="\Delta W" /> to
                roughly <MathFormula tex="\pm \eta" />. Multiplying a width-<MathFormula tex="d" /> input vector by a{' '}
                <MathFormula tex="d \times d" /> matrix whose entries all align with it shifts every output coordinate by{' '}
                <MathFormula tex="\Theta(d \cdot \eta)" />! Setting hidden-layer LR to{' '}
                <MathFormula tex="\Theta(1/d)" /> keeps feature updates <MathFormula tex="\Theta(1)" /> at every width,
                letting you tune on a tiny proxy model and transfer hyperparameters directly to a 70B run.
              </p>
            </>
          ),
          terms: ['Residual Output Scaling', 'Maximal Update Parametrization (μP)'],
          references: [
            {
              label: 'Tensor Programs V: Tuning Large Neural Networks via Zero-Shot Hyperparameter Transfer',
              authors: 'Yang, G., Hu, E. J., Babuschkin, I., Sidor, S., Liu, X., Farhi, D., Ryder, N., Pachocki, J., Chen, W., & Gao, J.',
              venue: 'arXiv:2203.03466',
              year: 2022,
            },
          ],
        },
        {
          id: 'pytorch-variance-audit-walkthrough',
          title: 'Production Audit: Verifying Layer-Wise Forward & Backward Stds in PyTorch',
          subtitle: 'Stage 6 · Catching silent init bugs before burning GPU-hours',
          tag: 'Production · Section 2.1.3',
          fragments: 0,
          takeaway:
            'A 25-line synthetic batch forward/backward audit catches 10×–1000× activation or gradient collapse across depth before launching multi-day pre-training.',
          visual: (
            <CodeWalkthrough
              title="Layer-Wise Activation & Gradient Std Audit Script"
              filename="audit_init_variance.py"
              language="python"
              code={INIT_AUDIT_CODE}
              steps={[
                {
                  title: 'Compare Init Regimes Across Depth',
                  lines: [4, 5, 6, 7, 8, 9, 10, 11, 12],
                  tag: 'Init Modes',
                  explanation:
                    'Sweeps three regimes over 24 ReLU layers: Xavier (std = √(1/d)), Kaiming He (std = √(2/d)), and 1/√(2L) residual-scaled output projections.',
                },
                {
                  title: 'Retain Intermediate Activation Gradients',
                  lines: [14, 15, 16, 17, 18, 19],
                  tag: 'Hooks',
                  explanation:
                    'Calling h.retain_grad() on non-leaf activations lets us inspect exact backward gradient std ||∂L/∂h_ℓ|| at layers 1, 12, and 24 without custom hooks.',
                },
                {
                  title: 'Inspect Forward & Backward Decay Ratio',
                  lines: [21, 22, 23, 24, 25],
                  tag: 'Diagnostics',
                  explanation:
                    'Healthy plain He init prints fwd_stds ≈ [1.0, 1.0, 1.0] and flat bwd_stds, whereas Xavier drops fwd_stds from 0.71 down to ~0.0002 by layer 24.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Think of this 25-line script as a smoke test you should run before spending a single dollar on a
                multi-day training cluster. First, the loop builds 24 bias-free ReLU layers and lets you toggle among
                three init modes: <code className="mono">xavier</code>, <code className="mono">kaiming</code>, and{' '}
                <code className="mono">residual_scaled</code>. Second, notice the crucial PyTorch call{' '}
                <code className="mono">h.retain_grad()</code> inside the forward loop: by default, PyTorch frees
                gradients of intermediate (non-leaf) activations to save memory, so retaining them lets us measure exact
                backward gradient standard deviations at the start, middle, and end of the stack.
              </p>
              <p>
                Finally, look at the printed triplets <code className="mono">(acts[0], acts[11], acts[-1])</code>.
                Under healthy Kaiming He init, forward stds stay roughly flat near <MathFormula tex="1.0" /> across all
                24 layers. Under Xavier, you will immediately spot activations collapsing from <MathFormula tex="0.71" />{' '}
                down to roughly <MathFormula tex="0.0002" />—catching a silent bug in one second of CPU time instead of
                discovering flat loss curves hours into GPU pre-training.
              </p>
            </>
          ),
        },
        {
          id: 'check-xavier-he-and-residual-scaling',
          title: 'Diagnostic Check: Variance Preservation & Residual Output Scaling',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.3',
          fragments: 0,
          takeaway:
            'Kaiming He corrects ReLU’s 50% second-moment loss with factor √2, while GPT-2 / Fixup residual scaling divides output projections by √(2N) to prevent O(N) stream variance accumulation.',
          visual: (
            <CheckQuestion
              scenario="A Transformer language model has N = 32 blocks (each containing 1 Attention sublayer and 1 FFN sublayer = 64 residual additions) with hidden width d = 1024 and NO LayerNorm/RMSNorm."
              prompt="Which initialization preserves O(1) variance at the final hidden state x_32 without normalization?"
              options={[
                {
                  id: 'a',
                  label: 'Use std = 1/√d on QKV/FFN-in and scale each output projection by 1/√(2N) = 1/8',
                  detail: 'Each of the 64 additions contributes variance 1/64, keeping total stream variance ≈ 2.0',
                },
                {
                  id: 'b',
                  label: 'Use std = 1/√d on QKV/FFN-in and scale output projections up by √(2N) = 8',
                  detail: 'Causes residual variance to explode exponentially across blocks',
                },
                {
                  id: 'c',
                  label: 'Use standard Xavier std = √(2/(d+d)) on all layers including output projections',
                  detail: 'Unscaled residual additions accumulate Var(x_32) ≈ 65 · σ₀²',
                },
                {
                  id: 'd',
                  label: 'Initialize input projections with std = 1/√d and set all output projections to I',
                  detail: 'Adds x + x repeatedly, blowing up norm as 2^N',
                },
              ]}
              correctId="a"
              explanation="With 2N = 64 independent residual branches of unit variance, summing them onto x₀ gives Var(x_32) = 1 + 64 = 65. Scaling each output projection by 1/√(2N) = 1/√64 = 1/8 scales branch variance by 1/64, so 64 × (1/64) = 1 and total variance stays 1 + 1 = 2.0 regardless of depth N."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the math works: scaling the output projection by <MathFormula tex="1/\sqrt{2N}" />{' '}
                multiplies its variance by <MathFormula tex="1/(2N)" />, turning <MathFormula tex="2N" /> summed
                contributions into a constant <MathFormula tex="O(1)" /> total!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
