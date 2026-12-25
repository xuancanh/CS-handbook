import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart, SequenceDiagram } from '@/primitives';

function UmaVsNumaAndDirectorySvg() {
  return (
    <svg
      viewBox="0 0 820 262"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Evolution from UMA to NUMA with per-socket Integrated Memory Controllers and a worked 4-core coherence directory entry table"
    >
      <defs>
        <marker id="dirArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="dirArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: UMA vs NUMA */}
      <rect x="12" y="12" width="356" height="238" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="190" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. Why Servers Moved from UMA → NUMA
      </text>

      {/* UMA Box */}
      <rect x="26" y="44" width="328" height="84" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="38" y="61" fontSize="10" fontWeight="700" fill="var(--danger)">
        UMA (Uniform Memory Access — Hits Pin &amp; BW Wall)
      </text>
      <rect x="38" y="70" width="54" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="65" y="85" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">CPU 0</text>
      <rect x="100" y="70" width="54" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="127" y="85" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">CPU 1</text>
      <line x1="65" y1="92" x2="65" y2="103" stroke="var(--danger)" strokeWidth="1.5" />
      <line x1="127" y1="92" x2="127" y2="103" stroke="var(--danger)" strokeWidth="1.5" />
      <line x1="50" y1="103" x2="195" y2="103" stroke="var(--danger)" strokeWidth="2.2" />
      <rect x="195" y="70" width="146" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="268" y="88" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">1 Shared Mem Ctrl</text>
      <text x="268" y="103" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">All CPUs fight over 1 bus</text>
      <text x="115" y="120" textAnchor="middle" fontSize="8.3" fill="var(--danger)">Shared bottleneck!</text>

      {/* NUMA Box */}
      <rect x="26" y="138" width="328" height="100" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="38" y="155" fontSize="10" fontWeight="700" fill="var(--ok)">
        NUMA (Non-Uniform Memory Access — Modern Servers)
      </text>
      <rect x="38" y="164" width="122" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="99" y="179" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">Socket 0 + IMC 0</text>
      <text x="99" y="193" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Local DRAM (~75ns)</text>

      <rect x="218" y="164" width="122" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="279" y="179" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">Socket 1 + IMC 1</text>
      <text x="279" y="193" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Local DRAM (~75ns)</text>

      <line x1="160" y1="182" x2="218" y2="182" stroke="var(--warn)" strokeWidth="2.2" />
      <text x="189" y="176" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">UPI/xGMI</text>
      <text x="190" y="218" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Each socket has its own <tspan fontWeight="700">Integrated Memory Controller (IMC)</tspan>
      </text>
      <text x="190" y="231" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Scales aggregate DRAM BW linearly, but remote hops cost ~1.8×!
      </text>

      {/* Right Panel: Worked 4-Core Directory Table */}
      <rect x="384" y="12" width="424" height="238" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="596" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2. Worked 4-Core Coherence Directory Table (Inside Home Agent)
      </text>
      <text x="596" y="48" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Instead of broadcasting snoops, Home Agent tracks State + Sharer Bitvector per 64B line
      </text>

      {/* Table Header */}
      <rect x="398" y="58" width="396" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="444" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Line Addr</text>
      <text x="536" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Dir State</text>
      <text x="646" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Sharers [C0 C1 C2 C3]</text>
      <text x="752" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">Meaning</text>

      {/* Row 1 (Highlighted active row) */}
      <rect x="398" y="85" width="396" height="26" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="444" y="102" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">0x1000</text>
      <text x="536" y="102" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Shared (S)</text>
      <text x="646" y="102" textAnchor="middle" fontSize="9.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--warn)">[ 0  1  0  1 ]</text>
      <text x="752" y="102" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">C1 &amp; C3 cache it</text>

      {/* Row 2 */}
      <rect x="398" y="114" width="396" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="444" y="130" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">0x1040</text>
      <text x="536" y="130" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">Modified (M)</text>
      <text x="646" y="130" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">[ 1  0  0  0 ]</text>
      <text x="752" y="130" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">C0 dirty owner</text>

      {/* Row 3 */}
      <rect x="398" y="141" width="396" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="444" y="157" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">0x1080</text>
      <text x="536" y="157" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-faint)">Uncached (I)</text>
      <text x="646" y="157" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">[ 0  0  0  0 ]</text>
      <text x="752" y="157" textAnchor="middle" fontSize="8.8" fill="var(--text-faint)">Only in DRAM</text>

      {/* Worked Example Step Box */}
      <rect x="398" y="173" width="396" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="410" y="190" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Trace: Core 0 Writes 0x1000 → Sends GetM (= 6.1&apos;s BusRdX / RFO)
      </text>
      <text x="410" y="206" fontSize="8.9" fill="var(--text-secondary)">
        1) Home Agent checks <tspan fontFamily="var(--font-mono)" fontWeight="700">[0 1 0 1]</tspan> → unicasts <tspan fontFamily="var(--font-mono)" fill="var(--danger)">Inv</tspan> ONLY to <tspan fontWeight="700">C1 &amp; C3</tspan> (C2 untouched!)
      </text>
      <text x="410" y="222" fontSize="8.9" fill="var(--text-secondary)">
        2) C1 &amp; C3 reply <tspan fontFamily="var(--font-mono)" fill="var(--ok)">InvAck</tspan> → Dir updates to <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">M [1 0 0 0]</tspan> &amp; sends <tspan fontFamily="var(--font-mono)" fill="var(--ok)">GrantM</tspan>
      </text>
    </svg>
  );
}

function FirstTouchNumaSvg() {
  return (
    <svg
      viewBox="0 0 820 248"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Three-stage worked trace of Linux First-Touch NUMA allocation causing 50 percent remote UPI traffic and Node 0 swap insanity"
    >
      <defs>
        <marker id="ftDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ftOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <text x="16" y="20" fontSize="12" fontWeight="700" fill="var(--text)">
        Linux First-Touch Allocation Pitfall: Why Single-Threaded Startup Breaks Dual-Socket Servers
      </text>

      {/* Stage 1 */}
      <rect x="14" y="34" width="254" height="202" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="141" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Stage 1 · Startup Init (Thread 0)
      </text>
      <rect x="28" y="64" width="226" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="141" y="79" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Thread 0 (on Socket 0)
      </text>
      <text x="141" y="93" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        buf = malloc(100G); memset(buf, 0)
      </text>

      <line x1="86" y1="100" x2="86" y2="128" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ftOk)" />
      <text x="94" y="118" fontSize="8.3" fontWeight="600" fill="var(--ok)">First page-faults on Node 0!</text>

      <rect x="28" y="132" width="106" height="58" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="81" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">Node 0 DRAM</text>
      <text x="81" y="166" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">100 GiB (100%)</text>
      <text x="81" y="181" textAnchor="middle" fontSize="8" fill="var(--text-muted)">All pages here!</text>

      <rect x="148" y="132" width="106" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="3 2" />
      <text x="201" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">Node 1 DRAM</text>
      <text x="201" y="166" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">0 GiB (0%)</text>
      <text x="201" y="181" textAnchor="middle" fontSize="8" fill="var(--text-faint)">Sitting idle</text>

      <text x="141" y="210" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Linux maps physical frames on whichever
      </text>
      <text x="141" y="223" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="var(--text)">
        NUMA node FIRST writes each 4 KiB page.
      </text>

      {/* Stage 2 */}
      <rect x="283" y="34" width="254" height="202" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="410" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Stage 2 · 64 Workers Serve Traffic
      </text>
      <rect x="297" y="64" width="106" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="350" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">32 Workers (S0)</text>
      <text x="350" y="93" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Local ~75 ns</text>

      <rect x="417" y="64" width="106" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="470" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">32 Workers (S1)</text>
      <text x="470" y="93" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">Remote ~135 ns!</text>

      {/* Arrows */}
      <line x1="350" y1="100" x2="350" y2="132" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ftOk)" />
      <path d="M 470 100 L 380 132" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#ftDanger)" />
      <text x="456" y="122" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">UPI / xGMI storm!</text>

      <rect x="297" y="136" width="112" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="353" y="153" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">Node 0 IMC</text>
      <text x="353" y="168" textAnchor="middle" fontSize="8.4" fill="var(--danger)">100% of all misses</text>
      <text x="353" y="181" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">SATURATED!</text>

      <rect x="421" y="136" width="102" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="3 2" />
      <text x="472" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">Node 1 IMC</text>
      <text x="472" y="173" textAnchor="middle" fontSize="8.4" fill="var(--text-faint)">0% utilized</text>

      <text x="410" y="208" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="var(--danger)">
        50% of workers cross UPI/xGMI on every miss
      </text>
      <text x="410" y="223" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        + Node 0 fills → swaps to disk (Swap Insanity!)
      </text>

      {/* Stage 3 */}
      <rect x="552" y="34" width="254" height="202" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="679" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Stage 3 · Production Fixes
      </text>

      <rect x="566" y="66" width="226" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="576" y="82" fontSize="9.2" fontWeight="700" fill="var(--ok)">Fix A: Shard-per-NUMA (Best)</text>
      <text x="576" y="96" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">numactl --cpunodebind=0 --membind=0</text>
      <text x="576" y="109" fontSize="8" fill="var(--text-muted)">1 process per socket → 0% remote traffic</text>

      <rect x="566" y="123" width="226" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="576" y="139" fontSize="9.2" fontWeight="700" fill="var(--accent)">Fix B: Interleave Shared Pools</text>
      <text x="576" y="153" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">numactl --interleave=all ./mysqld</text>
      <text x="576" y="166" fontSize="8" fill="var(--text-muted)">Stripes pages 50/50 → kills Swap Insanity</text>

      <rect x="566" y="180" width="226" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="576" y="196" fontSize="9.2" fontWeight="700" fill="var(--purple)">Fix C: Parallel First-Touch</text>
      <text x="576" y="211" fontSize="8.1" fill="var(--text-secondary)">Each worker thread zeros its own partition</text>
    </svg>
  );
}

function NocAndSocketTopologiesSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Ring Bus, 2D Mesh On-Chip Network, and Dual-Socket NUMA Interconnects"
    >
      {/* Panel 1: Ring Bus */}
      <rect x="12" y="14" width="240" height="222" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="132" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. Bi-Directional Ring (≤12 Cores)
      </text>
      <circle cx="132" cy="116" r="56" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      <circle cx="132" cy="116" r="46" fill="none" stroke="var(--accent-border)" strokeWidth="1.5" strokeDasharray="4 3" />
      {[
        { x: 132, y: 60, lbl: 'C0' },
        { x: 180, y: 88, lbl: 'C1' },
        { x: 180, y: 144, lbl: 'C2' },
        { x: 132, y: 172, lbl: 'IMC' },
        { x: 84, y: 144, lbl: 'C3' },
        { x: 84, y: 88, lbl: 'C4' },
      ].map((n) => (
        <g key={n.lbl}>
          <rect
            x={n.x - 16}
            y={n.y - 11}
            width="32"
            height="22"
            rx="4"
            fill={n.lbl === 'IMC' ? 'var(--teal-soft)' : 'var(--bg-elevated)'}
            stroke={n.lbl === 'IMC' ? 'var(--teal)' : 'var(--accent)'}
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}
      <text x="132" y="205" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Avg hops: N/4 · Bisection BW: O(1)
      </text>
      <text x="132" y="221" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Saturates past ~10–14 stops (IMC=Mem Ctrl)
      </text>

      {/* Panel 2: 2D Mesh NoC */}
      <rect x="268" y="14" width="262" height="222" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="399" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2. 2D Mesh NoC (Xeon Scalable)
      </text>
      {/* Grid lines */}
      {[72, 114, 156].map((y) => (
        <line key={`h-${y}`} x1="306" y1={y} x2="492" y2={y} stroke="var(--ok)" strokeWidth="1.5" />
      ))}
      {[306, 368, 430, 492].map((x) => (
        <line key={`v-${x}`} x1={x} y1="72" x2={x} y2="156" stroke="var(--ok)" strokeWidth="1.5" />
      ))}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => {
          const cx = 306 + col * 62;
          const cy = 72 + row * 42;
          const isImc = (row === 1 && col === 0) || (row === 1 && col === 3);
          return (
            <g key={`m-${row}-${col}`}>
              <rect
                x={cx - 21}
                y={cy - 12}
                width="42"
                height="24"
                rx="4"
                fill={isImc ? 'var(--teal-soft)' : 'var(--bg-elevated)'}
                stroke={isImc ? 'var(--teal)' : 'var(--ok)'}
              />
              <text
                x={cx}
                y={cy + 3.5}
                textAnchor="middle"
                fontSize="8.5"
                fontFamily="var(--font-mono)"
                fontWeight="600"
                fill="var(--text)"
              >
                {isImc ? 'IMC' : `T${row * 4 + col}`}
              </text>
            </g>
          );
        })
      )}
      <text x="399" y="191" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Tile = Core + L2 + LLC Slice + CHA (Home Agent)
      </text>
      <text x="399" y="207" textAnchor="middle" fontSize="9.5" fill="var(--ok)">
        Hops: O(√N) · Bisection BW: O(√N)
      </text>
      <text x="399" y="222" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Sub-NUMA Clustering (SNC) splits mesh into zones
      </text>

      {/* Panel 3: Dual-Socket NUMA */}
      <rect x="546" y="14" width="262" height="222" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="677" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        3. Dual-Socket NUMA (UPI / xGMI)
      </text>

      {/* Socket 0 */}
      <rect x="560" y="48" width="102" height="82" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="611" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Socket 0</text>
      <text x="611" y="81" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">Chiplets / Mesh</text>
      <text x="611" y="96" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">Home Agents (HA)</text>
      <text x="611" y="114" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="var(--ok)">Local ~75 ns</text>

      {/* Socket 1 */}
      <rect x="692" y="48" width="102" height="82" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="743" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">Socket 1</text>
      <text x="743" y="81" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">Chiplets / Mesh</text>
      <text x="743" y="96" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">Home Agents (HA)</text>
      <text x="743" y="114" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="var(--ok)">Local ~75 ns</text>

      {/* UPI / xGMI link */}
      <line x1="662" y1="78" x2="692" y2="78" stroke="var(--danger)" strokeWidth="2.5" />
      <line x1="662" y1="96" x2="692" y2="96" stroke="var(--danger)" strokeWidth="2.5" />
      <text x="677" y="72" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">UPI</text>
      <text x="677" y="110" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">xGMI</text>

      {/* Local DRAM Nodes */}
      <rect x="564" y="146" width="94" height="30" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="611" y="165" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">DRAM Node 0</text>
      <line x1="611" y1="130" x2="611" y2="146" stroke="var(--teal)" strokeWidth="2" />

      <rect x="696" y="146" width="94" height="30" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="743" y="165" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">DRAM Node 1</text>
      <line x1="743" y1="130" x2="743" y2="146" stroke="var(--teal)" strokeWidth="2" />

      <text x="677" y="201" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--danger)">
        Cross-socket hop: ~1.8× latency, ~0.4× BW
      </text>
      <text x="677" y="218" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Remote access crosses UPI/xGMI + remote HA
      </text>
    </svg>
  );
}

export const directoriesAndNumaTopic: Topic = {
  id: 'directories-and-numa',
  number: '6.2',
  title: 'Scalable Coherence: Directories, NoCs & NUMA',
  summary:
    'Why broadcast snooping collapses past ~8–16 cores, how Home Agent directories replace broadcasts with targeted invalidations, Ring vs. 2D Mesh / UPI / Infinity Fabric topologies, and NUMA latency cliffs.',
  status: 'ready',
  sections: [
    {
      id: 'directories-and-noc-topologies',
      number: '6.2.1',
      title: 'Directories, Snoop Filters & On-Chip Network (NoC) Topologies',
      depth: 'internals',
      summary:
        'Why multi-socket servers moved from UMA to NUMA, how a 4-core directory bitvector replaces O(N²) broadcasts, snoop-filter back-invalidations (and side-channel attacks), and Ring vs. 2D Mesh / UPI / Infinity Fabric topologies.',
      prerequisites: ['Topic 6.1 (Cache Coherence & MESI/MOESI Protocols)'],
      terms: [
        'UMA',
        'NUMA',
        'Integrated Memory Controller (IMC)',
        'broadcast snooping',
        'directory-based coherence',
        'Home Agent',
        'CHA',
        'sharer bitvector',
        'snoop filter',
        'back-invalidation',
        'bisection bandwidth',
        '2D Mesh NoC',
        'Intel UPI',
        'AMD Infinity Fabric',
        'xGMI',
      ],
      slides: [
        {
          id: 'uma-to-numa-and-directory-table',
          title: 'From UMA to NUMA & How a Coherence Directory Table Actually Works',
          subtitle:
            'Pin and memory-bus limits forced multi-socket CPUs to attach local DRAM to each socket — and O(N²) snooping forced hardware to track sharers in a directory table.',
          tag: 'First Principles',
          takeaway:
            'Each socket owns local DRAM via its Integrated Memory Controller (NUMA), and each Home Agent maintains a per-line State + Sharer Bitvector so writes invalidate only actual sharers.',
          visual: <UmaVsNumaAndDirectorySvg />,
          terms: ['UMA', 'NUMA', 'Integrated Memory Controller (IMC)', 'Home Agent', 'CHA', 'sharer bitvector', 'GetM', 'GrantM'],
          notes: (
            <>
              <p>
                Before scaling coherence to 64–256 cores, understand two physical realities that separate a
                4-core laptop from a dual-socket data-center server:
              </p>
              <ol>
                <li>
                  <strong>Why UMA broke down (UMA → NUMA):</strong> Early multiprocessors used{' '}
                  <strong>UMA (Uniform Memory Access)</strong>, where all CPUs connected to one central memory
                  controller over a shared front-side bus. As core counts grew, a single memory bus hit a hard
                  package-pin and bandwidth wall. Modern servers therefore embed an{' '}
                  <strong>Integrated Memory Controller (IMC)</strong> directly inside every CPU socket, giving
                  each socket its own local DDR5 channels and wiring sockets together with coherent links —
                  creating <strong>NUMA (Non-Uniform Memory Access)</strong>, where local DRAM is fast (~75 ns)
                  and remote socket DRAM is nearly 2× slower.
                </li>
                <li>
                  <strong>How a Coherence Directory works (4-Core Worked Example):</strong> Instead of
                  broadcasting every miss to all cores, hardware hashes each 64-byte physical address to a single
                  authoritative <strong>Home Agent</strong> — implemented inside an{' '}
                  <strong>LLC Slice</strong> (one partitioned chunk of the shared L3 Last-Level Cache, called a{' '}
                  <strong>CHA — Caching &amp; Home Agent</strong> on Intel Xeon). The directory table stores two
                  things per cached line: its global state (<code>I/S/M</code>) and a{' '}
                  <strong>Sharer Bitvector</strong> (1 bit per core).
                </li>
              </ol>
              <h4>Mapping Topic 6.1 Bus Messages → Directory Point-to-Point Messages</h4>
              <p>
                Directory protocols use the exact same MESI semantics as Topic 6.1, just sent as point-to-point
                network packets instead of shared-bus broadcasts:
              </p>
              <ul>
                <li>
                  <code>GetS</code> (Get Shared) ↔ Topic 6.1’s <code>BusRd</code> (read miss)
                </li>
                <li>
                  <code>GetM</code> (Get Modified) ↔ Topic 6.1’s <code>BusRdX / RFO</code> (write miss /
                  Read-For-Ownership)
                </li>
                <li>
                  <code>Inv</code> / <code>InvAck</code> ↔ targeted unicast Invalidation &amp; Acknowledgment
                </li>
                <li>
                  <code>GrantM</code> ↔ Home Agent granting exclusive write ownership (<code>M</code>) to the
                  requestor
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'directory-coherence-protocol',
          title: 'Why Broadcast Snooping Collapses & How Directory Coherence Scales',
          subtitle:
            'Broadcast snooping forces every core to inspect every miss — scaling snoop lookups as O(N²). Directories replace broadcasts with unicast sharer invalidations.',
          tag: 'Scalable Coherence',
          takeaway:
            'A Home Agent directory stores a per-line sharer bitvector so invalidations travel only to cores that actually cache the line.',
          visual: (
            <SequenceDiagram
              title="Directory-Based Write Miss (GetM / RFO) on a 64-Core Server — Only 2 Sharers Invalidated!"
              actors={[
                { id: 'c0', label: 'Core 0', sublabel: 'Requestor (I → M)' },
                { id: 'ha', label: 'Home Agent (LLC / CHA)', sublabel: 'Directory: State=S, Mask={C1,C3}' },
                { id: 'c1', label: 'Core 1 & Core 3', sublabel: 'Actual Sharers (S → I)' },
                { id: 'others', label: 'Cores 2, 4..63', sublabel: '60 Idle Peers (0 Snoops!)' },
              ]}
              steps={[
                {
                  from: 'c0',
                  to: 'ha',
                  label: 'Unicast GetM (RFO / BusRdX) to hashed Home Agent',
                  detail:
                    'Core 0 hashes physical address X to locate the exact Home Agent (LLC slice / Caching & Home Agent tile) responsible for X — zero broadcast across the chip.',
                  cost: '~12–20 cyc',
                },
                {
                  from: 'ha',
                  to: 'c1',
                  label: 'Targeted Unicast Inv (Invalidate) → C1 & C3 only',
                  detail:
                    'The Home Agent reads its directory entry for line X (sharer bitvector = {C1, C3}) and sends point-to-point Invalidations ONLY to C1 and C3. Cores 2 and 4..63 are never disturbed!',
                  cost: '2 msgs (vs. 63)',
                },
                {
                  from: 'c1',
                  to: 'c0',
                  label: 'InvAck (Ack: C1, C3 transition S → I)',
                  detail:
                    'C1 and C3 invalidate line X and send InvAck directly to Core 0 (or back to the Home Agent). Meanwhile, the Home Agent streams the 64B data block + expected AckCount=2 to Core 0.',
                  kind: 'return',
                  cost: '~15–25 cyc',
                },
                {
                  from: 'ha',
                  to: 'c0',
                  label: 'Data + GrantM (Ownership → C0)',
                  detail:
                    'Once Core 0 collects all InvAcks and Data, it installs line X in M and commits its store. The Home Agent updates its directory state to Modified Owner = C0.',
                  kind: 'return',
                  cost: 'O(sharers) traffic',
                },
              ]}
            />
          ),
          terms: ['O(N²) snoop traffic', 'directory coherence', 'Home Agent', 'sharer bitvector', 'snoop filter', 'back-invalidation'],
          notes: (
            <>
              <p>
                Why can’t a 128-core AMD EPYC or Intel Xeon use a shared snooping bus like our 3-core MESI lab?
                Suppose each of <MathFormula tex="N" /> cores suffers cache misses at rate{' '}
                <MathFormula tex="\lambda" />. Under broadcast snooping, every miss is broadcast to all{' '}
                <MathFormula tex="N - 1" /> sibling cores, forcing every core to burn private L1/L2 tag-array
                ports checking the snooped address:
              </p>
              <MathFormula
                display
                tex="\text{Total Snoop Tag Lookups/sec} = N \cdot (N - 1) \cdot \lambda = \Theta(N^2)"
              />
              <p>
                Past <strong>~8–16 cores</strong>, both the broadcast bus electrical loading and the{' '}
                <MathFormula tex="O(N^2)" /> snoop lookup rate collapse throughput and burn huge dynamic power
                waking up cores that never touched the line.
              </p>
              <h4>Snoop Filters &amp; Back-Invalidation Mechanics</h4>
              <ul>
                <li>
                  <strong>Space trade-off (Why Snoop Filters exist):</strong> Storing a full 128-bit bitvector
                  for every 64-byte block in 2 TiB of DRAM would require 512 GiB of SRAM! Instead, CPUs store
                  directory entries <em>only for lines currently resident in any private cache</em> using a
                  bounded, set-associative on-die <strong>Snoop Filter</strong> (co-located with L3/LLC tags).
                </li>
                <li>
                  <strong>Back-invalidation on overflow:</strong> Because the Snoop Filter must remain an{' '}
                  <em>exact superset</em> of all private L1/L2 contents (so no untracked stale copy can ever hide
                  in a core’s L1), when a snoop-filter set fills up and must evict an older directory entry,
                  hardware sends an involuntary invalidation — a <strong>back-invalidation</strong> — back to
                  every core holding that victim line in its private L1/L2!
                </li>
                <li>
                  <strong>Latency trade-off:</strong> Directory coherence trades slightly higher uncontended
                  cache-to-cache miss latency (3-hop indirection: Requestor → Home Agent → Owner → Requestor) for
                  massive scalability to hundreds of cores.
                </li>
              </ul>
              <Callout kind="research" title="Staff Security Lens: Directory &amp; Snoop-Filter Side Channels (Yan et al., IEEE S&amp;P 2019)">
                Modern Intel Xeon Skylake-SP+ and AMD EPYC servers switched to <strong>non-inclusive LLCs</strong>{' '}
                partly to thwart classic L3 Prime+Probe cache attacks. Yet in <em>&ldquo;Attack Directories, Not
                Caches&rdquo;</em> (IEEE S&amp;P 2019), Yan et al. proved that the bounded{' '}
                <strong>Snoop Filter / Directory is still strictly inclusive of private L1/L2 caches</strong>! An
                attacker on Core 1 can deliberately fill a single snoop-filter set to trigger{' '}
                <strong>cross-core back-invalidations</strong> of a victim’s secret-dependent L1/L2 cache line on
                Core 0 — leaking cryptographic keys across cores and container boundaries without sharing L1, L2,
                or inclusive L3 data arrays.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Directory-Based Cache Coherence Protocol for the DASH Multiprocessor',
              authors: 'Daniel Lenoski, James Laudon, Kourosh Gharachorloo, Anoop Gupta, John Hennessy',
              venue: 'ISCA',
              year: 1990,
            },
            {
              label: 'Attack Directories, Not Caches: Side Channel Attacks in a Non-Inclusive World',
              authors: 'Mengjia Yan, Read Sprabery, Bhargava Gopireddy, Christopher Fletcher, Roy Campbell, Josep Torrellas',
              venue: 'IEEE Symposium on Security and Privacy (S&P)',
              year: 2019,
              note: 'Demonstrated cross-core Prime+Probe side channels exploiting snoop-filter back-invalidations on non-inclusive Intel Xeon servers.',
            },
            {
              label: 'Computer Architecture: A Quantitative Approach (6th ed., Ch. 5)',
              authors: 'John L. Hennessy, David A. Patterson',
              venue: 'Morgan Kaufmann',
              year: 2017,
            },
          ],
        },
        {
          id: 'noc-ring-mesh-upi-infinity-fabric',
          title: 'On-Chip Networks (Ring vs. 2D Mesh) & Cross-Socket Fabrics',
          subtitle:
            'Coherence messages travel over physical packet-switched networks — topology governs both hop latency and bisection bandwidth.',
          tag: 'Silicon Topologies',
          takeaway:
            '2D Mesh NoCs cut hop count from O(N) to O(√N) on-die, while off-package Intel UPI and AMD Infinity Fabric (xGMI) links create sharp NUMA boundaries.',
          visual: <NocAndSocketTopologiesSvg />,
          terms: ['ring bus', '2D mesh', 'CHA', 'bisection bandwidth', 'IMC', 'Intel UPI', 'AMD Infinity Fabric', 'GMI', 'xGMI', 'Sub-NUMA Clustering'],
          notes: (
            <>
              <p>
                Every L2 miss, RFO invalidation, and directory lookup becomes a packet routed across an{' '}
                <strong>On-Chip Network (NoC)</strong> — and, on multi-socket servers, across off-package
                coherent links. Two metrics govern every NoC topology: <strong>average hop count</strong>{' '}
                (unloaded latency) and <strong>Bisection Bandwidth</strong> — the minimum total bandwidth
                crossing any cut that splits the network into two equal halves of <MathFormula tex="N/2" /> nodes
                (measuring worst-case all-to-all communication throughput).
              </p>
              <ul>
                <li>
                  <strong>Bi-Directional Ring Bus (Intel desktop Core i5/i7/i9, older Xeons):</strong> Connects
                  cores and the <strong>IMC (Integrated Memory Controller)</strong> on a closed loop. Simple and
                  low-latency for ≤12 stops, but average hop count grows linearly as <MathFormula tex="O(N)" />{' '}
                  while bisection bandwidth stays constant <MathFormula tex="O(1)" /> (only 2 wires cross any
                  half-cut!).
                </li>
                <li>
                  <strong>2D Mesh NoC (Intel Xeon Skylake-SP through Sapphire/Emerald/Granite Rapids):</strong>{' '}
                  Each tile bundles a Core, private L2, LLC slice, and <strong>CHA (Caching &amp; Home Agent)</strong>{' '}
                  in a 2D grid with IMCs on the flanks. Average hops shrink to <MathFormula tex="O(\sqrt{N})" />{' '}
                  and bisection bandwidth scales as <MathFormula tex="O(\sqrt{N})" />.
                </li>
                <li>
                  <strong>Chiplet + I/O Die (AMD EPYC Rome / Milan / Genoa / Turin):</strong> Groups of 8–16
                  cores share a unified 32 MiB L3 inside a <strong>CCD (Core Complex Die)</strong> chiplet. All
                  CCDs connect via on-package <strong>GMI (Global Memory Interconnect)</strong> Infinity Fabric
                  links to a central I/O Die housing the DDR5 IMCs and cross-socket{' '}
                  <strong>xGMI (External Global Memory Interconnect)</strong> links.
                </li>
                <li>
                  <strong>Cross-Socket Coherent Links (Intel UPI / AMD xGMI):</strong> Multi-socket motherboards
                  wire sockets together with point-to-point coherent serial links —{' '}
                  <strong>Intel UPI (Ultra Path Interconnect)</strong> or <strong>AMD xGMI</strong>. Any access
                  targeting a remote socket’s DRAM controller or remote <strong>HA (Home Agent)</strong> must
                  cross these narrower off-package links, creating the NUMA latency and bandwidth cliff!
                </li>
              </ul>
              <Callout kind="invariant" title="NUMA Exists Even Inside a Single Socket Today!">
                Modern high-core-count CPUs partition a single physical socket into 2 or 4 internal hardware NUMA
                domains — Intel <strong>Sub-NUMA Clustering (SNC2 / SNC4)</strong> and AMD <strong>NPS2 / NPS4</strong>{' '}
                (NUMA Nodes Per Socket) — keeping LLC slice + Home Agent + IMC traffic localized to one quadrant
                of the die rather than crossing the entire 2D mesh on every L3 miss. Keep <strong>hardware NUMA
                topology</strong> (physical memory domains &amp; distance matrix) distinct from{' '}
                <strong>OS placement policies</strong> (Linux <code>MPOL_DEFAULT</code> First-Touch,{' '}
                <code>MPOL_INTERLEAVE</code>, <code>MPOL_BIND</code>, Solaris MPO, or hardware CXL interleaving).
              </Callout>
            </>
          ),
        },
        {
          id: 'noc-wormhole-dally-seitz',
          title: 'Interconnection Network Theory: Wormhole Switching & Dally–Seitz Deadlock Freedom',
          subtitle:
            'How coherence packets traverse flit-level NoC routers without hanging the chip — from 5-stage router pipelines to acyclic Channel Dependency Graphs and Virtual Channels.',
          tag: 'NoC Microarchitecture',
          fragments: 1,
          takeaway:
            'Wormhole switching pipelines flits with tiny buffers; Dally & Seitz (1987) proved deadlock freedom holds iff the Channel Dependency Graph is acyclic — achieved via XY routing, Turn Model, and separate coherence Virtual Channels (VCs).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', display: 'flex', flexDirection: 'column', gap: '0.45rem', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: 0 }}>
                    1. Packet / Flit / Phit &amp; Wormhole Switching
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Framing:</strong> A <strong>Packet</strong> splits into flow-control digits (<strong>Flits</strong>: Head, Body, Tail) transmitted over physical-channel widths (<strong>Phits</strong>).
                    </li>
                    <li>
                      <strong>Store-and-Forward vs. Virtual Cut-Through vs. Wormhole:</strong> Wormhole forwards head flits immediately with tiny 1–4 flit buffers — if the head stalls, body flits stay pinned across upstream links!
                    </li>
                    <li>
                      <strong>5-Stage Router Pipeline:</strong> <code>RC</code> (Route Comp) → <code>VA</code> (VC Alloc) → <code>SA</code> (Switch Alloc) → <code>ST</code> (Switch Traversal) → <code>LT</code> (Link Traversal).
                    </li>
                    <li>
                      <strong>Scale-Out Fabrics:</strong> Datacenters &amp; GPU/AI clusters use <strong>Folded-Clos (Fat-Tree)</strong> and low-diameter <strong>Dragonfly</strong> topologies.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="2. Dally & Seitz (1987) Deadlock Theorem & VCs"
                  revealAllByDefault
                  steps={[
                    {
                      label: 'Necessary & Sufficient Deadlock-Free Routing',
                      tex: String.raw`\text{Wormhole Deadlock-Free} \iff \text{CDG}(G, R) \text{ is Acyclic}`,
                      note: 'Dimension-Order Routing (XY: route all X hops before Y hops) forbids Y→X turns, breaking 4-turn cycles; Glass & Ni (1992) Turn Model forbids just 2 of 8 turns to enable adaptive routing.',
                    },
                    {
                      label: 'Coherence Protocol Deadlock Separation',
                      tex: String.raw`\text{VC}_{\text{Req}} \;\bot\; \text{VC}_{\text{Fwd}} \;\bot\; \text{VC}_{\text{Resp/Ack}}`,
                      note: 'Even with acyclic XY routing, a blocked Response behind a blocked Request creates fetch-reply cycles! Separate Virtual Channels (VCs) eliminate Head-of-Line blocking and guarantee protocol escape.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          terms: ['wormhole switching', 'flit', 'phit', 'Virtual Channel (VC)', 'Dally–Seitz', 'Channel Dependency Graph', 'XY routing', 'Turn Model', 'Folded-Clos', 'Dragonfly'],
          notes: (
            <>
              <p>
                Without <strong>Virtual Channels (VCs)</strong>, a single-queue mesh suffers both{' '}
                <em>Head-of-Line (HoL) blocking</em> and <em>coherence protocol deadlock</em>: suppose Core 0’s{' '}
                <code>GetS</code> request waits in a router queue behind Core 1’s <code>GetM</code>, while Core 1’s{' '}
                <code>GetM</code> cannot drain at the Home Agent until a <code>GrantM</code> response clears — but
                that response is stuck behind Core 0’s request! Assigning distinct VCs (separate buffer pools
                multiplexed over the same physical wire) for <strong>Requests</strong>,{' '}
                <strong>Forwards/Invalidations</strong>, and <strong>Responses/Acks</strong> guarantees Responses
                always drain unconditionally.
              </p>
            </>
          ),
          references: [
            {
              label: 'Deadlock-Free Message Routing in Multiprocessor Interconnection Networks',
              authors: 'William J. Dally, Charles L. Seitz',
              venue: 'IEEE Transactions on Computers',
              year: 1987,
              note: 'Proved the acyclic Channel Dependency Graph theorem and introduced Virtual Channels for deadlock-free wormhole routing.',
            },
            {
              label: 'The Turn Model for Adaptive Routing',
              authors: 'Christopher J. Glass, Lionel M. Ni',
              venue: 'ISCA',
              year: 1992,
              note: 'Characterized minimal turn prohibitions (West-First, North-Last, Negative-First) for deadlock-free adaptive mesh routing.',
            },
          ],
        },
      ],
    },
    {
      id: 'numa-architecture-and-pinning',
      number: '6.2.2',
      title: 'NUMA Architecture, Linux First-Touch & Production Pinning',
      depth: 'internals',
      summary:
        'Worked trace of Linux First-Touch allocation and NUMA swap insanity, unloaded vs. remote HITM latency cliffs, vNUMA & CFS throttling in cloud containers, and production pinning playbooks.',
      prerequisites: ['Section 6.2.1 (Directories, Snoop Filters & NoC Topologies)'],
      terms: [
        'NUMA',
        'first-touch policy',
        'swap insanity',
        'numactl',
        'numastat',
        'vNUMA',
        'Topology Manager',
        'HITM',
      ],
      slides: [
        {
          id: 'linux-first-touch-numa-trace',
          title: 'Linux First-Touch Allocation: How One Init Thread Causes 50% Remote Misses & Swap Insanity',
          subtitle:
            'Linux does not allocate physical RAM at malloc() time — it maps pages on whichever NUMA node first writes them, silently breaking multi-socket startups.',
          tag: 'Worked Production Trace',
          takeaway:
            'Single-threaded initialization places 100% of an application’s heap on Node 0 via First-Touch; diagnose with numastat -p and fix via shard-per-NUMA, numactl --interleave=all, or parallel first-touch.',
          visual: <FirstTouchNumaSvg />,
          terms: ['first-touch policy', 'NUMA swap insanity', 'numactl', 'numastat', 'perf stat'],
          notes: (
            <>
              <p>
                Separating <strong>hardware NUMA topology</strong> (physical IMCs and UPI/xGMI distance domains)
                from <strong>OS virtual-memory allocation policy</strong> explains how one thread misplaces an entire
                server’s memory. By default, Linux uses the <strong>First-Touch Policy (<code>MPOL_DEFAULT</code>)</strong>:
                calling <code>mmap()</code> or <code>malloc()</code> only reserves virtual address space. A physical
                4 KiB (or 2 MiB hugepage) frame is allocated only when a thread <em>first faults/writes</em> that page
                — and Linux allocates that frame on the <strong>local NUMA node of the faulting thread</strong> (other
                policies include <code>MPOL_INTERLEAVE</code>, <code>MPOL_BIND</code>, Solaris MPO, and CXL hardware interleaving).
              </p>
              <p>
                In production, this silently sabotages databases and in-memory caches: Thread 0 starts on Socket
                0, allocates and zeros a 100 GiB index or buffer pool, and then spawns 64 workers across Sockets 0
                and 1. Because Thread 0 touched every page first, <strong>100% of the memory sits on Node 0</strong>:
                Socket 1’s 32 workers suffer remote UPI/xGMI fetches on every miss, Node 0’s IMC saturates while
                Node 1’s DRAM channels sit idle, and if Node 0 fills up, Linux triggers{' '}
                <strong>NUMA swap insanity</strong> — swapping Node 0 pages to disk even while Node 1 has
                hundreds of gigabytes of free RAM!
              </p>
              <Callout kind="production" title="3 Essential Production NUMA Diagnostic Commands">
                <ul style={{ margin: 0, paddingLeft: '1.15rem' }}>
                  <li>
                    <code>numactl --hardware</code> — Prints every NUMA node, its CPU core list, free/total RAM,
                    and the relative cross-node distance matrix (e.g., <code>10</code> local vs. <code>21</code>{' '}
                    remote).
                  </li>
                  <li>
                    <code>numastat -p &lt;pid&gt;</code> — Displays per-NUMA-node RSS memory breakdown for a live
                    process; instantly catches a 100 GiB vs. 0 GiB Node 0 First-Touch imbalance.
                  </li>
                  <li>
                    <code>perf stat -e node-loads,node-load-misses ./server</code> — Reads hardware PMU counters
                    to measure exact local vs. remote NUMA load miss ratios under live traffic.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The MySQL "swap insanity" problem and the effects of the NUMA architecture',
              authors: 'Jeremy Cole',
              year: 2010,
              note: 'Classic production postmortem explaining why first-touch fills Node 0 and triggers premature swap.',
            },
          ],
        },
        {
          id: 'numa-latency-and-pinning',
          title: 'NUMA Latency & Bandwidth Cliffs in Production Systems',
          subtitle:
            'Crossing a socket boundary nearly doubles DRAM latency and slashes memory bandwidth — turning unpinned multithreaded apps and cloud containers into interconnect bottlenecks.',
          tag: 'Latency & Production Ops',
          fragments: 1,
          takeaway:
            'Local DRAM (~75 ns) vs. 1-hop remote NUMA (~135 ns) and remote dirty HITM (~240 ns) create severe tail-latency cliffs unless threads, memory, and NIC IRQs/DDIO are pinned to the same node.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Fragment index={0}>
                <MetricChart
                  title="Measured Access Latency Across a Modern Dual-Socket x86-64 / EPYC NUMA Server"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'L1d Cache Hit',
                      sublabel: 'Private 32–48 KiB (4–5 cyc)',
                      value: 1.2,
                      displayValue: '~1.2 ns',
                      tone: 'ok',
                    },
                    {
                      label: 'L2 Cache Hit',
                      sublabel: 'Private 1–2 MiB (12–14 cyc)',
                      value: 4.0,
                      displayValue: '~4 ns',
                      tone: 'ok',
                    },
                    {
                      label: 'Local L3 / LLC Slice Hit',
                      sublabel: 'Same CCD / local mesh quadrant',
                      value: 16,
                      displayValue: '~16 ns',
                      tone: 'teal',
                    },
                    {
                      label: 'Same-Socket Remote L3 / Cache-to-Cache (C2C)',
                      sublabel: 'Cross-CCD or far mesh corner',
                      value: 38,
                      displayValue: '~38 ns',
                      tone: 'accent',
                    },
                    {
                      label: 'Local NUMA DRAM',
                      sublabel: 'Same socket Integrated Memory Controller (IMC)',
                      value: 75,
                      displayValue: '~75 ns',
                      tone: 'accent',
                    },
                    {
                      label: '1-Hop Remote NUMA DRAM',
                      sublabel: 'Crosses Intel UPI / AMD xGMI link',
                      value: 135,
                      displayValue: '~135 ns',
                      tone: 'warn',
                    },
                    {
                      label: '2-Hop Remote DRAM (4-Socket)',
                      sublabel: 'Two cross-socket hops',
                      value: 195,
                      displayValue: '~195 ns',
                      tone: 'danger',
                    },
                    {
                      label: 'Remote Dirty Cache HITM',
                      sublabel: 'Cross-socket RFO + dirty M transfer',
                      value: 240,
                      displayValue: '~240 ns',
                      tone: 'danger',
                    },
                  ]}
                  footnote="Representative unloaded latencies measured via Intel MLC (Memory Latency Checker) & lmbench on 2S/4S DDR5 Xeon & EPYC servers."
                />
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--warn)', padding: '0.45rem 0.7rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--warn)' }}>Low-Latency Host Checklist:</strong>{' '}
                  Check <code className="mono">/sys/fs/cgroup/cpu.stat</code> for CFS throttling, keep{' '}
                  <code className="mono">sysctl vm.zone_reclaim_mode=0</code>, stop <code className="mono">irqbalance</code> &amp; pin{' '}
                  <code className="mono">/proc/irq/*/smp_affinity_list</code> to local NUMA cores, and cap deep idle sleeps (<code className="mono">intel_idle.max_cstate=0</code>).
                </div>
              </Fragment>
            </div>
          ),
          terms: ['NUMA', 'local memory', 'remote memory', 'numactl', 'Topology Manager', 'HITM', 'vNUMA', 'SR-IOV'],
          notes: (
            <>
              <p>
                The latency chart above (measured with <strong>Intel MLC</strong> — Intel’s Memory Latency
                Checker — and <strong>lmbench</strong>, a classic systems microbenchmark suite) reveals why
                unpinned software falls off a performance cliff on multi-socket servers: a remote dirty{' '}
                <strong>HITM</strong> (cross-socket RFO hitting a peer’s <code>M</code> line) costs{' '}
                <strong>~240 ns — 200× slower than an L1 hit</strong> and more than 3× slower than local DRAM!
              </p>
              <Callout kind="production" title="Database, Cloud vNUMA &amp; Kubernetes Pinning Playbook">
                <ul style={{ margin: 0, paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>Shard-per-NUMA (Redis, ScyllaDB, DPDK, HFT engines):</strong> Run one process per
                    NUMA node pinned strictly via{' '}
                    <code>numactl --cpunodebind=0 --membind=0 ./server</code> so zero application memory or
                    spinlocks ever cross UPI/xGMI.
                  </li>
                  <li>
                    <strong>Large shared buffer pools (MySQL InnoDB / PostgreSQL):</strong> Launch with{' '}
                    <code>numactl --interleave=all</code> so buffer-pool pages stripe evenly across all nodes,
                    preventing Node 0 exhaustion and NUMA swap insanity.
                  </li>
                  <li>
                    <strong>Cloud VMs &amp; vNUMA (AWS EC2 / KVM):</strong> On multi-socket bare-metal or large
                    virtual instances (e.g., 48xlarge), ensure the hypervisor exposes accurate{' '}
                    <strong>vNUMA (Virtual NUMA)</strong> topology to the guest OS; hiding physical NUMA behind a
                    single fake guest node blinds Linux’s scheduler and causes silent cross-socket thrashing.
                  </li>
                  <li>
                    <strong>Kubernetes containers &amp; CFS throttling:</strong> Even when average CPU
                    utilization is low (e.g., 30%), Linux <strong>CFS (Completely Fair Scheduler)</strong> CPU
                    quota throttling pauses bursty threads and frequently wakes them on the <em>other</em> NUMA
                    socket — trashing L1/L2 locality and turning local DRAM hits into remote UPI misses (spiking
                    p99 tail latency!). For latency-critical Guaranteed pods, enable kubelet’s{' '}
                    <code>TopologyManagerPolicy: single-numa-node</code> alongside{' '}
                    <code>CPUManagerPolicy: static</code> so CPU cores, RAM, and{' '}
                    <strong>SR-IOV</strong> (<em>Single Root I/O Virtualization</em> — hardware-passed-through
                    PCIe NIC virtual functions) all align on the exact same NUMA node.
                  </li>
                  <li>
                    <strong>Verify CFS Throttling, Pinning, IRQ Affinity &amp; <code>vm.zone_reclaim_mode</code>:</strong> Audit
                    cgroup CPU quota throttling live via{' '}
                    <code>cat /sys/fs/cgroup/cpu.stat</code> (<code>nr_throttled</code>,{' '}
                    <code>throttled_usec</code>) and verify thread pinning via <code>taskset -pc &lt;pid&gt;</code>{' '}
                    or <code>grep Cpus_allowed_list /proc/&lt;pid&gt;/status</code>. Check{' '}
                    <code>sysctl vm.zone_reclaim_mode</code>: keep at <code>0</code> for general workloads (setting{' '}
                    <code>1</code> forces premature local page-cache reclamation &amp; throughput collapse even when
                    remote RAM is free), and watch out for strict <code>membind</code> triggering OOM kills if a
                    single NUMA node saturates! For HFT / 100GbE NIC servers, disable <code>irqbalance</code>, pin
                    NIC RX/TX queues via <code>/proc/irq/&lt;n&gt;/smp_affinity_list</code> to the NIC’s PCIe-local
                    NUMA node, and disable deep CPU sleep states (<code>intel_idle.max_cstate=0</code> or holding{' '}
                    <code>/dev/cpu_dma_latency</code> at <code>0</code>) to prevent 10–100+ µs wakeup jitter.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Kubernetes Topology Manager & NUMA-Aware Resource Allocation',
              authors: 'Kubernetes SIG-Node Documentation',
              note: 'Production specification of single-numa-node alignment across CPU, Memory, and PCIe/SR-IOV devices.',
            },
          ],
        },
        {
          id: 'numa-and-directory-retrieval-check',
          title: 'Retrieval Check: Directory Scaling & Linux First-Touch NUMA Placement',
          subtitle: 'Verify both hardware directory invalidation mechanics and OS-level NUMA memory placement.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You deploy a multithreaded in-memory analytics engine on a 128-core dual-socket (2 NUMA nodes) server. At startup, Thread 0 on Socket 0 allocates and zero-initializes a 120 GiB read-heavy table before spawning 128 workers across both sockets. Separately, Core 0 writes to a cache line currently cached in Shared (S) state only by Core 5 and Core 9."
              prompt="Which statement accurately describes BOTH (1) how the hardware directory invalidates the line and (2) where Linux places the 120 GiB table by default?"
              options={[
                {
                  id: 'a',
                  label: 'Directory broadcasts Inv to all 127 peer cores; Linux stripes the 120 GiB table 50/50 across Nodes 0 & 1',
                  detail: 'Broadcast snooping is standard at 128 cores and malloc() interleaves pages by default',
                },
                {
                  id: 'b',
                  label: 'Directory sends 2 unicast Inv messages (C5 & C9 only); Linux First-Touch puts ~100% on Node 0',
                  detail: 'Home Agent uses the sharer bitvector to avoid 127 broadcasts, and Thread 0 faulted every page on Socket 0',
                },
                {
                  id: 'c',
                  label: 'Directory sends 2 unicast Inv messages; Linux migrates half the table to Node 1 on malloc()',
                  detail: 'malloc() commits physical frames evenly across all sockets before memset() runs',
                },
                {
                  id: 'd',
                  label: 'Directory broadcasts Inv across Socket 0; Linux picks whichever socket has lower UPI load',
                  detail: 'Directories only track remote sockets and Linux balances allocations by interconnect load',
                },
              ]}
              correctId="b"
              explanation="First, a directory-based Home Agent looks up the line’s sharer bitvector ({C5, C9}) and sends exactly 2 unicast invalidations instead of broadcasting to all 127 peers (avoiding O(N²) snoop collapse). Second, under Linux’s default First-Touch policy, Thread 0’s memset() faults every page on Socket 0, placing ~100% of the 120 GiB table on Node 0 DRAM — forcing Socket 1’s 64 workers across UPI/xGMI on every cache miss until fixed with parallel first-touch, shard-per-NUMA pinning, or numactl --interleave=all."
            />
          ),
          terms: ['directory coherence', 'sharer bitvector', 'first-touch policy', 'numactl', 'NUMA'],
          notes: (
            <p>
              Keep both halves of this mental model linked in production reviews: hardware directories solve{' '}
              <em>on-die snoop scaling</em> (<code>O(sharers)</code> instead of <code>O(N²)</code>), but{' '}
              <strong>software and OS placement</strong> (First-Touch, <code>numactl</code>, Kubernetes Topology
              Manager) determine whether your directory lookups and DRAM fetches stay local (~75 ns) or pay the
              cross-socket UPI/xGMI penalty (~135–240 ns).
            </p>
          ),
        },
      ],
    },
  ],
};
