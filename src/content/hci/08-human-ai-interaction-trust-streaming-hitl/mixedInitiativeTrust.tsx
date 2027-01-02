import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  MathFormula,
} from '@/primitives';

function DeterministicVsProbabilisticSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between deterministic UI with fixed predictable output and probabilistic AI agent with confidence distribution, verification cues, and human escalation"
    >
      {/* Left: Deterministic */}
      <rect x="24" y="22" width="366" height="162" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="207" y="47" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--text)">Classic Deterministic UI</text>
      <rect x="46" y="66" width="118" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="105" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">Click “Sort”</text>
      <line x1="166" y1="88" x2="218" y2="88" stroke="var(--ok)" strokeWidth="2.2" />
      <polygon points="218,88 210,83 210,93" fill="var(--ok)" />
      <rect x="222" y="66" width="144" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="294" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Same Result 100%</text>
      <text x="294" y="100" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Binary: Works or 500 Bug</text>
      <text x="207" y="142" textAnchor="middle" fontSize="10.8" fill="var(--text-secondary)">User checks outcome once; trusts muscle memory forever.</text>
      <text x="207" y="162" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Predictable latency · Exact undo stack</text>

      {/* Right: Probabilistic AI */}
      <rect x="430" y="22" width="366" height="162" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="613" y="47" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--purple)">Probabilistic AI / Agent UI</text>
      <rect x="452" y="66" width="114" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="509" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">User Intent</text>
      <line x1="568" y1="88" x2="606" y2="88" stroke="var(--purple)" strokeWidth="2.2" />
      <polygon points="606,88 598,83 598,93" fill="var(--purple)" />
      <rect x="610" y="62" width="166" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="693" y="82" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">Distribution of Outputs</text>
      <text x="693" y="98" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Plausible ≠ True (Hallucination)</text>
      <text x="613" y="142" textAnchor="middle" fontSize="10.8" fill="var(--text-secondary)">Must calibrate trust: citations, uncertainty, easy edit.</text>
      <text x="613" y="162" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Streaming latency · Risk-tiered HITL confirmation</text>
    </svg>
  );
}

function TrustCalibrationMatrixSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="2x2 AI reliance matrix comparing true AI correctness versus human trust showing Appropriate Reliance, Automation Bias, Algorithm Aversion, and Correct Rejection"
    >
      {/* Column headers */}
      <text x="340" y="24" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--text)">AI Suggestion Is RIGHT</text>
      <text x="610" y="24" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--text)">AI Suggestion Is WRONG</text>

      {/* Row headers */}
      <text x="116" y="79" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--text)">Human ACCEPTS</text>
      <text x="116" y="159" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--text)">Human REJECTS</text>

      {/* Cell 1: Appropriate Reliance */}
      <rect x="210" y="38" width="260" height="74" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="340" y="67" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--ok)">Appropriate Reliance ✓</text>
      <text x="340" y="88" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Target state: speed + accuracy win</text>

      {/* Cell 2: Automation Bias */}
      <rect x="480" y="38" width="260" height="74" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="610" y="67" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--danger)">Automation Bias (Over-trust)</text>
      <text x="610" y="88" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Rubber-stamps confident hallucination</text>

      {/* Cell 3: Algorithm Aversion */}
      <rect x="210" y="120" width="260" height="74" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="340" y="149" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--warn)">Algorithm Aversion (Under-trust)</text>
      <text x="340" y="170" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Discards good AI help after 1 visible error</text>

      {/* Cell 4: Correct Rejection */}
      <rect x="480" y="120" width="260" height="74" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="610" y="149" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--accent)">Correct Rejection ✓</text>
      <text x="610" y="170" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Human catches flaw via source citation</text>

      <text x="475" y="211" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text-muted)">
        Goal of Human–AI UX is NOT “maximize blind trust” — it is to maximize calibrated, appropriate reliance.
      </text>
    </svg>
  );
}

export const mixedInitiativeTrustTopic: Topic = {
  id: 'mixed-initiative-trust-calibration',
  number: '8.1',
  title: 'Mixed-Initiative Principles & Trust Calibration',
  summary:
    'Horvitz’s mixed-initiative principles and expected-utility decision thresholds, Automation Bias vs. Algorithm Aversion, and confidence/citation trust calibration (ECE, Brier score).',
  status: 'ready',
  sections: [
    {
      id: 'deterministic-vs-probabilistic-ui',
      number: '8.1.1',
      title: 'Why AI Interfaces Break Deterministic UX Assumptions',
      depth: 'concept',
      summary:
        'Shift mental models from binary button outcomes to probabilistic, fluent-but-fallible AI assistance.',
      terms: ['Probabilistic UI', 'Mixed-initiative', 'Hallucination', 'Appropriate reliance', 'Calibration'],
      slides: [
        {
          id: 'hci08-ai-primer',
          title: 'Fluent, Confident, and Completely Wrong',
          subtitle: 'Why traditional error messages fail when mistakes look indistinguishable from truth',
          tag: 'Motivation & Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The New UX Paradox</div>
                <p style={{ margin: 0, fontSize: '0.91rem', lineHeight: 1.55 }}>
                  When classic software fails, it throws a crisp error, shows a red banner, or freezes. When a modern LLM fails, it writes a <strong>grammatically flawless paragraph with fake case numbers</strong>. Designing Human–AI interaction means helping busy humans know <em>when to lean on the AI</em> and <em>when to verify it</em>.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Vocabulary Primer</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Mixed-initiative UI:</strong> System and human share control — both can act, ask, or hand back steering smoothly.</li>
                    <li><strong>Automation bias:</strong> Over-trusting automated output and failing to notice its mistakes.</li>
                    <li><strong>Algorithm aversion:</strong> Rejecting an AI even when it outperforms humans, often after seeing one salient error.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">More Key Terms</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Calibration:</strong> When an AI says “70% sure,” it is actually right ~70% of the time across similar cases.</li>
                    <li><strong>Grounding / Citation:</strong> Linking claims directly to inspectable source passages so users verify fast.</li>
                    <li><strong>HITL (Human-in-the-Loop):</strong> Intentional checkpoint where a person reviews or approves an AI action.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Traditional UX optimizes for zero friction. <strong>AI UX optimizes for calibrated friction</strong>: effortless when the task is reversible and verifiable, deliberately inspectable when the model is uncertain or the action is irreversible.
              </p>
            </>
          ),
        },
        {
          id: 'hci08-ai-diagram',
          title: 'Deterministic Tools vs. Probabilistic Agents',
          subtitle: 'Comparing failure modes, verification burdens, and undo guarantees',
          tag: 'Core Diagram',
          visual: <DeterministicVsProbabilisticSvg />,
          notes: (
            <>
              <p>
                Because a probabilistic model samples from a distribution of plausible outputs, running the exact same prompt twice can yield one brilliant answer and one subtle bug. Your interface therefore needs <strong>provenance</strong> (where did this fact come from?), <strong>editability</strong> (fix 1 line without re-prompting everything), and <strong>graceful fallback</strong>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'horvitz-mixed-initiative',
      number: '8.1.2',
      title: 'Horvitz Mixed-Initiative Principles & Decision Math',
      depth: 'mechanism',
      summary:
        'Apply Eric Horvitz’s classic (1999) expected-utility framework to decide whether an AI agent should act silently, ask first, or stay quiet.',
      terms: ['Expected utility', 'Dialog threshold', 'Autonomous threshold', 'Graceful invocation', 'Interruption cost'],
      slides: [
        {
          id: 'hci08-horvitz-principles',
          title: '6 Core Horvitz Mixed-Initiative Principles (Still Gold in 2026)',
          subtitle: 'How Eric Horvitz (Microsoft Research, 1999) solved “Clippy vs. Copilot”',
          tag: 'Principles',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">1–3: Timing &amp; Uncertainty</div>
                <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                  <li><strong>Consider uncertainty:</strong> Never treat a 55% guess identically to a 99% certainty.</li>
                  <li><strong>Consider user attention:</strong> Interrupting a surgeon or deep coder carries a steep cognitive cost.</li>
                  <li><strong>Infer ideal action:</strong> Choose among <em>Do Nothing</em>, <em>Ask/Suggest</em>, and <em>Act Directly</em> using expected utility.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">4–6: Control &amp; Recovery</div>
                <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                  <li><strong>Allow direct invocation &amp; termination:</strong> One keystroke summons AI; <code>Esc</code> dismisses it cleanly.</li>
                  <li><strong>Minimize cost of poor guesses:</strong> Make undoing a bad autocomplete take 0.2 s (keep typing).</li>
                  <li><strong>Maintain working memory:</strong> Show concise status and preserve past context across turns.</li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did <strong>Clippy</strong> fail while modern <strong>inline code autocomplete</strong> succeeded? Both interrupted the same typing task! Clippy popped a modal dialog that stole keyboard focus (huge interruption cost) with mediocre accuracy. Inline ghost-text autocomplete requires <em>zero</em> dismissal effort — if you disagree, you simply keep typing — and accepts with one Tab press.
              </p>
            </>
          ),
        },
        {
          id: 'hci08-horvitz-derivation',
          title: 'Deriving the Act / Ask / Do-Nothing Thresholds',
          subtitle: 'Quantitative policy math behind autonomous agents vs. confirmation dialogs',
          tag: 'Formal Math',
          visual: (
            <Derivation
              title="Horvitz (1999) Expected-Utility Policy Over User-Goal Belief P(G)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Expected utility of Acting Autonomously (A)',
                  tex: 'EU(A) = P(G)\\,U(G,A) + (1 - P(G))\\,U(\\neg G, A)',
                  note: 'P(G) = model belief user wants action A; U(G,A) = benefit if right; U(~G,A) = negative cost if wrong.',
                },
                {
                  label: '2. Expected utility of Doing Nothing (~A) vs. Asking (D)',
                  tex: 'EU(\\neg A) = P(G)\\,U(G,\\neg A), \\qquad EU(D) = P(G)\\,U(G,A) - C_{\\text{dialog}}',
                  note: 'C_dialog = cognitive & interruption cost of popping a prompt (usually small compared to a catastrophic wrong write).',
                },
                {
                  label: '3. Solve thresholds p₁ (Ask vs. Quiet) and p₂ (Auto vs. Ask)',
                  tex: 'p_1 = \\frac{C_{\\text{dialog}}}{U(G,A) - U(G,\\neg A)}, \\qquad p_2 = 1 - \\frac{C_{\\text{dialog}}}{-U(\\neg G, A)}',
                  note: 'If P(G) < p₁: stay silent! If p₁ ≤ P(G) < p₂: ask/confirm! If P(G) ≥ p₂: act autonomously!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Plug in real numbers for two extremes:
              </p>
              <ul>
                <li><strong>Inline typo fix:</strong> <MathFormula tex="U(\neg G, A) = -5" /> (easy undo), <MathFormula tex="C_{\text{dialog}} = 10" /> → never pop a modal dialog! Act silently or show unobtrusive ghost text.</li>
                <li><strong>Sending a $5,000 wire refund:</strong> <MathFormula tex="U(\neg G, A) = -5000" />, <MathFormula tex="C_{\text{dialog}} = 10" /> → <MathFormula tex="p_2 = 1 - 10/5000 = 0.998" />! Because the model is practically never 99.8% certain, it <strong>always asks a human first</strong>.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'hci08-horvitz-check',
          title: 'Quick Check: Applying Horvitz’s Threshold Formula',
          subtitle: 'Compute when an AI assistant must escalate to confirmation',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An AI email agent estimates P(G) = 0.90 that the user wants to archive a thread. Wrong-action cost U(~G,A) = −100, benefit U(G,A) = +50, miss cost U(G,~A) = −10, and dialog interruption cost C_dialog = 5."
              prompt="Which policy maximizes expected utility?"
              options={[
                { id: 'a', label: 'Ask / Dialog first — because EU(Ask) = 40 outperforms EU(Act) = 35 and EU(Do Nothing) = −9.' },
                { id: 'b', label: 'Act Autonomously — because P(G) = 0.90 exceeds 0.50.' },
                { id: 'c', label: 'Do Nothing — because any risk of error forbids automation.' },
                { id: 'd', label: 'Always ask regardless of C_dialog, even if the wrong-action cost were zero.' },
              ]}
              correctId="a"
              explanation="EU(Act) = 0.90×50 + 0.10×(−100) = 45 − 10 = 35. EU(Ask) = 0.90×50 − 5 = 40. EU(Do Nothing) = 0.90×(−10) = −9. Asking wins! Check threshold p₂ = 1 − 5/100 = 0.95 > 0.90."
            />
          ),
          notes: (
            <>
              <p>
                Even at <strong>90% model confidence</strong>, asymmetric error cost turns “just do it” into a net loss compared to a lightweight confirmation. This exact math explains why “0.90 threshold” heuristics fail when blast radius grows!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'trust-calibration-citations',
      number: '8.1.3',
      title: 'Automation Bias, Algorithm Aversion & Calibration',
      depth: 'internals',
      summary:
        'Measure calibration with ECE and Brier scores, understand why raw token logprobs mislead users, and design verifiable inline citations.',
      terms: ['Expected Calibration Error', 'Brier score', 'Citation grounding', 'Cognitive forcing function'],
      slides: [
        {
          id: 'hci08-trust-matrix',
          title: 'The 2×2 Appropriate Reliance Matrix',
          subtitle: 'Moving users out of Automation Bias and Algorithm Aversion simultaneously',
          tag: 'Core Diagram',
          visual: <TrustCalibrationMatrixSvg />,
          notes: (
            <>
              <p>
                High engagement (“users click Accept 95% of the time!”) is a <strong>dangerous vanity metric</strong> for AI features — it often hides severe <em>Automation Bias</em> where tired reviewers rubber-stamp errors. Measure <strong>over-reliance</strong> (accept rate when AI is wrong) and <strong>under-reliance</strong> (reject rate when AI is right) separately during evaluation!
              </p>
            </>
          ),
        },
        {
          id: 'hci08-ece-citations',
          title: 'Measuring Honesty: ECE, Brier Score & Citation Design',
          subtitle: 'Why showing fake percentage badges harms trust more than showing source spans',
          tag: 'Metrics & UX',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Expected Calibration Error (ECE)</div>
                <MathFormula
                  display
                  tex="\mathrm{ECE} = \sum_{b=1}^{B} \frac{n_b}{N} \bigl|\mathrm{acc}(b) - \mathrm{conf}(b)\bigr|"
                />
                <div style={{ fontSize: '0.81rem', color: 'var(--text-muted)', marginTop: 4 }}>
                  Bin predictions into confidence buckets <MathFormula tex="b=1\dots B" /> (e.g. 70–80%); <MathFormula tex="n_b/N" /> is bucket share; lower ECE = more honest confidence scores (0.00 = perfect).
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Callout kind="pitfall" title="Raw LLM Confidence ≠ Calibrated Probability">
                  RLHF-tuned models are notoriously <strong>overconfident</strong> when hallucinating: verbal “I am 95% confident” or uncalibrated token probabilities correlate weakly with factual truth. Never slap a precision badge like “94.2% sure” on uncalibrated logits!
                </Callout>
                <Callout kind="production" title="What Actually Calibrates Users (2024–2026)">
                  • <strong>Exact source spans</strong> (clicking [1] highlights the verbatim PDF quote, not just a homepage link).<br />
                  • <strong>“Why I might be wrong” / missing data note</strong> when retrieval coverage is thin.<br />
                  • <strong>Cognitive forcing functions:</strong> e.g. showing the user’s own guess before revealing high-stakes AI diagnosis.
                </Callout>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Studies (Vasconcelos et al., CHI 2023; Buçinca et al., CSCW 2021) show that naive “AI Explanation” paragraphs can actually <em>increase</em> Automation Bias by sounding convincing even when wrong! The strongest defense against blind rubber-stamping is <strong>low-effort verification</strong>: click a citation chip and immediately inspect the exact highlighted passage, plus show uncertainty honestly (“No matching policy clause found for Q3”).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
