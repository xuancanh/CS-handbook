import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function ConcreteVsAstSvg() {
  return (
    <svg
      viewBox="0 0 820 240"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of raw source string, Concrete Syntax Tree with delimiters, and Abstract Syntax Tree encoding pure precedence"
    >
      <defs>
        <marker id="ast-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Stage 1: Concrete Source String */}
      <rect x="12" y="12" width="214" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        1. Concrete Source Text
      </text>
      <text x="26" y="50" fontSize="9.5" fill="var(--text-muted)">
        Flat character stream (11 chars)
      </text>

      <rect x="26" y="68" width="186" height="40" rx="7" fill="var(--bg-code)" stroke="var(--border-strong)" />
      <text x="119" y="93" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ( 1 + 2 ) * 3
      </text>

      <rect x="26" y="124" width="186" height="88" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="36" y="144" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Equivalent strings:
      </text>
      <text x="36" y="162" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;(1+2)*3&quot;
      </text>
      <text x="36" y="179" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;((1 + 2)) * 3&quot;
      </text>
      <text x="36" y="198" fontSize="9.2" fill="var(--text-muted)">
        Whitespace &amp; parens vary
      </text>

      <line x1="228" y1="118" x2="256" y2="118" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ast-arr)" />

      {/* Stage 2: Concrete Syntax Tree (CST) */}
      <rect x="260" y="12" width="270" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="274" y="34" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        2. Concrete Syntax Tree (CST)
      </text>
      <text x="274" y="50" fontSize="9.5" fill="var(--text-muted)">
        Preserves every grammar rule &amp; token
      </text>

      {/* CST nodes */}
      <rect x="355" y="64" width="80" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="395" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Term
      </text>
      <line x1="395" y1="88" x2="328" y2="112" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="395" y1="88" x2="395" y2="112" stroke="var(--border-strong)" strokeWidth="1.3" />
      <line x1="395" y1="88" x2="462" y2="112" stroke="var(--border-strong)" strokeWidth="1.3" />

      <rect x="292" y="112" width="72" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="328" y="128" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Factor
      </text>
      <rect x="377" y="112" width="36" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="395" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        *
      </text>
      <rect x="426" y="112" width="72" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="462" y="128" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        3
      </text>

      <line x1="328" y1="136" x2="284" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="328" y1="136" x2="328" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="328" y1="136" x2="372" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />

      <rect x="270" y="162" width="28" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="284" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        (
      </text>
      <rect x="304" y="162" width="48" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="328" y="178" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        1 + 2
      </text>
      <rect x="358" y="162" width="28" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="372" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        )
      </text>

      <text x="395" y="210" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Parens &amp; wrapper nonterminals kept
      </text>

      <line x1="532" y1="118" x2="560" y2="118" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ast-arr)" />

      {/* Stage 3: Abstract Syntax Tree (AST) */}
      <rect x="564" y="12" width="244" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="578" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        3. Abstract Syntax Tree (AST)
      </text>
      <text x="578" y="50" fontSize="9.5" fill="var(--text-muted)">
        Parens stripped; nesting = grouping
      </text>

      <rect x="656" y="66" width="60" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="686" y="83" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Mul(*)
      </text>

      <line x1="686" y1="92" x2="632" y2="120" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="686" y1="92" x2="742" y2="120" stroke="var(--border-strong)" strokeWidth="1.5" />

      <rect x="602" y="120" width="60" height="26" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="632" y="137" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Add(+)
      </text>

      <rect x="716" y="120" width="52" height="26" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="742" y="137" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Lit(3)
      </text>

      <line x1="632" y1="146" x2="598" y2="174" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="632" y1="146" x2="666" y2="174" stroke="var(--border-strong)" strokeWidth="1.5" />

      <rect x="574" y="174" width="48" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="598" y="190" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Lit(1)
      </text>

      <rect x="642" y="174" width="48" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="666" y="190" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Lit(2)
      </text>

      <text x="686" y="216" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Semantic truth: Mul(Add(1, 2), 3)
      </text>
    </svg>
  );
}

function SyntaxVsSemanticsPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Compiler front-end pipeline distinguishing lexical errors, syntax errors, and semantic type errors such as 1 + true"
    >
      <defs>
        <marker id="syn-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="800" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Where Errors Strike: Lexer vs. Parser (BNF) vs. Semantics (Type Checker / Evaluator)
      </text>

      {/* Stage 1: Lexer */}
      <rect x="26" y="48" width="234" height="144" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="40" y="69" fontSize="10.8" fontWeight="700" fill="var(--text)">
        1. Lexer (Tokens)
      </text>
      <text x="40" y="86" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Input: &quot;1 + true&quot; → [1, +, true]
      </text>
      <rect x="38" y="100" width="210" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="48" y="118" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Lexical Error: &quot;123@abc&quot;
      </text>
      <text x="48" y="135" fontSize="9.2" fill="var(--text-secondary)">
        Illegal character / malformed token
      </text>
      <text x="143" y="172" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1 + true PASSES Lexer ✓
      </text>

      <line x1="262" y1="120" x2="290" y2="120" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#syn-arr)" />

      {/* Stage 2: Parser */}
      <rect x="294" y="48" width="234" height="144" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="308" y="69" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        2. Parser (BNF Grammar)
      </text>
      <text x="308" y="86" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        e ::= n | b | e + e  (CFG)
      </text>
      <rect x="306" y="100" width="210" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="316" y="118" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Syntax Error: &quot;1 + * 2&quot;
      </text>
      <text x="316" y="135" fontSize="9.2" fill="var(--text-secondary)">
        Fails grammar production rules
      </text>
      <text x="411" y="172" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1 + true BUILDS AST ✓
      </text>

      <line x1="530" y1="120" x2="558" y2="120" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#syn-arr)" />

      {/* Stage 3: Semantics */}
      <rect x="562" y="48" width="232" height="144" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="576" y="69" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        3. Static / Dynamic Semantics
      </text>
      <text x="576" y="86" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        AST: Add(Int(1), Bool(true))
      </text>
      <rect x="574" y="100" width="208" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="584" y="118" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Semantic Error: Int + Bool!
      </text>
      <text x="584" y="135" fontSize="9.2" fill="var(--text-secondary)">
        Ill-typed / stuck runtime state
      </text>
      <text x="678" y="172" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1 + true FAILS Here ✗
      </text>
    </svg>
  );
}

function InferenceRuleAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Anatomy of an inference rule with premises above a horizontal bar and conclusion below, plus a derivation tree for 1 + (2 + 3)"
    >
      {/* Left: Single Rule Anatomy */}
      <rect x="12" y="10" width="386" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Anatomy of an Inference Rule
      </text>
      <text x="28" y="48" fontSize="9.8" fill="var(--text-muted)">
        &quot;If every premise above the bar holds, the conclusion holds&quot;
      </text>

      {/* Premises */}
      <rect x="34" y="64" width="142" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="105" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Γ ⊢ e₁ : Int
      </text>
      <rect x="192" y="64" width="142" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="263" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Γ ⊢ e₂ : Int
      </text>

      {/* Horizontal Bar + Name */}
      <line x1="28" y1="112" x2="338" y2="112" stroke="var(--text)" strokeWidth="2.2" />
      <rect x="344" y="100" width="46" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="367" y="116" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        T-Add
      </text>

      {/* Conclusion */}
      <rect x="86" y="128" width="196" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="184" y="149" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Γ ⊢ e₁ + e₂ : Int
      </text>

      {/* Axiom note */}
      <rect x="28" y="174" width="354" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="205" y="196" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Axiom (0 premises):  ─────── [T-Int]   Γ ⊢ n : Int
      </text>

      {/* Right: Stacked Derivation Tree */}
      <rect x="414" y="10" width="394" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="430" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Derivation Tree for ⊢ 1 + (2 + 3) : Int
      </text>
      <text x="430" y="48" fontSize="9.8" fill="var(--text-muted)">
        Stack rules bottom-up until every branch ends in an Axiom
      </text>

      {/* Top Axiom leaves */}
      <line x1="566" y1="74" x2="634" y2="74" stroke="var(--text)" strokeWidth="1.6" />
      <text x="642" y="77" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">T-Int</text>
      <text x="600" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊢ 2 : Int
      </text>

      <line x1="690" y1="74" x2="758" y2="74" stroke="var(--text)" strokeWidth="1.6" />
      <text x="766" y="77" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">T-Int</text>
      <text x="724" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊢ 3 : Int
      </text>

      {/* Mid bar for 2+3 */}
      <line x1="560" y1="106" x2="762" y2="106" stroke="var(--text)" strokeWidth="1.8" />
      <text x="768" y="109" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">T-Add</text>
      <text x="661" y="126" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊢ (2 + 3) : Int
      </text>

      {/* Left Axiom leaf for 1 */}
      <line x1="436" y1="106" x2="508" y2="106" stroke="var(--text)" strokeWidth="1.6" />
      <text x="514" y="109" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">T-Int</text>
      <text x="472" y="126" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⊢ 1 : Int
      </text>

      {/* Root bar */}
      <line x1="432" y1="142" x2="758" y2="142" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="766" y="146" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        T-Add
      </text>

      <rect x="498" y="154" width="214" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="605" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ⊢ 1 + (2 + 3) : Int ✓
      </text>

      <text x="611" y="206" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Valid iff ALL top leaves are proved axioms (no open assumptions)
      </text>
    </svg>
  );
}

const RUST_AST_EVAL_CODE = `#[derive(Debug, Clone)]
enum Expr {
    Int(i64),
    Bool(bool),
    Add(Box<Expr>, Box<Expr>),
}

#[derive(Debug, PartialEq)]
enum Val { Int(i64), Bool(bool) }

fn eval(e: &Expr) -> Result<Val, &'static str> {
    match e {
        Expr::Int(n)  => Ok(Val::Int(*n)),
        Expr::Bool(b) => Ok(Val::Bool(*b)),
        Expr::Add(lhs, rhs) => match (eval(lhs)?, eval(rhs)?) {
            (Val::Int(a), Val::Int(b)) => Ok(Val::Int(a + b)),
            _ => Err("Semantic Error: '+' requires Int operands!"),
        },
    }
}
// Expr::Add(Box::new(Expr::Int(1)), Box::new(Expr::Bool(true)))
// Parses cleanly into an AST, then fails eval() with Semantic Error!`;

export const syntaxBnfAndInductiveJudgmentsTopic: Topic = {
  id: 'syntax-bnf-inductive-judgments',
  number: '1.1',
  title: 'Concrete vs. Abstract Syntax, BNF Grammars & Inductive Judgments',
  summary:
    'Separate flat character strings from tree structure: Concrete vs. Abstract Syntax Trees (ASTs), Backus–Naur Form (BNF) ambiguity resolution, syntax vs. semantic errors (1 + true), structural induction over AST depth, and horizontal-bar inference rules.',
  status: 'ready',
  sections: [
    {
      id: 'syntax-concrete-abstract-bnf',
      number: '1.1.1',
      title: 'Concrete Strings, Abstract Syntax Trees & Backus–Naur Form',
      depth: 'concept',
      summary:
        'Distinguish raw source strings and Concrete Syntax Trees from Abstract Syntax Trees (ASTs), read Backus–Naur Form (BNF) grammars, resolve precedence ambiguity, and separate syntax errors from semantic errors like 1 + true.',
      prerequisites: [],
      terms: [
        'Concrete Syntax Tree (CST)',
        'Abstract Syntax Tree (AST)',
        'Backus–Naur Form (BNF)',
        'Extended Backus–Naur Form (EBNF)',
        'Context-Free Grammar (CFG)',
        'Syntax vs. Semantic Error',
      ],
      slides: [
        {
          id: 'concrete-vs-abstract-syntax',
          title: 'From Character Streams to Abstract Syntax Trees (ASTs)',
          subtitle:
            'Why Programming Language (PL) semantics strips whitespace and parentheses to reason over tree structure',
          tag: 'Concept · Syntax Foundations',
          fragments: 2,
          takeaway:
            'Concrete syntax is how humans serialize code as text; the Abstract Syntax Tree (AST) strips formatting noise and encodes operator grouping directly in tree nesting.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Start Here · Vocabulary Primer (Why Text Is Not Enough)
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Suppose a programmer writes <code>(1 + 2) * 3</code> while another writes <code>((1+2))*3</code>. Both
                  strings look different character-by-character, yet both mean <em>&ldquo;add 1 and 2 first, then multiply by 3.&rdquo;</em>{' '}
                  A language front-end separates <strong>Syntax</strong> (which character strings are well-formed) from{' '}
                  <strong>Semantics</strong> (what meaning an expression computes) in two steps: a <strong>Lexer</strong>{' '}
                  groups characters into words (<em>tokens</em> like <code>(</code>, <code>1</code>, <code>+</code>), and a{' '}
                  <strong>Parser</strong> builds a tree using grammar labels (like <code>Term</code> and{' '}
                  <code>Factor</code>)—first a full <strong>Concrete Syntax Tree (CST)</strong>, then a clean{' '}
                  <strong>Abstract Syntax Tree (AST)</strong>.
                </p>
              </div>
              <ConcreteVsAstSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Concrete Syntax Tree (CST) = Textual Fidelity</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A Concrete Syntax Tree (CST) records every token, parenthesis, semicolon, and intermediate
                      grammar wrapper (<code>Factor</code>, <code>Term</code>). It depends on surface notation like{' '}
                      <code>(1 + 2) * 3</code> vs. <code>1+2</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Abstract Syntax Tree (AST) = Semantic Truth
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      An Abstract Syntax Tree (AST) keeps only meaning-bearing nodes: <code>Mul(Add(1, 2), 3)</code>.
                      Parentheses disappear because nesting already specifies evaluation grouping. Every semantic rule
                      operates on the AST, never raw text!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left-to-right across the diagram above to see how a compiler turns raw text into a clean mathematical
                object:
              </p>
              <ol>
                <li>
                  <strong>Panel 1 (Concrete Source Text):</strong> The input <code>( 1 + 2 ) * 3</code> is just 11 flat
                  characters. Equivalent texts like <code>(1+2)*3</code> or <code>((1 + 2)) * 3</code> differ in spaces
                  and redundant parentheses, so we cannot define execution rules directly on characters.
                </li>
                <li>
                  <strong>Panel 2 (Concrete Syntax Tree, CST):</strong> After the Lexer turns characters into tokens, the
                  Parser applies grammar rules (using intermediate labels like <code>Term</code> and <code>Factor</code>{' '}
                  that we formalize on Slide 2) and keeps <em>every</em> token—including the orange <code>(</code> and{' '}
                  <code>)</code> leaves—so an editor formatter could print the exact original source back.
                </li>
                <li>
                  <strong>Panel 3 (Abstract Syntax Tree, AST):</strong> Semantics discards punctuation and wrapper labels.
                  Because <code>Add(+)</code> sits directly underneath the left child of <code>Mul(*)</code>, the tree
                  structure itself guarantees <code>1 + 2</code> is evaluated before multiplying by <code>3</code>—no
                  parentheses needed!
                </li>
              </ol>
            </>
          ),
          terms: ['Concrete Syntax Tree (CST)', 'Abstract Syntax Tree (AST)'],
          references: [
            {
              label: 'Compilers: Principles, Techniques, and Tools (2nd ed.)',
              authors: 'Aho, A. V., Lam, M. S., Sethi, R., & Ullman, J. D.',
              venue: 'Addison-Wesley, Ch. 2 & Ch. 4 (Syntax Analysis & ASTs)',
              year: 2006,
            },
          ],
        },
        {
          id: 'bnf-ebnf-and-ambiguity',
          title: 'Backus–Naur Form (BNF) Grammars & Operator Ambiguity',
          subtitle:
            'Inductive grammar productions define infinite languages—and stratification eliminates conflicting parse trees',
          tag: 'Theory · Grammars',
          fragments: 0,
          takeaway:
            'An ambiguous Backus–Naur Form (BNF) grammar yields two distinct ASTs for one string (1 + 2 * 3); stratifying precedence levels (Expr → Term → Factor) restores unique trees.',
          visual: (
            <Derivation
              title="Eliminating Ambiguity in Backus–Naur Form (BNF) for 1 + 2 * 3"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Ambiguous BNF Grammar (Single Nonterminal e)',
                  tex: 'e ::= n \\mid e + e \\mid e * e',
                  note: 'Read "::=" as "can be formed by" and "|" as "or". Every occurrence of e expands recursively—creating infinitely many valid expressions from 3 finite rules.',
                },
                {
                  label: 'Ambiguity Disaster on "1 + 2 * 3"',
                  tex: '(1 + 2) * 3 = 9 \\quad \\text{vs.} \\quad 1 + (2 * 3) = 7',
                  note: 'Because both + and * sit at the same grammar level e, "1 + 2 * 3" admits TWO valid parse trees! Without fixing ambiguity, semantics is not even well-defined.',
                },
                {
                  label: 'Stratified Unambiguous BNF (Precedence + Left-Associativity)',
                  tex: 'E ::= E + T \\mid T \\qquad T ::= T * F \\mid F \\qquad F ::= n \\mid (E)',
                  note: 'Forcing * inside T (Term) and + inside E (Expr) means * binds tighter than +, and putting E/T on the left enforces left-associativity: 1 + 2 + 3 = (1 + 2) + 3.',
                },
                {
                  label: 'Extended Backus–Naur Form (EBNF) Shorthand',
                  tex: 'E ::= T\\; (\\text{"+"} \\; T)^* \\qquad T ::= F\\; (\\text{"*"} \\; F)^*',
                  note: 'Extended Backus–Naur Form (EBNF) adds repetition (*), one-or-more (+), and optionality (?) without changing expressive power beyond Context-Free Grammars.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Backus–Naur Form (BNF)</strong> was created by John Backus (1959) and refined by Peter Naur
                (1960) to specify the syntax of ALGOL 60 mathematically instead of in ambiguous English prose. Every
                modern language reference (Rust Reference, ECMAScript spec, Python Grammar) still uses BNF or{' '}
                <strong>Extended Backus–Naur Form (EBNF)</strong>.
              </p>
              <Callout kind="production" title="How Real Parsers Avoid 15-Level BNF Stratification">
                Writing 15 nested nonterminals in C/Rust for every operator precedence level makes recursive-descent
                parsers slow and verbose. Production parsers (like <code>rustc</code>, <code>V8</code>, and{' '}
                <code>Clang</code>) instead use <strong>Pratt Parsing</strong> (Top-Down Operator Precedence, Vaughan
                Pratt 1973): a simple loop driven by a numeric binding-power table that parses binary operators in{' '}
                <MathFormula tex="O(n)" /> time without deep wrapper calls!
              </Callout>
            </>
          ),
          terms: ['Backus–Naur Form (BNF)', 'Extended Backus–Naur Form (EBNF)'],
          references: [
            {
              label: 'Revised Report on the Algorithmic Language ALGOL 60',
              authors: 'Naur, P. (Ed.)',
              venue: 'Communications of the ACM, 6(1), pp. 1–17',
              year: 1963,
            },
            {
              label: 'Top Down Operator Precedence',
              authors: 'Pratt, V. R.',
              venue: 'ACM POPL, pp. 41–51',
              year: 1973,
            },
          ],
        },
        {
          id: 'syntax-vs-semantics-errors',
          title: 'Syntax Errors vs. Semantic Errors: Why 1 + true Parses Cleanly',
          subtitle:
            'Context-Free Grammars (CFGs) validate tree shape only—type validity and runtime meaning belong to semantics',
          tag: 'Concept · Syntax vs. Semantics',
          fragments: 3,
          takeaway:
            'An expression like 1 + true satisfies the BNF Context-Free Grammar (CFG) and builds a valid AST Add(1, true), yet fails static/dynamic semantics because + is undefined on Int and Bool.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SyntaxVsSemanticsPipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Lexical vs. Syntax Errors</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Lexical errors reject invalid tokens (<code>123@abc</code>). Syntax errors reject valid tokens
                      arranged against the BNF grammar (<code>1 + * 2</code> or unclosed <code>(1 + 2</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Why BNF Ignores Types</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Under <MathFormula tex="e ::= n \mid b \mid e + e" />, both operands of <code>+</code> are
                      simply expressions <code>e</code>. Tracking whether an identifier or subexpression evaluates to{' '}
                      <code>Int</code> vs. <code>Bool</code> is context-sensitive—and belongs in type rules!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. 1 + true Is Syntactically Valid!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>1 + true</code> parses cleanly into <code>Add(Int(1), Bool(true))</code>. Only when static
                      type checking (or dynamic evaluation) runs does the compiler/VM flag a{' '}
                      <strong>semantic error</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the three pipeline boxes in the diagram left-to-right to pinpoint where each bug strikes:
              </p>
              <ol>
                <li>
                  <strong>1. Lexer (Tokens):</strong> Scans characters into valid words. Input <code>123@abc</code> fails
                  here because <code>@</code> is not a recognized token. Input <code>1 + true</code> passes cleanly as
                  three valid tokens: <code>[1, +, true]</code>.
                </li>
                <li>
                  <strong>2. Parser (BNF Grammar):</strong> Checks whether the token stream fits the Context-Free Grammar
                  (CFG) shapes <code>e ::= n | b | e + e</code>. Input <code>1 + * 2</code> fails here because two
                  binary operators sit adjacent. Input <code>1 + true</code> matches <code>e + e</code> with{' '}
                  <code>e₁ = 1</code> and <code>e₂ = true</code>, building the AST <code>Add(Int(1), Bool(true))</code>!
                </li>
                <li>
                  <strong>3. Static / Dynamic Semantics:</strong> Only now do type rules or an evaluator inspect what the
                  AST <em>means</em>—discovering that <code>+</code> requires two integers and flagging{' '}
                  <code>Int + Bool</code> as a semantic error.
                </li>
              </ol>
              <Callout kind="pitfall" title="Silent Coercion vs. Stuck Error in Production Languages">
                Notice how different languages give <em>different semantics</em> to the exact same valid AST{' '}
                <code>Add(1, true)</code>:
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.2rem' }}>
                  <li>
                    <strong>Rust / OCaml / Haskell:</strong> Reject statically during type checking (never reaches
                    runtime).
                  </li>
                  <li>
                    <strong>Python:</strong> Raises <code>TypeError</code> at runtime? Wait—in Python, <code>bool</code>{' '}
                    subclasses <code>int</code>, so <code>1 + True == 2</code>, whereas <code>1 + &quot;a&quot;</code>{' '}
                    raises <code>TypeError</code>!
                  </li>
                  <li>
                    <strong>JavaScript:</strong> Implicitly coerces <code>1 + true === 2</code> and{' '}
                    <code>&quot;1&quot; + true === &quot;1true&quot;</code>—trading early error detection for silent
                    coercion surprises.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Context-Free Grammar (CFG)', 'Syntax vs. Semantic Error'],
          references: [
            {
              label: 'Types and Programming Languages (TAPL)',
              authors: 'Pierce, B. C.',
              venue: 'MIT Press, Ch. 3 & Ch. 8 (Untyped Arithmetic Expressions & Typed Arithmetic)',
              year: 2002,
            },
          ],
        },
        {
          id: 'check-syntax-vs-semantics',
          title: 'Diagnostic Check: BNF Ambiguity & Syntax vs. Semantics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          takeaway:
            'BNF parses tree structure only; 1 + true builds a valid AST and fails later in static or dynamic semantics, whereas 1 + * 2 fails parsing.',
          visual: (
            <CheckQuestion
              scenario="Given the BNF grammar:  e ::= n | true | false | e + e | e * e,  a compiler receives two inputs:  Input A = '1 + true'  and  Input B = '1 + * 2'."
              prompt="How does a standard compiler front-end classify Input A and Input B?"
              options={[
                {
                  id: 'a',
                  label: 'Both Input A and Input B are syntax errors rejected by the BNF parser',
                  detail: 'BNF forbids adding an integer literal and a boolean literal.',
                },
                {
                  id: 'b',
                  label: 'Input A is a lexical error; Input B builds an AST and fails type checking',
                  detail: 'true is not a numeric token in arithmetic expressions.',
                },
                {
                  id: 'c',
                  label: 'Input A parses into a valid AST and fails semantics; Input B is a syntax error',
                  detail: 'Add(1, true) matches e + e, whereas + followed by * violates the BNF productions.',
                },
                {
                  id: 'd',
                  label: 'Both build valid ASTs because the lexer recognized every character',
                  detail: 'Valid tokens always produce a valid Context-Free parse tree.',
                },
              ]}
              correctId="c"
              explanation="Input A ('1 + true') matches e ::= e + e with e₁ = 1 and e₂ = true, so it produces a valid Abstract Syntax Tree Add(Int(1), Bool(true)) and only fails later during type checking or evaluation (a semantic error). Input B ('1 + * 2') has valid tokens [1, +, *, 2], but '+' followed immediately by '*' matches no production in the BNF grammar, so the parser rejects it as a syntax error."
            />
          ),
          notes: (
            <>
              <p>
                Walk through why Option C is right step by step: a parser only checks whether tokens fit the BNF
                grammar productions <code>e ::= n | true | false | e + e | e * e</code>. Because <code>1</code> and{' '}
                <code>true</code> are both valid base expressions, <code>1 + true</code> cleanly builds the AST node{' '}
                <code>Add(Int(1), Bool(true))</code>—and fails only later during type checking or evaluation (a semantic
                error). By contrast, <code>1 + * 2</code> puts two binary operators back-to-back, which matches no BNF
                production and fails immediately in the parser.
              </p>
              <p>
                Also observe that the grammar <code>e ::= n | true | false | e + e | e * e</code> is{' '}
                <strong>ambiguous</strong> on inputs like <code>1 + 2 * 3</code> unless stratified into separate
                precedence nonterminals or paired with operator-precedence rules.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'structural-induction-and-inference-rules',
      number: '1.1.2',
      title: 'Structural Induction & Inference-Rule Derivations',
      depth: 'mechanism',
      summary:
        'Prove theorems over infinitely many ASTs using structural induction, read horizontal-bar inference rules (premises over conclusion) and derivation trees, translate BNF into Rust AST evaluators, and inspect 2024–2026 lossless CSTs (Tree-sitter / rowan).',
      prerequisites: ['Section 1.1.1 (Concrete vs. Abstract Syntax & BNF)'],
      terms: [
        'Structural Induction',
        'Inductive Hypothesis (IH)',
        'Inference Rule',
        'Derivation Tree',
        'Generalized Left-to-Right Rightmost (GLR)',
      ],
      slides: [
        {
          id: 'structural-induction-on-asts',
          title: 'Structural Induction: Proving Properties Over Every AST',
          subtitle:
            'Every BNF rule induces a proof obligation: prove base cases on leaves, assume Inductive Hypothesis (IH) on subtrees',
          tag: 'Theory · Proof Method',
          fragments: 0,
          takeaway:
            'Structural induction mirrors an Abstract Syntax Tree (AST) grammar 1-to-1: prove P(e) for atomic leaves, then show P holds for each compound node assuming P on its strict subtrees.',
          visual: (
            <Derivation
              title="Structural Induction on AST e ::= n | e₁ + e₂ | e₁ * e₂  (Prove: leaves(e) = ops(e) + 1)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Theorem Statement P(e) & Recursive Definitions',
                  tex: '\\text{leaves}(n)=1,\\; \\text{ops}(n)=0 \\qquad \\text{leaves}(e_1 \\oplus e_2)=\\text{leaves}(e_1)+\\text{leaves}(e_2)',
                  note: 'And ops(e₁ ⊕ e₂) = ops(e₁) + ops(e₂) + 1 (where ⊕ ∈ {+, *}). We want to prove P(e): leaves(e) = ops(e) + 1 for ALL expressions e in the grammar.',
                },
                {
                  label: 'Base Case (Leaf Constructor e = n)',
                  tex: '\\text{leaves}(n) = 1 = 0 + 1 = \\text{ops}(n) + 1 \\quad \\checkmark',
                  note: 'Every AST leaf has 1 number and 0 operators. The invariant holds immediately at depth 0.',
                },
                {
                  label: 'Inductive Hypothesis (IH) on Strict Subtrees',
                  tex: '\\text{Assume } P(e_1):\\; \\text{leaves}(e_1)=\\text{ops}(e_1)+1 \\quad \\text{and} \\quad P(e_2):\\; \\text{leaves}(e_2)=\\text{ops}(e_2)+1',
                  note: 'Because e₁ and e₂ are strictly smaller subtrees (smaller AST depth) than e₁ ⊕ e₂, induction permits assuming P(e₁) and P(e₂).',
                },
                {
                  label: 'Inductive Step (Compound Node e = e₁ ⊕ e₂)',
                  tex: '\\text{leaves}(e) = (\\text{ops}(e_1)+1) + (\\text{ops}(e_2)+1) = (\\text{ops}(e_1)+\\text{ops}(e_2)+1) + 1 = \\text{ops}(e)+1 \\quad \\checkmark',
                  note: 'Since every BNF case (n, +, *) is covered, P(e) holds for ALL infinitely many ASTs! (Equivalent to strong mathematical induction on AST depth or size.)',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In Programming Language (PL) Semantics, you almost never write "induction on integer <MathFormula tex="n" />"
                alone—instead, you use <strong>Structural Induction</strong> directly over the BNF constructors of
                expressions, types, or derivation trees.
              </p>
              <p>
                Why is structural induction guaranteed valid? Because every finite AST has a finite depth{' '}
                <MathFormula tex="d(e) \in \mathbb{N}" /> where <MathFormula tex="d(n) = 0" /> and{' '}
                <MathFormula tex="d(e_1 \oplus e_2) = 1 + \max(d(e_1), d(e_2))" />. Every recursive call descends to a
                subtree of strictly smaller depth, so the recursion is well-founded and must terminate!
              </p>
            </>
          ),
          terms: ['Structural Induction', 'Inductive Hypothesis (IH)'],
          references: [
            {
              label: 'The Formal Semantics of Programming Languages',
              authors: 'Winskel, G.',
              venue: 'MIT Press, Ch. 3 (Induction Principles)',
              year: 1993,
            },
          ],
        },
        {
          id: 'inference-rules-and-derivation-trees',
          title: 'Inference Rules & Derivation Trees',
          subtitle:
            'Reading horizontal-bar judgments (premises above, conclusion below) to define types and evaluation unambiguously',
          tag: 'Theory · Judgments',
          fragments: 2,
          takeaway:
            'An inference rule asserts that if all premises above the bar are derivable, then the conclusion below is derivable; stacking rules produces a finite proof tree ending in axioms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <InferenceRuleAnatomySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. How to Read the Horizontal Bar</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="\frac{P_1 \quad P_2}{C}" />, read top-to-bottom as{' '}
                      <em>&ldquo;IF <MathFormula tex="P_1" /> and <MathFormula tex="P_2" /> above the bar hold, THEN{' '}
                      <MathFormula tex="C" /> below the bar holds.&rdquo;</em> The label in brackets (like{' '}
                      <code>[T-Add]</code>) names the rule. A bar with <strong>nothing above it</strong> is an{' '}
                      <strong>axiom</strong> (always true, like <MathFormula tex="\Gamma \vdash n : \text{Int}" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Turnstile Context (Γ ⊢ e : τ) &amp; Proof Trees
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The symbol <MathFormula tex="\vdash" /> (turnstile) separates assumptions on the left—the
                      environment <MathFormula tex="\Gamma" /> (e.g., <MathFormula tex="\{x : \text{Int}\}" />)—from the
                      claim <MathFormula tex="e : \tau" /> (&ldquo;expression <MathFormula tex="e" /> has type{' '}
                      <MathFormula tex="\tau" />&rdquo;) on the right. To prove a root claim, apply rules bottom-up until
                      every top branch ends in an axiom!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Inference rules are the universal notation of PL papers, type systems, and operational semantics. Walk
                through both panels of the diagram above slowly:
              </p>
              <ol>
                <li>
                  <strong>Panel A (Single Rule Anatomy):</strong> Rule <code>[T-Add]</code> has two blue premises side by
                  side above the horizontal bar (<MathFormula tex="\Gamma \vdash e_1 : \text{Int}" /> and{' '}
                  <MathFormula tex="\Gamma \vdash e_2 : \text{Int}" />) and one green conclusion below the bar (
                  <MathFormula tex="\Gamma \vdash e_1 + e_2 : \text{Int}" />). Read it aloud as: <em>&ldquo;Under
                  assumptions Γ, if e₁ has type Int and e₂ has type Int, then e₁ + e₂ has type Int.&rdquo;</em> Notice
                  the axiom <code>[T-Int]</code> at the bottom: its top is blank because every integer literal{' '}
                  <code>n</code> unconditionally has type <code>Int</code>.
                </li>
                <li>
                  <strong>Panel B (Stacked Derivation Tree for <code>⊢ 1 + (2 + 3) : Int</code>):</strong> Start at the
                  green root goal at the bottom (<code>⊢ 1 + (2 + 3) : Int</code>) and work <em>upward</em>. Matching{' '}
                  <code>[T-Add]</code> splits the goal into two subgoals: <code>⊢ 1 : Int</code> (closed immediately by{' '}
                  <code>[T-Int]</code>) and <code>⊢ (2 + 3) : Int</code>. Applying <code>[T-Add]</code> again splits{' '}
                  <code>2 + 3</code> into <code>⊢ 2 : Int</code> and <code>⊢ 3 : Int</code>, both closed by{' '}
                  <code>[T-Int]</code>!
                </li>
              </ol>
              <MathFormula
                tex="\frac{}{\Gamma \vdash n : \text{Int}}\;\text{[T-Int]} \qquad \frac{\Gamma \vdash e_1 : \text{Int} \quad \Gamma \vdash e_2 : \text{Int}}{\Gamma \vdash e_1 + e_2 : \text{Int}}\;\text{[T-Add]}"
                display
              />
              <p>
                Notice what happens if you try to build a derivation tree for <code>1 + true</code>: the left branch
                closes with <code>[T-Int]</code>, but the right branch has <code>⊢ true : Bool</code>—no rule derives{' '}
                <code>⊢ true : Int</code>! Because no finite derivation tree exists, <code>1 + true</code> is{' '}
                <strong>ill-typed</strong>.
              </p>
            </>
          ),
          terms: ['Inference Rule', 'Derivation Tree'],
          references: [
            {
              label: 'A Structural Approach to Operational Semantics',
              authors: 'Plotkin, G. D.',
              venue: 'Journal of Logic and Algebraic Programming, 60–61 (orig. 1981 DAIMI FN-19)',
              year: 2004,
            },
          ],
        },
        {
          id: 'bnf-to-rust-ast-and-sota',
          title: 'From Inductive Rules to Rust AST Code & 2024–2026 Lossless CSTs',
          subtitle:
            'Every BNF production becomes an algebraic enum variant—plus how modern Integrated Development Environments (IDEs) parse broken edits',
          tag: 'Mechanism & SOTA · Compilers',
          fragments: 0,
          takeaway:
            'BNF grammars map directly to Rust enum ASTs and pattern-matched evaluators, while 2024–2026 IDEs use lossless Green/Red CSTs (rowan) and Generalized Left-to-Right Rightmost (GLR) parsers (Tree-sitter) for incremental edits.',
          visual: (
            <CodeWalkthrough
              title="BNF Grammar → Rust AST Enum & Structural Evaluator"
              filename="ast_eval.rs"
              language="rust"
              code={RUST_AST_EVAL_CODE}
              steps={[
                {
                  title: 'BNF Constructors → Enum Variants',
                  lines: [1, 2, 3, 4, 5, 6],
                  tag: 'AST Data Type',
                  explanation:
                    'Each production in e ::= n | b | e + e becomes an algebraic enum variant. Box<Expr> gives finite size on the stack while allowing arbitrary tree depth on the heap.',
                },
                {
                  title: 'Base Cases (Leaves n, b)',
                  lines: [11, 12, 13],
                  tag: 'Axioms',
                  explanation:
                    'Just like base cases in structural induction and axiom rules [E-Int]/[E-Bool], literals evaluate immediately in O(1) without recursive calls.',
                },
                {
                  title: 'Inductive Step + Semantic Guard',
                  lines: [14, 15, 16, 17],
                  tag: 'Semantic Check',
                  explanation:
                    'Recursive calls eval(lhs)? and eval(rhs)? mirror rule premises. If either evaluates to Bool (like 1 + true), pattern matching rejects the AST as a Semantic Error!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <Callout kind="research" title="2024–2026 SOTA: Lossless CSTs (rowan) & Incremental GLR (Tree-sitter)">
                Traditional compilers discard whitespace and fail on the first syntax error—fatal for an{' '}
                <strong>Integrated Development Environment (IDE)</strong> where the code you are typing is broken
                half the time! Modern language tooling solves this with two breakthroughs:
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.2rem' }}>
                  <li>
                    <strong>Green/Red Lossless CSTs (<code>rust-analyzer</code>’s <code>rowan</code>):</strong> Store
                    every token and whitespace byte in immutable, structurally shared &ldquo;green&rdquo; subtrees so
                    single-keystroke edits re-parse only <MathFormula tex="O(\log n)" /> nodes, then project typed AST
                    views lazily without allocating new trees.
                  </li>
                  <li>
                    <strong>Incremental Generalized Left-to-Right Rightmost (GLR) Parsing (<code>Tree-sitter</code>):</strong>{' '}
                    Splits parse stacks dynamically across ambiguous grammar states and reuses unchanged subtrees across
                    editor keystrokes in microseconds, powering semantic highlighting in Neovim, VS Code, Zed, and GitHub.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          terms: ['Generalized Left-to-Right Rightmost (GLR)', 'Structural Induction'],
          references: [
            {
              label: 'Tree-sitter: An Incremental Parsing System for Programming Tools',
              authors: 'Brunsfeld, M.',
              venue: 'GitHub / Strange Loop (Incremental GLR Architecture)',
              year: 2018,
            },
            {
              label: 'rust-analyzer Architecture: Syntax Trees (rowan)',
              authors: 'Kladov, A. (matklad) & rust-analyzer contributors',
              venue: 'rust-analyzer Developer Documentation',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-induction-and-inference',
          title: 'Diagnostic Check: Structural Induction & Derivation Trees',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          takeaway:
            'Structural induction proves a property across all infinitely many ASTs by verifying leaf base cases and proving every compound constructor preserves the property under the Inductive Hypothesis.',
          visual: (
            <CheckQuestion
              scenario="You define depth(n) = 0 and depth(e₁ + e₂) = 1 + max(depth(e₁), depth(e₂)), and want to prove leaves(e) ≤ 2^depth(e) for EVERY expression e in the grammar e ::= n | e + e."
              prompt="Which proof step is valid and sufficient for the compound case e = e₁ + e₂?"
              options={[
                {
                  id: 'a',
                  label: 'Test 100 random expressions up to depth 5 using property-based testing',
                  detail: 'Testing covers finite cases, which generalizes to infinite ASTs.',
                },
                {
                  id: 'b',
                  label: 'Assume leaves(e₁) ≤ 2^depth(e₁) and leaves(e₂) ≤ 2^depth(e₂) (IH), then sum ≤ 2·2^max = 2^(1+max)',
                  detail: 'Both subtrees are strictly smaller, so the Inductive Hypothesis (IH) applies directly.',
                },
                {
                  id: 'c',
                  label: 'Assume the claim holds for e itself and derive that e₁ and e₂ must also satisfy it',
                  detail: 'Proofs work top-down from e to its children.',
                },
                {
                  id: 'd',
                  label: 'Check only expressions where depth(e₁) = depth(e₂) because unbalanced trees have fewer leaves',
                  detail: 'Balanced trees are the only case needed for structural induction.',
                },
              ]}
              correctId="b"
              explanation="In structural induction, you prove the base case e = n (1 ≤ 2^0 = 1), then for e = e₁ + e₂ assume the Inductive Hypothesis (IH) for both strictly smaller subtrees e₁ and e₂. Setting d = max(depth(e₁), depth(e₂)), leaves(e₁ + e₂) = leaves(e₁) + leaves(e₂) ≤ 2^d + 2^d = 2^(d+1) = 2^depth(e₁ + e₂). Option A only checks finite samples, Option C is circular reasoning, and Option D skips unbalanced AST cases required for soundness."
            />
          ),
          notes: (
            <>
              <p>
                Trace the bound precisely: in the base case <code>e = n</code>, <code>leaves(n) = 1</code> and{' '}
                <code>2^depth(n) = 2^0 = 1</code>, so <code>1 ≤ 1</code> holds. In the compound step{' '}
                <code>e = e₁ + e₂</code>, the Inductive Hypothesis (IH) gives{' '}
                <MathFormula tex="\text{leaves}(e_1) \le 2^{d_1}" /> and{' '}
                <MathFormula tex="\text{leaves}(e_2) \le 2^{d_2}" />. Summing yields{' '}
                <MathFormula tex="2^{d_1} + 2^{d_2} \le 2^{\max(d_1,d_2)} + 2^{\max(d_1,d_2)} = 2^{1 + \max(d_1, d_2)}" />
                .
              </p>
              <p>
                Inference-rule derivation proofs use the exact same mechanism—called <strong>rule induction</strong>{' '}
                (structural induction on the height of a derivation tree).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
