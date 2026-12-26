import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';

function FrontendPipelineSvg() {
  const stages = [
    {
      title: '1. Source Buffer',
      sub: 'UTF-8 bytes [0..N)',
      detail: 'mmap / immutable slice',
      x: 18,
      tone: 'accent' as const,
    },
    {
      title: '2. Zero-Copy Lexer',
      sub: 'DFA / SIMD Scanner',
      detail: 'Token {kind, off, len}',
      x: 180,
      tone: 'teal' as const,
    },
    {
      title: '3. Parser (CST/AST)',
      sub: 'LL(k)+Pratt or LR(1)',
      detail: 'Lossless CST → AST',
      x: 342,
      tone: 'purple' as const,
    },
    {
      title: '4. Semantic Pass',
      sub: 'Ch 3: Scopes + Types',
      detail: 'Decorated AST / HIR',
      x: 504,
      tone: 'warn' as const,
    },
    {
      title: '5. IR + CFG Lowering',
      sub: 'Basic Blocks + Edges',
      detail: 'Typed IR ready for SSA',
      x: 666,
      tone: 'ok' as const,
    },
  ];

  const palette = {
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 840 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Compiler frontend pipeline from UTF-8 source bytes through zero-copy lexer, parser CST and AST, type inference, and IR plus Control-Flow Graph lowering"
    >
      <defs>
        <marker
          id="comp-pipe-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="174"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Compiler Frontend Pipeline: Streaming Bytes to Typed Control-Flow Graph (CFG)
      </text>

      {stages.map((st, idx) => {
        const p = palette[st.tone];
        return (
          <g key={st.title}>
            <rect
              x={st.x}
              y={48}
              width="144"
              height="92"
              rx="8"
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth="1.6"
            />
            <text
              x={st.x + 72}
              y={71}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="var(--text)"
            >
              {st.title}
            </text>
            <text
              x={st.x + 72}
              y={91}
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill={p.stroke}
            >
              {st.sub}
            </text>
            <rect
              x={st.x + 8}
              y={104}
              width="128"
              height="24"
              rx="5"
              fill="var(--bg-elevated)"
              stroke="var(--border)"
            />
            <text
              x={st.x + 72}
              y={120}
              textAnchor="middle"
              fontSize="9.4"
              fontFamily="var(--font-mono)"
              fill="var(--text-secondary)"
            >
              {st.detail}
            </text>
            {idx < stages.length - 1 && (
              <line
                x1={st.x + 144}
                y1={94}
                x2={stages[idx + 1].x - 2}
                y2={94}
                stroke="var(--text-muted)"
                strokeWidth="1.8"
                markerEnd="url(#comp-pipe-arr)"
              />
            )}
          </g>
        );
      })}

      <text
        x="420"
        y="165"
        textAnchor="middle"
        fontSize="10.2"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Invariant: Every diagnostic carries a byte span [start, end) tracing back to the original UTF-8 buffer
      </text>
    </svg>
  );
}

export function PrattVsLrParseSvg() {
  return (
    <svg
      viewBox="0 0 840 310"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of Top-Down LL(k) Recursive Descent with Pratt Binding Power versus Bottom-Up LR(1) and LALR(1) Shift-Reduce Table Parsing"
    >
      <defs>
        <marker
          id="comp-pratt-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="comp-lr-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left Panel: Top-Down LL(k) + Pratt */}
      <rect
        x="14"
        y="10"
        width="396"
        height="290"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.7"
      />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Top-Down: LL(k) Descent + Pratt Expressions
      </text>
      <text x="30" y="51" fontSize="10" fill="var(--text-muted)">
        Left-to-right, Leftmost derivation (rustc, clang, go, zig)
      </text>

      {/* Top-down tree boxes */}
      <rect x="132" y="68" width="160" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="212" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        parse_stmt() [LL(k)]
      </text>

      <line x1="175" y1="100" x2="112" y2="132" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#comp-pratt-arr)" />
      <line x1="249" y1="100" x2="310" y2="132" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#comp-pratt-arr)" />

      {/* Edge pill placed cleanly in the vertical band above target boxes */}
      <rect x="150" y="106" width="124" height="18" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="212" y="118" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        peek() dispatches
      </text>

      <rect x="34" y="134" width="156" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="112" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        expect("let")
      </text>

      <rect x="218" y="134" width="174" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="305" y="151" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        expr_bp(min_bp=0)
      </text>
      <text x="305" y="164" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Pratt precedence loop
      </text>

      {/* Pratt advantages box */}
      <rect x="30" y="188" width="364" height="96" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="44" y="208" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Why Production Frontends Prefer LL(k) + Pratt:
      </text>
      <text x="44" y="226" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Custom error messages at exact parse context
      </text>
      <text x="44" y="244" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Handles C++ / Rust context-sensitive syntax
      </text>
      <text x="44" y="262" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • O(n) time, flat table of (lbp, rbp) integers
      </text>

      {/* Right Panel: Bottom-Up LR(1)/LALR */}
      <rect
        x="430"
        y="10"
        width="396"
        height="290"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--purple)"
        strokeWidth="1.7"
      />
      <text x="446" y="34" fontSize="12" fontWeight="700" fill="var(--purple)">
        B. Bottom-Up: LR(1) &amp; LALR(1) Shift-Reduce
      </text>
      <text x="446" y="51" fontSize="10" fill="var(--text-muted)">
        Left-to-right, Rightmost derivation in reverse (Yacc, Bison, Menhir)
      </text>

      {/* Bottom leaves up to handle */}
      <rect x="454" y="136" width="84" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="496" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        E₁
      </text>
      <rect x="554" y="136" width="84" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="596" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        *
      </text>
      <rect x="654" y="136" width="84" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="696" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        E₂
      </text>

      <line x1="496" y1="136" x2="572" y2="100" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#comp-lr-arr)" />
      <line x1="596" y1="136" x2="596" y2="100" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#comp-lr-arr)" />
      <line x1="696" y1="136" x2="620" y2="100" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#comp-lr-arr)" />

      {/* Handle reduction pill clear of boxes */}
      <rect x="518" y="68" width="156" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="596" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Reduce: E → E * E
      </text>

      <rect x="748" y="102" width="64" height="66" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="780" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        1-tok
      </text>
      <text x="780" y="141" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        ahead
      </text>
      <text x="780" y="158" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        "+"
      </text>

      {/* LR summary box */}
      <rect x="446" y="188" width="364" height="96" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="460" y="208" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Strengths &amp; Tradeoffs of LR(1) / LALR(1):
      </text>
      <text x="460" y="226" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Provably conflict-free when table builds cleanly
      </text>
      <text x="460" y="244" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Handles left-recursive rules natively (E → E+T)
      </text>
      <text x="460" y="262" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Shift-Reduce / Reduce-Reduce errors are opaque
      </text>
    </svg>
  );
}

export const lexingAndParsingTopic: Topic = {
  id: 'lexing-and-parsing',
  number: '2.1',
  title: 'Zero-Copy Lexing, Scanners & Parsing Paradigms',
  summary:
    'How modern compiler frontends scan UTF-8 bytes without allocation using hand-written loops, DFA tables, and SIMD/SWAR bitmasks, then build syntax trees via LL(k) Recursive Descent + Pratt precedence or LR(1)/LALR(1) shift-reduce tables.',
  status: 'ready',
  sections: [
    {
      id: 'zero-copy-lexers-and-simd-scanning',
      number: '2.1.1',
      title: 'Zero-Copy Lexing, Scanners & SIMD String Scanning',
      depth: 'concept',
      summary:
        'Separate lexical scanning from parsing, eliminate per-token heap allocations using (kind, start, len) byte spans, compare hand-written scanners against generated DFA tables, and accelerate scanning with SIMD/SWAR bitmasks.',
      prerequisites: ['comp-06-grammars-automata (Chapter 1: DFAs, CFGs & FIRST/FOLLOW)'],
      terms: [
        'Zero-Copy Token Span',
        'Deterministic Finite Automaton (DFA)',
        'Maximal Munch',
        'SIMD Within A Register (SWAR)',
        'Concrete Syntax Tree (CST)',
      ],
      slides: [
        {
          id: 'compiler-frontend-pipeline',
          title: 'The Compiler Frontend: Bytes to CFG Without Wasting Cycles',
          subtitle:
            'Turning raw Unicode Transformation Format – 8-bit (UTF-8) text into a typed Intermediate Representation (IR) Control-Flow Graph (CFG) via Deterministic Finite Automaton (DFA) lexing and Concrete / Abstract Syntax Trees (CST / AST)',
          tag: 'Concept · Frontend Architecture',
          fragments: 2,
          takeaway:
            'A compiler frontend separates lexical scanning, syntactic tree construction, semantic type checking, and CFG lowering while keeping source byte spans intact.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FrontendPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Separate Lexer &amp; Parser?</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Lexical tokens follow <strong>regular languages</strong> (Deterministic Finite
                      Automata, DFAs) and execute in tight byte loops, stripping or tagging trivia
                      (whitespace, comments). Parsers handle nested <strong>context-free</strong>{' '}
                      recursion cleanly over integer token tags rather than raw characters.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Concrete vs. Abstract Syntax Trees (CST vs. AST)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      A <strong>Concrete Syntax Tree (CST)</strong> preserves every punctuation token
                      and whitespace span for Integrated Development Environment (IDE) refactoring. An{' '}
                      <strong>Abstract Syntax Tree (AST)</strong> discards grouping syntax and lowers
                      into typed Intermediate Representation (IR) and Control-Flow Graphs (CFGs).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every millisecond spent in a compiler frontend runs before any optimization pass even
                begins. In large codebases (millions of lines across thousands of headers or crates),
                lexing and parsing routinely consume 20–40% of cold build latency and 90%+ of IDE
                keystroke responsiveness.
              </p>
              <Callout kind="invariant" title="Single Source of Truth: Byte Spans">
                Never eagerly copy identifier strings into separate heap allocations during lexing.
                Store a compact <code>Token &#123; kind: u16, start: u32, len: u32 &#125;</code>{' '}
                pointing into the immutable UTF-8 source buffer, and intern identifier strings only
                when needed!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Compilers: Principles, Techniques, and Tools (2nd Edition)',
              authors: 'Aho, A. V., Lam, M. S., Sethi, R., & Ullman, J. D.',
              venue: 'Addison-Wesley',
              year: 2006,
              note: 'Chapters 3–4 cover lexical analysis, regular expressions to DFAs, and top-down vs. bottom-up parsing.',
            },
            {
              label: 'Engineering a Compiler (3rd Edition)',
              authors: 'Cooper, K. D. & Torczon, L.',
              venue: 'Morgan Kaufmann',
              year: 2022,
              note: 'Chapters 2–3 detail table-driven vs. direct-coded scanners and parser engineering.',
            },
          ],
          terms: ['Zero-Copy Token Span', 'Concrete Syntax Tree (CST)'],
        },
        {
          id: 'zero-copy-lexer-vs-dfa',
          title: 'Zero-Copy Scanners: Hand-Written Loops vs. Generated DFA Tables',
          subtitle:
            'Scanning tokens via (kind, start, len) slices while enforcing maximal munch and context-free keyword recognition',
          tag: 'Concept · Scanner Design',
          fragments: 0,
          takeaway:
            'Hand-written scanners match generated Deterministic Finite Automata (DFAs) in asymptotic O(n) speed while offering superior nested-comment handling and zero-allocation span slicing.',
          visual: (
            <StateTrace
              title="Zero-Copy Lexer Trace on UTF-8 Buffer: let x = 42 >> 1;"
              columns={['Scanner State', 'Value / Slice', 'Allocation / Rule']}
              steps={[
                {
                  label: 'Init Buffer',
                  status: 'normal',
                  summary: 'Cursor sits at byte 0 of immutable 16-byte UTF-8 slice; zero token strings allocated.',
                  state: {
                    'src[0..16]': '"let x = 42 >> 1;"',
                    'cursor / token_start': '0 / 0',
                    'emitted Token': '(none)',
                    'heap allocations': '0 bytes',
                  },
                },
                {
                  label: 'Scan Keyword',
                  status: 'normal',
                  summary: 'Identifier loop reads [a-zA-Z0-9_]* to byte 3; length-3 match against "let" emits KwLet.',
                  state: {
                    'src[0..16]': '"let x = 42 >> 1;"',
                    'cursor / token_start': '3 / 0',
                    'emitted Token': 'KwLet { start: 0, len: 3 }',
                    'heap allocations': '0 bytes',
                  },
                },
                {
                  label: 'Ident & Int',
                  status: 'normal',
                  summary: 'Whitespace trivia skipped (or tagged in lossless CST mode); "x", "=", and "42" become 8–12B spans.',
                  state: {
                    'src[0..16]': '"let x = 42 >> 1;"',
                    'cursor / token_start': '10 / 8',
                    'emitted Token': 'IntLit { start: 8, len: 2 }',
                    'heap allocations': '0 bytes (slice "42" uncopied)',
                  },
                },
                {
                  label: 'Maximal Munch >>',
                  status: 'ok',
                  summary: 'At byte 11, lexer peeks next byte: sees ">" followed by ">", consuming longest valid token Shr (>>).',
                  state: {
                    'src[0..16]': '"let x = 42 >> 1;"',
                    'cursor / token_start': '13 / 11',
                    'emitted Token': 'Shr { start: 11, len: 2 }',
                    'heap allocations': '0 bytes (note: C++/Rust generics split >> in parser!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why do <code>rustc</code>, <code>clang</code>, and <code>go</code> write scanners by
                hand instead of generating table-driven Deterministic Finite Automata (DFAs) with{' '}
                <code>lex</code>/<code>flex</code>?
              </p>
              <ul>
                <li>
                  <strong>Direct-coded dispatch beats 2D table lookups:</strong> A hand-written{' '}
                  <code>switch (*cur)</code> or 256-entry first-byte lookup table compiles to tight
                  branches without L1 cache misses on large compressed transition matrices.
                </li>
                <li>
                  <strong>Non-regular lexical rules:</strong> Rust nested block comments (
                  <code>/* /* ... */ */</code>), Python indentation stacks, and raw strings (
                  <code>r###&quot;...&quot;###</code>) require counting—which regular DFAs cannot
                  express without ad-hoc start-condition hacks.
                </li>
                <li>
                  <strong>When generated DFAs shine:</strong> Tools like <code>re2c</code> and{' '}
                  <code>Ragel</code> compile regular specifications directly into branchy C/Go
                  goto-states (zero table indirection) for protocol parsers and high-throughput
                  log/SQL tokenizers.
                </li>
              </ul>
              <Callout kind="pitfall" title="Maximal Munch Trap: Nested Generics">
                Lexing <code>Vec&lt;Option&lt;i32&gt;&gt;</code> emits a single <code>Shr</code> (
                <code>&gt;&gt;</code>) token under maximal munch! Modern C++11+, Java, and Rust
                parsers treat <code>&gt;&gt;</code> inside type-argument lists as two single{' '}
                <code>&gt;</code> closers rather than requiring spaces.
              </Callout>
            </>
          ),
          terms: ['Deterministic Finite Automaton (DFA)', 'Maximal Munch'],
        },
        {
          id: 'simd-swar-utf8-scanning',
          title: 'SIMD & SWAR Scanning: Skipping Quotes, Comments & UTF-8 Fast',
          subtitle:
            'Using Single Instruction, Multiple Data (SIMD) and SIMD Within A Register (SWAR) bitmasks to inspect 8–64 bytes per loop iteration',
          tag: 'Concept · High-Throughput Scanning',
          fragments: 0,
          takeaway:
            'Vectorized SWAR/SIMD scanners locate delimiters (", \\, \\n, high-bit UTF-8) across 8–64 bytes at once with bitwise masks, eliminating per-byte branch mispredictions inside string literals and comments.',
          visual: (
            <CodeWalkthrough
              title="64-bit SWAR (SIMD Within A Register) String Literal Scanner"
              filename="swar_scan.c"
              language="c"
              code={`#include <stdint.h>
#include <string.h>

static inline uint64_t has_zero_byte(uint64_t v) {
    // Classic Mycroft bit-hack: high bit set in any byte == 0x00
    return (v - 0x0101010101010101ULL) & ~v & 0x8080808080808080ULL;
}

const char* scan_string_fast(const char* p, const char* end) {
    while (p + 8 <= end) {
        uint64_t word;
        memcpy(&word, p, 8); // Compiles to single unaligned mov on x86-64/ARM64

        // Test all 8 bytes simultaneously for '"', '\\', '\\n', or non-ASCII
        uint64_t q  = has_zero_byte(word ^ 0x2222222222222222ULL); // '"'
        uint64_t bs = has_zero_byte(word ^ 0x5C5C5C5C5C5C5C5CULL); // '\\'
        uint64_t nl = has_zero_byte(word ^ 0x0A0A0A0A0A0A0A0AULL); // '\\n'
        uint64_t hi = word & 0x8080808080808080ULL;               // UTF-8 >= 0x80

        uint64_t hit = q | bs | nl | hi;
        if (hit) {
            return p + (__builtin_ctzll(hit) >> 3); // Exact byte offset of 1st hit
        }
        p += 8;
    }
    return p; // Scalar tail handles escapes, UTF-8 validation, and EOF
}`}
              steps={[
                {
                  title: 'Zero-Byte Broadcast Detector',
                  tag: 'SWAR Primitive',
                  lines: [4, 5, 6, 7],
                  explanation:
                    'Subtracting 0x01 from each byte borrows into bit 7 only if the byte was 0x00 or >= 0x80; masking with ~v & 0x8080... isolates exact zero bytes across all 8 lanes in 3 integer instructions.',
                },
                {
                  title: '8-Byte Unaligned Register Load',
                  tag: 'No UB Aliasing',
                  lines: [10, 11, 12],
                  explanation:
                    'Using memcpy(&word, p, 8) avoids strict-aliasing undefined behavior while lowering to a single MOV/LDR instruction on x86-64 and ARM64.',
                },
                {
                  title: 'Parallel Delimiter & UTF-8 Bitmasks',
                  tag: 'Branchless Check',
                  lines: [14, 15, 16, 17, 19],
                  explanation:
                    'XORing with repeated byte constants turns target delimiters (\'"\', \'\\\\\', \'\\n\') into 0x00 bytes; ORing word & 0x80... flags any multi-byte UTF-8 lead/continuation byte.',
                },
                {
                  title: 'CTZ Jumps Directly to Hit Byte',
                  tag: 'O(1) Bit Scan',
                  lines: [20, 21, 22, 24],
                  explanation:
                    '__builtin_ctzll(hit) >> 3 divides the trailing-zero bit index by 8, jumping directly to the exact delimiter byte without a scalar loop.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why bother with SWAR or hardware SIMD (SSE2/AVX2/NEON) in a lexer? Because long
                string literals, doc comments, and identifier runs otherwise suffer a{' '}
                <strong>branch check on every single byte</strong>.
              </p>
              <ul>
                <li>
                  <strong>SWAR vs. Full SIMD:</strong> 64-bit SWAR works identically across x86-64,
                  ARM64, and WebAssembly with zero SIMD register warm-up penalties, scanning 8 bytes
                  per iteration.
                </li>
                <li>
                  <strong>Hardware SIMD (16–64 B/iter):</strong> Production scanners such as{' '}
                  <code>simdjson</code> and modern C++/Rust lexers use <code>pcmpeqb</code> /{' '}
                  <code>vmovdqu</code> / NEON <code>vceq</code> to locate quotes, line endings (for
                  diagnostics), and validate UTF-8 bit patterns at multi-GB/s speeds.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Parsing Gigabytes of JSON per Second',
              authors: 'Langdale, G. & Lemire, D.',
              venue: 'The VLDB Journal, 28(6), pp. 941–960',
              year: 2019,
              note: 'Demonstrates SIMD bitmask structural indexing, branchless escape handling, and fast vectorized UTF-8 validation.',
            },
          ],
          terms: ['SIMD Within A Register (SWAR)'],
        },
        {
          id: 'check-lexing-and-simd',
          title: 'Diagnostic Check: Zero-Copy Lexing & Maximal Munch',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          fragments: 0,
          takeaway:
            'Zero-copy lexers emit compact (kind, start, len) spans into an immutable UTF-8 buffer, while maximal munch greedily consumes multi-character operators like >>.',
          visual: (
            <CheckQuestion
              scenario='A compiler frontend lexes "let v: Vec<Vec<i32>> = x >> 1;" into zero-copy Token { kind, start, len } structs over an immutable UTF-8 buffer.'
              prompt="Which design statement accurately describes both the memory layout of these tokens and how '>>' is handled?"
              options={[
                {
                  id: 'a',
                  label: 'Tokens store byte offsets without heap copies; both >> lex as Shr',
                  detail: 'Parser context splits the first >> into two > tokens inside generics.',
                },
                {
                  id: 'b',
                  label: 'Tokens intern every lexeme on the heap; lexer splits >> via AST state',
                  detail: 'Scanner inspects active AST parent nodes before choosing token kind.',
                },
                {
                  id: 'c',
                  label: 'Tokens copy UTF-32 codepoints inline; maximal munch prefers single >',
                  detail: 'Each token owns a fixed 64-byte string buffer to avoid lifetime rules.',
                },
                {
                  id: 'd',
                  label: 'Tokens omit spans for operators; SIMD masks skip > inside expressions',
                  detail: 'Only identifiers retain source offsets for downstream error reporting.',
                },
              ]}
              correctId="a"
              explanation="Zero-copy lexers emit compact { kind, start, len } spans pointing into the immutable UTF-8 buffer with zero string allocations. Under maximal munch, the stateless lexer consumes '>>' as a single Shr token in both positions—and the parser splits '>>' into two '>' tokens only inside generic type argument lists."
            />
          ),
          notes: (
            <p>
              Keep lexing context-free and stateless wherever possible. Delegating the{' '}
              <code>&gt;&gt;</code> generic-closing disambiguation to the parser preserves clean
              separation between regular token scanning and context-free nesting.
            </p>
          ),
        },
      ],
    },
    {
      id: 'll-pratt-and-lr-shift-reduce',
      number: '2.1.2',
      title: 'LL(k) Recursive Descent, Pratt Precedence & LR(1)/LALR Tables',
      depth: 'mechanism',
      summary:
        'Contrast Left-to-right Leftmost (LL(k)) recursive descent + Pratt Top-Down Operator Precedence against Left-to-right Rightmost (LR(1)/LALR(1)) shift-reduce automata and conflict resolution.',
      prerequisites: ['Section 2.1.1 (Zero-Copy Lexing & Scanners)'],
      terms: [
        'LL(k) Recursive Descent',
        'Pratt Top-Down Operator Precedence (TDOP)',
        'Binding Power (lbp / rbp)',
        'LR(1) / LALR(1) Shift-Reduce',
        'Shift-Reduce Conflict',
      ],
      slides: [
        {
          id: 'pratt-vs-lr-architecture',
          title: 'LL(k) Recursive Descent + Pratt vs. LR(1) & LALR(1) Shift-Reduce',
          subtitle:
            'Why rustc, clang, and go pair Left-to-right Leftmost (LL(k)) descent with Pratt parsing instead of Look-Ahead Left-to-right Rightmost (LR(1)/LALR) generators',
          tag: 'Mechanism · Parsing Paradigms',
          fragments: 2,
          takeaway:
            'LL(k) recursive descent excels at statements and contextual diagnostics, Pratt solves expressions in O(n) without left-recursion rewrites, and LR(1)/LALR(1) automates conflict checks via tables.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PrattVsLrParseSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why LL(k) Fails Alone on Expressions</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Naive top-down grammars loop infinitely on left recursion (
                      <code>E → E + T</code>). Rewriting 15 operator precedence tiers into chained
                      helper functions creates deep call stacks even for a plain identifier{' '}
                      <code>x</code>—which Pratt precedence climbing eliminates completely.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why Production Compilers Avoid Yacc/Bison
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Although <strong>LR(1)</strong> / <strong>LALR(1)</strong> grammars accept
                      larger deterministic languages than LL(1), real languages (C++&apos;s{' '}
                      <code>T * x;</code> vs <code>a * b;</code>, Rust&apos;s{' '}
                      <code>if cond &#123;...&#125;</code> struct ambiguity) require ad-hoc
                      lookahead and rich error recovery that hand-written LL(k) + Pratt handles
                      directly.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the trade-off between <strong>flexibility &amp; diagnostics</strong> vs.{' '}
                <strong>formal ambiguity verification</strong>:
              </p>
              <ul>
                <li>
                  <strong>LL(k) + Pratt (rustc, clang, go, zig, TypeScript):</strong> Handwritten
                  functions own statement grammar, making error messages (&quot;expected `;` after
                  expression&quot;) and IDE error recovery trivial to customize.
                </li>
                <li>
                  <strong>LR(1) / LALR(1) (SQLite Lemon, PostgreSQL Bison, OCaml Menhir):</strong>{' '}
                  Ideal when the grammar is strictly specified and you want a tool to mathematically
                  prove zero accidental ambiguities across hundreds of rules.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Top Down Operator Precedence',
              authors: 'Pratt, V. R.',
              venue: 'ACM POPL, pp. 41–51',
              year: 1973,
              note: 'Introduces Pratt parsing using null denotation (nud) and left denotation (led) binding powers.',
            },
            {
              label: 'On the Translation of Languages from Left to Right',
              authors: 'Knuth, D. E.',
              venue: 'Information and Control, 8(6), pp. 607–639',
              year: 1965,
              note: 'Defines LR(k) grammars and shift-reduce parsing.',
            },
            {
              label: 'Efficient Computation of LALR(1) Look-Ahead Sets',
              authors: 'DeRemer, F. & Pennello, T.',
              venue: 'ACM TOPLAS, 4(4), pp. 615–649',
              year: 1982,
              note: 'DeRemer–Pennello algorithm powering modern LALR(1) parser generators.',
            },
          ],
          terms: ['LL(k) Recursive Descent', 'Pratt Top-Down Operator Precedence (TDOP)'],
        },
        {
          id: 'pratt-binding-power-mechanics',
          title: 'Pratt Top-Down Operator Precedence: Asymmetric Binding Powers',
          subtitle:
            'Encoding precedence, left/right associativity, prefix unary, and postfix calls via (lbp, rbp) pairs',
          tag: 'Mechanism · Pratt TDOP',
          fragments: 0,
          takeaway:
            'An infix operator with (lbp, rbp) is left-associative when rbp = lbp + 1 and right-associative when rbp = lbp - 1; recursion continues only while lbp(peek) >= min_bp.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving Pratt Binding Power Rules for Left vs. Right Associativity"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Loop Guard Invariant',
                    tex: '\\text{consume } \\oplus \\iff \\mathrm{lbp}(\\oplus) \\ge \\text{min\\_bp}',
                    note: 'The current expr_bp(min_bp) call steals the next infix operator only if its left binding power meets or exceeds the caller’s threshold.',
                  },
                  {
                    label: 'Left Associativity (+, *)',
                    tex: '(\\mathrm{lbp},\\, \\mathrm{rbp}) = (2k - 1,\\, 2k) \\implies \\mathrm{lbp}(+) = 11 &lt; \\mathrm{rbp}(+) = 12',
                    note: 'For a + b + c: after consuming first +, RHS recurses with min_bp = 12. At second +, lbp(+) = 11 < 12, so inner call returns b and outer call groups (a + b) + c.',
                  },
                  {
                    label: 'Right Associativity (=, ^)',
                    tex: '(\\mathrm{lbp},\\, \\mathrm{rbp}) = (2k,\\, 2k - 1) \\implies \\mathrm{lbp}(=) = 2 \\ge \\mathrm{rbp}(=) = 1',
                    note: 'For a = b = c: RHS recurses with min_bp = 1. At second =, lbp(=) = 2 >= 1, so inner call consumes = c and outer call groups a = (b = c).',
                  },
                  {
                    label: 'Prefix & Postfix Operators',
                    tex: '\\mathrm{rbp}(\\text{unary } -) = 19, \\quad \\mathrm{lbp}(\\text{call } ()) = 23',
                    note: 'Prefix operators only have rbp (e.g., -a^2 parses as -(a^2) if rbp(-) < lbp(^), or (-a)^2 if higher). Postfix operators only check lbp!',
                  },
                ]}
              />
              <CodeWalkthrough
                title="Complete Pratt Expression Loop in Rust (15-Line Core)"
                filename="pratt.rs"
                language="rust"
                code={`pub fn expr_bp(&mut self, min_bp: u8) -> Expr {
    let mut lhs = match self.lexer.next() {
        Token::Lit(n) => Expr::Lit(n),
        Token::Minus => {
            let r_bp = 19; // prefix '-' binding power
            let rhs = self.expr_bp(r_bp);
            Expr::Neg(Box::new(rhs))
        }
        Token::LParen => {
            let inner = self.expr_bp(0);
            self.expect(Token::RParen);
            inner
        }
        tok => self.recover_expr(tok),
    };
    loop {
        let op = self.lexer.peek();
        if let Some((l_bp, ())) = postfix_bp(op) {
            if l_bp < min_bp { break; }
            self.lexer.next();
            lhs = Expr::Postfix(op, Box::new(lhs));
            continue;
        }
        let Some((l_bp, r_bp)) = infix_bp(op) else { break };
        if l_bp < min_bp { break; }
        self.lexer.next();
        let rhs = self.expr_bp(r_bp);
        lhs = Expr::Binary(op, Box::new(lhs), Box::new(rhs));
    }
    lhs
}`}
                steps={[
                  {
                    title: 'Prefix / Null Denotation (nud)',
                    tag: 'Lines 2–15',
                    lines: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
                    explanation:
                      'Parses literals, parenthesized subexpressions (resetting min_bp = 0), and prefix unary operators using their right binding power.',
                  },
                  {
                    title: 'Postfix Loop Check (Calls, Indexing)',
                    tag: 'Lines 18–23',
                    lines: [18, 19, 20, 21, 22, 23],
                    explanation:
                      'Postfix operators like f(x) or arr[i] only compete on their left side (l_bp); checking postfix before infix ensures -x[0] parses as -(x[0]).',
                  },
                  {
                    title: 'Infix Left-vs-Right Competition',
                    tag: 'Lines 24–28',
                    lines: [24, 25, 26, 27, 28],
                    explanation:
                      'If l_bp < min_bp, the current call returns lhs immediately to its looser-binding parent; otherwise it consumes op and climbs the RHS with r_bp.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Pratt&apos;s key insight (1973) is representing operator grammar rules not as
                separate nonterminals (<code>Expr → Term → Factor → Atom</code>), but as numeric{' '}
                <strong>left and right binding powers</strong> attached directly to tokens.
              </p>
              <Callout kind="production" title="Where Pratt Runs Today">
                <code>rust-analyzer</code>, <code>rustc</code> (precedence-climbing variant), Go&apos;s{' '}
                <code>go/parser</code>, Clang&apos;s <code>ParseRHSOfBinaryExpression</code>, and
                V8/SpiderMonkey JavaScript parsers all use Pratt or precedence-climbing loops for
                expressions!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Top Down Operator Precedence',
              authors: 'Pratt, V. R.',
              venue: 'ACM POPL, pp. 41–51',
              year: 1973,
              note: 'Original formalization of binding powers and nud/led semantic actions.',
            },
          ],
          terms: ['Binding Power (lbp / rbp)'],
        },
        {
          id: 'lr1-lalr-shift-reduce-tables',
          title: 'LR(1) & LALR(1) Shift-Reduce Automaton & Conflict Resolution',
          subtitle:
            'Deterministic bottom-up handle detection via ACTION/GOTO tables, state merging, and Shift-Reduce vs. Reduce-Reduce conflicts',
          tag: 'Mechanism · Bottom-Up LR',
          fragments: 0,
          takeaway:
            'LR(1) tracks exact 1-token lookahead per DFA state to avoid premature reductions; LALR(1) merges identical LR(0) cores (~10× smaller tables) at the cost of rare Reduce-Reduce conflicts.',
          visual: (
            <StateTrace
              title="LALR(1) Shift-Reduce Trace on: id₁ + id₂ * id₃ (Precedence: * > +)"
              columns={['Automaton Field', 'Active State', 'ACTION / GOTO Decision']}
              steps={[
                {
                  label: 'Shift & Reduce id₁',
                  status: 'normal',
                  summary: 'Parser shifts id₁, sees lookahead "+" ∈ FOLLOW(E), and reduces id₁ → E₁.',
                  state: {
                    'Parse Stack': '[s0, E₁(id₁)]',
                    'Remaining Input': '+ id₂ * id₃ EOF',
                    'Table Lookup': 'Reduce E → id',
                    'Conflict Status': 'Deterministic (no conflict)',
                  },
                },
                {
                  label: 'Shift + and id₂',
                  status: 'normal',
                  summary: 'Parser shifts "+", shifts id₂, and reduces id₂ → E₂ on the top of the stack.',
                  state: {
                    'Parse Stack': '[s0, E₁, s3(+), E₂]',
                    'Remaining Input': '* id₃ EOF',
                    'Table Lookup': 'State 5 reached via GOTO[s3, E]',
                    'Conflict Status': 'Pending lookahead check on "*"',
                  },
                },
                {
                  label: 'Shift-Reduce Conflict!',
                  status: 'fault',
                  summary: 'State 5 has both [E → E + E •] and [E → E • * E] on lookahead "*". %left "*" > "+" selects SHIFT "*"!',
                  state: {
                    'Parse Stack': '[s0, E₁, s3(+), E₂]',
                    'Remaining Input': '* id₃ EOF',
                    'Table Lookup': 'CONFLICT: Shift(s6) vs Reduce(E→E+E)',
                    'Conflict Status': 'Resolved by %left prec: SHIFT "*" wins',
                  },
                },
                {
                  label: 'Reduce * Before +',
                  status: 'ok',
                  summary: 'Shifts "*" and id₃, reduces [E₂, *, E₃] → E first, then reduces [E₁, +, E] → E on EOF → ACCEPT.',
                  state: {
                    'Parse Stack': '[s0, E(id₁ + (id₂ * id₃))]',
                    'Remaining Input': 'EOF',
                    'Table Lookup': 'ACTION[s1, EOF] = ACCEPT',
                    'Conflict Status': 'Clean bottom-up AST completed ✓',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                An <strong>LR(1)</strong> parser builds a Deterministic Finite Automaton over{' '}
                <em>LR(1) items</em> such as <code>[A → α • β, a]</code>, where the dot{' '}
                <code>•</code> marks how much of the right-hand side sits on the stack and{' '}
                <code>a</code> is the valid 1-token lookahead after reducing <code>A</code>.
              </p>
              <ul>
                <li>
                  <strong>LR(1) vs. LALR(1):</strong> Full canonical LR(1) can generate thousands of
                  nearly identical states differing only in lookahead sets. <strong>LALR(1)</strong>{' '}
                  merges states sharing the same LR(0) item core and unions their lookaheads—shrinking
                  tables by ~10× while keeping Shift-Reduce behavior intact (though merging can
                  introduce spurious <em>Reduce-Reduce</em> conflicts).
                </li>
                <li>
                  <strong>Shift-Reduce vs. Reduce-Reduce:</strong> A <em>Shift-Reduce</em> conflict
                  (e.g., dangling <code>else</code>, operator precedence) happens when the parser can
                  either extend the current handle or close it. A <em>Reduce-Reduce</em> conflict
                  means two distinct grammar rules match the exact same stack suffix and lookahead—almost
                  always signaling a genuine grammar ambiguity bug.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'On the Translation of Languages from Left to Right',
              authors: 'Knuth, D. E.',
              venue: 'Information and Control, 8(6), pp. 607–639',
              year: 1965,
              note: 'Canonical LR(k) item-set construction.',
            },
            {
              label: 'Efficient Computation of LALR(1) Look-Ahead Sets',
              authors: 'DeRemer, F. & Pennello, T.',
              venue: 'ACM TOPLAS, 4(4), pp. 615–649',
              year: 1982,
              note: 'Linear-time digraph computation of LALR(1) lookahead sets.',
            },
          ],
          terms: ['LR(1) / LALR(1) Shift-Reduce', 'Shift-Reduce Conflict'],
        },
        {
          id: 'check-pratt-and-lr-conflicts',
          title: 'Diagnostic Check: Pratt Binding Powers & LR Conflicts',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          fragments: 0,
          takeaway:
            'Right-associative Pratt operators set rbp < lbp so recursive RHS calls accept the same operator; LALR(1) state merging can introduce Reduce-Reduce conflicts absent in canonical LR(1).',
          visual: (
            <CheckQuestion
              scenario='You add right-associative exponentiation "**" (higher precedence than "*") to a Pratt parser, and separately convert a canonical LR(1) grammar into an LALR(1) table.'
              prompt="Which binding-power assignment makes '**' right-associative above '*', and what new conflict risk does LALR(1) state merging introduce?"
              options={[
                {
                  id: 'a',
                  label: 'Assign ** (13, 14) like *; LALR(1) adds new Shift-Shift ambiguities',
                  detail: 'Higher right binding power nests operators to the right cleanly.',
                },
                {
                  id: 'b',
                  label: 'Assign ** (21, 20) with rbp < lbp; LALR(1) risks Reduce-Reduce conflicts',
                  detail: 'Unioning lookahead sets across merged LR(0) cores can collide reductions.',
                },
                {
                  id: 'c',
                  label: 'Assign ** (12, 11) below *; LALR(1) converts Reduce-Reduce to Shift',
                  detail: 'Lower binding power binds tighter inside nested Pratt expressions.',
                },
                {
                  id: 'd',
                  label: 'Assign ** (20, 20) symmetric; LALR(1) expands tables by 10x over LR(1)',
                  detail: 'Equal left/right powers skip the infix check inside recursive calls.',
                },
              ]}
              correctId="b"
              explanation="Setting lbp('**') = 21 > rbp('**') = 20 both outranks '*' (e.g. 13, 14) and lets the inner expr_bp(20) call consume a second '**' (since 21 >= 20), producing right-associativity a ** (b ** c). Meanwhile, LALR(1) merges LR(1) states with identical cores, which never creates new Shift-Reduce conflicts but can introduce Reduce-Reduce conflicts."
            />
          ),
          notes: (
            <p>
              Keep that symmetry test handy: <code>lbp &lt; rbp</code> yields left-associativity;{' '}
              <code>lbp &gt; rbp</code> yields right-associativity; and <code>lbp == rbp</code>{' '}
              (if checked with <code>&lt;</code>) acts like right-associativity, while forbidding
              chaining altogether if checked cleanly as non-associative (e.g.,{' '}
              <code>a == b == c</code> in Rust/Python).
            </p>
          ),
        },
      ],
    },
  ],
};
