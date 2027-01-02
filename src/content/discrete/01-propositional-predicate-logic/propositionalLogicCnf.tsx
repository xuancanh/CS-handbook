import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function EverydayLogicPrimerSvg() {
  const symbols = [
    { sym: '¬P', desc: 'NOT P — flips True ↔ False', color: 'var(--text)' },
    { sym: 'P ∧ Q', desc: 'P AND Q — True only when BOTH are True', color: 'var(--accent)' },
    { sym: 'P ∨ Q', desc: 'P OR Q (inclusive) — at least one (or both) is True', color: 'var(--accent)' },
    { sym: 'P ⊕ Q', desc: 'P XOR Q (exclusive) — True iff EXACTLY one is True', color: 'var(--purple)' },
    { sym: 'P → Q', desc: 'P implies Q — promise: if P is T, then Q must be T', color: 'var(--ok)' },
    { sym: 'P ↔ Q', desc: 'P IFF Q (if and only if) — True when P and Q match', color: 'var(--teal)' },
    { sym: 'φ ≡ ψ', desc: 'Equivalent — identical truth table on every row', color: 'var(--warn)' },
  ];

  const promiseRows = [
    { p: 'T', q: 'T', res: 'T', verdict: 'Yes (honored)', tone: 'ok' as const },
    { p: 'T', q: 'F', res: 'F', verdict: 'NO (BROKEN!)', tone: 'danger' as const },
    { p: 'F', q: 'T', res: 'T', verdict: 'Yes (vacuous)', tone: 'ok' as const },
    { p: 'F', q: 'F', res: 'T', verdict: 'Yes (vacuous)', tone: 'ok' as const },
  ];

  return (
    <svg
      viewBox="0 0 820 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English primer of the seven core Boolean logic symbols paired with a four-row promise test explaining why False implies anything is vacuously True"
    >
      {/* Left: Symbol Primer */}
      <rect x="12" y="10" width="440" height="236" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Plain-English Symbol Primer (Read Every Symbol Aloud)
      </text>
      <text x="28" y="51" fontSize="9.8" fill="var(--text-muted)">
        Letters P, Q stand for yes/no statements (True = T, False = F)
      </text>

      {symbols.map((item, idx) => {
        const y = 62 + idx * 25;
        return (
          <g key={item.sym}>
            <rect
              x="24"
              y={y}
              width="66"
              height="21"
              rx="5"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
            />
            <text
              x="57"
              y={y + 14.5}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={item.color}
            >
              {item.sym}
            </text>
            <text
              x="102"
              y={y + 14.5}
              fontSize="10.2"
              fill="var(--text-secondary)"
            >
              {item.desc}
            </text>
          </g>
        );
      })}

      {/* Right: Promise Test for P → Q */}
      <rect x="466" y="10" width="342" height="236" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="637" y="34" textAnchor="middle" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        Why False → Anything Is True
      </text>
      <text x="637" y="51" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Promise: &quot;If cache misses (P), query the DB (Q).&quot;
      </text>

      {/* Header */}
      <rect x="480" y="61" width="314" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="515" y="77" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P miss
      </text>
      <text x="577" y="77" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Q DB?
      </text>
      <text x="635" y="77" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P → Q
      </text>
      <text x="727" y="77" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Promise kept?
      </text>

      {promiseRows.map((r, idx) => {
        const y = 91 + idx * 27;
        const isBroken = r.tone === 'danger';
        const isVacuous = idx >= 2;
        return (
          <g key={`pr-${idx}`}>
            <rect
              x="480"
              y={y}
              width="314"
              height="23"
              rx="5"
              fill={isBroken ? 'var(--danger-soft)' : isVacuous ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={isBroken ? 'var(--danger-border)' : isVacuous ? 'var(--ok-border)' : 'var(--border)'}
            />
            <text x="515" y={y + 15} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.p}
            </text>
            <text x="577" y={y + 15} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.q}
            </text>
            <text
              x="635"
              y={y + 15}
              textAnchor="middle"
              fontSize="10.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isBroken ? 'var(--danger)' : 'var(--ok)'}
            >
              {r.res}
            </text>
            <text
              x="727"
              y={y + 15}
              textAnchor="middle"
              fontSize="9.6"
              fontWeight="700"
              fill={isBroken ? 'var(--danger)' : 'var(--ok)'}
            >
              {r.verdict}
            </text>
          </g>
        );
      })}

      <rect x="480" y="203" width="314" height="31" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="637" y="216" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Cache hit (P = F)? The promise was never triggered.
      </text>
      <text x="637" y="229" textAnchor="middle" fontSize="9.0" fill="var(--text-secondary)">
        No counterexample occurred → unbroken (vacuously True).
      </text>
    </svg>
  );
}

function BooleanConnectivesSvg() {
  const rows = [
    { p: 'T', q: 'T', and: 'T', or: 'T', xor: 'F', imp: 'T', iff: 'T', note: '' },
    { p: 'T', q: 'F', and: 'F', or: 'T', xor: 'T', imp: 'F', iff: 'F', note: 'Only F for →' },
    { p: 'F', q: 'T', and: 'F', or: 'T', xor: 'T', imp: 'T', iff: 'F', note: 'Vacuous T' },
    { p: 'F', q: 'F', and: 'F', or: 'F', xor: 'F', imp: 'T', iff: 'T', note: 'Vacuous T' },
  ];

  const cols = [
    { label: 'P', x: 56 },
    { label: 'Q', x: 108 },
    { label: 'P ∧ Q (AND)', x: 204 },
    { label: 'P ∨ Q (OR)', x: 318 },
    { label: 'P ⊕ Q (XOR)', x: 434 },
    { label: 'P → Q (IMP)', x: 552 },
    { label: 'P ↔ Q (IFF)', x: 668 },
  ];

  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Complete truth table for Boolean connectives AND, OR, Exclusive OR (XOR), Material Implication, and Biconditional If and Only If (IFF)"
    >
      <rect x="12" y="10" width="796" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Complete Truth Table of Core Boolean Connectives (XOR = Exclusive OR, IFF = If and Only If)
      </text>

      {/* Header bar */}
      <rect x="24" y="46" width="772" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      {cols.map((c) => (
        <text
          key={c.label}
          x={c.x}
          y="64"
          textAnchor="middle"
          fontSize="10.2"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--text)"
        >
          {c.label}
        </text>
      ))}
      <text
        x="756"
        y="64"
        textAnchor="middle"
        fontSize="9.6"
        fontWeight="700"
        fill="var(--text-muted)"
      >
        P → Q Note
      </text>

      {/* Rows */}
      {rows.map((r, idx) => {
        const y = 81 + idx * 30;
        const vals = [r.p, r.q, r.and, r.or, r.xor, r.imp, r.iff];
        return (
          <g key={`row-${idx}`}>
            <rect
              x="24"
              y={y}
              width="772"
              height="26"
              rx="5"
              fill={idx === 1 ? 'var(--danger-soft)' : idx >= 2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={idx === 1 ? 'var(--danger-border)' : 'var(--border)'}
            />
            {vals.map((val, cIdx) => {
              const isImpFalse = idx === 1 && cIdx === 5;
              const isVacuous = idx >= 2 && cIdx === 5;
              const color = isImpFalse
                ? 'var(--danger)'
                : isVacuous
                ? 'var(--ok)'
                : val === 'T'
                ? 'var(--accent)'
                : 'var(--text-muted)';
              return (
                <text
                  key={`c-${idx}-${cIdx}`}
                  x={cols[cIdx].x}
                  y={y + 17}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={color}
                >
                  {val}
                </text>
              );
            })}
            {r.note && (
              <text
                x="756"
                y={y + 16.5}
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="700"
                fill={idx === 1 ? 'var(--danger)' : 'var(--ok)'}
              >
                {r.note}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function ImplicationSquareSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Equivalence comparison showing P implies Q is logically equivalent to its contrapositive not-Q implies not-P, while the converse Q implies P and inverse not-P implies not-Q are not equivalent"
    >
      <rect x="12" y="10" width="386" height="188" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="205" y="34" textAnchor="middle" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        EQUIVALENT PAIR (Same Truth Table)
      </text>

      <rect x="28" y="48" width="354" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="205" y="71" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Original: P → Q  (≡ ¬P ∨ Q)
      </text>
      <text x="205" y="92" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        &quot;If pointer is null (P), handler returns Err (Q)&quot;
      </text>

      <rect x="28" y="122" width="354" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="205" y="145" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Contrapositive: ¬Q → ¬P
      </text>
      <text x="205" y="166" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        &quot;If no Err returned (¬Q), pointer is non-null (¬P)&quot;
      </text>

      <rect x="422" y="10" width="386" height="188" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="615" y="34" textAnchor="middle" fontSize="11.6" fontWeight="700" fill="var(--warn)">
        NON-EQUIVALENT (Converse / Inverse)
      </text>

      <rect x="438" y="48" width="354" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="615" y="71" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Converse: Q → P  (≢ P → Q)
      </text>
      <text x="615" y="92" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Fails if P=F, Q=T (e.g., returned Err from timeout!)
      </text>

      <rect x="438" y="122" width="354" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="615" y="145" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Inverse: ¬P → ¬Q  (≡ Converse)
      </text>
      <text x="615" y="166" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Non-null pointer does NOT prevent other Err paths
      </text>
    </svg>
  );
}

function CnfVsDnfSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Conjunctive Normal Form (CNF, AND of OR clauses) and Disjunctive Normal Form (DNF, OR of AND minterms)"
    >
      {/* Left: CNF */}
      <rect x="12" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="205" y="34" textAnchor="middle" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        Conjunctive Normal Form (CNF): AND of ORs
      </text>
      <rect x="30" y="48" width="350" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="205" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        (x₁ ∨ ¬x₂) ∧ (x₂ ∨ x₃) ∧ (¬x₁ ∨ ¬x₃)
      </text>
      <rect x="30" y="106" width="166" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="113" y="128" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        SAT Check: NP-Complete
      </text>
      <text x="113" y="146" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Must pick 1 literal per
      </text>
      <text x="113" y="161" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        clause without clash
      </text>
      <rect x="214" y="106" width="166" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="297" y="128" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Validity Check: O(N)
      </text>
      <text x="297" y="146" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Valid iff every clause
      </text>
      <text x="297" y="161" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        contains both xᵢ and ¬xᵢ
      </text>

      {/* Right: DNF */}
      <rect x="422" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="615" y="34" textAnchor="middle" fontSize="11.6" fontWeight="700" fill="var(--teal)">
        Disjunctive Normal Form (DNF): OR of ANDs
      </text>
      <rect x="440" y="48" width="350" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="615" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        (x₁ ∧ ¬x₂) ∨ (x₂ ∧ x₃) ∨ (¬x₁ ∧ ¬x₃)
      </text>
      <rect x="440" y="106" width="166" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="523" y="128" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        SAT Check: O(N)
      </text>
      <text x="523" y="146" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        SAT iff at least 1 term
      </text>
      <text x="523" y="161" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        lacks (xᵢ ∧ ¬xᵢ)
      </text>
      <rect x="624" y="106" width="166" height="72" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="707" y="128" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Valid Check: coNP-hard
      </text>
      <text x="707" y="146" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Negating a DNF gives CNF;
      </text>
      <text x="707" y="161" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        tautology is UNSAT(¬φ)
      </text>
    </svg>
  );
}

function TseitinDagSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Tseitin transformation introducing auxiliary gate variables g1, g2, g3 on an Abstract Syntax Tree (AST) to produce linear-size equisatisfiable 3-CNF clauses"
    >
      <defs>
        <marker id="ts-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="33" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Tseitin Encoding of (x₁ ∧ x₂) ∨ (x₃ ∧ x₄): Linear O(|φ|) 3-CNF via Gate Variables
      </text>

      {/* Left: AST / Circuit DAG */}
      <rect x="28" y="52" width="60" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="58" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₁</text>
      <rect x="28" y="96" width="60" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="58" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₂</text>

      <rect x="28" y="140" width="60" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="58" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₃</text>
      <rect x="28" y="180" width="60" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="58" y="199" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x₄</text>

      {/* Gate g1 and g2 */}
      <line x1="88" y1="68" x2="136" y2="86" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ts-arr)" />
      <line x1="88" y1="112" x2="136" y2="94" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ts-arr)" />
      <rect x="142" y="68" width="104" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="194" y="87" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">g₁ ↔ x₁∧x₂</text>
      <text x="194" y="103" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">3 clauses</text>

      <line x1="88" y1="156" x2="136" y2="172" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ts-arr)" />
      <line x1="88" y1="194" x2="136" y2="178" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ts-arr)" />
      <rect x="142" y="152" width="104" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="194" y="171" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">g₂ ↔ x₃∧x₄</text>
      <text x="194" y="187" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">3 clauses</text>

      {/* Root gate g3 */}
      <line x1="246" y1="90" x2="290" y2="126" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ts-arr)" />
      <line x1="246" y1="174" x2="290" y2="138" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#ts-arr)" />
      <rect x="296" y="106" width="108" height="52" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="350" y="128" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">g₃ ↔ g₁∨g₂</text>
      <text x="350" y="146" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">assert (g₃)</text>

      {/* Right: Resulting Clauses */}
      <rect x="424" y="48" width="368" height="156" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="440" y="69" fontSize="11" fontWeight="700" fill="var(--text)">
        Total Clauses: 3 + 3 + 3 + 1 = 10 Linear Clauses
      </text>
      <text x="440" y="92" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        g₁: (¬x₁∨¬x₂∨g₁) ∧ (x₁∨¬g₁) ∧ (x₂∨¬g₁)
      </text>
      <text x="440" y="114" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        g₂: (¬x₃∨¬x₄∨g₂) ∧ (x₃∨¬g₂) ∧ (x₄∨¬g₂)
      </text>
      <text x="440" y="136" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        g₃: (g₁∨g₂∨¬g₃) ∧ (¬g₁∨g₃) ∧ (¬g₂∨g₃) ∧ (g₃)
      </text>
      <rect x="440" y="152" width="336" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="608" y="168" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--purple)">
        Equisatisfiable (NOT Logically Equivalent)
      </text>
      <text x="608" y="183" textAnchor="middle" fontSize="9.0" fill="var(--text-secondary)">
        Naive distribution: 2^(n/2) clauses  |  Tseitin: O(n)
      </text>
    </svg>
  );
}

export const propositionalLogicCnfTopic: Topic = {
  id: 'propositional-logic-normal-forms',
  number: '1.1',
  title: 'Propositional Logic, Equivalence Laws & Normal Forms',
  summary:
    'Master Boolean connectives, implication and contrapositive reasoning, De Morgan and distributive equivalence laws, Conjunctive and Disjunctive Normal Forms (CNF/DNF), Tseitin equisatisfiable compilation, and unit-propagation SAT intuition.',
  status: 'ready',
  sections: [
    {
      id: 'connectives-and-logical-equivalence',
      number: '1.1.1',
      title: 'Boolean Connectives, Implication & Logical Equivalences',
      depth: 'concept',
      summary:
        'Start from everyday reasoning and plain-English symbol definitions, build truth tables for negation, conjunction, disjunction, Exclusive OR (XOR), implication, and If and Only If (IFF), and derive algebraic equivalences including De Morgan’s Laws and the contrapositive.',
      prerequisites: [],
      terms: [
        'Proposition',
        'Material Implication',
        'Vacuous Truth',
        'Contrapositive',
        'De Morgan’s Laws',
        'Tautology & Contradiction',
      ],
      slides: [
        {
          id: 'everyday-logic-and-symbol-primer',
          title: 'Why Formal Logic? From Everyday Bugs to Exact Symbols',
          subtitle: 'A plain-English starter guide to statements, Boolean symbols, and why a broken promise defines implication',
          tag: 'Foundations · Zero-Jargon Start',
          fragments: 2,
          takeaway:
            'Every symbol in logic is just shorthand for an everyday rule; P → Q is a one-way promise that is ONLY False when the trigger P is True and the promise Q fails.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EverydayLogicPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Everyday Bug-Hunting Scenario</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose a spec says: <em>&quot;If it rains (P), I bring an umbrella (Q)&quot;</em>—or in code:{' '}
                      <em>&quot;If the cache misses (P), query the database (Q).&quot;</em> If the sun is shining
                      (or the cache hits), you didn&apos;t break the rule either way. There is only{' '}
                      <strong>one</strong> way to catch a violation: <code>P = True</code> and <code>Q = False</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Three Day-1 English-to-Logic Traps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>(a)</strong> Logic <code>∨</code> is <em>inclusive</em> (&quot;coffee or tea&quot; allows
                      both); use <code>⊕</code> when only one is allowed.{' '}
                      <strong>(b)</strong> <code>False → Q</code> does <em>not</em> mean <code>Q</code> is true—only
                      that the rule wasn&apos;t broken.{' '}
                      <strong>(c)</strong> <code>→</code> checks truth values, not cause-and-effect.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to Discrete Mathematics! Before memorizing any table or proof rule, anchor every symbol in
                ordinary yes/no sentences. Think of a <strong>proposition</strong> as any crisp statement that is
                definitely either <strong>True</strong> or <strong>False</strong>—like{' '}
                <em>&quot;the cache missed&quot;</em> or <em>&quot;user is logged in&quot;</em>—never a question or a
                command.
              </p>
              <p>
                Read the left card top to bottom once out loud: <code>¬</code> means &quot;not&quot;, <code>∧</code>{' '}
                looks like an A-frame roof for &quot;AND&quot;, <code>∨</code> opens upward for inclusive &quot;OR&quot;,{' '}
                <code>⊕</code> means &quot;XOR&quot; (exactly one), <code>→</code> is a one-way promise (&quot;implies&quot;),{' '}
                <code>↔</code> is a two-way match (&quot;if and only if&quot;), and <code>≡</code> means two formulas
                always give the exact same answer.
              </p>
              <p>
                Now stare at the right card—it explains the single rule that confuses beginners the most: why{' '}
                <MathFormula tex="\text{False} \to \text{Anything}" /> counts as <strong>True</strong>. Treat{' '}
                <MathFormula tex="P \to Q" /> like a contract you audit for violations. When the cache <em>hits</em>{' '}
                (<code>P = F</code>), the trigger never fired, so whether you queried the database or skipped it, the
                contract was never violated. Mathematicians call that <strong>vacuous truth</strong>.
              </p>
            </>
          ),
          terms: ['Proposition', 'Material Implication', 'Vacuous Truth'],
        },
        {
          id: 'propositions-connectives-truth',
          title: 'Propositions, Truth Tables & Boolean Connectives',
          subtitle: 'Putting NOT, AND, OR, Exclusive OR (XOR), Implication, and If and Only If (IFF) side by side',
          tag: 'Concept · Truth Semantics',
          fragments: 2,
          takeaway:
            'Every propositional formula defines a deterministic function {T, F}^n → {T, F}; material implication P → Q is False ONLY when hypothesis P is True and conclusion Q is False.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BooleanConnectivesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Spotting Patterns in the Table</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Compare <code>P ∧ Q</code> (True on <strong>1</strong> row: T,T), <code>P ∨ Q</code> (False on{' '}
                      <strong>1</strong> row: F,F), and <code>P → Q</code> (False on <strong>1</strong> row: T,F).
                      Every row of <code>P ↔ Q</code> is True precisely when <code>P</code> and <code>Q</code> match—the
                      exact opposite of <code>P ⊕ Q</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Operator Precedence (Like PEMDAS for Logic)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Bind tightest to loosest:{' '}
                      <MathFormula tex="\neg \;\succ\; \land \;\succ\; \lor \;\succ\; \to \;\succ\; \leftrightarrow" />.
                      So <code>¬P ∧ Q → R</code> reads as <code>((¬P) ∧ Q) → R</code>. When in doubt, add
                      parentheses so readers never have to guess!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Now that each symbol makes intuitive sense, this single 4-row table lets you compare every core
                connective side by side. Notice how clean the symmetry is: <MathFormula tex="P \land Q" /> is picky
                (only 1 True row), <MathFormula tex="P \lor Q" /> is generous (only 1 False row), and{' '}
                <MathFormula tex="P \to Q" /> is also generous—its <em>only</em> False row is the red row{' '}
                <code>(T, F)</code>, while the two green rows <code>(F, T)</code> and <code>(F, F)</code> are vacuously
                True.
              </p>
              <p>
                Look at the last two connective columns as well: <strong>XOR</strong> (<MathFormula tex="P \oplus Q" />)
                outputs True when inputs <em>differ</em>, and <strong>IFF</strong> (<MathFormula tex="P \leftrightarrow Q" />)
                outputs True when inputs <em>match</em>. In fact, <MathFormula tex="P \leftrightarrow Q" /> is shorthand
                for <MathFormula tex="(P \to Q) \land (Q \to P)" />—the promise holds in both directions.
              </p>
              <Callout kind="pitfall" title="Short-Circuiting vs. Pure Truth Tables">
                In C, Rust, or Python, <code>P &amp;&amp; Q</code> skips evaluating <code>Q</code> when <code>P</code>{' '}
                is false (handy for null-checked dereferences). In pure mathematics, every proposition already has a
                fixed True/False value, so <MathFormula tex="P \land Q \equiv Q \land P" /> is always safe to swap.
              </Callout>
            </>
          ),
          terms: ['Proposition', 'Material Implication', 'Vacuous Truth'],
        },
        {
          id: 'implication-contrapositive-converse',
          title: 'Implication, Contrapositive, Converse & Inverse',
          subtitle: 'Why flipping an implication breaks correctness—while negating and reversing it preserves truth',
          tag: 'Concept · Equivalence Pitfalls',
          fragments: 2,
          takeaway:
            'P → Q is always logically equivalent to ¬P ∨ Q and to its contrapositive ¬Q → ¬P; it is NEVER equivalent to its converse Q → P.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ImplicationSquareSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Necessary vs. Sufficient Conditions</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="P \to Q" />, <code>P</code> is <strong>sufficient</strong> for{' '}
                      <code>Q</code> (having <code>P</code> guarantees <code>Q</code>), while <code>Q</code> is{' '}
                      <strong>necessary</strong> for <code>P</code> (without <code>Q</code>, <code>P</code> cannot
                      happen, thanks to the contrapositive <MathFormula tex="\neg Q \to \neg P" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Negating an Implication Correctly
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Since <MathFormula tex="P \to Q \equiv \neg P \lor Q" />, flipping it gives{' '}
                      <MathFormula tex="\neg(P \to Q) \equiv P \land \neg Q" />. The negation of an implication is a{' '}
                      <strong>counterexample pair</strong> (trigger holds AND conclusion fails), NOT another arrow!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Confusing an implication with its converse is one of the most common mistakes in everyday debugging and
                software specs. Saying <em>&quot;if there are no bugs, all unit tests pass&quot;</em> (
                <code>NoBugs → TestsPass</code>) does <strong>not</strong> mean passing tests prove there are no bugs
                (<code>TestsPass → NoBugs</code>)—a weak test suite easily produces a false sense of security!
              </p>
              <p>
                Look at the green left box versus the amber right box above. Reversing <em>and</em> negating both sides
                gives the <strong>contrapositive</strong> (<MathFormula tex="\neg Q \to \neg P" />), which checks the
                exact same forbidden case <code>(P=T, Q=F)</code> and therefore has an identical truth table. Merely
                swapping sides (<strong>converse</strong> <MathFormula tex="Q \to P" />) or merely negating both sides (
                <strong>inverse</strong> <MathFormula tex="\neg P \to \neg Q" />) fails when the error happened for a
                different reason, such as a network timeout.
              </p>
              <p>
                Watch English phrasing too: <em>&quot;P only if Q&quot;</em> translates to{' '}
                <MathFormula tex="P \to Q" />, whereas <em>&quot;P if Q&quot;</em> reverses the arrow to{' '}
                <MathFormula tex="Q \to P" />.
              </p>
              <Callout kind="invariant" title="Contrapositive Proof Engine">
                Whenever proving <MathFormula tex="P \to Q" /> directly feels awkward (for example,{' '}
                <MathFormula tex="n^2 \text{ even} \to n \text{ even}" />), prove its contrapositive{' '}
                <MathFormula tex="\neg Q \to \neg P" /> (<MathFormula tex="n \text{ odd} \to n^2 \text{ odd}" />)—it is
                100% logically identical!
              </Callout>
            </>
          ),
          terms: ['Contrapositive'],
        },
        {
          id: 'equivalence-laws-de-morgan',
          title: 'Logical Equivalence Laws: De Morgan, Distributive & Absorption',
          subtitle: 'Simplifying complex Boolean guards algebraically without enumerating 2^n truth-table rows',
          tag: 'Concept · Boolean Algebra',
          fragments: 0,
          takeaway:
            'Two formulas φ ≡ ψ are logically equivalent iff φ ↔ ψ is a tautology; De Morgan flips ∧/∨ across negation while Distributive Laws factor or expand expressions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.85rem' }}>
                  <div className="panel-box-title">Core Rewrite Rules</div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    <div>
                      <strong>De Morgan:</strong> <MathFormula tex="\neg(P \land Q) \equiv \neg P \lor \neg Q" />
                    </div>
                    <div>
                      <strong>De Morgan:</strong> <MathFormula tex="\neg(P \lor Q) \equiv \neg P \land \neg Q" />
                    </div>
                    <div>
                      <strong>Implication:</strong> <MathFormula tex="P \to Q \equiv \neg P \lor Q" />
                    </div>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.65rem 0.85rem' }}>
                  <div className="panel-box-title">Factoring &amp; Pruning Rules</div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    <div>
                      <strong>Distributive:</strong> <MathFormula tex="P \lor (Q \land R) \equiv (P \lor Q) \land (P \lor R)" />
                    </div>
                    <div>
                      <strong>Complement:</strong> <MathFormula tex="P \lor \neg P \equiv \text{T}" />,{' '}
                      <MathFormula tex="P \land \neg P \equiv \text{F}" />
                    </div>
                    <div>
                      <strong>Absorption:</strong> <MathFormula tex="P \lor (P \land Q) \equiv P" />
                    </div>
                  </div>
                </div>
              </div>
              <Derivation
                title="Algebraic Simplification of Guard ¬((A ∧ B) ∨ (¬A ∧ B))"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Start with negated branch guard',
                    tex: '\\neg\\big((A \\land B) \\lor (\\neg A \\land B)\\big)',
                    note: 'Suppose an access-control rule denies requests matching (A ∧ B) or (¬A ∧ B). Let us simplify it.',
                  },
                  {
                    label: 'Factor common B via Distributive Law',
                    tex: '\\equiv \\neg\\big((A \\lor \\neg A) \\land B\\big)',
                    note: 'Apply (X ∧ Z) ∨ (Y ∧ Z) ≡ (X ∨ Y) ∧ Z inside the parentheses.',
                  },
                  {
                    label: 'Apply Complement Law (Law of Excluded Middle)',
                    tex: '\\equiv \\neg(\\text{True} \\land B)',
                    note: 'A ∨ ¬A is a tautology (always True) regardless of A.',
                  },
                  {
                    label: 'Apply Identity Law',
                    tex: '\\equiv \\neg B',
                    note: 'True ∧ B ≡ B, leaving ¬B. Checking variable A turns out to be completely redundant!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Truth tables double with every extra variable: 10 variables already require 1,024 rows, and 30 variables
                pass a billion. Instead of building gigantic tables, compilers and query optimizers simplify formulas
                in place using the six rewrite rules shown in the top two cards.
              </p>
              <p>
                Walk through the derivation step by step using the Next button above. In <strong>Step 1</strong>, our
                policy denies anything matching <code>(A ∧ B)</code> or <code>(¬A ∧ B)</code>. Notice that{' '}
                <code>B</code> appears in both halves! In <strong>Step 2</strong>, factoring <code>B</code> out via
                distributivity leaves <code>(A ∨ ¬A) ∧ B</code>. In <strong>Step 3</strong>, <code>A ∨ ¬A</code> is
                always True (either <code>A</code> holds or it doesn&apos;t). In <strong>Step 4</strong>,{' '}
                <code>True ∧ B</code> collapses to <code>B</code>, so the entire messy guard is simply <code>¬B</code>!
              </p>
              <p>
                Remember three handy labels used throughout the rest of this chapter: a <strong>tautology</strong> is
                True on every row (like <MathFormula tex="A \lor \neg A" />), a <strong>contradiction</strong> is False
                on every row (like <MathFormula tex="A \land \neg A" />), and a formula is <strong>satisfiable</strong>{' '}
                if at least one row makes it True.
              </p>
            </>
          ),
          terms: ['De Morgan’s Laws', 'Tautology & Contradiction'],
          references: [
            {
              label: 'An Investigation of the Laws of Thought',
              authors: 'Boole, G.',
              venue: 'Walton and Maberly, London',
              year: 1854,
            },
            {
              label: 'A Symbolic Analysis of Relay and Switching Circuits',
              authors: 'Shannon, C. E.',
              venue: 'Transactions of the American Institute of Electrical Engineers, 57(12), pp. 713–723',
              year: 1938,
            },
          ],
        },
        {
          id: 'check-connectives-equivalence',
          title: 'Diagnostic Check: Implication, Negation & De Morgan',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          takeaway:
            'Negating a conditional rule ¬(P → (Q ∧ R)) yields a counterexample witness P ∧ (¬Q ∨ ¬R) where the premise holds and at least one postcondition fails.',
          visual: (
            <CheckQuestion
              scenario="A specification invariant states: 'If a request is authenticated (P), then it passes rate-limit checks (Q) AND writes an audit log (R)', formalized as P → (Q ∧ R)."
              prompt="Which formula is logically equivalent to the VIOLATION (negation) ¬(P → (Q ∧ R))?"
              options={[
                {
                  id: 'a',
                  label: '¬P → (¬Q ∨ ¬R)',
                  detail: 'Inverts both sides into another implication.',
                },
                {
                  id: 'b',
                  label: 'P ∧ (¬Q ∨ ¬R)',
                  detail: 'Request is authenticated, yet either rate-limit OR audit log failed.',
                },
                {
                  id: 'c',
                  label: 'P ∧ ¬Q ∧ ¬R',
                  detail: 'Requires both rate-limit and audit log to fail simultaneously.',
                },
                {
                  id: 'd',
                  label: '(¬Q ∧ ¬R) → ¬P',
                  detail: 'Rewrites the original invariant rather than its negation.',
                },
              ]}
              correctId="b"
              explanation="First rewrite P → (Q ∧ R) as ¬P ∨ (Q ∧ R). Applying De Morgan twice gives ¬(¬P ∨ (Q ∧ R)) ≡ P ∧ ¬(Q ∧ R) ≡ P ∧ (¬Q ∨ ¬R). A violation requires the hypothesis P to be True and at least one of Q or R to be False (not necessarily both)."
            />
          ),
          notes: (
            <>
              <p>
                Pause and think like a QA engineer trying to <em>break</em> the rule: to catch a violation of{' '}
                <em>&quot;if authenticated, then rate-limited AND logged&quot;</em>, you need an authenticated request
                where <strong>at least one</strong> of those two checks was skipped—that is option <strong>B</strong>.
              </p>
              <p>
                Watch out for the three traps: option <strong>A</strong> mistakenly turns a negation into another
                implication (which would still count unauthenticated requests as violations!). Option <strong>C</strong>{' '}
                forgets De Morgan&apos;s flip from <MathFormula tex="\land" /> to <MathFormula tex="\lor" />, demanding
                both checks fail at once. Option <strong>D</strong> is just a weaker implication, not a negation.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cnf-dnf-tseitin-and-sat',
      number: '1.1.2',
      title: 'CNF, DNF, Tseitin Transformation & SAT Intuition',
      depth: 'mechanism',
      summary:
        'Define literals, clauses, satisfiability, and equisatisfiability; convert formulas into Conjunctive Normal Form (CNF) and Disjunctive Normal Form (DNF); eliminate the 2^n distributive blowup via Tseitin gate variables in O(|φ|) space; and trace unit propagation.',
      prerequisites: ['Section 1.1.1 (Boolean Connectives & Equivalence Laws)'],
      terms: [
        'Conjunctive Normal Form (CNF)',
        'Disjunctive Normal Form (DNF)',
        'Equisatisfiability',
        'Tseitin Transformation',
        'Boolean Satisfiability (SAT)',
        'Unit Propagation',
      ],
      slides: [
        {
          id: 'cnf-vs-dnf-canonical-forms',
          title: 'Conjunctive & Disjunctive Normal Forms (CNF vs. DNF)',
          subtitle: 'Standardizing arbitrary Boolean formulas into two-level canonical structures for Boolean Satisfiability (SAT)',
          tag: 'Mechanism · Normal Forms',
          fragments: 2,
          takeaway:
            'Every propositional formula has equivalent CNF (AND of OR-clauses) and DNF (OR of AND-terms); DNF makes SAT trivial (O(N)) while CNF powers modern SAT solvers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                  fontSize: '0.77rem',
                  color: 'var(--text-secondary)',
                  justifyContent: 'center',
                }}
              >
                <span className="panel-box" style={{ padding: '0.28rem 0.6rem' }}>
                  <strong>Literal:</strong> <code>x</code> or <code>¬x</code>
                </span>
                <span className="panel-box" style={{ padding: '0.28rem 0.6rem' }}>
                  <strong>Clause:</strong> OR of literals <code>(x₁ ∨ ¬x₂)</code>
                </span>
                <span className="panel-box" style={{ padding: '0.28rem 0.6rem' }}>
                  <strong>SAT:</strong> ≥ 1 assignment makes formula True
                </span>
                <span className="panel-box" style={{ padding: '0.28rem 0.6rem' }}>
                  <strong>UNSAT:</strong> 0 assignments work (contradiction)
                </span>
              </div>
              <CnfVsDnfSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why SAT Solvers Standardize on CNF</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <strong>Conjunctive Normal Form (CNF)</strong>, every clause is a separate requirement joined
                      by AND. Setting one variable immediately crosses off falsified literals across all clauses,
                      triggering cascading forced deductions (unit propagation) and compact learned conflict rules.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Complexity Symmetry: NP vs. coNP
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Testing <strong>satisfiability</strong> of DNF is easy—linear <MathFormula tex="O(N)" />: just
                      scan for one AND-term without a clash like <MathFormula tex="x \land \neg x" />. Testing{' '}
                      <strong>SAT</strong> on CNF is <strong>NP-complete</strong> (Cook 1971: no known fast general
                      algorithm), while testing <em>validity</em> of DNF is equally hard (<strong>coNP-hard</strong>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before a solver can attack a messy nested formula, it reshapes the formula into a flat, uniform two-level
                template built from four small ingredients listed across the top strip: a <strong>literal</strong> is a
                variable or its negation (<code>x</code> or <code>¬x</code>), a <strong>clause</strong> joins literals
                with OR, <strong>SAT</strong> asks &quot;does at least one True/False assignment satisfy the whole
                formula?&quot;, and <strong>UNSAT</strong> means no such assignment exists.
              </p>
              <p>
                Compare the two cards in the diagram. Read <strong>CNF</strong> (left) like a checklist: every single
                parenthesis group must contain at least one True literal. Read <strong>DNF</strong> (right) like a menu
                of winning recipes: just satisfy <em>any single</em> AND-group and the whole formula turns True.
              </p>
              <p>
                That gives a striking flip in difficulty: checking whether a DNF formula is satisfiable takes one linear
                scan, yet checking a CNF formula is <strong>NP-complete</strong> (short for{' '}
                <em>nondeterministic polynomial time</em>—easy to check a proposed answer, seemingly hard to find one).
                If you could convert CNF to DNF quickly without exploding its size, you would collapse{' '}
                <MathFormula tex="\text{P} = \text{NP}" />!
              </p>
            </>
          ),
          terms: [
            'Conjunctive Normal Form (CNF)',
            'Disjunctive Normal Form (DNF)',
            'Boolean Satisfiability (SAT)',
          ],
          references: [
            {
              label: 'The Complexity of Theorem-Proving Procedures',
              authors: 'Cook, S. A.',
              venue: 'Proceedings of the 3rd Annual ACM Symposium on Theory of Computing (STOC), pp. 151–158',
              year: 1971,
            },
          ],
        },
        {
          id: 'exponential-blowup-and-tseitin',
          title: 'Exponential Blowup vs. Tseitin Transformation',
          subtitle: 'Trading strict logical equivalence for O(|φ|) linear-size equisatisfiable 3-CNF on the Abstract Syntax Tree (AST)',
          tag: 'Mechanism · Circuit Compilation',
          fragments: 2,
          takeaway:
            'Naive distribution of ∧ over ∨ can yield 2^n clauses; Tseitin adds one auxiliary variable per AST gate to emit ≤ 3 clauses per gate while preserving satisfiability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TseitinDagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Worked Blowup Trace (Why Distribution Fails)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Distribute <MathFormula tex="(a_1 \land b_1) \lor (a_2 \land b_2)" />: you get{' '}
                      <strong>4</strong> clauses. Add a third pair <MathFormula tex="(a_3 \land b_3)" />: it doubles to{' '}
                      <strong>8</strong> clauses. At <strong>40</strong> pairs, distribution emits{' '}
                      <MathFormula tex="2^{40} \approx 1.1 \times 10^{12}" /> clauses—instant out-of-memory crash!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Equisatisfiability: Same Answer, Tiny Size
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Equisatisfiable</strong> means: <MathFormula tex="\varphi" /> has a satisfying assignment{' '}
                      <em>if and only if</em> Tseitin&apos;s formula <MathFormula tex="T(\varphi)" /> has one. Dropping
                      the extra gate variables <MathFormula tex="g_i" /> from any model of <MathFormula tex="T(\varphi)" />{' '}
                      immediately recovers a valid model of <MathFormula tex="\varphi" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk left to right across the circuit diagram. Instead of multiplying everything out with the distributive
                law, the <strong>Tseitin transformation</strong> leaves the formula&apos;s{' '}
                <strong>Abstract Syntax Tree (AST)</strong> intact and simply names every intermediate gate with a fresh
                helper variable: <MathFormula tex="g_1" /> names <MathFormula tex="x_1 \land x_2" />,{' '}
                <MathFormula tex="g_2" /> names <MathFormula tex="x_3 \land x_4" />, and the root <MathFormula tex="g_3" />{' '}
                names <MathFormula tex="g_1 \lor g_2" />. Each gate emits just 3 tiny clauses, and a final single-literal
                clause <code>(g₃)</code> asserts that the whole circuit outputs True.
              </p>
              <p>
                Why is the purple box careful to say <em>equisatisfiable</em> instead of{' '}
                <em>logically equivalent</em>? Because <MathFormula tex="T(\varphi)" /> mentions brand-new variables (
                <MathFormula tex="g_1, g_2, g_3" />). If you pick <MathFormula tex="x_1=\text{T}, x_2=\text{T}" /> (making
                the original formula True) but stubbornly set <MathFormula tex="g_1=\text{F}" />, the helper clauses
                complain—so their truth tables aren&apos;t identical. Yet whenever a satisfying solution exists for one,
                a corresponding solution exists for the other, and the formula size stays strictly{' '}
                <MathFormula tex="O(|\varphi|)" /> linear!
              </p>
              <Callout kind="production" title="Plaisted–Greenbaum Polarity Optimization">
                Full Tseitin encodes both directions of <MathFormula tex="g \leftrightarrow (a \land b)" /> (3 clauses).
                If a gate only appears positively (never negated higher up), you only need one direction{' '}
                <MathFormula tex="g \to (a \land b)" /> (2 clauses), cutting clause counts further on deep hardware
                circuits.
              </Callout>
            </>
          ),
          terms: ['Equisatisfiability', 'Tseitin Transformation'],
          references: [
            {
              label: 'On the Complexity of Derivation in Propositional Calculus',
              authors: 'Tseitin, G. S.',
              venue: 'Studies in Constructive Mathematics and Mathematical Logic, Part II, pp. 115–125',
              year: 1968,
            },
          ],
        },
        {
          id: 'tseitin-gate-encoding-derivation',
          title: 'Step-by-Step Tseitin Gate Clauses: Compiling g ↔ (a ∧ b)',
          subtitle: 'Deriving exact 3-CNF clauses from every Boolean operator in linear time',
          tag: 'Mechanism · Gate Derivation',
          fragments: 0,
          takeaway:
            'Every binary gate g ↔ (a op b) compiles to at most 4 clauses of width ≤ 3 by rewriting the biconditional into two implications and applying De Morgan + Distribution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Deriving Tseitin CNF Clauses for an AND Gate: g ↔ (a ∧ b)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Split biconditional into two implications',
                    tex: 'g \\leftrightarrow (a \\land b) \\;\\equiv\\; \\big(g \\to (a \\land b)\\big) \\land \\big((a \\land b) \\to g\\big)',
                    note: 'Auxiliary variable g matches (a ∧ b) iff both forward and backward arrows hold.',
                  },
                  {
                    label: 'Eliminate material implication (X → Y ≡ ¬X ∨ Y)',
                    tex: '\\equiv \\big(\\neg g \\lor (a \\land b)\\big) \\land \\big(\\neg(a \\land b) \\lor g\\big)',
                    note: 'Removes all arrows so only ¬, ∧, and ∨ remain.',
                  },
                  {
                    label: 'Distribute ¬g over ∧ and apply De Morgan on ¬(a ∧ b)',
                    tex: '\\equiv (\\neg g \\lor a) \\land (\\neg g \\lor b) \\land (\\neg a \\lor \\neg b \\lor g)',
                    note: 'Locks g = a ∧ b: if g=T then a=T and b=T; if a=T and b=T then g=T.',
                  },
                  {
                    label: 'Compare OR gate g ↔ (a ∨ b) & NOT gate g ↔ ¬a',
                    tex: '\\text{OR: } (\\neg a \\lor g)\\land(\\neg b \\lor g)\\land(a \\lor b \\lor \\neg g) \\qquad \\text{NOT: } (a \\lor g)\\land(\\neg a \\lor \\neg g)',
                    note: 'Every gate adds at most 3–4 clauses (4 for XOR/IFF), guaranteeing O(|φ|) total 3-CNF size.',
                  },
                ]}
              />
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Quick Sanity Check: Does Any Illegal Gate Value Sneak Past?
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Try cheating with <code>a=T, b=F, g=T</code>: clause <code>(¬g ∨ b)</code> evaluates to{' '}
                  <code>F ∨ F = False</code> (rejected!). Try <code>a=T, b=T, g=F</code>: clause{' '}
                  <code>(¬a ∨ ¬b ∨ g)</code> evaluates to <code>F ∨ F ∨ F = False</code> (rejected!). Every legal row
                  where <code>g = a ∧ b</code> satisfies all three clauses simultaneously.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This short 4-step algebra derivation is the exact recipe inside every modern circuit-to-SAT compiler.
                Click through each step in order and verify why the three resulting clauses truly lock{' '}
                <MathFormula tex="g" /> to the value of <MathFormula tex="a \land b" />.
              </p>
              <p>
                In <strong>Step 1</strong>, we split the two-way definition <MathFormula tex="g \leftrightarrow (a \land b)" />{' '}
                into two one-way promises. In <strong>Step 2</strong>, we erase both arrows using{' '}
                <MathFormula tex="X \to Y \equiv \neg X \lor Y" /> so only AND, OR, and NOT remain. In{' '}
                <strong>Step 3</strong>, distributing <MathFormula tex="\neg g" /> over <MathFormula tex="(a \land b)" />{' '}
                creates two 2-literal clauses (<MathFormula tex="\neg g \lor a" /> and <MathFormula tex="\neg g \lor b" />
                ), while De Morgan flattens <MathFormula tex="\neg(a \land b)" /> into a single 3-literal clause (
                <MathFormula tex="\neg a \lor \neg b \lor g" />). Notice every clause has width at most 3—that is why
                this output is called <strong>3-CNF</strong>!
              </p>
              <p>
                <strong>Bonus trick for testing validity (tautologies):</strong> after encoding the gates, assert{' '}
                <MathFormula tex="(\neg g_{\text{root}})" /> instead of <MathFormula tex="(g_{\text{root}})" />. If the
                SAT solver returns <strong>UNSAT</strong>, no input can ever make the formula False—proving it is
                always True!
              </p>
            </>
          ),
        },
        {
          id: 'sat-unit-propagation-dpll-intuition',
          title: 'SAT Intuition: Unit Propagation & DPLL Search',
          subtitle: 'How Davis–Putnam–Logemann–Loveland (DPLL) and Conflict-Driven Clause Learning (CDCL) prune 2^n search spaces',
          tag: 'Mechanism · Solver Engine',
          fragments: 0,
          takeaway:
            'Whenever all literals in a clause except one are False, Unit Propagation forces the remaining literal True immediately—turning exponential guesswork into deterministic constraint cascades.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                  fontSize: '0.77rem',
                  color: 'var(--text-secondary)',
                  justifyContent: 'center',
                }}
              >
                <span className="panel-box" style={{ padding: '0.28rem 0.6rem' }}>
                  <strong>Unit Clause:</strong> only 1 unassigned literal left → MUST be True
                </span>
                <span className="panel-box" style={{ padding: '0.28rem 0.6rem' }}>
                  <strong>Pure Literal:</strong> appears with only 1 sign (never both <code>x</code> and <code>¬x</code>)
                </span>
                <span className="panel-box" style={{ padding: '0.28rem 0.6rem' }}>
                  <strong>DPLL:</strong> Unit Prop + Guess/Backtrack
                </span>
              </div>
              <StateTrace
                title="DPLL Unit Propagation Trace on (x₁) ∧ (¬x₁ ∨ x₂) ∧ (¬x₂ ∨ x₃) ∧ (¬x₁ ∨ ¬x₃)"
                columns={['Variable / Clause', 'Current State', 'Solver Action']}
                steps={[
                  {
                    label: 'Init Clauses',
                    summary: '4 CNF clauses loaded. C1 = (x₁) is immediately a unit clause (only 1 unassigned literal).',
                    state: {
                      'x₁ / x₂ / x₃': '? / ? / ?',
                      'C1: (x₁)': 'UNIT (forces x₁=T)',
                      'C2: (¬x₁ ∨ x₂)': 'OPEN (2 literals)',
                      'C3: (¬x₂ ∨ x₃)': 'OPEN (2 literals)',
                      'C4: (¬x₁ ∨ ¬x₃)': 'OPEN (2 literals)',
                    },
                  },
                  {
                    label: 'Propagate x₁ = T',
                    summary: 'C1 forces x₁ = T. Falsifying ¬x₁ turns C2 into unit (x₂) and C4 into unit (¬x₃)!',
                    state: {
                      'x₁ / x₂ / x₃': 'T / ? / ?',
                      'C1: (x₁)': 'SAT ✓',
                      'C2: (¬x₁ ∨ x₂)': 'UNIT → x₂ = T',
                      'C3: (¬x₂ ∨ x₃)': 'OPEN (2 literals)',
                      'C4: (¬x₁ ∨ ¬x₃)': 'UNIT → x₃ = F',
                    },
                  },
                  {
                    label: 'Propagate x₂ = T',
                    summary: 'C2 forces x₂ = T. Falsifying ¬x₂ turns C3 into unit (x₃), clashing with C4!',
                    state: {
                      'x₁ / x₂ / x₃': 'T / T / ?',
                      'C1: (x₁)': 'SAT ✓',
                      'C2: (¬x₁ ∨ x₂)': 'SAT ✓',
                      'C3: (¬x₂ ∨ x₃)': 'UNIT → x₃ = T',
                      'C4: (¬x₁ ∨ ¬x₃)': 'UNIT → x₃ = F',
                    },
                  },
                  {
                    label: 'Conflict! UNSAT',
                    summary: 'C3 forces x₃ = T while C4 has ¬x₁=F and ¬x₃=F → empty clause conflict at root level (0 guesses)!',
                    status: 'fault',
                    state: {
                      'x₁ / x₂ / x₃': 'T / T / T (clash)',
                      'C1: (x₁)': 'SAT ✓',
                      'C2: (¬x₁ ∨ x₂)': 'SAT ✓',
                      'C3: (¬x₂ ∨ x₃)': 'SAT ✓',
                      'C4: (¬x₁ ∨ ¬x₃)': 'CONFLICT ✗ (F ∨ F)',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                A naive solver would try all <MathFormula tex="2^3 = 8" /> combinations of{' '}
                <code>(x₁, x₂, x₃)</code>. Step through the trace above to see how the{' '}
                <strong>Davis–Putnam–Logemann–Loveland (DPLL, 1962)</strong> algorithm kills this entire formula with{' '}
                <strong>zero guesses</strong>!
              </p>
              <p>
                At <strong>Init Clauses</strong>, <code>C1 = (x₁)</code> has only one way to stay True, so it is a{' '}
                <strong>unit clause</strong> forcing <code>x₁ = T</code>. At <strong>Propagate x₁ = T</strong>, setting{' '}
                <code>x₁ = T</code> makes <code>¬x₁</code> False everywhere—shrinking <code>C2</code> down to just{' '}
                <code>(x₂)</code> and shrinking <code>C4</code> down to just <code>(¬x₃)</code>. At{' '}
                <strong>Propagate x₂ = T</strong>, forcing <code>x₂ = T</code> shrinks <code>C3</code> to{' '}
                <code>(x₃)</code>, demanding <code>x₃ = T</code> at the exact moment <code>C4</code> demands{' '}
                <code>x₃ = F</code>!
              </p>
              <p>
                When no unit clauses remain on a harder formula, DPLL picks an unassigned variable, guesses True, and
                backtracks to False if it hits a clash. (A <strong>pure literal</strong>—appearing only positively or
                only negatively—can be set True immediately without backtracking.) Modern{' '}
                <strong>Conflict-Driven Clause Learning (CDCL)</strong> solvers take this one step further by saving a
                new &quot;lesson learned&quot; clause from every conflict so they never repeat the same mistake.
              </p>
            </>
          ),
          terms: ['Unit Propagation'],
          references: [
            {
              label: 'A Machine Program for Theorem-Proving',
              authors: 'Davis, M., Logemann, G., & Loveland, D.',
              venue: 'Communications of the ACM, 5(7), pp. 394–397',
              year: 1962,
            },
          ],
        },
        {
          id: 'check-cnf-tseitin-sat',
          title: 'Diagnostic Check: CNF, Tseitin Transformation & Unit Propagation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          takeaway:
            'Tseitin transformation avoids the 2^n distributive blowup by emitting O(|φ|) equisatisfiable 3-CNF clauses over auxiliary gate variables.',
          visual: (
            <CheckQuestion
              scenario="A hardware verification pipeline needs to check satisfiability of a 50-level nested circuit formula φ = (a₁ ∧ b₁) ∨ (a₂ ∧ b₂) ∨ ... ∨ (a₅₀ ∧ b₅₀) using a CNF SAT solver."
              prompt="Why does the compiler use Tseitin transformation rather than distributing ∨ over ∧ directly?"
              options={[
                {
                  id: 'a',
                  label: 'Direct distribution produces formulas that are not logically equivalent to φ',
                  detail: 'Distributivity changes the truth table whenever ∨ and ∧ alternate.',
                },
                {
                  id: 'b',
                  label: 'Tseitin converts CNF into DNF so satisfiability can be checked in O(1) time',
                  detail: 'DNF satisfiability is constant-time regardless of variable count.',
                },
                {
                  id: 'c',
                  label: 'Direct distribution drops unit clauses, whereas Tseitin eliminates all variables',
                  detail: 'Auxiliary gate variables replace every original input variable.',
                },
                {
                  id: 'd',
                  label: 'Direct distribution blows up to 2^50 clauses; Tseitin yields O(|φ|) equisatisfiable clauses',
                  detail: 'Introducing 1 auxiliary variable per gate bounds clause count linearly.',
                },
              ]}
              correctId="d"
              explanation="Direct distribution is logically equivalent, NOT wrong—but it explodes exponentially to 2^50 ≈ 1.1×10^15 clauses! Tseitin introduces one auxiliary variable per internal AST/circuit gate (e.g., gᵢ ↔ (aᵢ ∧ bᵢ)), producing O(|φ|) 3-CNF clauses that are equisatisfiable with φ."
            />
          ),
          notes: (
            <>
              <p>
                Option <strong>D</strong> captures the exact trade-off: direct distribution keeps{' '}
                <em>strict logical equivalence</em> but blows up to <MathFormula tex="2^{50}" /> clauses, which would
                exhaust every byte of RAM on Earth. Tseitin keeps every original variable, adds one helper variable per
                gate, and stays <MathFormula tex="O(|\varphi|)" /> linear while remaining{' '}
                <strong>equisatisfiable</strong>.
              </p>
              <p>
                Briefly check why the other three fail: <strong>A</strong> is false because the distributive law really
                is truth-preserving; <strong>B</strong> reverses the normal form (Tseitin outputs 3-CNF, and DNF SAT is
                linear, not <MathFormula tex="O(1)" />); <strong>C</strong> is backwards—Tseitin <em>adds</em> gate
                variables rather than deleting original inputs.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
