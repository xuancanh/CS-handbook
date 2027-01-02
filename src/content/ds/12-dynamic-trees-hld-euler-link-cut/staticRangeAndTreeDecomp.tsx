import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function TreeFlatteningSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="DFS entry tin and exit tout flattening mapping subtree(1) onto contiguous array slice [2..6]"
    >
      <rect x="12" y="8" width="376" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        A. Rooted Tree With DFS [tin, tout]
      </text>
      <text x="26" y="45" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Increment timer on node entry; tout[u] = max tin in subtree(u)
      </text>

      {/* Tree edges */}
      <line x1="196" y1="74" x2="128" y2="118" stroke="var(--accent)" strokeWidth="2" />
      <line x1="196" y1="74" x2="292" y2="118" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="128" y1="118" x2="84" y2="162" stroke="var(--accent)" strokeWidth="2" />
      <line x1="128" y1="118" x2="178" y2="162" stroke="var(--accent)" strokeWidth="2" />
      <line x1="84" y1="162" x2="54" y2="198" stroke="var(--accent)" strokeWidth="2" />
      <line x1="84" y1="162" x2="116" y2="198" stroke="var(--accent)" strokeWidth="2" />

      {/* Highlight dashed box around subtree(1) */}
      <rect x="30" y="96" width="174" height="114" rx="8" fill="none" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 3" />

      {[
        { id: '0', x: 196, y: 74, label: '1..7', tone: 'neutral' },
        { id: '1', x: 128, y: 118, label: '2..6', tone: 'accent' },
        { id: '2', x: 292, y: 118, label: '7..7', tone: 'neutral' },
        { id: '3', x: 84, y: 162, label: '3..5', tone: 'accent' },
        { id: '4', x: 178, y: 162, label: '6..6', tone: 'accent' },
        { id: '5', x: 54, y: 198, label: '4..4', tone: 'ok' },
        { id: '6', x: 116, y: 198, label: '5..5', tone: 'ok' },
      ].map((n) => {
        const fill =
          n.tone === 'ok' ? 'var(--ok-soft)' : n.tone === 'accent' ? 'var(--accent-soft)' : 'var(--bg-subtle)';
        const stroke =
          n.tone === 'ok' ? 'var(--ok)' : n.tone === 'accent' ? 'var(--accent)' : 'var(--border-strong)';
        const txt = n.tone === 'ok' ? 'var(--ok)' : n.tone === 'accent' ? 'var(--accent)' : 'var(--text)';
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="13" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={txt}>
              {n.id}
            </text>
            <text x={n.x + 17} y={n.y + 3} fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {n.label}
            </text>
          </g>
        );
      })}

      {/* Right Panel: Flattened Array */}
      <rect x="404" y="8" width="404" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="418" y="29" fontSize="11" fontWeight="700" fill="var(--accent)">
        B. Flattened Array Flat[1..7] (Contiguous Subtrees)
      </text>
      <text x="418" y="45" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Subtree(1) = slice [tin[1]..tout[1]] = indices 2..6 in O(1) bounds!
      </text>

      {[
        { idx: 1, node: '0', sub: false },
        { idx: 2, node: '1', sub: true },
        { idx: 3, node: '3', sub: true },
        { idx: 4, node: '5', sub: true },
        { idx: 5, node: '6', sub: true },
        { idx: 6, node: '4', sub: true },
        { idx: 7, node: '2', sub: false },
      ].map((c, i) => {
        const x = 424 + i * 52;
        return (
          <g key={c.idx}>
            <text x={x + 22} y="75" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              t={c.idx}
            </text>
            <rect
              x={x}
              y="82"
              width="44"
              height="34"
              rx="5"
              fill={c.sub ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={c.sub ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth="1.5"
            />
            <text
              x={x + 22}
              y="103"
              textAnchor="middle"
              fontSize="10.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={c.sub ? 'var(--accent)' : 'var(--text)'}
            >
              u={c.node}
            </text>
          </g>
        );
      })}

      {/* Bracket for subtree(1) */}
      <line x1="476" y1="126" x2="736" y2="126" stroke="var(--accent)" strokeWidth="2" />
      <line x1="476" y1="120" x2="476" y2="132" stroke="var(--accent)" strokeWidth="2" />
      <line x1="736" y1="120" x2="736" y2="132" stroke="var(--accent)" strokeWidth="2" />
      <text x="606" y="143" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        subtree(1) = Flat[2..6] -&gt; Fenwick / Segment Tree range query!
      </text>

      <rect x="424" y="160" width="364" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="606" y="178" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ancestor O(1): u is ancestor of v iff tin[u] &lt;= tin[v] &amp;&amp; tout[v] &lt;= tout[u]
      </text>
      <text x="606" y="195" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Path sum(root -&gt; v) via +val[tin[v]], -val[tout[v]+1] difference Fenwick!
      </text>
    </svg>
  );
}

function MosAndSqrtSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Square-root block decomposition and Mo offline algorithm zig-zag pointer traversal"
    >
      <rect x="12" y="8" width="390" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        A. Sqrt Decomposition (N = 9, Block B = 3)
      </text>
      <text x="26" y="45" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Query [1..7]: partial tail [1..2] + full Block 1 + partial [6..7]
      </text>

      {[0, 1, 2].map((b) => {
        const bx = 28 + b * 120;
        const isFull = b === 1;
        return (
          <g key={`blk-${b}`}>
            <rect
              x={bx}
              y="62"
              width="112"
              height="68"
              rx="6"
              fill={isFull ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isFull ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth="1.5"
            />
            <text
              x={bx + 56}
              y="79"
              textAnchor="middle"
              fontSize="8.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isFull ? 'var(--ok)' : 'var(--text-muted)'}
            >
              Block {b} {isFull ? '(FULL)' : '(Partial)'}
            </text>
            {[0, 1, 2].map((off) => {
              const idx = b * 3 + off;
              const active = idx >= 1 && idx <= 7;
              return (
                <g key={idx}>
                  <rect
                    x={bx + 8 + off * 33}
                    y="88"
                    width="28"
                    height="26"
                    rx="4"
                    fill={active ? (isFull ? 'var(--ok-soft)' : 'var(--accent-soft)') : 'var(--bg-elevated)'}
                    stroke={active ? (isFull ? 'var(--ok)' : 'var(--accent)') : 'var(--border)'}
                    strokeWidth="1.2"
                  />
                  <text
                    x={bx + 22 + off * 33}
                    y="105"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={active ? 'var(--text)' : 'var(--text-faint)'}
                  >
                    {idx}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      <text x="206" y="156" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        At most 2(B - 1) partial steps + N/B full blocks = O(sqrt(N))
      </text>
      <text x="206" y="176" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Zero recursion, tiny L1-friendly array blk[N/B]; handles lazy block rebuilds
      </text>

      {/* Right Panel: Mo's Offline Zig-Zag */}
      <rect x="418" y="8" width="390" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="432" y="29" fontSize="11" fontWeight="700" fill="var(--accent)">
        B. Mo&apos;s Offline Sort: (l / B, parity ? -r : r)
      </text>
      <text x="432" y="45" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Maintain sliding [curL..curR] with O(1) add(i) / remove(i)
      </text>

      <rect x="434" y="64" width="166" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="517" y="82" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Even L-Block (0, 2, ...): r -&gt;
      </text>
      <text x="517" y="102" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        r sweeps ascending left-to-right
      </text>

      <rect x="616" y="64" width="176" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="704" y="82" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Odd L-Block (1, 3, ...): &lt;- r
      </text>
      <text x="704" y="102" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        r sweeps descending (zig-zag!)
      </text>

      <line x1="517" y1="126" x2="704" y2="126" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 3" />
      <rect x="434" y="140" width="358" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="613" y="160" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Total r travel: (N/B)*N = O(N sqrt(Q)) | Total l travel: Q*B
      </text>
      <text x="613" y="179" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Pick B = N / sqrt(Q) -&gt; O(N sqrt(Q)) for distinct count, mode &amp; subtree Mo!
      </text>
    </svg>
  );
}

function HldChainsSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Heavy-Light Decomposition partitioning edges into heavy chains and light edges mapped onto contiguous Segment Tree positions"
    >
      <rect x="12" y="8" width="376" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--text)">
        A. Heavy Edges (Solid) &amp; Light Edges (Dashed)
      </text>
      <text x="26" y="45" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        heavy[u] = argmax sz[v]; any path crosses &lt;= floor(log2 N) dashed edges
      </text>

      {/* Heavy path 0-1-3-5 */}
      <line x1="186" y1="74" x2="122" y2="114" stroke="var(--accent)" strokeWidth="3" />
      <line x1="122" y1="114" x2="84" y2="156" stroke="var(--accent)" strokeWidth="3" />
      <line x1="84" y1="156" x2="54" y2="198" stroke="var(--accent)" strokeWidth="3" />

      {/* Light edges */}
      <line x1="186" y1="74" x2="278" y2="114" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="122" y1="114" x2="178" y2="156" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="84" y1="156" x2="122" y2="198" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" />

      {[
        { id: '0', x: 186, y: 74, info: 'sz=7, hd=0', heavy: true },
        { id: '1', x: 122, y: 114, info: 'sz=5, hd=0', heavy: true },
        { id: '2', x: 278, y: 114, info: 'sz=1, hd=2', heavy: false },
        { id: '3', x: 84, y: 156, info: 'sz=3, hd=0', heavy: true },
        { id: '4', x: 178, y: 156, info: 'sz=1, hd=4', heavy: false },
        { id: '5', x: 54, y: 198, info: 'sz=1, hd=0', heavy: true },
        { id: '6', x: 122, y: 198, info: 'sz=1, hd=6', heavy: false },
      ].map((n) => (
        <g key={n.id}>
          <circle
            cx={n.x}
            cy={n.y}
            r="13"
            fill={n.heavy ? 'var(--accent-soft)' : 'var(--warn-soft)'}
            stroke={n.heavy ? 'var(--accent)' : 'var(--warn)'}
            strokeWidth="1.6"
          />
          <text
            x={n.x}
            y={n.y + 3.5}
            textAnchor="middle"
            fontSize="9.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.heavy ? 'var(--accent)' : 'var(--warn)'}
          >
            {n.id}
          </text>
          <text x={n.x + 17} y={n.y + 3} fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {n.info}
          </text>
        </g>
      ))}

      {/* Right Panel: Contiguous DFS2 Segment Layout */}
      <rect x="404" y="8" width="404" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="418" y="29" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. DFS2 Order (heavy[u] First) -&gt; Segment Tree Array
      </text>
      <text x="418" y="45" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Every heavy chain sits in a contiguous slice [pos[head[u]] .. pos[u]]
      </text>

      {[
        { p: 0, u: '0', hd: 0, heavy: true },
        { p: 1, u: '1', hd: 0, heavy: true },
        { p: 2, u: '3', hd: 0, heavy: true },
        { p: 3, u: '5', hd: 0, heavy: true },
        { p: 4, u: '6', hd: 6, heavy: false },
        { p: 5, u: '4', hd: 4, heavy: false },
        { p: 6, u: '2', hd: 2, heavy: false },
      ].map((c, i) => {
        const x = 424 + i * 52;
        return (
          <g key={c.p}>
            <text x={x + 22} y="75" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              pos={c.p}
            </text>
            <rect
              x={x}
              y="82"
              width="44"
              height="34"
              rx="5"
              fill={c.heavy ? 'var(--accent-soft)' : 'var(--warn-soft)'}
              stroke={c.heavy ? 'var(--accent)' : 'var(--warn)'}
              strokeWidth="1.5"
            />
            <text
              x={x + 22}
              y="103"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={c.heavy ? 'var(--accent)' : 'var(--warn)'}
            >
              u={c.u}
            </text>
          </g>
        );
      })}

      <rect x="424" y="128" width="200" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="524" y="142" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Heavy Chain 0: pos[0..3]
      </text>

      <rect x="424" y="162" width="364" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="606" y="180" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        path_query(u, v): while (head[u] != head[v]) climb deeper head[u]!
      </text>
      <text x="606" y="196" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        &lt;= log2(N) SegTree queries = O(log^2 N) | Subtree(u) = [pos[u], pos[u] + sz[u] - 1]
      </text>
    </svg>
  );
}

export const staticRangeAndTreeDecompTopic: Topic = {
  id: 'static-range-and-hld',
  number: '10.1',
  title: 'Static Range Queries, Tree Flattening & Heavy-Light Decomposition',
  summary:
    'Rooted tree DFS flattening (tin/tout), O(1) Sparse Table RMQ, Binary Lifting LCA & k-th ancestor, Sqrt Decomposition & Mo offline sorting, Four-Russians O(n)/O(1) RMQ-LCA reduction, and Heavy-Light Decomposition (HLD) via the Light-Edge Lemma.',
  status: 'ready',
  sections: [
    {
      id: 'tree-flattening-static-toolkit',
      number: '10.1.1',
      title: 'Rooted Tree Flattening (tin/tout), Binary Lifting & Static Range Toolkit',
      depth: 'concept',
      summary:
        'Mapping subtrees onto contiguous array slices via DFS timestamps, answering O(1) static idempotent RMQ via Sparse Tables, O(log n) Binary Lifting LCA, and O((n+q)sqrt(n)) offline range queries via Sqrt Decomposition and Mo’s Algorithm.',
      prerequisites: [
        'Ch 8 (ds-10-heaps-tries-graphs): DFS traversal & rooted trees',
        'Ch 9 (ds-04-heaps-ranges): Fenwick, Segment Trees & Sparse Tables',
      ],
      terms: [
        'Euler Entry/Exit (tin/tout)',
        'Sparse Table',
        'Binary Lifting',
        'Lowest Common Ancestor (LCA)',
        'Sqrt Decomposition',
        "Mo's Offline Algorithm",
      ],
      slides: [
        {
          id: 'tree-flattening-intuition',
          title: 'Rooted Tree Flattening: Mapping Subtrees to Contiguous Arrays',
          subtitle:
            'DFS entry/exit timestamps (tin/tout) turn irregular pointer-chasing trees into flat arrays for Fenwick & Segment Trees',
          tag: 'Concept · Tree Linearization',
          fragments: 2,
          takeaway:
            'Recording DFS entry tin[u] and exit tout[u] assigns every subtree(u) a contiguous array slice [tin[u], tout[u]], turning dynamic subtree updates into 1D Fenwick/Segment queries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'var(--bg-subtle)',
                  padding: '0.55rem 0.75rem',
                }}
              >
                <div className="panel-box-title" style={{ color: 'var(--text)', textTransform: 'none' }}>
                  Why Flatten a Tree? (Everyday Hierarchy Problem &amp; Tiny Trace)
                </div>
                <p style={{ margin: '0 0 0.3rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  Imagine an org chart or filesystem where you repeatedly ask for the total salary
                  of an entire department subtree or the max permission weight on a path between two
                  employees. Walking pointers every time costs <MathFormula tex="O(n)" /> per query.
                  Instead, run one depth-first search (DFS) with a shared counter{' '}
                  <code>timer</code>: stamp <code>tin[u]</code> the moment you <em>enter</em> node{' '}
                  <code>u</code>, visit all children, and record <code>tout[u]</code> as the last
                  timestamp seen before you <em>leave</em> <code>u</code>.
                </p>
                <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-muted)', lineHeight: 1.42 }}>
                  <strong>Trace on Panel A:</strong> enter <code>0</code> (<code>tin=1</code>) →
                  enter <code>1</code> (<code>2</code>) → enter <code>3</code> (<code>3</code>) →
                  leaf <code>5</code> (<code>4..4</code>) → leaf <code>6</code> (<code>5..5</code>)
                  → exit <code>3</code> (<code>tout=5</code>) → leaf <code>4</code> (
                  <code>6..6</code>) → exit <code>1</code> (<code>tout=6</code>) → leaf{' '}
                  <code>2</code> (<code>7..7</code>) → exit <code>0</code> (<code>tout=7</code>).
                  Every descendant of <code>1</code> now sits side-by-side at{' '}
                  <code>Flat[2..6]</code>!
                </p>
              </div>
              <TreeFlatteningSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Static vs. Dynamic Tree/Array Queries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If values never mutate, precomputed power-of-two lookup tables (Sparse Tables
                      &amp; Binary Lifting) answer queries with zero writes. When weights mutate,
                      flattening onto <code>Flat[tin..tout]</code> unlocks{' '}
                      <MathFormula tex="O(\log n)" /> updates and range queries via a{' '}
                      <strong>Fenwick Tree</strong> (compact prefix-sum array using low-bit jumps)
                      or <strong>Segment Tree</strong> (binary tree caching range aggregates).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Two Flattening Variants: Subtree vs. Path
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Preorder Subtree Tour (length <MathFormula tex="n" />):</strong>{' '}
                      <code>subtree(u) = [tin[u], tout[u]]</code>.{' '}
                      <strong>Entry+Exit (+val / -val, length <MathFormula tex="2n" />):</strong>{' '}
                      prefix sum <code>[1..tin[v]]</code> equals the root-to-<code>v</code> path sum
                      because exited subtrees cancel out!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of DFS timestamps as putting every department in an org chart onto one long
                bookshelf. Because depth-first search finishes an entire subtree before moving to a
                sibling, all nodes inside <code>subtree(1)</code> occupy the single unbroken slice{' '}
                <code>[2..6]</code> in Panel B. That lets you test whether <code>u</code> is an
                ancestor of <code>v</code> in constant time simply by checking whether{' '}
                <code>v</code>&apos;s interval sits completely inside <code>u</code>&apos;s interval.
              </p>
              <p>
                Notice also the two ways to advance the clock. For subtree aggregates like total
                headcount or budget, increment <code>timer</code> only on node entry and set{' '}
                <code>tout[u]</code> to the highest entry time reached inside <code>u</code>, so the
                flat array stays length <MathFormula tex="n" />. For root-to-node path sums, advance{' '}
                <code>timer</code> on both entry and exit (length <MathFormula tex="2n" />) and
                place <code>+val[u]</code> at entry and <code>-val[u]</code> at exit—any branch you
                already left cancels itself out before reaching <code>v</code>.
              </p>
              <Callout kind="invariant" title="No Recursion Stack Overflow in Production">
                Trees with <MathFormula tex="n = 10^6" /> skewed nodes exhaust an 8 MiB OS thread
                stack under naive recursive DFS. Production graph engines run an explicit{' '}
                <code>std::vector</code> iterative DFS stack to assign <code>tin/tout</code> safely.
              </Callout>
            </>
          ),
        },
        {
          id: 'sparse-table-binary-lifting',
          title: 'Static Toolkit I: Sparse Table (O(1) RMQ) & Binary Lifting (LCA)',
          subtitle:
            'Power-of-two jump tables st[k][i] and up[v][k] answer static range-min, k-th ancestor, and LCA in O(1) to O(log n) without pointer chasing',
          tag: 'Mechanism · Static Precomputation',
          fragments: 1,
          takeaway:
            'Binary Lifting stores up[v][k] = 2^k-th ancestor of v in O(n log n) space, answering k-th ancestor and LCA(u, v) in O(log n) via bit decomposition and depth equalization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Static Range RMQ & Binary Lifting LCA (C)"
                filename="static_toolkit.c"
                language="c"
                code={`// 1. Sparse Table: O(n log n) build, O(1) idempotent RMQ on [l, r]
int rmq(int l, int r) {
    int k = 31 - __builtin_clz(r - l + 1);
    return min(st[k][l], st[k][r - (1 << k) + 1]);
}

// 2. Binary Lifting build: up[v][k] = 2^k-th ancestor of v
for (int k = 1; k < LOG; k++)
    for (int v = 0; v < n; v++)
        up[v][k] = up[up[v][k - 1]][k - 1];

// 3. k-th ancestor & LCA(u, v) in O(log n)
int lca(int u, int v) {
    if (tin[u] <= tin[v] && tout[v] <= tout[u]) return u;
    if (tin[v] <= tin[u] && tout[u] <= tout[v]) return v;
    for (int k = LOG - 1; k >= 0; k--)
        if (!(tin[up[u][k]] <= tin[v] && tout[v] <= tout[up[u][k]]))
            u = up[u][k];
    return up[u][0];
}`}
                steps={[
                  {
                    title: 'O(1) Sparse Table Query via Hardware CLZ',
                    lines: [2, 3, 4, 5],
                    tag: 'O(1) RMQ',
                    explanation:
                      '31 - __builtin_clz(len) returns floor(log2(len)) in 1 CPU cycle (LZCNT/BSR). Two overlapping 2^k blocks [l .. l+2^k-1] and [r-2^k+1 .. r] cover [l..r] exactly for idempotent ops (min, max, gcd, bitwise AND/OR).',
                  },
                  {
                    title: 'Doubling DP for up[v][k]',
                    lines: [8, 9, 10],
                    tag: 'O(n log n)',
                    explanation:
                      'A 2^k jump equals two 2^(k-1) jumps: up[v][k] = up[up[v][k-1]][k-1]. Store up[k][v] row-major in cache-heavy loops so k-level fills stream sequentially.',
                  },
                  {
                    title: 'Ancestor Short-Circuit + Binary Lift LCA',
                    lines: [13, 14, 15, 16, 17, 18, 19],
                    tag: 'O(log n) LCA',
                    explanation:
                      'Using tin/tout O(1) ancestor check avoids a separate depth-equalization loop: lift u as high as possible while up[u][k] is NOT an ancestor of v; its immediate parent up[u][0] is LCA(u, v).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Root Guard Invariant in Binary Lifting">
                  Set <code>up[root][k] = root</code> (self-loop at root) and test{' '}
                  <code>is_anc(u, v)</code> before lifting! Because <code>root</code> is an
                  ancestor of every node <code>v</code>, the <code>!is_anc(up[u][k], v)</code>{' '}
                  condition never overshoots past the root.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Both halves of this slide reuse the same doubling trick: precompute answers for
                powers of two, then combine them in constant or logarithmic time. A{' '}
                <strong>Sparse Table</strong> stores <code>st[k][i]</code> as the minimum over the{' '}
                <MathFormula tex="2^k" />-element window starting at <code>i</code>. Because{' '}
                <code>min(x, x) = x</code> (<em>idempotence</em>), overlapping windows do not
                distort the answer, so two reads cover any range <code>[l, r]</code> in{' '}
                <MathFormula tex="O(1)" />.
              </p>
              <p>
                <strong>Binary Lifting</strong> applies that doubling idea to trees. Entry{' '}
                <code>up[v][k]</code> stores the <MathFormula tex="2^k" />-th ancestor of{' '}
                <code>v</code>, built from two <MathFormula tex="2^{k-1}" /> jumps. For{' '}
                <code>lca(u, v)</code>, check the <code>tin/tout</code> ancestor test first;
                otherwise lift <code>u</code> from the largest bit down whenever{' '}
                <code>up[u][k]</code> is not yet an ancestor of <code>v</code>, returning{' '}
                <code>up[u][0]</code>. Add a parallel <code>agg[k][v]</code> table for static
                path-max queries without HLD.
              </p>
            </>
          ),
        },
        {
          id: 'sqrt-decomp-and-mo',
          title: "Static Toolkit II: Sqrt Decomposition & Mo's Offline Algorithm",
          subtitle:
            'When queries are non-idempotent and non-associative (distinct counts, mode, median), block size B ≈ sqrt(n) trades O(1) online latency for simple O((n+q)sqrt(n)) offline sweeps',
          tag: 'Mechanism · Offline & Block Algorithms',
          fragments: 1,
          takeaway:
            "Mo's Algorithm sorts offline queries by (l / B, parity ? -r : r) so an incremental sliding window [curL, curR] moves at most O((n+q)sqrt(n)) times total.",
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MosAndSqrtSvg />
              <Fragment index={1}>
                <CheckQuestion
                  scenario="You have N = 100,000 static array elements and Q = 100,000 offline queries asking for the number of DISTINCT values inside each range [l_i, r_i]."
                  prompt="Why does Mo's Algorithm with Hilbert/zig-zag block sorting succeed here whereas a standard Sparse Table fails?"
                  options={[
                    {
                      id: 'a',
                      label: 'Sparse Tables only work on trees, whereas Mo works on flat arrays',
                      detail: 'Sparse Tables cannot operate on 1D arrays.',
                    },
                    {
                      id: 'b',
                      label: 'Distinct count is non-idempotent (overlapping blocks double-count), while Mo maintains freq[x] via O(1) add/remove across sorted blocks in O((n+q)sqrt(n))',
                      detail: 'Block sorting bounds right-pointer sweeps per L-block to O(n) and left-pointer jitter per query to O(sqrt(n)).',
                    },
                    {
                      id: 'c',
                      label: 'Mo sorts queries by right endpoint r only, giving O(n log n) total pointer moves',
                      detail: 'Sorting strictly by r leaves l jumping O(n) per query.',
                    },
                    {
                      id: 'd',
                      label: 'Distinct count requires Link-Cut Trees even when the array is static',
                      detail: 'Static arrays need dynamic forest rotations.',
                    },
                  ]}
                  correctId="b"
                  explanation="Distinct-element count cannot be combined from overlapping Sparse Table blocks (nor easily from two Segment Tree child counts without persistent/offline sweeping). Mo's Algorithm exploits O(1) add(x)/remove(x) frequency table updates; sorting queries by (l/B, zig-zag r) limits curR to ~N/B sweeps of length N and curL to O(B) per query—minimized at B ≈ N / sqrt(Q)."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A Sparse Table breaks down the moment overlapping blocks double-count elements, as
                happens with distinct counts, modes, or frequency histograms. When all queries are
                known upfront (<em>offline</em>), Mo&apos;s Algorithm sidesteps algebra altogether.
                Imagine maintaining one sliding window <code>[curL, curR]</code> over the array,
                updating a tiny frequency counter as elements enter or leave in{' '}
                <MathFormula tex="O(1)" /> time.
              </p>
              <p>
                If you answered queries in arrival order, both pointers would thrash across the
                entire array. Grouping queries into blocks of width{' '}
                <MathFormula tex="B \approx N / \sqrt{Q}" /> by left endpoint <code>l</code>—and
                sorting right endpoint <code>r</code> ascending on even blocks and descending on odd
                blocks (the zig-zag pattern in Panel B)—keeps total right-pointer sweeps at{' '}
                <MathFormula tex="O((N/B) \cdot N)" /> and left-pointer jitter at{' '}
                <MathFormula tex="O(Q \cdot B)" />, balancing to{' '}
                <MathFormula tex="O((N+Q)\sqrt{N})" />. Even better, flatten a rooted tree with{' '}
                <code>tin/tout</code> first and run Mo&apos;s directly on{' '}
                <code>[tin[u], tout[u]]</code> for offline subtree distinct-color queries. In
                production code, ordering queries along a 2D Hilbert curve often beats fixed
                square-root buckets by improving L2 cache locality automatically.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'light-edge-lemma-and-hld',
      number: '10.1.2',
      title: 'Formal Theory: Light-Edge Lemma, Four-Russians LCA & Heavy-Light Decomposition',
      depth: 'mechanism',
      summary:
        'Proof of the <= floor(log2 n) Light-Edge Depth Lemma, Bender-Farach-Colton Four-Russians +/-1 RMQ-LCA O(n)/O(1) reduction, and two-DFS Heavy-Light Decomposition (HLD) onto a Segment/Fenwick Tree.',
      prerequisites: ['Section 10.1.1 (tin/tout flattening & Binary Lifting)'],
      terms: [
        'Light-Edge Lemma',
        'Heavy-Light Decomposition (HLD)',
        'Four-Russians Method',
        '+/-1 RMQ-LCA Reduction',
        'Heavy Chain',
      ],
      slides: [
        {
          id: 'light-edge-and-four-russians',
          title: 'Light-Edge Logarithmic Lemma & Four-Russians RMQ-LCA Reduction',
          subtitle:
            'Two foundational theorems: why heavy-light paths cross O(log n) chains, and how +/-1 Euler depth blocks compress static LCA to O(n) space and O(1) time',
          tag: 'Theory · Formal Proofs',
          fragments: 1,
          takeaway:
            'Crossing a light edge at least doubles subtree size (<= floor(log2 n) light hops), while partitioning a +/-1 Euler depth array into b = (1/2)log2(n) blocks yields O(n) build and O(1) LCA.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Light-Edge Depth Lemma & Four-Russians ±1 RMQ-LCA Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Heavy vs. Light Child Partition',
                    tex: '\\text{heavy}(u) = \\arg\\max_{v \\in \\text{children}(u)} \\text{sz}[v], \\qquad \\text{light edge } (u, v) \\implies \\text{sz}[v] \\le \\frac{\\text{sz}[u]}{2}',
                    note: 'If a child v is NOT the heavy child of u, then at least one sibling w has sz[w] >= sz[v], so sz[u] >= 1 + sz[v] + sz[w] > 2 * sz[v].',
                  },
                  {
                    label: '2. Light-Edge Logarithmic Depth Lemma',
                    tex: '\\text{sz}[u_k] \\ge 2^k \\cdot \\text{sz}[u_0] \\ge 2^k \\implies k_{\\text{light}} \\le \\lfloor \\log_2 n \\rfloor',
                    note: 'Climbing from any node v to the root crosses k light edges, each at least doubling subtree size—so at most floor(log2 n) light edges (and <= floor(log2 n) + 1 heavy chains) exist on any path!',
                  },
                  {
                    label: '3. Euler +/-1 RMQ Reduction (Bender & Farach-Colton 2000)',
                    tex: '\\text{LCA}(u, v) = \\arg\\min_{t \\in [\\text{first}[u],\\, \\text{first}[v]]} \\text{depth}[E[t]], \\quad |\\text{depth}[E[t+1]] - \\text{depth}[E[t]]| = 1',
                    note: 'The 2n-1 full Euler tour depth array changes by exactly +1 or -1 at every step, enabling sub-block bitmask normalization.',
                  },
                  {
                    label: '4. Four-Russians O(n) Space & O(1) Query Compression',
                    tex: 'b = \\frac{1}{2}\\log_2 n \\implies \\frac{2n}{b} \\log_2\\!\\left(\\frac{2n}{b}\\right) = O(n), \\quad 2^{b-1} = \\sqrt{n}\\text{ block tables}',
                    note: 'Macro Sparse Table over n/b block minima takes O(n) space; each normalized micro-block of length b has only sqrt(n) possible +/-1 bitmasks, precomputed in O(sqrt(n) * b^2) = o(n) time!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Bender–Farach-Colton (2000) Theoretical Milestone">
                  While Harel &amp; Tarjan (1984) first proved <MathFormula tex="O(n)" /> build /{' '}
                  <MathFormula tex="O(1)" /> LCA using complex bit-packing, Bender &amp;
                  Farach-Colton simplified it into the clean <strong>Euler tour + ±1 RMQ</strong>{' '}
                  reduction above—later extended to arbitrary (non-±1) static arrays via Cartesian
                  Tree isomorphism!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four derivation steps in two pairs. Steps 1 and 2 give the
                logarithmic promise behind Heavy-Light Decomposition: whenever you leave a
                node&apos;s largest (<em>heavy</em>) child and step across a <em>light</em> edge to
                a smaller child, the subtree size at least halves—or, climbing upward, at least
                doubles. Since subtree size starts at 1 and cannot exceed <MathFormula tex="n" />,
                you can double at most <MathFormula tex="\lfloor \log_2 n \rfloor" /> times along
                any root-to-leaf path.
              </p>
              <p>
                Steps 3 and 4 explain how static LCA reaches optimal <MathFormula tex="O(n)" />{' '}
                space and <MathFormula tex="O(1)" /> query time. Because consecutive entries in a
                full Euler tour always step to a parent or a child, adjacent depths differ by
                exactly +1 or -1. Splitting that depth array into tiny micro-blocks of length{' '}
                <MathFormula tex="b = \frac{1}{2}\log_2 n" /> leaves only{' '}
                <MathFormula tex="2^{b-1} = \sqrt{n}" /> distinct relative shapes, so one tiny
                shared lookup table resolves every in-block minimum while a shrunken Sparse Table
                handles block boundaries in linear memory. In real-world systems, a plain{' '}
                <MathFormula tex="O(n \log n)" /> Sparse Table is simpler and faster up to roughly
                10 million nodes; Four-Russians compression matters when strict linear RAM is a hard
                budget.
              </p>
            </>
          ),
          references: [
            {
              label: 'The LCA Problem Revisited',
              authors: 'Michael A. Bender, Martin Farach-Colton',
              venue: 'LATIN 2000, LNCS 1776, pp. 88–94',
              year: 2000,
              note: 'Proves O(n)-space, O(1)-query LCA via Euler tour +/-1 RMQ and Four-Russians blocks.',
            },
          ],
        },
        {
          id: 'hld-construction-and-trace',
          title: 'Heavy-Light Decomposition (HLD): Two-DFS Contiguous Chain Mapping',
          subtitle:
            'Visiting heavy[u] first in DFS2 forces every heavy path into a contiguous interval [pos[head[u]], pos[u]] inside a standard Fenwick or Segment Tree',
          tag: 'Mechanism · Path + Subtree Queries',
          fragments: 1,
          takeaway:
            'HLD decomposes any static-topology tree into <= floor(log2 n) + 1 contiguous heavy chains, supporting O(log^2 n) path updates/queries and O(log n) subtree queries on one flat Segment Tree.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <HldChainsSvg />
              <Fragment index={1}>
                <StateTrace
                  title="HLD path_query(u=6, v=2) Step-by-Step Chain Climb"
                  columns={['Variable', 'State', 'Transition']}
                  steps={[
                    {
                      label: 'Init',
                      status: 'normal',
                      summary: 'Start with u=6 (head=6, depth[6]=3) and v=2 (head=2, depth[2]=1).',
                      state: {
                        'u / head[u]': '6 / 6 (pos=4, d_hd=3)',
                        'v / head[v]': '2 / 2 (pos=6, d_hd=1)',
                        'SegTree calls': 'none',
                      },
                    },
                    {
                      label: 'Climb u=6',
                      status: 'normal',
                      summary: 'depth[head[6]]=3 > depth[head[2]]=1 -> query seg[pos[6]..pos[6]] = seg[4..4], jump u = parent[6] = 3.',
                      state: {
                        'u / head[u]': '3 / 0 (pos=2, d_hd=0)',
                        'v / head[v]': '2 / 2 (pos=6, d_hd=1)',
                        'SegTree calls': 'query(4, 4)',
                      },
                    },
                    {
                      label: 'Climb v=2',
                      status: 'normal',
                      summary: 'Now depth[head[2]]=1 > depth[head[3]]=0 -> query seg[pos[2]..pos[2]] = seg[6..6], jump v = parent[2] = 0.',
                      state: {
                        'u / head[u]': '3 / 0 (pos=2, d_hd=0)',
                        'v / head[v]': '0 / 0 (pos=0, d_hd=0)',
                        'SegTree calls': 'query(4,4), query(6,6)',
                      },
                    },
                    {
                      label: 'Same Head',
                      status: 'ok',
                      summary: 'head[u] == head[v] == 0! Ensure pos[v] <= pos[u], then query final contiguous slice seg[0..2].',
                      state: {
                        'u / head[u]': '3 / 0 (pos=2)',
                        'v / head[v]': '0 / 0 (pos=0)',
                        'SegTree calls': 'query(4,4), query(6,6), query(0,2)',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Panels A and B show HLD&apos;s key ordering trick. DFS1 computes subtree sizes and
                picks each node&apos;s largest child as <code>heavy[u]</code>. DFS2 always visits{' '}
                <code>heavy[u]</code> <em>first</em>, placing spine <code>0-1-3-5</code> into
                contiguous Segment Tree slots <code>pos[0..3]</code> while keeping every subtree
                contiguous at <code>[pos[u], pos[u] + sz[u] - 1]</code>.
              </p>
              <p>
                Trace <code>path_query(u=6, v=2)</code> above: while <code>head[u] != head[v]</code>,
                always climb the <em>deeper chain head</em> so you never overshoot the LCA. Node{' '}
                <code>6</code> queries <code>seg[4..4]</code> and jumps to <code>3</code>; node{' '}
                <code>2</code> queries <code>seg[6..6]</code> and jumps to <code>0</code>. Now both
                share head <code>0</code>, so one final slice <code>seg[0..2]</code> finishes the
                query. For edge-weighted trees, store each edge on its deeper endpoint and finish
                with <code>[pos[lca] + 1 .. pos[deeper]]</code> to skip the edge above the LCA.
              </p>
            </>
          ),
        },
        {
          id: 'check-hld-invariant',
          title: 'Diagnostic Check: HLD DFS2 Ordering & Chain-Hop Bound',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 10.1.2',
          fragments: 0,
          takeaway:
            'Visiting heavy[u] first during DFS2 guarantees contiguous Segment Tree slices per chain, while the Light-Edge Lemma caps chain jumps at <= floor(log2 n) + 1.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements Heavy-Light Decomposition on a static 1,000,000-node tree to support dynamic path-max updates and path-max queries, but accidentally recurses on children in adjacency-list order during DFS2 instead of recursing on heavy[u] first."
              prompt="What breaks immediately if heavy[u] is NOT visited first in DFS2, and what is the maximum number of heavy chains a valid HLD path query can ever cross for N = 1,000,000?"
              options={[
                {
                  id: 'a',
                  label: 'Heavy chains break into scattered pos[] indices (so seg[pos[head]..pos[u]] includes unrelated subtrees); valid HLD crosses <= 20 light edges (<= 21 chains)',
                  detail: 'Only visiting heavy[u] immediately after u forces contiguous pos[] values along the entire heavy spine.',
                },
                {
                  id: 'b',
                  label: 'Subtree queries [pos[u], pos[u] + sz[u] - 1] become invalid, while heavy chains stay contiguous; max chains is 1,000',
                  detail: 'Subtree contiguity holds under any DFS order, whereas chain contiguity requires heavy-first order.',
                },
                {
                  id: 'c',
                  label: 'Nothing breaks functionally, but memory jumps from O(N) to O(N log N); max chains is 40',
                  detail: 'HLD always uses O(N) space regardless of DFS order.',
                },
                {
                  id: 'd',
                  label: 'Light edges disappear completely so every root-to-leaf path fits in 1 chain of length 20',
                  detail: 'Skewed binary or branching trees still have light edges.',
                },
              ]}
              correctId="a"
              explanation="Every DFS order preserves subtree contiguity [pos[u], pos[u] + sz[u] - 1], but ONLY visiting heavy[u] first in DFS2 places pos[u], pos[heavy[u]], pos[heavy[heavy[u]]], ... at consecutive indices! Without that, querying [pos[head[u]]..pos[u]] touches nodes from off-path light subtrees. With valid HLD on N = 10^6, floor(log2(10^6)) = 19, so any path crosses at most 19 light edges (at most 20 chains per side, <= 21 total)."
            />
          ),
          notes: (
            <p>
              This bug is notoriously sneaky because subtree queries continue passing every test
              regardless of child visitation order—the DFS interval invariant still holds! What
              silently breaks is heavy-chain contiguity: recursing into a light branch before{' '}
              <code>heavy[u]</code> injects unrelated nodes straight into the middle of{' '}
              <code>[pos[head[u]]..pos[u]]</code>. Keeping one quick unit-test assertion that{' '}
              <code>pos[heavy[u]] == pos[u] + 1</code> for every non-leaf node catches DFS2
              ordering mistakes before they ever reach production.
            </p>
          ),
        },
      ],
    },
  ],
};
