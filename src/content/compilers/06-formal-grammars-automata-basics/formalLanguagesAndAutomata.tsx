import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function ChomskyHierarchySvg() {
  const tiers = [
    {
      level: 'Type 0 · Recursively Enumerable',
      machine: 'Turing Machine (unbounded tape)',
      example: 'Arbitrary type-level computation / halting checks',
      x: 24,
      y: 28,
      w: 772,
      h: 214,
      tone: 'purple' as const,
    },
    {
      level: 'Type 1 · Context-Sensitive',
      machine: 'Linear-Bounded Automaton (LBA)',
      example: 'a^n b^n c^n, declare-before-use symbol binding',
      x: 44,
      y: 72,
      w: 732,
      h: 156,
      tone: 'warn' as const,
    },
    {
      level: 'Type 2 · Context-Free (CFG)',
      machine: 'Pushdown Automaton (PDA + stack)',
      example: 'Balanced (( )), nested HTML <div>...</div>, arithmetic parse trees',
      x: 64,
      y: 116,
      w: 692,
      h: 98,
      tone: 'accent' as const,
    },
    {
      level: 'Type 3 · Regular',
      machine: 'Finite Automaton (DFA / Nondeterministic Finite Automaton (NFA), O(1) memory)',
      example: 'Identifiers [a-z_][a-z0-9_]*, integer literals, (a|b)*abb',
      x: 84,
      y: 160,
      w: 652,
      h: 44,
      tone: 'ok' as const,
    },
  ];

  const colors = {
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 820 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Chomsky Hierarchy nested containment from Type 3 Regular languages inside Type 2 Context-Free inside Type 1 Context-Sensitive inside Type 0 Recursively Enumerable"
    >
      <text x="24" y="18" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Chomsky Hierarchy: Expressive Power vs. Automaton Memory Model
      </text>

      {tiers.map((t) => {
        const c = colors[t.tone];
        return (
          <g key={t.level}>
            <rect
              x={t.x}
              y={t.y}
              width={t.w}
              height={t.h}
              rx="10"
              fill={c.fill}
              stroke={c.stroke}
              strokeWidth="1.6"
            />
            <text
              x={t.x + 14}
              y={t.y + 19}
              fontSize="10.8"
              fontWeight="700"
              fill={c.stroke}
            >
              {t.level}
            </text>
            <text
              x={t.x + t.w - 14}
              y={t.y + 19}
              textAnchor="end"
              fontSize="9.8"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {t.machine}
            </text>
            <text
              x={t.x + 14}
              y={t.y + 35}
              fontSize="9.6"
              fontFamily="var(--font-mono)"
              fill="var(--text-secondary)"
            >
              e.g., {t.example}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function DfaVsNfaSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of Deterministic Finite Automaton (DFA) and Nondeterministic Finite Automaton (NFA) for regular expression (a|b)*abb"
    >
      <defs>
        <marker id="dfa-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="nfa-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: NFA */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        A. Nondeterministic Finite Automaton (NFA)
      </text>
      <text x="26" y="48" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (a|b)*abb · State q0 branches on &apos;a&apos; → &#123;q0, q1&#125;
      </text>

      {/* NFA self loop on q0 */}
      <path d="M 58 98 C 40 58, 88 58, 70 98" fill="none" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#nfa-arr)" />
      <rect x="46" y="54" width="36" height="16" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="64" y="65" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">a, b</text>

      <line x1="22" y1="118" x2="40" y2="118" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#nfa-arr)" />
      <line x1="84" y1="118" x2="136" y2="118" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#nfa-arr)" />
      <text x="110" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">a</text>
      <line x1="176" y1="118" x2="228" y2="118" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#nfa-arr)" />
      <text x="202" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">b</text>
      <line x1="268" y1="118" x2="320" y2="118" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#nfa-arr)" />
      <text x="294" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">b</text>

      {[
        { id: 'q0', x: 64, acc: false },
        { id: 'q1', x: 156, acc: false },
        { id: 'q2', x: 248, acc: false },
        { id: 'q3', x: 344, acc: true },
      ].map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy="118" r="20" fill={n.acc ? 'var(--ok-soft)' : 'var(--purple-soft)'} stroke={n.acc ? 'var(--ok)' : 'var(--purple)'} strokeWidth="1.7" />
          {n.acc && <circle cx={n.x} cy="118" r="15.5" fill="none" stroke="var(--ok)" strokeWidth="1.3" />}
          <text x={n.x} y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{n.id}</text>
        </g>
      ))}

      <rect x="26" y="158" width="360" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="206" y="180" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Tracks active state set S ⊆ Q · O(|Q| · |T|) simulation
      </text>

      {/* Right: DFA */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="434" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        B. Deterministic Finite Automaton (DFA)
      </text>
      <text x="434" y="48" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Total δ(q, σ): exactly 1 next state per character
      </text>

      {/* DFA self loops */}
      <path d="M 464 98 C 446 60, 494 60, 476 98" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#dfa-arr)" />
      <text x="470" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">b</text>
      <path d="M 556 98 C 538 60, 586 60, 568 98" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#dfa-arr)" />
      <text x="562" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">a</text>

      <line x1="428" y1="118" x2="446" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dfa-arr)" />
      <line x1="490" y1="118" x2="538" y2="118" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#dfa-arr)" />
      <text x="514" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">a</text>
      <line x1="582" y1="118" x2="630" y2="118" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#dfa-arr)" />
      <text x="606" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">b</text>
      <line x1="674" y1="118" x2="726" y2="118" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#dfa-arr)" />
      <text x="700" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">b</text>

      {/* Back edges C->B on a and D->A on b */}
      <path d="M 654 138 Q 608 158 566 138" fill="none" stroke="var(--text-muted)" strokeWidth="1.3" markerEnd="url(#dfa-arr)" />
      <text x="610" y="155" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">a</text>

      <path d="M 750 98 Q 610 42 474 96" fill="none" stroke="var(--text-muted)" strokeWidth="1.3" markerEnd="url(#dfa-arr)" />
      <text x="615" y="61" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">b</text>

      {[
        { id: 'A', x: 470, acc: false },
        { id: 'B', x: 562, acc: false },
        { id: 'C', x: 654, acc: false },
        { id: 'D', x: 750, acc: true },
      ].map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy="118" r="20" fill={n.acc ? 'var(--ok-soft)' : 'var(--accent-soft)'} stroke={n.acc ? 'var(--ok)' : 'var(--accent)'} strokeWidth="1.7" />
          {n.acc && <circle cx={n.x} cy="118" r="15.5" fill="none" stroke="var(--ok)" strokeWidth="1.3" />}
          <text x={n.x} y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{n.id}</text>
        </g>
      ))}

      <rect x="434" y="158" width="360" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="180" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Single active state: state = table[state][byte] · O(|T|)
      </text>
    </svg>
  );
}

function ThompsonTemplatesSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="McNaughton-Yamada-Thompson inductive Regex-to-NFA construction templates for literal, concatenation, alternation union, and Kleene star"
    >
      <defs>
        <marker id="th-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Panel 1: Symbol a */}
      <rect x="12" y="10" width="186" height="198" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">1. Base: a (or ε)</text>
      <circle cx="52" cy="112" r="15" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="52" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">i</text>
      <line x1="67" y1="112" x2="136" y2="112" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#th-arr)" />
      <text x="102" y="103" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">a</text>
      <circle cx="154" cy="112" r="15" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <circle cx="154" cy="112" r="11.5" fill="none" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="154" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">f</text>
      <text x="105" y="188" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">+2 states, 1 edge</text>

      {/* Panel 2: Concat R1 R2 */}
      <rect x="210" y="10" width="196" height="198" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="222" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">2. Concat: R₁ R₂</text>
      <rect x="228" y="88" width="66" height="48" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="261" y="116" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">N(R₁)</text>
      <line x1="294" y1="112" x2="320" y2="112" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#th-arr)" />
      <text x="307" y="103" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">ε</text>
      <rect x="322" y="88" width="66" height="48" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="355" y="116" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">N(R₂)</text>
      <text x="308" y="188" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">Merge f₁ → i₂ (+0 states)</text>

      {/* Panel 3: Union R1 | R2 */}
      <rect x="418" y="10" width="192" height="198" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="430" y="32" fontSize="11" fontWeight="700" fill="var(--purple)">3. Union: R₁ | R₂</text>
      <circle cx="442" cy="112" r="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="442" y="116" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">i</text>
      <line x1="452" y1="104" x2="480" y2="82" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#th-arr)" />
      <line x1="452" y1="120" x2="480" y2="142" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#th-arr)" />
      <text x="462" y="88" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">ε</text>
      <text x="462" y="143" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">ε</text>
      <rect x="482" y="64" width="64" height="34" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="514" y="85" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">N(R₁)</text>
      <rect x="482" y="126" width="64" height="34" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="514" y="147" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">N(R₂)</text>
      <line x1="546" y1="81" x2="574" y2="103" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#th-arr)" />
      <line x1="546" y1="143" x2="574" y2="121" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#th-arr)" />
      <text x="562" y="88" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">ε</text>
      <text x="562" y="143" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">ε</text>
      <circle cx="586" cy="112" r="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <circle cx="586" cy="112" r="8.5" fill="none" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="586" y="116" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">f</text>
      <text x="514" y="188" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">+2 states, 4 ε-edges</text>

      {/* Panel 4: Kleene Star R* */}
      <rect x="622" y="10" width="186" height="198" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="634" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">4. Kleene Star: R*</text>
      <circle cx="644" cy="112" r="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="644" y="116" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">i</text>
      <line x1="656" y1="112" x2="680" y2="112" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#th-arr)" />
      <text x="668" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">ε</text>
      <rect x="682" y="94" width="66" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="715" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">N(R)</text>
      <line x1="748" y1="112" x2="772" y2="112" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#th-arr)" />
      <text x="760" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">ε</text>
      <circle cx="786" cy="112" r="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <circle cx="786" cy="112" r="8.5" fill="none" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="786" y="116" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">f</text>
      {/* Loop back inside R* */}
      <path d="M 738 94 Q 715 62 692 92" fill="none" stroke="var(--ok)" strokeWidth="1.4" markerEnd="url(#th-arr)" />
      <text x="715" y="69" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">ε (repeat)</text>
      {/* Skip edge i -> f */}
      <path d="M 644 124 Q 715 168 784 126" fill="none" stroke="var(--text-muted)" strokeWidth="1.4" markerEnd="url(#th-arr)" />
      <text x="715" y="160" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">ε (zero times)</text>
      <text x="715" y="188" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">+2 states, 4 ε-edges</text>
    </svg>
  );
}

export const formalLanguagesAndAutomataTopic: Topic = {
  id: 'formal-languages-and-automata',
  number: '1.1',
  title: 'Formal Languages, Regular Expressions & Finite Automata',
  summary:
    'Start from alphabets, strings, and the Chomsky Hierarchy, prove why pure regular expressions cannot count nested delimiters via the Pumping Lemma, then build Deterministic and Nondeterministic Finite Automata (DFA/NFA) with Thompson construction, Rabin–Scott subset construction, and Hopcroft minimization.',
  status: 'ready',
  sections: [
    {
      id: 'alphabets-chomsky-and-regular-limits',
      number: '1.1.1',
      title: 'Alphabets, Chomsky Hierarchy & Regular Limits',
      depth: 'concept',
      summary:
        'Define alphabets, strings, and formal languages; classify languages across the four Chomsky Hierarchy tiers; and prove via the Pumping Lemma why finite automata cannot verify arbitrarily nested parentheses or HyperText Markup Language (HTML) tags.',
      prerequisites: [],
      terms: [
        'Alphabet (Σ) & Kleene Star (Σ*)',
        'Chomsky Hierarchy',
        'Regular Language',
        'Pumping Lemma',
      ],
      slides: [
        {
          id: 'alphabets-strings-chomsky-hierarchy',
          title: 'Alphabets, Formal Languages & the Chomsky Hierarchy',
          subtitle:
            'How compilers classify syntax into Regular lexical tokens (Type 3, Deterministic Finite Automaton (DFA)) versus nested Context-Free Grammar (CFG) trees (Type 2) such as balanced parentheses and HyperText Markup Language (HTML) tags',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'A formal language is a subset of finite strings over an alphabet Σ; compilers keep lexers in Type 3 (O(1) memory finite automata) and delegate arbitrary nesting to Type 2 Context-Free Grammars (CFGs).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ChomskyHierarchySvg />
              <div className="panel-box" style={{ padding: '0.6rem 0.8rem' }}>
                <MathFormula
                  tex="\Sigma = \text{finite alphabet},\quad \Sigma^* = \bigcup_{k \ge 0} \Sigma^k \text{ (includes empty string } \varepsilon\text{)},\quad L \subseteq \Sigma^*"
                  display
                />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Type 3 Powers Lexers</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Identifiers, keywords, numbers, and whitespace belong to{' '}
                      <strong>Regular languages</strong>. A Deterministic Finite Automaton (DFA)
                      recognizes them in one forward pass with <strong>O(1) working memory</strong>—just
                      a single integer state ID.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Regex Fails on Nested Delimiters &amp; HTML
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Checking balanced <code>((()))</code> or nested{' '}
                      <code>&lt;div&gt;...&lt;/div&gt;</code> requires counting unbounded nesting
                      depth. A finite automaton with <em>k</em> states cannot distinguish depth{' '}
                      <em>k</em> from depth <em>k + 1</em> without a stack (Type 2 Pushdown
                      Automaton)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every compiler frontend begins with strings over a finite alphabet{' '}
                <code>Σ</code> (such as ASCII bytes or valid UTF-8 code points). A{' '}
                <strong>formal language</strong> is simply a set of valid strings{' '}
                <code>L ⊆ Σ*</code>—for example, the set of all syntactically valid Rust programs.
              </p>
              <Callout kind="invariant" title="Memory Defines the Grammar Tier">
                Type 3 (Regular) machines store only a bounded state ID <code>q ∈ Q</code>. Type 2
                (Context-Free) machines add a LIFO stack, enabling arbitrary nesting like expressions
                and HTML tags. Type 1 (Context-Sensitive) bounds tape to input length, capturing
                cross-statement constraints like &ldquo;variable declared before use.&rdquo;
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Three models for the description of language',
              authors: 'Chomsky, N.',
              venue: 'IRE Transactions on Information Theory, 2(3), pp. 113–124',
              year: 1956,
              note: 'Original hierarchy of phrase-structure, context-free, and finite-state grammars.',
            },
            {
              label: 'Introduction to the Theory of Computation (3rd Edition)',
              authors: 'Sipser, M.',
              venue: 'Cengage Learning',
              year: 2012,
              note: 'Chapters 1–2 cover formal definitions of regular and context-free languages.',
            },
          ],
          terms: ['Alphabet (Σ) & Kleene Star (Σ*)', 'Chomsky Hierarchy', 'Regular Language'],
        },
        {
          id: 'pumping-lemma-delimiter-proof',
          title: 'Proving Regex Limits: The Pumping Lemma on Balanced Delimiters',
          subtitle:
            'Why no Deterministic Finite Automaton (DFA) or pure regular expression can recognize arbitrarily nested parentheses L = { (^n )^n }',
          tag: 'Formal Theory · Lower Bound',
          fragments: 0,
          takeaway:
            'By the Pigeonhole Principle, any p-state Deterministic Finite Automaton (DFA) reading p opening parentheses must revisit a state—allowing that loop to be pumped and breaking delimiter balance.',
          visual: (
            <Derivation
              title="Pumping Lemma Proof: L = { (^n )^n | n ≥ 0 } Is Not Regular"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Assume Regularity (Contradiction Hypothesis)',
                  tex: '\\text{Suppose } L = \\{ (^n )^n \\mid n \\ge 0 \\} \\text{ is recognized by a } p\\text{-state DFA } M.',
                  note: 'Here p ≥ 1 is the pumping length equal to |Q|, the finite number of states in M.',
                },
                {
                  label: 'Pick Adversarial Witness String',
                  tex: 'w = (^p )^p \\in L, \\qquad |w| = 2p \\ge p.',
                  note: 'We choose p opening parens followed by p closing parens so the prefix (^p alone has length p.',
                },
                {
                  label: 'Apply Pigeonhole Principle on Prefix (^p',
                  tex: 'q_0 \\xrightarrow{(} q_1 \\xrightarrow{(} \\dots \\xrightarrow{(} q_p \\implies \\exists\\, 0 \\le i < j \\le p:\\; q_i = q_j.',
                  note: 'Reading p characters visits p + 1 states, so at least one state repeats inside the "(" prefix!',
                },
                {
                  label: 'Decompose w = xyz with |xy| ≤ p and |y| ≥ 1',
                  tex: 'x = (^i,\\quad y = (^{j-i} \\text{ (where } k = j - i \\ge 1\\text{)},\\quad z = (^{p-j} )^p.',
                  note: 'Because the loop y occurs inside the first p characters, y consists purely of "(" symbols.',
                },
                {
                  label: 'Pump y Twice & Contradict L',
                  tex: 'xy^2z = (^{p+k} )^p \\notin L \\quad (\\text{since } p + k > p).',
                  note: 'M returns to state q_j after each copy of y, so M accepts xy^2z even though "(" outnumbers ")" — contradiction!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice what this proof actually says for real-world engineering: a regex can match
                nesting up to a <em>fixed</em> depth (e.g., 3 levels of parentheses) by duplicating
                states, but it can <strong>never</strong> validate arbitrary nesting depth or
                arbitrary matching <code>&lt;tag&gt;...&lt;/tag&gt;</code> pairs.
              </p>
              <Callout kind="pitfall" title="PCRE Backreferences Break Regularity">
                Perl Compatible Regular Expressions (PCRE), Python <code>re</code>, and JavaScript
                regexes offer backreferences (<code>\1</code>) and recursive extensions that go
                beyond Type 3 regular languages. That extra power abandons finite automata for
                exponential-time backtracking, opening the door to Regular Expression Denial of
                Service (ReDoS).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'On formal properties of simple phrase structure grammars',
              authors: 'Bar-Hillel, Y., Perles, M., & Shamir, E.',
              venue: 'Zeitschrift für Phonetik, Sprachwissenschaft und Kommunikationsforschung, 14',
              year: 1961,
              note: 'Origin of pumping-style iteration lemmas for formal languages.',
            },
            {
              label: 'Introduction to the Theory of Computation (3rd Edition)',
              authors: 'Sipser, M.',
              venue: 'Cengage Learning',
              year: 2012,
              note: 'Theorem 1.70: Pumping Lemma for regular languages.',
            },
          ],
          terms: ['Pumping Lemma'],
        },
        {
          id: 'check-chomsky-and-pumping',
          title: 'Diagnostic Check: Chomsky Hierarchy & Pumping Lemma',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          fragments: 0,
          takeaway:
            'Finite automata can track modulo remainders and fixed-depth patterns, but cannot track unbounded counts like equal numbers of opening and closing delimiters.',
          visual: (
            <CheckQuestion
              scenario="A teammate proposes validating arbitrary-depth nested JavaScript Object Notation (JSON) objects and balanced HTML <div>...</div> tags using a single pure regular expression compiled to a DFA."
              prompt="Which language IS strictly Regular (solvable by a DFA), and why does arbitrary balanced <div>...</div> fail the Pumping Lemma?"
              options={[
                {
                  id: 'a',
                  label: 'Balanced <div>...</div> is Regular; DFA states count depth in O(log n) bits',
                  detail: 'A DFA allocates extra integer bits dynamically as tag depth increases.',
                },
                {
                  id: 'b',
                  label: 'Strings with even length and an even count of "a"s are Regular; balanced tags fail because pumping the opening-tag loop unbalances open vs. close counts',
                  detail: 'Parity needs only 2 × 2 = 4 DFA states, whereas unbounded nesting hits a Pigeonhole cycle.',
                },
                {
                  id: 'c',
                  label: 'a^n b^n is Regular when alphabet Σ = {a, b}; only 3-symbol a^n b^n c^n is Context-Free',
                  detail: 'Two-symbol matching runs in a finite automaton without a pushdown stack.',
                },
                {
                  id: 'd',
                  label: 'Pumping Lemma proves DFAs cannot match bounded 3-level nested parentheses',
                  detail: 'Any nesting at all requires a Pushdown Automaton.',
                },
              ]}
              correctId="b"
              explanation="Checking parity (even length and even number of 'a's) only tracks remainder mod 2, requiring just 4 DFA states. By contrast, balanced <div>...</div> tags require unbounded counting: in any p-state DFA, reading p opening tags forces a repeated state inside the opening prefix, so pumping that cycle creates more opening tags than closing tags."
            />
          ),
          notes: (
            <p>
              Always distinguish <strong>bounded</strong> finite state (modulo arithmetic, fixed
              depth <em>k</em>, keyword matching) from <strong>unbounded</strong> counting or
              arbitrary nesting. Only the former belongs in Type 3 regular expressions.
            </p>
          ),
        },
      ],
    },
    {
      id: 'dfa-nfa-thompson-subset-hopcroft',
      number: '1.1.2',
      title: 'DFA vs. NFA, Thompson Construction, Subset Construction & Minimization',
      depth: 'mechanism',
      summary:
        'Compare Deterministic Finite Automata (DFAs) against Nondeterministic Finite Automata (NFAs) with epsilon transitions, compile regexes via McNaughton–Yamada–Thompson construction, convert NFAs to DFAs via Rabin–Scott subset construction (analyzing the 2^n state-explosion hazard), and compute canonical minimal DFAs via Hopcroft partition refinement.',
      prerequisites: ['1.1.1'],
      terms: [
        'Deterministic Finite Automaton (DFA)',
        'Nondeterministic Finite Automaton (NFA)',
        'Thompson Construction',
        'Rabin–Scott Subset Construction',
        'Hopcroft Minimization',
      ],
      slides: [
        {
          id: 'dfa-vs-nfa-formal-models',
          title: 'DFA vs. NFA: Formal 5-Tuples & Execution Complexity',
          subtitle:
            'Comparing Deterministic Finite Automata (DFAs) with single-state transitions against Nondeterministic Finite Automata (NFAs) with ε-transitions and multi-path guesses',
          tag: 'Mechanism · Automaton Models',
          fragments: 2,
          takeaway:
            'Deterministic Finite Automata (DFAs) and Nondeterministic Finite Automata (NFAs) recognize the exact same Regular language class, trading compact NFA representation for O(|T|) DFA runtime speed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DfaVsNfaSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Formal 5-Tuple: (Q, Σ, δ, q₀, F)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Both share finite states <code>Q</code>, alphabet <code>Σ</code>, start{' '}
                      <code>q₀ ∈ Q</code>, and accepting set <code>F ⊆ Q</code>. They differ in{' '}
                      <code>δ</code>: a <strong>DFA</strong> uses{' '}
                      <code>δ: Q × Σ → Q</code> (1 next state), whereas an <strong>NFA</strong>{' '}
                      uses <code>δ: Q × (Σ ∪ &#123;ε&#125;) → P(Q)</code> (a subset of states,
                      including silent <code>ε</code>-jumps).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Runtime Speed vs. Graph Size Trade-Off
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On an input text of length <code>|T|</code>, a DFA performs{' '}
                      <strong>O(|T|)</strong> work (one array lookup per byte). Simulating an NFA
                      directly tracks an active subset <code>S ⊆ Q</code> per byte, costing{' '}
                      <strong>O(|Q| · |T|)</strong> worst-case—yet avoiding exponential table
                      construction!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Nondeterminism in an NFA does not mean &ldquo;randomness&rdquo;—it means{' '}
                <strong>existential acceptance</strong>: an input string <code>w</code> is accepted
                iff <em>at least one</em> valid path from <code>q₀</code> labeled <code>w</code>{' '}
                ends in <code>F</code>.
              </p>
              <Callout kind="invariant" title="Equivalence Theorem (Rabin & Scott, 1959)">
                NFAs with <code>ε</code>-transitions recognize the exact same class of Regular
                languages as DFAs. You never gain expressive power from nondeterminism in finite
                automata—only exponential conciseness for certain patterns!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Finite Automata and Their Decision Problems',
              authors: 'Rabin, M. O. & Scott, D.',
              venue: 'IBM Journal of Research and Development, 3(2), pp. 114–125',
              year: 1959,
              note: 'Proved NFA-to-DFA equivalence via subset construction.',
            },
            {
              label: 'Compilers: Principles, Techniques, and Tools (2nd Edition)',
              authors: 'Aho, A. V., Lam, M. S., Sethi, R., & Ullman, J. D.',
              venue: 'Addison-Wesley',
              year: 2006,
              note: 'Chapter 3.6–3.7 formalize DFA and NFA transition functions.',
            },
          ],
          terms: [
            'Deterministic Finite Automaton (DFA)',
            'Nondeterministic Finite Automaton (NFA)',
          ],
        },
        {
          id: 'thompson-regex-to-nfa',
          title: 'McNaughton–Yamada–Thompson: Regex → ε-NFA in Linear Space',
          subtitle:
            'Inductive syntax-directed compilation of regular expressions into single-entry, single-exit Nondeterministic Finite Automata (NFAs) with bounded out-degree',
          tag: 'Mechanism · Regex Compilation',
          fragments: 2,
          takeaway:
            'Thompson construction builds a Nondeterministic Finite Automaton (NFA) of at most 2|R| states and 4|R| transitions in linear O(|R|) time—immune to compile-time blowup.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ThompsonTemplatesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Structural Invariants (At Most 2|R| States)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every Thompson fragment <code>N(R)</code> has <strong>1 start state</strong>{' '}
                      (in-degree 0 inside fragment), <strong>1 accept state</strong> (out-degree 0),
                      and every state has out-degree <strong>≤ 2</strong>. Thus a regex Abstract
                      Syntax Tree (AST) of size <code>|R|</code> compiles to <code>≤ 2|R|</code>{' '}
                      states in <code>O(|R|)</code> time!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Thompson Uses ε-Transitions
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Silent <code>ε</code>-edges act as zero-cost glue wires for alternation (
                      <code>|</code>) and Kleene star (<code>*</code>) without rewriting existing
                      sub-graphs. At runtime, we follow <code>ε</code>-closures—and never visit the
                      same NFA state twice per input byte!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Ken Thompson&apos;s 1968 CACM paper didn&apos;t just convert regexes to NFAs—it
                simultaneously compiled the NFA directly into IBM 7094 machine instructions that
                maintained two state lists (current and next) per input character, executing{' '}
                <strong>in O(|R| · |T|) worst-case time</strong> decades before ReDoS became a
                household security vulnerability.
              </p>
              <Callout kind="production" title="From AST to NFA in One Pass">
                Parse the regex into an Abstract Syntax Tree (AST) first (handling precedence:{' '}
                <code>*</code> &gt; concatenation &gt; <code>|</code>), then recursively assemble
                the 4 Thompson templates bottom-up.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Programming Techniques: Regular Expression Search Algorithm',
              authors: 'Thompson, K.',
              venue: 'Communications of the ACM, 11(6), pp. 419–422',
              year: 1968,
              note: 'Classic construction compiling regular expressions into NFA simulation code.',
            },
            {
              label: 'Regular Expressions and State Graphs for Automata',
              authors: 'McNaughton, R. & Yamada, H.',
              venue: 'IRE Transactions on Electronic Computers, EC-9(1), pp. 39–47',
              year: 1960,
              note: 'Foundational equivalence between regular expressions and state graphs.',
            },
          ],
          terms: ['Thompson Construction'],
        },
        {
          id: 'rabin-scott-subset-and-blowup',
          title: 'Rabin–Scott Subset Construction & the 2^n State-Explosion Hazard',
          subtitle:
            'Powerset determinization via ε-closure(move(S, σ)), why typical lexers stay compact, and the adversarial .*a.{k} witness forcing 2^(k+1) DFA states',
          tag: 'Mechanism → Trade-Offs',
          fragments: 0,
          takeaway:
            'Rabin–Scott subset construction lazily explores only reachable NFA state subsets S ⊆ Q, but patterns tracking k-step history like .*a.{k} mathematically force at least 2^(k+1) DFA states.',
          visual: (
            <StateTrace
              title="Rabin–Scott Subset Construction on NFA for (a|b)*abb (Q = {q0, q1, q2, q3*})"
              columns={['Subset Step', 'Active DFA / Worklist State', 'ε-closure(move(S, σ)) Transition']}
              steps={[
                {
                  label: 'Init A = ε-closure({q0})',
                  status: 'normal',
                  summary: 'Start DFA state A corresponds to ε-closure of NFA start q0: {q0}.',
                  state: {
                    'Worklist': '[A={q0}]',
                    'Discovered DFA States': 'A={q0}',
                    'Transition Table': 'pending',
                    'Blowup Ratio': '1 / 16 subsets',
                  },
                },
                {
                  label: 'Expand A on a and b',
                  status: 'normal',
                  summary: 'move({q0}, a) = {q0, q1} creates new DFA state B; move({q0}, b) = {q0} reuses A.',
                  state: {
                    'Worklist': '[B={q0,q1}]',
                    'Discovered DFA States': 'A={q0}, B={q0,q1}',
                    'Transition Table': 'δ(A,a)=B, δ(A,b)=A',
                    'Blowup Ratio': '2 / 16 subsets',
                  },
                },
                {
                  label: 'Expand B and C',
                  status: 'normal',
                  summary: 'From B={q0,q1}: a→B, b→C={q0,q2}. From C={q0,q2}: a→B, b→D={q0,q3}* (accepting!).',
                  state: {
                    'Worklist': '[D={q0,q3}*] (accepting)',
                    'Discovered DFA States': 'A, B, C={q0,q2}, D={q0,q3}*',
                    'Transition Table': 'δ(B,b)=C, δ(C,a)=B, δ(C,b)=D*',
                    'Blowup Ratio': '4 / 16 subsets',
                  },
                },
                {
                  label: 'Close D & Compare 2^n Hazard',
                  status: 'fault',
                  summary: 'D={q0,q3}* maps a→B, b→A (converges at 4 states). Contrast with .*a.{20}: 22 NFA states explode to ≥ 2^21 = 2,097,152 DFA states!',
                  state: {
                    'Worklist': '[] (converged for (a|b)*abb)',
                    'Discovered DFA States': '4 reachable (out of 2^4 = 16)',
                    'Transition Table': 'δ(D,a)=B, δ(D,b)=A',
                    'Adversarial .*a.{20}': '≥ 2,097,152 DFA states (2^21 memory blowup!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two core operations drive subset construction:
              </p>
              <ul>
                <li>
                  <code>ε-closure(S)</code>: BFS/DFS from every state in <code>S</code> following only{' '}
                  <code>ε</code>-edges.
                </li>
                <li>
                  <code>move(S, σ)</code>: all NFA states reachable by a single edge labeled{' '}
                  <code>σ ∈ Σ</code> from any state in <code>S</code>.
                </li>
              </ul>
              <Callout kind="pitfall" title="The 2^n State-Explosion Hazard in Production">
                A 25-byte pattern like <code>.*a.&#123;20&#125;</code> compiles to ~22 NFA states,
                but its minimal DFA requires <strong>2²¹ = 2,097,152 states</strong>—over 2 GiB if
                stored as an uncompressed 256-column <code>u32</code> table! This is why production
                engines like Google RE2 and Rust <code>regex</code> never materialize the full DFA
                upfront.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Finite Automata and Their Decision Problems',
              authors: 'Rabin, M. O. & Scott, D.',
              venue: 'IBM Journal of Research and Development, 3(2), pp. 114–125',
              year: 1959,
              note: 'Subset construction and worst-case exponential state bound.',
            },
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Chapter 2 details ε-closure, worklist subset construction, and table compression.',
            },
          ],
          terms: ['Rabin–Scott Subset Construction'],
        },
        {
          id: 'hopcroft-dfa-minimization',
          title: 'Hopcroft DFA Minimization & Myhill–Nerode Equivalence Classes',
          subtitle:
            'Collapsing indistinguishable DFA states in O(|Σ| n log n) time to obtain the unique canonical minimal Deterministic Finite Automaton',
          tag: 'Mechanism → Internals',
          fragments: 0,
          takeaway:
            'Myhill–Nerode equivalence guarantees a unique minimal DFA up to state renaming; Hopcroft’s algorithm finds it in O(|Σ| n log n) by splitting partitions on the smaller half.',
          visual: (
            <Derivation
              title="Hopcroft Partition Refinement on Redundant 5-State DFA for (a|b)*abb"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Initial Partition Π₀ (Accepting vs. Non-Accepting)',
                  tex: '\\Pi_0 = \\{\\, \\{q_0, q_1, q_2, q_4\\},\\; \\{q_3\\} \\,\\}, \\quad \\text{where } F = \\{q_3\\},\\; q_4 \\text{ duplicates } q_0.',
                  note: 'Suppose subset construction or union left two states q0 and q4 with identical suffix behavior (e.g., q0 on b→q4, q4 on b→q4, q4 on a→q1).',
                },
                {
                  label: 'Split Non-Accepting Group on Suffix "b" Reaching F={q3}',
                  tex: '\\delta(q_2, b) = q_3 \\in F,\\quad \\delta(\\{q_0, q_1, q_4\\}, b) \\notin F \\implies \\Pi_1 = \\{\\, \\{q_0, q_1, q_4\\},\\; \\{q_2\\},\\; \\{q_3\\} \\,\\}.',
                  note: 'State q2 transitions into {q3} on "b", distinguishing it from {q0, q1, q4}.',
                },
                {
                  label: 'Split {q0, q1, q4} on Input "b" Reaching {q2}',
                  tex: '\\delta(q_1, b) = q_2,\\quad \\delta(q_0, b) = q_4,\\; \\delta(q_4, b) = q_4 \\implies \\Pi_2 = \\{\\, \\{q_0, q_4\\},\\; \\{q_1\\},\\; \\{q_2\\},\\; \\{q_3\\} \\,\\}.',
                  note: 'Only q1 enters {q2} on "b", separating q1 from {q0, q4}.',
                },
                {
                  label: 'Check Fixed Point on {q0, q4}',
                  tex: '\\delta(q_0, a) = \\delta(q_4, a) = q_1,\\quad \\delta(q_0, b) = \\delta(q_4, b) = q_4 \\in \\{q_0, q_4\\}.',
                  note: 'Both q0 and q4 agree on every symbol in Σ! No further splits occur, so {q0, q4} merges into 1 state.',
                },
                {
                  label: 'Hopcroft O(|Σ| n log n) "Smaller-Half" Invariant',
                  tex: '\\text{When } B \\text{ splits into } B_1, B_2:\\; \\text{enqueue only } \\min(|B_1|, |B_2|) \\implies \\text{each state is in } \\le \\log_2 n \\text{ splitters!}',
                  note: 'Unlike naive O(n²) table-filling, Hopcroft only adds the smaller sub-block to the splitter worklist, guaranteeing O(|Σ| n log n) runtime.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                By the <strong>Myhill–Nerode Theorem</strong>, two strings <code>x</code> and{' '}
                <code>y</code> are indistinguishable iff no suffix <code>z ∈ Σ*</code> makes one
                accept and the other reject. Each equivalence class becomes exactly one state of the
                unique minimal DFA—making DFA equivalence decidable (minimize both DFAs and check
                graph isomorphism!).
              </p>
              <Callout kind="production" title="DFA Equivalence in Network & Policy Verification">
                Because minimal DFAs are canonical, network verifiers and cloud IAM analyzers can
                check whether two firewall regex policies accept the exact same set of URLs or paths
                in polynomial time via Hopcroft minimization!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'An n log n algorithm for minimizing states in a finite automaton',
              authors: 'Hopcroft, J. E.',
              venue: 'Theory of Machines and Computations, Academic Press, pp. 189–196',
              year: 1971,
              note: 'Proved the smaller-half splitter rule achieving O(|Σ| n log n) worst-case time.',
            },
            {
              label: 'Compilers: Principles, Techniques, and Tools (2nd Edition)',
              authors: 'Aho, A. V., Lam, M. S., Sethi, R., & Ullman, J. D.',
              venue: 'Addison-Wesley',
              year: 2006,
              note: 'Chapter 3.9 covers DFA state minimization and table compression.',
            },
          ],
          terms: ['Hopcroft Minimization'],
        },
        {
          id: 'check-automata-constructions',
          title: 'Diagnostic Check: Thompson, Subset Construction & Blowup Bounds',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          fragments: 0,
          takeaway:
            'Thompson construction always builds O(|R|) NFA states, whereas determinizing .*a.{k} via Rabin–Scott subset construction requires at least 2^(k+1) DFA states.',
          visual: (
            <CheckQuestion
              scenario="You compile the regular expression .*a.{15} (matches any string over {a,b} whose 16th character from the end is 'a') using Thompson's NFA construction and then run Rabin–Scott subset construction."
              prompt="How do the NFA state count and the minimized DFA state count compare?"
              options={[
                {
                  id: 'a',
                  label: 'Thompson NFA needs 2^16 states; subset DFA compresses it down to ~18 states',
                  detail: 'Subset construction merges redundant NFA branches into a smaller DFA.',
                },
                {
                  id: 'b',
                  label: 'Both Thompson NFA and Hopcroft minimal DFA stay under 40 states',
                  detail: 'Hopcroft minimization eliminates exponential blowup for all regular expressions.',
                },
                {
                  id: 'c',
                  label: 'Thompson NFA has O(16^2) states; DFA takes O(16 log 16) states',
                  detail: 'Kleene star squares the NFA state count during concatenation.',
                },
                {
                  id: 'd',
                  label: 'Thompson NFA stays O(16) states (~34 states), while the minimal DFA requires at least 2^16 = 65,536 states',
                  detail: 'Any DFA scanning left-to-right must remember the last 16 characters to check position -16.',
                },
              ]}
              correctId="d"
              explanation="Thompson construction is linear in regex size: .*a.{15} produces O(16) NFA states. However, a deterministic scanner reading left-to-right cannot look ahead 16 bytes, so it must encode a 16-bit sliding window of where 'a' appeared in the last 16 symbols—forcing ≥ 2^16 = 65,536 states in ANY equivalent DFA (even after Hopcroft minimization)."
            />
          ),
          notes: (
            <p>
              Hopcroft minimization shrinks redundant states, but it can never beat the{' '}
              <strong>Myhill–Nerode lower bound</strong>: if <code>2^k</code> prefixes have
              pairwise distinguishable continuations, the minimal DFA still has at least{' '}
              <code>2^k</code> states.
            </p>
          ),
        },
      ],
    },
  ],
};
