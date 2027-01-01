import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { WorkStealingDequeLab } from './labs/WorkStealingDequeLab';

function CentralizedVsDequeSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Centralized mutex runqueue causing RFO cache-line contention across all cores versus per-worker Chase-Lev work-stealing deques keeping common-case push and pop local in L1"
    >
      <defs>
        <marker id="ws-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ws-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ws-arr-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Centralized Queue */}
      <rect x="12" y="10" width="388" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Centralized Mutex / Global Queue (Contention Collapse)
      </text>

      <rect x="96" y="46" width="220" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="206" y="65" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Global RunQ + Mutex Lock
      </text>
      <text x="206" y="81" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 hot 64 B cache line (RFO storm!)
      </text>

      {['Core 0', 'Core 1', 'Core 2', 'Core 3'].map((c, idx) => (
        <g key={c} transform={`translate(${26 + idx * 92}, 130)`}>
          <rect x="0" y="0" width="80" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="40" y="21" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {c}
          </text>
          <line x1="40" y1="0" x2={180 - idx * 92} y2="-38" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" markerEnd="url(#ws-arr-red)" />
        </g>
      ))}

      <rect x="26" y="174" width="360" height="22" rx="5" fill="var(--danger-soft)" />
      <text x="206" y="189" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        Every push/pop serializes &amp; bounces cache lines (USL β penalty)
      </text>

      {/* Right: Per-Worker Work-Stealing Deques */}
      <rect x="416" y="10" width="412" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="430" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Distributed Per-Worker Deques (M:N Work Stealing)
      </text>

      {[
        { core: 'Worker 0', items: 'T2 · T1 · T0', idle: false },
        { core: 'Worker 1', items: 'T5 · T4', idle: false },
        { core: 'Worker 2', items: '(empty!)', idle: true },
      ].map((w, idx) => (
        <g key={w.core} transform={`translate(${430 + idx * 130}, 48)`}>
          <rect
            x="0"
            y="0"
            width="118"
            height="42"
            rx="6"
            fill={w.idle ? 'var(--purple-soft)' : 'var(--ok-soft)'}
            stroke={w.idle ? 'var(--purple)' : 'var(--ok)'}
          />
          <text x="59" y="17" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={w.idle ? 'var(--purple)' : 'var(--ok)'}>
            {w.core}
          </text>
          <text x="59" y="33" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {w.idle ? 'idle → steals!' : 'L1 local LIFO'}
          </text>

          {/* Deque box */}
          <rect
            x="0"
            y="58"
            width="118"
            height="54"
            rx="6"
            fill="var(--bg-subtle)"
            stroke={w.idle ? 'var(--purple-border)' : 'var(--border-strong)'}
          />
          <text x="59" y="75" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Deque {idx}
          </text>
          <text x="59" y="96" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={w.idle ? 'var(--text-faint)' : 'var(--text)'}>
            {w.items}
          </text>

          {!w.idle && (
            <line x1="59" y1="42" x2="59" y2="56" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#ws-arr-ok)" />
          )}
        </g>
      ))}

      {/* Steal arrow from Worker 2 to Deque 0 top */}
      <path
        d="M 749 90 C 749 148, 489 148, 489 114"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="1.7"
        strokeDasharray="4 3"
        markerEnd="url(#ws-arr-pur)"
      />
      <rect x="554" y="136" width="136" height="16" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="622" y="148" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        rare steal(T0) from top
      </text>

      <rect x="430" y="174" width="384" height="22" rx="5" fill="var(--ok-soft)" />
      <text x="622" y="189" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        99%+ ops hit local L1 deque with 0 locks &amp; 0 cross-core traffic
      </text>
    </svg>
  );
}

function ForkJoinDagSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="A 7-node Fork-Join computational DAG with Work T1 equal to 7 unit tasks, Critical Path Span T_infinity equal to 5, and average parallelism 1.4"
    >
      <defs>
        <marker id="dag-edge" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="dag-crit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: DAG */}
      <rect x="12" y="10" width="494" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Worked 7-Node Fork-Join DAG (Unit-Cost Nodes: 1 step each)
      </text>

      {/* Edges */}
      {/* v0 -> v1 (critical), v0 -> v2 */}
      <line x1="88" y1="112" x2="152" y2="74" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#dag-crit)" />
      <line x1="88" y1="116" x2="152" y2="154" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#dag-edge)" />
      {/* v1 -> v3 (critical), v1 -> v4 */}
      <line x1="210" y1="68" x2="274" y2="54" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#dag-crit)" />
      <line x1="210" y1="74" x2="274" y2="104" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#dag-edge)" />
      {/* v3 -> v5 (critical), v4 -> v5 */}
      <line x1="332" y1="54" x2="394" y2="80" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#dag-crit)" />
      <line x1="332" y1="108" x2="394" y2="90" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#dag-edge)" />
      {/* v5 -> v6 (critical), v2 -> v6 */}
      <line x1="448" y1="98" x2="458" y2="146" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#dag-crit)" />
      <line x1="210" y1="162" x2="424" y2="162" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#dag-edge)" />

      {/* Nodes */}
      {[
        { id: 'v0', label: 'v0 (fork)', x: 34, y: 96, crit: true },
        { id: 'v1', label: 'v1 (fork)', x: 154, y: 52, crit: true },
        { id: 'v2', label: 'v2 (work)', x: 154, y: 144, crit: false },
        { id: 'v3', label: 'v3 (leaf)', x: 276, y: 36, crit: true },
        { id: 'v4', label: 'v4 (leaf)', x: 276, y: 90, crit: false },
        { id: 'v5', label: 'v5 (join)', x: 396, y: 66, crit: true },
        { id: 'v6', label: 'v6 (join)', x: 428, y: 146, crit: true },
      ].map((n) => (
        <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
          <rect
            x="0"
            y="0"
            width="58"
            height="34"
            rx="7"
            fill={n.crit ? 'var(--warn-soft)' : 'var(--accent-soft)'}
            stroke={n.crit ? 'var(--warn)' : 'var(--accent)'}
            strokeWidth={n.crit ? '1.9' : '1.4'}
          />
          <text x="29" y="21" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.label}
          </text>
        </g>
      ))}

      <rect x="26" y="186" width="466" height="22" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="259" y="201" textAnchor="middle" fontSize="9.5" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--warn)">
        Critical Path (Span): v0 → v1 → v3 → v5 → v6 (T_∞ = 5 unit nodes)
      </text>

      {/* Right: Metrics Box */}
      <rect x="520" y="10" width="308" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="536" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Formal DAG Metrics (Blumofe–Leiserson)
      </text>

      <g transform="translate(536, 46)">
        <rect x="0" y="0" width="276" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
        <text x="12" y="18" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          Work T₁ = 7 unit nodes
        </text>
        <text x="12" y="34" fontSize="9.5" fill="var(--text-secondary)">
          Total time on P = 1 core (serial baseline)
        </text>
      </g>

      <g transform="translate(536, 98)">
        <rect x="0" y="0" width="276" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
        <text x="12" y="18" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
          Span T_∞ = 5 steps (longest chain)
        </text>
        <text x="12" y="34" fontSize="9.5" fill="var(--text-secondary)">
          Lower bound even with ∞ cores: T_P ≥ T_∞
        </text>
      </g>

      <g transform="translate(536, 150)">
        <rect x="0" y="0" width="276" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
        <text x="12" y="18" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          Parallelism P̄ = T₁ / T_∞ = 7 / 5 = 1.4
        </text>
        <text x="12" y="34" fontSize="9.5" fill="var(--text-secondary)">
          Max useful speedup; adding P ≫ P̄ cores hits
        </text>
        <text x="12" y="46" fontSize="9.5" fill="var(--text-secondary)">
          the critical-path wall (T_P ≥ 5 steps).
        </text>
      </g>
    </svg>
  );
}

function LifoVsFifoTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Recursive fork-join tree showing Owner descending depth-first LIFO at bottom for cache locality while Thief steals the oldest top subtree FIFO to maximize stolen work"
    >
      <defs>
        <marker id="tree-own" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tree-thf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Recursive Task Tree */}
      <rect x="12" y="10" width="474" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Divide-and-Conquer Tree (e.g., rayon::join / Parallel Quicksort)
      </text>

      {/* Root [0..8) */}
      <rect x="184" y="44" width="128" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="248" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        sort[0..8)
      </text>

      {/* Left [0..4) & Right [4..8) */}
      <line x1="218" y1="74" x2="140" y2="104" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tree-own)" />
      <line x1="278" y1="74" x2="356" y2="104" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#tree-thf)" />

      <rect x="74" y="106" width="124" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="136" y="125" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        sort[0..4) (Owner)
      </text>

      <rect x="296" y="106" width="160" height="32" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="376" y="125" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        sort[4..8) ← STOLEN!
      </text>

      {/* Depth 3 under [0..4) */}
      <line x1="110" y1="136" x2="72" y2="164" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tree-own)" />
      <line x1="160" y1="136" x2="202" y2="164" stroke="var(--text-muted)" strokeWidth="1.4" />

      <rect x="24" y="166" width="102" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="75" y="184" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        [0..2) L1 HOT
      </text>

      <rect x="148" y="166" width="108" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="202" y="184" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [2..4) queued
      </text>

      <text x="376" y="160" textAnchor="middle" fontSize="9.5" fill="var(--purple)" fontWeight="650">
        Thief gets 50% of entire tree
      </text>
      <text x="376" y="176" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        in ONE atomic CAS!
      </text>

      {/* Right: Deque Order */}
      <rect x="500" y="10" width="328" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="514" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Owner Deque State (Top vs. Bottom)
      </text>

      <g transform="translate(514, 48)">
        <rect x="0" y="0" width="300" height="48" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
        <text x="12" y="19" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
          TOP → [4..8) (Oldest / Largest)
        </text>
        <text x="12" y="37" fontSize="9.2" fill="var(--text-secondary)">
          Thief steals FIFO: cold cache anyway → take huge chunk
        </text>
      </g>

      <g transform="translate(514, 104)">
        <rect x="0" y="0" width="300" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="12" y="25" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
          MID · [2..4) (Awaiting owner return)
        </text>
      </g>

      <g transform="translate(514, 154)">
        <rect x="0" y="0" width="300" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="12" y="18" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          BOT → [0..2) (Newest / Cache-Hot)
        </text>
        <text x="12" y="36" fontSize="9.2" fill="var(--text-secondary)">
          Owner pops LIFO: bounds space ≤ P·S₁ &amp; hits L1
        </text>
      </g>
    </svg>
  );
}

function ChaseLevLayoutSvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Chase-Lev deque memory layout isolating top, bottom, and circular array pointer onto separate 64-byte cache lines to eliminate false sharing"
    >
      {/* Cache Line 0: top */}
      <rect x="14" y="14" width="260" height="92" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="28" y="34" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Cache Line 0 (alignas(64))
      </text>
      <rect x="28" y="44" width="232" height="50" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="144" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        atomic&lt;int64_t&gt; top
      </text>
      <text x="144" y="83" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        CAS by Thieves + Owner on last item
      </text>

      {/* Cache Line 1: bottom */}
      <rect x="290" y="14" width="260" height="92" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="304" y="34" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Cache Line 1 (alignas(64))
      </text>
      <rect x="304" y="44" width="232" height="50" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="420" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        atomic&lt;int64_t&gt; bottom
      </text>
      <text x="420" y="83" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Written ONLY by Owner (no CAS!)
      </text>

      {/* Cache Line 2: array ptr */}
      <rect x="566" y="14" width="260" height="92" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="580" y="34" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        Cache Line 2 (alignas(64))
      </text>
      <rect x="580" y="44" width="232" height="50" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="696" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        atomic&lt;RingBuf*&gt; array
      </text>
      <text x="696" y="83" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        Power-of-2 capacity · retired via SMR
      </text>

      {/* Ring buffer below */}
      <rect x="14" y="122" width="812" height="78" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="28" y="142" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        RingBuf (cap = 2^k, mask = cap − 1): slot = buf[idx &amp; mask] · Monotonic 64-bit indices prevent index-ABA
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const active = i >= 2 && i < 6;
        return (
          <g key={i} transform={`translate(${28 + i * 98}, 150)`}>
            <rect
              x="0"
              y="0"
              width="90"
              height="38"
              rx="5"
              fill={i === 2 ? 'var(--purple-soft)' : i === 5 ? 'var(--accent-soft)' : active ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={i === 2 ? 'var(--purple)' : i === 5 ? 'var(--accent)' : active ? 'var(--ok-border)' : 'var(--border)'}
            />
            <text x="45" y="16" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {active ? `T${i + 8}` : `slot[${i}]`}
            </text>
            <text x="45" y="31" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {i === 2 ? 'top (10)' : i === 5 ? 'bot−1 (13)' : active ? `idx ${i + 8}` : 'free'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const forkJoinAndChaseLevDequeTopic: Topic = {
  id: 'fork-join-chase-lev',
  number: '8.1',
  title: 'Fork-Join DAGs, Brent’s Theorem & Chase–Lev Deques',
  summary:
    'Why 1:1 OS threads thrash on microsecond parallel tasks, how Work/Span DAG bounds justify randomized work stealing, and how the Chase–Lev lock-free deque achieves zero-CAS local operations.',
  status: 'ready',
  sections: [
    {
      id: 'fork-join-dag-work-span',
      number: '8.1.1',
      title: 'Fork-Join DAGs, Work/Span Bounds & Brent’s Theorem',
      depth: 'concept',
      summary:
        'Computational DAG model (T₁, T_∞, average parallelism), Brent’s Theorem proof, Blumofe–Leiserson space/time bounds, and why Owner LIFO + Thief FIFO beats global queues.',
      prerequisites: [
        'Ch 1: Linearizability & Progress Guarantees',
        'Ch 2: Memory Models & Store Buffers',
        'Ch 3: Mutex Contention & RFO Traffic',
      ],
      terms: [
        'M:N Scheduling',
        'Work (T₁)',
        'Span (T_∞)',
        'Critical Path',
        'Average Parallelism',
        'Brent’s Theorem',
        'Work Stealing',
      ],
      slides: [
        {
          id: 'os-threads-vs-mn-tasks',
          title: 'Why 1:1 OS Threads & Global Queues Thrash on Fine Tasks',
          subtitle: 'Sub-microsecond task parallelism requires user-space M:N scheduling and distributed queues',
          tag: 'Concept · Motivating Failure',
          fragments: 3,
          takeaway:
            'Spawning OS threads (1:1) or contending on one global mutex queue costs microseconds per task; M:N work stealing amortizes scheduling down to a few L1 instructions.',
          visual: (
            <div className="lab-card">
              <CentralizedVsDequeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <MetricChart
                    title="Per-Task Scheduling Cost (Log₁₀ Scale)"
                    defaultScale="log"
                    items={[
                      { label: 'pthread_create + join (1:1 OS)', sublabel: 'kernel stack + syscall', value: 15000, displayValue: '~15,000 ns', tone: 'danger' },
                      { label: 'Contended Mutex Global Queue', sublabel: 'futex + RFO bounce (Ch 3)', value: 450, displayValue: '~450 ns', tone: 'warn' },
                      { label: 'Local Chase–Lev Push / Pop', sublabel: 'L1 hit, zero CAS', value: 4, displayValue: '~4 ns', tone: 'ok' },
                      { label: 'Cross-Core Work Steal', sublabel: 'rare CAS on victim top', value: 90, displayValue: '~90 ns', tone: 'purple' },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
                    <div className="panel-box-title">Why M:N Runtime Scheduling Exists</div>
                    <div className="kv-list">
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-secondary)' }}>1:1 OS Thread Stack</span>
                        <strong className="mono">2–8 MiB virtual / PTEs</strong>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-secondary)' }}>M:N User Task / Goroutine</span>
                        <strong className="mono">~64 B future – 2 KiB stack</strong>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-secondary)' }}>Worker OS Threads (N)</span>
                        <strong className="mono">N ≈ CPU cores (P)</strong>
                      </div>
                      <div className="kv-row">
                        <span style={{ color: 'var(--text-secondary)' }}>Granularity Break-Even</span>
                        <strong className="mono">Tasks ≥ ~100–500 ns</strong>
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <Fragment index={3}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.84rem' }}>
                  <strong>Core Principle:</strong> Keep <strong>N ≈ P</strong> pinned worker OS threads and multiplex{' '}
                  <strong>M ≫ P</strong> lightweight tasks across per-worker local deques—crossing cores only when a
                  worker runs dry.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you parallelize recursive quicksort or an HTTP fan-out over 100,000 sub-microsecond tasks.
                In a <strong>1:1 model</strong> (one OS thread per task via <code>pthread_create</code> or{' '}
                <code>std::thread::spawn</code>), every task allocates megabytes of guarded virtual stack, enters the
                Linux kernel for <code>clone()</code> and <code>futex</code> wakeups, and forces kernel context switches
                (1–15 µs). The scheduler overhead dwarfs the actual compute.
              </p>
              <p>
                Replacing dynamic thread creation with a fixed pool of <code>P</code> OS threads reading from a single{' '}
                <strong>centralized runqueue</strong> solves thread creation, but recreates the{' '}
                <strong>RFO cache-line contention wall</strong> from Chapters 3 &amp; 5: every push and pop bounces the same
                mutex or queue head/tail cache line across all <code>P</code> cores.
              </p>
              <Callout kind="invariant" title="M:N Scheduling Contract">
                An <strong>M:N scheduler</strong> decouples logical concurrency (<strong>M</strong> lightweight user-space
                tasks, coroutines, or goroutines) from hardware execution slots (<strong>N</strong> OS threads, typically
                matched to physical/logical core count <strong>P</strong>).
              </Callout>
            </>
          ),
        },
        {
          id: 'fork-join-dag-model',
          title: 'The Computational DAG Model: Work (T₁) & Span (T_∞)',
          subtitle: 'Formalizing parallel speedup limits independent of thread pool implementation',
          tag: 'Concept · Formal Model',
          fragments: 3,
          takeaway:
            'Every fork-join program forms a DAG with Work T₁ (total compute) and Span T_∞ (critical path); no scheduler can beat max(T₁/P, T_∞).',
          visual: (
            <div className="lab-card">
              <ForkJoinDagSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">1. Model Hypotheses</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Execution is modeled as a <strong>Directed Acyclic Graph (DAG)</strong>{' '}
                      <span className="mono">G = (V, E)</span> of unit-time instructions. Edges represent{' '}
                      <em>fork</em>, <em>continue</em>, and <em>join</em> dependencies.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title">2. Idealized Greedy Step</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Base bounds assume <strong>zero communication/steal latency</strong> and a{' '}
                      <strong>greedy scheduler</strong>: no core idles while any ready DAG node exists.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>3. Two Universal Lower Bounds</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Work law:</strong> <span className="mono">T_P ≥ T₁ / P</span>.{' '}
                      <strong>Span law:</strong> <span className="mono">T_P ≥ T_∞</span>. Even infinite cores cannot
                      shrink the serial critical path!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Following <strong>Blumofe &amp; Leiserson (1999)</strong>, any multithreaded fork-join computation unfolds
                dynamically into a DAG <code>G = (V, E)</code>:
              </p>
              <ul>
                <li>
                  <strong>Work (T₁):</strong> The total number of unit-time operations in <code>V</code>—equivalently,
                  execution time on <code>P = 1</code> processor.
                </li>
                <li>
                  <strong>Span / Critical-Path Length (T_∞):</strong> The longest directed path of dependencies in{' '}
                  <code>G</code>—equivalently, minimum execution time on an ideal machine with infinitely many
                  processors.
                </li>
                <li>
                  <strong>Average Parallelism (P̄ = T₁ / T_∞):</strong> The maximum useful concurrency in the DAG. Once{' '}
                  <code>P ≫ T₁ / T_∞</code>, adding more CPU cores yields diminishing returns (a DAG-native view of
                  Amdahl’s Law).
                </li>
              </ul>
              <Callout kind="invariant" title="Principle vs. Hardware Reality">
                The idealized DAG assumes unit communication cost. On real multicore silicon, stealing a task incurs a
                remote L3/interconnect cache miss (~50–150 ns), so compilers and runtimes enforce a{' '}
                <strong>coarsening threshold</strong> (e.g., Rayon’s adaptive splitting) so leaf work exceeds steal
                latency.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Scheduling Multithreaded Computations by Work Stealing',
              authors: 'Robert D. Blumofe, Charles E. Leiserson',
              venue: 'Journal of the ACM (JACM), Vol. 46(5)',
              year: 1999,
              note: 'Proves O(T₁/P + T_∞) expected time and P·S₁ bounded stack space for randomized work stealing.',
            },
          ],
        },
        {
          id: 'brents-theorem-proof',
          title: 'Brent’s Theorem & Blumofe–Leiserson Work-Stealing Bounds',
          subtitle: 'Proving greedy schedules stay within a 2× factor of optimal—and why stack space stays bounded',
          tag: 'Concept · Theorem & Proof',
          fragments: 2,
          takeaway:
            'Any greedy schedule achieves T_P ≤ T₁/P + T_∞; randomized work stealing preserves this time bound in expectation while capping stack space at S_P ≤ P · S₁.',
          visual: (
            <div className="lab-card">
              <Derivation
                title="Brent’s Theorem (1974): Greedy Scheduler Upper Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Partition time steps into Complete vs. Incomplete',
                    tex: 'T_P = x + y',
                    note: 'In each unit step, either all P cores execute ready nodes (complete step, x total) or < P cores are busy because fewer than P nodes are ready (incomplete step, y total).',
                  },
                  {
                    label: 'Bound complete steps by total Work',
                    tex: 'x \\cdot P \\le T_1 \\implies x \\le \\left\\lfloor \\frac{T_1}{P} \\right\\rfloor',
                    note: 'Each complete step retires exactly P unit nodes from the DAG. Since total nodes = T₁, there are at most ⌊T₁ / P⌋ complete steps.',
                  },
                  {
                    label: 'Bound incomplete steps by Span (Critical Path)',
                    tex: 'y \\le T_\\infty',
                    note: 'In any incomplete step, ALL currently ready nodes (including the head of every remaining longest path!) execute immediately, shrinking the remaining DAG span by at least 1.',
                  },
                  {
                    label: 'Combine bounds & compare to randomized work stealing',
                    tex: 'T_P = x + y \\le \\left\\lfloor \\frac{T_1}{P} \\right\\rfloor + T_\\infty \\quad\\text{and}\\quad \\mathbb{E}[T_P^{\\text{steal}}] = O\\!\\left(\\frac{T_1}{P} + T_\\infty\\right)',
                    note: 'Linear speedup holds whenever P ≪ T₁ / T_∞ (slackness!). Blumofe–Leiserson (1999) extend this to decentralized randomized stealing with bounded space S_P ≤ P · S₁.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Parallel Slackness Condition
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When <span className="mono">T₁ / T_∞ ≥ 10·P</span>, the <span className="mono">T_∞</span> term
                      adds &lt; 10% overhead, delivering near-linear <span className="mono">P×</span> speedup.
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Space Bound (Why BFS Fails!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Breadth-first execution explodes active frames to <span className="mono">O(2^d)</span>; DFS
                      work stealing keeps total stack space <span className="mono">S_P ≤ P · S₁</span>.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.83rem' }}>
                  <strong>Randomized Steal Rule:</strong> When Worker <span className="mono">i</span> runs out of
                  local work, it picks a victim <span className="mono">j ∈ &#123;0..P−1&#125;</span> uniformly at
                  random. Symmetry avoids herding all idle cores onto Worker 0.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Brent’s Theorem (1974)</strong> is an existence/centralized-greedy bound: it assumes an omniscient
                greedy scheduler can always find up to <code>P</code> ready tasks with zero contention. Why is{' '}
                <code>y ≤ T_∞</code>? Consider any incomplete step where only <code>k &lt; P</code> tasks are ready.
                Because the scheduler is greedy, <em>all</em> <code>k</code> ready tasks execute in that step—meaning
                every node with in-degree 0 in the remaining DAG vanishes, reducing the longest remaining path length by
                at least 1. Since the initial longest path is <code>T_∞</code>, at most <code>T_∞</code> incomplete
                steps can ever occur.
              </p>
              <p>
                <strong>Blumofe &amp; Leiserson (1999)</strong> proved that decentralized{' '}
                <strong>randomized work stealing</strong> matches Brent’s time bound asymptotically (
                <code>E[T_P] = O(T₁/P + T_∞)</code>) with <code>O(P · T_∞)</code> expected steal attempts—meaning
                stealing overhead is proportional to <em>span</em>, not total work!
              </p>
            </>
          ),
          references: [
            {
              label: 'The Parallel Evaluation of General Arithmetic Expressions',
              authors: 'Richard P. Brent',
              venue: 'Journal of the ACM (JACM), Vol. 21(2)',
              year: 1974,
              note: 'Original proof of the greedy scheduling bound T_P ≤ T₁/P + T_∞.',
            },
          ],
        },
        {
          id: 'lifo-owner-vs-fifo-thief',
          title: 'Depth-First Local (LIFO) vs. Breadth-First Steal (FIFO)',
          subtitle: 'Why asymmetric double-ended queues simultaneously optimize cache locality, space, and steal size',
          tag: 'Concept · Data Structure Intuition',
          fragments: 3,
          takeaway:
            'Owner LIFO keeps execution cache-hot and stack-bounded; Thief FIFO steals the oldest, largest subtree to amortize cross-core cache misses.',
          visual: (
            <div className="lab-card">
              <LifoVsFifoTreeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>1. L1/L2 Cache Locality</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The task just pushed by <code>fork()</code> references variables just touched by the owner. Popping
                      it LIFO hits warm L1/L2 lines instead of DRAM.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>2. Maximal Work per Steal</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The <strong>top</strong> holds the shallowest, unstarted subtree (e.g., half the array!). One
                      steal keeps the thief busy locally for thousands of cycles.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>3. Zero Head/Tail Contention</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Owner mutates <code>bottom</code>; thieves contend only on <code>top</code>. Whenever size{' '}
                      <span className="mono">&ge; 2</span>, owner and thieves touch disjoint slots!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why a plain FIFO queue or plain LIFO stack fails as a per-worker container:
              </p>
              <ul>
                <li>
                  If everyone uses <strong>FIFO</strong>: the owner pops its oldest, coldest tasks and immediately
                  expands breadth-first—blowing up memory footprint to exponential tree width and trashing L1 cache.
                </li>
                <li>
                  If thieves also stole <strong>LIFO</strong>: a thief would steal a tiny 1-element leaf task, finish it
                  in nanoseconds, and immediately return to contend on the owner’s hot <code>bottom</code> index!
                </li>
              </ul>
              <Callout kind="production" title="Note on Async I/O Runtimes vs. Fork-Join">
                Fork-join runtimes (Rayon, Java <code>ForkJoinPool</code> async=false, Cilk) rely strictly on{' '}
                <strong>Owner LIFO / Thief FIFO</strong>. By contrast, async I/O event-loop runtimes (Go GMP, Tokio)
                must balance latency fairness against LIFO cache locality—using a 1-slot LIFO cache (<code>runnext</code>{' '}
                / <code>lifo_slot</code>) backed by a bounded FIFO ring queue (covered in Topic 8.2!).
              </Callout>
            </>
          ),
        },
        {
          id: 'check-work-span-lifo',
          title: 'Concept Check: Work, Span & Work-Stealing Policy',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.1',
          takeaway:
            'Span T_∞ caps speedup regardless of core count, and stealing from top (FIFO) maximizes work per cross-core transfer while owner LIFO bounds stack memory.',
          visual: (
            <CheckQuestion
              scenario="A divide-and-conquer parallel merge sort has total Work T₁ = 64 ms and Span (critical path) T_∞ = 8 ms on an input array. You run it on P = 16 CPU cores using a work-stealing runtime."
              prompt="What is the tightest lower bound on execution time T₁₆, and why do idle thieves steal from the TOP (FIFO) rather than the BOTTOM (LIFO)?"
              options={[
                {
                  id: 'a',
                  label: 'T₁₆ ≥ 4 ms; stealing from TOP runs newest cache-hot leaf tasks first',
                  detail: 'Dividing T₁ by 16 cores ignores the serial merge stages.',
                },
                {
                  id: 'b',
                  label: 'T₁₆ ≥ 8 ms; stealing from TOP grabs the largest unstarted subtree',
                  detail: 'Span T_∞ = 8 ms bounds T_P, and oldest tasks yield huge work chunks.',
                },
                {
                  id: 'c',
                  label: 'T₁₆ ≥ 12 ms; stealing from TOP prevents stack overflow on leaf nodes',
                  detail: 'Brent’s upper bound is mistaken for a strict hardware lower bound.',
                },
                {
                  id: 'd',
                  label: 'T₁₆ ≥ 6 ms; stealing from TOP eliminates all atomic CAS operations',
                  detail: 'Thieves still need CAS on top because multiple thieves compete.',
                },
              ]}
              correctId="b"
              explanation="By the Span Law, T_P ≥ max(T₁/P, T_∞) = max(64/16, 8) = 8 ms—no scheduler can finish faster than the 8 ms critical path (Brent’s bound gives the upper bound T₁₆ ≤ 4 + 8 = 12 ms, not a lower bound). Meanwhile, stealing FIFO from TOP grabs the oldest, shallowest subtree—maximizing work per cross-core miss while keeping the owner’s LIFO bottom cache-hot."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Applying the Work &amp; Span Laws Step by Step:</strong> Plug the given numbers into both
                fundamental lower bounds: the Work Law gives <code>T₁ / P = 64 / 16 = 4 ms</code>, while the Span Law
                gives <code>T_∞ = 8 ms</code>. Because the scheduler cannot finish faster than the longest dependency
                chain, the tightest lower bound is <code>max(4 ms, 8 ms) = 8 ms</code> (Option B). Notice why Option C
                is a classic trap: <code>T₁ / P + T_∞ = 12 ms</code> is <em>Brent’s greedy upper bound</em>, not a lower
                bound!
              </p>
              <p>
                Because <code>P = 16</code> exceeds average parallelism <code>P̄ = 64 / 8 = 8</code>, half the cores
                inevitably idle along the critical path—which makes stealing the largest unstarted subtree from{' '}
                <code>TOP</code> (FIFO) essential to amortize cross-core steal latency.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'chase-lev-deque-mechanism',
      number: '8.1.2',
      title: 'The Chase–Lev Lock-Free Work-Stealing Deque',
      depth: 'mechanism',
      summary:
        'Single-owner / multi-thief circular deque: zero-CAS push and fast-path pop, the SeqCst Store-Load barrier on the last-item race, and weak-memory-model verification + SMR array resizing.',
      prerequisites: [
        'Sec 5.1.1: LIFO Owner / FIFO Thief Contract',
        'Ch 2: Store Buffers, Acquire-Release & SeqCst',
        'Ch 5: ABA Problem & Safe Memory Reclamation',
      ],
      terms: [
        'Chase–Lev Deque',
        'Store-Load Fence',
        'SeqCst Barrier',
        'Monotonic Index',
        'Dynamic Resize',
        'SMR Array Retirement',
      ],
      slides: [
        {
          id: 'chase-lev-cache-layout',
          title: 'Chase–Lev Deque: Asymmetric Contract & 64 B Cache-Line Layout',
          subtitle: 'Isolating top and bottom onto separate cache lines so local pops never trigger RFO traffic',
          tag: 'Mechanism · Data Layout',
          fragments: 3,
          takeaway:
            'Chase–Lev gives 0 RMWs on push() and 0 RMWs on pop() when size ≥ 2; separating top and bottom across 64 B cache lines eliminates false sharing.',
          visual: (
            <div className="lab-card">
              <ChaseLevLayoutSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Single-Owner Fast Path</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Only the owner calls <code>push()</code> and <code>pop()</code>. Thus <code>bottom</code> has{' '}
                      <strong>zero write-write races</strong>—never needs a CAS!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Multi-Thief Arbitration</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Multiple idle thieves (and the owner on the <em>last</em> item) race via{' '}
                      <code>CAS(&amp;top, t, t + 1)</code>. Linearizes on the winning CAS.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Why alignas(64) Matters</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <code>top</code> and <code>bottom</code> shared one 64 B line, every failed steal read or CAS
                      would invalidate the owner’s hot <code>bottom</code> line (Ch 3 false sharing!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Introduced by <strong>David Chase and Yossi Lev (SPAA 2005)</strong>, the dynamic circular work-stealing
                deque improved on earlier bounded/tag-reset designs (Arora–Blumofe–Plaxton 1998) by supporting{' '}
                <strong>dynamic power-of-2 growth</strong> and <strong>wait-free / lock-free common-case operations</strong>.
              </p>
              <p>
                <strong>Progress Guarantees (Ch 1):</strong> In Chase–Lev, <code>push()</code> and <code>pop()</code> are{' '}
                <strong>wait-free</strong> (aside from optional heap allocation on resize), because even if a thief stalls
                mid-<code>steal()</code>, the owner finishes in <code>O(1)</code> steps. <code>steal()</code> is{' '}
                <strong>lock-free</strong> (or obstruction-free on single retry if a thief fails CAS due to another
                thief/owner advancing <code>top</code>—standard implementations return <code>ABORT/RETRY</code> so the
                thief can pick another victim rather than spinning!).
              </p>
            </>
          ),
          references: [
            {
              label: 'Dynamic Circular Work-Stealing Deque',
              authors: 'David Chase, Yossi Lev',
              venue: 'ACM SPAA 2005',
              year: 2005,
              note: 'Canonical lock-free circular deque with monotonic indices and power-of-2 dynamic growth.',
            },
          ],
        },
        {
          id: 'chase-lev-c11-code',
          title: 'Exact C11/C++20 Chase–Lev Implementation (Weak Memory Models)',
          subtitle: 'Verified memory orders from Lê, Pop, Cohen & Zappa Nardelli (PPoPP 2013)',
          tag: 'Mechanism · Code Walkthrough',
          takeaway:
            'push() uses only release on bottom; pop() needs one seq_cst Store-Load fence before reading top; steal() pairs seq_cst fence with acquire loads on array and bottom.',
          visual: (
            <CodeWalkthrough
              title="Chase–Lev Deque in C++20 Atomics (Lê et al., PPoPP 2013)"
              filename="chase_lev_deque.hpp"
              language="c"
              code={`void push(Task* x) {
  int64_t b = bottom.load(memory_order_relaxed);
  int64_t t = top.load(memory_order_acquire);
  RingBuf* a = array.load(memory_order_relaxed);
  if (b - t > a->cap - 1) a = grow(a, b, t); // release-stores new array
  a->put(b, x);                              // a->buf[b & a->mask] = x
  atomic_thread_fence(memory_order_release); // publish slot write before bottom++
  bottom.store(b + 1, memory_order_relaxed);
}

Task* pop() {
  int64_t b = bottom.load(memory_order_relaxed) - 1;
  RingBuf* a = array.load(memory_order_relaxed);
  bottom.store(b, memory_order_relaxed);     // claim b (may sit in store buffer!)
  atomic_thread_fence(memory_order_seq_cst); // MANDATORY Store-Load barrier
  int64_t t = top.load(memory_order_relaxed);
  Task* x = nullptr;
  if (t <= b) {                              // non-empty!
    x = a->get(b);
    if (t == b) {                            // last element: race with thieves
      if (!top.compare_exchange_strong(t, t + 1,
            memory_order_seq_cst, memory_order_relaxed))
        x = nullptr;                         // lost race to a thief
      bottom.store(b + 1, memory_order_relaxed);
    }
  } else {
    bottom.store(b + 1, memory_order_relaxed); // restore empty: bottom == top
  }
  return x;
}

Task* steal() {
  int64_t t = top.load(memory_order_acquire);
  atomic_thread_fence(memory_order_seq_cst); // orders top load vs bottom load
  int64_t b = bottom.load(memory_order_acquire);
  if (t < b) {
    RingBuf* a = array.load(memory_order_consume); // or acquire on ARM/C++20
    Task* x = a->get(t);
    if (!top.compare_exchange_strong(t, t + 1,
          memory_order_seq_cst, memory_order_relaxed))
      return ABORT;                          // contended; caller picks new victim
    return x;
  }
  return nullptr;                            // empty
}`}
              steps={[
                {
                  title: 'push(): Release fence publishes slot write before bottom',
                  lines: [2, 3, 4, 5, 6, 7, 8],
                  tag: 'Owner · 0 CAS',
                  explanation:
                    'Owner reads bottom (relaxed, sole writer) and top (acquire, to observe steals). After writing a->put(b, x), a release fence ensures any thief observing bottom = b+1 via acquire also observes the task pointer in slot[b].',
                },
                {
                  title: 'pop(): Store bottom=b then SeqCst fence before reading top',
                  lines: [12, 13, 14, 15, 16],
                  tag: 'Critical Fence',
                  explanation:
                    'On x86-TSO and ARM64, bottom.store(b) enters the store buffer. The seq_cst fence (MFENCE / LOCK OR on x86; DMB ISH on ARM64) drains it before reading top—preventing the SB litmus violation!',
                },
                {
                  title: 'pop(): Fast-path (t < b) skips CAS; t == b arbitrates via CAS',
                  lines: [18, 19, 20, 21, 22, 23, 24],
                  tag: 'Last-Item CAS',
                  explanation:
                    'When t < b, ≥ 2 elements exist so Owner reads a->get(b) with ZERO CAS! Only when t == b (last item) does Owner run CAS(&top, t, t+1) and unconditionally restore bottom = b + 1 (= t + 1).',
                },
                {
                  title: 'steal(): Acquire top, SeqCst fence, Acquire bottom & array',
                  lines: [32, 33, 34, 35, 36, 37, 38, 39, 40],
                  tag: 'Thief FIFO',
                  explanation:
                    'Lê et al. (PPoPP 2013) proved steal() must read array AFTER confirming t < b (using acquire—avoiding broken C++ consume) and read x = a->get(t) BEFORE CAS(&top, t, t+1), because once CAS succeeds the owner could overwrite slot t after wrap-around or grow()!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Subtlety Verified by Lê et al. (PPoPP 2013):</strong> Look closely at lines 37–38 of{' '}
                <code>steal()</code>: why MUST <code>x = a-&gt;get(t)</code> execute <strong>before</strong>{' '}
                <code>CAS(&amp;top, t, t+1)</code>?
              </p>
              <p>
                Because the moment <code>CAS(&amp;top, t, t+1)</code> succeeds, <code>t</code> is logically popped. If
                the thief stalled right after CAS before reading <code>a-&gt;get(t)</code>, the owner could push{' '}
                <code>cap</code> new items, wrap around to <code>slot[t &amp; mask]</code>, and overwrite{' '}
                <code>a-&gt;buf[t &amp; mask]</code>! Reading <code>x = a-&gt;get(t)</code> optimistically{' '}
                <em>before</em> CAS—and discarding <code>x</code> if CAS fails—is mandatory for safety.
              </p>
              <Callout kind="research" title="Weak Memory Model Verification (ARMv8 / POWER)">
                On x86-TSO, loads have implicit acquire semantics and stores have release semantics, so the main cost is
                the <code>MFENCE</code> / <code>LOCK</code> in <code>pop()</code>. On ARM64/POWER, missing{' '}
                <code>acquire</code> on <code>array</code> or <code>bottom</code> in <code>steal()</code> causes
                speculative reads of uninitialized slots (caught by CppMem / Herd7 in Lê et al., PPoPP 2013).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Correct and Efficient Work-Stealing for Weak Memory Models',
              authors: 'Nhat Minh Lê, Antoniu Pop, Albert Cohen, Francesco Zappa Nardelli',
              venue: 'ACM PPoPP 2013',
              year: 2013,
              note: 'Formal C11/ARM/POWER memory-model proof of Chase–Lev fences; basis for modern C++ & Rust deques.',
            },
          ],
        },
        {
          id: 'chase-lev-sb-trace',
          title: 'Worked Interleaving Trace: How SeqCst Resolves the 2-Item Race',
          subtitle: 'Tracing top = 3, bottom = 5 under Store Buffering with SeqCst arbitration',
          tag: 'Mechanism · Worked Trace',
          takeaway:
            'The SeqCst fence guarantees that either Thief sees bottom = 4 (and aborts) or Owner sees top = 4 (and enters CAS arbitration)—never skipping CAS simultaneously.',
          visual: (
            <StateTrace
              title="Chase–Lev 2-Item Race Trace (top = 3, bottom = 5, tasks T3 & T4)"
              columns={['Variable / Core View', 'State', 'Memory-Order Event']}
              steps={[
                {
                  label: 'Initial',
                  summary: 'Deque holds T3 (idx 3) and T4 (idx 4). Owner calls pop(); Thief A & Thief B call steal().',
                  state: {
                    'mem.top': '3',
                    'mem.bottom': '5',
                    'Owner (Core 0)': 'b = 5 − 1 = 4 (computing)',
                    'Thief A (Core 1)': 'read t = 3, b = 5 → CAS(3→4) pending',
                    'Thief B (Core 2)': 'idle',
                    'Outcome': '2 tasks: T3, T4',
                  },
                },
                {
                  label: 'Store + SeqCst',
                  summary: 'Owner writes bottom = 4 and executes seq_cst fence (MFENCE/DMB ISH), draining store buffer.',
                  state: {
                    'mem.top': '3 → 4 (Thief A CAS wins T3!)',
                    'mem.bottom': '4 (globally visible!)',
                    'Owner (Core 0)': 'fence drained store buffer',
                    'Thief A (Core 1)': 'stole T3 via CAS(3→4)',
                    'Thief B (Core 2)': 't = top.load(acquire) = 4',
                    'Outcome': 'T3 stolen by Thief A; T4 remains',
                  },
                },
                {
                  label: 'Cross-Load',
                  summary: 'SeqCst total order forbids SB failure: Owner sees top = 4 (not stale 3), Thief B sees bottom = 4.',
                  status: 'ok',
                  state: {
                    'mem.top': '4',
                    'mem.bottom': '4',
                    'Owner (Core 0)': 't = top.load() = 4 → t == b (MUST CAS!)',
                    'Thief A (Core 1)': 'done (owns T3)',
                    'Thief B (Core 2)': 'b = bottom.load() = 4 → t >= b → EMPTY!',
                    'Outcome': 'Thief B aborts cleanly; Owner enters CAS',
                  },
                },
                {
                  label: 'Linearize',
                  summary: 'Owner wins CAS(&top, 4 → 5), takes T4, and restores bottom = 5 (empty: top == bottom).',
                  status: 'ok',
                  state: {
                    'mem.top': '5',
                    'mem.bottom': '5',
                    'Owner (Core 0)': 'CAS(4→5) WON → returns T4; bottom=5',
                    'Thief A (Core 1)': 'owns T3',
                    'Thief B (Core 2)': 'returned nullptr (EMPTY)',
                    'Outcome': 'SAFE: T3 once (Thief A), T4 once (Owner)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why does this mirror the Chapter 2 Store-Buffering (SB) litmus test?</strong>
              </p>
              <p>
                Owner executes <code>W(bottom = 4) → R(top)</code>, while Thief B executes{' '}
                <code>W(top = 4) [via Thief A] → ... → R(bottom)</code> (or Thief itself executes{' '}
                <code>CAS(top)</code> and <code>R(bottom)</code>). Under x86-TSO and ARM64, a processor can reorder a
                local write followed by a read to a <em>different</em> address unless a full Store-Load barrier (
                <code>seq_cst</code> fence) separates them.
              </p>
              <Callout kind="pitfall" title="Why Go/Tokio Sometimes Avoid the SeqCst Fence">
                Note that x86-64 <code>MFENCE</code> / <code>LOCK ADD</code> on every <code>pop()</code> adds ~5–10 ns.
                Some runtimes (e.g., <strong>Go’s <code>runq</code></strong>) don’t use Chase–Lev at all for the owner
                fast-path: instead they use a small 256-slot array where <code>runqget</code> checks{' '}
                <code>runnext</code> first (zero atomics!) and steals in batches via CAS on <code>runqhead</code>.
                Runtimes that <em>do</em> use Chase–Lev (Rayon / <code>crossbeam-deque</code>) pay the single{' '}
                <code>seq_cst</code> fence in <code>pop()</code>, or use asymmetric <strong>membarrier(2)</strong>{' '}
                optimizations (replacing per-pop fences with rare kernel-assisted IPIs during steals).
              </Callout>
            </>
          ),
        },
        {
          id: 'work-stealing-deque-lab-slide',
          title: 'Interactive Lab: Chase–Lev Deque & Store-Buffer Race',
          subtitle: 'Predict → Observe → Explain across LIFO/FIFO, the t=3/b=5 SeqCst race, and dynamic resizing',
          tag: 'Mechanism · Interactive Simulator',
          takeaway:
            'Always predict the outcome at Step 0: removing the SeqCst fence in pop() lets Store Buffering cause duplicate execution of the last task.',
          visual: <WorkStealingDequeLab />,
          notes: (
            <>
              <p>
                <strong>Suggested POE Experiments inside the Lab:</strong>
              </p>
              <ol>
                <li>
                  <strong>Scenario 1 (Owner LIFO vs Thief FIFO):</strong> Step through 3 pushes, 1 owner pop, and 1
                  thief steal. Confirm Owner takes <code>T2</code> with <strong>zero CAS</strong>, while Thief steals{' '}
                  <code>T0</code> from <code>top = 0</code>.
                </li>
                <li>
                  <strong>Scenario 2 (Store-Buffer Race at t=3, b=5):</strong> First run with{' '}
                  <em>SeqCst Fence (Safe)</em>, then switch to <em>Relaxed Only (Bug!)</em>. Watch how hiding{' '}
                  <code>bottom = 4</code> in Core 0’s store buffer lets Owner bypass CAS while Thief B wins{' '}
                  <code>CAS(4→5)</code>—running <code>T4</code> twice!
                </li>
                <li>
                  <strong>Scenario 3 (Wrap-Around &amp; Grow):</strong> Observe how monotonic indices (10..13) wrap cleanly
                  via <code>idx &amp; (cap - 1)</code>, and why <code>old_arr</code> must be retired via SMR (Ch 5).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'deque-resize-and-smr',
          title: 'Circular Buffer Resizing & Safe Memory Reclamation (Ch 5 Link)',
          subtitle: 'Why monotonic 64-bit indices prevent ABA, and why grow() cannot free(old_array) immediately',
          tag: 'Mechanism · SMR Hazard',
          fragments: 3,
          takeaway:
            'Monotonic 64-bit indices prevent slot-index ABA, while dynamic 2× array growth requires Safe Memory Reclamation (EBR/HP) before freeing old backing buffers.',
          visual: (
            <div className="lab-card">
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Monotonic 64-Bit Indices
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <code>top</code> and <code>bottom</code> never reset to 0; slot lookup masks via{' '}
                      <code>idx &amp; (cap - 1)</code>.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      At 10⁹ ops/sec, a signed 64-bit counter takes <strong>292 years</strong> to wrap—so{' '}
                      <code>CAS(&amp;top, t, t+1)</code> is immune to index-ABA!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Power-of-2 grow() Protocol
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      When <code>b - t == cap</code>, Owner allocates <code>new_arr</code> of size{' '}
                      <code>2 * cap</code>, copies <code>i ∈ [t..b-1]</code> to <code>i &amp; (2*cap - 1)</code>.
                    </p>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Publishes via <code>array.store(new_arr, release)</code> so thieves loading{' '}
                      <code>array(acquire)</code> see all copied slots.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.75rem 0.9rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Use-After-Free on old_arr!
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      A preempted thief holding <code>a = old_arr</code> may execute <code>a-&gt;get(t)</code>{' '}
                      milliseconds <em>after</em> <code>grow()</code> swaps <code>array</code>!
                    </p>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Must retire <code>old_arr</code> via <strong>EBR</strong> (<code>crossbeam-deque</code>) or retain
                      old buffers until pool teardown.
                    </p>
                  </div>
                </Fragment>
              </div>

              <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.83rem' }}>
                <strong>Fixed vs. Growable Deques in Production:</strong> Rust’s <code>crossbeam-deque</code> / Rayon
                use growable Chase–Lev buffers backed by Epoch SMR (Ch 5). Go and Tokio instead fix local queues at{' '}
                <strong>256 slots</strong> and overflow excess tasks to a <strong>Global Injection Queue</strong>,
                eliminating array resizing and SMR entirely!
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Here we see Chapters 5 and 8 click together directly:
              </p>
              <ul>
                <li>
                  In <strong>Chase–Lev (2005)</strong> (written originally for garbage-collected Java),{' '}
                  <code>old_arr</code> simply became unreachable once all thieves moved on.
                </li>
                <li>
                  In unmanaged C++ or Rust (e.g., <code>crossbeam-deque</code>), calling <code>delete[] old_arr</code>{' '}
                  inside <code>grow()</code> creates a classic Use-After-Free race identical to Chapter 5’s lock-free
                  stack reclamation bug.
                </li>
                <li>
                  Notice the two standard systems engineering solutions: (a) pair Chase–Lev with{' '}
                  <strong>Epoch-Based Reclamation</strong> (<code>crossbeam-epoch</code>), or (b) cap local queues at a
                  small constant (256 slots in Go/Tokio) and spill overflow batches to a global MPMC/mutex queue so
                  local arrays never reallocate.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-chase-lev-fence',
          title: 'Mechanism Check: The Mandatory SeqCst Fence in Chase–Lev',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.2',
          takeaway:
            'Without a SeqCst Store-Load barrier in pop(), store buffering lets Owner see a stale top (< b) and skip CAS while a Thief simultaneously steals the same final task.',
          visual: (
            <CheckQuestion
              scenario="An engineer optimizes a C++20 Chase–Lev deque on x86-64 by changing pop()’s std::atomic_thread_fence(memory_order_seq_cst) into memory_order_release, reasoning that x86-TSO already preserves store-store and load-load order."
              prompt="Under what concurrent execution can this optimization silently break safety (duplicate task execution)?"
              options={[
                {
                  id: 'a',
                  label: 'Only during grow(), because relaxed stores reorder array copy loops',
                  detail: 'Array pointers use release/acquire, independent of pop’s fence.',
                },
                {
                  id: 'b',
                  label: 'Only when bottom wraps past 2^31, causing signed overflow in b - t',
                  detail: '64-bit monotonic indices do not wrap in normal execution.',
                },
                {
                  id: 'c',
                  label: 'Whenever two thieves call steal() together, because CAS uses relaxed',
                  detail: 'LOCK CMPXCHG already serializes multiple thieves on top.',
                },
                {
                  id: 'd',
                  label: 'When pop() overlaps steal(): SB reordering lets Owner skip CAS too',
                  detail: 'Core 0 buffers bottom=b while reading stale top, racing Thief’s CAS.',
                },
              ]}
              correctId="d"
              explanation="x86-TSO allows Store-Load reordering (the SB litmus test from Ch 2): Owner’s store(bottom = b) can sit in Core 0’s store buffer while Core 0 loads a stale top (< b), causing Owner to skip CAS and claim the task—while a concurrent Thief loads stale bottom and wins CAS(&top) for that exact same task! A memory_order_seq_cst fence (MFENCE/LOCK on x86) is mandatory."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Tracing the Store-Buffer Bug in Chase–Lev pop():</strong> Even on strongly ordered x86-64
                (TSO), the <em>only</em> hardware reordering allowed is <strong>Store → Load</strong> across different
                memory addresses (<code>bottom</code> vs. <code>top</code>). Replacing{' '}
                <code>memory_order_seq_cst</code> with <code>memory_order_release</code> emits zero hardware barrier
                instructions on x86-64!
              </p>
              <p>
                As a result, the owner’s store <code>bottom = b</code> stays buffered while its load of <code>top</code>{' '}
                reads a stale value <code>&lt; b</code>, letting the owner skip the last-item <code>CAS(&amp;top)</code>{' '}
                and pop the same task a thief just claimed via <code>CAS(&amp;top)</code> (Option D). Options A, B, and C
                are false: array copies use <code>release/acquire</code>, 64-bit indices don’t wrap, and{' '}
                <code>LOCK CMPXCHG</code> serializes thieves.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
