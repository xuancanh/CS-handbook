import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function KmpPrefixBorderSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Knuth-Morris-Pratt (KMP) prefix function border jump reusing longest proper prefix-suffix abab without rewinding text index i"
    >
      <defs>
        <marker id="algo07-kmp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo07-kmp-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Knuth–Morris–Pratt (KMP) Border Reuse: Text Index i Never Moves Backward
      </text>
      <text x="814" y="31" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Phi = j (monotone i)
      </text>

      {/* Text tape */}
      <text x="28" y="74" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Text T:
      </text>
      {['a', 'b', 'a', 'b', 'a', 'x', 'a', 'b', 'a', 'b'].map((ch, idx) => {
        const x = 112 + idx * 46;
        const isMismatch = idx === 5;
        const isBorder = idx >= 2 && idx <= 4;
        return (
          <g key={`t-${idx}`}>
            <rect
              x={x}
              y="50"
              width="42"
              height="36"
              rx="6"
              fill={isMismatch ? 'var(--danger-soft)' : isBorder ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isMismatch ? 'var(--danger)' : isBorder ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth="1.5"
            />
            <text x={x + 21} y="73" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {ch}
            </text>
            <text x={x + 21} y="45" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {idx}
            </text>
          </g>
        );
      })}

      {/* Pattern before jump */}
      <text x="28" y="130" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Before:
      </text>
      {['a', 'b', 'a', 'b', 'a', 'c', 'a'].map((ch, idx) => {
        const x = 112 + idx * 46;
        const isMismatch = idx === 5;
        return (
          <g key={`p1-${idx}`}>
            <rect
              x={x}
              y="108"
              width="42"
              height="32"
              rx="6"
              fill={isMismatch ? 'var(--danger-soft)' : 'var(--accent-soft)'}
              stroke={isMismatch ? 'var(--danger)' : 'var(--accent)'}
              strokeWidth="1.4"
            />
            <text x={x + 21} y="128" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {ch}
            </text>
          </g>
        );
      })}

      {/* Pattern after jump: j = pi[4] = 3 */}
      <text x="28" y="182" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Jump pi[4]=3:
      </text>
      {['a', 'b', 'a', 'b', 'a', 'c', 'a'].map((ch, idx) => {
        const x = 204 + idx * 46;
        const isActive = idx === 3;
        const isMatched = idx < 3;
        return (
          <g key={`p2-${idx}`}>
            <rect
              x={x}
              y="160"
              width="42"
              height="32"
              rx="6"
              fill={isMatched ? 'var(--ok-soft)' : isActive ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
              stroke={isMatched ? 'var(--ok)' : isActive ? 'var(--warn)' : 'var(--border-strong)'}
              strokeWidth="1.4"
            />
            <text x={x + 21} y="180" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {ch}
            </text>
          </g>
        );
      })}

      {/* Right callout box */}
      <rect x="594" y="50" width="220" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="608" y="72" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Why Rewinding i Is Wasteful
      </text>
      <text x="608" y="94" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        P[0..4] = &quot;ababa&quot;
      </text>
      <text x="608" y="112" fontSize="9.3" fill="var(--text-secondary)">
        Longest proper border is &quot;aba&quot;
      </text>
      <text x="608" y="128" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        pi[4] = 3 ==&gt; align P[0..2]
      </text>
      <text x="608" y="150" fontSize="9.3" fill="var(--text-secondary)">
        Compare T[5]=&apos;x&apos; vs P[3]=&apos;b&apos;
      </text>
      <text x="608" y="172" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        i stays at 5 (zero rewinds!)
      </text>

      <text x="420" y="213" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Every mismatch shifts the pattern forward by (j - pi[j-1]) &gt;= 1, keeping T[i] strictly advancing.
      </text>
    </svg>
  );
}

function ZBoxAndAhoCorasickSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Z-Algorithm Longest Common Prefix (LCP) box reuse on the left and Aho-Corasick multi-pattern Trie failure and output links on the right"
    >
      <defs>
        <marker id="algo07-zac-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
        <marker id="algo07-zac-fail" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo07-zac-out" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Z-box */}
      <rect x="12" y="8" width="398" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Z-Algorithm: Longest Common Prefix (LCP) Box [L, R]
      </text>

      <rect x="28" y="48" width="112" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="84" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        S[0 .. R-L]
      </text>
      <rect x="190" y="48" width="198" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="289" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        S[L .. k .. R] (Z-box)
      </text>

      <line x1="84" y1="86" x2="84" y2="118" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="289" y1="86" x2="289" y2="118" stroke="var(--accent)" strokeWidth="1.5" />

      <rect x="34" y="122" width="100" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="84" y="142" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        idx k&apos; = k - L
      </text>

      <rect x="180" y="122" width="210" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" />
      <text x="285" y="142" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        Z[k] &gt;= min(R - k + 1, Z[k&apos;])
      </text>

      <rect x="28" y="170" width="364" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="189" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Concatenate S = P + &quot;$&quot; + T  ==&gt;  Z[i] == |P| marks match
      </text>
      <text x="40" y="205" fontSize="9.4" fill="var(--text-muted)">
        Right boundary R never moves backward: O(|P| + |T|) total work.
      </text>

      {/* Right: Aho-Corasick */}
      <rect x="424" y="8" width="404" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="438" y="30" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Aho–Corasick Trie: fail(u) &amp; out(u) Links
      </text>

      {/* Edges */}
      <line x1="510" y1="112" x2="578" y2="78" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#algo07-zac-arr)" />
      <line x1="646" y1="78" x2="710" y2="78" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#algo07-zac-arr)" />
      <line x1="510" y1="128" x2="578" y2="162" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#algo07-zac-arr)" />
      <line x1="646" y1="162" x2="710" y2="162" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#algo07-zac-arr)" />
      <line x1="744" y1="98" x2="744" y2="142" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#algo07-zac-fail)" />

      {/* Nodes */}
      {[
        { lbl: 'root', x: 478, y: 120, w: 64, tone: 'accent' },
        { lbl: 'sh', x: 612, y: 78, w: 64, tone: 'normal' },
        { lbl: 'she*', x: 744, y: 78, w: 70, tone: 'ok' },
        { lbl: 'h', x: 612, y: 162, w: 64, tone: 'normal' },
        { lbl: 'he*', x: 744, y: 162, w: 70, tone: 'ok' },
      ].map((n) => (
        <g key={n.lbl}>
          <rect
            x={n.x - n.w / 2}
            y={n.y - 17}
            width={n.w}
            height="34"
            rx="7"
            fill={n.tone === 'ok' ? 'var(--ok-soft)' : n.tone === 'accent' ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={n.tone === 'ok' ? 'var(--ok)' : n.tone === 'accent' ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1.5"
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}

      <rect x="658" y="111" width="80" height="17" rx="4" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1" />
      <text x="698" y="123" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        fail &amp; out
      </text>

      <rect x="438" y="188" width="376" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="626" y="206" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        BFS computes fail(u); compressed out(u) avoids O(k) fail walks
      </text>
    </svg>
  );
}

function SuffixArrayTableSvg() {
  const rows = [
    { rank: 0, sa: 6, lcp: 0, suf: '$' },
    { rank: 1, sa: 5, lcp: 0, suf: 'a$' },
    { rank: 2, sa: 3, lcp: 1, suf: 'ana$' },
    { rank: 3, sa: 1, lcp: 3, suf: 'anana$' },
    { rank: 4, sa: 0, lcp: 0, suf: 'banana$' },
    { rank: 5, sa: 4, lcp: 0, suf: 'na$' },
    { rank: 6, sa: 2, lcp: 2, suf: 'nana$' },
  ];
  return (
    <svg
      viewBox="0 0 840 238"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Suffix Array (SA) and Longest Common Prefix (LCP) table for banana$ showing lexicographically sorted suffixes and Inverse Suffix Array (ISA) mapping"
    >
      <rect x="10" y="8" width="820" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Suffix Array (SA) + Longest Common Prefix (LCP) Table for S = &quot;banana$&quot; (n = 7)
      </text>
      <text x="814" y="30" textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        4n bytes (vs. ~20n Suffix Tree)
      </text>

      {/* Table Header */}
      <rect x="26" y="44" width="440" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="58" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        rank i
      </text>
      <text x="128" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        SA[i]
      </text>
      <text x="206" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        LCP[i]
      </text>
      <text x="348" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        S[SA[i] .. n-1]
      </text>

      {rows.map((r, idx) => {
        const y = 72 + idx * 21;
        const hl = r.lcp === 3;
        return (
          <g key={r.rank}>
            <rect
              x="26"
              y={y}
              width="440"
              height="19"
              rx="4"
              fill={hl ? 'var(--ok-soft)' : 'transparent'}
              stroke={hl ? 'var(--ok)' : 'transparent'}
            />
            <text x="58" y={y + 13} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {r.rank}
            </text>
            <text x="128" y={y + 13} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {r.sa}
            </text>
            <text x="206" y={y + 13} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={hl ? 'var(--ok)' : 'var(--text-secondary)'}>
              {r.lcp}
            </text>
            <text x="278" y={y + 13} fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
              {r.suf}
            </text>
          </g>
        );
      })}

      {/* Right Summary */}
      <rect x="488" y="44" width="326" height="170" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="504" y="66" fontSize="11" fontWeight="700" fill="var(--text)">
        Core Array Invariants
      </text>
      <text x="504" y="88" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        SA[i] = start offset of i-th suffix
      </text>
      <text x="504" y="108" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        ISA[SA[i]] = i  (Inverse Suffix Array)
      </text>
      <text x="504" y="128" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        LCP[i] = lcp(SA[i-1], SA[i])
      </text>
      <text x="504" y="152" fontSize="9.2" fill="var(--text-secondary)">
        Distinct substrings = n(n+1)/2 - Sum(LCP[i])
      </text>
      <text x="504" y="172" fontSize="9.2" fill="var(--text-secondary)">
        Repeated &quot;ana&quot;: SA[2]=3, SA[3]=1, LCP[3]=3
      </text>
      <text x="504" y="196" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Binary search P: O(m log n) -&gt; O(m + log n)
      </text>
    </svg>
  );
}

function FstSharedSuffixSvg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Finite-State Transducer (FST) merging shared prefixes and shared suffixes for keys mon, thurs, tues with edge outputs summed along paths"
    >
      <defs>
        <marker id="algo07-fst-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo07-fst-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Minimal Acyclic Finite-State Transducer (FST): Prefix + Suffix Sharing with Edge Outputs
      </text>
      <text x="814" y="30" textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        {`{"mon": 1, "thurs": 5, "tues": 7}`}
      </text>

      {/* Connectors */}
      <line x1="120" y1="106" x2="226" y2="72" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo07-fst-arr)" />
      <line x1="120" y1="128" x2="226" y2="162" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo07-fst-arr)" />
      <line x1="304" y1="72" x2="670" y2="112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#algo07-fst-ok)" />
      <line x1="304" y1="152" x2="430" y2="128" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo07-fst-arr)" />
      <line x1="304" y1="174" x2="430" y2="188" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo07-fst-arr)" />
      <line x1="518" y1="126" x2="670" y2="120" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#algo07-fst-ok)" />
      <line x1="518" y1="186" x2="670" y2="132" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#algo07-fst-ok)" />

      {/* Edge labels clear of boxes */}
      {[
        { x: 168, y: 70, txt: 'm/1', tone: 'accent' },
        { x: 168, y: 166, txt: 't/5', tone: 'accent' },
        { x: 486, y: 74, txt: 'on/0', tone: 'ok' },
        { x: 368, y: 124, txt: 'hur/0', tone: 'accent' },
        { x: 368, y: 196, txt: 'ue/2', tone: 'accent' },
        { x: 598, y: 108, txt: 's/0', tone: 'ok' },
        { x: 598, y: 174, txt: 's/0 (shared!)', tone: 'ok' },
      ].map((p) => (
        <g key={p.txt}>
          <rect x={p.x - 36} y={p.y - 9} width="72" height="17" rx="4" fill="var(--bg-subtle)" stroke={`var(--${p.tone})`} strokeWidth="1" />
          <text x={p.x} y={p.y + 3} textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${p.tone})`}>
            {p.txt}
          </text>
        </g>
      ))}

      {/* States */}
      {[
        { lbl: 'q0', sub: 'start', x: 82, y: 118, w: 72, tone: 'accent' },
        { lbl: 'q1', sub: 'prefix m', x: 266, y: 72, w: 76, tone: 'normal' },
        { lbl: 'q2', sub: 'prefix t', x: 266, y: 162, w: 76, tone: 'normal' },
        { lbl: 'q3', sub: 'thur', x: 474, y: 124, w: 84, tone: 'normal' },
        { lbl: 'q4', sub: 'tue', x: 474, y: 186, w: 84, tone: 'normal' },
        { lbl: 'qf', sub: 'accept', x: 716, y: 120, w: 88, tone: 'ok' },
      ].map((n) => (
        <g key={n.lbl}>
          <rect
            x={n.x - n.w / 2}
            y={n.y - 20}
            width={n.w}
            height="40"
            rx="8"
            fill={n.tone === 'ok' ? 'var(--ok-soft)' : n.tone === 'accent' ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={n.tone === 'ok' ? 'var(--ok)' : n.tone === 'accent' ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1.6"
          />
          <text x={n.x} y={n.y - 1} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
          <text x={n.x} y={n.y + 13} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {n.sub}
          </text>
        </g>
      ))}

      <text x="420" y="210" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Path sum: &quot;tues&quot; = 5 (t) + 2 (ue) + 0 (s) = 7; shared final state qf merges &quot;s/0&quot; tail across suffixes.
      </text>
    </svg>
  );
}

export const stringMatchingAndSuffixIndexingTopic: Topic = {
  id: 'string-matching-and-suffix-indexing',
  number: '8.1',
  title: 'Linear Pattern Matching, Automata & Suffix Indexing',
  summary:
    'Eliminate quadratic string backtracking with Knuth–Morris–Pratt (KMP) prefix borders, Z-boxes, Aho–Corasick multi-pattern automata, linear-time SA-IS Suffix Arrays, Kasai LCP, and minimal Finite-State Transducers.',
  status: 'ready',
  sections: [
    {
      id: 'kmp-z-aho-corasick',
      number: '8.1.1',
      title: 'Exact Linear Pattern Matching: KMP, Z-Algorithm & Aho–Corasick',
      depth: 'concept',
      summary:
        'Prove O(n + m) single-pass matching via longest proper borders (pi), Longest Common Prefix (LCP) Z-boxes, and Breadth-First Search (BFS) failure links.',
      prerequisites: ['Chapter 2 (algo-01-amortized: Amortized Potential Method)'],
      terms: ['Prefix Function (pi)', 'Z-Algorithm', 'Aho–Corasick Automaton'],
      slides: [
        {
          id: 'naive-mismatch-to-kmp-prefix',
          title: 'From Naive O(n·m) Backtracking to KMP Prefix Function (π)',
          subtitle: 'Knuth–Morris–Pratt (KMP) border reuse eliminates text pointer backtracking',
          tag: 'Concept · Single-Pattern',
          fragments: 2,
          takeaway:
            'By storing the longest proper prefix-suffix (border) length pi[j-1], KMP advances text index i monotonically in <= 2n character comparisons.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <KmpPrefixBorderSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Prefix Function π[q] Definition</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For pattern <MathFormula tex="P[0..m-1]" />, <MathFormula tex="\pi[q]" /> is the length of the
                      longest <em>proper</em> prefix of <MathFormula tex="P[0..q]" /> that is also a suffix of{' '}
                      <MathFormula tex="P[0..q]" />. A mismatch at <MathFormula tex="P[j]" /> jumps to{' '}
                      <MathFormula tex="j' = \pi[j - 1]" />, preserving every matched suffix byte.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Amortized Potential Proof (Φ = j)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Text index <MathFormula tex="i" /> increments once per character (<MathFormula tex="n" /> times),
                      raising <MathFormula tex="j" /> by at most 1 each time. Every{' '}
                      <code>while</code> fallback strictly decreases <MathFormula tex="j \ge 0" />, bounding total
                      mismatch transitions by <MathFormula tex="n" /> for <MathFormula tex="O(n + m)" /> worst-case
                      time.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Naive brute-force resets <MathFormula tex="i" /> back to <MathFormula tex="i - j + 1" /> on mismatch,
                degrading to <MathFormula tex="\Theta(n \cdot m)" /> on adversarial inputs like{' '}
                <code>T = &quot;aaaa...ab&quot;</code> and <code>P = &quot;aaab&quot;</code>. KMP recognizes that the
                matched window <MathFormula tex="T[i-j .. i-1]" /> already equals <MathFormula tex="P[0 .. j-1]" />, so
                only proper borders of <MathFormula tex="P[0 .. j-1]" /> can possibly align at{' '}
                <MathFormula tex="i" />.
              </p>
              <Callout kind="invariant" title="Streaming Ring-Buffer Compatibility">
                Because text pointer <MathFormula tex="i" /> never decrements, KMP scans arbitrary network streams or
                multi-gigabyte files using only <MathFormula tex="O(m)" /> pattern memory—zero text buffering needed.
              </Callout>
            </>
          ),
          terms: ['Prefix Function (pi)'],
          references: [
            {
              label: 'Fast Pattern Matching in Strings',
              authors: 'Knuth, D. E., Morris, J. H., & Pratt, V. R.',
              venue: 'SIAM Journal on Computing, 6(2), pp. 323–350',
              year: 1977,
            },
          ],
        },
        {
          id: 'kmp-code-and-state-trace',
          title: 'KMP Failure-Loop Mechanics & Implementation',
          subtitle: 'Self-matching computes π in O(m), then the identical transition loop scans T in O(n)',
          tag: 'Mechanism · Code Walkthrough',
          fragments: 0,
          takeaway:
            'KMP preprocessing matches P against itself to populate pi[0..m-1], then runs the exact same fallback loop over T[0..n-1].',
          visual: (
            <CodeWalkthrough
              title="KMP Prefix Function & Streaming Matcher"
              filename="kmp_match.c"
              language="c"
              code={`void build_pi(const char *p, int m, int *pi) {
    pi[0] = 0;
    for (int i = 1, j = 0; i < m; i++) {
        while (j > 0 && p[i] != p[j])
            j = pi[j - 1];
        if (p[i] == p[j])
            j++;
        pi[i] = j;
    }
}

int kmp_count(const char *t, int n, const char *p, int m, const int *pi) {
    int hits = 0;
    for (int i = 0, j = 0; i < n; i++) {
        while (j > 0 && t[i] != p[j])
            j = pi[j - 1];
        if (t[i] == p[j])
            j++;
        if (j == m) {
            hits++;
            j = pi[j - 1];
        }
    }
    return hits;
}`}
              steps={[
                {
                  title: 'Initialize Border Length j = 0',
                  lines: [2, 3],
                  tag: 'Base Case',
                  explanation:
                    'A 1-character prefix P[0..0] has no non-empty proper prefix, so pi[0] is always 0. We advance i from 1 to m - 1.',
                },
                {
                  title: 'Walk Down Border Chain on Mismatch',
                  lines: [4, 5],
                  tag: 'Phi = j--',
                  explanation:
                    'If p[i] != p[j], the second-longest border of P[0..i-1] is pi[j - 1]. Repeating j = pi[j - 1] enumerates all candidate borders in decreasing length.',
                },
                {
                  title: 'Extend Border & Record pi[i]',
                  lines: [6, 7, 8],
                  tag: 'O(m) total',
                  explanation:
                    'If p[i] matches p[j], border length extends by 1. Storing pi[i] = j prepares the exact fallback target for future indices.',
                },
                {
                  title: 'Stream Text & Emit Overlapping Matches',
                  lines: [14, 15, 16, 17, 18, 19, 20, 21, 22],
                  tag: 'O(n) scan',
                  explanation:
                    'Upon reaching j == m, we record a hit and jump j = pi[j - 1] so overlapping matches (such as "ana" inside "banana") are never missed.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the subtle symmetry: <code>build_pi</code> is literally KMP running <code>P</code> against{' '}
                <code>P</code> starting at <code>i = 1</code> so a prefix never matches itself trivially.
              </p>
              <Callout kind="production" title="Automaton Optimization (pi_strong)">
                If <code>P[j] == P[pi[j - 1]]</code>, falling back to <code>pi[j - 1]</code> is guaranteed to mismatch
                the same text character again! Precomputing strong failure links skips chained mismatches in{' '}
                <MathFormula tex="O(1)" /> when memory allows a <code>|Sigma| x m</code> transition table.
              </Callout>
            </>
          ),
          terms: ['Prefix Function (pi)'],
          references: [
            {
              label: 'Fast Pattern Matching in Strings',
              authors: 'Knuth, D. E., Morris, J. H., & Pratt, V. R.',
              venue: 'SIAM Journal on Computing, 6(2), pp. 323–350',
              year: 1977,
            },
          ],
        },
        {
          id: 'z-algorithm-and-aho-corasick',
          title: 'Z-Algorithm Linear Boxes & Aho–Corasick Multi-Pattern Automata',
          subtitle:
            'Longest Common Prefix (LCP) Z-boxes and Breadth-First Search (BFS) Trie failure links for simultaneous k-pattern scan',
          tag: 'Concept · Multi-Pattern',
          fragments: 2,
          takeaway:
            'Z-boxes reuse prior prefix comparisons via [L, R] rightward monotonicity, while Aho–Corasick turns k patterns into one O(n + Sum|P_i| + z) streaming automaton.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ZBoxAndAhoCorasickSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Z-Algorithm: Z[i] = LCP(S, S[i..])</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Maintaining the rightmost matched interval <MathFormula tex="[L, R]" /> where{' '}
                      <MathFormula tex="S[L..R] = S[0..R-L]" /> lets index <MathFormula tex="k \le R" /> initialize{' '}
                      <MathFormula tex="Z[k] = \min(R - k + 1, Z[k - L])" /> in <MathFormula tex="O(1)" />. Only
                      extensions past <MathFormula tex="R" /> advance <MathFormula tex="R" /> strictly rightward.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Aho–Corasick Fail &amp; Output Links
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Building a Trie over <MathFormula tex="k" /> patterns, Breadth-First Search (BFS) wires{' '}
                      <code>fail(u)</code> to the longest proper suffix present in the Trie, and compressed dictionary
                      suffix links <code>out(u)</code> jump directly to matching ancestors—reporting all{' '}
                      <MathFormula tex="z" /> hits in <MathFormula tex="O(n + \sum |P_i| + z)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Running KMP separately <MathFormula tex="k" /> times costs <MathFormula tex="O(k \cdot n)" />.
                Aho–Corasick merges all <MathFormula tex="k" /> patterns into a single Deterministic Finite Automaton
                (DFA)-like transition graph so scanning text takes time independent of <MathFormula tex="k" /> (aside
                from emitted match count <MathFormula tex="z" />).
              </p>
              <Callout kind="production" title="Intrusion Detection & Multi-Literal Prefilters">
                Network intrusion scanners (such as Snort), Data Loss Prevention (DLP) filters, and{' '}
                <code>ripgrep</code>&apos;s Teddy multi-literal prefilter rely on Aho–Corasick to match thousands of
                signatures in a single cache-sequential pass over incoming buffers.
              </Callout>
            </>
          ),
          terms: ['Z-Algorithm', 'Aho–Corasick Automaton'],
          references: [
            {
              label: 'Efficient String Matching: An Aid to Bibliographic Search',
              authors: 'Aho, A. V., & Corasick, M. J.',
              venue: 'Communications of the ACM (CACM), 18(6), pp. 333–340',
              year: 1975,
            },
            {
              label: 'Algorithms on Strings, Trees, and Sequences',
              authors: 'Gusfield, D.',
              venue: 'Cambridge University Press',
              year: 1997,
            },
          ],
        },
        {
          id: 'check-kmp-z-aho-corasick',
          title: 'Diagnostic Check: KMP Potential & Aho–Corasick Output Compression',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.1.1',
          takeaway:
            'KMP bounds mismatch jumps via potential Phi = j, and Aho–Corasick uses compressed dictionary suffix links out(u) so reporting matches costs O(1) per match rather than O(max |P_i|) per text character.',
          visual: (
            <CheckQuestion
              scenario="An Aho–Corasick scanner loads 5,000 dictionary words (max length 64) and scans a 10 MB log stream where most states match no dictionary suffix."
              prompt="Why must the scanner store compressed dictionary-suffix links out(u) separately from fail(u)?"
              options={[
                {
                  id: 'a',
                  label: 'Because fail(u) can cycle back to u on repeated characters',
                  detail: 'Compressed links break self-loops in the failure graph.',
                },
                {
                  id: 'b',
                  label: 'To jump straight to accepting suffixes without O(|P|) walks',
                  detail: 'Otherwise scanning each byte could walk up to 64 non-accepting nodes.',
                },
                {
                  id: 'c',
                  label: 'Because Breadth-First Search builds fail(u) in reverse order',
                  detail: 'Compressed links reverse trie depth for suffix emission.',
                },
                {
                  id: 'd',
                  label: 'To allow text index i to backtrack across overlapping words',
                  detail: 'Overlapping patterns require re-reading prior log bytes.',
                },
              ]}
              correctId="b"
              explanation="Even after precomputing DFA transitions delta(u, c) in O(1) per byte, a state u might have a shorter pattern as a suffix 20 failure hops up. Walking the entire fail(u) chain at every byte would degrade scanning to O(n * max|P|). Precomputing out(u) = fail(u) if fail(u) is terminal else out(fail(u)) skips non-accepting nodes in O(1) per emitted match."
            />
          ),
          notes: (
            <>
              <p>
                Every non-trivial string automaton pays close attention to the difference between{' '}
                <em>per-character</em> work and <em>per-match</em> output work. With <code>out(u)</code> compressed,
                total scan time is strictly <MathFormula tex="O(n + \sum |P_i| + z)" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'suffix-arrays-sais-fst',
      number: '8.1.2',
      title: 'Suffix Arrays (SA-IS), Kasai LCP & Finite-State Transducers',
      depth: 'mechanism',
      summary:
        'Replace pointer-heavy Suffix Trees with 4n-byte Suffix Arrays built in O(n) via Induced Sorting (SA-IS), recover LCP in O(n) via Kasai, and pack static maps into minimal Finite-State Transducers (FST).',
      prerequisites: ['Section 8.1.1 (Prefix & LCP Concepts)'],
      terms: ['Suffix Array (SA)', 'SA-IS', 'Kasai LCP', 'Finite-State Transducer (FST)'],
      slides: [
        {
          id: 'suffix-array-vs-suffix-tree-memory',
          title: 'Suffix Arrays (SA) vs. Suffix Trees: Cache-Friendly Lexicographic Indexing',
          subtitle: 'Sorted suffix start offsets cut memory from ~20n bytes to 4n bytes with O(m + log n) search',
          tag: 'Mechanism · Full-Text Index',
          fragments: 2,
          takeaway:
            'A Suffix Array stores a single permutation SA[0..n-1] of suffix offsets in contiguous memory, matching Suffix Tree search power at ~5x lower RAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SuffixArrayTableSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Pointer Chasing vs. Contiguous SA</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Ukkonen&apos;s Suffix Tree builds in <MathFormula tex="O(n)" />, but child maps and suffix-link
                      pointers consume <MathFormula tex="\approx 20n" /> bytes and thrash L2/L3 caches. A{' '}
                      <strong>Suffix Array (SA)</strong> holds only sorted 32-bit start indices (<MathFormula tex="4n" />{' '}
                      bytes for <MathFormula tex="n < 2^{32}" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Accelerating Query Search to O(m + log n)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every occurrence of pattern <MathFormula tex="P" /> starts a contiguous range{' '}
                      <MathFormula tex="[l, r]" /> in <MathFormula tex="SA" />. Plain binary search compares up to{' '}
                      <MathFormula tex="m" /> chars per step (<MathFormula tex="O(m \log n)" />), while tracking{' '}
                      <code>LCP</code> with range endpoints cuts comparisons to <MathFormula tex="O(m + \log n)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how appending a unique sentinel <code>$</code> strictly smaller than every alphabet character
                guarantees no suffix is a prefix of another, creating a strict total order over all{' '}
                <MathFormula tex="n" /> suffixes.
              </p>
              <Callout kind="production" title="Bioinformatics & Full-Text Search">
                Genomic aligners (such as Burrows–Wheeler Transform / FM-index pipelines) and code-search engines derive
                directly from Suffix Arrays, because the Burrows–Wheeler Transform (BWT) satisfies{' '}
                <code>BWT[i] = S[SA[i] - 1]</code>.
              </Callout>
            </>
          ),
          terms: ['Suffix Array (SA)'],
          references: [
            {
              label: 'Suffix Arrays: A New Method for On-Line String Searches',
              authors: 'Manber, U., & Myers, G.',
              venue: 'SIAM Journal on Computing, 22(5), pp. 935–948',
              year: 1993,
            },
          ],
        },
        {
          id: 'sa-is-and-kasai-lcp',
          title: 'Linear-Time SA-IS Construction & Kasai O(n) LCP Recovery',
          subtitle:
            'Suffix Array Induced Sorting (SA-IS) classifies S/L suffixes and Kasai bounds Longest Common Prefix (LCP) drops at 1 per step',
          tag: 'Mechanism · O(n) Construction',
          fragments: 0,
          takeaway:
            'SA-IS sorts only Leftmost S-type (LMS) suffixes recursively and induces all remaining positions in linear sweeps, while Kasai recovers LCP in O(n) via h >= h - 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.75rem 0.9rem', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  SA-IS 3-Pass Induced Sorting (Nong–Zhang–Chan, 2009)
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Classify each suffix <MathFormula tex="i" /> from right to left as{' '}
                  <strong>S-type</strong> (<MathFormula tex="S[i..] < S[i+1..]" />) or <strong>L-type</strong> (
                  <MathFormula tex="S[i..] > S[i+1..]" />). Suffixes where <MathFormula tex="i" /> is S-type and{' '}
                  <MathFormula tex="i - 1" /> is L-type are <strong>Leftmost S-type (LMS)</strong> (at most{' '}
                  <MathFormula tex="n/2" /> positions). Bucket-place LMS tails, sweep L-types left-to-right, sweep
                  S-types right-to-left, and recurse on reduced LMS ranks—achieving <MathFormula tex="T(n) = T(n/2) + O(n) = O(n)" />.
                </p>
              </div>
              <Derivation
                title="Kasai's Algorithm: Why Computing All n LCP Values Takes O(n) Total Time"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Process suffixes in text order i = 0, 1, ..., n - 1 via ISA[i]',
                    tex: 'r = \\text{ISA}[i], \\quad j = \\text{SA}[r - 1], \\quad \\text{LCP}[r] = \\text{lcp}(S[i..], S[j..])',
                    note: 'Instead of computing LCP in sorted SA rank order, Kasai iterates in original string order i = 0..n-1.',
                  },
                  {
                    label: 'Key Monotonicity Lemma: dropping first char loses at most 1',
                    tex: '\\text{lcp}(S[i..], S[j..]) = h > 0 \\implies \\text{lcp}(S[i+1..], S[j+1..]) = h - 1',
                    note: 'Since S[i+1..] >= S[j+1..] in lexicographic order, the neighbor directly above SA[ISA[i+1]] must share at least h - 1 chars with S[i+1..]!',
                  },
                  {
                    label: 'Lower bound on next step height h',
                    tex: '\\text{LCP}[\\text{ISA}[i+1]] \\ge \\max(0, h - 1)',
                    note: 'When advancing from i to i + 1, we initialize h = max(0, h - 1) and never re-compare the first h - 1 characters.',
                  },
                  {
                    label: 'Amortized Potential Argument: total extensions <= 2n',
                    tex: '\\Delta h \\ge -1 \\;\\text{per step},\\; h \\le n \\implies \\text{total increments} \\le 2n \\implies O(n)',
                    note: 'Because h decreases by at most 1 at each of n iterations and never exceeds n, the inner comparison while-loop executes at most 2n times total.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Before 2009, linear-time suffix array algorithms like Karkkainen–Sanders (DC3) had high constant factors
                and memory overhead. SA-IS achieves both <MathFormula tex="O(n)" /> worst-case bounds and tiny working
                memory—powering production implementations like <code>libdivsufsort</code> and Rust&apos;s{' '}
                <code>suffix</code> crates.
              </p>
              <Callout kind="invariant" title="Why Induced Sorting Works">
                Within any first-character bucket, all L-type suffixes precede all S-type suffixes (because an L-type
                suffix steps down to a smaller suffix, whereas an S-type steps up). Placing sorted LMS suffixes at the
                tails of their buckets triggers a single cascading forward pass for L-types and backward pass for S-types.
              </Callout>
            </>
          ),
          terms: ['SA-IS', 'Kasai LCP'],
          references: [
            {
              label: 'Linear Suffix Array Construction by Almost Pure Induced-Sorting',
              authors: 'Nong, G., Zhang, S., & Chan, W. H.',
              venue: 'IEEE Data Compression Conference (DCC), pp. 193–202',
              year: 2009,
            },
            {
              label: 'Linear-Time Longest-Common-Prefix Computation in Suffix Arrays and Its Applications',
              authors: 'Kasai, T., Lee, G., Arimura, H., Arikawa, S., & Park, K.',
              venue: 'Combinatorial Pattern Matching (CPM), LNCS 2089, pp. 181–192',
              year: 2001,
            },
          ],
        },
        {
          id: 'fst-compressed-dictionaries',
          title: 'Finite-State Transducers (FST): Minimal Acyclic Maps in Search Indexes',
          subtitle:
            'Merging both common prefixes AND shared suffixes into a Deterministic Acyclic Finite-State Automaton (DAFSA)',
          tag: 'Mechanism · Compressed Dictionaries',
          fragments: 2,
          takeaway:
            'Unlike a Trie that only shares prefixes, a minimal FST shares both prefixes and suffixes while pushing integer outputs onto edges, slashing term-dictionary memory by 10x–30x.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FstSharedSuffixSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Deterministic Acyclic Minimalism</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Given sorted <code>(key, value)</code> pairs, incremental minimization hashes each finalized state&apos;s
                      transition signature (next states + edge outputs) in a small LRU registry, merging identical
                      suffix sub-DAGs on the fly in <MathFormula tex="O(\sum |k_i|)" /> build time.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Edge-Output Algebra &amp; Zero-Copy Mmap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When two keys share a prefix, their longest common output prefix is pushed as high toward{' '}
                      <code>q0</code> as possible, while the residual difference stays on diverging edges. Apache Lucene
                      and Rust&apos;s <code>fst</code> crate serialize nodes into packed byte arrays walked straight
                      from <code>mmap</code> pages.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In inverted search indexes with 100M+ unique terms, storing term strings in a hash table or B-tree costs
                gigabytes of heap RAM. An FST acts as a static, ordered key-value map supporting exact lookup, prefix
                range scans, and Levenshtein fuzzy automaton intersection—directly in compressed memory!
              </p>
              <Callout kind="production" title="Apache Lucene BlockTree & Rust fst">
                Apache Lucene stores block-tree term index prefixes in FSTs so only a tiny fraction of the term
                dictionary sits resident in RAM while still locating any postings list offset in <MathFormula tex="O(|key|)" />.
              </Callout>
            </>
          ),
          terms: ['Finite-State Transducer (FST)'],
          references: [
            {
              label: 'Direct Construction of Minimal Acyclic Subsequential Transducers',
              authors: 'Mihov, S., & Maurel, D.',
              venue: 'Implementation and Application of Automata (CIAA), LNCS 2088, pp. 217–229',
              year: 2001,
            },
            {
              label: 'Incremental Construction of Minimal Acyclic Finite-State Automata',
              authors: 'Daciuk, J., Mihov, S., Watson, B. W., & Watson, R. E.',
              venue: 'Computational Linguistics, 26(1), pp. 3–16',
              year: 2000,
            },
          ],
        },
        {
          id: 'check-suffix-arrays-and-fst',
          title: 'Diagnostic Check: Kasai LCP Invariant & FST Minimization',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 8.1.2',
          takeaway:
            'Kasai avoids O(n^2) LCP recomputation by guaranteeing LCP[ISA[i+1]] >= max(0, h - 1), and FSTs require sorted input keys to finalize and deduplicate suffix states in a single streaming pass.',
          visual: (
            <CheckQuestion
              scenario="Suppose Kasai's algorithm has just found that suffix S[i..] and its lexicographic predecessor S[j..] in SA share h = 12 leading characters (so LCP[ISA[i]] = 12)."
              prompt="At the next iteration for suffix S[i+1..], what is the tightest guaranteed lower bound on LCP[ISA[i+1]] before any new character comparisons?"
              options={[
                {
                  id: 'a',
                  label: '0, because S[i+1..] jumps to an unrelated bucket in SA',
                  detail: 'Removing S[i] invalidates all prior prefix matches.',
                },
                {
                  id: 'b',
                  label: '12, because dropping S[i] leaves the suffix prefix intact',
                  detail: 'Suffix length decreases only at the trailing sentinel.',
                },
                {
                  id: 'c',
                  label: '11 (h - 1), because S[j+1..] precedes S[i+1..] with 11 shared chars',
                  detail: 'Any suffix between them in SA must also share at least 11 chars.',
                },
                {
                  id: 'd',
                  label: '6 (h / 2), because LMS halving preserves half the prefix',
                  detail: 'Induced sorting compresses matched prefixes by a factor of two.',
                },
              ]}
              correctId="c"
              explanation="Because S[j..] < S[i..] and they agree on their first h = 12 characters, stripping the identical first character leaves S[j+1..] < S[i+1..] sharing at least h - 1 = 11 characters. Since SA is sorted, the immediate predecessor SA[ISA[i+1] - 1] sits between S[j+1..] and S[i+1..], so it must also share >= 11 leading characters with S[i+1..]."
            />
          ),
          notes: (
            <>
              <p>
                This single-step drop bound (<MathFormula tex="h \leftarrow \max(0, h - 1)" />) is the heart of
                Kasai&apos;s <MathFormula tex="O(n)" /> proof—mirroring the exact same amortized potential structure
                we saw in KMP (<MathFormula tex="\Phi = j" />) and Z-algorithm (<MathFormula tex="R" />).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
