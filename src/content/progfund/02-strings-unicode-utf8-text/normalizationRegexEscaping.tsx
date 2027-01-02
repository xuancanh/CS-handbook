import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';

function NormalizationFormsSvg() {
  return (
    <svg
      viewBox="0 0 780 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Unicode normalization forms NFD, NFC, NFKD, and NFKC distinguishing canonical versus compatibility equivalence"
    >
      <rect x="20" y="18" width="356" height="148" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="198" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Canonical Equivalence (Preserve Meaning)
      </text>
      <rect x="38" y="58" width="150" height="88" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="113" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">NFD</text>
      <text x="113" y="98" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">Decomposed</text>
      <text x="113" y="120" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">&quot;é&quot; → e + U+0301</text>

      <rect x="208" y="58" width="150" height="88" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="283" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">NFC (Web default)</text>
      <text x="283" y="98" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">Composed</text>
      <text x="283" y="120" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">e + U+0301 → U+00E9</text>

      <rect x="404" y="18" width="356" height="148" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="582" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Compatibility Equivalence (Collapse Styling)
      </text>
      <rect x="422" y="58" width="150" height="88" rx="7" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="497" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">NFKD</text>
      <text x="497" y="98" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">Compat decompose</text>
      <text x="497" y="120" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">&quot;ﬁ²&quot; → &quot;fi2&quot;</text>

      <rect x="592" y="58" width="150" height="88" rx="7" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="667" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">NFKC (Security/IDs)</text>
      <text x="667" y="98" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">Compat + recompose</text>
      <text x="667" y="120" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">&quot;ａｄｍｉｎ&quot; → &quot;admin&quot;</text>
    </svg>
  );
}

function RegexEngineCompareSvg() {
  return (
    <svg
      viewBox="0 0 780 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of exponential backtracking regex engine versus linear-time Thompson NFA lock-step execution"
    >
      <rect x="20" y="18" width="356" height="148" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="198" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Backtracking Engine (JS / Python re / PCRE)
      </text>
      <text x="198" y="66" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Pattern: (a+)+$   Input: &quot;aaaa...a!&quot;
      </text>
      <text x="198" y="92" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Tries every way to partition n &apos;a&apos;s into groups.
      </text>
      <text x="198" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Worst-case time: O(2ⁿ) — ReDoS outage!
      </text>
      <text x="198" y="140" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        n = 30 takes seconds; n = 50 freezes CPU for years.
      </text>

      <rect x="404" y="18" width="356" height="148" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="582" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Thompson NFA / DFA (RE2 / Go / Rust regex)
      </text>
      <text x="582" y="66" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Tracks SET of active states per character
      </text>
      <text x="582" y="92" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Never backtracks! Reads each input byte once.
      </text>
      <text x="582" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Worst-case time: O(n × m) — Linear &amp; Safe
      </text>
      <text x="582" y="140" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Trades away backreferences (\1) &amp; arbitrary lookaround.
      </text>
    </svg>
  );
}

export const normalizationRegexEscapingTopic: Topic = {
  id: 'normalization-regex-escaping',
  number: '2.2',
  title: 'Normalization (NFC/NFKC), Safe Escaping & Regex Engines',
  summary:
    'Prevent duplicate-account normalization bugs, context-mismatch injection vulnerabilities, and catastrophic ReDoS regex outages.',
  status: 'ready',
  sections: [
    {
      id: 'nfc-nfkc-normalization',
      number: '2.2.1',
      title: 'Unicode Normalization: NFC, NFD, NFKC & NFKD',
      depth: 'concept',
      summary: 'Two visually identical strings can have different bytes unless normalized consistently before comparison or hashing.',
      terms: ['NFC', 'NFD', 'NFKC', 'NFKD', 'canonical equivalence', 'compatibility equivalence'],
      slides: [
        {
          id: 'pf-2-2-1-forms',
          title: 'The Four Unicode Normalization Forms',
          subtitle: 'Normalize BEFORE storing, indexing, comparing, or validating usernames and file paths.',
          tag: 'Visual Diagram',
          fragments: 1,
          takeaway: 'Use NFC for general storage/display and NFKC (+ case folding) carefully for identifier collision checks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <NormalizationFormsSvg />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Classic Account-Takeover / Bypass Bug">
                  If a blocklist checks <code>name === "admin"</code> without NFKC normalization, an attacker submitting full-width <code>"ａｄｍｉｎ"</code> (U+FF41…) bypasses the check — and if a downstream library applies NFKC later, it turns straight into <code>"admin"</code>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              <strong>Canonical forms (NFC/NFD)</strong> treat sequences as equivalent only when they represent the exact same abstract character (macOS APFS historically returned NFD filenames, while Linux/Windows/Web prefer NFC). <strong>Compatibility forms (NFKC/NFKD)</strong> go further: they collapse ligatures (<code>ﬁ → fi</code>), superscripts (<code>² → 2</code>), and full-width Latin letters into plain equivalents — great for search and collision detection, but lossy for display (don’t mutate a user’s prose or math formulas with NFKC!).
            </p>
          ),
        },
        {
          id: 'pf-2-2-1-check',
          title: 'Quick Check: Choosing NFC vs. NFKC',
          subtitle: 'Pick the right normalization form for a real backend requirement.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="Which normalization form preserves mathematical superscripts like 'm²' as distinct from 'm2' while still guaranteeing 'café' (U+00E9) and 'cafe\u0301' (U+0065 U+0301) compare equal?"
              options={[
                { id: 'a', label: 'NFC' },
                { id: 'b', label: 'NFKC' },
                { id: 'c', label: 'NFKD' },
                { id: 'd', label: 'No normalization — compare raw UTF-8 bytes' },
              ]}
              correctId="a"
              explanation="NFC performs canonical decomposition and recomposition only, unifying precomposed and decomposed accents while keeping compatibility characters like superscript ² distinct from ASCII 2."
            />
          ),
          notes: (
            <p>
              Rule of thumb: store general text in <strong>NFC</strong>; check username/domain confusables using <strong>NFKC + Unicode confusable skeletons (UTS #39)</strong> rather than blind equality.
            </p>
          ),
        },
      ],
    },
    {
      id: 'escaping-and-bidi',
      number: '2.2.2',
      title: 'Context-Aware Escaping, Parameterization & Bidi Attacks',
      depth: 'mechanism',
      summary: 'There is no universal escape() function — escaping rules depend strictly on the target parser grammar.',
      terms: ['escaping', 'parameterized query', 'XSS', 'SQL injection', 'Trojan Source', 'bidi'],
      slides: [
        {
          id: 'pf-2-2-2-contexts',
          title: 'Escaping Is Grammar-Specific (Never One-Size-Fits-All)',
          subtitle: 'Always encode or parameterize for the exact parser receiving the bytes.',
          tag: 'Comparison',
          visual: (
            <div className="panel-box">
              <p className="panel-box-title">Safe Output Matrix by Target Context</p>
              <div className="kv-list">
                <div className="kv-row"><strong>SQL queries</strong><span><strong>Parameterized placeholders</strong> (<code>$1</code>, <code>?</code>) — never string escape!</span></div>
                <div className="kv-row"><strong>Shell commands</strong><span><strong>Arg array</strong> (<code>execve</code> / <code>subprocess.run([cmd, arg])</code>), no shell string!</span></div>
                <div className="kv-row"><strong>HTML text node</strong><span>Escape <code>&amp; &lt; &gt; &quot; &apos;</code> (or React/template auto-escaping)</span></div>
                <div className="kv-row"><strong>URL query param</strong><span>Percent-encode via <code>URLSearchParams</code> / <code>encodeURIComponent</code></span></div>
                <div className="kv-row"><strong>JSON string</strong><span>Use serializer (<code>JSON.stringify</code>), never manual quote wrapping</span></div>
              </div>
              <div style={{ marginTop: '0.75rem' }}>
                <Callout kind="pitfall" title="Trojan Source (CVE-2021-42574) Bidi Controls">
                  Invisible Unicode bidirectional overrides (e.g. <code>U+202E</code> Right-to-Left Override) can make code <em>display</em> differently to human reviewers than how the compiler parses it! Enable compiler/CI warnings for stray bidi controls in source files.
                </Callout>
              </div>
            </div>
          ),
          notes: (
            <p>
              The golden rule of security engineering: <strong>prefer structural separation over escaping</strong>. Passing SQL parameters separately over the wire protocol or passing CLI arguments as an array to <code>execve</code> prevents the parser from ever confusing data with syntax — completely eliminating entire vulnerability classes.
            </p>
          ),
        },
        {
          id: 'pf-2-2-2-code',
          title: 'Safe Parameterization & Context Escaping (Python)',
          subtitle: 'Compare string interpolation (vulnerable) against structural parameterization.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Injection-Safe SQL, Shell & HTML (Python)"
              filename="safe_text.py"
              language="python"
              code={`import html, sqlite3, subprocess

# 1. SQL: NEVER use f-strings! Pass params separately.
def get_user(conn: sqlite3.Connection, name: str):
    return conn.execute(
        "SELECT id, email FROM users WHERE name = ?", (name,)
    ).fetchone()

# 2. Shell: Avoid shell=True; pass argv list directly to execve.
def list_dir(path: str):
    return subprocess.run(["ls", "--", path], check=True)

# 3. HTML: Escape strictly for the HTML text context.
def greeting_html(user_name: str) -> str:
    return f"<p>Hello, {html.escape(user_name, quote=True)}!</p>"`}
              steps={[
                {
                  title: 'Parameterized SQL',
                  lines: [4, 5, 6, 7],
                  explanation: 'The database parses the SQL AST first and binds (name,) strictly as a data literal — quotes or semicolons inside name cannot alter query structure.',
                  tag: 'SQLi Proof',
                },
                {
                  title: 'Shell-free argv + -- terminator',
                  lines: [10, 11],
                  explanation: 'Skipping the shell stops ;, |, and $() injection. Adding "--" stops a filename starting with "-" from being parsed as a flag!',
                  tag: 'Cmd Injection',
                },
                {
                  title: 'Context-appropriate HTML escape',
                  lines: [14, 15],
                  explanation: 'quote=True encodes &, <, >, ", and \' so untrusted names stay inert text inside elements and quoted attributes.',
                  tag: 'XSS',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look closely at line 11: even when you bypass the shell with <code>subprocess.run([...])</code>, passing a filename like <code>-rf</code> can still trick the target program into interpreting it as a command-line option. Adding the POSIX end-of-options marker <code>"--"</code> closes that subtle gap too!
            </p>
          ),
        },
      ],
    },
    {
      id: 'safe-regex-redos',
      number: '2.2.3',
      title: 'Safe Regex: ReDoS, Unicode Categories & Linear Engines',
      depth: 'internals',
      summary: 'Why a single nested quantifier can take down a web server with a 32-byte input — and how linear-time engines prevent it.',
      terms: ['ReDoS', 'catastrophic backtracking', 'Thompson NFA', 'RE2', 'Unicode property escape'],
      slides: [
        {
          id: 'pf-2-2-3-engines',
          title: 'Backtracking vs. Linear-Time Regex Engines',
          subtitle: 'Russ Cox’s famous essay explains why RE2, Go regexp, and Rust regex never hang on evil inputs.',
          tag: 'Visual Diagram',
          takeaway: 'Never run untrusted input through backtracking regexes with nested quantifiers like (a+)+$.',
          visual: <RegexEngineCompareSvg />,
          notes: (
            <p>
              Look at the classic evil regex <code>(a+)+$</code>: it can match a string of <code>n</code> letter <code>a</code>s in <code>2^(n−1)</code> distinct partitions. When the final character is <code>!</code>, a backtracking engine (JavaScript <code>RegExp</code>, Python <code>re</code>, PCRE) tries every single partition before giving up. On a single-threaded event loop like Node.js, one malicious HTTP header freezes the entire server! Linear-time engines simulate all NFA states in parallel so every character is scanned strictly once.
            </p>
          ),
        },
        {
          id: 'pf-2-2-3-chart',
          title: 'Backtracking Explosion vs. Linear Scan on (a+)+$',
          subtitle: 'Approximate regex step counts as non-matching input length grows from 10 to 25.',
          tag: 'Metric Chart',
          visual: (
            <MetricChart
              title="Approximate Matching Operations on 'aaa…!' (Log Scale)"
              defaultScale="log"
              items={[
                { label: 'RE2 / Rust regex (n = 25)', sublabel: 'O(n·m) Thompson NFA', value: 120, displayValue: '~120 steps', tone: 'ok' },
                { label: 'Backtracker (n = 10)', sublabel: '2^10 paths explored', value: 1024, displayValue: '~1,024 steps', tone: 'accent' },
                { label: 'Backtracker (n = 16)', sublabel: '2^16 paths explored', value: 65536, displayValue: '~65K steps', tone: 'warn' },
                { label: 'Backtracker (n = 20)', sublabel: '2^20 paths explored', value: 1048576, displayValue: '~1.0M steps', tone: 'danger' },
                { label: 'Backtracker (n = 25)', sublabel: '2^25 paths explored', value: 33554432, displayValue: '~33.5M steps', tone: 'danger' },
              ]}
              footnote="Adding just 5 more 'a' characters multiplies backtracking work by 32×!"
            />
          ),
          notes: (
            <p>
              Toggle between Log and Linear scale above to appreciate exponential blowup! Also remember Unicode-aware character classes: in many languages <code>\w</code> only matches ASCII <code>[A-Za-z0-9_]</code>, silently breaking international names like <code>"Renée"</code> or <code>"Müller"</code>. Prefer Unicode property escapes like <code>\p&#123;L&#125;</code> (letters) with the <code>u</code>/<code>v</code> flag.
            </p>
          ),
        },
        {
          id: 'pf-2-2-3-check',
          title: 'Quick Check: Spotting ReDoS & Safe Alternatives',
          subtitle: 'Pick the safest way to validate untrusted strings in production.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="Which option eliminates ReDoS outages for arbitrary user-supplied regex patterns or inputs?"
              options={[
                { id: 'a', label: 'Always add ^ and $ anchors to backtracking regexes' },
                { id: 'b', label: 'Use a linear-time Thompson NFA/DFA engine (e.g. RE2, Go regexp, Rust regex) or avoid nested quantifiers' },
                { id: 'c', label: 'Convert the string to UTF-16 first' },
                { id: 'd', label: 'Replace + with * inside nested groups' },
              ]}
              correctId="b"
              explanation="Linear-time engines guarantee O(n·m) worst-case matching regardless of nested quantifiers or input length. Anchors alone do not prevent exponential backtracking on failing prefixes, and (a*)*$ is still exponential."
            />
          ),
          notes: (
            <p>
              If you must use JavaScript/Python backtracking engines, run simple hand-written parsers or linear engines like <code>re2</code>/<code>re2js</code>, and lint patterns in CI for ambiguous nested quantifiers.
            </p>
          ),
        },
      ],
    },
    {
      id: 'text-sota-triage',
      number: '2.2.4',
      title: 'Modern Text Stack (2024–2026) & Staff Triage',
      depth: 'sota',
      summary: 'SIMD UTF-8 validation, modular ICU4X, and quick debugging patterns for garbled text.',
      terms: ['simdutf', 'ICU4X', 'unicode-segmentation', 'triage'],
      slides: [
        {
          id: 'pf-2-2-4-sota',
          title: '2024–2026 SOTA & Staff Text-Bug Triage',
          subtitle: 'How modern runtimes parse gigabytes of Unicode per second safely.',
          tag: 'SOTA & Triage',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <p className="panel-box-title">2024–2026 Ecosystem Highlights</p>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>simdutf</strong></span><span>SIMD-accelerated UTF-8/16 validation at &gt;10 GB/s (used in Node/Bun)</span></div>
                  <div className="kv-row"><span><strong>ICU4X</strong></span><span>Memory-safe, zero-overhead Rust Unicode/i18n library for Web &amp; mobile</span></div>
                  <div className="kv-row"><span><strong>Intl.Segmenter</strong></span><span>Baseline browser/Node API for grapheme &amp; word boundaries</span></div>
                  <div className="kv-row"><span><strong>Rust regex / RE2</strong></span><span>Industry standard linear-time matching with full Unicode tables</span></div>
                </div>
              </div>
              <div className="panel-box">
                <p className="panel-box-title">Production Symptom → Root Cause</p>
                <div className="kv-list">
                  <div className="kv-row"><span><strong> (U+FFFD) at end of logs</strong></span><span>Byte-blind truncation split UTF-8</span></div>
                  <div className="kv-row"><span><strong>&quot;Ã©&quot; instead of &quot;é&quot;</strong></span><span>UTF-8 bytes misread as Latin-1</span></div>
                  <div className="kv-row"><span><strong>Duplicate username rows</strong></span><span>Missing NFC/NFKC before unique index</span></div>
                  <div className="kv-row"><span><strong>Event loop freeze on 1 req</strong></span><span>ReDoS backtracking regex</span></div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Keep that bottom-right symptom table handy — seeing <code>Ã©</code> immediately screams "UTF-8 bytes decoded as Windows-1252/Latin-1" (since <code>0xC3</code> = <code>Ã</code> and <code>0xA9</code> = <code>©</code>), saving hours of blind debugging. Next, Chapter 3 moves from data values to execution mechanics: functions, call stacks, scoping, closures, and recursion.
            </p>
          ),
        },
      ],
    },
  ],
};
