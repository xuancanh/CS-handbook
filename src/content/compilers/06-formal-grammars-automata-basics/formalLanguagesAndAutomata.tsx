import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function CompilerPipelineTourSvg() {
  return (
    <svg
      viewBox="0 0 820 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Compiler pipeline turning a 3-line source program into Tokens, an Abstract Syntax Tree, Intermediate Representation, and x86-64 Machine Code"
    >
      <defs>
        <marker id="pipe-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pipe-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <text x="12" y="18" fontSize="11.2" fontWeight="700" fill="var(--text)">
        How a 3-Line Program Flows Through a Compiler (Frontend → IR → Backend)
      </text>

      {/* Stage 1: Source Code */}
      <rect x="12" y="28" width="196" height="100" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="47" fontSize="10.2" fontWeight="700" fill="var(--text)">
        1. Source Text (Σ*)
      </text>
      <text x="26" y="67" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        let a = 2;
      </text>
      <text x="26" y="84" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        let b = 3;
      </text>
      <text x="26" y="101" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        return a + b * 4;
      </text>
      <text x="26" y="119" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Raw chars over alphabet Σ
      </text>

      {/* Arrow 1 -> 2 */}
      <line x1="208" y1="78" x2="230" y2="78" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#pipe-arr)" />
      <text x="219" y="69" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        Lexer
      </text>

      {/* Stage 2: Tokens */}
      <rect x="232" y="28" width="320" height="100" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="246" y="47" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        2. Token Stream (Flat Words)
      </text>
      <text x="246" y="67" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        LET IDENT(&quot;a&quot;) EQ INT(2) SEMI
      </text>
      <text x="246" y="84" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        LET IDENT(&quot;b&quot;) EQ INT(3) SEMI
      </text>
      <text x="246" y="101" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        RET IDENT(&quot;a&quot;) PLUS IDENT(&quot;b&quot;) STAR INT(4)
      </text>
      <text x="246" y="119" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Type 3 Regular patterns (Finite Automaton)
      </text>

      {/* Arrow 2 -> 3 */}
      <line x1="552" y1="78" x2="574" y2="78" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#pipe-arr)" />
      <text x="563" y="69" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        Parser
      </text>

      {/* Stage 3: AST */}
      <rect x="576" y="28" width="232" height="100" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="590" y="47" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        3. AST (Nested Tree)
      </text>
      <text x="590" y="67" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Return(
      </text>
      <text x="590" y="84" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        {'  '}Add(Ident(&quot;a&quot;),
      </text>
      <text x="590" y="101" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        {'      '}Mul(Ident(&quot;b&quot;), Int(4))))
      </text>
      <text x="590" y="119" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Type 2 CFG (* nested inside +)
      </text>

      {/* Elbow connector Stage 3 -> Stage 4 */}
      <path
        d="M 692 128 L 692 141 L 204 141 L 204 152"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="1.6"
        markerEnd="url(#pipe-arr-ok)"
      />
      <rect x="380" y="133" width="136" height="15" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="448" y="143.5" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Lower AST → IR
      </text>

      {/* Stage 4: IR */}
      <rect x="12" y="154" width="384" height="92" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="26" y="173" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        4. IR (Intermediate Representation)
      </text>
      <text x="26" y="193" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        %t0 = mul i32 %b, 4      ; multiply b * 4 first
      </text>
      <text x="26" y="210" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--teal)">
        %t1 = add i32 %a, %t0    ; add a + (b * 4)
      </text>
      <text x="26" y="227" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ret i32 %t1              ; evaluates to 14
      </text>

      {/* Arrow 4 -> 5 */}
      <line x1="396" y1="200" x2="422" y2="200" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#pipe-arr-ok)" />
      <text x="409" y="189" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        Codegen
      </text>

      {/* Stage 5: Machine Code */}
      <rect x="424" y="154" width="384" height="92" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="438" y="173" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        5. Machine Code (x86-64 Assembly / Bytes)
      </text>
      <text x="438" y="193" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        imul eax, edi, 4         ; edi holds b → eax = b * 4
      </text>
      <text x="438" y="210" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        add  eax, esi            ; esi holds a → eax = a + b * 4
      </text>
      <text x="438" y="227" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ret                      ; return 14 in eax
      </text>
    </svg>
  );
}

function TinyDfaAndCfgSvg() {
  return (
    <svg
      viewBox="0 0 820 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two hand-traceable worked examples: a 3-state Deterministic Finite Automaton tracing x1 and a 3-rule Context-Free Grammar building a parse tree for a + b * 4"
    >
      <defs>
        <marker id="tiny-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tiny-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Panel A: Tiny 3-state DFA */}
      <rect x="12" y="10" width="388" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Tiny 3-State DFA: [a-z][a-z0-9]*
      </text>
      <text x="26" y="47" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Flat token scan · Trace input &quot;x1&quot; left-to-right
      </text>

      {/* Start arrow into q0 */}
      <line x1="28" y1="100" x2="64" y2="100" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#tiny-arr)" />

      {/* q0 -> q1 on a-z */}
      <line x1="106" y1="100" x2="218" y2="100" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#tiny-arr)" />
      <rect x="134" y="83" width="54" height="15" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="161" y="93.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        a–z (&apos;x&apos;)
      </text>

      {/* q1 self-loop on a-z, 0-9 */}
      <path d="M 232 82 C 216 48, 268 48, 252 82" fill="none" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#tiny-arr)" />
      <rect x="205" y="48" width="76" height="15" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="243" y="58.5" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        a–z,0–9 (&apos;1&apos;)
      </text>

      {/* q0 -> q_err and q1 -> q_err */}
      <line x1="99" y1="114" x2="148" y2="152" stroke="var(--danger)" strokeWidth="1.4" markerEnd="url(#tiny-err)" />
      <text x="108" y="143" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        0–9
      </text>
      <line x1="227" y1="114" x2="180" y2="152" stroke="var(--danger)" strokeWidth="1.4" markerEnd="url(#tiny-err)" />
      <text x="218" y="143" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        other
      </text>

      {/* State q0 */}
      <circle cx="86" cy="100" r="19" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="86" y="104" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        q0
      </text>

      {/* State q1 (accepting) */}
      <circle cx="242" cy="100" r="19" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <circle cx="242" cy="100" r="14.5" fill="none" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="242" y="104" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        q1
      </text>

      {/* State q_err */}
      <circle cx="164" cy="164" r="18" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="164" y="168" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        q_err
      </text>

      {/* Trace label */}
      <rect x="26" y="194" width="360" height="30" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="206" y="213" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Trace &quot;x1&quot;: q0 --(&apos;x&apos;)--&gt; q1 --(&apos;1&apos;)--&gt; q1 (ACCEPT)
      </text>

      {/* Panel B: Tiny 3-rule CFG */}
      <rect x="420" y="10" width="388" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="434" y="31" fontSize="11" fontWeight="700" fill="var(--purple)">
        B. Tiny 3-Rule CFG: Parse Tree for a + b * 4
      </text>
      <text x="434" y="47" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        E → E + T | T,  T → T * F | F,  F → int | ident
      </text>

      {/* Parse Tree Edges */}
      <line x1="614" y1="78" x2="516" y2="96" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="614" y1="78" x2="614" y2="96" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="614" y1="78" x2="706" y2="96" stroke="var(--border-strong)" strokeWidth="1.5" />

      <line x1="516" y1="114" x2="516" y2="130" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="516" y1="148" x2="516" y2="164" stroke="var(--border-strong)" strokeWidth="1.5" />

      <line x1="706" y1="114" x2="652" y2="130" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="706" y1="114" x2="706" y2="130" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="706" y1="114" x2="760" y2="130" stroke="var(--border-strong)" strokeWidth="1.5" />

      <line x1="652" y1="148" x2="652" y2="164" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="760" y1="148" x2="760" y2="164" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Tree Nodes */}
      {[
        { lbl: 'E', x: 614, y: 69, tone: 'purple' },
        { lbl: 'E', x: 516, y: 105, tone: 'accent' },
        { lbl: '+', x: 614, y: 105, tone: 'plain' },
        { lbl: 'T', x: 706, y: 105, tone: 'purple' },
        { lbl: 'T→F', x: 516, y: 139, tone: 'plain' },
        { lbl: 'T→F', x: 652, y: 139, tone: 'plain' },
        { lbl: '*', x: 706, y: 139, tone: 'purple' },
        { lbl: 'F', x: 760, y: 139, tone: 'plain' },
        { lbl: 'a', x: 516, y: 173, tone: 'ok' },
        { lbl: 'b', x: 652, y: 173, tone: 'ok' },
        { lbl: '4', x: 760, y: 173, tone: 'ok' },
      ].map((n, i) => (
        <g key={`${n.lbl}-${i}`}>
          <rect
            x={n.x - 19}
            y={n.y - 9.5}
            width="38"
            height="19"
            rx="5"
            fill={
              n.tone === 'purple'
                ? 'var(--purple-soft)'
                : n.tone === 'accent'
                ? 'var(--accent-soft)'
                : n.tone === 'ok'
                ? 'var(--ok-soft)'
                : 'var(--bg-subtle)'
            }
            stroke={
              n.tone === 'purple'
                ? 'var(--purple)'
                : n.tone === 'accent'
                ? 'var(--accent)'
                : n.tone === 'ok'
                ? 'var(--ok)'
                : 'var(--border-strong)'
            }
            strokeWidth="1.4"
          />
          <text
            x={n.x}
            y={n.y + 3.5}
            textAnchor="middle"
            fontSize="9.4"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {n.lbl}
          </text>
        </g>
      ))}

      <rect x="434" y="194" width="360" height="30" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="614" y="213" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Tree nests a + (b * 4) so * binds deeper than +
      </text>
    </svg>
  );
}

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
      <rect x="44" y="54" width="40" height="16" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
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
    'Start from a concrete 3-line compiler tour and hand-traceable DFA/CFG examples, formalize alphabets, strings, and the Chomsky Hierarchy, prove why pure regular expressions cannot count nested delimiters via the Pumping Lemma, then build Deterministic and Nondeterministic Finite Automata (DFA/NFA) with Thompson construction, Rabin–Scott subset construction, and Hopcroft minimization.',
  status: 'ready',
  sections: [
    {
      id: 'alphabets-chomsky-and-regular-limits',
      number: '1.1.1',
      title: 'Compiler Pipeline On-Ramp, Alphabets, Chomsky Hierarchy & Regular Limits',
      depth: 'concept',
      summary:
        'See a concrete 3-line program turn into tokens, an Abstract Syntax Tree (AST), Intermediate Representation (IR), and machine code; trace a tiny 3-state DFA and 3-rule grammar by hand; classify languages across the Chomsky Hierarchy; and prove via the Pumping Lemma why finite automata cannot verify arbitrarily nested delimiters.',
      prerequisites: [],
      terms: [
        'Compiler, Lexer & Parser',
        'Token, AST, IR & Codegen',
        'Alphabet (Σ) & Formal Language (L ⊆ Σ*)',
        'Chomsky Hierarchy',
        'Regular Language',
        'Pumping Lemma',
      ],
      slides: [
        {
          id: 'compiler-3line-pipeline-tour',
          title: 'Zero-Assumption On-Ramp: How 3 Lines of Code Become Machine Code',
          subtitle:
            'Tracing let a = 2; let b = 3; return a + b * 4; step-by-step from raw characters to Tokens, AST, Intermediate Representation (IR), and x86-64 instructions',
          tag: 'On-Ramp · Big Picture',
          fragments: 2,
          takeaway:
            'A compiler splits syntax translation into two formal layers: a Lexer groups flat characters into Tokens (Regular languages), and a Parser nests Tokens into an AST tree (Context-Free Grammars) before IR lowering and Codegen emit machine instructions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CompilerPipelineTourSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Frontend Vocabulary (Source → Tree)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      <strong>Compiler:</strong> translates source text into executable machine code.{' '}
                      <strong>Alphabet (Σ):</strong> finite character set (e.g. ASCII bytes).{' '}
                      <strong>Formal Language (L ⊆ Σ*):</strong> the set of all valid character
                      strings. <strong>Token:</strong> a labeled word like <code>IDENT(&quot;a&quot;)</code>{' '}
                      or <code>INT(2)</code>. <strong>Lexer:</strong> scans raw characters into
                      Tokens. <strong>Parser:</strong> checks grammar structure and builds an{' '}
                      <strong>AST (Abstract Syntax Tree)</strong> such as{' '}
                      <code>Add(a, Mul(b, 4))</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Middle &amp; Backend Vocabulary (Tree → CPU)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                      <strong>IR (Intermediate Representation):</strong> a target-independent,
                      linear sequence of simple instructions (such as{' '}
                      <code>%t0 = mul i32 %b, 4; %t1 = add i32 %a, %t0</code>) used for
                      optimization. <strong>Codegen:</strong> lowers IR into CPU-specific{' '}
                      <strong>Machine Code</strong> (e.g. <code>imul eax, edi, 4; add eax, esi</code>
                      ). Chapter 1 focuses on the formal math behind the <strong>Lexer</strong> and{' '}
                      <strong>Parser</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to Compilers with zero prior assumptions. Imagine handing a CPU the raw
                three-line text <code>let a = 2; let b = 3; return a + b * 4;</code>. The processor
                cannot execute English keywords or operator precedence directly—it only executes
                binary instructions sitting in registers. A <strong>compiler</strong> bridges that
                gap in clean, modular stages.
              </p>
              <p>
                First, the source file is just a string of characters drawn from a finite{' '}
                <strong>alphabet Σ</strong> (such as ASCII bytes), and the programming language
                itself is a <strong>formal language L ⊆ Σ*</strong> (the subset of valid programs).
                The <strong>Lexer</strong> (scanner) reads characters left-to-right, strips
                whitespace, and emits flat <strong>Tokens</strong>: <code>LET</code>,{' '}
                <code>IDENT(&quot;a&quot;)</code>, <code>EQ</code>, <code>INT(2)</code>,{' '}
                <code>SEMI</code>, and so on. Second, the <strong>Parser</strong> consumes those
                Tokens and builds a hierarchical <strong>AST (Abstract Syntax Tree)</strong>:{' '}
                <code>Return(Add(Ident(&quot;a&quot;), Mul(Ident(&quot;b&quot;), Int(4))))</code>
                —making sure multiplication binds tighter than addition. Third, the compiler lowers
                the AST into target-independent <strong>IR (Intermediate Representation)</strong>{' '}
                operations (<code>%t0 = mul i32 %b, 4</code> followed by{' '}
                <code>%t1 = add i32 %a, %t0</code>). Finally, <strong>Codegen</strong> picks
                concrete CPU registers and emits <strong>Machine Code</strong> (
                <code>imul eax, edi, 4; add eax, esi; ret</code>).
              </p>
            </>
          ),
          references: [
            {
              label: 'Crafting Interpreters',
              authors: 'Nystrom, R.',
              venue: 'Genever Benning',
              year: 2021,
              note: 'Chapters 1–6 provide an intuitive walkthrough from source characters to tokens and ASTs.',
            },
          ],
          terms: [
            'Compiler, Lexer & Parser',
            'Token, AST, IR & Codegen',
            'Alphabet (Σ) & Formal Language (L ⊆ Σ*)',
          ],
        },
        {
          id: 'tiny-dfa-and-cfg-examples',
          title: 'Two Tiny Worked Examples: Finite Automaton vs. Context-Free Grammar',
          subtitle:
            'Hand-tracing a 3-state Deterministic Finite Automaton on "x1" alongside a 3-rule Context-Free Grammar deriving a + b * 4 before formal theory',
          tag: 'On-Ramp · Worked Traces',
          fragments: 2,
          takeaway:
            'Flat token shapes like identifiers use tiny finite-state machines with no stack, whereas nested expressions like a + b * 4 require recursive grammar rules that build tree depth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TinyDfaAndCfgSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Flat Tokens Need Finite Automata</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      An identifier matching <code>[a-z][a-z0-9]*</code> has no nesting: you only
                      need to remember &ldquo;have I seen a valid leading letter yet?&rdquo; Three
                      fixed states (<code>q0</code>, accepting <code>q1</code>, trap{' '}
                      <code>q_err</code>) suffice for identifiers of <em>any</em> length—1 byte or
                      10,000 bytes!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border, var(--purple))' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why Nested Expressions Need Grammars
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Expressions like <code>a + b * 4</code> or <code>((a + b) * 4)</code> can nest
                      arbitrarily deep, and <code>*</code> must group tighter than <code>+</code>.
                      Recursive grammar rules (<code>E → E + T | T</code>,{' '}
                      <code>T → T * F | F</code>) naturally encode tree depth and operator grouping.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before seeing formal tuple notation, trace both halves of the diagram by hand. In{' '}
                <strong>Panel A</strong>, we want to recognize valid variable names matching{' '}
                <code>[a-z][a-z0-9]*</code> (a lowercase letter followed by zero or more letters or
                digits). Start at <code>q0</code> and feed <code>&quot;x1&quot;</code> one character
                at a time: reading <code>&apos;x&apos;</code> moves from <code>q0</code> to{' '}
                <code>q1</code>; reading <code>&apos;1&apos;</code> follows the self-loop from{' '}
                <code>q1</code> back to <code>q1</code>. Because the input ends in double-circled{' '}
                <code>q1</code>, the DFA accepts <code>&quot;x1&quot;</code>! By contrast, feeding{' '}
                <code>&quot;1x&quot;</code> sends <code>q0</code> immediately into trap state{' '}
                <code>q_err</code> on the leading digit <code>&apos;1&apos;</code>, rejecting it.
              </p>
              <p>
                Now trace <strong>Panel B</strong> on <code>a + b * 4</code> using the 3-rule grammar{' '}
                <code>E → E + T | T</code>, <code>T → T * F | F</code>,{' '}
                <code>F → int | ident</code>. Starting at <code>E</code>, expand{' '}
                <code>E ⇒ E + T</code>. The left <code>E</code> becomes{' '}
                <code>T ⇒ F ⇒ a</code>, while the right <code>T</code> expands to{' '}
                <code>T * F ⇒ F * 4 ⇒ b * 4</code>. Notice how the resulting parse tree nests{' '}
                <code>b * 4</code> inside the right subtree of <code>+</code>—explaining why{' '}
                <strong>flat tokens use finite automata</strong> while{' '}
                <strong>nested trees require grammars</strong>.
              </p>
            </>
          ),
          references: [
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Chapters 2–3 introduce scanner automata and grammar parse trees from concrete examples.',
            },
          ],
          terms: ['Regular Language', 'Compiler, Lexer & Parser'],
        },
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
              <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                <MathFormula
                  tex="\Sigma = \text{finite alphabet},\quad \Sigma^* = \bigcup_{k \ge 0} \Sigma^k,\quad L \subseteq \Sigma^*"
                  display
                />
                <div
                  className="mono"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.25rem 0.9rem',
                    marginTop: '0.45rem',
                    fontSize: '0.74rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>Σ</strong>: finite set of indivisible characters (e.g. <code>&#123;a, b&#125;</code> or ASCII)
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Σ^k</strong>: all strings of exact length <code>k</code> over <code>Σ</code>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>ε</strong>: empty string of length 0 (<code>Σ^0 = &#123;ε&#125;</code>)
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Σ*</strong>: Kleene star — all finite strings of any length <code>k ≥ 0</code>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>L</strong>: a formal language (set of valid strings)
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>⊆</strong>: subset relation — every string in <code>L</code> comes from <code>Σ*</code>
                  </div>
                </div>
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
                Walk through the four nested rings of <code>ChomskyHierarchySvg</code> from the
                innermost, most restricted ring outward. Every outer tier strictly contains all
                languages of the inner tiers, because each step grants the recognizer a richer
                memory model:
              </p>
              <ol>
                <li>
                  <strong>Type 3 · Regular (Green innermost box):</strong> Recognized by a Finite
                  Automaton (DFA or NFA) with <strong>O(1) memory</strong>—just one fixed state
                  number. This handles flat lexical tokens like identifiers{' '}
                  <code>[a-z_][a-z0-9_]*</code>, integer literals, and <code>(a|b)*abb</code>.
                </li>
                <li>
                  <strong>Type 2 · Context-Free (Blue box):</strong> Adds a LIFO stack (Pushdown
                  Automaton, PDA), unlocking unbounded paired nesting like balanced{' '}
                  <code>(( ))</code>, nested <code>&lt;div&gt;...&lt;/div&gt;</code> tags, and
                  arithmetic parse trees.
                </li>
                <li>
                  <strong>Type 1 · Context-Sensitive (Amber box):</strong> Recognized by a
                  Linear-Bounded Automaton (LBA) whose tape grows linearly with input length{' '}
                  <code>n</code>, capturing cross-checking constraints such as{' '}
                  <code>a^n b^n c^n</code> or &ldquo;a variable must be declared before use.&rdquo;
                </li>
                <li>
                  <strong>Type 0 · Recursively Enumerable (Purple outermost box):</strong> Full
                  Turing Machine with an unbounded read/write tape—capable of arbitrary type-level
                  computation, but risking non-termination (halting checks).
                </li>
              </ol>
              <Callout kind="invariant" title="Memory Defines the Grammar Tier">
                Compilers deliberately keep the lexer in Type 3 for speed and the parser in Type 2
                for nesting, pushing Type 1 checks (&ldquo;is variable x declared?&rdquo;) into a
                later semantic-analysis pass using symbol tables!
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
          terms: ['Alphabet (Σ) & Formal Language (L ⊆ Σ*)', 'Chomsky Hierarchy', 'Regular Language'],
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
                To make the proof concrete, plug in small numbers: suppose someone claims a tiny{' '}
                <strong>p = 3-state DFA</strong> can validate balanced parentheses. Pick the
                adversarial string <code>w = &quot;((()))&quot;</code> (3 opens, 3 closes). As the
                machine reads just the first 3 opening parens <code>&quot;(((&quot;</code>, it
                passes through <strong>4</strong> state visits (<code>q₀</code> before input, plus
                one after each <code>&apos;(&apos;</code>). With only 3 distinct states available,
                the Pigeonhole Principle forces a repeat—say state 1 equals state 3! That gives{' '}
                <code>x = &quot;(&quot;</code>, loop <code>y = &quot;((&quot;</code> (length{' '}
                <code>k = 2</code>), and <code>z = &quot;)))&quot;</code>. Repeating the loop
                twice yields <code>xy²z = &quot;((((()))&quot;</code> (5 opens vs. 3 closes). The
                DFA ends in the exact same accepting state as <code>w</code>, accepting an
                unbalanced string—contradiction!
              </p>
              <p>
                In engineering practice, a DFA can match nesting up to a <em>fixed</em> depth
                (such as 3 levels) by duplicating states, but never <em>arbitrary</em> nesting.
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
                Walk the concrete string <code>&quot;abb&quot;</code> through both sides of{' '}
                <code>DfaVsNfaSvg</code> to feel the difference immediately:
              </p>
              <ul>
                <li>
                  <strong>On the NFA (Panel A):</strong> Start with active set{' '}
                  <code>&#123;q0&#125;</code>. On <code>&apos;a&apos;</code>, <code>q0</code> both
                  loops to <code>q0</code> AND guesses advancing to <code>q1</code>, giving active
                  set <code>&#123;q0, q1&#125;</code>. On the first <code>&apos;b&apos;</code>,{' '}
                  <code>q0</code> stays at <code>q0</code> and <code>q1</code> advances to{' '}
                  <code>q2</code>, giving <code>&#123;q0, q2&#125;</code>. On the second{' '}
                  <code>&apos;b&apos;</code>, <code>q0</code> loops to <code>q0</code> and{' '}
                  <code>q2</code> reaches accepting <code>q3</code>, yielding{' '}
                  <code>&#123;q0, q3&#125;*</code>—accepted because <code>q3 ∈ F</code>!
                </li>
                <li>
                  <strong>On the DFA (Panel B):</strong> Start in single state <code>A</code>. On{' '}
                  <code>&apos;a&apos;</code>, jump deterministically <code>A → B</code>; on the
                  first <code>&apos;b&apos;</code>, <code>B → C</code>; on the second{' '}
                  <code>&apos;b&apos;</code>, <code>C → D*</code> (double-circled accept state). One
                  integer index per byte!
                </li>
              </ul>
              <Callout kind="invariant" title="Equivalence Theorem (Rabin & Scott, 1959)">
                NFAs with <code>ε</code>-transitions recognize the exact same class of Regular
                languages as DFAs. Nondeterminism in finite automata never increases expressive
                power—only conciseness!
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
                Walk through every single panel of <code>ThompsonTemplatesSvg</code> from left to
                right:
              </p>
              <ol>
                <li>
                  <strong>Template 1 (Base: <code>a</code> or <code>ε</code>):</strong> Allocate a
                  fresh start state <code>i</code> and accept state <code>f</code> connected by one
                  labeled edge (<code>+2</code> states, <code>1</code> edge).
                </li>
                <li>
                  <strong>Template 2 (Concat: <code>R₁ R₂</code>):</strong> Wire the accept state{' '}
                  <code>f₁</code> of <code>N(R₁)</code> directly into the start state{' '}
                  <code>i₂</code> of <code>N(R₂)</code> (via <code>ε</code> or state merging, adding{' '}
                  <code>0</code> new states).
                </li>
                <li>
                  <strong>Template 3 (Union: <code>R₁ | R₂</code>):</strong> Wrap both fragments
                  with a new start <code>i</code> (splitting via two <code>ε</code>-edges into{' '}
                  <code>N(R₁)</code> and <code>N(R₂)</code>) and a new accept <code>f</code>{' '}
                  collecting both exits (<code>+2</code> states, <code>4</code> <code>ε</code>-edges).
                </li>
                <li>
                  <strong>Template 4 (Kleene Star: <code>R*</code>):</strong> Add a new{' '}
                  <code>i</code> and <code>f</code> around <code>N(R)</code>, plus two special{' '}
                  <code>ε</code>-wires: an upper back-edge repeating <code>N(R)</code> one or more
                  times, and a lower bypass edge <code>i → f</code> allowing zero repetitions (
                  <code>+2</code> states, <code>4</code> <code>ε</code>-edges).
                </li>
              </ol>
              <Callout kind="production" title="From AST to NFA in One Pass">
                Parse the regex into an Abstract Syntax Tree (AST) first (precedence:{' '}
                <code>*</code> &gt; concatenation &gt; <code>|</code>), then recursively assemble
                these 4 templates bottom-up in <code>O(|R|)</code> time.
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
                Two primitive operations drive every step of the trace above:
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
              <p>
                Walk through the 4 steps of the trace on <code>(a|b)*abb</code>: (1) We initialize the
                worklist with start state <code>A = ε-closure(&#123;q0&#125;) = &#123;q0&#125;</code>.
                (2) Popping <code>A</code>, <code>move(A, a) = &#123;q0, q1&#125;</code> discovers
                new DFA state <code>B</code>, while <code>move(A, b) = &#123;q0&#125;</code> reuses{' '}
                <code>A</code>. (3) Popping <code>B</code> yields <code>B</code> on{' '}
                <code>a</code> and new state <code>C = &#123;q0, q2&#125;</code> on <code>b</code>;
                popping <code>C</code> yields <code>B</code> on <code>a</code> and accepting{' '}
                <code>D = &#123;q0, q3&#125;*</code> on <code>b</code>. (4) Finally, popping{' '}
                <code>D</code> returns <code>B</code> on <code>a</code> and <code>A</code> on{' '}
                <code>b</code>—emptying the worklist with just <strong>4 reachable DFA states</strong>{' '}
                out of <code>2⁴ = 16</code> subsets!
              </p>
              <Callout kind="pitfall" title="The 2^n State-Explosion Hazard in Production">
                A 25-byte pattern like <code>.*a.&#123;20&#125;</code> compiles to ~22 NFA states,
                but its minimal DFA must remember a 21-bit sliding window of recent <code>a</code>s—requiring{' '}
                <strong>2²¹ = 2,097,152 states</strong> (over 2 GiB as an uncompressed 256-column{' '}
                <code>u32</code> table!). That is why Google RE2 and Rust <code>regex</code> never
                materialize the full DFA upfront.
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
                Walk through the partition splits step-by-step on the redundant 5-state DFA:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (<code>Π₀</code>):</strong> Separate accepting states{' '}
                  <code>&#123;q3&#125;</code> from non-accepting states{' '}
                  <code>&#123;q0, q1, q2, q4&#125;</code> (the empty string <code>ε</code> already
                  distinguishes them).
                </li>
                <li>
                  <strong>Step 2 (<code>Π₁</code>):</strong> Use splitter <code>&#123;q3&#125;</code>{' '}
                  on symbol <code>b</code>. Since <code>δ(q2, b) = q3</code> while{' '}
                  <code>q0, q1, q4</code> stay non-accepting, <code>q2</code> splits out into{' '}
                  <code>&#123;q2&#125;</code>.
                </li>
                <li>
                  <strong>Step 3 (<code>Π₂</code>):</strong> Use the newly separated{' '}
                  <code>&#123;q2&#125;</code> as a splitter on <code>b</code>. Only{' '}
                  <code>q1</code> transitions into <code>q2</code> on <code>b</code>, splitting{' '}
                  <code>q1</code> away from <code>&#123;q0, q4&#125;</code>.
                </li>
                <li>
                  <strong>Step 4 (Fixed point):</strong> On both <code>a</code> and <code>b</code>,{' '}
                  <code>q0</code> and <code>q4</code> jump to identical blocks—so no suffix can ever
                  tell them apart, collapsing them into one state.
                </li>
                <li>
                  <strong>Step 5 (Why <code>O(|Σ| n log n)</code>):</strong> Whenever a block{' '}
                  <code>B</code> splits into <code>B₁, B₂</code>, Hopcroft enqueues only the
                  smaller piece onto the splitter worklist; each state&apos;s block halves each time
                  it is enqueued, capping splitter appearances at <code>log₂ n</code>!
                </li>
              </ol>
              <Callout kind="production" title="DFA Equivalence in Network & Policy Verification">
                Because the <strong>Myhill–Nerode Theorem</strong> makes minimal DFAs canonical up
                to state renaming, cloud IAM and firewall verifiers can test whether two regex
                policies accept the exact same strings by minimizing both DFAs and checking graph
                isomorphism!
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
