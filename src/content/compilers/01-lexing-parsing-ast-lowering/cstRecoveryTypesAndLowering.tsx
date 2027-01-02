import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { PrattAndLrParserLab } from './labs/PrattAndLrParserLab';

function FailFastVsLosslessCstSvg() {
  return (
    <svg
      viewBox="0 0 840 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between a fail-fast batch parser that halts on an incomplete let statement versus a resilient lossless CST parser that wraps the broken line in ERROR_NODE and still parses the healthy fn add function below it"
    >
      <defs>
        <marker
          id="comp-rec-ok"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="comp-rec-bad"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Broken source snippet */}
      <rect
        x="14"
        y="12"
        width="238"
        height="191"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="30" y="36" fontSize="11.5" fontWeight="700" fill="var(--text)">
        User Mid-Edit Source
      </text>
      <rect x="28" y="48" width="210" height="106" rx="7" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="40" y="70" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        1: let x = 1 +
      </text>
      <text x="40" y="88" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2: // user is still typing
      </text>
      <text x="40" y="108" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        3: fn add(a: i32) &#123;
      </text>
      <text x="40" y="126" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        4:   return a + 1;
      </text>
      <text x="40" y="144" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        5: &#125;
      </text>
      <text x="30" y="177" fontSize="9.6" fill="var(--text-secondary)">
        Line 1 is incomplete; lines 3-5
      </text>
      <text x="30" y="191" fontSize="9.6" fill="var(--text-secondary)">
        are completely valid code.
      </text>

      {/* Top right: Naive Fail-Fast Parser */}
      <line x1="252" y1="62" x2="294" y2="62" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#comp-rec-bad)" />
      <rect
        x="298"
        y="12"
        width="528"
        height="88"
        rx="10"
        fill="var(--danger-soft)"
        stroke="var(--danger)"
        strokeWidth="1.5"
      />
      <text x="316" y="36" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Naive Fail-Fast Batch Parser (Drops Trivia, Halts on Error)
      </text>
      <text x="316" y="57" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        SyntaxError at line 1: expected expr, found &quot;fn&quot; -&gt; ABORT
      </text>
      <text x="316" y="79" fontSize="9.8" fill="var(--text-secondary)">
        Result: No tree returned. Autocomplete, hover types, and formatting die for lines 3-5.
      </text>

      {/* Bottom right: Resilient Lossless CST */}
      <line x1="252" y1="150" x2="294" y2="150" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#comp-rec-ok)" />
      <rect
        x="298"
        y="112"
        width="528"
        height="91"
        rx="10"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.5"
      />
      <text x="316" y="136" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Resilient Lossless CST (Panic-Mode Sync + Full Trivia)
      </text>
      <rect x="316" y="148" width="166" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="399" y="165" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ERROR_NODE
      </text>
      <text x="399" y="179" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;let x = 1 +\n&quot;
      </text>

      <rect x="496" y="148" width="128" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="560" y="165" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        COMMENT
      </text>
      <text x="560" y="179" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        trivia kept!
      </text>

      <rect x="638" y="148" width="172" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="724" y="165" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        FN_DEF (&quot;add&quot;)
      </text>
      <text x="724" y="179" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        synced at &quot;fn&quot;
      </text>
    </svg>
  );
}

function RowanGreenRedTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Rowan lossless Concrete Syntax Tree architecture showing immutable Green Tree structural sharing on the left and transient Red Tree cursor wrappers with parent pointers and absolute offsets on the right"
    >
      <defs>
        <marker
          id="comp-rowan-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="comp-red-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Immutable Green Tree */}
      <rect
        x="14"
        y="10"
        width="400"
        height="236"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.7"
      />
      <text x="30" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        A. Immutable Green Tree (Relative Widths Only)
      </text>
      <text x="30" y="51" fontSize="9.6" fill="var(--text-muted)">
        No parent pointers, no absolute offsets -&gt; shared via Arc
      </text>

      <rect x="128" y="68" width="172" height="40" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="214" y="86" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        SOURCE_FILE
      </text>
      <text x="214" y="100" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        text_len = 290
      </text>

      <line x1="170" y1="108" x2="104" y2="144" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#comp-rowan-arr)" />
      <line x1="258" y1="108" x2="312" y2="144" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#comp-rowan-arr)" />

      <rect x="28" y="146" width="154" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="105" y="165" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        LET_STMT (len: 10)
      </text>
      <text x="105" y="181" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        &quot;let&quot;+WS+&quot;x=1;&quot;
      </text>

      <rect x="202" y="146" width="196" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="300" y="165" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        FN_DEF (len: 280)
      </text>
      <text x="300" y="181" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        Reused unchanged via Arc
      </text>

      <text x="214" y="220" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Whitespace, comments &amp; ERROR tokens kept losslessly
      </text>

      {/* Right: Red Tree Cursor Facade */}
      <rect
        x="430"
        y="10"
        width="396"
        height="236"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger)"
        strokeWidth="1.7"
      />
      <text x="446" y="34" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        B. Ephemeral Red Cursor (Green + Offset + Parent)
      </text>
      <text x="446" y="51" fontSize="9.6" fill="var(--text-muted)">
        Built lazily on demand during IDE / LSP queries
      </text>

      <rect x="450" y="70" width="356" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="628" y="91" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        RedNode &#123; green: FN_DEF, offset: 10, parent: Root &#125;
      </text>
      <text x="628" y="109" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Lazy range [10..290) + upward parent() pointer
      </text>

      <line x1="628" y1="122" x2="628" y2="148" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#comp-red-arr)" />

      <rect x="450" y="150" width="356" height="76" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="466" y="171" fontSize="10" fontWeight="700" fill="var(--text)">
        Panic-Mode Recovery Inside Lossless CST:
      </text>
      <text x="466" y="191" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Hit bad token -&gt; wrap in ERROR_NODE
      </text>
      <text x="466" y="210" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. Skip until sync set (&quot;;&quot;, &quot;&#125;&quot;, &quot;fn&quot;, &quot;let&quot;)
      </text>
    </svg>
  );
}

function SimpleIfToCfgSvg() {
  return (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Worked lowering example turning if (x > 0) y = x + 1 else y = 0 from source and nested HIR into four 3-address IR basic blocks bb0, bb1, bb2, and bb3 with br and jmp terminators and CFG edges"
    >
      <defs>
        <marker
          id="comp-sim-ok"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="comp-sim-bad"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="comp-sim-acc"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Source + Nested HIR */}
      <rect
        x="14"
        y="12"
        width="268"
        height="254"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--purple)"
        strokeWidth="1.7"
      />
      <text x="30" y="36" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        1. Source -&gt; Nested AST / HIR
      </text>
      <rect x="28" y="48" width="240" height="58" rx="7" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="40" y="69" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        if (x &gt; 0)
      </text>
      <text x="52" y="84" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        y = x + 1;
      </text>
      <text x="40" y="99" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        else y = 0;
      </text>

      <text x="30" y="127" fontSize="9.8" fontWeight="700" fill="var(--text-secondary)">
        Tree view (nested expressions):
      </text>
      <rect x="28" y="136" width="240" height="114" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="40" y="157" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        If &#123;
      </text>
      <text x="50" y="176" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        cond: Gt(x, 0),
      </text>
      <text x="50" y="195" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        then: Assign(y, Add(x, 1)),
      </text>
      <text x="50" y="214" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        else: Assign(y, 0),
      </text>
      <text x="40" y="233" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        &#125;
      </text>

      {/* Arrow into CFG */}
      <line x1="282" y1="138" x2="310" y2="138" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#comp-sim-acc)" />

      {/* Right: 4 Basic Blocks */}
      <rect
        x="314"
        y="12"
        width="512"
        height="254"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.7"
      />
      <text x="332" y="36" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. 3-Address IR Basic Blocks + CFG Edges
      </text>

      {/* bb0 */}
      <rect x="464" y="48" width="212" height="54" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="570" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        bb0 (Entry)
      </text>
      <text x="570" y="80" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        t1 = x &gt; 0
      </text>
      <text x="570" y="94" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        br t1, bb1, bb2
      </text>

      {/* edges from bb0 */}
      <line x1="510" y1="102" x2="430" y2="132" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#comp-sim-ok)" />
      <rect x="424" y="106" width="44" height="16" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="446" y="117" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        true
      </text>

      <line x1="630" y1="102" x2="710" y2="132" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#comp-sim-bad)" />
      <rect x="672" y="106" width="48" height="16" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="696" y="117" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        false
      </text>

      {/* bb1 (Then) */}
      <rect x="336" y="134" width="194" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="433" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        bb1 (Then)
      </text>
      <text x="433" y="164" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        t2 = x + 1;  y = t2
      </text>
      <text x="433" y="180" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        jmp bb3
      </text>

      {/* bb2 (Else) */}
      <rect x="610" y="134" width="194" height="60" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="707" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        bb2 (Else)
      </text>
      <text x="707" y="164" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        y = 0
      </text>
      <text x="707" y="180" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        jmp bb3
      </text>

      {/* edges into bb3 */}
      <line x1="433" y1="194" x2="508" y2="215" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#comp-sim-acc)" />
      <line x1="707" y1="194" x2="632" y2="215" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#comp-sim-acc)" />

      {/* bb3 (Merge) */}
      <rect x="444" y="216" width="252" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="570" y="233" textAnchor="middle" fontSize="9.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        bb3 (Merge): ... code after if
      </text>
      <text x="570" y="247" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Ch 4 SSA inserts phi(y_then, y_else)
      </text>
    </svg>
  );
}

export function AstToCfgLoweringSvg() {
  return (
    <svg
      viewBox="0 0 840 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Lowering a typed Abstract Syntax Tree for if (a && b) y = 1 else y = 2 into a Control-Flow Graph of five Basic Blocks BB0 through BB4 with explicit True, False, and Goto terminator edges"
    >
      <defs>
        <marker
          id="comp-cfg-ok"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="comp-cfg-warn"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="comp-cfg-goto"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Typed AST */}
      <rect
        x="14"
        y="12"
        width="260"
        height="286"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--purple)"
        strokeWidth="1.7"
      />
      <text x="30" y="36" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        A. Typed AST (Nested Tree)
      </text>
      <text x="30" y="53" fontSize="9.6" fill="var(--text-muted)">
        Short-circuit &amp;&amp; hidden inside Expr
      </text>

      <rect x="28" y="68" width="232" height="114" rx="7" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="40" y="88" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        IfStmt &#123;
      </text>
      <text x="50" y="106" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        cond: And(a: bool, b: bool),
      </text>
      <text x="50" y="124" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        then: Assign(y, 1: i32),
      </text>
      <text x="50" y="142" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        else: Assign(y, 2: i32),
      </text>
      <text x="40" y="160" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        &#125;
      </text>

      <rect x="28" y="196" width="232" height="86" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="40" y="216" fontSize="10" fontWeight="700" fill="var(--purple)">
        Why Lower AST -&gt; CFG?
      </text>
      <text x="40" y="234" fontSize="9.3" fill="var(--text-secondary)">
        1. Short-circuit &amp;&amp; cannot run b
      </text>
      <text x="40" y="250" fontSize="9.3" fill="var(--text-secondary)">
        eagerly if a is false (side effects!).
      </text>
      <text x="40" y="266" fontSize="9.3" fill="var(--text-secondary)">
        2. Dataflow &amp; SSA (Ch 4) need edges.
      </text>

      {/* Right: Control-Flow Graph (Basic Blocks) */}
      <rect
        x="292"
        y="12"
        width="534"
        height="286"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.7"
      />
      <text x="310" y="36" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        B. Lowered CFG: Basic Blocks + Terminators
      </text>

      {/* BB0 */}
      <rect x="316" y="54" width="160" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="396" y="73" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        BB0 (Entry)
      </text>
      <text x="396" y="90" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        br a ? BB1 : BB3
      </text>

      {/* Edge BB0 -> BB1 (True) */}
      <line x1="476" y1="77" x2="574" y2="77" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp-cfg-ok)" />
      <rect x="498" y="58" width="52" height="16" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="524" y="69" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        a == T
      </text>

      {/* BB1 */}
      <rect x="578" y="54" width="184" height="46" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="670" y="73" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        BB1 (Short-Circuit)
      </text>
      <text x="670" y="90" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        br b ? BB2 : BB3
      </text>

      {/* Edge BB0 -> BB3 (False) */}
      <line x1="396" y1="100" x2="396" y2="152" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#comp-cfg-warn)" />
      <rect x="318" y="116" width="58" height="16" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="347" y="127" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        a == F
      </text>

      {/* Edge BB1 -> BB3 (b == F) */}
      <line x1="608" y1="100" x2="472" y2="156" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#comp-cfg-warn)" />
      <rect x="492" y="116" width="58" height="16" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="521" y="127" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        b == F
      </text>

      {/* Edge BB1 -> BB2 (b == T) */}
      <line x1="688" y1="100" x2="688" y2="152" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp-cfg-ok)" />
      <rect x="700" y="116" width="58" height="16" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="729" y="127" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        b == T
      </text>

      {/* BB3 (Else) */}
      <rect x="316" y="156" width="160" height="46" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="396" y="175" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        BB3 (Else)
      </text>
      <text x="396" y="192" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        y = 2; goto BB4
      </text>

      {/* BB2 (Then) */}
      <rect x="608" y="156" width="160" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="688" y="175" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        BB2 (Then)
      </text>
      <text x="688" y="192" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        y = 1; goto BB4
      </text>

      {/* Edges into BB4 */}
      <line x1="396" y1="202" x2="476" y2="238" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#comp-cfg-goto)" />
      <line x1="688" y1="202" x2="608" y2="238" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#comp-cfg-goto)" />

      {/* BB4 (Merge) */}
      <rect x="434" y="240" width="216" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="542" y="259" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        BB4 (Join / Merge)
      </text>
      <text x="542" y="275" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        phi-node candidate in Ch 4 SSA
      </text>
    </svg>
  );
}

const ROWAN_RUST_CODE = `// Simplified Rowan Green/Red tree + HIR lowering
struct GreenNode {
    kind: SyntaxKind,
    text_len: u32,                // relative width ONLY
    children: Vec<Arc<GreenNode>>, // immutable & shared
}

struct RedNode<'a> {
    green: &'a GreenNode,
    offset: u32,                  // computed lazily walking down
    parent: Option<&'a RedNode<'a>>,
}

fn lower_assign_op(red: &RedNode, spans: &mut Vec<ByteRange>, hir: &mut Vec<HirNode>) -> HirId {
    let id = HirId(hir.len() as u32);
    spans.push(ByteRange { start: red.offset, end: red.offset + red.green.text_len });
    let lhs = lower_expr(red.child(0), spans, hir);
    let rhs = lower_expr(red.child(1), spans, hir);
    hir.push(HirNode::Assign(lhs, HirNode::Add(lhs, rhs)));
    id
}`;

export const cstRecoveryTypesAndLoweringTopic: Topic = {
  id: 'cst-recovery-types-and-lowering',
  number: '2.2',
  title: 'Lossless CSTs, AST/HIR Desugaring & CFG Lowering',
  summary:
    'Resilient panic-mode error recovery with Rowan lossless Concrete Syntax Trees (CSTs), CST-to-AST/HIR desugaring with span side tables (bridging cleanly to Ch 3 Semantic Analysis & Types), lowering ASTs to Typed IR + Control-Flow Graphs (CFGs), SOTA frontend architectures, and an interactive parser lab.',
  status: 'ready',
  sections: [
    {
      id: 'rowan-csts-and-type-inference',
      number: '2.2.1',
      title: 'Error Recovery, Rowan Lossless CSTs & AST/HIR Desugaring',
      depth: 'internals',
      summary:
        'Recover cleanly from syntax errors without halting, preserve full source trivia using Rowan Green–Red Concrete Syntax Trees (CSTs), desugar lossless CSTs into arena-indexed Abstract Syntax Trees (ASTs) / High-Level IR (HIR), and hand off clean syntax spans to Chapter 3 Semantic Analysis.',
      prerequisites: ['Section 2.1.2 (LL(k), Pratt & LR(1)/LALR Parsing)'],
      terms: [
        'CST (Concrete Syntax Tree)',
        'Trivia',
        'Panic-Mode Recovery',
        'Rowan Green–Red CST',
        'Structural Sharing',
        'CST-to-AST Desugaring',
        'High-Level IR (HIR)',
      ],
      slides: [
        {
          id: 'cst-recovery-vocab-primer',
          title: 'Why Lossless Trees & Error Recovery Matter (Vocabulary Primer)',
          subtitle:
            'Keeping IDEs alive on half-typed code and defining the seven building blocks behind Rowan Green-Red trees',
          tag: 'Concept · Zero-Jargon On-Ramp',
          fragments: 2,
          takeaway:
            'Batch compilers can stop at the first syntax error, but editors and formatters need lossless CSTs that isolate broken tokens, keep every space and comment, and share unchanged subtrees across keystrokes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FailFastVsLosslessCstSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.7rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Motivating Problem: Live Editing</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Every time you type <code>let x = 1 +</code>, the file is temporarily invalid
                      syntax until you finish typing the right-hand side. If the parser throws away
                      the tree on line 1, autocomplete and go-to-definition break for the entire
                      file below it.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Core Idea: Lossless + Incremental
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A resilient IDE parser wraps broken tokens in an <code>ERROR_NODE</code>,
                      keeps every space and comment intact, and shares untouched function trees in
                      memory so typing one character does not rebuild a 10,000-line file.
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Plain-English Vocabulary Primer</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.45rem 0.9rem',
                    fontSize: '0.79rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>CST (Concrete Syntax Tree):</strong> Lossless tree keeping every token,
                    parenthesis, semicolon, space, and comment byte-for-byte.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>AST (Abstract Syntax Tree):</strong> Streamlined tree of program
                    meaning only (drops grouping parens and formatting whitespace).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Trivia:</strong> Spaces, newlines, and comments (<code>// ...</code>)
                    ignored by grammar rules but required by formatters and refactor tools.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Panic-Mode Recovery / Sync Set:</strong> On an unexpected token, wrap
                    bad input in <code>ERROR_NODE</code> and skip ahead until a safe restart marker
                    like <code>;</code>, <code>&#125;</code>, <code>fn</code>, or <code>let</code>.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Green Node vs. Red Node:</strong> A <em>Green</em> node is immutable and
                    stores only its relative byte width (no parent link). A <em>Red</em> node is a
                    short-lived cursor wrapping a Green node with its parent and absolute offset.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Structural Sharing:</strong> Two tree versions point to the exact same
                    unchanged subtrees in memory instead of copying them.
                  </div>
                  <div style={{ minWidth: 0, gridColumn: '1 / -1' }}>
                    <strong>Span (ByteRange):</strong> Half-open byte slice <code>[start, end)</code>{' '}
                    pointing back to the original UTF-8 source text so error squiggles underline the
                    exact offending characters.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before looking at production data structures, pause on the concrete scenario in the
                diagram above. A developer is halfway through typing line 1 (<code>let x = 1 +</code>
                ). Lines 3–5 (<code>fn add(a: i32)</code>) are completely valid code.
              </p>
              <ul>
                <li>
                  <strong>Top path (A — Naive Fail-Fast):</strong> A classic batch compiler expects
                  an expression after <code>+</code>, encounters the keyword <code>fn</code>, emits
                  a single syntax error, and aborts. Every feature that depends on a syntax tree
                  (syntax-aware highlighting, autocomplete, hover types, rename refactoring) dies
                  for the rest of the file.
                </li>
                <li>
                  <strong>Bottom path (B — Resilient Lossless CST):</strong> The parser isolates{' '}
                  <code>let x = 1 +\n</code> inside a dedicated <code>ERROR_NODE</code>, preserves
                  the <code>COMMENT</code> trivia node byte-for-byte, and resumes cleanly when it
                  sees the synchronization keyword <code>fn</code>. Now <code>FN_DEF (&quot;add&quot;)</code>{' '}
                  parses normally!
                </li>
                <li>
                  <strong>Sync set intuition:</strong> In Chapter 1 (Formal Grammars &amp; Automata),
                  you saw the <code>FOLLOW</code> set of a rule—the tokens allowed immediately after
                  a construct finishes. Statement-boundary tokens like <code>;</code>,{' '}
                  <code>&#125;</code>, <code>fn</code>, and <code>let</code> make great sync sets
                  because they reliably mark the start or end of a fresh declaration or statement.
                </li>
              </ul>
              <p>
                Keep the seven glossary definitions on-screen in mind—especially the split between{' '}
                <strong>Green nodes</strong> (immutable, relative width only) and{' '}
                <strong>Red cursors</strong> (ephemeral, absolute offset + parent pointer). The next
                slide shows how Rowan turns that split into a fast production CST.
              </p>
            </>
          ),
          terms: ['CST (Concrete Syntax Tree)', 'Trivia', 'Panic-Mode Recovery', 'Structural Sharing'],
        },
        {
          id: 'panic-recovery-and-rowan-cst',
          title: 'Panic-Mode Recovery & Rowan Lossless Concrete Syntax Trees (CSTs)',
          subtitle:
            'Synchronizing broken token streams on statement anchors and preserving every byte of trivia in immutable Green-Red trees',
          tag: 'Internals · IDE & Resilient Parsing',
          fragments: 2,
          takeaway:
            'Rowan decouples immutable relative-offset Green trees (shared across edits) from lazy parent-pointing Red cursors, letting parsers wrap malformed tokens in ERROR nodes and resume cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RowanGreenRedTreeSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Panic-Mode Synchronization</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When a user types incomplete code in an Integrated Development Environment
                      (IDE), aborting on the first syntax error blinds autocomplete.{' '}
                      <strong>Panic-mode recovery</strong> wraps unexpected tokens in an{' '}
                      <code>ERROR_NODE</code> and skips until a synchronization set (
                      <code>;</code>, <code>&#125;</code>, <code>fn</code>, <code>let</code>) so
                      later functions still parse cleanly!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Green-Red Trees (Roslyn / Rowan)?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Storing parent pointers or absolute byte offsets inside immutable AST nodes
                      invalidates the <em>entire</em> tree whenever a keystroke shifts offsets at
                      byte 10. Storing only <strong>relative widths</strong> in Green nodes lets
                      unchanged functions stay structurally shared via reference counting (
                      <code>Arc</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Originally popularized by C#&apos;s Roslyn compiler and implemented in Rust as{' '}
                <code>rowan</code> (which powers <code>rust-analyzer</code>), Green–Red trees solve
                a classic immutable data-structure dilemma: how to support both <code>O(1)</code>{' '}
                structural sharing and convenient upward <code>node.parent()</code> navigation.
              </p>
              <ul>
                <li>
                  <strong>Walk through Panel A (Immutable Green Tree):</strong> The root{' '}
                  <code>SOURCE_FILE</code> reports <code>text_len = 290</code>—simply the sum of its
                  children&apos;s relative widths (<code>10 + 280</code>). Look at{' '}
                  <code>FN_DEF (len: 280)</code>: notice it does <em>not</em> store its start byte
                  (<code>10</code>) and does <em>not</em> store a pointer back to{' '}
                  <code>SOURCE_FILE</code>. If you insert 1 byte inside <code>LET_STMT</code>{' '}
                  (making it 11 bytes), <code>FN_DEF</code> is untouched and reused directly via{' '}
                  <code>Arc</code> (Rust&apos;s atomic reference-counted smart pointer, which lets
                  two tree versions safely share the same heap node without copying it).
                </li>
                <li>
                  <strong>Walk through Panel B (Ephemeral Red Cursor):</strong> When an IDE query
                  arrives over the <strong>Language Server Protocol (LSP)</strong>—the standard
                  JSON protocol editors like VS Code use to ask a compiler backend for hover docs,
                  autocomplete, or diagnostics—Rowan wraps the Green node on the fly in a tiny{' '}
                  <code>RedNode</code> holding <code>green</code>, <code>offset: 10</code>, and{' '}
                  <code>parent: Root</code>. Adding <code>offset + green.text_len</code> lazily
                  yields the exact absolute range <code>[10..290)</code>. Once the query returns,
                  the Red cursors are simply dropped.
                </li>
                <li>
                  <strong>Bottom of Panel B (Panic-Mode Box):</strong> Whenever the parser encounters
                  an unexpected token, step 1 wraps the offending span inside{' '}
                  <code>ERROR_NODE</code> (preserving exact source text), and step 2 advances until
                  it hits a safe sync-set boundary (<code>;</code>, <code>&#125;</code>,{' '}
                  <code>fn</code>, <code>let</code>) so later declarations continue parsing.
                </li>
              </ul>
              <Callout kind="production" title="Lossless Round-Trip Invariant">
                Walking every leaf token of a Rowan Concrete Syntax Tree (CST) and concatenating
                their text reproduces the exact input file byte-for-byte—making code formatters,
                automated refactors, and LSP quick-fixes preserve comments and blank lines
                automatically.
              </Callout>
            </>
          ),
          terms: ['Panic-Mode Recovery', 'Rowan Green–Red CST'],
        },
        {
          id: 'cst-to-ast-hir-desugaring',
          title: 'CST -> AST / High-Level IR (HIR) Desugaring & Span Preservation',
          subtitle:
            'Stripping whitespace trivia and grouping parentheses into compact arena nodes while keeping byte spans intact for Chapter 3 Semantic Analysis',
          tag: 'Internals · Desugaring & Bridge to Ch 3',
          fragments: 0,
          takeaway:
            'Desugaring distills a lossless CST into a compact AST / HIR with HirId-indexed span tables—handing clean syntax to Chapter 3 for scope resolution, formal type checking, and ABI layout.',
          visual: (
            <StateTrace
              title="Lowering a Lossless Rowan CST into Desugared HIR (for statement body: x += 1;)"
              columns={['Frontend Stage', 'Tree / Arena Representation', 'Diagnostic & Semantic Bridge']}
              steps={[
                {
                  label: '1. Lossless Rowan CST',
                  status: 'normal',
                  summary:
                    'Retains every keyword, space, comment, parenthesis, and ERROR token via immutable relative-width Green nodes.',
                  state: {
                    'Node Shape': 'COMPOUND_ASSIGN_EXPR [len=7]',
                    'Source Bytes': '"x += 1;" at offsets 18..25',
                    'Trivia & Punct': 'WS(" "), PLUS_EQ("+="), SEMI(";")',
                    'Error Handling': 'Missing RHS wrapped as ERROR_NODE',
                  },
                },
                {
                  label: '2. Trivia & Paren Stripping',
                  status: 'normal',
                  summary:
                    'AST lowering drops comments, whitespace, and grouping parens while recording each node ByteRange in a side table.',
                  state: {
                    'Node Shape': 'Stmt::AssignOp(Add, Path("x"), Lit(1))',
                    'Trivia & Punct': 'Dropped from AST; kept in CST for IDE',
                    'Span Side Table': 'spans[HirId(42)] = ByteRange(18..25)',
                    'Error Handling': 'ERROR_NODE -> Expr::Missing (no cascade)',
                  },
                },
                {
                  label: '3. HIR Desugaring',
                  status: 'normal',
                  summary:
                    'Rewrites surface sugar (for, while, x += 1) into a tiny core set of HIR constructs stored in a flat arena array.',
                  state: {
                    'Node Shape': 'HirExpr::Assign(x, Binary(Add, x, 1))',
                    'Arena Layout': 'Vec<HirNode> indexed by HirId(u32)',
                    'Span Side Table': 'HirId(43) maps back to [18..25) span',
                    'Syntax Sugar': '+= lowered to Assign + Binary(Add)',
                  },
                },
                {
                  label: '4. Bridge to Ch 3 Semantics',
                  status: 'ok',
                  summary:
                    'Clean, desugared HIR passes to Chapter 3 for lexical symbol tables, formal typing rules, and ABI layout.',
                  state: {
                    'Node Shape': 'Decorated HIR ready for CFG lowering',
                    'Name Binding': 'Ch 3 resolves "x" -> unique DefId',
                    'Type Checking': 'Ch 3 runs formal type rules & HM inference',
                    'Next Step (2.2.2)': 'Flatten Typed HIR into CFG Basic Blocks',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why keep both a <strong>Concrete Syntax Tree (CST)</strong> and a desugared{' '}
                <strong>Abstract Syntax Tree (AST) / High-Level IR (HIR)</strong>? Because editors
                and optimizers pull in opposite directions: formatting and refactoring need every
                comment and token intact, whereas type checking and code generation want a tiny,
                uniform tree with zero syntactic sugar (friendly shorthand like <code>+=</code> or{' '}
                <code>for</code> loops that can be expressed using simpler core operations).
              </p>
              <p>Walk step-by-step through the four rows of the trace above:</p>
              <ul>
                <li>
                  <strong>Step 1 (Lossless Rowan CST):</strong> For the exact 7-byte statement{' '}
                  <code>x += 1;</code> starting at byte 18, the CST keeps the space{' '}
                  <code>WS(&quot; &quot;)</code>, the operator <code>+=</code>, and the semicolon{' '}
                  <code>;</code>. If the user had forgotten the <code>1</code>, that missing operand
                  would sit inside an <code>ERROR_NODE</code>.
                </li>
                <li>
                  <strong>Step 2 (Trivia &amp; Paren Stripping):</strong> AST construction drops
                  whitespace and punctuation, keeping only the semantic shape{' '}
                  <code>AssignOp(Add, Path(&quot;x&quot;), Lit(1))</code>. Crucially, it writes{' '}
                  <code>ByteRange(18..25)</code> into a parallel <strong>span side table</strong>{' '}
                  keyed by integer ID so later errors still underline <code>x += 1;</code>. Notice
                  also how <code>ERROR_NODE</code> becomes a sentinel <code>Expr::Missing</code> so
                  the compiler does not spam bogus follow-up errors about an expression that never
                  existed.
                </li>
                <li>
                  <strong>Step 3 (HIR Desugaring):</strong> Surface shorthand <code>x += 1</code>{' '}
                  becomes <code>Assign(x, Binary(Add, x, 1))</code>. Instead of scattering heap
                  pointers across memory, nodes live side-by-side in a flat contiguous vector (an{' '}
                  <strong>arena</strong>) indexed by compact 32-bit <code>HirId(u32)</code> numbers.
                </li>
                <li>
                  <strong>Step 4 (Bridge to Ch 3 Semantics):</strong> Chapter 2 intentionally stops
                  at syntax structure and desugared HIR nodes. We have <em>not</em> yet resolved
                  whether <code>x</code> is a local or global variable or checked its type!
                </li>
              </ul>
              <Callout kind="invariant" title="Bridge to Chapter 3 (Semantic Analysis, Types & ABIs)">
                In <strong>Chapter 3 (Semantic Analysis, Types &amp; ABIs)</strong>, the compiler
                walks these <code>HirId</code> nodes using lexical scope tables, symbol resolution (
                <code>&quot;x&quot; -&gt; DefId</code>), formal typing rules / Hindley–Milner (HM)
                type inference, and target ABI data layouts. Section 2.2.2 assumes a decorated,
                typed HIR tree arrives from that semantic phase and focuses on flattening it into a
                Control-Flow Graph (CFG).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Chapter 5 covers AST construction, syntax-directed translation, and intermediate representations.',
            },
          ],
          terms: ['CST-to-AST Desugaring', 'High-Level IR (HIR)'],
        },
        {
          id: 'rowan-edit-and-desugar-walkthrough',
          title: 'Worked Trace: One Keystroke Inside a Rowan Green-Red Tree',
          subtitle:
            'Inspecting GreenNode, lazy RedNode offsets, and HirId span recording in a minimal Rust model',
          tag: 'Internals · Worked Walkthrough',
          fragments: 0,
          takeaway:
            'Omitting offset and parent fields from GreenNode turns every keystroke into an O(depth) path rebuild while keeping unchanged sibling functions shared via Arc and preserving exact diagnostic spans.',
          visual: (
            <CodeWalkthrough
              title="Minimal Rowan Green-Red Model & CST -> HIR Lowering"
              filename="cst_lower.rs"
              language="rust"
              code={ROWAN_RUST_CODE}
              steps={[
                {
                  title: 'Immutable GreenNode stores relative width only',
                  lines: [2, 3, 4, 5, 6],
                  tag: 'Green Tree',
                  explanation:
                    'text_len is the byte length of this node subtree alone—never its start offset in the file. children holds Arc<GreenNode> pointers so unchanged siblings (like FN_DEF) are reused in O(1) when line 1 changes length.',
                },
                {
                  title: 'RedNode wraps GreenNode lazily on demand',
                  lines: [8, 9, 10, 11, 12],
                  tag: 'Red Cursor',
                  explanation:
                    'Only when an IDE query walks down from the root does the frontend allocate temporary RedNode cursors holding offset (sum of preceding sibling widths) and parent. After the query finishes, RedNodes are discarded.',
                },
                {
                  title: 'Allocate compact HirId & save ByteRange side table',
                  lines: [14, 15, 16],
                  tag: 'Span Table',
                  explanation:
                    'Lowering pushes the node exact UTF-8 ByteRange [offset, offset + text_len) into a flat Vec<ByteRange> indexed by HirId(u32). No whitespace or comment strings need to live inside HirNode.',
                },
                {
                  title: 'Desugar compound assignment into core HIR',
                  lines: [17, 18, 19, 20],
                  tag: 'Desugaring',
                  explanation:
                    'x += 1 lowers recursively into Assign(lhs, Add(lhs, rhs)) stored contiguously in hir: Vec<HirNode>. Notice this keeps downstream type checking and CFG lowering small and uniform.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Even if you do not write Rust every day, read this 21-line sketch like typed
                pseudocode—it captures the entire trick behind <code>rust-analyzer</code> and C#
                Roslyn:
              </p>
              <ul>
                <li>
                  <strong>Lines 2–6 (<code>GreenNode</code>):</strong> Imagine line 1 changes from{' '}
                  <code>let x = 1;</code> (10 bytes) to <code>let x = 10;</code> (11 bytes). The
                  parser builds a fresh <code>LET_STMT</code> (<code>text_len: 11</code>) and a fresh{' '}
                  <code>SOURCE_FILE</code> root (<code>text_len: 291</code>), then simply bumps the
                  reference count on the existing <code>FN_DEF</code> (<code>text_len: 280</code>).
                  Zero bytes of <code>FN_DEF</code> are copied or rewritten!
                </li>
                <li>
                  <strong>Lines 8–12 (<code>RedNode</code>):</strong> Notice the lifetime marker{' '}
                  <code>&apos;a</code> simply means this temporary cursor borrows from the immutable
                  Green tree for the duration of one query. Walking from root past{' '}
                  <code>LET_STMT</code> (width 11) creates a <code>RedNode</code> for{' '}
                  <code>FN_DEF</code> with <code>offset: 11</code>, giving exact absolute span{' '}
                  <code>[11..291)</code> lazily.
                </li>
                <li>
                  <strong>Lines 14–20 (<code>lower_assign_op</code>):</strong> This single function
                  bridges Section 2.2.1 to Chapter 3. It assigns a sequential integer{' '}
                  <code>HirId</code>, saves the exact source <code>ByteRange</code> in{' '}
                  <code>spans</code>, lowers both sides recursively, and emits pure{' '}
                  <code>Assign(lhs, Add(lhs, rhs))</code>. Note: in a full compiler, if{' '}
                  <code>lhs</code> had side effects (like <code>arr[i()] += 1</code>), lowering
                  would bind <code>lhs</code> address to a temporary first so <code>i()</code> runs
                  only once!
                </li>
              </ul>
            </>
          ),
          terms: ['Rowan Green–Red CST', 'Structural Sharing', 'CST-to-AST Desugaring'],
        },
        {
          id: 'check-rowan-and-cst-desugaring',
          title: 'Diagnostic Check: Rowan Lossless CSTs & AST/HIR Desugaring',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          fragments: 0,
          takeaway:
            'Green nodes omit parent pointers and absolute offsets so subtrees share across edits; AST/HIR desugaring strips trivia and sugar while preserving HirId-indexed byte spans for diagnostics.',
          visual: (
            <CheckQuestion
              scenario="An Integrated Development Environment (IDE) edits byte 12 inside a 5,000-line file backed by a Rowan Green-Red Concrete Syntax Tree (CST), and then lowers a `for` loop into High-Level IR (HIR)."
              prompt="Why can Rowan reuse unchanged Green subtrees after the edit, and how does HIR desugaring still report accurate line/column errors after dropping CST trivia?"
              options={[
                {
                  id: 'a',
                  label: 'Green nodes store absolute spans and patch diffs; HIR embeds full comment strings',
                  detail: 'Each Green subtree updates its offset field in place during red cursor traversal.',
                },
                {
                  id: 'b',
                  label: 'Green nodes hold mutable parent links; HIR re-lexes raw UTF-8 on every error',
                  detail: 'Keeping parent pointers avoids Red cursors while HIR rescans source lines.',
                },
                {
                  id: 'c',
                  label: 'Green nodes store only relative widths; HIR keeps a NodeId -> ByteSpan side table',
                  detail: 'Red cursors compute absolute offsets lazily while HIR preserves exact error spans.',
                },
                {
                  id: 'd',
                  label: 'Green nodes drop trivia to shrink trees; HIR skips syntactic desugaring for loops',
                  detail: 'Discarding comments lets the parser skip reparsing untouched declarations.',
                },
              ]}
              correctId="c"
              explanation="Rowan Green nodes store only relative byte widths and no parent pointers, so unchanged functions remain shared via reference counting even when earlier bytes shift; Red cursors compute absolute offsets lazily on demand. When desugaring CST -> AST/HIR, the frontend drops whitespace and sugar (like `for` loops) while storing a compact `HirId -> ByteSpan` side table so Chapter 3 type errors still point to exact source characters."
            />
          ),
          notes: (
            <>
              <p>Walk through why each distractor breaks a core invariant from Section 2.2.1:</p>
              <ul>
                <li>
                  <strong>Why (a) fails:</strong> If Green nodes stored absolute byte offsets, an
                  edit at byte 12 would force mutating every single node after byte 12—destroying
                  both immutability and structural sharing. And embedding comments inside HIR wastes
                  cache space during type checking.
                </li>
                <li>
                  <strong>Why (b) fails:</strong> Mutable parent pointers break sharing (a single
                  shared subtree cannot have two different parents across revision 1 and revision 2)
                  and make concurrent reads unsafe.
                </li>
                <li>
                  <strong>Why (d) fails:</strong> Dropping trivia breaks the lossless round-trip
                  invariant needed by formatters, and skipping loop desugaring forces Chapter 3 and
                  Section 2.2.2 to duplicate logic across every loop syntax.
                </li>
                <li>
                  <strong>Why (c) wins:</strong> Relative widths keep Green trees 100% position-
                  independent and cacheable, while the <code>HirId -&gt; ByteSpan</code> side table
                  keeps diagnostics exact without bloating HIR nodes.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'ast-to-ir-cfg-and-sota-frontends',
      number: '2.2.2',
      title: 'AST -> Typed IR + CFG Lowering, SOTA Frontends & Interactive Lab',
      depth: 'sota',
      summary:
        'Lower high-level typed ASTs into explicit 3-address IR Basic Blocks and Control-Flow Graph (CFG) edges, examine State-of-the-Art (SOTA) incremental query frontends and memory layouts, practice Pratt vs. LR(1) in the interactive POE lab, and synthesize Chapter 2.',
      prerequisites: ['Section 2.2.1 (Rowan Lossless CSTs & AST/HIR Desugaring)'],
      terms: [
        'Basic Block (BB)',
        'Terminator',
        'Control-Flow Graph (CFG)',
        '3-Address Code (3AC)',
        'Interner / String Pool',
        'Query-Based Frontend',
      ],
      slides: [
        {
          id: 'cfg-lowering-primer',
          title: 'From Nested Code to Basic Blocks & CFGs (Worked Example)',
          subtitle:
            'Lowering if (x > 0) y = x + 1; else y = 0; into 3-address IR basic blocks, terminators, and CFG edges',
          tag: 'Concept · Zero-Jargon On-Ramp',
          fragments: 2,
          takeaway:
            'Lowering turns nested expressions and structured if/else trees into flat 3-address instructions grouped inside single-entry, single-exit Basic Blocks connected by explicit branch and jump terminators.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.78rem' }}>
              <SimpleIfToCfgSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.7rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Why Flatten Expressions to 3AC?</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      CPUs do not execute nested trees directly—they execute one simple instruction
                      at a time and jump to labeled addresses. Splitting{' '}
                      <code>y = x + 1</code> into <code>t2 = x + 1; y = t2</code> gives each step at
                      most one operator and one temporary destination.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. What Happens at Merge Block bb3?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Two paths enter <code>bb3</code>: <code>bb1</code> assigned{' '}
                      <code>y = x + 1</code>, while <code>bb2</code> assigned <code>y = 0</code>. In{' '}
                      <strong>Chapter 4 (SSA)</strong>, the compiler inserts a{' '}
                      <code>phi</code>-node (a virtual selector picking whichever value came along
                      the executed incoming edge).
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Section 2.2.2 Plain-English Glossary</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.42rem 0.9rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>HIR (High-Level IR):</strong> Desugared tree close to source language
                    (drops surface sugar like <code>for</code> and <code>+=</code>, keeps types).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Basic Block (BB):</strong> Straight-line instruction list with one entry
                    at the top and one jump/branch exit at the bottom.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Terminator:</strong> Final instruction of a Basic Block controlling
                    where execution goes next (<code>br</code>, <code>jmp</code>, <code>ret</code>).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>CFG (Control-Flow Graph):</strong> Directed graph where nodes are Basic
                    Blocks and arrows are possible runtime jumps between them.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>3-Address Code (3AC):</strong> Flat IR where each step computes one
                    simple op from at most two inputs into one result (<code>t1 = x &gt; 0</code>).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Interner / String Pool:</strong> Table storing each unique identifier
                    string once and returning a cheap 32-bit integer handle (<code>SymId</code>).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Query-Based Frontend:</strong> Compiler structured as memoized pure
                    functions (e.g. <code>parse(file)</code>, <code>sig(fn)</code>) rather than one
                    blind batch run.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Error Recovery:</strong> Isolating syntax or type mistakes with
                    placeholder nodes (<code>ERROR_NODE</code> / <code>Missing</code>) so remaining
                    code still compiles cleanly.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace every single box and arrow in the worked lowering diagram above for{' '}
                <code>if (x &gt; 0) y = x + 1; else y = 0;</code>:
              </p>
              <ul>
                <li>
                  <strong><code>bb0 (Entry)</code>:</strong> Computes the condition into temporary{' '}
                  <code>t1 = x &gt; 0</code>, then ends with conditional branch terminator{' '}
                  <code>br t1, bb1, bb2</code>. If <code>t1</code> is true, follow the green arrow
                  to <code>bb1</code>; if false, follow the red arrow to <code>bb2</code>.
                </li>
                <li>
                  <strong><code>bb1 (Then)</code>:</strong> Computes <code>t2 = x + 1</code>,
                  stores it in <code>y</code>, and ends with unconditional jump terminator{' '}
                  <code>jmp bb3</code>. Notice execution cannot fall off the bottom of a block
                  without an explicit terminator!
                </li>
                <li>
                  <strong><code>bb2 (Else)</code>:</strong> Assigns <code>y = 0</code> and ends
                  with <code>jmp bb3</code>.
                </li>
                <li>
                  <strong><code>bb3 (Merge)</code>:</strong> The single join block where control
                  resumes for whatever code follows the <code>if</code> statement. Notice we do{' '}
                  <em>not</em> assume you already know Chapter 4&apos;s Static Single Assignment
                  (SSA) rules yet: for now, just see why <code>bb3</code> is special—depending on
                  which arrow arrived at runtime, <code>y</code> holds either <code>x + 1</code> or{' '}
                  <code>0</code>. Chapter 4 formalizes that choice using a <code>phi</code>-node!
                </li>
              </ul>
            </>
          ),
          terms: ['Basic Block (BB)', 'Terminator', 'Control-Flow Graph (CFG)', '3-Address Code (3AC)'],
        },
        {
          id: 'ast-to-typed-ir-cfg-lowering',
          title: 'Lowering Typed AST -> High-Level IR (HIR) & Control-Flow Graph (CFG)',
          subtitle:
            'Flattening short-circuit booleans (&& / ||) and loops into explicit Basic Blocks (BBs) and branch terminators',
          tag: 'SOTA · IR & CFG Lowering',
          fragments: 2,
          takeaway:
            'Short-circuit operators cannot be evaluated eagerly inside one block; lowering turns them into conditional Basic Blocks connected by branch/goto terminators—the exact graph Ch 4 SSA analyzes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AstToCfgLoweringSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Anatomy of a Basic Block (BB)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>Basic Block (BB)</strong> is a straight-line sequence of typed
                      instructions with <em>one entry point</em> (first instruction) and{' '}
                      <em>one exit terminator</em> (<code>br</code>, <code>switch</code>,{' '}
                      <code>goto</code>, or <code>ret</code>). No jumps land in the middle, and no
                      branches leave early.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Desugar AST -&gt; HIR -&gt; MIR/CFG?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Desugaring <code>for</code> loops, <code>match</code> patterns, and{' '}
                      <code>&amp;&amp;</code>/<code>||</code> through <strong>HIR</strong> into a
                      small <strong>Mid-Level IR (MIR)</strong> CFG means Chapter 4&apos;s
                      Static Single Assignment (SSA) passes and dataflow analyses only handle ~5
                      control-flow primitives instead of 40 AST constructs!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Now compare the simple <code>if</code> from the previous slide to a harder case:{' '}
                <code>if (a &amp;&amp; b) y = 1; else y = 2;</code>. Trace every box and colored
                arrow in the CFG on the right:
              </p>
              <ul>
                <li>
                  <strong><code>BB0 (Entry)</code>:</strong> Tests only <code>a</code> (
                  <code>br a ? BB1 : BB3</code>). If <code>a == F</code> (solid red arrow down),
                  execution jumps straight to <code>BB3 (Else)</code>—<code>b</code> is{' '}
                  <strong>never evaluated</strong>! That guarantees short-circuit safety when{' '}
                  <code>b</code> guards a pointer dereference, division, or function call with side
                  effects.
                </li>
                <li>
                  <strong><code>BB1 (Short-Circuit)</code>:</strong> Reached only via the green{' '}
                  <code>a == T</code> arrow. It tests <code>b</code> (<code>br b ? BB2 : BB3</code>
                  ). On <code>b == F</code> (dashed red arrow diagonally down-left), it also lands in{' '}
                  <code>BB3 (Else)</code>. On <code>b == T</code> (green arrow down), it enters{' '}
                  <code>BB2 (Then)</code>.
                </li>
                <li>
                  <strong><code>BB2 (Then)</code> &amp; <code>BB3 (Else)</code>:</strong> Assign{' '}
                  <code>y = 1</code> or <code>y = 2</code>, then follow the accent{' '}
                  <code>goto BB4</code> arrows into the merge block <code>BB4</code>.
                </li>
                <li>
                  <strong>Loops follow the same recipe:</strong> To lower{' '}
                  <code>while (cond) body</code>, create a <code>header</code> block testing{' '}
                  <code>cond</code>, branch true to <code>body</code> (which ends with{' '}
                  <code>goto header</code>) and false to <code>exit</code>. Keeping a tiny stack of
                  active <code>(continue_target, break_target)</code> block IDs handles nested{' '}
                  <code>break</code> and <code>continue</code> in 10 lines of code!
                </li>
              </ul>
              <Callout kind="invariant" title="Bridge to Chapter 3 (Types) & Chapter 4 (SSA)">
                This diagram shows a decorated/typed AST arriving from{' '}
                <strong>Chapter 3 (Semantic Analysis, Types &amp; ABIs)</strong>—you do not need Ch
                3&apos;s full Hindley–Milner inference algorithm to follow the CFG edges here.
                Downstream in <strong>Chapter 4 (SSA IR &amp; Dataflow Optimizations)</strong>,
                every merge block like <code>BB4</code> becomes a candidate for <code>phi</code>
                -node insertion so every variable has exactly one static definition.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Chapters 5 & 7 cover Intermediate Representations, AST-to-CFG construction, and short-circuit boolean lowering.',
            },
          ],
          terms: ['Basic Block (BB)', 'Control-Flow Graph (CFG)', 'High-Level IR (HIR)'],
        },
        {
          id: 'sota-frontends-diagnostics-and-throughput',
          title: 'State of the Art: Compact Spans, Interners & Query Frontends',
          subtitle:
            'How Clang SourceLocation bitpacking, string pools, and rust-analyzer Salsa queries keep frontend memory tight',
          tag: 'SOTA · Production Engineering',
          fragments: 2,
          takeaway:
            'Production frontends pack source locations into 32-bit integers, intern repeated identifiers into u32 IDs inside flat arenas, and memoize per-function queries to skip unnecessary re-checking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Per-Token / Per-Location Memory Footprint Across Frontend Designs (Bytes)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Clang SourceLocation (32-bit packed ID)',
                    sublabel: 'Single u32 encodes FileID + byte offset + macro bit',
                    value: 4,
                    displayValue: '4 B / loc',
                    tone: 'ok',
                  },
                  {
                    label: 'Zero-Copy Token { kind, start, len }',
                    sublabel: 'u16 kind + u32 offset + u32 len into immutable UTF-8 buffer',
                    value: 12,
                    displayValue: '12 B / token',
                    tone: 'accent',
                  },
                  {
                    label: 'Rowan GreenToken (Interned + Arc)',
                    sublabel: 'Lossless CST leaf sharing common keywords/whitespace',
                    value: 16,
                    displayValue: '~16 B / unique',
                    tone: 'teal',
                  },
                  {
                    label: 'Naive Heap Token (String + PathBuf + Line/Col)',
                    sublabel: 'Per-token heap allocation + pointer chasing + string copy',
                    value: 64,
                    displayValue: '64+ B / token',
                    tone: 'danger',
                  },
                ]}
                footnote="Smaller token/AST representations fit inside L1/L2 CPU caches and eliminate millions of allocator free() calls."
              />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. String Interner / Arena Allocation</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If an identifier like <code>count</code> appears 800 times, a{' '}
                      <strong>string interner</strong> stores the bytes <em>once</em> and hands out
                      a 4-byte <code>SymId(u32)</code>. Comparing two variable names becomes a
                      single integer equality check instead of comparing characters!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Query-Based Memoization (Early Cutoff)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A <strong>query-based frontend</strong> caches pure functions like{' '}
                      <code>parse(file_id)</code> and <code>fn_sig(def_id)</code>. Changing code or
                      comments inside one function body leaves its signature unchanged, stopping
                      downstream re-typechecking immediately!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Incremental Demand-Driven Compilers (Salsa / rustc)">
                Instead of running monolithic Lex -&gt; Parse -&gt; TypeCheck passes across an entire
                project on every keystroke, modern compilers (<code>rustc</code> queries,{' '}
                <code>rust-analyzer</code> via Salsa, TypeScript) memoize pure functions on demand
                and compute only what the current file edit or IDE cursor actually asks for.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>Walk across all four bars in the chart from bottom (worst) to top (tightest):</p>
              <ul>
                <li>
                  <strong>64+ B Naive Heap Token (red):</strong> Every token allocates its own heap{' '}
                  <code>String</code>, copies the file path, and precomputes line/column numbers
                  even if no error ever occurs. Worse, 64 bytes fills an entire CPU cache line—every
                  token fetch misses L1 cache and chases a heap pointer.
                </li>
                <li>
                  <strong>~16 B Rowan GreenToken (teal):</strong> Keeps whitespace and comments
                  losslessly for IDEs, yet interning common tokens (single spaces, semicolons,{' '}
                  <code>let</code>) lets the entire file share one immutable instance via{' '}
                  <code>Arc</code>.
                </li>
                <li>
                  <strong>12 B Zero-Copy Token (blue):</strong> Stores only token tag (
                  <code>u16</code>), start byte (<code>u32</code>), and length (<code>u32</code>)
                  into the immutable source buffer. Line/column numbers are computed lazily from a
                  small newline-offset table only when printing a diagnostic.
                </li>
                <li>
                  <strong>4 B Clang SourceLocation (green):</strong> Packs a file/macro index and
                  byte offset into a single 32-bit integer—16× smaller than the naive heap token, so
                  16 locations sit inside one 64-byte CPU cache line!
                </li>
              </ul>
              <p>
                Two extra systems wins power modern frontends: (1){' '}
                <strong>Arena allocation</strong> packs AST/IR nodes in contiguous{' '}
                <code>Vec&lt;Node&gt;</code> arrays referenced by 32-bit indices and frees the whole
                tree in one <code>O(1)</code> drop; (2) <strong>parallel file lexing</strong> plus{' '}
                <strong>SIMD (Single Instruction, Multiple Data)</strong> byte scanning (covered in
                Section 2.1.1) lexes independent translation units across all CPU cores before
                merging symbol tables.
              </p>
            </>
          ),
          references: [
            {
              label: 'Parsing Gigabytes of JSON per Second',
              authors: 'Langdale, G. & Lemire, D.',
              venue: 'The VLDB Journal, 28(6), pp. 941–960',
              year: 2019,
              note: 'Demonstrates SIMD bitmask scanning and compact structural tape representations.',
            },
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Discusses symbol table scoping, arena allocation, and frontend engineering.',
            },
          ],
          terms: ['Interner / String Pool', 'Query-Based Frontend'],
        },
        {
          id: 'query-cutoff-derivation',
          title: 'Worked Trace: Query-Based Early Cutoff After a Function Body Edit',
          subtitle:
            'How Salsa / rustc stops a 1-character body edit from cascading into whole-project re-typechecking',
          tag: 'SOTA · Incremental Architecture',
          fragments: 0,
          takeaway:
            'Separating a function signature query from its body query lets incremental compilers prove downstream callers are unaffected and skip re-typechecking them in O(1).',
          visual: (
            <StateTrace
              title="Edit Inside fn add(a: i32, b: i32) -> i32: return a + b;  ==>  return a + b + 1;"
              columns={['Query Name', 'Cached Result / Action', 'Why Downstream Stops']}
              steps={[
                {
                  label: '1. file_text(lib.rs)',
                  status: 'normal',
                  summary:
                    'User types "+ 1" inside fn add body; source revision bumps from R1 to R2.',
                  state: {
                    'Input Key': 'lib.rs (R1 -> R2)',
                    'Query Result': 'Updated UTF-8 buffer (+4 bytes)',
                    'Dependents Marked': 'parse_cst(lib.rs) marked dirty',
                    'Cost': 'O(1) input update',
                  },
                },
                {
                  label: '2. parse_cst(lib.rs)',
                  status: 'normal',
                  summary:
                    'Reparses only the edited region into a new Rowan GreenNode for fn add; sibling functions stay shared.',
                  state: {
                    'Changed Node': 'FN_DEF("add") rebuilt via Green tree',
                    'Sibling Nodes': 'Reused unchanged via Arc pointers',
                    'Dependents Marked': 'fn_sig(add) & body_ir(add)',
                    'Cost': 'Proportional to edited function only',
                  },
                },
                {
                  label: '3. fn_signature(add)',
                  status: 'ok',
                  summary:
                    'Re-extracts parameter & return types; compares equal to R1 cached result -> EARLY CUTOFF!',
                  state: {
                    'R1 Signature': '(i32, i32) -> i32',
                    'R2 Signature': '(i32, i32) -> i32 (UNCHANGED!)',
                    'Cutoff Status': 'Memoized value equal -> stop propagation',
                    'Cost': 'Microsecond check',
                  },
                },
                {
                  label: '4. typecheck(main.rs)',
                  status: 'ok',
                  summary:
                    'main() depends on fn_signature(add), NOT body_ir(add). Its cached result stays green and is skipped!',
                  state: {
                    'Dependency': 'fn_signature(add) timestamp unchanged',
                    'Action Taken': 'SKIPPED (cache hit)',
                    'Body Re-check': 'Only body_ir(add) runs for add itself',
                    'IDE Latency': 'Sub-millisecond feedback in editor',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This four-step trace shows how all the pieces of Chapter 2 lock together in a real
                incremental compiler like <code>rustc</code> or <code>rust-analyzer</code> (powered
                by the Salsa query engine):
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Input changes):</strong> The editor hands the frontend a new
                  UTF-8 text buffer for <code>lib.rs</code>, bumping the revision counter from{' '}
                  <code>R1</code> to <code>R2</code>.
                </li>
                <li>
                  <strong>Step 2 (Rowan structural sharing):</strong> <code>parse_cst(lib.rs)</code>{' '}
                  rebuilds only the path down to <code>fn add</code>; every other function in the
                  file keeps its existing immutable <code>GreenNode</code> pointer.
                </li>
                <li>
                  <strong>Step 3 (Early cutoff):</strong> Here is the magic of query-based
                  frontends. The compiler splits a function into two separate queries:{' '}
                  <code>fn_signature(add)</code> (its public contract) and <code>body_ir(add)</code>{' '}
                  (its private implementation). Because <code>(i32, i32) -&gt; i32</code> equals the
                  value cached at <code>R1</code>, Salsa triggers an <strong>early cutoff</strong>:
                  it marks the signature&apos;s last-changed revision as still <code>R1</code>!
                </li>
                <li>
                  <strong>Step 4 (Callers skipped):</strong> Suppose 400 other files call{' '}
                  <code>add(...)</code>. Because they depend only on <code>fn_signature(add)</code>,
                  all 400 cache entries remain valid and do <em>zero</em> re-parsing, re-typechecking,
                  or CFG re-lowering. Only <code>body_ir(add)</code> re-runs!
                </li>
              </ul>
            </>
          ),
          terms: ['Query-Based Frontend', 'Structural Sharing', 'Rowan Green–Red CST'],
        },
        {
          id: 'pratt-and-lr-parser-lab',
          title: 'Interactive Lab: Pratt Binding Power vs. LR(1)/LALR(1) Shift-Reduce',
          subtitle:
            'Predict -> Observe -> Explain (POE) across asymmetric Pratt precedence climbing and LR(1) conflict resolution',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Pratt binding powers (lbp, rbp) and LR(1) shift-reduce precedence rules construct identical syntax trees through two dual mechanisms: recursive threshold climbing vs. stack handle reduction.',
          visual: <PrattAndLrParserLab />,
          notes: (
            <>
              <p>
                Work through all four presets using <strong>Predict -&gt; Observe -&gt; Explain</strong>
                —always lock in a prediction at <strong>Step 0</strong> before pressing{' '}
                <strong>Next</strong>:
              </p>
              <ul>
                <li>
                  <strong>Quick symbol key:</strong> <code>nud</code> (null denotation) handles an
                  atom at the start of an expression (like <code>1</code> or <code>a</code>).{' '}
                  <code>lbp</code> (left binding power) tests whether an operator is strong enough
                  to attach to the left operand inside the current call; <code>rbp</code> (right
                  binding power) sets the threshold passed recursively for its right operand.
                </li>
                <li>
                  <strong>Preset 1 (<code>1 + 2 * 3 ^ 2</code>):</strong> Watch how{' '}
                  <code>+ (11,12)</code> yields to <code>* (13,14)</code>, which yields to{' '}
                  <code>^ (21,20)</code>—putting the weakest operator (<code>+</code>) at the AST
                  root and evaluating <code>3 ^ 2</code> deepest.
                </li>
                <li>
                  <strong>Preset 2 (<code>a = b = c + 1</code>):</strong> Notice{' '}
                  <code>rbp(&quot;=&quot;) = 1 &lt; lbp(&quot;=&quot;) = 2</code>. That asymmetry
                  lets the recursive right-hand call accept a second <code>=</code>, building
                  right-associative <code>a = (b = (c + 1))</code> with zero grammar hacks.
                </li>
                <li>
                  <strong>Preset 3 (LR(1) Dangling Else):</strong> When lookahead is{' '}
                  <code>else</code> after <code>if c1 then if c2 then s1</code>, both{' '}
                  <code>SHIFT</code> and <code>REDUCE</code> are legal. Standard LR generators pick{' '}
                  <code>SHIFT</code>, attaching <code>else s2</code> to the nearest inner{' '}
                  <code>if c2</code>.
                </li>
                <li>
                  <strong>Preset 4 (LALR(1) <code>id + id * id</code>):</strong> With{' '}
                  <code>%left &quot;+&quot;, %left &quot;*&quot;</code>, seeing <code>*</code> on
                  top of <code>[E1, +, E2]</code> chooses <code>SHIFT &quot;*&quot;</code> over
                  premature <code>REDUCE</code>, delaying addition until <code>E2 * E3</code> reduces
                  first.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-lowering-and-frontend-synthesis',
          title: 'Diagnostic Check: AST -> Typed IR + CFG Lowering',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          fragments: 0,
          takeaway:
            'Short-circuit operators (&&, ||) require explicit conditional branch Basic Blocks during AST-to-CFG lowering, turning nested trees into single-entry, single-exit blocks ready for Ch 4 SSA.',
          visual: (
            <CheckQuestion
              scenario="A language frontend lowers `if (ptr != null && ptr.len > 0) { x = 1; } else { x = 2; }` from a typed AST into Basic Blocks (BBs) of a Control-Flow Graph (CFG)."
              prompt="Why must `&&` create a separate conditional Basic Block for `ptr.len > 0` instead of emitting both comparisons inside BB0?"
              options={[
                {
                  id: 'a',
                  label: 'Pratt binding powers require two basic blocks per binary operator',
                  detail: 'Every binary AST node lowers to a dedicated branch block in MIR.',
                },
                {
                  id: 'b',
                  label: 'Rowan Green trees cannot store boolean expressions in a single node',
                  detail: 'Green nodes split logical operators across separate text ranges.',
                },
                {
                  id: 'c',
                  label: 'CST-to-AST desugaring forbids boolean conditions inside the entry Basic Block',
                  detail: 'Entry blocks only accept integer comparisons before type lowering.',
                },
                {
                  id: 'd',
                  label: 'Short-circuit semantics forbid evaluating ptr.len when ptr is null',
                  detail: 'Splitting BB0 -> BB1 guarantees ptr.len executes only on the true edge.',
                },
              ]}
              correctId="d"
              explanation="Logical `&&` is short-circuiting control flow, not an eager arithmetic instruction! Evaluating `ptr.len > 0` eagerly inside `BB0` when `ptr == null` would cause a null-pointer dereference. Lowering `&&` emits `BB0` (`br (ptr != null) ? BB1 : BB3`) and places `ptr.len > 0` strictly inside `BB1`."
            />
          ),
          notes: (
            <>
              <p>Quick check on why the three distractors are wrong:</p>
              <ul>
                <li>
                  <strong>Why (a) fails:</strong> Pratt binding powers only decide AST grouping
                  during parsing; ordinary binary operators like <code>a + b</code> stay inside the
                  same Basic Block as a single 3-address instruction.
                </li>
                <li>
                  <strong>Why (b) fails:</strong> Rowan Green trees represent raw syntax losslessly
                  with no Basic Block restrictions whatsoever—Basic Blocks do not exist until CFG
                  lowering.
                </li>
                <li>
                  <strong>Why (c) fails:</strong> Entry blocks routinely hold boolean comparisons
                  like <code>t1 = ptr != null</code> followed by <code>br t1, BB1, BB3</code>.
                </li>
                <li>
                  <strong>Why (d) wins:</strong> <code>&amp;&amp;</code> promises not to evaluate
                  its right operand if the left operand is false, preventing a crash when{' '}
                  <code>ptr</code> is <code>null</code>.
                </li>
              </ul>
              <Callout kind="invariant" title="Chapter 2 Complete — Where You Go Next">
                You now own the entire frontend pipeline: raw UTF-8 scanning and SIMD/DFA lexing
                (2.1.1), LL(k)/Pratt vs. LR(1)/LALR(1) parsing (2.1.2), resilient Rowan lossless
                CSTs and HIR desugaring (2.2.1), and 3-address IR CFG lowering plus query-based
                frontends (2.2.2). Next stop:{' '}
                <strong>Chapter 3: Semantic Analysis, Types &amp; ABIs</strong> (scope resolution,
                formal typing, and ABI layout), followed by{' '}
                <strong>Chapter 4: SSA IR &amp; Dataflow Optimizations</strong> (turning merge
                blocks like <code>bb3</code> / <code>BB4</code> into SSA with <code>phi</code>
                -nodes)!
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
