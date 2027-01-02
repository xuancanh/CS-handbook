import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, MathFormula, MetricChart, SequenceDiagram } from '@/primitives';
import { CykPdaRedosBacktrackLab } from './labs/CykPdaRedosBacktrackLab';

function RedosTreeSvg() {
  return (
    <svg
      viewBox="0 0 760 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Exponential backtracking tree for regex (a+)+$ matching input aaaa!"
    >
      <text x="380" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Backtracking Engine on /^(a+)+$/ against &quot;aaaa!&quot; — tries ALL 2³ = 8 ways to partition 4 a&apos;s!
      </text>

      {/* Level 0 root */}
      <rect x="330" y="38" width="100" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="380" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        pos=0
      </text>

      {/* Branch lines to 4 leaves grouped */}
      {[90, 225, 360, 495, 630].map((cx, i) => (
        <line key={i} x1="380" y1="66" x2={cx} y2="108" stroke="var(--border-strong)" strokeWidth="1.5" />
      ))}

      {[
        { x: 90, t: '(aaaa)', sub: 'fail on !' },
        { x: 225, t: '(aaa)(a)', sub: 'fail on !' },
        { x: 360, t: '(aa)(aa)', sub: 'fail on !' },
        { x: 495, t: '(aa)(a)(a)', sub: 'fail on !' },
        { x: 630, t: '(a)(a)(a)(a)', sub: '…+3 more!' },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x - 56} y={108} width="112" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
          <text x={b.x} y={128} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.t}
          </text>
          <text x={b.x} y={144} textAnchor="middle" fontSize="9.5" fill="var(--danger)">
            {b.sub}
          </text>
        </g>
      ))}

      <rect x="65" y="168" width="630" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="380" y="188" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--ok)">
        By contrast, Thompson NFA tracks active state set of size ≤ 3 across 5 characters = 15 operations total!
      </text>
    </svg>
  );
}

export const parserDifferentialsAndRedosTopic: Topic = {
  id: 'parser-differentials-and-redos',
  number: '3.3',
  title: 'Parser Differentials, Backreferences & ReDoS Traps',
  summary:
    'See why PCRE backreferences escape even context-free languages, trigger catastrophic O(2ⁿ) backtracking, and cause HTTP smuggling via parser differentials — then test CYK, PDA, and ReDoS live.',
  status: 'ready',
  sections: [
    {
      id: 'backreferences-and-redos',
      number: '3.5',
      title: 'Why PCRE Backreferences Break Regularity & Create ReDoS',
      depth: 'internals',
      summary: 'One innocuous \\1 turns regex matching NP-complete, and nested quantifiers freeze production servers.',
      terms: ['Backreference', 'ReDoS', 'Catastrophic backtracking', 'NP-complete regex matching', 'Copy language ww'],
      slides: [
        {
          id: 'toc-03-backref-npcomplete',
          title: 'Backreference \\1 Jumps Straight Past Context-Free Languages!',
          subtitle: 'The tiny pattern ^(.*)\\1$ matches {ww | w ∈ Σ*} — which neither DFAs nor PDAs can recognize!',
          tag: 'Surprise',
          takeaway: 'Regex matching WITH backreferences is NP-complete (Aho, 1980) — no polynomial-time algorithm is known.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Formal Pure Regex (Ch. 1)</div>
                <MathFormula display tex={'R ::= \\emptyset \\mid \\varepsilon \\mid a \\mid R_1 R_2 \\mid R_1 | R_2 \\mid R^*'} />
                <ul style={{ margin: '0.45rem 0 0', paddingLeft: '1.1rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  <li>Recognizes <strong>Regular</strong> languages only</li>
                  <li>Thompson NFA guarantees <strong>O(n · |R|)</strong> worst-case time</li>
                  <li>Immune to ReDoS by construction!</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  PCRE / JS / Python `re` (Backtracking)
                </div>
                <MathFormula display tex={'L(\\text{/(.*)\\1/}) = \\{\\, ww \\mid w \\in \\Sigma^* \\,\\} \\notin \\mathsf{CFL}'} />
                <ul style={{ margin: '0.45rem 0 0', paddingLeft: '1.1rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  <li>Actually encodes <strong>3-SAT</strong> via backreferences!</li>
                  <li>Even <em>without</em> <span className="mono">\1</span>, naive DFS backtracking explodes on <span className="mono">(a+)+$</span></li>
                  <li>One crafted header can peg CPU at 100% for hours (<strong>ReDoS</strong>)</li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <p>
              This is one of the most famous gaps between theory and everyday code: developers call JavaScript/Python/PCRE
              patterns &quot;regular expressions,&quot; yet their engines are recursive backtracking search machines. Even
              famous outages (<strong>Cloudflare 2019 global outage</strong>, <strong>Stack Overflow 2016</strong>) were
              caused by catastrophic backtracking in a single regex!
            </p>
          ),
        },
        {
          id: 'toc-03-redos-tree',
          title: 'Inside Catastrophic Backtracking: Ambiguous Quantifiers',
          subtitle: 'Whenever two nested or adjacent quantifiers can match the same characters, failure explores 2ⁿ partitions.',
          tag: 'Visual Guide',
          visual: <RedosTreeSvg />,
          notes: (
            <p>
              Note that the input <span className="mono">&quot;aaaa!&quot;</span> fails on the very last character. A
              backtracking engine refuses to give up — it rewinds and retries <em>every single integer composition</em> of{' '}
              <span className="mono">n</span> into <span className="mono">a+</span> chunks. On{' '}
              <span className="mono">n = 30</span>, that&apos;s over <strong>1 billion steps</strong> to reject 31 bytes!
            </p>
          ),
        },
        {
          id: 'toc-03-redos-chart',
          title: 'Exponential DFS Backtracking vs. Linear Thompson NFA',
          subtitle: 'Log-scale comparison for /^(a+)+$/ against "aⁿ!" as input length grows from 10 to 30 bytes.',
          tag: 'Cost Model',
          visual: (
            <MetricChart
              title="Matching Steps Required to Reject 'aⁿ!' (Log₁₀ Scale)"
              defaultScale="log"
              items={[
                { label: 'Thompson NFA (n = 30)', sublabel: 'O(n · m) — RE2 / Rust regex', value: 93, displayValue: '93 ops', tone: 'ok' },
                { label: 'Backtrack (n = 10)', sublabel: 'Barely noticeable (~10 µs)', value: 1024, displayValue: '1,024', tone: 'accent' },
                { label: 'Backtrack (n = 20)', sublabel: 'Visible pause (~10 ms)', value: 1048576, displayValue: '1.0×10⁶', tone: 'warn' },
                { label: 'Backtrack (n = 30)', sublabel: 'Event-loop DoS (~15+ sec!)', value: 1073741824, displayValue: '1.1×10⁹', tone: 'danger' },
              ]}
              footnote="Every +10 bytes multiplies backtracking work by 1,024× while Thompson NFA adds only 30 operations."
            />
          ),
          notes: (
            <p>
              That is why <strong>node.js</strong>, <strong>Java</strong>, and <strong>Python</strong> services run
              static ReDoS checks in CI, and why security-critical validators either switch to <strong>RE2 / Rust
              regex</strong> or rewrite patterns to be unambiguous (no overlapping nested repetitions like{' '}
              <span className="mono">(a+)+</span> or <span className="mono">(\s|\S)*</span>).
            </p>
          ),
        },
        {
          id: 'toc-03-check-redos',
          title: 'Quick Check: Spotting ReDoS & Non-CFL Power',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which feature makes PCRE pattern matching NP-complete (and able to recognize non-CFL languages like {ww | w ∈ {a,b}*})?"
              options={[
                { id: 'a', label: 'Backreferences such as \\1 that require exact repetition of an earlier captured substring.' },
                { id: 'b', label: 'Character classes such as [0-9a-f].' },
                { id: 'c', label: 'The + quantifier (one or more repetitions).' },
                { id: 'd', label: 'Start and end anchors ^ and $.' },
              ]}
              correctId="a"
              explanation="Character classes, +, ^, and $ are all purely regular (compilable to DFAs). Backreferences like \\1 break both regularity and context-freeness, jumping the matching complexity straight to NP-complete."
            />
          ),
          notes: (
            <p>
              Interestingly, <strong>Thompson-style memoization</strong> can actually make backtracking linear even
              without changing regex syntax — as long as there are no backreferences (see Cox&apos;s classic articles and
              V8&apos;s experimental non-backtracking engine / .NET 7+ <span className="mono">NonBacktracking</span>).
            </p>
          ),
        },
      ],
    },
    {
      id: 'parser-differentials-and-lab',
      number: '3.6',
      title: 'Parser Differentials, LangSec & Linear-Time Regex SOTA',
      depth: 'sota',
      summary: 'Trace how ambiguous grammar splits cause HTTP request smuggling, survey 2024–2026 regex engines, and experiment in the triple-mode lab.',
      terms: ['Parser differential', 'HTTP request smuggling', 'LangSec', 'RE2', 'Rust regex crate'],
      slides: [
        {
          id: 'toc-03-smuggling-seq',
          title: 'Parser Differentials: When Two Parsers Disagree on Ambiguous Input',
          subtitle: 'Real-world security vulnerabilities (HTTP CL.TE smuggling, JWT confusion, PDF polyglots) are formal-language bugs!',
          tag: 'Security',
          visual: (
            <SequenceDiagram
              title="HTTP Request Smuggling via Grammar Differential (Duplicate Headers)"
              actors={[
                { id: 'atk', label: 'Attacker', sublabel: 'Crafted bytes' },
                { id: 'fe', label: 'Front Proxy', sublabel: 'Uses Content-Length' },
                { id: 'be', label: 'Origin Server', sublabel: 'Uses Transfer-Encoding' },
              ]}
              steps={[
                {
                  from: 'atk',
                  to: 'fe',
                  label: 'POST w/ BOTH CL & TE headers',
                  detail: 'RFC 9112 forbids accepting both Content-Length and Transfer-Encoding: chunked, yet lenient parsers guess differently.',
                  kind: 'fault',
                },
                {
                  from: 'fe',
                  to: 'be',
                  label: 'Forwards stream sliced by CL',
                  detail: 'Front proxy reads exact byte count from Content-Length and forwards the trailing "GET /admin" inside the same TCP connection.',
                },
                {
                  from: 'be',
                  to: 'be',
                  label: 'Terminates body at chunk "0"',
                  detail: 'Origin honors Transfer-Encoding, stops early, and treats leftover bytes "GET /admin" as a brand-new authenticated request!',
                  kind: 'fault',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This is the core thesis of <strong>LangSec (Language-Theoretic Security)</strong>: every input parser
              defines a formal language <span className="mono">L(P)</span>. Whenever a security boundary chains two
              parsers <span className="mono">P₁</span> and <span className="mono">P₂</span>, any string in the symmetric
              difference <span className="mono">L(P₁) △ L(P₂)</span> — or any string with two interpretations in an
              ambiguous grammar — becomes an exploit primitive!
            </p>
          ),
        },
        {
          id: 'toc-03-sota-engines',
          title: '2024–2026 SOTA: Linear Regex Engines & Verified Parsers',
          subtitle: 'Modern stacks eliminate ReDoS and parser ambiguity by design.',
          tag: 'SOTA',
          visual: (
            <div className="lab-grid-2">
              <Callout kind="production" title="RE2, Rust regex & .NET NonBacktracking">
                Google&apos;s <strong>RE2</strong>, Rust&apos;s <strong>regex</strong> crate (using Andrew Gallant&apos;s{' '}
                <em>Teddy</em> SIMD prefilter + lazy DFA + PikeVM fallback), and <strong>.NET NonBacktracking</strong>{' '}
                guarantee worst-case linear matching <span className="mono">O(n·m)</span> with zero catastrophic
                backtracking — while V8/Node ships optional linear-time regex modes.
              </Callout>
              <Callout kind="research" title="Verified Unambiguous Parsers">
                Security-critical protocols increasingly adopt strict, formally verified parsers (e.g.,{' '}
                <strong>EverParse</strong> in F*/Low* compiling wire-format specs directly to memory-safe C with zero
                parser differentials, plus <strong>nom</strong>/<strong>winnow</strong> combinators). Remember our
                sibling boundary: SIMD lexing &amp; LR compiler tables live in the <strong>Compilers</strong> book.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Notice how the theory from Chapters 1–3 directly pays rent in production engineering: unambiguous
              grammars kill parser differentials, and Thompson/lazy-DFA engines kill ReDoS.
            </p>
          ),
        },
        {
          id: 'toc-03-triple-lab',
          title: 'Interactive Lab: CYK O(n³) Table, DPDA Stack & ReDoS Trap',
          subtitle: 'Switch between the three tabs to fill a CYK DP table, trace a PDA stack, and watch 2ⁿ backtracking explode live.',
          tag: 'Lab',
          visual: <CykPdaRedosBacktrackLab />,
          notes: (
            <div>
              <p>Try all three modes:</p>
              <ul>
                <li><strong>CYK DP:</strong> Step through lengths <span className="mono">l = 1…n</span> on <span className="mono">aabb</span> or <span className="mono">(())()</span> and watch <span className="mono">S</span> appear in the top apex cell!</li>
                <li><strong>PDA Stack:</strong> Test unbalanced inputs like <span className="mono">aabbb</span> or <span className="mono">aba</span> to watch stack underflow / ordering faults.</li>
                <li><strong>ReDoS Trap:</strong> Drag the slider from <span className="mono">n = 6</span> up to <span className="mono">n = 20</span> and compare the red PCRE bar against the flat green Thompson NFA bar.</li>
              </ul>
            </div>
          ),
        },
      ],
    },
  ],
};
