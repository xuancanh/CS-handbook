import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, MetricChart } from '@/primitives';
import { KarnaughQuineMcCluskeyLab } from './labs/KarnaughQuineMcCluskeyLab';

function KMapWrapSvg() {
  const cols = ['00', '01', '11', '10'];
  const rows = ['00', '01', '11', '10'];
  // F = Σm(0,2,5,7,8,10,13,15) -> corners (B'D') + center 2x2 (BD) = B'D' + BD = (B ⊙ D)
  const grid = [
    [1, 0, 0, 1],
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [1, 0, 0, 1],
  ];
  return (
    <svg
      viewBox="0 0 760 270"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="4-variable Gray-ordered Karnaugh map showing wrap-around corner group B'D' and central 2x2 group BD"
    >
      {/* Left: K-map */}
      <text x="200" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Toroidal 4-Var K-Map (Edges Wrap Left↔Right, Top↔Bottom!)
      </text>
      <text x="72" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">AB \ CD</text>
      {cols.map((c, ci) => (
        <text key={c} x={135 + ci * 64} y={54} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">{c}</text>
      ))}
      {rows.map((r, ri) => (
        <g key={r}>
          <text x={72} y={92 + ri * 48} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">{r}</text>
          {cols.map((c, ci) => {
            const x = 104 + ci * 64;
            const y = 66 + ri * 48;
            const v = grid[ri][ci];
            const isCorner = (ri === 0 || ri === 3) && (ci === 0 || ci === 3);
            const isCenter = (ri === 1 || ri === 2) && (ci === 1 || ci === 2);
            return (
              <g key={`${r}-${c}`}>
                <rect
                  x={x}
                  y={y}
                  width="60"
                  height="44"
                  rx="6"
                  fill={isCorner ? 'var(--ok-soft)' : isCenter ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                  stroke={isCorner ? 'var(--ok)' : isCenter ? 'var(--accent)' : 'var(--border)'}
                  strokeWidth={v ? 2 : 1}
                />
                <text
                  x={x + 30}
                  y={y + 28}
                  textAnchor="middle"
                  fontSize="17"
                  fontWeight="800"
                  fontFamily="var(--font-mono)"
                  fill={isCorner ? 'var(--ok)' : isCenter ? 'var(--accent)' : 'var(--text-faint)'}
                >
                  {v}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      {/* Center 2x2 highlight frame */}
      <rect x="164" y="110" width="132" height="100" rx="10" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="6 3" />
      {/* Wrap arrows */}
      <path d="M 134 62 Q 200 32 326 62" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 3" opacity="0.8" />
      <text x="230" y="256" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Top-left, top-right, bottom-left, bottom-right form ONE 2×2 quad!
      </text>

      {/* Right Explanation Card */}
      <rect x="394" y="42" width="346" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="567" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">Reading the Two Implicant Groups</text>
      <rect x="414" y="88" width="306" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="428" y="111" fontSize="11.5" fontWeight="700" fill="var(--ok)">Green 4-Corner Quad: {`{m0, m2, m8, m10}`}</text>
      <text x="428" y="132" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">A changes, C changes → B=0, D=0 ⇒ B&apos;D&apos;</text>

      <rect x="414" y="160" width="306" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="428" y="183" fontSize="11.5" fontWeight="700" fill="var(--accent)">Blue Center Quad: {`{m5, m7, m13, m15}`}</text>
      <text x="428" y="204" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">A changes, C changes → B=1, D=1 ⇒ BD</text>
    </svg>
  );
}

function NandSynthesisSvg() {
  return (
    <svg
      viewBox="0 0 760 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Converting two-level AND-OR SOP circuit AB + C'D directly into an all-NAND circuit by inserting cancelling double bubbles"
    >
      {/* Left: AND-OR */}
      <rect x="18" y="18" width="332" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="184" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">1. Original 2-Level AND–OR (SOP)</text>
      <path d="M 96 66 L 122 66 A 18 18 0 0 1 122 102 L 96 102 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="86" y="79" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">A</text>
      <text x="86" y="97" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">B</text>
      <line x1="140" y1="84" x2="215" y2="108" stroke="var(--text)" strokeWidth="1.8" />

      <path d="M 96 122 L 122 122 A 18 18 0 0 1 122 158 L 96 158 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="86" y="135" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">C&apos;</text>
      <text x="86" y="153" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">D</text>
      <line x1="140" y1="140" x2="215" y2="124" stroke="var(--text)" strokeWidth="1.8" />

      <path d="M 210 92 Q 226 116 210 140 Q 254 140 274 116 Q 254 92 210 92 Z" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="274" y1="116" x2="320" y2="116" stroke="var(--ok)" strokeWidth="2" />
      <text x="326" y="120" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">F</text>
      <text x="184" y="176" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Needs 3 CMOS gates + 2 inverters = 16 transistors</text>

      {/* Arrow */}
      <text x="380" y="108" textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--ok)">→</text>
      <text x="380" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">Double-bubble</text>

      {/* Right: All-NAND */}
      <rect x="410" y="18" width="332" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="576" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">2. All-NAND (De Morgan Magic!)</text>
      <path d="M 488 66 L 514 66 A 18 18 0 0 1 514 102 L 488 102 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="537" cy="84" r="4.5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="478" y="79" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">A</text>
      <text x="478" y="97" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">B</text>
      <line x1="542" y1="84" x2="600" y2="108" stroke="var(--text)" strokeWidth="1.8" />

      <path d="M 488 122 L 514 122 A 18 18 0 0 1 514 158 L 488 158 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="537" cy="140" r="4.5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="478" y="135" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">C&apos;</text>
      <text x="478" y="153" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">D</text>
      <line x1="542" y1="140" x2="600" y2="124" stroke="var(--text)" strokeWidth="1.8" />

      <circle cx="603" cy="108" r="4.5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <circle cx="603" cy="124" r="4.5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <path d="M 608 92 Q 624 116 608 140 Q 652 140 672 116 Q 652 92 608 92 Z" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="672" y1="116" x2="712" y2="116" stroke="var(--ok)" strokeWidth="2" />
      <text x="718" y="120" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">F</text>
      <text x="576" y="176" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--ok)">3 pure NAND2 gates = 12 transistors (25% smaller &amp; faster!)</text>
    </svg>
  );
}

const QM_PYTHON_CODE = `def combine_pair(a_bits, a_mask, b_bits, b_mask):
    """Merge two implicants differing in exactly 1 non-masked bit."""
    if a_mask != b_mask:
        return None
    diff = (a_bits ^ b_bits) & (~a_mask)
    if diff.bit_count() == 1:
        return (a_bits & ~diff, a_mask | diff)
    return None

def find_prime_implicants(minterms, dont_cares):
    cur = {(m, 0) for m in (minterms | dont_cares)}
    primes = set()
    while cur:
        used, nxt = set(), set()
        items = list(cur)
        for i in range(len(items)):
            for j in range(i + 1, len(items)):
                merged = combine_pair(*items[i], *items[j])
                if merged:
                    used.update((items[i], items[j]))
                    nxt.add(merged)
        primes.update(cur - used)
        cur = nxt
    return {p for p in primes if any((m ^ p[0]) & ~p[1] == 0 for m in minterms)}`;

export const kmapsQmCompletenessTopic: Topic = {
  id: 'kmaps-qm-and-completeness',
  number: '2.2',
  title: 'Karnaugh Maps, Quine–McCluskey & Functional Completeness',
  summary:
    'Visual Gray-ordered K-Maps (2–5 vars & don\'t-cares), exact tabular Quine–McCluskey / Petrick\'s method, Espresso heuristics, NAND/NOR universality, and modern AIG optimization.',
  status: 'ready',
  sections: [
    {
      id: 'karnaugh-maps-2-to-5-vars',
      number: '2.2.1',
      title: 'Karnaugh Maps: 2–5 Variables & Don\'t-Cares',
      depth: 'mechanism',
      summary:
        'Using Gray-code axis ordering so every algebraic adjacency AB + AB\' = A becomes a geometric rectangle on a torus.',
      terms: ['Karnaugh map', 'Gray order', 'prime implicant', 'essential prime implicant', 'don\'t-care'],
      slides: [
        {
          id: 'dl02-kmap-primer',
          title: 'Why K-Maps Work: Geometry Replaces Algebra',
          subtitle: 'Every power-of-2 rectangle automatically cancels variables.',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-banner" style={{ fontSize: '0.88rem' }}>
                <strong>The trick:</strong> Order K-Map rows and columns in <strong>Gray code</strong> (<code>00, 01, 11, 10</code>
                — never binary <code>00, 01, 10, 11</code>!). Now any two neighboring cells differ in{' '}
                <strong>exactly one variable</strong>, so circling them cancels that variable visually.
              </div>
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Legal Group Sizes</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Only rectangles of size <strong>1, 2, 4, 8, or 16</strong> (powers of 2). Never circle 3 or 6
                      cells! Bigger groups eliminate more literals.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Prime &amp; Essential PI</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      A <strong>Prime Implicant (PI)</strong> cannot grow any larger. An <strong>Essential PI (EPI)</strong>{' '}
                      covers at least one <code>1</code> that <em>no other PI</em> covers — always include EPIs first!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Don&apos;t-Cares (X)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Input combinations that can never happen (like BCD 10–15). Treat each <code>X</code> as{' '}
                      <code>1</code> <em>only if</em> it enlarges a group, otherwise ignore it as <code>0</code>!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Top 2 Exam Mistakes on K-Maps">
                  1) Using binary order <code>10</code> before <code>11</code> breaks adjacency completely. 2) Grouping
                  two redundant overlapping terms when all their <code>1</code>s are already covered by fewer larger
                  groups.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every doubling of a K-Map rectangle eliminates exactly one variable from its product term: size 1 keeps
                all 4 literals (in a 4-var map), size 2 drops 1 literal (3 left), size 4 drops 2 (2 left), and size 8
                drops 3 (1 literal left!).
              </p>
            </>
          ),
        },
        {
          id: 'dl02-kmap-visual',
          title: 'Visualizing 4-Variable Toroidal Wrap-Around',
          subtitle: 'The map is not a flat square — it wraps into a donut (torus)!',
          tag: 'Visual',
          visual: <KMapWrapSvg />,
          notes: (
            <>
              <p>
                Compare the left edge (<code>CD=00</code>) and right edge (<code>CD=10</code>): only <code>C</code>{' '}
                changes, so they are adjacent! Same for the top row (<code>AB=00</code>) and bottom row (<code>AB=10</code>).
                That makes the four green corners fold together into a single <strong>2×2 quad</strong>.
              </p>
              <p>
                To read a group&apos;s term quickly: check each variable <code>A, B, C, D</code> across all cells in the
                circle. If a variable takes both <code>0</code> and <code>1</code>, drop it. If it stays <code>1</code>,
                write <code>X</code>; if it stays <code>0</code>, write <code>X&apos;</code>. Here the result is{' '}
                <code>B&apos;D&apos; + BD</code> (XNOR of B and D — independent of A and C!).
              </p>
            </>
          ),
        },
        {
          id: 'dl02-kmap-5var',
          title: '5-Variable K-Maps & Don\'t-Care Worked Example',
          subtitle: 'Stacking two 4-variable planes side by side (A=0 plane and A=1 plane).',
          tag: 'Worked Example',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">How 5-Variable K-Maps Work (A,B,C,D,E)</div>
                <p style={{ margin: '0 0 0.55rem', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Draw two 4×4 maps for <code>(B,C,D,E)</code> side by side: Left map is <strong>A=0</strong>, Right
                  map is <strong>A=1</strong>. Imagine stacking them like two floors of a building:
                </p>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  <li>Any cell at row <code>r</code>, col <code>c</code> on the A=0 sheet is directly adjacent to the <strong>exact same</strong> <code>(r,c)</code> cell on the A=1 sheet!</li>
                  <li>Matching rectangles on both sheets combine into one 3D cube and drop variable <strong>A</strong>.</li>
                  <li>At 6 variables you need a 2×2 grid of sheets — beyond that, switch to Quine–McCluskey or Espresso!</li>
                </ul>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Worked BCD ≥ 5 Detector (with X = 10..15)</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  <div><strong>Given:</strong> <span className="mono">F(A,B,C,D) = Σm(5,6,7,8,9) + Σd(10..15)</span></div>
                  <div><strong>Without don&apos;t-cares:</strong> 3 terms (8 literals): <span className="mono">AB&apos;C&apos; + A&apos;BD + A&apos;BC</span></div>
                  <div style={{ marginTop: '0.4rem' }}><strong>With don&apos;t-cares (merge 10..15!):</strong></div>
                  <div className="mono" style={{ color: 'var(--ok)', fontWeight: 700, lineHeight: 1.65 }}>
                    • Octet {'{8,9,10,11,12,13,14,15}'} → <strong>A</strong><br />
                    • Quad {'{5,7,13,15}'} → <strong>BD</strong><br />
                    • Quad {'{6,7,14,15}'} → <strong>BC</strong>
                  </div>
                  <div className="lab-banner lab-banner--ok" style={{ marginTop: '0.45rem', fontSize: '0.82rem' }}>
                    <strong>Result: F = A + BD + BC</strong> (5 literals — 38% smaller, 1 gate faster!)
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how we did <em>not</em> include a separate group for <code>{'{10,11,14,15}'}</code> — those are
                pure don&apos;t-cares, so covering them only wastes gates! You only need to cover every <code>1</code>,
                never every <code>X</code>.
              </p>
            </>
          ),
        },
        {
          id: 'dl02-kmap-check',
          title: 'Quick Check: Prime Implicants & Don\'t-Cares',
          subtitle: 'Check your understanding of minimal SOP covering rules.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="When minimizing a Boolean function with Karnaugh maps that contains don't-care (X) cells, which statement is ALWAYS true?"
              options={[
                { id: 'a', label: 'Every X cell must be covered by at least one group' },
                { id: 'b', label: 'An X may be treated as 1 to grow a group covering required 1s, and left uncovered if it adds no benefit', detail: 'Don\'t-cares are pure freedom, never obligations' },
                { id: 'c', label: 'A group may contain only X cells if it forms a 2×2 quad' },
                { id: 'd', label: 'Don\'t-cares cannot be combined with wrap-around edges' },
              ]}
              correctId="b"
              explanation="Don't-cares represent unreachable input combinations. You never waste a gate covering an all-X group, and you selectively include X cells purely to expand groups covering true 1-minterms."
            />
          ),
          notes: (
            <>
              <p>
                Same rule applies when finding a minimal <strong>POS</strong> expression: circle the <code>0</code>s
                and selectively include <code>X</code> cells as <code>0</code>s only when they enlarge a group!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'quine-mccluskey-and-espresso',
      number: '2.2.2',
      title: 'Quine–McCluskey, Petrick\'s Method & Espresso',
      depth: 'internals',
      summary:
        'How EDA tools automate minimization beyond human vision: tabular bit-merging, exact cyclic covering via Petrick\'s method, and Berkeley Espresso\'s fast heuristics.',
      terms: ['Quine-McCluskey', 'Petrick\'s method', 'cyclic cover', 'Espresso', 'implicant'],
      slides: [
        {
          id: 'dl02-qm-code',
          title: 'Quine–McCluskey in 20 Lines of Python',
          subtitle: 'Bitmask arithmetic finds every Prime Implicant for arbitrary variable counts.',
          tag: 'Algorithm',
          visual: (
            <CodeWalkthrough
              title="Core Quine–McCluskey Prime Implicant Generator"
              filename="qm_solver.py"
              language="python"
              code={QM_PYTHON_CODE}
              steps={[
                {
                  title: 'Check compatible mask',
                  lines: [3, 4],
                  tag: 'Invariant',
                  explanation: 'Two cubes (bits, mask) can only merge if their dash positions (mask bits) are identical. Grouping by popcount accelerates this in full implementations.',
                },
                {
                  title: 'Exactly 1 differing bit',
                  lines: [5, 7],
                  tag: 'Merge',
                  explanation: 'XORing bits outside the mask finds where they differ. If bit_count() == 1, replace that bit with a dash by setting its bit in mask = 1.',
                },
                {
                  title: 'Iterative reduction rounds',
                  lines: [10, 22],
                  tag: 'Fixed-Point',
                  explanation: 'Keep merging into nxt until no pair merges. Any implicant never absorbed into a larger cube (cur - used) is guaranteed to be a Prime Implicant!',
                },
                {
                  title: 'Filter pure don\'t-care PIs',
                  lines: [23],
                  tag: 'Cleanup',
                  explanation: 'Discard any Prime Implicant that only covers don\'t-care minterms before building the Prime Implicant covering chart.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how QM represents every cube with just two integers: <code>bits</code> and <code>mask</code> (where
                a <code>1</code> in <code>mask</code> means &ldquo;dash / eliminated variable&rdquo;). Checking whether
                two cubes differ in one bit takes a single XOR and popcount — zero string manipulation!
              </p>
              <p>
                Once all PIs are found, build the <strong>PI Chart</strong> (rows = PIs, cols = required 1-minterms):
                pick every <strong>Essential PI</strong> (unique X in a column). If uncovered columns remain (a{' '}
                <strong>cyclic core</strong>), either run exact <strong>Petrick&apos;s method</strong> (expand POS of
                covering choices into minimal SOP) or branch-and-bound.
              </p>
            </>
          ),
        },
        {
          id: 'dl02-qm-scale',
          title: 'Why Real EDA Tools Switched from QM to Espresso & AIGs',
          subtitle: 'Exact 2-level minimization hits a combinatorial wall past ~16 variables.',
          tag: 'Cost Model',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Worst-Case Number of Prime Implicants (Log₁₀ Scale)"
                defaultScale="log"
                items={[
                  { label: 'n = 4 variables', sublabel: 'Easy by hand (K-Map)', value: 12, displayValue: '~12 PIs', tone: 'ok' },
                  { label: 'n = 6 variables', sublabel: 'QM takes < 1 ms', value: 92, displayValue: '~92 PIs', tone: 'accent' },
                  { label: 'n = 8 variables', sublabel: 'QM starts slowing down', value: 840, displayValue: '~840 PIs', tone: 'warn' },
                  { label: 'n = 12 variables', sublabel: 'Exact QM impractical!', value: 78000, displayValue: '~7.8×10⁴ PIs', tone: 'danger' },
                  { label: 'n = 16 variables', sublabel: 'Explosion: 3^n / sqrt(n)', value: 6500000, displayValue: '~6.5×10⁶ PIs', tone: 'danger' },
                ]}
                footnote="Chandra–Markowsky theorem: maximum PIs grows as Ω(3^n / √n) — making exact minterm enumeration infeasible for 32/64-bit datapaths."
              />
              <Callout kind="production" title="How Berkeley Espresso Avoids Exponential Explosion">
                Instead of enumerating every minterm, <strong>Espresso</strong> manipulates compressed cube covers
                directly using a tight three-step loop: <strong>EXPAND</strong> (grow each cube until prime without
                touching the OFF-set) → <strong>IRREDUNDANT</strong> (drop covered cubes) → <strong>REDUCE</strong>{' '}
                (shrink cubes to escape local minima), repeating until cost stops dropping.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Real ASIC blocks have hundreds of inputs. Enumerating <MathFormula tex="2^{64}" /> minterms is absurd!
                Espresso operates on compact lists of cubes (ON-set + DC-set) and routinely finds optimal or near-optimal
                covers for 30+ input PLAs in milliseconds.
              </p>
            </>
          ),
        },
        {
          id: 'dl02-qm-check',
          title: 'Quick Check: Essential Prime Implicants & Cyclic Cores',
          subtitle: 'Verify how QM finishes minimization after finding PIs.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In a Quine–McCluskey covering chart, every remaining uncovered minterm is covered by EXACTLY TWO prime implicants (forming a closed loop). What is this structure called, and how is it solved exactly?"
              options={[
                { id: 'a', label: 'A tautology — replace the whole output with 1' },
                { id: 'b', label: 'An essential hazard — insert an inverter delay' },
                { id: 'c', label: 'A cyclic core — solve with Petrick\'s method or branch-and-bound', detail: 'Example: F(A,B,C) = Σm(0,1,2,5,6,7)' },
                { id: 'd', label: 'An unminimizable XOR parity checkerboard' },
              ]}
              correctId="c"
              explanation="When no Essential Prime Implicant remains and columns are covered by ≥2 PIs in a ring, you have a cyclic cover (like Σm(0,1,2,5,6,7)). Petrick's method forms a Boolean product-of-sums over the column choices and expands it to find the exact minimum-cost cover."
            />
          ),
          notes: (
            <>
              <p>
                A classic cyclic cover is <code>Σm(0,1,2,5,6,7)</code>: six PIs form a hexagon where every minterm sits
                in two overlapping pairs, yielding <strong>two tied optimal solutions</strong>! Try typing it into the
                interactive K-Map lab in the next section to inspect both minimal covers visually.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'functional-completeness-sota',
      number: '2.2.3',
      title: 'Functional Completeness, NAND/NOR Synthesis & SOTA Lab',
      depth: 'sota',
      summary:
        'Why NAND alone (or NOR alone) can build an entire CPU, Post\'s completeness theorem, 2024–2026 AIG/e-graph synthesis, and interactive K-Map + QM lab.',
      terms: ['functional completeness', 'NAND universality', 'NOR universality', 'AIG', 'ABC', 'e-graph'],
      slides: [
        {
          id: 'dl02-nand-visual',
          title: 'Two-Level SOP → Pure NAND Without Adding a Single Transistor',
          subtitle: 'Inserting cancelling double-bubbles converts AND–OR into NAND–NAND instantly.',
          tag: 'Visual',
          visual: <NandSynthesisSvg />,
          notes: (
            <>
              <p>
                Remember from Chapter 1 that static CMOS naturally builds <strong>inverting</strong> gates (NAND, NOR),
                not AND or OR! Look at the magic transformation above: drop a red bubble at the output of every AND
                gate and another red bubble at the input of the OR gate. Two bubbles in series cancel logically!
              </p>
              <p>
                Now the first level is pure <strong>NAND</strong>, and by De Morgan&apos;s law the second level
                (inverted-input OR) is <strong>also a NAND gate!</strong> You just saved 4 transistors and eliminated
                an entire inverter stage of delay.
              </p>
            </>
          ),
        },
        {
          id: 'dl02-completeness-sota',
          title: 'Universal Sets, Post\'s Criterion & 2024–2026 Logic Synthesis SOTA',
          subtitle: 'From NAND-only completeness to million-gate And-Inverter Graphs (AIGs).',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Universal Gate Sets (Proof by Construction)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    <li><strong>NAND alone:</strong> <span className="mono">NOT(A)=NAND(A,A)</span>, <span className="mono">AND=NOT(NAND)</span>, <span className="mono">OR=NAND(A&apos;,B&apos;)</span>.</li>
                    <li><strong>NOR alone:</strong> <span className="mono">NOT(A)=NOR(A,A)</span>, <span className="mono">OR=NOT(NOR)</span>, <span className="mono">AND=NOR(A&apos;,B&apos;)</span>.</li>
                    <li><strong>2:1 MUX + constants:</strong> Implements NOT, AND, OR — the basis of FPGA switch-LUT fabrics!</li>
                    <li><strong>NOT Universal:</strong> <code>{'{AND, OR}'}</code> (monotone — cannot invert!), <code>{'{XOR, NOT}'}</code> (affine — cannot compute AND!).</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2024–2026 SOTA: Multi-Level Synthesis</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    Modern tools (Yosys, Berkeley <strong>ABC</strong>, Synopsys Design Compiler) represent entire CPUs
                    as <strong>And-Inverter Graphs (AIGs)</strong> — DAGs containing only 2-input AND nodes and
                    inverted edge flags! Recent research layers <strong>equality saturation (e-graphs)</strong> and
                    ML-guided rewrite recipes (RL / GNN pass selection) over AIGs and Majority-Inverter Graphs (MIGs) to
                    shave 5–12% area and delay off commercial datapaths.
                  </p>
                </div>
              </div>
              <CheckQuestion
                prompt="Which single gate or gate set is NOT functionally complete (even if you have unlimited copies and constants 0 and 1)?"
                options={[
                  { id: 'a', label: '{AND, OR} without NOT', detail: 'Monotone functions can never produce a 1→0 transition when inputs increase!' },
                  { id: 'b', label: '{NAND}' },
                  { id: 'c', label: '{NOR}' },
                  { id: 'd', label: '{2:1 MUX} with constants 0 and 1' },
                ]}
                correctId="a"
                explanation="According to Post's Functional Completeness Theorem, a complete set must break monotonicity (among four other properties). With only AND and OR, raising any input from 0 to 1 can never drop the output from 1 to 0, so you can never build an inverter."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Why can a 2-input NAND be complete while <code>{'{AND, OR}'}</code> is not? Because NAND flips monotonicity!
                In silicon, <strong>two-level</strong> SOP minimization is only the beginning; real chips use{' '}
                <strong>multi-level</strong> factorization (sharing common subexpressions like <code>t = B + C</code>)
                inside AIG engines like ABC and Yosys.
              </p>
            </>
          ),
        },
        {
          id: 'dl02-kmap-lab',
          title: 'Interactive Lab: 4-Variable K-Map & Quine–McCluskey Minimizer',
          subtitle: 'Click cells (0 → 1 → X), load presets, and hover any Prime Implicant to inspect its K-Map coverage.',
          tag: 'Lab',
          visual: <KarnaughQuineMcCluskeyLab />,
          notes: (
            <>
              <p>
                Click the <strong>BCD ≥ 5 Detector</strong> preset to see how marking impossible codes 10–15 as{' '}
                <code>X</code> eliminates literals immediately. Then try the <strong>XOR Parity</strong> checkerboard
                to see why XOR-heavy circuits (parity, ECC, AES) break 2-level SOP minimization and need native XOR
                gates or multi-level AIG factoring!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
