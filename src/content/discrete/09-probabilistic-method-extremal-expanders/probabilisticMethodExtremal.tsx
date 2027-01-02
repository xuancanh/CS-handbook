import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function ProbabilisticPrimerSvg() {
  const vocab = [
    { sym: 'Pr[A]', desc: 'Probability of event A (share of outcomes in [0, 1])', color: 'var(--accent)' },
    { sym: '𝔼[X]', desc: 'Expected value — weighted average of random number X', color: 'var(--accent)' },
    { sym: '𝟏_A', desc: 'Indicator: 1 if A happens, 0 if not  ⇒  𝔼[𝟏_A] = Pr[A]', color: 'var(--teal)' },
    { sym: '𝔼[X+Y]', desc: '= 𝔼[X]+𝔼[Y] ALWAYS (no independence needed!)', color: 'var(--ok)' },
    { sym: 'Markov', desc: 'If X ≥ 0: Pr[X ≥ a] ≤ 𝔼[X]/a  (so 𝔼[X]<1 ⇒ Pr[X=0]>0)', color: 'var(--ok)' },
    { sym: 'Union', desc: 'Pr[⋃ Aᵢ] ≤ Σ Pr[Aᵢ]  (add failure odds, ignores overlap)', color: 'var(--warn)' },
    { sym: 'Var(X)', desc: 'Spread 𝔼[(X−μ)²]; Chebyshev: Pr[|X−μ|≥t] ≤ Var/t²', color: 'var(--purple)' },
    { sym: 'Kᵣ / Ind', desc: 'Clique Kᵣ: all pairs linked · Ind. set: zero edges inside', color: 'var(--teal)' },
  ];

  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English vocabulary primer for the Probabilistic Method covering probability, expected value, indicators, linearity, Markov, union bound, variance, cliques, independent sets, and Ramsey numbers with K3 and K5 examples"
    >
      {/* Left: Symbol & Tool Primer */}
      <rect x="12" y="10" width="468" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="33" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Plain-English Probability &amp; Graph Primer
      </text>
      <text x="26" y="49" fontSize="9.2" fill="var(--text-muted)">
        Read these 8 shorthand cards aloud before tackling the proofs
      </text>

      {vocab.map((item, idx) => {
        const y = 60 + idx * 23.5;
        return (
          <g key={item.sym}>
            <rect x="24" y={y} width="74" height="19.5" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text
              x="61"
              y={y + 13.5}
              textAnchor="middle"
              fontSize="9.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={item.color}
            >
              {item.sym}
            </text>
            <text x="108" y={y + 13.5} fontSize="9.5" fill="var(--text-secondary)">
              {item.desc}
            </text>
          </g>
        );
      })}

      {/* Right Top: Tiny K3 cut example */}
      <rect x="494" y="10" width="314" height="114" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="510" y="31" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        Tiny Example 1: Triangle K₃ Cut (m = 3)
      </text>
      {/* K3 triangle */}
      <line x1="548" y1="54" x2="518" y2="104" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="548" y1="54" x2="578" y2="104" stroke="var(--ok)" strokeWidth="2.2" />
      <line x1="518" y1="104" x2="578" y2="104" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="3 3" />
      <circle cx="548" cy="54" r="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="548" y="57.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">L</text>
      <circle cx="518" cy="104" r="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="518" y="107.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">R</text>
      <circle cx="578" cy="104" r="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="578" y="107.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">R</text>

      <text x="602" y="58" fontSize="9" fill="var(--text-secondary)">
        8 coin-flip splits of {`{1,2,3}`}:
      </text>
      <text x="602" y="74" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • 2 splits cut 0 edges
      </text>
      <text x="602" y="89" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        • 6 splits cut 2 edges
      </text>
      <text x="602" y="107" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Avg = 12/8 = 1.5 ⇒ ∃ cut ≥ 2!
      </text>

      {/* Right Bottom: Tiny Ramsey R(3,3) K5 vs K6 example */}
      <rect x="494" y="136" width="314" height="118" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="510" y="157" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Tiny Example 2: Ramsey Number R(3, 3) = 6
      </text>
      <text x="510" y="172" fontSize="8.6" fill="var(--text-secondary)">
        R(k,k) = smallest n forcing a 1-color Kₖ in every Red/Blue Kₙ
      </text>

      {/* K5 pentagon (Red) + inner star (Blue) */}
      {[0, 1, 2, 3, 4].map((i) => {
        const a1 = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const a2 = -Math.PI / 2 + (((i + 1) % 5) * 2 * Math.PI) / 5;
        const a3 = -Math.PI / 2 + (((i + 2) % 5) * 2 * Math.PI) / 5;
        const cx = 548;
        const cy = 214;
        const r = 27;
        return (
          <g key={`k5-${i}`}>
            <line
              x1={cx + r * Math.cos(a1)}
              y1={cy + r * Math.sin(a1)}
              x2={cx + r * Math.cos(a2)}
              y2={cy + r * Math.sin(a2)}
              stroke="var(--danger)"
              strokeWidth="1.9"
            />
            <line
              x1={cx + r * Math.cos(a1)}
              y1={cy + r * Math.sin(a1)}
              x2={cx + r * Math.cos(a3)}
              y2={cy + r * Math.sin(a3)}
              stroke="var(--accent)"
              strokeWidth="1.4"
            />
          </g>
        );
      })}
      {[0, 1, 2, 3, 4].map((i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        return (
          <circle
            key={`k5v-${i}`}
            cx={548 + 27 * Math.cos(a)}
            cy={214 + 27 * Math.sin(a)}
            r="4.2"
            fill="var(--bg-elevated)"
            stroke="var(--text)"
            strokeWidth="1.4"
          />
        );
      })}

      <text x="596" y="196" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        K₅: 0 single-color K₃!
      </text>
      <text x="596" y="211" fontSize="8.5" fill="var(--text-secondary)">
        (outer 5-cycle Red, star Blue)
      </text>
      <text x="596" y="231" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        K₆: ALWAYS ≥ 1 mono K₃!
      </text>
      <text x="596" y="244" fontSize="8.4" fill="var(--text-muted)">
        So R(3, 3) = 6 (party problem)
      </text>
    </svg>
  );
}

function MaxCutCoinFlipSvg() {
  const nodes = [
    { id: 'A', x: 86, y: 74, coin: 'H → L', tone: 'accent' },
    { id: 'B', x: 226, y: 74, coin: 'T → R', tone: 'teal' },
    { id: 'C', x: 226, y: 158, coin: 'T → R', tone: 'teal' },
    { id: 'D', x: 86, y: 158, coin: 'H → L', tone: 'accent' },
  ];
  const edges = [
    { a: 0, b: 1, cut: true },
    { a: 1, b: 2, cut: false },
    { a: 2, b: 3, cut: true },
    { a: 3, b: 0, cut: false },
    { a: 0, b: 2, cut: true },
    { a: 1, b: 3, cut: true },
  ];

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="K4 coin-flip bipartition showing 4 cut edges and linearity of expectation E[Cut] = m/2 = 3"
    >
      {/* Left: Coin-flip graph */}
      <rect x="12" y="10" width="322" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        K₄ Random Coin-Flip Bipartition (m = 6)
      </text>

      <line x1="156" y1="44" x2="156" y2="188" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 3" />

      {edges.map((e, idx) => {
        const na = nodes[e.a];
        const nb = nodes[e.b];
        return (
          <line
            key={`k4-e-${idx}`}
            x1={na.x}
            y1={na.y}
            x2={nb.x}
            y2={nb.y}
            stroke={e.cut ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={e.cut ? 2.4 : 1.4}
            strokeDasharray={e.cut ? undefined : '3 3'}
          />
        );
      })}

      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="19" fill={`var(--${n.tone}-soft)`} stroke={`var(--${n.tone})`} strokeWidth="2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
          <text x={n.x} y={n.y < 110 ? n.y - 24 : n.y + 30} textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${n.tone})`}>
            {n.coin}
          </text>
        </g>
      ))}

      {/* Right: Expectation Bridge */}
      <rect x="348" y="10" width="460" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="364" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
        The Probabilistic Existence Principle (Averaging Argument)
      </text>

      <rect x="364" y="46" width="428" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="378" y="64" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Flip p = 1/2 coin per vertex: Pr[e ∈ Cut] = 2 · (1/2) · (1/2) = 1/2
      </text>
      <text x="378" y="81" fontSize="8.2" fill="var(--text-secondary)">
        X_e share vertices (NOT mutually independent)—linearity ignores dependence!
      </text>

      <rect x="364" y="100" width="428" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="378" y="118" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. 𝔼[Cut] = Σ_{'{e ∈ E}'} 𝔼[X_e] = m · (1/2) = 6/2 = 3.0
      </text>
      <text x="378" y="135" fontSize="8.6" fill="var(--text-secondary)">
        Average over all 2ⁿ partitions equals m/2; for K₄ shown, {`{A,D}|{B,C}`} cuts 4 edges!
      </text>

      <rect x="364" y="154" width="428" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="578" y="179" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        min(X) ≤ 𝔼[X] ≤ max(X)  ⇒  ∃ deterministic cut ≥ ⌈m/2⌉!
      </text>
    </svg>
  );
}

function AlterationCaroWeiSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-stage Alteration method: sample vertices with probability p, then delete one endpoint per surviving edge"
    >
      <rect x="12" y="10" width="252" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Stage 1: Random Sample S
      </text>
      <text x="26" y="52" fontSize="8.6" fill="var(--text-secondary)">
        Keep each vertex v ∈ V independently w.p. p.
      </text>
      <rect x="26" y="68" width="224" height="54" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="138" y="90" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        𝔼[|S|] = n · p
      </text>
      <text x="138" y="109" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Surviving edges: 𝔼[e(S)] = m · p²
      </text>
      <text x="138" y="152" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        S is NOT independent yet:
      </text>
      <text x="138" y="168" textAnchor="middle" fontSize="8.4" fill="var(--warn)">
        some internal edges survive!
      </text>

      <rect x="284" y="10" width="252" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="298" y="32" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Stage 2: Alter (Delete 1/Edge)
      </text>
      <text x="298" y="52" fontSize="8.6" fill="var(--text-secondary)">
        For every surviving edge in S, delete 1 endpoint.
      </text>
      <rect x="298" y="68" width="224" height="54" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="90" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |I| ≥ |S| − e(S)
      </text>
      <text x="410" y="109" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        𝔼[|I|] ≥ n·p − m·p²
      </text>
      <text x="410" y="150" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Best p* = n/(2m) = 1/d̄ gives:
      </text>
      <text x="410" y="168" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        α(G) ≥ n² / (4m)
      </text>

      <rect x="556" y="10" width="252" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="570" y="32" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Tighter: Caro–Wei Permute
      </text>
      <text x="570" y="52" fontSize="8.1" fill="var(--text-secondary)">
        Random order π of V; keep v iff first in N[v].
      </text>
      <rect x="570" y="68" width="224" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="682" y="90" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Pr[v ∈ I] = 1 / (deg(v) + 1)
      </text>
      <text x="682" y="109" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        α(G) ≥ Σ_{'{v∈V}'} 1 / (d_v + 1)
      </text>
      <text x="682" y="150" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Zero conflicts by construction!
      </text>
      <text x="682" y="168" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2× tighter: ≥ n / (d̄ + 1)
      </text>
    </svg>
  );
}

function DependencyGraphLllSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Union Bound failing at m*p > 1 versus Lovasz Local Lemma bounded dependency neighborhood"
    >
      <rect x="12" y="10" width="386" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Global Union Bound (Blind to Locality)
      </text>
      <text x="26" y="50" fontSize="8.8" fill="var(--text-secondary)">
        Adds all m bad probabilities regardless of independence:
      </text>

      {[0, 1, 2, 3].map((i) => {
        const x = 32 + i * 90;
        return (
          <g key={`ub-${i}`}>
            <rect x={x} y="66" width="76" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
            <text x={x + 38} y="87" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Pr[A_{i + 1}] = p
            </text>
          </g>
        );
      })}
      <text x="205" y="122" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Σᵢ₌₁ᵐ Pr[Aᵢ] = m · p  →  ∞  as m → ∞
      </text>
      <rect x="26" y="138" width="358" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="205" y="158" textAnchor="middle" fontSize="8.8" fill="var(--text)">
        As soon as m &gt; 1/p, Union Bound outputs ≥ 1 (useless!).
      </text>
      <text x="205" y="175" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Even when Aᵢ are 100% independent, Pr[⋂ ¬Aᵢ] = (1−p)ᵐ &gt; 0!
      </text>

      <rect x="412" y="10" width="396" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="428" y="32" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Lovász Local Lemma (Dependency Degree ≤ d)
      </text>
      <text x="428" y="50" fontSize="8.8" fill="var(--text-secondary)">
        Each Aᵢ is mutually independent of all V \ Γ(Aᵢ), where |Γ(Aᵢ)| ≤ d:
      </text>

      {/* Star dependency neighborhood */}
      <circle cx="520" cy="106" r="20" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="520" y="110" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Aᵢ
      </text>
      {[
        { x: 454, y: 74, lbl: 'Γ₁' },
        { x: 454, y: 138, lbl: 'Γ₂' },
        { x: 586, y: 106, lbl: 'Γ_d' },
      ].map((nb) => (
        <g key={nb.lbl}>
          <line x1="520" y1="106" x2={nb.x} y2={nb.y} stroke="var(--border-strong)" strokeWidth="1.5" />
          <circle cx={nb.x} cy={nb.y} r="15" fill="var(--teal-soft)" stroke="var(--teal)" />
          <text x={nb.x} y={nb.y + 3.5} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {nb.lbl}
          </text>
        </g>
      ))}

      <rect x="622" y="68" width="170" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="707" y="92" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        e · p · (d + 1) ≤ 1
      </text>
      <text x="707" y="112" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Zero dependence on m!
      </text>
      <text x="707" y="128" textAnchor="middle" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Pr[⋂ ¬Aᵢ] ≥ (1−1/(d+1))ᵐ
      </text>

      <text x="610" y="176" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Inductive conditioning: Pr[Aᵢ | ⋂_{'{j∈S}'} ¬Aⱼ] ≤ e · p · ... stays tiny!
      </text>
    </svg>
  );
}

export const probabilisticMethodExtremalTopic: Topic = {
  id: 'probabilistic-method-extremal-lll',
  number: '8.1',
  title: 'The Probabilistic Method, Extremal Bounds & Lovász Local Lemma',
  summary:
    'Prove deterministic existence without explicit constructions via Linearity of Expectation (Max-Cut m/2), First-Moment Ramsey lower bounds (R(k,k) > 2^{k/2}), Alteration & Turán’s extremal theorem, Second-Moment Chebyshev thresholds, Lovász Local Lemma (LLL), and derandomization via Conditional Expectations.',
  status: 'ready',
  sections: [
    {
      id: 'first-moment-max-cut-ramsey',
      number: '8.1.1',
      title: 'Existence Without Construction: Max-Cut & Ramsey R(k,k) > 2^{k/2}',
      depth: 'concept',
      summary:
        'Start from a plain-English vocabulary primer, then use probability as a deterministic counting engine: show every m-edge graph has a cut ≥ ⌈m/2⌉ via linearity of expectation without independence, and prove exponential Ramsey lower bounds R(k,k) > 2^{k/2} via Erdős’s 1947 first-moment method.',
      prerequisites: [
        'Chapter 4 (Binomial Coefficients, Counting & Pigeonhole Principle)',
        'Chapter 7 (Graph Cuts, Cliques & Bipartite Subgraphs)',
      ],
      terms: [
        'Probabilistic Method',
        'Linearity of Expectation',
        'Max-Cut m/2 Bound',
        'First-Moment Method',
        'Ramsey Number R(k, k)',
      ],
      slides: [
        {
          id: 'prob-method-everyday-primer',
          title: 'Proving a Needle Exists Without Pointing to It: Everyday Intuition & Primer',
          subtitle: 'Before flipping a single coin on a graph, meet the 8 plain-English tools that turn averages into guarantees',
          tag: 'Foundations · Zero-Jargon Start',
          fragments: 2,
          takeaway:
            'If a class averages 72%, at least one student scored ≥ 72%; if fewer than 100% of random tickets fail, at least one ticket wins. The Probabilistic Method turns simple averages into rock-solid existence proofs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ProbabilisticPrimerSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">1. The Haystack Intuition</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose someone asks: <em>&quot;Is there a needle in this haystack?&quot;</em> Normally you dig
                      until you hold the needle in your hand. The Probabilistic Method says: weigh a random handful, or
                      prove the odds of picking <em>all straw</em> are strictly below 100%. You still can&apos;t point to
                      the exact needle—yet its existence is now mathematically undeniable!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title">2. Two Everyday Existence Rules</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Averaging rule:</strong> If a random score <MathFormula tex="X" /> has average{' '}
                      <MathFormula tex="\mathbb{E}[X] = 72" />, at least one outcome scored <MathFormula tex="\ge 72" />{' '}
                      (not everyone can be below average!).{' '}
                      <strong>Non-zero odds rule:</strong> If <MathFormula tex="\Pr[\text{Bad}] < 1" />, then{' '}
                      <MathFormula tex="\Pr[\text{Good}] > 0" />, so at least one good object exists!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Zero Randomness in the Final Theorem">
                  Even though we invent coin flips as a proof scratchpad, the final conclusion is 100% deterministic:
                  &quot;there exists a concrete graph/coloring/partition with property P.&quot; Coin flips are just a
                  clever way to take an average over a giant finite collection of candidates!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to Module 8! The single biggest mental hurdle of the Probabilistic Method is realizing you are{' '}
                <em>not</em> building a randomized algorithm yet—you are using probability as a clever counting shortcut.
                Think of an exam with 100 students whose average score is 72%. Even without peeking at any individual
                paper, you know with 100% certainty that at least one student scored 72% or higher, and at least one
                scored 72% or lower. Nobody can be exclusively below the average.
              </p>
              <p>
                Scan the left card of the diagram from top to bottom as your pocket glossary for the entire chapter.{' '}
                <MathFormula tex="\Pr[A]" /> is simply the fraction of outcomes where event <MathFormula tex="A" />{' '}
                happens. <MathFormula tex="\mathbb{E}[X]" /> is the weighted average of a random number{' '}
                <MathFormula tex="X" />. An <strong>indicator</strong> <MathFormula tex="\mathbf{1}_A" /> is a tiny
                0-or-1 switch that turns on when <MathFormula tex="A" /> happens, so its average is just{' '}
                <MathFormula tex="\Pr[A]" />. <strong>Linearity of expectation</strong> is the chapter&apos;s superpower:
                the average of a sum <em>always</em> equals the sum of the averages, even when the pieces overlap and
                influence each other! Below it sit three bounding tools you will reuse everywhere:{' '}
                <strong>Markov&apos;s inequality</strong> (if a non-negative count averages less than 1, it must hit 0
                sometimes), the <strong>Union Bound</strong> (the chance that <em>any</em> bad event happens is at most
                the sum of their individual chances), and <strong>Variance / Chebyshev</strong> (measuring how widely{' '}
                <MathFormula tex="X" /> spreads around its average).
              </p>
              <p>
                Now glance at the two tiny concrete examples on the right. On triangle <MathFormula tex="K_3" /> (3
                vertices, 3 edges), flipping a fair coin for each vertex assigns it to side <code>L</code> or{' '}
                <code>R</code>. Out of all 8 possible splits, 2 put everyone on the same side (0 cut edges) and 6 split
                one vertex away from the other two (2 cut edges). The average is 12 / 8 = 1.5—and notice that since a cut
                is a whole number, an average of 1.5 immediately proves some split cuts at least 2 edges! Below it sits
                the famous party problem for <strong>Ramsey number</strong> <MathFormula tex="R(3,3) = 6" />: a{' '}
                <strong>clique</strong> <MathFormula tex="K_r" /> is a group where every pair is connected, and an{' '}
                <strong>independent set</strong> has zero edges inside it. Coloring the outer 5-cycle of{' '}
                <MathFormula tex="K_5" /> Red and the inner 5-pointed star Blue leaves <em>zero</em> single-color
                triangles—yet on <MathFormula tex="K_6" />, every Red/Blue coloring is forced to contain at least one.
                Next, let&apos;s watch linearity solve Max-Cut for <em>every</em> graph at once.
              </p>
            </>
          ),
          terms: ['Probabilistic Method', 'Linearity of Expectation', 'Ramsey Number R(k, k)'],
        },
        {
          id: 'prob-method-max-cut-coins',
          title: 'First-Principles Intuition: Proving Existence via Coin Flips (Max-Cut ≥ m/2)',
          subtitle: 'If a random construction achieves E[X] ≥ t, at least one concrete deterministic instance achieves X ≥ ⌈t⌉',
          tag: 'Concept · Section 8.1.1',
          fragments: 2,
          takeaway:
            'Linearity of expectation holds WITHOUT independence: flipping fair coins at vertices gives E[Cut] = m/2, proving every m-edge graph contains a bipartite subgraph with at least ⌈m/2⌉ edges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MaxCutCoinFlipSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">Pigeonhole of Expectation</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For any finite random variable <MathFormula tex="X" />,{' '}
                      <MathFormula tex="\min X \le \mathbb{E}[X] \le \max X" />. Therefore:
                      <br />• If <MathFormula tex="\mathbb{E}[X] \ge t" />, then{' '}
                      <MathFormula tex="\exists \omega: X(\omega) \ge \lceil t \rceil" /> (integer <MathFormula tex="X" />).
                      <br />• If <MathFormula tex="\Pr[\text{Bad}] < 1" />, then{' '}
                      <MathFormula tex="\Pr[\text{Good}] > 0 \implies \exists" /> a valid object!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title">Why Linearity Needs Zero Independence</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="X_e \in \{0,1\}" /> indicate whether edge <MathFormula tex="e=\{u,v\}" /> crosses{' '}
                      <MathFormula tex="(L, R)" />. Notice <MathFormula tex="X_{AB}" /> and <MathFormula tex="X_{AC}" /> are{' '}
                      <em>pairwise independent</em>, yet <MathFormula tex="X_{AB}, X_{BC}, X_{AC}" /> are NOT mutually
                      independent! Still, <MathFormula tex="\mathbb{E}[\sum X_e] = \sum \mathbb{E}[X_e] = \frac{m}{2}" />{' '}
                      holds identically!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Tightening Max-Cut with Balanced Partitions">
                  Flipping coins gives <MathFormula tex="\mathbb{E}[\text{Cut}] = m/2" />. Even better: choosing a uniformly
                  random bipartition of exact size <MathFormula tex="\lfloor n/2 \rfloor" /> vs.{' '}
                  <MathFormula tex="\lceil n/2 \rceil" /> boosts <MathFormula tex="\Pr[e \text{ cut}]" /> to{' '}
                  <MathFormula tex="\frac{\lfloor n/2 \rfloor \lceil n/2 \rceil}{\binom{n}{2}} > \frac{1}{2}" /> (for{' '}
                  <MathFormula tex="K_4" />: <MathFormula tex="4/6 = 2/3 \implies \mathbb{E} = 4" />!).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Paul Erdős popularized this trick for proving a structure exists without laboriously constructing one by
                hand. Here the problem is <strong>Max-Cut</strong>: given any graph with <MathFormula tex="m" /> edges,
                how big can we make the set of edges crossing between a left team <code>L</code> and a right team{' '}
                <code>R</code>? Finding the <em>exact</em> maximum cut is NP-hard, yet a 3-line coin-flip proof guarantees
                every graph has a cut of at least <MathFormula tex="\lceil m/2 \rceil" /> edges.
              </p>
              <p>
                Walk through the diagram on the left using the concrete 4-vertex complete graph <MathFormula tex="K_4" />{' '}
                (<MathFormula tex="m = 6" /> edges). Flip a fair coin for each vertex: Heads sends it to <code>L</code>{' '}
                (<code>A</code> and <code>D</code> here), Tails sends it to <code>R</code> (<code>B</code> and{' '}
                <code>C</code>). The 4 solid green edges cross the dashed divider, while the 2 dashed internal edges stay
                on one side. Now look at the three stacked boxes on the right. For any single edge{' '}
                <MathFormula tex="e = \{u, v\}" />, it crosses the cut if the two coins disagree: either{' '}
                <code>(H, T)</code> or <code>(T, H)</code>, each with probability <MathFormula tex="1/4" />, so{' '}
                <MathFormula tex="\Pr[e \in \text{Cut}] = 1/2" />.
              </p>
              <p>
                Pause on the subtle trap highlighted in the bottom-right panel: the edge indicators are <em>not</em>{' '}
                mutually independent! If edge <code>AB</code> is cut (different sides) and <code>BC</code> is cut
                (different sides), then <code>A</code> and <code>C</code> <em>must</em> share a side, forcing{' '}
                <code>AC</code> to be 0. That dependency would break products like{' '}
                <MathFormula tex="\Pr[A \cap B] = \Pr[A]\Pr[B]" />, yet <strong>linearity of expectation</strong> only
                sums each edge&apos;s own average: <MathFormula tex="\mathbb{E}[\text{Cut}] = m \cdot \frac{1}{2}" />.
                For <MathFormula tex="K_4" />, that gives 3.0—and averaging guarantees at least one partition achieves 3
                or more (in fact, our balanced 2-vs-2 split cuts 4). The green bottom bar shows the exact sharpening: if
                you force the two teams to be equal size, the odds any edge gets cut rise strictly above 1/2, pushing
                the guarantee for <MathFormula tex="K_4" /> straight to 4!
              </p>
            </>
          ),
          terms: ['Probabilistic Method', 'Linearity of Expectation', 'Max-Cut m/2 Bound'],
          references: [
            {
              label: 'The Probabilistic Method (4th ed., Ch. 1–2)',
              authors: 'Alon, N. & Spencer, J. H.',
              venue: 'Wiley',
              year: 2016,
            },
          ],
        },
        {
          id: 'first-moment-ramsey-lower-bound',
          title: 'First-Moment Method & Erdős’s Ramsey Lower Bound: R(k, k) > 2^{k/2}',
          subtitle: 'Proving exponential colorings exist despite decades of failure to construct them explicitly',
          tag: 'Concept · Section 8.1.1',
          fragments: 2,
          takeaway:
            'By Markov’s inequality Pr[X ≥ 1] ≤ E[X], showing E[# monochromatic Kₖ] < 1 for random 2-colorings of Kₙ immediately proves R(k, k) > ⌊2^{k/2}⌋ for all k ≥ 3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Erdős (1947) Proof: R(k, k) > 2^{k/2}"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Random Experiment',
                    tex: 'G = K_n,\\quad \\text{color each of } \\binom{n}{2} \\text{ edges Red or Blue i.i.d. w.p. } \\tfrac{1}{2}',
                    note: 'Small worked check: for k=3, R(3,3)=6 (K₅ pentagon has 0 monochromatic triangles; K₆ forces ≥1).',
                  },
                  {
                    label: '2. Bad-Event Count X',
                    tex: 'X = \\sum_{S \\subseteq V,\\, |S|=k} \\mathbf{1}_{\\{S \\text{ monochromatic}\\}},\\quad \\Pr[S \\text{ mono}] = 2 \\cdot 2^{-\\binom{k}{2}} = 2^{1 - \\binom{k}{2}}',
                    note: 'A k-subset has k(k−1)/2 edges; all Red gives 2^{-C(k,2)}, all Blue gives 2^{-C(k,2)}.',
                  },
                  {
                    label: '3. First-Moment Bound',
                    tex: '\\mathbb{E}[X] = \\binom{n}{k} 2^{1 - \\frac{k(k-1)}{2}} < \\frac{n^k}{k!} \\cdot \\frac{2}{2^{k(k-1)/2}}',
                    note: 'Apply Markov’s Inequality for non-negative integers: Pr[X ≥ 1] ≤ E[X]. If E[X] < 1, then Pr[X = 0] > 0!',
                  },
                  {
                    label: '4. Plug n = ⌊2^{k/2}⌋',
                    tex: '\\mathbb{E}[X] < \\frac{2^{k^2/2}}{k!} \\cdot \\frac{2}{2^{k^2/2 - k/2}} = \\frac{2^{1 + k/2}}{k!} < 1 \\quad (\\forall k \\ge 3)',
                    note: 'Check k=3: 2^{2.5}/6 = 5.66/6 < 1! Hence R(k, k) > ⌊2^{k/2}⌋ (tighter asymptotics give R(k,k) ≥ (1+o(1)) (k / e√2) 2^{k/2}).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="The Explicit Construction Paradox (1947 → 2026)">
                  When <MathFormula tex="k = 100" />, <MathFormula tex="\mathbb{E}[X] < 10^{-142}" />: virtually{' '}
                  <strong>100% of all random 2-colorings</strong> of <MathFormula tex="K_{2^{50}}" /> avoid monochromatic{' '}
                  <MathFormula tex="K_{100}" />! Yet finding a <em>deterministic polynomial-time formula</em> (like an
                  algebraic rule <MathFormula tex="f(u,v)" />) that achieves <MathFormula tex="2^{\Omega(k)}" /> remains
                  one of combinatorics’ deepest open problems—even Chattopadhyay–Zuckerman (STOC 2016) explicit two-source
                  extractors only reach <MathFormula tex="2^{(\log n)^c}" />!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="research" title="Upper Bound Breakthrough Context (Campos–Griffiths–Morris–Sahasrabudhe 2023)">
                  Upper bounds proved <MathFormula tex="R(k,k) \le \binom{2k-2}{k-1} \approx 4^k / \sqrt{\pi k}" /> since
                  1935 until 2023, when Campos, Griffiths, Morris, and Sahasrabudhe proved the first exponential
                  improvement <MathFormula tex="R(k, k) \le (4 - \varepsilon)^k" /> (<MathFormula tex="\varepsilon \approx 1/128" />)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                With Max-Cut we wanted to show a random score was <em>large</em>. Now we flip the lens to show a random
                bad-event count can hit <strong>zero</strong>! Recall the <strong>First-Moment Rule</strong>: whenever{' '}
                <MathFormula tex="X" /> counts bad things (so <MathFormula tex="X \in \{0, 1, 2, \dots\}" />), Markov&apos;s
                inequality says <MathFormula tex="\Pr[X \ge 1] \le \mathbb{E}[X]" />. Therefore, the moment you prove{' '}
                <MathFormula tex="\mathbb{E}[X] < 1" />, it is impossible for every outcome to have{' '}
                <MathFormula tex="X \ge 1" />—at least one outcome must have <MathFormula tex="X = 0" />.
              </p>
              <p>
                Click through the 4 derivation steps one at a time. In <strong>Step 1</strong>, take a complete graph{' '}
                <MathFormula tex="K_n" /> and paint each of its <MathFormula tex="\binom{n}{2}" /> edges independently
                Red or Blue with a fair coin (&quot;i.i.d.&quot; just means independent and identically distributed—every
                edge gets its own fresh fair coin). In <strong>Step 2</strong>, let <MathFormula tex="X" /> count how
                many groups of <MathFormula tex="k" /> vertices are <em>monochromatic</em> (every edge inside that group
                is the same color). Since <MathFormula tex="k" /> vertices have <MathFormula tex="\binom{k}{2}" /> edges,
                all-Red happens with odds <MathFormula tex="2^{-\binom{k}{2}}" /> and all-Blue adds another{' '}
                <MathFormula tex="2^{-\binom{k}{2}}" />, giving <MathFormula tex="2^{1 - \binom{k}{2}}" />.
              </p>
              <p>
                In <strong>Step 3</strong>, linearity of expectation sums over all <MathFormula tex="\binom{n}{k}" />{' '}
                choices of <MathFormula tex="k" /> vertices (again ignoring overlaps between cliques!) and uses the handy
                inequality <MathFormula tex="\binom{n}{k} < \frac{n^k}{k!}" />. In <strong>Step 4</strong>, watch the
                magic cancellation when we plug in <MathFormula tex="n = \lfloor 2^{k/2} \rfloor" />: the giant{' '}
                <MathFormula tex="2^{k^2/2}" /> in the numerator cancels the <MathFormula tex="2^{k^2/2}" /> in the
                denominator, leaving only <MathFormula tex="2^{1 + k/2} / k!" />. Plug in <MathFormula tex="k = 3" />:
                <MathFormula tex="2^{2.5} / 6 \approx 5.66 / 6 < 1" />, proving <MathFormula tex="R(3,3) > 2" /> (and
                for larger <MathFormula tex="k" />, the factorial <MathFormula tex="k!" /> crushes the exponential{' '}
                <MathFormula tex="2^{k/2}" /> completely). The paradox in the warning callout is why Erdős became famous
                for this: picking at random avoids monochromatic <MathFormula tex="K_{100}" /> practically 100% of the
                time—like finding hay in a haystack—yet mathematicians still cannot write down an explicit fast rule that
                matches it!
              </p>
            </>
          ),
          terms: ['First-Moment Method', 'Ramsey Number R(k, k)'],
          references: [
            {
              label: 'Some Remarks on the Theory of Graphs',
              authors: 'Erdős, P.',
              venue: 'Bull. Amer. Math. Soc. 53',
              year: 1947,
            },
            {
              label: 'An Exponential Improvement for Diagonal Ramsey',
              authors: 'Campos, M., Griffiths, S., Morris, R., & Sahasrabudhe, J.',
              venue: 'arXiv:2303.09521',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-first-moment-existence',
          title: 'Diagnostic Check: Linearity of Expectation & First-Moment Existence',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'Linearity of expectation requires zero independence, and E[X] < 1 for a non-negative integer X proves Pr[X = 0] > 0 via Markov.',
          visual: (
            <CheckQuestion
              scenario="A routing engineer models a 3-CNF constraint instance with m = 24 clauses over n = 50 variables, where every clause has exactly 3 distinct literals. Each variable is set True/False independently with probability 1/2."
              prompt="What does the First-Moment Method prove about the expected number of violated clauses E[X] and satisfiability?"
              options={[
                {
                  id: 'a',
                  label: 'Each clause fails w.p. 1/8, so E[X] = 24 × (1/8) = 3; wait—E[X] = 3 ≥ 1 cannot prove 0 violations, ONLY that ≥ 21 clauses can be satisfied simultaneously',
                  detail: 'E[Satisfied] = 24 × 7/8 = 21 ⇒ ∃ assignment satisfying ≥ 21 clauses! To guarantee ALL 24 clauses (X = 0), we would need m ≤ 7 (so E[X] = m/8 < 1) or bounded dependency (LLL)!',
                },
                {
                  id: 'b',
                  label: 'Because E[X] = 3 < 24, at least one assignment satisfies all 24 clauses simultaneously',
                  detail: 'Markov requires E[X] < 1 to guarantee Pr[X = 0] > 0; E[X] = 3 only guarantees X ≤ 3, not X = 0.',
                },
                {
                  id: 'c',
                  label: 'Linearity cannot be applied because clauses share variables and are dependent',
                  detail: 'Linearity of expectation E[Σ Xᵢ] = Σ E[Xᵢ] ALWAYS holds regardless of variable sharing!',
                },
                {
                  id: 'd',
                  label: 'Each clause fails w.p. 7/8, so E[X] = 21 violated clauses',
                  detail: 'A 3-literal OR clause is satisfied unless all 3 literals are False (1/2³ = 1/8 failure prob, 7/8 success prob).',
                },
              ]}
              correctId="a"
              explanation="Linearity holds even when clauses share variables: each 3-SAT clause fails w.p. 2⁻³ = 1/8, so E[violated] = 24/8 = 3 and E[satisfied] = 21. By the averaging argument, there MUST exist an assignment satisfying at least 21/24 clauses (Max-3-SAT 7/8 approximation!). However, E[X] = 3 is NOT < 1, so First-Moment alone cannot prove X = 0 (all 24 satisfied)—for that we need m < 8 or the Lovász Local Lemma!"
            />
          ),
          notes: (
            <p>
              Take a moment to appreciate how much mileage one 3-line expectation calculation just gave you: it simultaneously
              proves every 3-CNF formula has an assignment satisfying 7/8 of its clauses (matching Håstad&apos;s famous
              optimal approximation ratio) <em>and</em> pinpoints the exact wall (<MathFormula tex="\mathbb{E}[X] \ge 1" />)
              where the raw First-Moment Method runs out of steam and needs the Lovász Local Lemma.
            </p>
          ),
        },
      ],
    },
    {
      id: 'alteration-second-moment-turan',
      number: '8.1.2',
      title: 'Alteration Method, Second-Moment Chebyshev Thresholds & Turán’s Theorem',
      depth: 'mechanism',
      summary:
        'Repair flawed random samples via Alteration (Caro–Wei & independent sets), prove Turán’s extremal theorem ex(n, K_{r+1}) ≤ (1 − 1/r)n²/2, and separate vanishing expectation from true concentration via Chebyshev’s Second-Moment Method.',
      prerequisites: [
        'Section 8.1.1 (Linearity of Expectation & First-Moment Method)',
        'Chapter 4 (Summations & Binomial Identities)',
      ],
      terms: [
        'Alteration Method',
        'Caro–Wei Theorem',
        'Turán’s Theorem',
        'Second-Moment Method (Chebyshev)',
        'Threshold Function',
      ],
      slides: [
        {
          id: 'alteration-method-independent-sets',
          title: 'The Alteration (Sample-and-Delete) Method & Caro–Wei Theorem',
          subtitle: 'When random samples contain a few collisions, deleting one element per conflict salvages a deterministic structure',
          tag: 'Mechanism · Section 8.1.2',
          fragments: 2,
          takeaway:
            'Alteration turns E[|S| − conflicts] into a conflict-free witness: sampling vertices yields α(G) ≥ n²/(4m), while random vertex permutations (Caro–Wei) tighten this to α(G) ≥ Σ 1/(d_v + 1) ≥ n/(d̄ + 1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AlterationCaroWeiSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">Why Caro–Wei Needs Zero Deletion</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Put vertex <MathFormula tex="v" /> into <MathFormula tex="I" /> iff <MathFormula tex="v" /> appears
                      before all <MathFormula tex="\deg(v)" /> of its neighbors in a random permutation{' '}
                      <MathFormula tex="\pi" />. For any edge <MathFormula tex="\{u,v\}" />, one comes first in{' '}
                      <MathFormula tex="\pi" />, so both CANNOT be selected! And by symmetry of the{' '}
                      <MathFormula tex="(\deg(v)+1)!" /> relative orders of <MathFormula tex="N[v]" />,{' '}
                      <MathFormula tex="\Pr[v \in I] = \frac{1}{\deg(v)+1}" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title">Alteration Boosts Ramsey Too!</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Sample <MathFormula tex="K_n" /> edges w.p. <MathFormula tex="p" />, count monochromatic{' '}
                      <MathFormula tex="K_k" />’s, delete 1 vertex from each to get <MathFormula tex="K_{n - X}" /> free of
                      monochromatic <MathFormula tex="K_k" />’s! Even better, alteration proves graphs of{' '}
                      <strong>arbitrarily high girth AND chromatic number</strong> exist (Erdős 1959)!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="From Caro–Wei to Distributed MIS (Luby’s Algorithm)">
                  Notice how Caro–Wei’s random permutation directly inspires Luby’s classic{' '}
                  <MathFormula tex="O(\log n)" />-round parallel Maximal Independent Set (MIS) algorithm: each node picks
                  a random priority <MathFormula tex="r_v \in [0,1]" />, joins <MathFormula tex="I" /> if{' '}
                  <MathFormula tex="r_v < \min_{u \in N(v)} r_u" />, deletes <MathFormula tex="I \cup N(I)" />, and
                  repeats!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Sometimes a random sample is <em>almost</em> what you need—it just has a few annoying flaws mixed in.
                Instead of throwing the whole sample away, the <strong>Alteration (Sample-and-Delete) Method</strong>{' '}
                repairs it surgically. Our goal here is to guarantee every graph <MathFormula tex="G" /> with{' '}
                <MathFormula tex="n" /> vertices and <MathFormula tex="m" /> edges contains a large{' '}
                <strong>independent set</strong> <MathFormula tex="I" /> (a subset of vertices with zero edges between
                them, whose max size is written <MathFormula tex="\alpha(G)" />).
              </p>
              <p>
                Read the three cards left to right. In <strong>Stage 1</strong>, keep each vertex independently with
                probability <MathFormula tex="p" /> to form a rough candidate set <MathFormula tex="S" />. On average{' '}
                <MathFormula tex="S" /> has <MathFormula tex="n \cdot p" /> vertices, and each original edge survives
                only if <em>both</em> endpoints are kept (probability <MathFormula tex="p^2" />), leaving{' '}
                <MathFormula tex="m \cdot p^2" /> internal conflict edges on average. In <strong>Stage 2</strong>, for
                every surviving edge inside <MathFormula tex="S" />, simply delete one of its two endpoints. Each
                deletion removes at most one vertex, so the leftover set <MathFormula tex="I" /> is guaranteed conflict-free
                with size <MathFormula tex="|I| \ge |S| - e(S)" />. By linearity,{' '}
                <MathFormula tex="\mathbb{E}[|I|] \ge np - mp^2" />. That downward-opening parabola peaks when{' '}
                <MathFormula tex="p^* = n / (2m) = 1 / \bar{d}" /> (where <MathFormula tex="\bar{d} = 2m/n" /> is the
                average degree), giving <MathFormula tex="\alpha(G) \ge n^2 / (4m) = n / (2\bar{d})" />.
              </p>
              <p>
                The green third card shows an even slicker trick—<strong>Caro–Wei&apos;s Theorem</strong>—that gets twice
                as strong a bound with zero deletions! Shuffle all vertices into a uniformly random line{' '}
                <MathFormula tex="\pi" />, and keep vertex <MathFormula tex="v" /> if and only if it stands <em>first</em>{' '}
                among itself and all <MathFormula tex="\deg(v)" /> of its neighbors (its closed neighborhood{' '}
                <MathFormula tex="N[v]" />). Two connected neighbors can never both stand first, so <MathFormula tex="I" />{' '}
                is automatically independent! And since any of the <MathFormula tex="\deg(v) + 1" /> vertices in{' '}
                <MathFormula tex="N[v]" /> is equally likely to be first, linearity gives{' '}
                <MathFormula tex="\alpha(G) \ge \sum_v \frac{1}{d_v + 1}" />—the exact distributed idea powering
                Luby&apos;s parallel MIS algorithm!
              </p>
            </>
          ),
          terms: ['Alteration Method', 'Caro–Wei Theorem'],
        },
        {
          id: 'turan-extremal-theorem',
          title: 'Turán’s Extremal Theorem: Maximum Edges Without a K_{r+1} Clique',
          subtitle: 'Proving ex(n, K_{r+1}) = |E(T(n, r))| ≤ (1 − 1/r)·n²/2 via Caro–Wei + Cauchy–Schwarz',
          tag: 'Mechanism · Section 8.1.2',
          fragments: 2,
          takeaway:
            'Any n-vertex graph avoiding a (r+1)-clique has at most (1 − 1/r)·n²/2 edges, uniquely achieved by the balanced complete r-partite Turán graph T(n, r) (for triangles K₃, Mantel’s bound ⌊n²/4⌋).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Probabilistic Proof of Turán’s Theorem via Caro–Wei on the Complement"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Flip to Complement',
                    tex: 'G \\text{ is } K_{r+1}\\text{-free} \\iff \\omega(G) \\le r \\iff \\alpha(\\overline{G}) \\le r',
                    note: 'A clique in G is an independent set in the complement graph Ḡ, where deg_Ḡ(v) = (n − 1) − d_v.',
                  },
                  {
                    label: '2. Apply Caro–Wei to Ḡ',
                    tex: 'r \\ge \\alpha(\\overline{G}) \\ge \\sum_{v \\in V} \\frac{1}{\\deg_{\\overline{G}}(v) + 1} = \\sum_{v \\in V} \\frac{1}{n - d_v}',
                    note: 'Pure probabilistic permutation bound gives a deterministic inequality on degrees d_v!',
                  },
                  {
                    label: '3. Apply Cauchy–Schwarz',
                    tex: '\\left(\\sum_{v \\in V} (n - d_v)\\right)\\left(\\sum_{v \\in V} \\frac{1}{n - d_v}\\right) \\ge n^2 \\implies (n^2 - 2m) \\cdot r \\ge n^2',
                    note: 'Since Σ(n − d_v) = n² − Σ d_v = n² − 2m by the Handshaking Lemma (Chapter 7)!',
                  },
                  {
                    label: '4. Isolate Edge Count m',
                    tex: '2m \\le \\left(1 - \\frac{1}{r}\\right)n^2 \\implies |E(G)| \\le \\left(1 - \\frac{1}{r}\\right)\\frac{n^2}{2}',
                    note: 'Equality holds iff all (n − d_v) are equal and Ḡ is a disjoint union of r cliques ⇒ G = T(n, r)!',
                  },
                ]}
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title">Mantel’s Case (r = 2, Triangle-Free)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      No <MathFormula tex="K_3" /> forces <MathFormula tex="|E| \le \lfloor n^2/4 \rfloor" />, uniquely
                      attained by complete bipartite <MathFormula tex="K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}" />.
                      Adding even <em>one</em> extra edge creates at least <MathFormula tex="\lfloor n/2 \rfloor" />{' '}
                      triangles (Rademacher’s supersaturation!).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title">Bipartite Extremal (K_{'{s,t}'} / Zarankiewicz)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Avoid <MathFormula tex="K_{2,2} = C_4" /> (4-cycles) instead of <MathFormula tex="K_3" />? By
                      Kővári–Sós–Turán (1954), <MathFormula tex="\operatorname{ex}(n, K_{s,t}) = O(n^{2 - 1/s})" />—so{' '}
                      <MathFormula tex="C_4" />-free graphs have at most <MathFormula tex="\sim \frac{1}{2} n^{3/2}" />{' '}
                      edges (critical for low-diameter routing tables!).
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Erdős–Stone–Simonovits Generalization">
                  For ANY non-bipartite forbidden subgraph <MathFormula tex="H" /> with chromatic number{' '}
                  <MathFormula tex="\chi(H) = r + 1 \ge 3" />, Turán’s density governs the asymptotic edge limit:{' '}
                  <MathFormula tex="\operatorname{ex}(n, H) = \left(1 - \frac{1}{\chi(H) - 1} + o(1)\right)\frac{n^2}{2}" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Extremal graph theory asks: <em>&quot;How dense can a graph get before a forbidden pattern is guaranteed to
                appear?&quot;</em> For example, if you forbid triangles (<MathFormula tex="K_3" />, so{' '}
                <MathFormula tex="r = 2" />), Mantel proved you can keep at most <MathFormula tex="\lfloor n^2/4 \rfloor" />{' '}
                edges—achieved by splitting vertices evenly into two camps and connecting only across camps. Turán
                generalized that to forbidding any clique <MathFormula tex="K_{r+1}" />, written{' '}
                <MathFormula tex="\operatorname{ex}(n, K_{r+1})" />.
              </p>
              <p>
                Step through our 4-line proof, which is famously listed in <em>Proofs from THE BOOK</em> because it turns
                Caro–Wei&apos;s random permutation into a completely elementary algebra shortcut! In{' '}
                <strong>Step 1</strong>, take the <strong>complement graph</strong> <MathFormula tex="\overline{G}" />{' '}
                (swap every edge and non-edge). A clique in <MathFormula tex="G" /> becomes an independent set in{' '}
                <MathFormula tex="\overline{G}" />, so &quot;no <MathFormula tex="K_{r+1}" />&quot; means{' '}
                <MathFormula tex="\alpha(\overline{G}) \le r" />. Every vertex has degree{' '}
                <MathFormula tex="(n - 1) - d_v" /> in <MathFormula tex="\overline{G}" />, so adding 1 gives cleanly{' '}
                <MathFormula tex="n - d_v" />.
              </p>
              <p>
                In <strong>Step 2</strong>, drop Caro–Wei right onto <MathFormula tex="\overline{G}" />:{' '}
                <MathFormula tex="r \ge \sum \frac{1}{n - d_v}" />. In <strong>Step 3</strong>, apply the{' '}
                <strong>Cauchy–Schwarz inequality</strong>—which says for any positive numbers <MathFormula tex="a_v" />,
                <MathFormula tex="\left(\sum a_v\right)\left(\sum \frac{1}{a_v}\right) \ge n^2" /> (just the dot-product
                bound with vectors <MathFormula tex="\sqrt{a_v}" /> and <MathFormula tex="1/\sqrt{a_v}" />!). Setting{' '}
                <MathFormula tex="a_v = n - d_v" /> and using the Handshaking Lemma{' '}
                <MathFormula tex="\sum d_v = 2m" /> turns the left side into{' '}
                <MathFormula tex="(n^2 - 2m) \cdot r \ge n^2" />. <strong>Step 4</strong> solves for{' '}
                <MathFormula tex="m" /> in one line! Notice the contrast below: forbidding a <em>non-bipartite</em>{' '}
                graph keeps edge count quadratic (<MathFormula tex="\Theta(n^2)" />), whereas forbidding a bipartite{' '}
                <MathFormula tex="C_4" /> collapses maximum edges all the way down to <MathFormula tex="O(n^{3/2})" />.
              </p>
            </>
          ),
          terms: ['Turán’s Theorem', 'Caro–Wei Theorem'],
        },
        {
          id: 'second-moment-chebyshev-thresholds',
          title: 'Second-Moment Method (Chebyshev) & Threshold Functions in G(n, p)',
          subtitle: 'Why E[X] → ∞ is NOT enough to prove Pr[X > 0] → 1 without controlling Var(X)',
          tag: 'Mechanism · Section 8.1.2',
          fragments: 2,
          takeaway:
            'By Chebyshev’s inequality, Pr[X = 0] ≤ Var(X) / (E[X])². Showing Var(X) = o((E[X])²) proves X > 0 asymptotically almost surely, pinning sharp subgraph thresholds like p = 1/n for triangles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="First-Moment vs. Second-Moment Regimes for Triangle Count T in G(n, p)"
                columns={['Regime / Metric', 'Value', 'Probabilistic Conclusion']}
                steps={[
                  {
                    label: '1. Pitfall Example',
                    summary: 'E[X] → ∞ does NOT imply Pr[X > 0] → 1 when variance explodes.',
                    status: 'fault',
                    state: {
                      'Random Variable X': 'X = 0 (w.p. 1 − 1/n), X = n² (w.p. 1/n)',
                      'E[X]': 'n² · (1/n) = n → ∞',
                      'Var(X) / (E[X])²': '≈ n³ / n² = n → ∞ (bound useless)',
                      'True Pr[X > 0]': '1/n → 0 (X = 0 almost always!)',
                    },
                  },
                  {
                    label: '2. Sub-threshold (p ≪ 1/n)',
                    summary: 'First Moment wins: E[T] = C(n,3) p³ = o(1) ⇒ no triangles a.a.s.',
                    status: 'ok',
                    state: {
                      'Edge prob p': 'p = n^(−1.1) ≪ n⁻¹',
                      'E[T]': '≈ (n p)³ / 6 = n^(−0.3) / 6 → 0',
                      'Markov Pr[T ≥ 1]': '≤ E[T] → 0',
                      'Conclusion': 'G(n, p) is triangle-free a.a.s.',
                    },
                  },
                  {
                    label: '3. Covariance Check (p ≫ 1/n)',
                    summary: 'Pairwise triangle variance splits into disjoint, 1-vertex, and 2-vertex (shared edge) pairs.',
                    status: 'normal',
                    state: {
                      'E[T]': 'Θ(n³ p³) → ∞',
                      'Shared-edge pairs Δ': 'O(n⁴ p⁵) (4 vertices, 5 edges)',
                      'Var(T)': '≤ E[T] + Δ = O(n³p³ + n⁴p⁵)',
                      'Var(T) / (E[T])²': 'O(1/(n³p³) + 1/(n²p)) → 0 since p ≫ n⁻¹!',
                    },
                  },
                  {
                    label: '4. Second-Moment Win',
                    summary: 'Chebyshev inequality forces Pr[T = 0] ≤ Var(T) / (E[T])² → 0.',
                    status: 'ok',
                    state: {
                      'Chebyshev Inequality': 'Pr[|T − E[T]| ≥ E[T]] ≤ Var(T) / (E[T])²',
                      'Sharper Paley–Zygmund': 'Pr[T > 0] ≥ (E[T])² / E[T²]',
                      'Threshold Function': 'p*(n) = 1 / n  (for K₃)',
                      'Conclusion': 'Triangles exist a.a.s. whenever p ≫ 1/n!',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Bollobás–Thomason Threshold Formula for Any Subgraph H">
                  For any balanced graph <MathFormula tex="H" />, the threshold probability is{' '}
                  <MathFormula tex="p^*(n) = n^{-1 / m(H)}" /> where{' '}
                  <MathFormula tex="m(H) = \max_{H' \subseteq H} \frac{|E(H')|}{|V(H')|}" /> is the maximum subgraph
                  density! For <MathFormula tex="K_3" />, <MathFormula tex="m = 3/3 = 1 \implies p^* = n^{-1}" />; for{' '}
                  <MathFormula tex="K_4" />, <MathFormula tex="m = 6/4 = 3/2 \implies p^* = n^{-2/3}" />.
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Watch for Unbalanced Subgraphs (Dense Sub-Core)">
                  If <MathFormula tex="H" /> consists of a <MathFormula tex="K_4" /> with one pendant tail edge (<MathFormula tex="5" />{' '}
                  vertices, <MathFormula tex="7" /> edges), <MathFormula tex="|E|/|V| = 7/5" />, YET the{' '}
                  <MathFormula tex="K_4" /> core has density <MathFormula tex="6/4 = 3/2 > 7/5" />! You cannot build{' '}
                  <MathFormula tex="H" /> until <MathFormula tex="K_4" /> appears at <MathFormula tex="n^{-2/3}" />, which
                  is why <MathFormula tex="\operatorname{Var}(X)" /> is dominated by the densest sub-core!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is one of the classic beginner traps in probability: someone shows{' '}
                <MathFormula tex="\mathbb{E}[X] \to \infty" /> and triumphantly concludes{' '}
                <MathFormula tex="X > 0" /> almost surely! <strong>Step 1</strong> of the trace destroys that intuition
                in one line: imagine a lottery ticket <MathFormula tex="X" /> that pays 0 with probability{' '}
                <MathFormula tex="1 - 1/n" /> and pays a gigantic jackpot <MathFormula tex="n^2" /> with probability{' '}
                <MathFormula tex="1/n" />. Its average <MathFormula tex="\mathbb{E}[X] = n" /> blows up to infinity, yet
                99.99% of the time you walk away with <MathFormula tex="X = 0" />!
              </p>
              <p>
                To prove a random graph <em>asymptotically almost surely</em> (meaning with probability tending to 1 as{' '}
                <MathFormula tex="n \to \infty" />) contains at least one copy of a triangle{' '}
                <MathFormula tex="K_3" />, you must bound the <strong>variance</strong>{' '}
                <MathFormula tex="\operatorname{Var}(T)" /> using <strong>Chebyshev&apos;s inequality</strong>. For{' '}
                <MathFormula tex="T = 0" /> to happen, <MathFormula tex="T" /> has to deviate from its average{' '}
                <MathFormula tex="\mathbb{E}[T]" /> by the entire amount <MathFormula tex="\mathbb{E}[T]" />, so{' '}
                <MathFormula tex="\Pr[T = 0] \le \operatorname{Var}(T) / (\mathbb{E}[T])^2" />.
              </p>
              <p>
                Walk through <strong>Steps 2–4</strong> for triangles in <MathFormula tex="G(n, p)" /> (flip a biased coin
                w.p. <MathFormula tex="p" /> for every pair of vertices). Below <MathFormula tex="p = 1/n" />, the First
                Moment already kills triangles because <MathFormula tex="\mathbb{E}[T] \approx (np)^3 / 6 \to 0" />. Above{' '}
                <MathFormula tex="p = 1/n" />, we check how pairs of triangles co-vary: disjoint pairs and pairs sharing
                just 1 vertex share <em>no edges</em>, so their covariance is zero! Only pairs sharing an edge (4
                vertices, 5 edges) contribute to the covariance term{' '}
                <MathFormula tex="\Delta = O(n^4 p^5)" />. Dividing by <MathFormula tex="(\mathbb{E}[T])^2 = \Theta(n^6 p^6)" />{' '}
                gives <MathFormula tex="O(1/(n^3 p^3) + 1/(n^2 p))" />, which vanishes whenever{' '}
                <MathFormula tex="p \gg 1/n" />. That pins <MathFormula tex="p^* = 1/n" /> as the sharp triangle
                threshold! And keep the bottom callout in mind: if a shape has a dense core (like a{' '}
                <MathFormula tex="K_4" /> with a loose tail), that core governs the variance and delays the threshold.
              </p>
            </>
          ),
          terms: ['Second-Moment Method (Chebyshev)', 'Threshold Function'],
        },
        {
          id: 'check-turan-second-moment',
          title: 'Diagnostic Check: Turán’s Bound & Second-Moment Variance',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'Turán’s Theorem limits K_{r+1}-free graphs to (1−1/r)n²/2 edges, and Second-Moment requires Var(X) = o((E[X])²) because heavy-tailed outliers can inflate E[X] while Pr[X > 0] → 0.',
          visual: (
            <CheckQuestion
              scenario="A network architect claims two things about a 100-node cluster graph G: (1) G has 3,400 undirected links and contains zero K₄ (4-clique) subgraphs; (2) A random subgraph H has E[# cliques] = n → ∞, therefore Pr[# cliques > 0] → 1."
              prompt="Which diagnosis of Claims (1) and (2) is mathematically correct?"
              options={[
                {
                  id: 'a',
                  label: 'Both claims are valid: Turán allows up to 3,750 edges for K₄-free graphs, and E[X] → ∞ implies Pr[X > 0] → 1',
                  detail: 'For K₄-free (r = 3), Turán gives (1 − 1/3)·100²/2 = 3,333.33, NOT 3,750 (which is r = 4, K₅-free)!',
                },
                {
                  id: 'b',
                  label: 'Claim (1) is impossible by Turán’s Theorem (ex(100, K₄) = 3,333 < 3,400), and Claim (2) is false unless Var(X) = o((E[X])²)',
                  detail: 'Balanced 3-partite T(100, 3) has parts 34, 33, 33 and 34·33 + 34·33 + 33·33 = 3,333 edges (exact floor of (2/3)·5000). Claim (2) needs Chebyshev variance control!',
                },
                {
                  id: 'c',
                  label: 'Claim (1) is possible via Caro–Wei, while Claim (2) fails only when E[X] is non-integer',
                  detail: '3,400 > 3,333 strictly forces at least one K₄ by Turán’s Theorem.',
                },
                {
                  id: 'd',
                  label: 'Claim (1) requires Mantel’s bound ⌊100²/4⌋ = 2,500, and Claim (2) holds by Markov’s inequality',
                  detail: '2,500 is for K₃-free (r = 2), whereas K₄-free uses r = 3 (3,333). Markov upper-bounds Pr[X ≥ 1], it never lower-bounds it!',
                },
              ]}
              correctId="b"
              explanation="For K₄-free (r + 1 = 4 ⇒ r = 3), Turán’s graph T(100, 3) splits 100 nodes into parts of sizes 34, 33, 33, giving 34×33 + 34×33 + 33×33 = 3,333 edges (slightly below (1 − 1/3)·100²/2 = 3,333.33). Any 3,400-edge graph MUST contain a K₄! Meanwhile, E[X] → ∞ never guarantees Pr[X > 0] → 1 without Second-Moment control Var(X) = o((E[X])²)."
            />
          ),
          notes: (
            <p>
              Quick mental habit for exact integer Turán bounds: when forbidding <MathFormula tex="K_{r+1}" />, divide{' '}
              <MathFormula tex="n" /> as evenly as possible into <MathFormula tex="r" /> groups (here 100 = 34 + 33 + 33)
              and count edges across different groups. Also remember the directional asymmetry: Markov only{' '}
              <em>upper-bounds</em> <MathFormula tex="\Pr[X \ge 1]" />—to <em>lower-bound</em> it, you always need a
              second moment like Chebyshev or Paley–Zygmund.
            </p>
          ),
        },
      ],
    },
    {
      id: 'lll-and-derandomization',
      number: '8.1.3',
      title: 'Lovász Local Lemma (LLL) & Derandomization via Conditional Expectations',
      depth: 'internals',
      summary:
        'Bypass global Union Bound collapse using Symmetric/Asymmetric Lovász Local Lemma over sparse dependency graphs Γ, then convert non-constructive expectation proofs into deterministic O(V + E) algorithms via Conditional Expectations.',
      prerequisites: [
        'Section 8.1.1 (Probabilistic Method & Max-Cut)',
        'Section 8.1.2 (First/Second Moment Inequalities)',
      ],
      terms: [
        'Lovász Local Lemma (LLL)',
        'Dependency Graph',
        'Method of Conditional Expectations',
        'Derandomization',
      ],
      slides: [
        {
          id: 'lovasz-local-lemma-sym-asym',
          title: 'Lovász Local Lemma (1975): Decoupling Local Dependencies From Global Size m',
          subtitle: 'When m·p ≫ 1 breaks the Union Bound, bounded neighborhood degree d keeps Pr[⋂ ¬Aᵢ] strictly positive',
          tag: 'Internals · Section 8.1.3',
          fragments: 2,
          takeaway:
            'If each bad event Aᵢ has Pr[Aᵢ] ≤ p and is mutually independent of all but at most d other events, e·p·(d + 1) ≤ 1 guarantees Pr[⋂ ¬Aᵢ] > 0 regardless of total event count m.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DependencyGraphLllSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">Symmetric vs. Asymmetric LLL</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>Symmetric LLL:</strong> <MathFormula tex="e \cdot p \cdot (d + 1) \le 1" /> (tightened to{' '}
                      <MathFormula tex="4 p d \le 1" /> by Shearer when <MathFormula tex="d \ge 1" />).
                      <br />• <strong>Asymmetric LLL:</strong> Find weights{' '}
                      <MathFormula tex="x_i \in [0, 1)" /> with{' '}
                      <MathFormula tex="\Pr[A_i] \le x_i \prod_{j \in \Gamma(i)} (1 - x_j)" />, proving{' '}
                      <MathFormula tex="\Pr[\bigcap \overline{A_i}] \ge \prod_{i=1}^m (1 - x_i) > 0" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title">Canonical k-SAT Neighborhood Bound</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="k" />-SAT where every clause shares variables with at most{' '}
                      <MathFormula tex="d \le \frac{2^k}{e} - 1" /> other clauses, <MathFormula tex="p = 2^{-k}" /> gives{' '}
                      <MathFormula tex="e \cdot 2^{-k} (d + 1) \le 1" />! So even a million-clause{' '}
                      <MathFormula tex="k" />-SAT formula is <strong>100% guaranteed satisfiable</strong>!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Mutual Independence ≠ Pairwise Independence!">
                  LLL requires that <MathFormula tex="A_i" /> be <strong>mutually independent</strong> of the entire
                  non-neighbor set <MathFormula tex="\{A_j : j \notin \Gamma(i) \cup \{i\}\}" />—pairwise independence
                  is NOT sufficient! In the <em>Variable Model</em> (e.g., SAT, graph coloring), defining an edge{' '}
                  <MathFormula tex="(i,j) \in \Gamma" /> whenever <MathFormula tex="\operatorname{vbl}(A_i) \cap \operatorname{vbl}(A_j) \neq \emptyset" />{' '}
                  automatically guarantees full mutual independence outside <MathFormula tex="\Gamma(i)" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you want <em>zero</em> bad events across a huge system of <MathFormula tex="m = 1{,}000{,}000" />{' '}
                constraints, each failing with probability <MathFormula tex="p = 1/100" />. Look at{' '}
                <strong>Panel A</strong> on the left: the Union Bound blindly adds up every probability to get{' '}
                <MathFormula tex="m \cdot p = 10{,}000 \gg 1" />, which is completely useless (probabilities can&apos;t
                even exceed 1!). Yet if those million constraints are 100% independent—like a million separate coin flips
                in separate cities—the chance <em>all</em> of them succeed is{' '}
                <MathFormula tex="(1 - p)^m > 0" />, strictly positive!
              </p>
              <p>
                Now look at <strong>Panel B</strong> on the right: the <strong>Lovász Local Lemma (LLL)</strong> bridges
                the gap between 100% independence and total chaos. You draw a <em>dependency graph</em>{' '}
                <MathFormula tex="\Gamma" /> connecting each bad event <MathFormula tex="A_i" /> to the few events it
                can interfere with (its neighborhood <MathFormula tex="\Gamma(A_i)" />, of size at most{' '}
                <MathFormula tex="d" />). As long as <MathFormula tex="A_i" /> is mutually independent of all events
                outside <MathFormula tex="\Gamma(A_i)" /> and the local product satisfies{' '}
                <MathFormula tex="e \cdot p \cdot (d + 1) \le 1" /> (where <MathFormula tex="e \approx 2.718" /> is
                Euler&apos;s constant), then avoiding <em>every single bad event</em> has strictly positive probability—no
                matter how astronomically huge <MathFormula tex="m" /> grows!
              </p>
              <p>
                Two crucial details before you celebrate. First, read the pitfall callout: LLL demands{' '}
                <em>mutual independence</em> from the entire non-neighbor set simultaneously, not merely pairwise
                independence. Fortunately, in the <strong>variable model</strong> (like SAT clauses or vertex coloring),
                linking two events whenever they share at least one underlying random variable automatically guarantees
                mutual independence outside <MathFormula tex="\Gamma(i)" />. Second, look closely at the tiny number in
                Panel B: the guaranteed success probability is roughly <MathFormula tex="(1 - \frac{1}{d+1})^m \approx e^{-m/(d+1)}" />—tiny!
                Blind random guessing would wait longer than the age of the universe to hit it. Section 8.2.1&apos;s
                Moser–Tardos theorem solves that problem brilliantly!
              </p>
            </>
          ),
          terms: ['Lovász Local Lemma (LLL)', 'Dependency Graph'],
          references: [
            {
              label: 'Problems and Results on 3-Chromatic Hypergraphs and Some Related Questions',
              authors: 'Erdős, P. & Lovász, L.',
              venue: 'Colloq. Math. Soc. János Bolyai 10',
              year: 1975,
            },
          ],
        },
        {
          id: 'derandomization-conditional-expectations',
          title: 'Derandomization: Method of Conditional Expectations vs. Non-Constructive Cliffs',
          subtitle: 'Converting randomized expectation proofs into deterministic greedy algorithms—and knowing when it fails',
          tag: 'Internals · Section 8.1.3',
          fragments: 2,
          takeaway:
            'By fixing random choices x₁, …, xₙ sequentially to maximize E[f | x₁…xᵢ], conditional expectation never decreases below E[f], derandomizing Max-Cut in O(V+E) time—yet fails when conditional expectations are #P-hard (like Ramsey cliques).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Deterministic Max-Cut ≥ m/2 via Conditional Expectations"
                filename="derandomized_max_cut.py"
                language="python"
                code={`def deterministic_max_cut(adj: list[list[int]]) -> tuple[set[int], set[int], int]:
    L, R = set(), set()
    cut_edges = 0
    for u in range(len(adj)):
        # Only neighbors v < u are already fixed; unplaced neighbors contribute 1/2 either way!
        gain_L = sum(1 for v in adj[u] if v < u and v in R)
        gain_R = sum(1 for v in adj[u] if v < u and v in L)
        if gain_L >= gain_R:
            L.add(u)
            cut_edges += gain_L
        else:
            R.add(u)
            cut_edges += gain_R
    return L, R, cut_edges`}
                steps={[
                  {
                    title: '1. Invariant at Step u',
                    lines: [1, 2, 3],
                    explanation:
                      'Maintain E[Cut | choices for 0..u−1] ≥ m/2. Initially zero vertices are placed, so E[Cut] = m/2.',
                    tag: 'Invariant',
                  },
                  {
                    title: '2. Compute Conditional Gain',
                    lines: [5, 6, 7],
                    explanation:
                      'For unplaced neighbors v > u, coin flip gives E[X_{u,v}] = 1/2 regardless of whether u joins L or R! So maximizing E[Cut | u ∈ L] vs E[Cut | u ∈ R] reduces purely to counting already-placed opposite neighbors.',
                    tag: 'Exact E[·|·]',
                  },
                  {
                    title: '3. Greedy Choice Preserves Lower Bound',
                    lines: [8, 9, 10, 11, 12, 13, 14],
                    explanation:
                      'Because E[Cut | prefix] = ½ E[Cut | prefix, u∈L] + ½ E[Cut | prefix, u∈R], the larger branch is ALWAYS ≥ the previous conditional expectation! Total runtime: O(|V| + |E|).',
                    tag: 'O(V + E)',
                  },
                ]}
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title">Where Derandomization Succeeds</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Works whenever <MathFormula tex="\mathbb{E}[f \mid x_1\dots x_i]" /> (or a clean{' '}
                      <strong>pessimistic estimator</strong> <MathFormula tex="\Phi \ge \Pr[\text{Bad} \mid x_1\dots x_i]" />)
                      is polynomial-time computable: Max-Cut, Max-k-SAT (<MathFormula tex="1 - 2^{-k}" />), and
                      Raghavan–Thompson randomized rounding for integer multi-commodity routing!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title">Where It Hits an Algorithmic Cliff</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Why can’t we derandomize Erdős’s <MathFormula tex="R(k,k) > 2^{k/2}" />? Because summing{' '}
                      <MathFormula tex="\Pr[S \text{ monochromatic} \mid \text{edges}_{1..i}]" /> over all{' '}
                      <MathFormula tex="\binom{n}{k}" /> subsets takes <MathFormula tex="n^{\Theta(k)}" /> time—not{' '}
                      <MathFormula tex="\operatorname{poly}(n)" />! And in LLL, conditional probabilities are{' '}
                      <code>#P</code>-hard (needing Moser–Tardos resampling or Beck/Chandrasekaran–Goyal–Haeupler!).
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Pairwise Independence Derandomization (O(n²) → O(n) Sample Space)">
                  Because Max-Cut only needs <em>pairwise</em> independence of vertex coin flips, we don’t even need{' '}
                  <MathFormula tex="n" /> random bits! Sampling <MathFormula tex="(a, b) \in \mathbb{F}_2^k \times \mathbb{F}_2^k" />{' '}
                  and setting <MathFormula tex="\text{side}(v) = \langle a, v \rangle \oplus b" /> cuts the sample space
                  from <MathFormula tex="2^n" /> to <MathFormula tex="O(n^2)" />—allowing brute-force deterministic scan!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Once a coin-flip proof guarantees a great object exists, an engineer immediately asks: <em>&quot;Great—how
                do I actually build it in code with zero randomness?&quot;</em> The{' '}
                <strong>Method of Conditional Expectations</strong> answers that question by freezing one coin flip at a
                time. Picture a binary decision tree of all coin flips: at each step, the average score before you flip
                coin <MathFormula tex="u" /> is exactly halfway between the average if <MathFormula tex="u" /> lands{' '}
                <code>L</code> and the average if <MathFormula tex="u" /> lands <code>R</code>. So at least one branch
                must be <em>at least as good</em> as your current average! Follow the better branch every time, and when
                all coins are frozen, your final concrete answer is guaranteed to beat the starting average{' '}
                <MathFormula tex="m/2" />.
              </p>
              <p>
                Trace the Python walkthrough line by line. For vertex <code>u</code>, lines 6–7 only look backward at
                neighbors <code>v &lt; u</code> that are already placed. Why can we ignore future neighbors{' '}
                <code>v &gt; u</code>? Because they haven&apos;t flipped their coins yet—so regardless of where we drop{' '}
                <code>u</code>, each future edge still cuts with exact probability <MathFormula tex="1/2" />! Comparing
                the two branches simplifies to counting how many already-placed neighbors sit in <code>R</code>{' '}
                (<code>gain_L</code>) versus <code>L</code> (<code>gain_R</code>). Lines 8–13 pick the larger count and
                finish the entire graph in <MathFormula tex="O(|V| + |E|)" /> deterministic time.
              </p>
              <p>
                Now contrast the two panels below: this greedy derandomization succeeds whenever you can compute the
                conditional expectation (or an upper bound called a <em>pessimistic estimator</em>) fast. It hits a wall
                on Ramsey colorings because counting remaining monochromatic <MathFormula tex="k" />-cliques takes{' '}
                <MathFormula tex="n^{\Theta(k)}" /> work, and on LLL because exact conditional odds are{' '}
                <code>#P</code>-hard. Finally, the callout shows a second derandomization trick: Max-Cut only needs{' '}
                <em>pairwise</em> independence, shrinking the search space from <MathFormula tex="2^n" /> down to{' '}
                <MathFormula tex="O(n^2)" /> linear hash functions over bits so you can literally try every single one.
              </p>
            </>
          ),
          terms: ['Method of Conditional Expectations', 'Derandomization'],
        },
        {
          id: 'check-lll-derandomization',
          title: 'Diagnostic Check: Lovász Local Lemma vs. Union Bound',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.3',
          fragments: 0,
          takeaway:
            'Symmetric LLL depends only on single-event failure probability p and local dependency degree d via e·p·(d+1) ≤ 1, completely independent of total system size m.',
          visual: (
            <CheckQuestion
              scenario="A distributed hash-ring protocol enforces m = 50,000 local placement constraints over a large cluster. Each constraint fails under a random assignment with probability p = 1/64, and each constraint shares nodes with at most d = 19 other constraints."
              prompt="Which conclusion holds for finding a globally valid placement?"
              options={[
                {
                  id: 'a',
                  label: 'Neither Union Bound nor LLL applies because m·p = 50,000 / 64 = 781.25 ≫ 1',
                  detail: 'Union Bound fails when m·p ≥ 1, but LLL ignores m completely and checks e·p·(d + 1) ≤ 1!',
                },
                {
                  id: 'b',
                  label: 'LLL guarantees existence only if all 50,000 constraints are pairwise disjoint (d = 0)',
                  detail: 'LLL explicitly handles overlaps up to degree d as long as e·p·(d + 1) ≤ 1.',
                },
                {
                  id: 'c',
                  label: 'Symmetric LLL guarantees a valid global placement because e · (1/64) · (19 + 1) ≈ 0.849 ≤ 1, independent of m = 50,000',
                  detail: 'Since each event is mutually independent of all constraints not sharing nodes (|Γ(i)| ≤ 19), e·p·(d+1) = 20e/64 ≈ 0.849 ≤ 1 proves Pr[⋂ ¬Aᵢ] > 0!',
                },
                {
                  id: 'd',
                  label: 'A single uniform random sample succeeds with probability at least 1 − 0.849 = 15.1%',
                  detail: 'Careful! LLL guarantees Pr > 0 (roughly ≥ (1 − 1/20)^{50000}), NOT 15.1%! To actually construct it fast, we run Moser–Tardos resampling!',
                },
              ]}
              correctId="c"
              explanation="Union Bound fails badly (50,000 / 64 = 781.25 ≫ 1), yet Symmetric LLL checks only the local neighborhood: e · p · (d + 1) = e · (1/64) · 20 ≈ 0.849 ≤ 1! That proves a valid global placement exists—and remember option (d)’s trap: naive random sampling succeeds with exponentially tiny probability ~(19/20)^50000, so in practice we run Moser–Tardos local resampling (Section 8.2.1)."
            />
          ),
          notes: (
            <p>
              Watch out for option (d)&apos;s sneaky trap: <MathFormula tex="e \cdot p \cdot (d + 1) \approx 0.849" /> is
              only the <em>pass/fail gate</em> for LLL—never subtract it from 1 to get the global success probability!
              Global success can still be astronomically tiny, which is exactly why Topic 8.2 opens with Moser and
              Tardos&apos;s constructive resampling breakthrough.
            </p>
          ),
        },
      ],
    },
  ],
};
